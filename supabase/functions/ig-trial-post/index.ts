/**
 * `ig-trial-post` — post een Instagram trial reel (of gewone reel) via de officiële API, direct of
 * op een geplande tijd uit een wachtrij.
 *
 * Acties (POST, JSON):
 *   { action: 'upload_url', soort: 'video' | 'omslag' }
 *       -> { pad, upload_url, token, publieke_url }: het lokale script uploadt daar rechtstreeks heen.
 *   { action: 'plan', video_pad, omslag_pad?, caption, eerste_reactie?, thumb_offset_ms?, gepland_op (ISO),
 *       soort?: 'trial' | 'reel', dry_run? }
 *       -> zet een rij op status 'gepland'; er wordt niets gepost. De cron pakt hem op.
 *   { action: 'wachtrij' }
 *       -> door pg_cron elke 5 minuten aangeroepen (zie supabase/ig-wachtrij-migratie.sql). Eén rij
 *          tegelijk: ruimt eerst vastgelopen rijen op, vervolgt anders een rij die nog verwerkt wordt,
 *          anders pakt hij de oudste rij met gepland_op <= nu.
 *   { action: 'lijst' } -> de wachtrij (geplande en recente rijen)
 *   { action: 'annuleer', id } -> 'gepland' -> 'geannuleerd'
 *   { action: 'opnieuw', id } -> 'controleren' | 'mislukt' -> 'gepland' (alleen nadat de eigenaar in de
 *       Instagram-app heeft gezien dat de reel er NIET staat)
 *   { action: 'post', video_pad, ..., soort?, dry_run? }
 *       -> direct posten (fase 1): container, pollen tot FINISHED, publiceren. Duurt het > ~110 s dan
 *          komt er { status: 'verwerken', id } terug en gaat het door met 'verder'.
 *   { action: 'verder', id } -> hervat een directe rij die op 'verwerken' staat.
 *   { action: 'stats', aantal?, concurrenten?: string[] } -> alleen lezen, voor Jarvis (`jarvis/scout.mjs`).
 *
 * Bewust zo:
 * - **Nooit automatisch opnieuw posten.** Op 3 dec 2026 gaf een post 546 WORKER_RESOURCE_LIMIT terug
 *   terwijl hij toch gepubliceerd was; een tweede poging gaf een dubbele reel (IG: repost). Bij elke
 *   fout of time-out rond het publiceren wordt de status 'controleren' en gaat er een Discord-melding
 *   uit; er is geen herkansing. De container_id staat in de rij vóór er gepubliceerd wordt, en bij
 *   twijfel (fout, of een rij die in 'publiceren' blijft hangen) vraagt de function eerst aan de Graph
 *   API of de container al PUBLISHED is, en zoekt dan het media-object.
 * - **Graduation van een trial is altijd MANUAL.** Een soort 'reel' is een gewone reel voor volgers.
 * - **Toegang**: de header `x-trial-secret` = secret `IG_TRIAL_SECRET`, of `Authorization: Bearer
 *   <SUPABASE_SERVICE_ROLE_KEY>` (exacte vergelijking; de JWT wordt niet alleen gedecodeerd). De
 *   function draait met `verify_jwt = false`; deze controle is dus de enige poort.
 * - **De sleutel `IG_ACCESS_TOKEN` komt alleen uit de edge-secrets** en gaat in een Authorization-header.
 * - **Geen download in de function**: Instagram haalt de video zelf op via de publieke URL (alleen een HEAD).
 * - **Logboek** in `public.ig_trials` (status, container_id, media_id, permalink, reactie_id, fout).
 * - **Meldingen** naar Discord: secret `DISCORD_WEBHOOK_IG`, anders de Vault-webhook via `ig_discord_webhook()`.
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
const POLL_BUDGET_MS = 110_000; // directe post: een function mag ~150 s
const CRON_BUDGET_MS = 90_000; // cron-ronde: ruimte voor claim + container + publiceren + reactie
const POLL_STAP_MS = 5_000;
const MIN = 60_000;
const BLOKKADE_PAUZE = 25 * MIN; // zo lang wachten tussen twee pogingen tijdens een blokkade
const INHAAL_RUIMTE = 45 * MIN; // minimaal tussen twee posts als er iets in te halen is
const INHAAL_MAX = 180 * MIN; // later dan dit: de hele wachtrij schuift hele dagen op
const DAG = 1440 * MIN;

type Rij = Record<string, any>;
type Uitkomst = Record<string, unknown>;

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
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')?.trim();
  const auth = req.headers.get('Authorization') ?? '';
  const bearer = auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
  return !!service && !!bearer && gelijk(bearer, service);
}

const slaap = (ms: number) => new Promise((r) => setTimeout(r, ms));
const iso = (ms: number) => new Date(ms).toISOString();
const leeftijd = (t: string | null | undefined) => (t ? Date.now() - new Date(t).getTime() : Infinity);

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

/**
 * Jarvis-scout (11 dec 2026): eigen account + laatste reels met insights, en concurrenten via
 * business_discovery (werkt alleen op graph.facebook.com). Alleen GET-aanroepen; elke fout per
 * onderdeel komt als tekst terug en neemt de rest niet mee.
 */
