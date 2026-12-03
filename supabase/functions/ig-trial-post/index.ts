/**
 * `ig-trial-post` — post een Instagram trial reel via de officiële API
 * ("Instagram API with Instagram Login", host graph.instagram.com, geen Facebook-pagina).
 *
 * Eén function, drie acties (POST, JSON):
 *   { action: 'upload_url', soort: 'video' | 'omslag' }
 *       -> { pad, upload_url, token, publieke_url }: het lokale script uploadt daar rechtstreeks heen
 *          (PUT), zodat de service-role-sleutel nooit op de pc hoeft te staan.
 *   { action: 'post', video_pad, omslag_pad?, caption, eerste_reactie?, thumb_offset_ms?, dry_run? }
 *       -> container maken (trial_params MANUAL), pollen tot FINISHED, publiceren, permalink ophalen,
 *          eventueel de eerste reactie plaatsen. Duurt de verwerking langer dan ~110 s, dan komt er
 *          { status: 'verwerken', id } terug en gaat het door met de actie 'verder'.
 *   { action: 'verder', id }
 *       -> hervat een rij die op 'verwerken' staat (pollen -> publiceren).
 *
 * Bewust zo:
 * - **Graduation is altijd MANUAL.** Een trial reel wordt dus nooit automatisch aan volgers getoond;
 *   de eigenaar kiest dat zelf in de Instagram-app. Niet instelbaar via de aanroep.
 * - **Toegang**: de service role, of de header `x-trial-secret` = secret `IG_TRIAL_SECRET`. De
 *   function draait met `verify_jwt = false` (deploy met --no-verify-jwt), want het script heeft
 *   geen JWT; de eigen controle hieronder is dus de enige poort.
 * - **De sleutel `IG_ACCESS_TOKEN` komt alleen uit de edge-secrets** en gaat in een
 *   Authorization-header, nooit in een URL, log of antwoord. `IG_USER_ID` idem (valt terug op `me`).
 * - **Nooit dubbel posten**: de rij wordt atomair geclaimd voor media_publish, en een video die al
 *   als 'gepubliceerd' in `ig_trials` staat wordt geweigerd (ook via een unieke index).
 * - **Logboek** in `public.ig_trials` (status, media_id, permalink, fout).
 */

import { createClient, type SupabaseClient } from 'jsr:@supabase/supabase-js@2';

const API_VERSIE = Deno.env.get('IG_API_VERSION')?.trim() || 'v27.0';
/**
 * Host volgt het soort sleutel (3 dec 2026): nieuwe apps krijgen "Unified login" met een
 * system-user-sleutel (begint met "EAA") die alleen op graph.facebook.com werkt, met het
 * Instagram-account-id als knoop. Oude Instagram-Login-sleutels ("IG…") blijven op graph.instagram.com.
 */
const GRAPH_HOST = (Deno.env.get('IG_ACCESS_TOKEN') ?? '').trim().startsWith('EAA')
  ? 'graph.facebook.com'
  : 'graph.instagram.com';
const GRAPH = `https://${GRAPH_HOST}/${API_VERSIE}`;
const BUCKET = 'ig-trials';
const POLL_BUDGET_MS = 110_000; // edge functions hebben ~150 s; laat ruimte voor publiceren + reactie
const POLL_STAP_MS = 5_000;

