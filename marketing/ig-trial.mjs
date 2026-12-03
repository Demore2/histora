#!/usr/bin/env node
// ig-trial.mjs: zet één trial reel op Instagram via de edge function `ig-trial-post`.
//
//   node marketing/ig-trial.mjs <video.mp4> --caption-file <caption.txt> [opties]
//
// Standaard is dit een DROGE RUN: de bestanden gaan naar de bucket, de function controleert of
// Meta ze kan ophalen en of de sleutel werkt (alleen een leesaanroep), maar er wordt NIETS gepost.
// Pas met --post gaat de reel echt als trial naar Instagram (graduation altijd MANUAL: nooit
// automatisch aan volgers; dat kies je zelf in de Instagram-app).
//
// Opties:
//   --omslag <bestand>        omslag; png wordt met ffmpeg naar jpeg omgezet (Meta eist jpeg)
//   --reactie-file <bestand>  tekst van de eerste reactie (vereist instagram_business_manage_comments)
//   --thumb-offset <ms>       kader uit de video als omslag (alleen zonder --omslag)
//   --lokaal                  alleen de bestanden controleren, niets uploaden
//   --post                    echt posten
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

const MAX_SEC = 58;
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

const args = process.argv.slice(2);
const vlag = (n) => args.includes(n);
const waarde = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const waardeIndices = new Set(
  ['--caption-file', '--omslag', '--reactie-file', '--thumb-offset'].map((n) => args.indexOf(n) + 1).filter((i) => i > 0),
);
const videoArg = args.find((a, i) => !a.startsWith('--') && !waardeIndices.has(i));
const captionFile = waarde('--caption-file');
if (!videoArg || !captionFile) {
  console.error('Gebruik: node marketing/ig-trial.mjs <video.mp4> --caption-file <caption.txt> [--omslag x.png] [--reactie-file r.txt] [--post]');
  process.exit(2);
}

const video = path.resolve(videoArg);
const caption = fs.readFileSync(path.resolve(captionFile), 'utf8').replace(/\r\n/g, '\n').trim();
const reactie = waarde('--reactie-file') ? fs.readFileSync(path.resolve(waarde('--reactie-file')), 'utf8').replace(/\r\n/g, '\n').trim() : null;
const echt = vlag('--post');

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
console.log(`caption: ${caption.length} tekens${reactie ? `, eerste reactie: ${reactie.length} tekens` : ''}`);
if (vlag('--lokaal')) {
  console.log('Lokale controle OK (--lokaal: niets geupload).');
  process.exit(0);
}

// ---- upload + aanroep ------------------------------------------------------------------------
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

try {
  const videoPad = await upload(video, 'video', 'video/mp4');
  const omslagPad = omslag ? await upload(omslag, 'omslag', 'image/jpeg') : null;
  const offset = waarde('--thumb-offset');
  const aanvraag = {
    action: 'post',
    video_pad: videoPad,
    omslag_pad: omslagPad,
    caption,
    eerste_reactie: reactie,
    ...(offset !== undefined ? { thumb_offset_ms: Number(offset) } : {}),
    dry_run: !echt,
  };

  let { status, json } = await roep(aanvraag);
  // Verwerken duurt soms langer dan een function mag lopen: hervat tot het klaar is.
  for (let i = 0; echt && json.status === 'verwerken' && i < 20; i++) {
    console.log('Instagram verwerkt de video nog, ik wacht...');
    ({ status, json } = await roep({ action: 'verder', id: json.id }));
  }

  console.log(`\nAntwoord (${status}):`);
  console.log(JSON.stringify(json, null, 2));
  if (!echt) console.log('\nDit was een droge run: er is niets gepost. Voeg --post toe om echt te posten.');
  if (json.status === 'gepubliceerd') {
    console.log('\nTrial reel staat online. Open de Instagram-app om hem te bekijken of later naar volgers te "graduaten".');
  }
  process.exit(json.ok === false ? 1 : 0);
} catch (e) {
  console.error('Fout:', e.message);
  process.exit(1);
}