async function stats(aantal: number, concurrenten: string[]) {
  const n = Math.min(Math.max(aantal, 1), 30);
  const uit: Record<string, unknown> = { opgehaald: new Date().toISOString() };
  try {
    uit.account = await graph(`/${igId()}?fields=username,followers_count,follows_count,media_count`);
  } catch (e) {
    uit.account = { fout: String((e as Error).message) };
  }
  try {
    const lijst = await graph(
      `/${igId()}/media?fields=id,caption,media_product_type,timestamp,permalink,like_count,comments_count&limit=${n}`,
    );
    uit.media = await Promise.all(
      (lijst.data ?? []).map(async (m: any) => {
        const rij: Record<string, unknown> = { ...m, caption: String(m.caption ?? '').slice(0, 120) };
        const metrics = m.media_product_type === 'REELS'
          ? 'views,reach,likes,comments,shares,saved,total_interactions,ig_reels_avg_watch_time,ig_reels_video_view_total_time'
          : 'views,reach,likes,comments,shares,saved,total_interactions';
        try {
          const ins = await graph(`/${m.id}/insights?metric=${metrics}`);
          for (const r of ins.data ?? []) rij[r.name] = r.values?.[0]?.value ?? r.total_value?.value ?? null;
        } catch (e) {
          rij.insights_fout = String((e as Error).message).slice(0, 160);
        }
        return rij;
      }),
    );
  } catch (e) {
    uit.media = { fout: String((e as Error).message) };
  }
  uit.concurrenten = await Promise.all(
    concurrenten.slice(0, 12).map(async (naam) => {
      const h = String(naam).replace(/[^A-Za-z0-9._]/g, '');
      try {
        const r = await graph(
          `/${igId()}?fields=business_discovery.username(${h}){username,followers_count,media_count,` +
            `media.limit(12){caption,media_product_type,timestamp,permalink,like_count,comments_count,view_count}}`,
        );
        const b = r.business_discovery ?? {};
        return {
          username: b.username ?? h,
          followers_count: b.followers_count ?? null,
          media: (b.media?.data ?? []).map((m: any) => ({ ...m, caption: String(m.caption ?? '').slice(0, 120) })),
        };
      } catch (e) {
        return { username: h, fout: String((e as Error).message).slice(0, 160) };
      }
    }),
  );
  return uit;
}
const fouttekst = (e: unknown) => (e instanceof Error ? e.message : String(e));
/** Meta weigert de toegang zelf (ontwikkelaarsaccount op slot, sleutel ongeldig): er is dan zeker niets gemaakt. */
const isBlokkade = (e: unknown) => e instanceof GraphFout && /\(code (190(\/\d+)?|200\/5258005)\)/.test(e.message);
const blokkadeHulp = (fout: string) =>
  fout.includes('(code 190')
    ? 'De Instagram-sleutel is ongeldig. Vraag Dave om een nieuwe sleutel.'
    : 'Open deze link (kan op je telefoon) en klik op Confirm Account:\nhttps://developers.facebook.com/apps/';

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

// ---- Discord ---------------------------------------------------------------------------------

async function meld(admin: SupabaseClient, tekst: string) {
  try {
    let hook = Deno.env.get('DISCORD_WEBHOOK_IG')?.trim() || '';
    if (!hook) {
      const { data } = await admin.rpc('ig_discord_webhook');
      hook = typeof data === 'string' ? data : '';
    }
    if (!hook) {
      console.error('[ig-trial-post] geen Discord-webhook beschikbaar; melding niet verstuurd:', tekst);
      return;
    }
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: tekst.slice(0, 1900) }),
    });
    if (!r.ok) console.error('[ig-trial-post] Discord antwoordde', r.status);
  } catch (e) {
    console.error('[ig-trial-post] Discord-melding mislukt:', fouttekst(e));
  }
}

const kort = (r: Rij) => `${r.soort} ${String(r.id).slice(0, 8)} "${String(r.caption ?? '').slice(0, 50).replace(/\n/g, ' ')}"`;