function antwoord(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function gelijk(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let verschil = 0;
  for (let i = 0; i < a.length; i++) verschil |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return verschil === 0;
}

function magAanroepen(req: Request): boolean {
  const secret = Deno.env.get('IG_TRIAL_SECRET')?.trim();
  const header = req.headers.get('x-trial-secret') ?? '';
  if (secret && header && gelijk(header, secret)) return true;
  const auth = req.headers.get('Authorization') ?? '';
  const jwt = auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
  try {
    return JSON.parse(atob(jwt.split('.')[1] ?? '')).role === 'service_role';
  } catch {
    return false;
  }
}

const slaap = (ms: number) => new Promise((r) => setTimeout(r, ms));

class GraphFout extends Error {}

/** Roept de Instagram Graph API aan. De foutmelding bevat nooit de sleutel. */
async function graph(pad: string, init: { method?: string; body?: Record<string, unknown> } = {}) {
  const token = Deno.env.get('IG_ACCESS_TOKEN')?.trim();
  if (!token) throw new GraphFout('secret IG_ACCESS_TOKEN ontbreekt');
  const res = await fetch(`${GRAPH}${pad}`, {
    method: init.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  const tekst = await res.text();
  let json: any = {};
  try {
    json = JSON.parse(tekst);
  } catch {
    // laat json leeg; de status hieronder meldt het
  }
  if (!res.ok || json?.error) {
    const e = json?.error ?? {};
    throw new GraphFout(
      `Instagram ${res.status}: ${e.message ?? tekst.slice(0, 200)}` +
        (e.code ? ` (code ${e.code}${e.error_subcode ? `/${e.error_subcode}` : ''})` : ''),
    );
  }
  return json;
}

const igId = () => Deno.env.get('IG_USER_ID')?.trim() || 'me';

function publiekeUrl(admin: SupabaseClient, pad: string): string {
  return admin.storage.from(BUCKET).getPublicUrl(pad).data.publicUrl;
}

async function bestaat(url: string): Promise<boolean> {
  try {
    const r = await fetch(url, { method: 'HEAD' });
    return r.ok;
  } catch {
    return false;
  }
}

async function zetFout(admin: SupabaseClient, id: string, fout: string) {
  await admin.from('ig_trials').update({ status: 'mislukt', fout: fout.slice(0, 500) }).eq('id', id);
}

/** Pollen tot FINISHED, dan publiceren. Geeft het eindantwoord voor de client. */
async function voltooi(admin: SupabaseClient, rij: any): Promise<Response> {
  const start = Date.now();
  let code = '';
  while (true) {
    const st = await graph(`/${rij.container_id}?fields=status_code,status`);
    code = String(st.status_code ?? '');
    if (code === 'FINISHED') break;
    if (code === 'ERROR' || code === 'EXPIRED') {
      const fout = `container ${code}: ${st.status ?? 'geen details'}`;
      await zetFout(admin, rij.id, fout);
      return antwoord(200, { ok: false, id: rij.id, status: 'mislukt', fout });
    }
    if (Date.now() - start > POLL_BUDGET_MS) {
      await admin.from('ig_trials').update({ status: 'verwerken' }).eq('id', rij.id);
      return antwoord(200, { ok: true, id: rij.id, status: 'verwerken', container_status: code });
    }
    await slaap(POLL_STAP_MS);
  }

  // Claim: alleen één aanroep mag publiceren.
  const { data: geclaimd } = await admin
    .from('ig_trials')
    .update({ status: 'klaar' })
    .eq('id', rij.id)
    .eq('status', 'verwerken')
    .select('id')
    .maybeSingle();
  if (!geclaimd) {
    const { data: nu } = await admin.from('ig_trials').select('*').eq('id', rij.id).single();
    return antwoord(200, { ok: true, id: rij.id, status: nu?.status, media_id: nu?.media_id, permalink: nu?.permalink });
  }

  let mediaId = '';
  try {
    const p = await graph(`/${igId()}/media_publish`, { method: 'POST', body: { creation_id: rij.container_id } });
    mediaId = String(p.id);
  } catch (e) {
    const fout = (e as Error).message;
    await zetFout(admin, rij.id, fout);
    return antwoord(200, { ok: false, id: rij.id, status: 'mislukt', fout });
  }
  // media_id meteen vastleggen, ook als het ophalen van de permalink hierna misgaat.
  await admin
    .from('ig_trials')
    .update({ status: 'gepubliceerd', media_id: mediaId, gepost_op: new Date().toISOString() })
    .eq('id', rij.id);

  let permalink: string | null = null;
  const opmerkingen: string[] = [];
  try {
    const m = await graph(`/${mediaId}?fields=permalink`);
    permalink = m.permalink ?? null;
  } catch (e) {
    opmerkingen.push(`permalink: ${(e as Error).message}`);
  }
  if (rij.eerste_reactie) {
    try {
      await graph(`/${mediaId}/comments`, { method: 'POST', body: { message: rij.eerste_reactie } });
    } catch (e) {
      opmerkingen.push(`eerste reactie: ${(e as Error).message}`);
    }
  }
  await admin
    .from('ig_trials')
    .update({ permalink, fout: opmerkingen.length ? opmerkingen.join(' | ').slice(0, 500) : null })
    .eq('id', rij.id);

  return antwoord(200, {
    ok: true,
    id: rij.id,
    status: 'gepubliceerd',
    media_id: mediaId,
    permalink,
    opmerkingen,
  });
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return antwoord(405, { error: 'method_not_allowed' });
  if (!magAanroepen(req)) return antwoord(403, { error: 'niet_toegestaan' });

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return antwoord(500, { error: 'server_niet_geconfigureerd' });
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  let body: any;
  try {
    body = await req.json();
  } catch {
    return antwoord(400, { error: 'ongeldige_body' });
  }

  try {
    // ---- upload-URL voor het lokale script ----------------------------------------------------
    if (body?.action === 'upload_url') {
      const soort = body.soort === 'omslag' ? 'omslag' : 'video';
      const pad = `${crypto.randomUUID().replaceAll('-', '')}.${soort === 'omslag' ? 'jpg' : 'mp4'}`;
      const { data, error } = await admin.storage.from(BUCKET).createSignedUploadUrl(pad);
      if (error || !data) return antwoord(500, { error: 'upload_url_mislukt', detail: error?.message });
      return antwoord(200, {
        ok: true,
        pad,
        upload_url: data.signedUrl,
        token: data.token,
        publieke_url: publiekeUrl(admin, pad),
      });
    }

    // ---- hervatten ----------------------------------------------------------------------------
    if (body?.action === 'verder') {
      const { data: rij } = await admin.from('ig_trials').select('*').eq('id', String(body.id ?? '')).maybeSingle();
      if (!rij) return antwoord(404, { error: 'rij_niet_gevonden' });
      if (rij.status !== 'verwerken') {
        return antwoord(200, { ok: true, id: rij.id, status: rij.status, media_id: rij.media_id, permalink: rij.permalink, fout: rij.fout });
      }
      return await voltooi(admin, rij);
    }

    // ---- posten -------------------------------------------------------------------------------
    if (body?.action === 'post') {
      const videoPad = String(body.video_pad ?? '');
      const omslagPad = body.omslag_pad ? String(body.omslag_pad) : null;
      const caption = String(body.caption ?? '').trim();
      const reactie = body.eerste_reactie ? String(body.eerste_reactie).trim() : null;
      const thumbOffset = Number.isFinite(Number(body.thumb_offset_ms)) ? Number(body.thumb_offset_ms) : null;

      if (!/^[0-9a-f]{32}\.(mp4|mov)$/.test(videoPad)) return antwoord(400, { error: 'video_pad_ongeldig' });
      if (omslagPad && !/^[0-9a-f]{32}\.jpe?g$/.test(omslagPad)) return antwoord(400, { error: 'omslag_pad_ongeldig' });
      if (caption.length > 2200) return antwoord(400, { error: 'caption_te_lang', max: 2200 });
      if ((caption.match(/#/g) ?? []).length > 30) return antwoord(400, { error: 'te_veel_hashtags', max: 30 });

      const videoUrl = publiekeUrl(admin, videoPad);
      const omslagUrl = omslagPad ? publiekeUrl(admin, omslagPad) : null;
      if (!(await bestaat(videoUrl))) return antwoord(400, { error: 'video_niet_publiek_bereikbaar' });
      if (omslagUrl && !(await bestaat(omslagUrl))) return antwoord(400, { error: 'omslag_niet_publiek_bereikbaar' });

      const { data: eerder } = await admin
        .from('ig_trials')
        .select('id, permalink')
        .eq('pad', videoPad)
        .eq('status', 'gepubliceerd')
        .maybeSingle();
      if (eerder) return antwoord(409, { error: 'al_gepubliceerd', id: eerder.id, permalink: eerder.permalink });

      // Droge run: controleert alles behalve het posten zelf (alleen een leesaanroep naar Instagram).
      if (body.dry_run) {
        let account: unknown = null;
        let accountFout: string | null = null;
        try {
          // graph.facebook.com kent user_id/account_type niet op een IG-account; id + username wel.
          const velden = GRAPH_HOST === 'graph.facebook.com' ? 'id,username' : 'user_id,username,account_type';
          account = await graph(`/${igId()}?fields=${velden}`);
        } catch (e) {
          accountFout = (e as Error).message;
        }
        return antwoord(200, {
          ok: !accountFout,
          dry_run: true,
          video_url: videoUrl,
          omslag_url: omslagUrl,
          caption_lengte: caption.length,
          instagram_account: account,
          fout: accountFout,
        });
      }

      const { data: rij, error: insertFout } = await admin
        .from('ig_trials')
        .insert({ pad: videoPad, omslag_pad: omslagPad, caption, eerste_reactie: reactie, status: 'verwerken' })
        .select('*')
        .single();
      if (insertFout || !rij) return antwoord(500, { error: 'logboek_mislukt', detail: insertFout?.message });

      try {
        const container = await graph(`/${igId()}/media`, {
          method: 'POST',
          body: {
            media_type: 'REELS',
            video_url: videoUrl,
            caption,
            ...(omslagUrl ? { cover_url: omslagUrl } : thumbOffset !== null ? { thumb_offset: thumbOffset } : {}),
            trial_params: { graduation_strategy: 'MANUAL' },
          },
        });
        rij.container_id = String(container.id);
        await admin.from('ig_trials').update({ container_id: rij.container_id }).eq('id', rij.id);
      } catch (e) {
        const fout = (e as Error).message;
        await zetFout(admin, rij.id, fout);
        return antwoord(200, { ok: false, id: rij.id, status: 'mislukt', fout });
      }
      return await voltooi(admin, rij);
    }

    return antwoord(400, { error: 'onbekende_actie' });
  } catch (e) {
    console.error('[ig-trial-post]', (e as Error).message);
    return antwoord(500, { error: 'onverwachte_fout', detail: (e as Error).message.slice(0, 300) });
  }
});
