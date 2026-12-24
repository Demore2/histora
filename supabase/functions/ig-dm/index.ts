/**
 * `ig-dm` — eigen DM-automaat (vervangt ManyChat). Plan: marketing/plan-eigen-dm.md.
 *
 * { action: 'test_lezen' } -> alleen lezen: welke rechten heeft de sleutel, en zien we de reacties
 *   van vreemden met naam? (22 dec 2026: ja, met naam en id.)
 * { action: 'test_dm', naam } -> stuurt ÉÉN echte DM, op de nieuwste HISTORY-reactie van precies dat
 *   account (laatste 10 posts, max 7 dagen oud).
 * { action: 'ronde', droog? } -> de automaat; pg_cron roept hem elke minuut aan (supabase/ig-dm-migratie.sql).
 *   Met droog: true alleen tonen wie een DM zou krijgen, er wordt niets verstuurd of opgeslagen.
 *
 * Bewust zo:
 * - De rij in `ig_dm` komt er VOOR het versturen (unieke comment_id en unieke persoon per post). Bij een
 *   fout of twijfel wordt er nooit opnieuw verstuurd, wel een Discord-melding.
 * - Alleen reacties die in hun geheel uit een trefwoord bestaan: "I love history" krijgt geen DM.
 * - Alleen reacties vanaf START; oudere zijn al met de hand of door ManyChat afgehandeld.
 * - Eén leesaanroep per ronde: deze sleutel deelt zijn limiet met de postwachtrij.
 *
 * Toegang: header `x-trial-secret` = edge-secret IG_TRIAL_SECRET (verify_jwt = false, zoals
 * `ig-trial-post`). De sleutel IG_ACCESS_TOKEN komt nooit in een antwoord.
 */

import { createClient, type SupabaseClient } from 'jsr:@supabase/supabase-js@2';

const START = Date.parse('2026-12-22T10:02:00Z');
const WEEK = 7 * 86_400_000; // Meta: een DM op een reactie mag tot 7 dagen erna
const MAX_PER_RONDE = 15;
const TREFWOORDEN = new Set(['history', 'histroy', 'app', 'link', 'download']);
const VULWOORDEN = new Set(['please', 'pls', 'plz', 'the', 'send', 'me']);
const OPENBAAR = [
  'Sent! Check your DMs 👑 (or your message requests)',
  "It's in your DMs. Choose your era wisely 👀 (check message requests too)",
  'Your time machine is in your DMs ⏳ (or in message requests)',
];

const API_VERSIE = Deno.env.get('IG_API_VERSION')?.trim() || 'v27.0';
const TOKEN = (Deno.env.get('IG_ACCESS_TOKEN') ?? '').trim();
const HOST = TOKEN.startsWith('EAA') ? 'graph.facebook.com' : 'graph.instagram.com';
const IG_ID = Deno.env.get('IG_USER_ID')?.trim() || 'me';