const titel = (r: Rij) => String(r.caption ?? '').trim().split('\n')[0].slice(0, 100);
const tijd = (t: string) =>
  new Date(t).toLocaleString('nl-NL', { timeZone: 'Europe/Amsterdam', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

// ---- statusovergangen ------------------------------------------------------------------------

/** Twijfel of fout: NIET opnieuw posten, de eigenaar kijkt zelf. */
async function naarControleren(admin: SupabaseClient, rij: Rij, reden: string): Promise<Uitkomst> {
  const fout = reden.slice(0, 500);
  await admin.from('ig_trials').update({ status: 'controleren', fout }).eq('id', rij.id);
  await meld(
    admin,
    `⚠️ IG-wachtrij: ${kort(rij)} staat op CONTROLEREN. Er is NIET opnieuw gepost.\n${fout}\n` +
      `Kijk in de Instagram-app of de reel er al staat. Staat hij er niet: node marketing/ig-trial.mjs --opnieuw ${rij.id}`,
  );
  return { ok: false, id: rij.id, status: 'controleren', fout };
}

/** Het is zeker dat er niets gepubliceerd is (container ERROR/EXPIRED, duplicaat, mislukte droge run). */
async function naarMislukt(admin: SupabaseClient, rij: Rij, fout: string): Promise<Uitkomst> {
  await admin.from('ig_trials').update({ status: 'mislukt', fout: fout.slice(0, 500) }).eq('id', rij.id);
  await meld(admin, `❌ IG-wachtrij: ${kort(rij)} is mislukt, er is niets gepost.\n${fout.slice(0, 500)}`);
  return { ok: false, id: rij.id, status: 'mislukt', fout };
}

type Controle = { gepubliceerd: boolean; media_id?: string; permalink?: string | null; detail: string };

/** Zoekt in de laatste media van het account een reel die bij deze rij hoort (caption + tijdstip). */
async function zoekMedia(rij: Rij): Promise<{ id: string; permalink: string | null } | null> {
  const lijst = await graph(`/${igId()}/media?fields=id,caption,permalink,timestamp&limit=15`);
  const sinds = new Date(rij.claim_op ?? rij.aangemaakt_op).getTime() - 15 * MIN;
  const begin = String(rij.caption ?? '').trim().slice(0, 40);
  for (const m of lijst?.data ?? []) {
    if (new Date(m.timestamp).getTime() < sinds) continue;
    if (begin && String(m.caption ?? '').trim().startsWith(begin)) return { id: String(m.id), permalink: m.permalink ?? null };
  }
  return null;
}

/** Bij twijfel: is de container al gepubliceerd, of staat het media-object al online? Alleen leesaanroepen. */
async function controleerContainer(rij: Rij): Promise<Controle> {
  const details: string[] = [];
  let publishedOfOnbekend = true;
  if (rij.container_id) {
    try {
      const st = await graph(`/${rij.container_id}?fields=status_code`);
      details.push(`container ${st.status_code}`);
      publishedOfOnbekend = st.status_code === 'PUBLISHED';
    } catch (e) {
      details.push(`container niet opvraagbaar: ${fouttekst(e)}`);
    }
  } else {
    details.push('geen container_id bekend');
  }
  if (publishedOfOnbekend) {
    try {
      const m = await zoekMedia(rij);
      if (m) return { gepubliceerd: true, media_id: m.id, permalink: m.permalink, detail: details.join('; ') };
      details.push('media-object niet gevonden in de laatste 15 posts');
    } catch (e) {
      details.push(`media zoeken mislukt: ${fouttekst(e)}`);
    }
  }
  return { gepubliceerd: false, detail: details.join('; ') };
}

/**
 * Een gepubliceerde reel vastleggen: media_id eerst, dan permalink en (alleen bij een zeker verse
 * publicatie) de eerste reactie. Het comment-id wordt teruggegeven en bewaard in `reactie_id`.
 */
async function afronden(
  admin: SupabaseClient,
  rij: Rij,
  mediaId: string,
  opties: { reactie: boolean; permalink?: string | null; herstel?: string },
): Promise<Uitkomst> {
  await admin
    .from('ig_trials')
    .update({ status: 'gepubliceerd', media_id: mediaId, gepost_op: new Date().toISOString() })
    .eq('id', rij.id);

  let permalink = opties.permalink ?? null;
  const opmerkingen: string[] = [];
  if (opties.herstel) opmerkingen.push(opties.herstel);
  if (!permalink) {
    try {
      const m = await graph(`/${mediaId}?fields=permalink`);
      permalink = m.permalink ?? null;
    } catch (e) {
      opmerkingen.push(`permalink: ${fouttekst(e)}`);
    }
  }
  let reactieId: string | null = null;
  if (rij.eerste_reactie && opties.reactie) {
    try {
      const c = await graph(`/${mediaId}/comments`, { method: 'POST', body: { message: rij.eerste_reactie } });
      reactieId = c?.id ? String(c.id) : null;
      if (!reactieId) opmerkingen.push('eerste reactie: Instagram gaf geen comment-id terug (controleer in de app)');
    } catch (e) {
      opmerkingen.push(`eerste reactie: ${fouttekst(e)}`);
    }
  } else if (rij.eerste_reactie && !opties.reactie) {
    opmerkingen.push('eerste reactie niet geplaatst (herstelde publicatie; plaats hem zelf als hij ontbreekt)');
  }
  await admin
    .from('ig_trials')
    .update({ permalink, reactie_id: reactieId, fout: opmerkingen.length ? opmerkingen.join(' | ').slice(0, 500) : null })
    .eq('id', rij.id);

  if (rij.gepland_op) {
    await meld(
      admin,
      `✅ ${titel(rij)}: staat nu live (${rij.soort === 'reel' ? 'op je account' : 'trial'}).\n${permalink ?? '(geen permalink)'}` +
        (opmerkingen.length ? `\nLet op: ${opmerkingen.join(' | ')}` : ''),
    );
  }
  return {
    ok: true,
    id: rij.id,
    status: 'gepubliceerd',
    media_id: mediaId,
    permalink,
    reactie_id: reactieId,
    opmerkingen,
  };
}

// ---- container + publiceren --------------------------------------------------------------------

/** Zet de video klaar bij Meta. Zonder media_publish komt er niets online; de container verloopt na 24 uur. */
async function nieuweContainer(admin: SupabaseClient, rij: Rij): Promise<string> {
  const videoUrl = publiekeUrl(admin, rij.pad);
  const omslagUrl = rij.omslag_pad ? publiekeUrl(admin, rij.omslag_pad) : null;
  const container = await graph(`/${igId()}/media`, {
    method: 'POST',
    body: {
      media_type: 'REELS',
      video_url: videoUrl,
      caption: rij.caption,
      ...(omslagUrl ? { cover_url: omslagUrl } : rij.thumb_offset_ms != null ? { thumb_offset: rij.thumb_offset_ms } : {}),
      ...(rij.soort === 'reel' ? { share_to_feed: true } : { trial_params: { graduation_strategy: 'MANUAL' } }),
    },
  });
  return String(container.id);
}

/** Maakt de container en legt de container_id vast, vóór er iets gepubliceerd wordt. */
async function maakContainer(admin: SupabaseClient, rij: Rij) {
  rij.container_id = await nieuweContainer(admin, rij);
  const { error } = await admin.from('ig_trials').update({ container_id: rij.container_id }).eq('id', rij.id);
  if (error) throw new Error(`container_id niet opgeslagen (${error.message}); NIET publiceren, container ${rij.container_id}`);
}

/** Pollen tot FINISHED, dan publiceren (precies één poging). */
async function voltooi(admin: SupabaseClient, rij: Rij, budget = POLL_BUDGET_MS): Promise<Uitkomst> {
  const start = Date.now();
  let leesFouten = 0;
  while (true) {
    let st: any;
    try {
      st = await graph(`/${rij.container_id}?fields=status_code,status`);
      leesFouten = 0;
    } catch (e) {
      // Alleen lezen: een storinkje is niet gevaarlijk. Blijft het stuk, dan wordt het 'controleren'.
      if (++leesFouten >= 3) return await naarControleren(admin, rij, `container-status ophalen mislukt: ${fouttekst(e)}`);
      await slaap(POLL_STAP_MS);
      continue;
    }
    const code = String(st.status_code ?? '');
    if (code === 'FINISHED') break;
    if (code === 'ERROR' || code === 'EXPIRED') {
      return await naarMislukt(admin, rij, `container ${code}: ${st.status ?? 'geen details'}`);
    }
    if (Date.now() - start > budget) {
      await admin.from('ig_trials').update({ status: 'verwerken', claim_op: new Date().toISOString() }).eq('id', rij.id);
      return { ok: true, id: rij.id, status: 'verwerken', container_status: code };
    }
    await slaap(POLL_STAP_MS);
  }

  // Claim: alleen één aanroep mag publiceren. Staat de rij daarna in 'publiceren' en komt er geen
  // antwoord meer (546, time-out), dan beslist de opruimronde na 5 minuten via de Graph API.
  const { data: geclaimd } = await admin
    .from('ig_trials')
    .update({ status: 'publiceren', claim_op: new Date().toISOString() })
    .eq('id', rij.id)
    .eq('status', 'verwerken')
    .select('id')
    .maybeSingle();
  if (!geclaimd) {
    const { data: nu } = await admin.from('ig_trials').select('*').eq('id', rij.id).single();
    return { ok: true, id: rij.id, status: nu?.status, media_id: nu?.media_id, permalink: nu?.permalink };
  }
  rij.claim_op = new Date().toISOString();

  let mediaId = '';
  try {
    const p = await graph(`/${igId()}/media_publish`, { method: 'POST', body: { creation_id: rij.container_id } });
    mediaId = String(p.id);
  } catch (e) {
    // Niet opnieuw proberen. Eerst kijken of Instagram hem toch heeft gepubliceerd.
    const c = await controleerContainer(rij);
    if (c.gepubliceerd && c.media_id) {
      return await afronden(admin, rij, c.media_id, {
        reactie: false,
        permalink: c.permalink,
        herstel: `publiceren gaf een fout (${fouttekst(e).slice(0, 120)}) maar de reel staat wel online`,
      });
    }
    return await naarControleren(admin, rij, `publiceren gaf een fout: ${fouttekst(e)} | controle: ${c.detail}`);
  }
  return await afronden(admin, rij, mediaId, { reactie: true });
}

// ---- de planner --------------------------------------------------------------------------------

/** Droge wachtrijrij: alles controleren behalve het posten zelf. */
async function droog(admin: SupabaseClient, rij: Rij): Promise<Uitkomst> {
  const videoUrl = publiekeUrl(admin, rij.pad);
  const omslagUrl = rij.omslag_pad ? publiekeUrl(admin, rij.omslag_pad) : null;
  const problemen: string[] = [];
  if (!(await bestaat(videoUrl))) problemen.push('video niet publiek bereikbaar');
  if (omslagUrl && !(await bestaat(omslagUrl))) problemen.push('omslag niet publiek bereikbaar');
  let account: unknown = null;
  try {
    const velden = GRAPH_HOST === 'graph.facebook.com' ? 'id,username' : 'user_id,username,account_type';
    account = await graph(`/${igId()}?fields=${velden}`);
  } catch (e) {
    problemen.push(`Instagram-account: ${fouttekst(e)}`);
  }
  if (problemen.length) return await naarMislukt(admin, rij, `droge run: ${problemen.join('; ')}`);
  await admin.from('ig_trials').update({ status: 'droog', fout: null, gepost_op: null }).eq('id', rij.id);
  await meld(admin, `🧪 IG-wachtrij: droge rij ${kort(rij)} door de cron opgepakt en gecontroleerd. Er is niets gepost.`);
  return { ok: true, id: rij.id, status: 'droog', instagram_account: account };
}

/**
 * Na een lange blokkade: alles wat nog gepland staat schuift evenveel hele dagen op, zodat de vaste tijden
 * en de volgorde blijven. De zojuist gemaakte container wordt niet gepubliceerd.
 * shortcut: rekent met dagen van 24 uur, dus rond een zomertijdwissel schuift het een uur.
 */
async function schuifOp(admin: SupabaseClient, rij: Rij, telaat: number): Promise<Uitkomst> {
  const dagen = Math.ceil(telaat / DAG);
  const later = (t: string) => iso(new Date(t).getTime() + dagen * DAG);
  const { data: rest } = await admin.from('ig_trials').select('id, gepland_op').eq('status', 'gepland');
  for (const r of rest ?? []) {
    const { error } = await admin.from('ig_trials').update({ gepland_op: later(r.gepland_op) }).eq('id', r.id).eq('status', 'gepland');
    if (error) throw new Error(`opschuiven mislukt: ${error.message}`);
  }
  await admin
    .from('ig_trials')
    .update({ status: 'gepland', gepland_op: later(rij.gepland_op), container_id: null, fout: null })
    .eq('id', rij.id);
  await meld(admin, `🔓 Instagram werkt weer. De hele wachtrij is ${dagen} dag(en) opgeschoven.\nEerstvolgende: ${titel(rij)}, ${tijd(later(rij.gepland_op))}.`);
  return { ok: true, id: rij.id, dagen };
}

const waar = (r: Rij) => (r.soort === 'reel' ? 'op je account' : 'trial');
const dagVan = (t: string | number) => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });
const uurVan = (t: string) => new Date(t).toLocaleTimeString('nl-NL', { timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit' });

/**
 * Elke ochtend om 9:00 (pg_cron): de planning van vandaag, open fouten, en een echte test. Die test zet de
 * eerstvolgende video klaar zonder te publiceren, zo blijkt een blokkade ruim op tijd.
 */
async function ochtendtest(admin: SupabaseClient): Promise<Uitkomst> {
  const { data } = await admin
    .from('ig_trials')
    .select('*')
    .eq('status', 'gepland')
    .eq('dry_run', false)
    .order('gepland_op', { ascending: true })
    .limit(50);
  const { data: stuk } = await admin
    .from('ig_trials')
    .select('*')
    .in('status', ['controleren', 'mislukt'])
    .gt('gepland_op', iso(Date.now() - 2 * DAG))
    .limit(5);
  const volgende = data?.[0];
  const vandaag = (data ?? []).filter((r: Rij) => dagVan(r.gepland_op) === dagVan(Date.now()));
  let fout: string | null = null;
  let hulp = '';
  try {
    if (volgende) await nieuweContainer(admin, volgende);
    else await graph(`/${igId()}?fields=id`);
  } catch (e) {
    fout = fouttekst(e);
    hulp = isBlokkade(e) ? blokkadeHulp(fout) : 'Vraag Dave om mee te kijken.';
  }

  const regels = [
    vandaag.length
      ? `☀️ Goedemorgen! Vandaag ${vandaag.length === 1 ? 'staat er 1 video' : `staan er ${vandaag.length} video's`} gepland.`
      : "☀️ Goedemorgen! Vandaag staan er geen video's gepland.",
  ];
  if (volgende) regels.push(`**Eerstvolgende:** ${titel(volgende)}, ${vandaag.length ? `om ${uurVan(volgende.gepland_op)}` : tijd(volgende.gepland_op)} (${waar(volgende)})`);
  if (vandaag.length > 1) regels.push('', ...vandaag.map((r: Rij) => `• ${uurVan(r.gepland_op)} ${titel(r)} (${waar(r)})`));
  regels.push('', fout ? `🔒 Instagram weigert op dit moment.\n${hulp}\n(${fout})` : '✅ Instagram werkt.');
  for (const r of stuk ?? []) regels.push(`⚠️ Niet goed gegaan: ${titel(r)} (${tijd(r.gepland_op)}). ${String(r.fout ?? '').slice(0, 150)}`);
  await meld(admin, regels.join('\n'));
  return { ok: !fout, vandaag: vandaag.length, gepland: data?.length ?? 0, fout };
}

// ---- agenda-link (ICS) -------------------------------------------------------------------------

/** De sleutel in de agenda-link is afgeleid van IG_TRIAL_SECRET: je kunt er alleen de planning mee lezen. */
async function agendaSleutel(): Promise<string> {
  const geheim = Deno.env.get('IG_TRIAL_SECRET')?.trim();
  if (!geheim) return '';
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`agenda:${geheim}`));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 40);
}

