#!/usr/bin/env node
/**
 * Jarvis-scout: haalt alle cijfers op zonder AI en schrijft ze naar jarvis/data/.
 *
 *   node jarvis/scout.mjs            -> cijfers ophalen + data.js voor het dashboard
 *   node jarvis/scout.mjs --live     -> idem, maar de rest hooguit 1x per uur (live.mjs, elk kwartier)
 *   node jarvis/scout.mjs --bouw     -> alleen data.js opnieuw bouwen (na een nieuw advies of nieuwe taken)
 *
 * Bronnen (elk los; één kapotte bron neemt de rest niet mee):
 *   app       -> edge function beheer-dashboard (RevenueCat, Analytics, AdMob, Play, App Store), 7 dagen
 *   instagram -> edge function ig-trial-post {action:'stats'} (eigen reels + concurrenten)
 *   youtube   -> YouTube Data + Analytics API (kanalen.mjs; 1x inloggen met youtube-login.mjs)
 *   tiktok    -> openbare profielcijfers, zonder login (kanalen.mjs)
 *
 * Geheim: IG_TRIAL_SECRET uit .env.local (zelfde waarde als het edge-secret). Uitvoer in jarvis/data/
 * staat in .gitignore: daar staan omzet en stats in.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyseer, code, verrijk } from './analyse.mjs';
import { haalTiktok, haalYoutube, youtubeGekoppeld } from './kanalen.mjs';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HIER, '..');
const DATA = path.join(HIER, 'data');
fs.mkdirSync(path.join(DATA, 'geschiedenis'), { recursive: true });

function leesEnv() {
  const uit = {};
  for (const f of ['.env', '.env.local']) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) continue;
    for (const r of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
      const m = r.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m) uit[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
    }
  }
  return uit;
}
const leesJson = (p, standaard) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return standaard;
  }
};

/** Eerst naast het bestand schrijven, dan omwisselen: het dashboard leest zo nooit een half bestand. */
function schrijf(naam, tekst) {
  const doel = path.join(DATA, naam);
  fs.writeFileSync(`${doel}.nieuw`, tekst);
  fs.renameSync(`${doel}.nieuw`, doel);
}

