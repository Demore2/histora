#!/usr/bin/env node
// ig-trial.mjs: zet een Instagram trial reel (of gewone reel) op Instagram via de edge function
// `ig-trial-post`, direct of op een geplande tijd uit de wachtrij.
//
//   node marketing/ig-trial.mjs <video.mp4> --caption-file <caption.txt> [opties]
//
// Standaard is dit een DROGE RUN: de bestanden gaan naar de bucket, de function controleert of
// Meta ze kan ophalen en of de sleutel werkt (alleen een leesaanroep), maar er wordt NIETS gepost en
// niets ingepland. Pas met --post gebeurt het echt:
//   - zonder --om: de reel gaat nu meteen naar Instagram (trial, graduation altijd MANUAL)
//   - met --om:    de reel komt in de wachtrij; de planner (pg_cron, elke 5 min) post hem op die tijd,
//                  ook als je pc uit staat. Je krijgt een Discord-melding bij succes of een fout.
//
// Opties:
//   --omslag <bestand>        omslag; png wordt met ffmpeg naar jpeg omgezet (Meta eist jpeg)
//   --reactie-file <bestand>  tekst van de eerste reactie (vereist instagram_business_manage_comments)
//   --thumb-offset <ms>       kader uit de video als omslag (alleen zonder --omslag)
//   --om "2026-12-05 17:00"   plan voor dit tijdstip (Europe/Amsterdam) in plaats van nu te posten
//   --reel                    gewone reel voor volgers (geen trial); standaard is het een trial
//   --droge-rij               met --om --post: een DROGE rij in de wachtrij (de cron controleert alles
//                             en meldt het op Discord, maar post niets). Voor testen.
//   --lokaal                  alleen de bestanden controleren, niets uploaden
//   --post                    echt posten / echt inplannen
//
// Wachtrij beheren (geen video nodig):
//   --lijst                   toon de wachtrij
//   --annuleer <id>           haal een geplande post weg (alleen status gepland)
//   --opnieuw <id> [--om ..]  zet een rij op 'controleren' of 'mislukt' terug in de wachtrij. ALLEEN
//                             doen nadat je in de Instagram-app hebt gezien dat de reel er NIET staat,
//                             anders krijg je een dubbele reel. Zonder --om: meteen aan de beurt.
//
// Nodig in .env.local (staat niet in git): EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY
// (staan er al) en IG_TRIAL_SECRET (dezelfde waarde als het edge-secret). Nooit de IG-sleutel hier.
// Zie handboek/juridisch-account-feedback-beheer.md -> "Trial reel engine".

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const MAX_SEC = 81; // toon-shorts mogen ~90 s sinds 9 dec (eigenaar); machine max 81 s
const TIJDZONE = 'Europe/Amsterdam';
const hier = path.dirname(fileURLToPath(import.meta.url));