async function agenda(admin: SupabaseClient): Promise<Response> {
  const { data, error } = await admin
    .from('ig_trials')
    .select('id, caption, soort, status, gepland_op, permalink')
    .eq('dry_run', false)
    .in('status', ['gepland', 'verwerken', 'publiceren', 'gepubliceerd', 'controleren', 'mislukt'])
    .gt('gepland_op', iso(Date.now() - 30 * DAG))
    .order('gepland_op', { ascending: true })
    .limit(500);
  if (error) return antwoord(500, { error: 'agenda_mislukt' });
  const stempel = (t: string | number) => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const veilig = (t: string) => t.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, '\\n');
  const teken = (st: string) => (st === 'gepubliceerd' ? '✅' : st === 'controleren' || st === 'mislukt' ? '⚠️' : '🎬');
  const regels = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Histora//IG-wachtrij//NL', 'X-WR-CALNAME:Histora posts', 'REFRESH-INTERVAL;VALUE=DURATION:PT1H'];
  for (const r of data ?? []) {
    regels.push(
      'BEGIN:VEVENT',
      `UID:${r.id}@histora`,
      `DTSTAMP:${stempel(Date.now())}`,
      `DTSTART:${stempel(r.gepland_op)}`,
      `DTEND:${stempel(new Date(r.gepland_op).getTime() + 30 * MIN)}`,
      `SUMMARY:${veilig(`${teken(r.status)} ${titel(r)} (${waar(r)})`)}`,
      ...(r.permalink ? [`DESCRIPTION:${veilig(r.permalink)}`] : []),
      'END:VEVENT',
    );
  }
  return new Response([...regels, 'END:VCALENDAR', ''].join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}