function antwoord(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

function gelijk(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let verschil = 0;
  for (let i = 0; i < a.length; i++) verschil |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return verschil === 0;
}

const schoon = (s: string) => (TOKEN ? s.replaceAll(TOKEN, '***') : s).slice(0, 300);

async function graph(pad: string, body?: unknown): Promise<any> {
  const r = await fetch(`https://${HOST}/${API_VERSIE}${pad}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${TOKEN}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15_000),
  });
  const json: any = await r.json().catch(() => ({}));
  if (!r.ok || json?.error) {
    const e = json?.error ?? {};
    throw new Error(`Instagram ${r.status}: ${e.message ?? 'geen uitleg'} (code ${e.code ?? '-'}/${e.error_subcode ?? '-'})`);
  }
  return json;
}

/** Eén mislukt onderdeel neemt de rest van de test niet mee. */
async function probeer<T>(doe: () => Promise<T>): Promise<T | { fout: string }> {
  try {
    return await doe();
  } catch (e) {
    return { fout: schoon(e instanceof Error ? e.message : String(e)) };
  }
}

async function testLezen() {
  const [rechten, paginas, media] = await Promise.all([
    probeer(async () => {
      const lijst = (await graph('/me/permissions')).data ?? [];
      return lijst.filter((p: any) => p.status === 'granted').map((p: any) => p.permission);
    }),
    probeer(async () =>
      ((await graph('/me/accounts?fields=id,name,instagram_business_account')).data ?? []).map((p: any) => ({
        id: p.id,
        naam: p.name,
        instagram: p.instagram_business_account?.id ?? null,
      })),
    ),
    probeer(async () => {
      const lijst = (await graph(`/${IG_ID}/media?fields=id,permalink,timestamp,comments_count&limit=10`)).data ?? [];
      return await Promise.all(
        lijst.map(async (m: any) => ({
          permalink: m.permalink,
          geplaatst: m.timestamp,
          volgens_teller: m.comments_count,
          reacties: await probeer(async () =>
            ((await graph(`/${m.id}/comments?fields=id,text,username,from,timestamp&limit=50`)).data ?? []).map((c: any) => ({
              tekst: String(c.text ?? '').slice(0, 60),
              naam: c.username ?? c.from?.username ?? null,
              heeft_from_id: !!c.from?.id,
              tijd: c.timestamp,
            })),
          ),
        })),
      );
    }),
  ]);
  return { ok: true, host: HOST, rechten, paginas, media };
}

const DM_LINKS = `🍎 iPhone: https://apps.apple.com/app/id6830119670

📱 Android: https://play.google.com/store/apps/details?id=com.chronicles.historyapp&referrer=utm_source%3Dinstagram%26utm_medium%3Ddm`;
const DM_TEKST = `You're in. 👑 Choose your time machine:\n\n${DM_LINKS}`;

type Verhaal = { verhaal_id: string; titel: string; tijdperk_naam: string };
const kaal = (t: string) => t.toLowerCase().replace(/^the /, '').replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Welk app-verhaal belooft deze caption? Alleen als er "full story" staat: eerst de naam na "full story of",
 * anders de eerste hashtag (#Stalin -> Joseph Stalin). Geen of meer dan één treffer = null (algemene DM).
 */
function beloofdVerhaal(caption: string, verhalen: Verhaal[]): Verhaal | null {
  if (!/full story/i.test(caption)) return null;
  const namen = [caption.match(/full story of ([^.!?\n]+)/i)?.[1], caption.match(/#([\p{L}\p{N}_]+)/u)?.[1]];
  for (const naam of namen) {
    const zoek = kaal(naam ?? '');
    if (zoek.length < 4) continue;
    const exact = verhalen.filter((x) => kaal(x.titel) === zoek || kaal(x.verhaal_id) === zoek);
    const treffers = exact.length ? exact : verhalen.filter((x) => kaal(x.titel).endsWith(zoek));
    if (treffers.length === 1) return treffers[0];
  }
  return null;
}

function dmTekst(caption: string, verhalen: Verhaal[]): string {
  const x = beloofdVerhaal(caption, verhalen);
  if (!x) return DM_TEKST;
  return `Your story is ready: ${x.titel} 👑\n\nGet the free app and find it under "${x.tijdperk_naam}":\n\n${DM_LINKS}`;
}

async function testDm(naam: string) {
  const media = (await graph(`/${IG_ID}/media?fields=id&limit=10`)).data ?? [];
  const lijsten = await Promise.all(
    media.map(async (m: any) => (await graph(`/${m.id}/comments?fields=id,text,username,timestamp&limit=50`)).data ?? []),
  );
  const reactie = lijsten
    .flat()
    .filter(
      (c: any) =>
        String(c.username ?? '').toLowerCase() === naam &&
        String(c.text ?? '').trim().toLowerCase() === 'history' &&
        Date.now() - Date.parse(c.timestamp) < 7 * 86_400_000,
    )
    .sort((a: any, b: any) => Date.parse(b.timestamp) - Date.parse(a.timestamp))[0];
  if (!reactie) return { ok: false, fout: `geen HISTORY-reactie van @${naam} gevonden (laatste 10 posts, 7 dagen)` };
  const r = await probeer(() =>
    graph(`/${IG_ID}/messages`, { recipient: { comment_id: reactie.id }, message: { text: DM_TEKST } }),
  );
  return { ok: !('fout' in r), naam, reactie_op: reactie.timestamp, resultaat: r };
}

/** Alleen een trefwoord, eventueel met "please" of "send me the" erbij. Emoji, leestekens en @namen tellen niet mee. */
function isAanvraag(tekst: string): boolean {
  const woorden = tekst.toLowerCase().replace(/@[a-z0-9._]+/g, ' ').match(/[\p{L}\p{N}]+/gu) ?? [];
  return woorden.some((w) => TREFWOORDEN.has(w)) && woorden.every((w) => TREFWOORDEN.has(w) || VULWOORDEN.has(w));
}

async function meld(admin: SupabaseClient, tekst: string) {
  try {
    let hook = Deno.env.get('DISCORD_WEBHOOK_IG')?.trim() || '';
    if (!hook) hook = String((await admin.rpc('ig_discord_webhook')).data ?? '');
    if (!hook) return console.error('[ig-dm] geen Discord-webhook:', tekst);
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: tekst.slice(0, 1900), allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) console.error('[ig-dm] Discord antwoordde', r.status);
  } catch (e) {
    console.error('[ig-dm] Discord mislukt:', schoon(String(e)));
  }
}

async function ronde(admin: SupabaseClient, droog: boolean) {
  const gelezen: any = await probeer(() =>
    graph(`/${IG_ID}/media?fields=id,permalink,caption,comments.limit(50){id,text,username,from,timestamp}&limit=10`),
  );
  if (gelezen.fout) {
    // Elke minuut melden is spam: een storing die blijft, komt eens per 3 uur op Discord.
    const nu = new Date();
    if (!droog && nu.getUTCMinutes() === 0 && nu.getUTCHours() % 3 === 0) {
      await meld(admin, `⚠️ DM-automaat kan de reacties niet lezen, er gaan nu geen DM's uit.\n${gelezen.fout}`);
    }
    return { ok: false, fout: gelezen.fout };
  }

  const kandidaten = (gelezen.data ?? [])
    .flatMap((m: any) => (m.comments?.data ?? []).map((c: any) => ({ ...c, media_id: String(m.id), permalink: m.permalink })))
    .filter((c: any) => {
      const t = Date.parse(c.timestamp);
      const naam = c.username ?? c.from?.username;
      return naam && naam !== 'gethistora' && t >= START && Date.now() - t < WEEK && isAanvraag(String(c.text ?? ''));
    })
    .map((c: any) => ({
      comment_id: String(c.id),
      media_id: c.media_id as string,
      permalink: c.permalink as string,
      naam: String(c.username ?? c.from?.username),
      persoon: String(c.from?.id ?? c.username),
    }))
    .reverse(); // oudste eerst
  const captions = new Map<string, string>((gelezen.data ?? []).map((m: any) => [String(m.id), String(m.caption ?? '')]));
  // Lukt de catalogus niet, dan gaat gewoon de algemene DM uit.
  const { data: catalogus, error: catalogusFout } = kandidaten.length
    ? await admin.from('story_catalog').select('verhaal_id, titel, tijdperk_naam').eq('actief', true)
    : { data: [], error: null };
  if (catalogusFout) console.error('[ig-dm] story_catalog:', catalogusFout.message);
  const tekstVoor = (mediaId: string) => dmTekst(captions.get(mediaId) ?? '', (catalogus ?? []) as Verhaal[]);
  if (droog) return { ok: true, droog: true, start: new Date(START).toISOString(), posts: gelezen.data?.length ?? 0, zou_sturen: kandidaten.map((k: any) => ({ ...k, dm: tekstVoor(k.media_id) })) };
  if (!kandidaten.length) return { ok: true, verstuurd: 0 };

  // Een ronde die halverwege afbrak laat 'bezig' achter: melden, nooit opnieuw versturen.
  const { data: vast } = await admin
    .from('ig_dm')
    .update({ status: 'controleren', fout: 'ronde afgebroken tijdens versturen' })
    .eq('status', 'bezig')
    .lt('aangemaakt_op', new Date(Date.now() - 5 * 60_000).toISOString())
    .select('naam, permalink');
  for (const v of vast ?? []) await meld(admin, `⚠️ DM-automaat: onzeker of @${v.naam} de DM kreeg. Kijk zelf even.\n${v.permalink}`);

  const { data: bekend, error } = await admin.from('ig_dm').select('comment_id').in('comment_id', kandidaten.map((k: any) => k.comment_id));
  if (error) throw new Error(`tabel ig_dm: ${error.message}`);
  const gehad = new Set((bekend ?? []).map((b: any) => b.comment_id));

  let verstuurd = 0;
  let mislukt = 0;
  for (const k of kandidaten.filter((x: any) => !gehad.has(x.comment_id)).slice(0, MAX_PER_RONDE)) {
    const { error: claimFout } = await admin.from('ig_dm').insert({ ...k, status: 'bezig' });
    if (claimFout?.code === '23505') continue; // al behandeld, of deze persoon kreeg al een DM bij deze post
    if (claimFout) throw new Error(`tabel ig_dm: ${claimFout.message}`);

    const dm: any = await probeer(() =>
      graph(`/${IG_ID}/messages`, { recipient: { comment_id: k.comment_id }, message: { text: tekstVoor(k.media_id) } }),
    );
    if (dm.fout) {
      mislukt++;
      await admin.from('ig_dm').update({ status: 'mislukt', fout: dm.fout }).eq('comment_id', k.comment_id);
      await meld(admin, `❌ DM-automaat: DM aan @${k.naam} is niet gelukt. Stuur hem zelf even.\n${dm.fout}\n${k.permalink}`);
      continue;
    }
    verstuurd++;
    await admin.from('ig_dm').update({ status: 'verstuurd', bericht_id: dm.message_id ?? null }).eq('comment_id', k.comment_id);

    const tekst = OPENBAAR[Math.floor(Math.random() * OPENBAAR.length)];
    const openbaar: any = await probeer(() => graph(`/${k.comment_id}/replies`, { message: tekst }));
    await admin
      .from('ig_dm')
      .update(openbaar.fout ? { fout: `openbaar antwoord: ${openbaar.fout}` } : { antwoord_id: openbaar.id ?? null })
      .eq('comment_id', k.comment_id);
    if (openbaar.fout) await meld(admin, `⚠️ DM-automaat: @${k.naam} kreeg de DM, maar het openbare antwoord lukte niet.\n${openbaar.fout}\n${k.permalink}`);
  }
  return { ok: true, verstuurd, mislukt };
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return antwoord(405, { error: 'method_not_allowed' });
  const geheim = Deno.env.get('IG_TRIAL_SECRET')?.trim();
  if (!geheim || !gelijk(req.headers.get('x-trial-secret') ?? '', geheim)) return antwoord(403, { error: 'niet_toegestaan' });
  if (!TOKEN) return antwoord(500, { error: 'IG_ACCESS_TOKEN ontbreekt' });
  const body = await req.json().catch(() => ({}));
  if (body?.action === 'test_lezen') return antwoord(200, await testLezen());
  if (body?.action === 'ronde') {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
    const uit: any = await probeer(() => ronde(admin, body.droog === true));
    if (uit.fout) console.error('[ig-dm]', uit.fout);
    return antwoord(200, uit);
  }
  if (body?.action === 'test_dm') {
    const naam = String(body.naam ?? '').trim().replace(/^@/, '').toLowerCase();
    if (!/^[a-z0-9._]{1,30}$/.test(naam)) return antwoord(400, { error: 'naam_ongeldig' });
    const uit = await probeer(() => testDm(naam));
    return antwoord(200, uit);
  }
  return antwoord(400, { error: 'onbekende_actie' });
});