function leesEnv() {
  const env = { ...process.env };
  const f = path.join(hier, '..', '.env.local');
  if (fs.existsSync(f)) {
    for (const regel of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
      const m = regel.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  }
  return env;
}

/** "2026-12-05 17:00" (Amsterdamse wandtijd) -> ISO-string in UTC. Zomer- en wintertijd kloppen. */
function amsterdamNaarIso(tekst) {
  const m = String(tekst).trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if (!m) throw new Error(`--om moet "JJJJ-MM-DD UU:MM" zijn, kreeg "${tekst}"`);
  const [j, mo, d, u, mi] = m.slice(1).map(Number);
  const wand = Date.UTC(j, mo - 1, d, u, mi);
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIJDZONE, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  });
  const verschuiving = (utc) => {
    const p = Object.fromEntries(fmt.formatToParts(new Date(utc)).map((x) => [x.type, x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - utc;
  };
  let utc = wand - verschuiving(wand);
  utc = wand - verschuiving(utc);
  const check = Object.fromEntries(fmt.formatToParts(new Date(utc)).map((x) => [x.type, x.value]));
  if (Number(check.hour) !== u || Number(check.minute) !== mi) throw new Error(`${tekst} bestaat niet in ${TIJDZONE} (zomertijd-sprong)`);
  return new Date(utc).toISOString();
}

const weergave = (isoTekst) =>
  isoTekst ? new Date(isoTekst).toLocaleString('nl-NL', { timeZone: TIJDZONE, dateStyle: 'short', timeStyle: 'short' }) : '-';

const args = process.argv.slice(2);
const vlag = (n) => args.includes(n);
const waarde = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const waardeIndices = new Set(
  ['--caption-file', '--omslag', '--reactie-file', '--thumb-offset', '--om', '--annuleer', '--opnieuw']
    .map((n) => args.indexOf(n) + 1)
    .filter((i) => i > 0),
);

// ---- verbinding (gedeeld door beheer en posten) ------------------------------------------------
function verbinding() {
  const env = leesEnv();
  const supaUrl = env.EXPO_PUBLIC_SUPABASE_URL;
  const anon = env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const geheim = env.IG_TRIAL_SECRET;
  if (!supaUrl || !anon) {
    console.error('EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ontbreken in .env.local');
    process.exit(1);
  }
  if (!geheim) {
    console.error('IG_TRIAL_SECRET ontbreekt in .env.local (zelfde waarde als het edge-secret).');
    process.exit(1);
  }
  const functie = `${supaUrl}/functions/v1/ig-trial-post`;
  async function roep(body) {
    const r = await fetch(functie, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-trial-secret': geheim },
      body: JSON.stringify(body),
    });
    const tekst = await r.text();
    let json;
    try {
      json = JSON.parse(tekst);
    } catch {
      json = { error: `geen JSON (${r.status})`, detail: tekst.slice(0, 200) };
    }
    return { status: r.status, json };
  }
  const supa = createClient(supaUrl, anon, { auth: { persistSession: false } });
  async function upload(bestand, soort, contentType) {
    const { status, json } = await roep({ action: 'upload_url', soort });
    if (!json.ok) throw new Error(`upload_url (${status}): ${JSON.stringify(json)}`);
    const { error } = await supa.storage.from('ig-trials').uploadToSignedUrl(json.pad, json.token, fs.readFileSync(bestand), { contentType });
    if (error) throw new Error(`upload mislukt: ${error.message}`);
    console.log(`geupload (${soort}): ${json.publieke_url}`);
    return json.pad;
  }
  return { roep, upload };
}

// ---- wachtrij beheren --------------------------------------------------------------------------
if (vlag('--lijst') || waarde('--annuleer') || waarde('--opnieuw')) {
  try {
    const { roep } = verbinding();
    if (vlag('--lijst')) {
      const { status, json } = await roep({ action: 'lijst' });
      if (!json.ok) throw new Error(`lijst (${status}): ${JSON.stringify(json)}`);
      if (!json.rijen.length) console.log('De wachtrij is leeg.');
      for (const r of [...json.rijen].reverse()) {
        console.log(
          `${weergave(r.gepland_op).padEnd(16)} ${r.soort.padEnd(5)} ${r.status.padEnd(12)}${r.dry_run ? ' [droog]' : ''} ${r.id}  ${r.caption}` +
            (r.permalink ? `\n${' '.repeat(17)}${r.permalink}` : '') +
            (r.fout ? `\n${' '.repeat(17)}! ${r.fout}` : ''),
        );
      }
    } else if (waarde('--annuleer')) {
      const { status, json } = await roep({ action: 'annuleer', id: waarde('--annuleer') });
      console.log(status === 200 ? `Geannuleerd: ${json.id}` : `Niet geannuleerd (${status}): ${JSON.stringify(json)}`);
      process.exit(status === 200 ? 0 : 1);
    } else {
      const om = waarde('--om');
      const { status, json } = await roep({ action: 'opnieuw', id: waarde('--opnieuw'), ...(om ? { gepland_op: amsterdamNaarIso(om) } : {}) });
      console.log(
        status === 200
          ? `Weer in de wachtrij: ${json.id}, aan de beurt ${weergave(json.gepland_op)} (de planner pakt hem binnen 5 min na dat tijdstip op).`
          : `Niet opnieuw ingepland (${status}): ${JSON.stringify(json)}`,
      );
      process.exit(status === 200 ? 0 : 1);
    }
  } catch (e) {
    console.error('Fout:', e.message);
    process.exit(1);
  }
  process.exit(0);
}

const videoArg = args.find((a, i) => !a.startsWith('--') && !waardeIndices.has(i));
const captionFile = waarde('--caption-file');
if (!videoArg || !captionFile) {
  console.error(
    'Gebruik: node marketing/ig-trial.mjs <video.mp4> --caption-file <caption.txt> [--omslag x.png] [--reactie-file r.txt] [--om "2026-12-05 17:00"] [--reel] [--post]\n' +
      '         node marketing/ig-trial.mjs --lijst | --annuleer <id> | --opnieuw <id>',
  );
  process.exit(2);
}

const video = path.resolve(videoArg);
const caption = fs.readFileSync(path.resolve(captionFile), 'utf8').replace(/\r\n/g, '\n').trim();
const reactie = waarde('--reactie-file') ? fs.readFileSync(path.resolve(waarde('--reactie-file')), 'utf8').replace(/\r\n/g, '\n').trim() : null;
const echt = vlag('--post');
const soort = vlag('--reel') ? 'reel' : 'trial';
let geplandOp = null;
if (waarde('--om')) {
  try {
    geplandOp = amsterdamNaarIso(waarde('--om'));
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  if (new Date(geplandOp).getTime() < Date.now()) console.warn(`Let op: ${waarde('--om')} ligt in het verleden; de planner post hem bij de eerstvolgende ronde.`);
}

const ff = (bin) => (process.platform === 'win32' && fs.existsSync(`G:/dev-tools/ffmpeg/${bin}.exe`) ? `G:/dev-tools/ffmpeg/${bin}.exe` : bin);

// ---- lokale controles ------------------------------------------------------------------------
const fouten = [];
if (!fs.existsSync(video)) fouten.push(`video bestaat niet: ${video}`);
if (!caption) fouten.push('caption is leeg');
if (caption.length > 2200) fouten.push(`caption te lang: ${caption.length} > 2200`);
if ((caption.match(/#/g) ?? []).length > 30) fouten.push('meer dan 30 hashtags');
if (fouten.length === 0) {
  try {
    const s = Number(execFileSync(ff('ffprobe'), ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).toString().trim());
    if (s > MAX_SEC) fouten.push(`video is ${s.toFixed(1)} s; shorts mogen max ${MAX_SEC} s (feedback-shorts-max-58s)`);
    if (s < 3) fouten.push('video korter dan 3 s (minimum van Meta)');
    console.log(`video: ${path.basename(video)}  ${s.toFixed(1)} s  ${(fs.statSync(video).size / 1048576).toFixed(1)} MB`);
  } catch {
    console.warn('ffprobe niet gevonden: lengte niet gecontroleerd');
  }
}

// Omslag: Meta eist jpeg (sRGB, 9:16 aanbevolen).
let omslag = waarde('--omslag') ? path.resolve(waarde('--omslag')) : null;
if (omslag && !fs.existsSync(omslag)) fouten.push(`omslag bestaat niet: ${omslag}`);
if (omslag && !/\.jpe?g$/i.test(omslag) && fouten.length === 0) {
  const uit = path.join(os.tmpdir(), `ig-omslag-${Date.now()}.jpg`);
  execFileSync(ff('ffmpeg'), ['-y', '-loglevel', 'error', '-i', omslag, '-q:v', '2', '-pix_fmt', 'yuvj420p', uit]);
  console.log(`omslag omgezet naar jpeg: ${uit}`);
  omslag = uit;
}
if (fouten.length) {
  console.error('Niet doorgegaan:\n- ' + fouten.join('\n- '));
  process.exit(1);
}
console.log(`soort: ${soort === 'reel' ? 'gewone reel (volgers)' : 'trial reel (graduation MANUAL)'}${geplandOp ? `, gepland voor ${weergave(geplandOp)} (${TIJDZONE})` : ''}`);
console.log(`caption: ${caption.length} tekens${reactie ? `, eerste reactie: ${reactie.length} tekens` : ''}`);
if (vlag('--lokaal')) {
  console.log('Lokale controle OK (--lokaal: niets geupload).');
  process.exit(0);
}

// ---- upload + aanroep ------------------------------------------------------------------------
const { roep, upload } = verbinding();

try {
  const videoPad = await upload(video, 'video', 'video/mp4');
  const omslagPad = omslag ? await upload(omslag, 'omslag', 'image/jpeg') : null;
  const offset = waarde('--thumb-offset');
  const basis = {
    video_pad: videoPad,
    omslag_pad: omslagPad,
    caption,
    eerste_reactie: reactie,
    soort,
    ...(offset !== undefined ? { thumb_offset_ms: Number(offset) } : {}),
  };

  // Geplande post: in de wachtrij, niets posten nu.
  if (geplandOp) {
    if (!echt) {
      const { status, json } = await roep({ action: 'post', ...basis, dry_run: true });
      console.log(`\nDroge controle (${status}):`);
      console.log(JSON.stringify(json, null, 2));
      console.log(`\nDit was een droge run: er is niets ingepland en niets gepost. Voeg --post toe om hem om ${weergave(geplandOp)} in de wachtrij te zetten.`);
      process.exit(json.ok === false ? 1 : 0);
    }
    const { status, json } = await roep({ action: 'plan', ...basis, gepland_op: geplandOp, dry_run: vlag('--droge-rij') });
    console.log(`\nAntwoord (${status}):`);
    console.log(JSON.stringify(json, null, 2));
    if (json.ok) {
      console.log(`\nIngepland: ${json.id}. De planner post hem ${weergave(json.gepland_op)} (binnen 5 min na dat tijdstip). Wachtrij: --lijst, weghalen: --annuleer ${json.id}`);
    }
    process.exit(json.ok ? 0 : 1);
  }

  let { status, json } = await roep({ action: 'post', ...basis, dry_run: !echt });
  // Verwerken duurt soms langer dan een function mag lopen: hervat tot het klaar is.
  for (let i = 0; echt && json.status === 'verwerken' && i < 20; i++) {
    console.log('Instagram verwerkt de video nog, ik wacht...');
    ({ status, json } = await roep({ action: 'verder', id: json.id }));
  }

  console.log(`\nAntwoord (${status}):`);
  console.log(JSON.stringify(json, null, 2));
  if (!echt) console.log('\nDit was een droge run: er is niets gepost. Voeg --post toe om echt te posten.');
  if (json.status === 'gepubliceerd') {
    console.log(`\n${soort === 'reel' ? 'Reel' : 'Trial reel'} staat online.${json.reactie_id ? ` Eerste reactie: ${json.reactie_id}.` : ''}`);
  }
  if (json.status === 'controleren') {
    console.log('\nStatus CONTROLEREN: er is NIET opnieuw gepost. Kijk in de Instagram-app of de reel er staat voordat je iets herhaalt.');
  }
  process.exit(json.ok === false ? 1 : 0);
} catch (e) {
  console.error('Fout:', e.message);
  process.exit(1);
}