async function functie(naam, body, env) {
  const url = `${env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/${naam}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-trial-secret': env.IG_TRIAL_SECRET },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(120_000),
  });
  const tekst = await r.text();
  let json;
  try {
    json = JSON.parse(tekst);
  } catch {
    json = null;
  }
  if (!r.ok) throw new Error(`${naam} ${r.status}: ${(json?.error ?? tekst).toString().slice(0, 160)}`);
  return json;
}

async function haalOp() {
  const env = leesEnv();
  const log = [];
  const stap = (t) => {
    const regel = `[${new Date().toTimeString().slice(0, 8)}] ${t}`;
    log.push(regel);
    console.log(regel);
  };
  if (!env.IG_TRIAL_SECRET || !env.EXPO_PUBLIC_SUPABASE_URL) {
    throw new Error('IG_TRIAL_SECRET of EXPO_PUBLIC_SUPABASE_URL ontbreekt in .env.local');
  }
  const conc = leesJson(path.join(HIER, 'concurrenten.json'), { groot: [], klein: [] });
  const bronnen = {};
  // bij een fout blijven de laatste goede cijfers staan, met status 'fout' erbij
  const oud = leesJson(path.join(DATA, 'cijfers.json'), {});
  const uurOud = !(Date.now() - new Date(oud.uur_opgehaald ?? 0) < 58 * 60_000);
  const alles = !process.argv.includes('--live') || uurOud || oud.bronnen?.app?.status !== 'ok';

  if (!alles) {
    bronnen.app = oud.bronnen.app;
    stap('APP ........ OK (1x per uur)');
  } else try {
    stap('SCOUT: app-cijfers ophalen (RevenueCat, Analytics, AdMob, Play, App Store)...');
    bronnen.app = { status: 'ok', ...(await functie('beheer-dashboard', { dagen: 7, vers: true }, env)) };
    stap('APP ........ OK');
  } catch (e) {
    bronnen.app = { ...oud.bronnen?.app, status: 'fout', melding: e.message };
    stap(`APP ........ FOUT (${e.message})`);
  }

  stap('SCOUT: Instagram + concurrenten ophalen...');
  try {
    const ig = await functie('ig-trial-post', { action: 'stats', aantal: 15, concurrenten: alles ? [...conc.groot, ...conc.klein] : [] }, env);
    for (const c of ig.concurrenten ?? []) c.groep = conc.groot.includes(c.username) ? 'groot' : 'klein';
    if (!alles) ig.concurrenten = oud.bronnen.instagram?.concurrenten ?? [];
    bronnen.instagram = { status: 'ok', ...ig };
    stap('INSTAGRAM .. OK');
  } catch (e) {
    bronnen.instagram = { ...oud.bronnen?.instagram, status: 'fout', melding: e.message };
    stap(`INSTAGRAM .. FOUT (${e.message})`);
  }

  const kanaal = async (naam, label, haal) => {
    if (!alles && oud.bronnen?.[naam]?.status === 'ok') {
      bronnen[naam] = oud.bronnen[naam];
      stap(`${label} OK (1x per uur)`);
      return;
    }
    try {
      bronnen[naam] = { status: 'ok', ...(await haal()) };
      stap(`${label} OK${bronnen[naam].analytics_fout ? ` (kijktijd: FOUT, ${bronnen[naam].analytics_fout})` : ''}`);
    } catch (e) {
      bronnen[naam] = { ...oud.bronnen?.[naam], status: 'fout', melding: e.message };
      stap(`${label} FOUT (${e.message})`);
    }
  };
  if (youtubeGekoppeld(env)) await kanaal('youtube', 'YOUTUBE ....', () => haalYoutube(env));
  else {
    bronnen.youtube = { status: 'niet_gekoppeld', melding: 'Nog 1x inloggen: node jarvis/youtube-login.mjs' };
    stap('YOUTUBE .... NIET GEKOPPELD');
  }
  await kanaal('tiktok', 'TIKTOK .....', haalTiktok);

  const nu = Date.now();
  const ig = bronnen.instagram;
  const media = Array.isArray(ig.media) ? ig.media : [];
  const verloop = leesJson(path.join(DATA, 'verloop.json'), []).filter((v) => nu - v.t < 7 * 864e5);
  if (ig.status === 'ok') verrijk(media, leesJson(path.join(HIER, 'reels.json'), {}), verloop, nu);
  const analyse = analyseer({
    media, volgers: ig.account?.followers_count, verloop, nu,
    fouten: [['app', 'App-cijfers'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok']]
      .filter(([b]) => bronnen[b].status === 'fout').map(([, naam]) => naam),
  });
  if (ig.status === 'ok') {
    verloop.push({ t: nu, volgers: ig.account?.followers_count, views: Object.fromEntries(media.map((m) => [code(m), m.views])) });
    schrijf('verloop.json', JSON.stringify(verloop));
  }

  const cijfers = { opgehaald: new Date(nu).toISOString(), uur_opgehaald: alles ? new Date(nu).toISOString() : oud.uur_opgehaald, analyse, bronnen, log };
  schrijf('cijfers.json', JSON.stringify(cijfers, null, 2));
  fs.writeFileSync(
    path.join(DATA, 'geschiedenis', `${new Date().toISOString().slice(0, 10)}.json`),
    JSON.stringify(cijfers),
  );
  stap('SCOUT klaar: jarvis/data/cijfers.json');
}

/** data.js = alles wat het dashboard toont, als script (werkt vanaf file://, geen server nodig). */
function bouw() {
  const data = {
    cijfers: leesJson(path.join(DATA, 'cijfers.json'), null),
    advies: leesJson(path.join(DATA, 'advies.json'), null),
    ...(({ taken = [], doel = null }) => ({ taken, doel }))(leesJson(path.join(HIER, 'taken.json'), {})),
    gebouwd: new Date().toISOString(),
  };
  schrijf('data.js', `window.JARVIS = ${JSON.stringify(data)};\n`);
  console.log('Dashboard bijgewerkt: jarvis/data/data.js');
}

if (!process.argv.includes('--bouw')) {
  try {
    await haalOp();
  } catch (e) {
    console.error(`SCOUT gestopt: ${e.message}`);
  }
}
bouw();