async function wachtrij(admin: SupabaseClient): Promise<Uitkomst> {
  // 1. Opruimen: rijen waar een eerdere run is doodgegaan (546, time-out). Nooit opnieuw posten.
  const { data: lopend } = await admin
    .from('ig_trials')
    .select('*')
    .in('status', ['verwerken', 'publiceren'])
    .not('gepland_op', 'is', null);
  const opgeruimd: string[] = [];
  for (const r of lopend ?? []) {
    const oud = leeftijd(r.claim_op);
    if (r.status === 'publiceren' && oud > 5 * MIN) {
      const c = await controleerContainer(r);
      if (c.gepubliceerd && c.media_id) {
        await afronden(admin, r, c.media_id, {
          reactie: false,
          permalink: c.permalink,
          herstel: 'publiceren onderbroken, maar de reel staat wel online (hersteld door de opruimronde)',
        });
      } else {
        await naarControleren(admin, r, `publiceren onderbroken (546 of time-out); niet opnieuw gepost | ${c.detail}`);
      }
      opgeruimd.push(r.id);
    } else if (r.status === 'verwerken' && !r.container_id && oud > 5 * MIN) {
      const c = await controleerContainer(r);
      if (c.gepubliceerd && c.media_id) {
        await afronden(admin, r, c.media_id, { reactie: false, permalink: c.permalink, herstel: 'hersteld door de opruimronde' });
      } else {
        await naarControleren(admin, r, `containeraanmaak onderbroken, container onbekend; niet opnieuw gepost | ${c.detail}`);
      }
      opgeruimd.push(r.id);
    } else if (r.status === 'verwerken' && r.container_id && oud > 30 * MIN) {
      await naarControleren(admin, r, 'verwerking blijft hangen (> 30 min); niet opnieuw gepost');
      opgeruimd.push(r.id);
    }
  }

  // 2. Eén tegelijk: is er een rij die nog bezig is, vervolg die dan (of laat hem met rust).
  const { data: bezig } = await admin
    .from('ig_trials')
    .select('*')
    .in('status', ['verwerken', 'publiceren'])
    .not('gepland_op', 'is', null)
    .order('gepland_op', { ascending: true })
    .limit(1);
  if (bezig?.length) {
    const r = bezig[0];
    if (r.status === 'verwerken' && r.container_id && leeftijd(r.claim_op) > 60_000) {
      const { data: g } = await admin
        .from('ig_trials')
        .update({ claim_op: new Date().toISOString() })
        .eq('id', r.id)
        .eq('status', 'verwerken')
        .eq('claim_op', r.claim_op)
        .select('*')
        .maybeSingle();
      if (!g) return { ok: true, actie: 'overgeslagen', reden: 'andere run was sneller', opgeruimd };
      return { actie: 'vervolg', opgeruimd, ...(await voltooi(admin, g, CRON_BUDGET_MS)) };
    }
    return { ok: true, actie: 'wachten', id: r.id, status: r.status, opgeruimd };
  }

  // 3. Blokkade van Meta: rustig wachten tot de volgende poging.
  const { data: geblokkeerd } = await admin
    .from('ig_trials')
    .select('id')
    .eq('status', 'gepland')
    .like('fout', 'GEBLOKKEERD%')
    .gt('claim_op', iso(Date.now() - BLOKKADE_PAUZE))
    .limit(1);
  if (geblokkeerd?.length) return { ok: true, actie: 'gepauzeerd', opgeruimd };

  // 4. De oudste rij die aan de beurt is.
  const { data: aanDeBeurt } = await admin
    .from('ig_trials')
    .select('*')
    .eq('status', 'gepland')
    .lte('gepland_op', iso(Date.now()))
    .order('gepland_op', { ascending: true })
    .limit(1);
  if (!aanDeBeurt?.length) return { ok: true, actie: 'niets_te_doen', opgeruimd };
  const wasGeblokkeerd = String(aanDeBeurt[0].fout ?? '').startsWith('GEBLOKKEERD');
  const telaat = leeftijd(aanDeBeurt[0].gepland_op);

  // Een gemiste post niet direct achter een andere aan.
  if (telaat > 15 * MIN) {
    const { data: net } = await admin
      .from('ig_trials')
      .select('id')
      .eq('status', 'gepubliceerd')
      .gt('gepost_op', iso(Date.now() - INHAAL_RUIMTE))
      .limit(1);
    if (net?.length) return { ok: true, actie: 'inhalen_met_tussenruimte', opgeruimd };
  }

  const { data: rij } = await admin
    .from('ig_trials')
    .update({ status: 'verwerken', claim_op: new Date().toISOString(), fout: null })
    .eq('id', aanDeBeurt[0].id)
    .eq('status', 'gepland')
    .select('*')
    .maybeSingle();
  if (!rij) return { ok: true, actie: 'overgeslagen', reden: 'andere run was sneller', opgeruimd };

  if (rij.dry_run) return { actie: 'droog', opgeruimd, ...(await droog(admin, rij)) };

  const { data: eerder } = await admin
    .from('ig_trials')
    .select('id')
    .eq('pad', rij.pad)
    .eq('soort', rij.soort)
    .eq('status', 'gepubliceerd')
    .maybeSingle();
  if (eerder) return { actie: 'duplicaat', opgeruimd, ...(await naarMislukt(admin, rij, `video al gepubliceerd als ${rij.soort} (rij ${eerder.id})`)) };

  try {
    await maakContainer(admin, rij);
  } catch (e) {
    if (isBlokkade(e)) {
      // claim_op blijft staan: dat is het moment van deze poging (zie de pauze hierboven).
      const fout = fouttekst(e);
      await admin.from('ig_trials').update({ status: 'gepland', fout: `GEBLOKKEERD: ${fout}`.slice(0, 500) }).eq('id', rij.id);
      if (!wasGeblokkeerd) {
        await meld(admin, `🔒 Instagram is geblokkeerd, de wachtrij staat op pauze. Er gaat niets verloren.\n${blokkadeHulp(fout)}\nDaarna gaat de wachtrij binnen een half uur vanzelf verder.\n(${fout})`);
      }
      return { ok: false, actie: 'geblokkeerd', id: rij.id, fout, opgeruimd };
    }
    // Onzeker of er een container is ontstaan (time-out?): niet opnieuw proberen.
    return { actie: 'container', opgeruimd, ...(await naarControleren(admin, rij, `container maken gaf een fout: ${fouttekst(e)}`)) };
  }
  if (wasGeblokkeerd && telaat > INHAAL_MAX) return { actie: 'opgeschoven', opgeruimd, ...(await schuifOp(admin, rij, telaat)) };
  if (wasGeblokkeerd) await meld(admin, '🔓 Instagram werkt weer. Gemiste posts volgen nu met minstens 45 minuten ertussen.');
  return { actie: 'gepost_of_bezig', opgeruimd, ...(await voltooi(admin, rij, CRON_BUDGET_MS)) };
}

// ---- invoer ------------------------------------------------------------------------------------

/** Valideert de gedeelde velden van 'post' en 'plan'. Geeft een fout of de schone waarden. */
function leesInvoer(body: any): { fout: Response } | { v: Rij } {
  const videoPad = String(body.video_pad ?? '');
  const omslagPad = body.omslag_pad ? String(body.omslag_pad) : null;
  const caption = String(body.caption ?? '').trim();
  const reactie = body.eerste_reactie ? String(body.eerste_reactie).trim() : null;
  const thumbOffset = Number.isFinite(Number(body.thumb_offset_ms)) && body.thumb_offset_ms != null ? Number(body.thumb_offset_ms) : null;
  const soort = body.soort === 'reel' ? 'reel' : 'trial';

  if (!/^[0-9a-f]{32}\.(mp4|mov)$/.test(videoPad)) return { fout: antwoord(400, { error: 'video_pad_ongeldig' }) };
  if (omslagPad && !/^[0-9a-f]{32}\.jpe?g$/.test(omslagPad)) return { fout: antwoord(400, { error: 'omslag_pad_ongeldig' }) };
  if (caption.length > 2200) return { fout: antwoord(400, { error: 'caption_te_lang', max: 2200 }) };
  if ((caption.match(/#/g) ?? []).length > 30) return { fout: antwoord(400, { error: 'te_veel_hashtags', max: 30 }) };
  return { v: { pad: videoPad, omslag_pad: omslagPad, caption, eerste_reactie: reactie, thumb_offset_ms: thumbOffset, soort } };
}

Deno.serve(async (req: Request) => {
  const agendaCode = req.method === 'GET' ? new URL(req.url).searchParams.get('agenda') : null;
  if (req.method !== 'POST' && !agendaCode) return antwoord(405, { error: 'method_not_allowed' });
  if (agendaCode ? !gelijk(agendaCode, await agendaSleutel()) : !magAanroepen(req)) return antwoord(403, { error: 'niet_toegestaan' });

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return antwoord(500, { error: 'server_niet_geconfigureerd' });
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  if (agendaCode) return await agenda(admin);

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

    // ---- de planner (pg_cron) -----------------------------------------------------------------
    if (body?.action === 'wachtrij') {
      return antwoord(200, await wachtrij(admin));
    }
    if (body?.action === 'ochtendtest') {
      return antwoord(200, await ochtendtest(admin));
    }

    // ---- Jarvis-scout: alleen lezen (eigen reels + concurrenten) --------------------------------
    if (body?.action === 'stats') {
      return antwoord(200, await stats(Number(body.aantal) || 15, Array.isArray(body.concurrenten) ? body.concurrenten : []));
    }

    // ---- wachtrij beheren ---------------------------------------------------------------------
    if (body?.action === 'lijst') {
      const { data } = await admin
        .from('ig_trials')
        .select('id, soort, status, gepland_op, dry_run, gepost_op, permalink, reactie_id, fout, caption')
        .not('gepland_op', 'is', null)
        .order('gepland_op', { ascending: false })
        .limit(40);
      return antwoord(200, {
        ok: true,
        rijen: (data ?? []).map((r: Rij) => ({ ...r, caption: String(r.caption ?? '').slice(0, 60) })),
      });
    }

    if (body?.action === 'annuleer') {
      const { data } = await admin
        .from('ig_trials')
        .update({ status: 'geannuleerd' })
        .eq('id', String(body.id ?? ''))
        .eq('status', 'gepland')
        .select('id')
        .maybeSingle();
      if (!data) return antwoord(409, { error: 'niet_te_annuleren', detail: 'alleen rijen met status gepland' });
      return antwoord(200, { ok: true, id: data.id, status: 'geannuleerd' });
    }

    if (body?.action === 'opnieuw') {
      // Bewust een aparte handeling van de eigenaar: pas na controle in de Instagram-app.
      const wanneer = body.gepland_op ? new Date(String(body.gepland_op)) : new Date();
      if (Number.isNaN(wanneer.getTime())) return antwoord(400, { error: 'gepland_op_ongeldig' });
      const { data } = await admin
        .from('ig_trials')
        .update({ status: 'gepland', gepland_op: wanneer.toISOString(), container_id: null, fout: null })
        .eq('id', String(body.id ?? ''))
        .in('status', ['controleren', 'mislukt'])
        .select('id, gepland_op')
        .maybeSingle();
      if (!data) return antwoord(409, { error: 'niet_opnieuw_te_plannen', detail: 'alleen rijen met status controleren of mislukt' });
      return antwoord(200, { ok: true, id: data.id, status: 'gepland', gepland_op: data.gepland_op });
    }

    // ---- inplannen ----------------------------------------------------------------------------
    if (body?.action === 'plan') {
      const invoer = leesInvoer(body);
      if ('fout' in invoer) return invoer.fout;
      const wanneer = new Date(String(body.gepland_op ?? ''));
      if (Number.isNaN(wanneer.getTime())) return antwoord(400, { error: 'gepland_op_ongeldig' });
      if (wanneer.getTime() > Date.now() + 60 * 24 * 60 * MIN) return antwoord(400, { error: 'gepland_op_te_ver_weg', max_dagen: 60 });
      const droogRij = body.dry_run === true;

      const videoUrl = publiekeUrl(admin, invoer.v.pad);
      if (!(await bestaat(videoUrl))) return antwoord(400, { error: 'video_niet_publiek_bereikbaar' });
      if (invoer.v.omslag_pad && !(await bestaat(publiekeUrl(admin, invoer.v.omslag_pad)))) {
        return antwoord(400, { error: 'omslag_niet_publiek_bereikbaar' });
      }
      if (!droogRij) {
        const { data: dubbel } = await admin
          .from('ig_trials')
          .select('id, status, permalink')
          .eq('pad', invoer.v.pad)
          .eq('soort', invoer.v.soort)
          .eq('dry_run', false)
          .in('status', ['gepland', 'verwerken', 'publiceren', 'controleren', 'gepubliceerd'])
          .limit(1);
        if (dubbel?.length) return antwoord(409, { error: 'al_in_wachtrij_of_gepubliceerd', id: dubbel[0].id, status: dubbel[0].status });
      }
      const { data: rij, error } = await admin
        .from('ig_trials')
        .insert({ ...invoer.v, gepland_op: wanneer.toISOString(), dry_run: droogRij, status: 'gepland' })
        .select('id, soort, status, gepland_op, dry_run')
        .single();
      if (error || !rij) return antwoord(500, { error: 'logboek_mislukt', detail: error?.message });
      return antwoord(200, { ok: true, ...rij });
    }

    // ---- hervatten (directe post) -------------------------------------------------------------
    if (body?.action === 'verder') {
      const { data: rij } = await admin.from('ig_trials').select('*').eq('id', String(body.id ?? '')).maybeSingle();
      if (!rij) return antwoord(404, { error: 'rij_niet_gevonden' });
      if (rij.status !== 'verwerken' || rij.gepland_op) {
        return antwoord(200, { ok: true, id: rij.id, status: rij.status, media_id: rij.media_id, permalink: rij.permalink, reactie_id: rij.reactie_id, fout: rij.fout });
      }
      return antwoord(200, await voltooi(admin, rij));
    }

    // ---- direct posten ------------------------------------------------------------------------
    if (body?.action === 'post') {
      const invoer = leesInvoer(body);
      if ('fout' in invoer) return invoer.fout;
      const v = invoer.v;

      const videoUrl = publiekeUrl(admin, v.pad);
      const omslagUrl = v.omslag_pad ? publiekeUrl(admin, v.omslag_pad) : null;
      if (!(await bestaat(videoUrl))) return antwoord(400, { error: 'video_niet_publiek_bereikbaar' });
      if (omslagUrl && !(await bestaat(omslagUrl))) return antwoord(400, { error: 'omslag_niet_publiek_bereikbaar' });

      const { data: eerder } = await admin
        .from('ig_trials')
        .select('id, permalink')
        .eq('pad', v.pad)
        .eq('soort', v.soort)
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
          accountFout = fouttekst(e);
        }
        return antwoord(200, {
          ok: !accountFout,
          dry_run: true,
          soort: v.soort,
          video_url: videoUrl,
          omslag_url: omslagUrl,
          caption_lengte: v.caption.length,
          instagram_account: account,
          fout: accountFout,
        });
      }

      const { data: rij, error: insertFout } = await admin
        .from('ig_trials')
        .insert({ ...v, status: 'verwerken', claim_op: new Date().toISOString() })
        .select('*')
        .single();
      if (insertFout || !rij) return antwoord(500, { error: 'logboek_mislukt', detail: insertFout?.message });

      try {
        await maakContainer(admin, rij);
      } catch (e) {
        return antwoord(200, await naarControleren(admin, rij, `container maken gaf een fout: ${fouttekst(e)}`));
      }
      return antwoord(200, await voltooi(admin, rij));
    }

    return antwoord(400, { error: 'onbekende_actie' });
  } catch (e) {
    console.error('[ig-trial-post]', fouttekst(e));
    return antwoord(500, { error: 'onverwachte_fout', detail: fouttekst(e).slice(0, 300) });
  }
});
