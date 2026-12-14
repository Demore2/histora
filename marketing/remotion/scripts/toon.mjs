#!/usr/bin/env node
/**
 * Toon-machine: een video = video.json, een commando.
 *   node scripts/toon.mjs <video-map | pad/naar/werk/video.json> [--droog] [--forceer] [--zonder-whisper] [--stem-bron=stem|mp4]
 * Zie src/toon/README.md. Exitcodes: 0 klaar, 10 video.json ongeldig, 20 stem, 30 render, 40 audio, 50 controle mislukt, 60 loopt al, 1 onverwacht.
 * Alle uitvoer gaat ook naar <map>/werk/machine.log; de status staat in <map>/werk/status.json.
 */
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const ELEVEN = process.env.TOON_ELEVEN ?? 'G:/dev-tools/stem/eleven.py';
const PYTHON = process.env.TOON_PYTHON ?? 'python';
const FPS = 30;
const MAXDUUR = 81; // s; toon-shorts: harde grens 1:20 (eigenaar 9 dec), mik op 78-80 s (was 58, tijdelijk 95)
const CTA = "Comment HISTORY, and I'll send you the full story.";

class Fout extends Error { constructor(code, msg) { super(msg); this.code = code; } }
const args = process.argv.slice(2);
const vlag = (n) => args.includes(`--${n}`);
const waarde = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) ?? `=${d}`).split('=')[1];
const invoer = args.find((a) => !a.startsWith('--'));
if (!invoer) { console.error('gebruik: node scripts/toon.mjs <video-map> [--droog] [--tot=stem|plan] [--forceer] [--zonder-whisper]'); process.exit(10); }

let WERK, MAP, LOG;
const nu = () => new Date().toISOString().replace('T', ' ').slice(0, 19);
const log = (...m) => { const r = `${nu()}  ${m.join(' ')}`; console.log(r); if (LOG) fs.appendFileSync(LOG, r + '\n'); };
const warn = (...m) => { log('WAARSCHUWING:', ...m); waarschuwingen.push(m.join(' ')); };
const waarschuwingen = [];
const status = (o) => { const f = path.join(WERK, 'status.json'); const oud = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; fs.writeFileSync(f, JSON.stringify({ ...oud, ...o, bijgewerkt: nu() }, null, 1)); };
const run = (cmd, a, o = {}) => { const r = spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28, ...o }); return r; };
const ffmpeg = (a, wat) => { const r = run('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...a]); if (r.status !== 0) throw new Fout(40, `ffmpeg ${wat} mislukt: ${(r.stderr || '').slice(-600)}`); return r; };
const probeDuur = (f) => parseFloat(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).stdout);
const fr = (s) => Math.round(s * FPS);
const lees = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const schrijf = (f, o) => fs.writeFileSync(f, typeof o === 'string' ? o : JSON.stringify(o, null, 1));
const sha = (o) => crypto.createHash('sha1').update(typeof o === 'string' ? o : JSON.stringify(o)).digest('hex').slice(0, 10);
const strip = (t) => t.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
const norm = (t) => strip(t).replace(/[\u2018\u2019]/g, "'");

// ---------- catalogus laden (zelfde bestand als de renderer gebruikt) ----------
async function laadCatalogus() {
  const { buildSync } = await import('esbuild');
  const r = buildSync({ entryPoints: [path.join(ROOT, 'src/toon/machine/catalogus.ts')], bundle: true, format: 'esm', write: false, platform: 'node' });
  return import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
}

// ---------- 1. valideren ----------
function sfxPad(n) {
  const kand = n.startsWith('t:') ? [`toon/sfx-${n.slice(2)}.wav`] : n.startsWith('w:') ? [`watals-sfx/${n.slice(2)}.wav`] : [`toon/eleven/${n}.wav`, `toon/eleven/${n}.mp3`, `toon/sfx-${n}.wav`, `watals-sfx/${n}.wav`];
  return kand.map((p) => path.join(PUB, p)).find((p) => fs.existsSync(p));
}
function valideer(v, cat) {
  const fouten = [];
  const f = (m) => fouten.push(m);
  if (!/^[a-z0-9-]+$/.test(v.naam ?? '')) f('naam ontbreekt of is geen slug (a-z, 0-9, -)');
  if (!v.zinnen?.length) f('geen zinnen');
  const ids = new Set();
  for (const z of v.zinnen ?? []) { if (!z.id || ids.has(z.id)) f(`zin-id dubbel of leeg: ${z.id}`); ids.add(z.id); if (!z.tekst?.trim()) f(`zin ${z.id}: lege tekst`); }
  const laatste = v.zinnen?.at(-1);
  if (laatste && norm(laatste.tekst) !== CTA) f(`laatste zin moet exact "${CTA}" zijn (staat: "${norm(laatste.tekst)}")`);
  if (!v.shots?.length) f('geen shots');
  const acts = (c, w) => { for (const a of [c.actie, ...(c.fasen ?? []).map((x) => x.actie)]) { const n = typeof a === 'string' ? a : a?.naam; if (n && !cat.ACTIES[n]) f(`${w}: onbekende actie "${n}"`); } };
  for (const [i, s] of (v.shots ?? []).entries()) {
    const w = `shot ${s.id ?? i + 1}`;
    if (!s.id) f(`${w}: id ontbreekt`);
    if (i === 0 ? false : !(s.start?.zin || s.start?.t !== undefined)) f(`${w}: start ontbreekt ({zin,woord} of {t})`);
    if (s.start?.zin && !ids.has(s.start.zin)) f(`${w}: start verwijst naar onbekende zin ${s.start.zin}`);
    const st = s.setting?.type;
    if (!cat.SETTINGS.includes(st)) f(`${w}: onbekende setting "${st}"`);
    if (st !== 'vlak' && st !== 'v1' && !s.camera?.van) f(`${w}: camera.van ontbreekt`);
    for (const c of s.cast ?? []) { if (!cat.PERSONAGES[c.wie]) f(`${w}: onbekend personage "${c.wie}"`); acts(c, w); if (!c.pos) f(`${w}: personage zonder pos`); }
    for (const p of s.props ?? []) if (!cat.PROPS.includes(p.type)) f(`${w}: onbekende prop "${p.type}"`);
    for (const o of s.overlay ?? []) if (!cat.OVERLAYS.includes(o.type)) f(`${w}: onbekende overlay "${o.type}"`);
    for (const it of s.setting?.items ?? []) {
      if (!cat.ITEMS.includes(it.type)) f(`${w}: onbekend 2D-item "${it.type}"`);
      if (it.type === 'stempel' && it.tekst.length * cat.LETTERBREEDTE * 70 > 820) f(`${w}: stempeltekst "${it.tekst}" past niet in het blok (max ${Math.floor(820 / (cat.LETTERBREEDTE * 70))} tekens)`);
    }
    for (const p of s.props ?? []) if (p.type === 'bord') {
      if ((p.titel ?? '').length * cat.LETTERBREEDTE * 86 > 560) f(`${w}: bordtitel "${p.titel}" past niet op het bord`);
      for (const l of p.lijnen ?? []) if (l.length * cat.LETTERBREEDTE * 54 > 540) f(`${w}: bordregel "${l}" past niet op het bord (max ${Math.floor(540 / (cat.LETTERBREEDTE * 54))} tekens)`);
    }
    for (const c of s.sfx ?? []) { if (!sfxPad(c.naam)) f(`${w}: geluid "${c.naam}" staat niet in de bank`); if (c.woord && !ids.has(String(c.woord).split('.')[0])) f(`${w}: sfx-woord verwijst naar onbekende zin`); }
    if (s.muziek && s.muziek !== 'stil' && !cat.MUZIEK[s.muziek]) f(`${w}: onbekende muziekstemming "${s.muziek}"`);
    if (!(s.sfx?.length) && !s.stil) f(`${w}: geen enkel geluid (elke zichtbare beweging een geluid; zet "stil": true voor een bewuste stilte)`);
  }
  const shotIds = new Set(v.shots?.map((s) => s.id));
  if (shotIds.size !== (v.shots?.length ?? 0)) f('shot-id dubbel');
  if (fouten.length) throw new Fout(10, 'video.json ongeldig:\n  - ' + fouten.join('\n  - '));
}

// ---------- 2. stem (per zin; alleen betalen voor zinnen zonder bestand) ----------
function woordenUitAlignment(al) {
  const C = al.characters, A = al.character_start_times_seconds, B = al.character_end_times_seconds;
  const uit = []; let tag = false, w = '', a0 = 0, e0 = 0;
  const flush = () => { if (w) uit.push({ w, a: a0, b: e0 }); w = ''; };
  C.forEach((c, i) => {
    if (c === '[') tag = true;
    if (tag) { if (c === ']') tag = false; return; }
    if (/\s/.test(c)) flush(); else { if (!w) a0 = A[i]; w += c; e0 = B[i]; }
  });
  flush();
  return uit;
}
function importeerStem(v) {
  const imp = v.stem?.importeer;
  const mp3 = path.resolve(WERK, imp.mp3), js = path.resolve(WERK, imp.json);
  const al = lees(js).alignment, C = al.characters, A = al.character_start_times_seconds, B = al.character_end_times_seconds;
  const regels = []; let cur = [];
  C.forEach((c, i) => { if (c === '\n') { if (cur.length) regels.push(cur); cur = []; } else cur.push(i); });
  if (cur.length) regels.push(cur);
  if (regels.length !== v.zinnen.length) throw new Fout(20, `importeer: ${regels.length} regels in de stem, ${v.zinnen.length} zinnen in video.json`);
  const totaal = probeDuur(mp3);
  fs.mkdirSync(path.join(WERK, 'stem'), { recursive: true });
  regels.forEach((idx, k) => {
    const z = v.zinnen[k], tekstRegel = idx.map((i) => C[i]).join('').trim();
    if (norm(tekstRegel) !== norm(z.tekst)) throw new Fout(20, `importeer: regel ${k + 1} ("${norm(tekstRegel).slice(0, 40)}") komt niet overeen met zin ${z.id}`);
    const uit = path.join(WERK, 'stem', `${z.id}.mp3`);
    if (fs.existsSync(uit)) return;
    const van = k === 0 ? 0 : (B[regels[k - 1].at(-1)] + A[idx[0]]) / 2, tot = k === regels.length - 1 ? totaal : (B[idx.at(-1)] + A[regels[k + 1][0]]) / 2;
    ffmpeg(['-i', mp3, '-ss', van.toFixed(3), '-to', tot.toFixed(3), '-c:a', 'libmp3lame', '-q:a', '2', uit], `import ${z.id}`);
    const sl = (arr) => idx.map((i) => Math.max(0, +(arr[i] - van).toFixed(3)));
    schrijf(uit.replace(/\.mp3$/, '.json'), { alignment: { characters: idx.map((i) => C[i]), character_start_times_seconds: sl(A), character_end_times_seconds: sl(B) } });
    log(`stem geimporteerd: ${z.id} (${(tot - van).toFixed(2)} s)`);
  });
}
function maakStem(v) {
  if (v.lied) { log('lied-versie: geen stem, geen ElevenLabs'); return 0; }
  if (v.stem?.importeer && v.zinnen.some((z) => !fs.existsSync(path.join(WERK, 'stem', `${z.id}.mp3`)))) importeerStem(v); // zinnen mogen geschrapt zijn: dan zijn de losse zin-bestanden al klaar
  const ontbreekt = v.zinnen.filter((z) => !fs.existsSync(path.join(WERK, 'stem', `${z.id}.mp3`)) || !fs.existsSync(path.join(WERK, 'stem', `${z.id}.json`)));
  if (!ontbreekt.length) { log('stem: alle zinnen hebben al audio (geen ElevenLabs-credits)'); return 0; }
  if (ontbreekt.length > 30) throw new Fout(20, `${ontbreekt.length} zinnen zonder audio: te veel om onbewaakt te betalen`);
  if (vlag('droog')) { log(`stem (droog): ${ontbreekt.length} zinnen zouden worden aangemaakt`); return 0; }
  let tekens = 0;
  for (const z of ontbreekt) {
    const t = path.join(WERK, 'stem', `${z.id}.txt`), mp3 = path.join(WERK, 'stem', `${z.id}.mp3`);
    fs.mkdirSync(path.dirname(t), { recursive: true });
    schrijf(t, z.tekst.trim());
    if (fs.existsSync(mp3)) { log(`stem ${z.id}: mp3 bestaat maar json niet; verwijder ${mp3} handmatig en draai opnieuw`); throw new Fout(20, `stem ${z.id}: halve staat`); }
    const r = run(PYTHON, [ELEVEN, 'stem', t, mp3, v.stem?.model ?? 'eleven_v4']);
    log(`stem ${z.id}: ${(r.stdout || '').trim().split('\n').pop()?.slice(0, 200)}`);
    if (r.status !== 0 || !fs.existsSync(mp3)) throw new Fout(20, `ElevenLabs mislukt voor ${z.id} (niet automatisch herhaald): ${(r.stderr || r.stdout || '').slice(0, 300)}`);
    tekens += z.tekst.length;
  }
  return tekens;
}

// ---------- 3. timing: stiltes inkorten, tempo, woordtijden uit de echte alignment ----------
/** Versie zonder stem (video.json "lied"): zinnen hebben van/tot (s) als timing-anker; woorden gelijkmatig verdeeld; stem.wav = stilte. */
function maakTimingLied(v) {
  const zinT = v.zinnen.map((z) => {
    const W = z.tekst.trim().split(/\s+/), a = z.van, span = (z.tot - z.van) * 0.92, dt = span / W.length;
    return { id: z.id, begin: a, eind: a + span, woorden: W.map((w, i) => ({ w, a: +(a + i * dt).toFixed(3), b: +(a + (i + 1) * dt).toFixed(3) })) };
  });
  const eindStem = v.zinnen.at(-1).tot;
  ffmpeg(['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', (eindStem + (v.staart ?? 1.2) + 0.5).toFixed(2), path.join(WERK, 'stem.wav')], 'stilte-stem');
  schrijf(path.join(WERK, 'timing.json'), zinT);
  log(`lied-versie: ${v.zinnen.length} ankerzinnen, ${v.kaarten.length} tekstkaarten, einde tekst ${eindStem.toFixed(1)} s`);
  return { zinT, eindStem };
}
function maakTiming(v) {
  if (v.lied) return maakTimingLied(v);
  const G = v.stem?.maxpauze ?? 0.17, V = v.stem?.tempo ?? 1.13, gapStd = v.stem?.zinpauze ?? 0.15;
  const stukken = []; let O = 0;
  const zinT = [];
  for (const [k, z] of v.zinnen.entries()) {
    const mp3 = path.join(WERK, 'stem', `${z.id}.mp3`), al = lees(path.join(WERK, 'stem', `${z.id}.json`)).alignment;
    const dur = probeDuur(mp3);
    const sd = run('ffmpeg', ['-hide_banner', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.2', '-f', 'null', '-']).stderr;
    const st = [...sd.matchAll(/silence_start: ([-\d.]+)/g)].map((m) => +m[1]), en = [...sd.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
    while (en.length < st.length) en.push(dur);
    const W = [];
    st.forEach((a, i) => { const b = en[i]; if (a < 0.05) W.push([0, Math.max(0, b - 0.02)]); else if (b > dur - 0.1) W.push([a + 0.1, dur]); else if (b - a > G) W.push([a + G * 0.6, b - G * 0.4]); });
    const n = (x) => x - W.reduce((s, [a, b]) => (x > a ? s + Math.max(0, Math.min(x, b) - a) : s), 0);
    const kept = []; let p = 0;
    for (const [a, b] of [...W, [dur, dur]]) { if (a > p) kept.push([p, a]); p = b; }
    const L = n(dur);
    if (k > 0) O += z.pauzeVoor ?? gapStd;
    const woorden = woordenUitAlignment(al).map((w) => ({ w: w.w, a: +((O + n(w.a)) / V).toFixed(3), b: +((O + n(w.b)) / V).toFixed(3) }));
    if (!woorden.length) throw new Fout(20, `zin ${z.id}: geen woorden in de alignment`);
    zinT.push({ id: z.id, begin: woorden[0].a, eind: woorden.at(-1).b, woorden });
    stukken.push({ z, mp3, kept, O, L, gapVoor: k > 0 ? z.pauzeVoor ?? gapStd : 0 });
    O += L;
  }
  const eindStem = O / V;
  // filtergraaf: elke zin = stukken uit zijn mp3, met stilte ertussen, daarna tempo + luidheid
  const delen = [], ketens = [];
  stukken.forEach((s, i) => {
    const kk = s.kept.length;
    const spl = kk > 1 ? `asplit=${kk}${s.kept.map((_, j) => `[i${i}_${j}]`).join('')}` : 'anull[i' + i + '_0]';
    delen.push(`[${i}:a]aresample=48000,aformat=channel_layouts=mono,${spl}`);
    s.kept.forEach(([a, b], j) => delen.push(`[i${i}_${j}]atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=N/SR/TB,afade=t=in:d=0.004[k${i}_${j}]`));
    if (s.gapVoor > 0) { delen.push(`anullsrc=r=48000:cl=mono,atrim=0:${s.gapVoor.toFixed(3)},asetpts=N/SR/TB[g${i}]`); ketens.push(`[g${i}]`); }
    ketens.push(...s.kept.map((_, j) => `[k${i}_${j}]`));
  });
  delen.push(`${ketens.join('')}concat=n=${ketens.length}:v=0:a=1,atempo=${V},loudnorm=I=-16:TP=-1.5,aresample=48000[o]`);
  const fg = path.join(WERK, 'stem-filter.txt'); schrijf(fg, delen.join(';\n'));
  ffmpeg([...stukken.flatMap((s) => ['-i', s.mp3]), '-/filter_complex', fg, '-map', '[o]', path.join(WERK, 'stem.wav')], 'stem samenvoegen');
  schrijf(path.join(WERK, 'timing.json'), zinT);
  // optioneel: stemDemp = [{ van: "z6.14", tot: "z6.16", db: -4, fade: 0.06 }]: een stuk stem (woord van..tot, inclusief) zachter, met korte fades; geen nieuwe opname
  if (v.stemDemp?.length) {
    const wt = (ref, einde) => { const [zid, wi] = ref.split('.'); const w = zinT.find((x) => x.id === zid).woorden[+wi]; return einde ? w.b : w.a; };
    const stemP = path.join(WERK, 'stem.wav'), ruwP = path.join(WERK, 'stem-voor-demp.wav'), tmpP = path.join(WERK, 'stem-demp.wav');
    fs.copyFileSync(stemP, ruwP);
    const expr = v.stemDemp.map((d) => { const t0 = wt(d.van, false), t1 = wt(d.tot, true), f = d.fade ?? 0.06, g = Math.pow(10, (d.db ?? -4) / 20); return `(1-${(1 - g).toFixed(4)}*clip(min((t-${t0.toFixed(3)})/${f},(${t1.toFixed(3)}-t)/${f}),0,1))`; }).join('*');
    ffmpeg(['-i', ruwP, '-af', `volume=eval=frame:volume='${expr}'`, '-ar', '48000', tmpP], 'stem dempen');
    fs.copyFileSync(tmpP, stemP);
    log(`stem gedempt: ${v.stemDemp.map((d) => `${d.van}..${d.tot} ${d.db} dB (${wt(d.van, false).toFixed(2)}-${wt(d.tot, true).toFixed(2)} s)`).join(', ')}`);
  }
  return { zinT, eindStem };
}

// ---------- 4. plan: shots, ondertitelblokken, geluidscues, muziek ----------
function maakBlokken(zinT, accentRe) {
  const re = accentRe ? new RegExp(accentRe, 'i') : null;
  return zinT.flatMap((z) => {
    const uit = []; let open = false;
    for (const { w, a } of z.woorden) {
      const l = uit.at(-1), kaal = w.replace(/"/g, '');
      if (open && l && `${l.t} ${kaal}`.length <= 14) { l.t += ` ${kaal}`; l.k ||= !!re?.test(kaal); }
      else uit.push({ t: kaal, a: Math.max(0, fr(a) - 1), k: !!re?.test(kaal) });
      open = !/[.,!?]$/.test(w);
    }
    return uit;
  });
}
function maakPlan(v, zinT, eindStem, cat) {
  const Z = Object.fromEntries(zinT.map((z) => [z.id, z]));
  const woordA = (ref) => { const [zid, wi = '0'] = String(ref).split('.'); const z = Z[zid]; if (!z) throw new Fout(10, `onbekende zin ${zid}`); const w = z.woorden[+wi]; if (!w) throw new Fout(10, `zin ${zid} heeft geen woord ${wi} (heeft ${z.woorden.length})`); return w.a; };
  const duur = fr(eindStem + (v.staart ?? 1.2));
  if (duur > MAXDUUR * FPS) throw new Fout(10, `te lang: ${(duur / FPS).toFixed(1)} s (max ${MAXDUUR} s). Schrap tekst of verhoog stem.tempo.`);
  let blokken;
  if (v.lied) { // tekstkaarten: hele korte zinnen, minstens 1,2 s en 0,3 s per woord
    blokken = v.kaarten.map((k, i) => {
      const dur = (v.kaarten[i + 1]?.van ?? duur / FPS) - k.van, nw = k.t.trim().split(/\s+/).length;
      if (dur < 1.2 || dur < 0.3 * nw) throw new Fout(10, `kaart "${k.t}" staat ${dur.toFixed(2)} s in beeld (min 1,2 s en 0,3 s/woord = ${(0.3 * nw).toFixed(1)} s)`);
      if (nw > 9) throw new Fout(10, `kaart "${k.t}" heeft ${nw} woorden (max 9)`);
      return { t: k.t, a: fr(k.van), k: false, kaart: true, acc: k.acc ?? [] };
    });
  } else blokken = maakBlokken(zinT, v.accent);
  const vans = v.shots.map((s, i) => (i === 0 ? 0 : s.start.zin ? Math.max(0, fr(woordA(`${s.start.zin}.${s.start.woord ?? 0}`)) - 1) : fr(s.start.t)));
  vans.forEach((a, i) => { if (i > 0 && a <= vans[i - 1]) throw new Fout(10, `shot ${v.shots[i].id} begint niet na de vorige shot`); if (a >= duur) throw new Fout(10, `shot ${v.shots[i].id} begint na het einde`); });
  /** vanOp / vanafOp / totOp: "z4.13" of "z4.13+0.2" = tijd van dat woord (+ offset), omgerekend naar seconden vanaf de shotstart */
  const ankers = (o, start) => {
    if (Array.isArray(o)) return o.map((x) => ankers(x, start));
    if (!o || typeof o !== 'object') return o;
    const r = {};
    for (const [k, x] of Object.entries(o)) {
      const m = k.match(/^(van|vanaf|tot)Op$/);
      if (m) { const [ref, off = '0'] = String(x).split('+'); r[m[1]] = +(woordA(ref) + parseFloat(off) - start).toFixed(3); } else r[k] = ankers(x, start);
    }
    return r;
  };
  const shots = v.shots.map((s, i) => {
    const dur = (vans[i + 1] ?? duur) - vans[i], st = vans[i] / FPS;
    const spec = ankers({ setting: s.setting, camera: s.camera, cast: s.cast, props: s.props, overlay: s.overlay }, st);
    const rel = blokken.filter((b) => b.a >= vans[i] && b.a < vans[i] + dur).map((b) => ({ ...b, a: b.a - vans[i] }));
    return { id: s.id, van: vans[i], dur, spec, hash: sha({ spec, dur, rel, motor: MOTOR_HASH, tm: s.setting?.type === 'v1' ? zinT : undefined }) };
  });
  const cues = [];
  v.shots.forEach((s, i) => (s.sfx ?? []).forEach((c) => cues.push({ shot: s.id, naam: c.naam, klap: !!c.klap, at: (c.woord ? woordA(c.woord) : vans[i] / FPS) + (c.t ?? 0), vol: c.vol ?? 0.5 })));
  let stemmingNu = 'stil'; const seg = [];
  v.shots.forEach((s, i) => {
    stemmingNu = s.muziek ?? stemmingNu;
    const a = vans[i] / FPS, b = (vans[i + 1] ?? duur) / FPS, l = seg.at(-1);
    if (l && l.stemming === stemmingNu) l.tot = b; else seg.push({ stemming: stemmingNu, van: a, tot: b });
  });
  return { duur, timing: zinT, shots, blokken, cues, muziek: v.lied ? [] : seg.filter((m) => m.stemming !== 'stil'), ondertitelTop: v.ondertitelTop, voorDeStaart: eindStem };
}

// ---------- 5. regels uit het recept ----------
function receptControle(v, zinT, plan) {
  const woorden = zinT.reduce((s, z) => s + z.woorden.length, 0);
  const wps = woorden / plan.voorDeStaart;
  const wissels = ((plan.shots.length - 1) / (plan.duur / FPS)) * 60;
  log(`recept: ${woorden} woorden, ${wps.toFixed(2)} woorden/s, ${plan.shots.length} shots = ${wissels.toFixed(1)} wissels/min, duur ${(plan.duur / FPS).toFixed(1)} s`);
  if (wps < 3.3 || wps > 3.8) warn(`woorden/s ${wps.toFixed(2)} valt buiten 3,3-3,8`);
  if (wissels < 24 || wissels > 29) warn(`${wissels.toFixed(1)} framewissels/min valt buiten 24-29`);
  if (!v.zinnen.some((z, i) => i > 0 && (z.pauzeVoor ?? 0) >= 0.4)) warn('geen zin met pauzeVoor >= 0,4 s: stilte vóór de punchline ontbreekt');
  if (!v.controle?.hookObject) warn('controle.hookObject ontbreekt (zin 1 = vreemde daad met een object)');
  if (!v.controle?.eindSlaatTerug) warn('controle.eindSlaatTerug ontbreekt (het eind slaat terug op de opening)');
  for (const s of plan.shots) {
    const sh = v.shots.find((x) => x.id === s.id), n = (sh.sfx ?? []).length;
    if (!sh.stil && s.dur / FPS > 2.4 && n < Math.floor(s.dur / FPS / 2.4)) warn(`shot ${s.id} duurt ${(s.dur / FPS).toFixed(1)} s met ${n} geluid(en): elke zichtbare beweging een geluid`);
  }
  return { woorden, wps, wissels };
}

// ---------- 6. render (cache per shot) ----------
async function render(plan) {
  const clipDir = path.join(WERK, 'clips'); fs.mkdirSync(clipDir, { recursive: true });
  const nodig = plan.shots.filter((s) => vlag('forceer') || !fs.existsSync(path.join(clipDir, `${s.id}-${s.hash}.mp4`)));
  log(`render: ${plan.shots.length - nodig.length} shots uit cache, ${nodig.length} opnieuw (${nodig.map((s) => s.id).join(' ') || '-'})`);
  if (nodig.length && !vlag('droog')) {
    const { bundle } = await import('@remotion/bundler');
    const { renderMedia, selectComposition, openBrowser } = await import('@remotion/renderer');
    const t0 = Date.now();
    const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.ts'), publicDir: PUB });
    log(`bundel klaar in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
    const inputProps = { plan: { duur: plan.duur, shots: plan.shots.map(({ id, van, dur, spec }) => ({ id, van, dur, spec })), blokken: plan.blokken, ondertitelTop: plan.ondertitelTop, timing: plan.timing } };
    const composition = await selectComposition({ serveUrl, id: 'toon-machine', inputProps, puppeteerInstance: browser });
    for (const s of nodig) {
      const t1 = Date.now(), tmp = path.join(clipDir, `${s.id}-${s.hash}.deel.mp4`), uit = path.join(clipDir, `${s.id}-${s.hash}.mp4`);
      await renderMedia({ composition, serveUrl, codec: 'h264', outputLocation: tmp, inputProps, frameRange: [s.van, s.van + s.dur - 1], muted: true, crf: 17, imageFormat: 'jpeg', jpegQuality: 92, puppeteerInstance: browser, logLevel: 'error' });
      fs.renameSync(tmp, uit);
      log(`  shot ${s.id} (${s.dur} fr) klaar in ${((Date.now() - t1) / 1000).toFixed(1)} s`);
    }
    await browser.close({ silent: true });
  }
  if (vlag('droog')) return null;
  const lijst = path.join(WERK, 'clips.txt');
  schrijf(lijst, plan.shots.map((s) => `file 'clips/${s.id}-${s.hash}.mp4'`).join('\n'));
  const ruw = path.join(WERK, 'ruw.mp4');
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', lijst, '-c', 'copy', ruw], 'clips plakken');
  return ruw;
}

// ---------- 7. audio: stem + sfx + muziek, master op -14 LUFS ----------
/** Mixregel: geen SFX-piek boven stemniveau (stemgemiddelde + 6 dB), behalve bewuste klappen (`"klap": true`). */
function begrensSfx(plan) {
  const vd = run('ffmpeg', ['-hide_banner', '-i', path.join(WERK, 'stem.wav'), '-af', 'volumedetect', '-f', 'null', '-']).stderr;
  const limiet = parseFloat(vd.match(/mean_volume: (-?[\d.]+)/)[1]) + 6, piek = {}, vlag2 = new Set(plan.cues.filter((c) => c.klap).map((c) => c.naam));
  let n = 0;
  for (const c of plan.cues) {
    if (c.klap) continue;
    const p = sfxPad(c.naam);
    piek[p] ??= parseFloat(run('ffmpeg', ['-hide_banner', '-i', p, '-af', 'volumedetect', '-f', 'null', '-']).stderr.match(/max_volume: (-?[\d.]+)/)[1]);
    const max = Math.pow(10, (limiet - piek[p]) / 20);
    if (c.vol > max) { c.vol = +max.toFixed(3); n++; }
  }
  log(`mix: SFX-piek begrensd op ${limiet.toFixed(1)} dB (stem gemiddeld + 6); ${n} cue(s) zachter gezet`);
}
function mixAudio(plan) {
  if (!plan.lied) begrensSfx(plan);
  // cache: dezelfde stem, cues en muziek geven dezelfde master
  const hashF = path.join(WERK, 'audio.hash'), master0 = path.join(WERK, 'master.wav');
  const h = sha({ cues: plan.cues, lied: plan.lied, muziek: plan.muziekLijst, duur: plan.duur, stem: crypto.createHash('sha1').update(fs.readFileSync(path.join(WERK, 'stem.wav'))).digest('hex'), sfx: plan.cues.map((c) => fs.statSync(sfxPad(c.naam)).size) });
  if (!vlag('forceer') && fs.existsSync(master0) && fs.existsSync(hashF) && fs.readFileSync(hashF, 'utf8') === h) { log('audio: ongewijzigd, master uit cache'); return master0; }
  const bronnen = [path.join(WERK, 'stem.wav')]; const idx = new Map();
  const voeg = (p) => { if (!idx.has(p)) { idx.set(p, bronnen.length); bronnen.push(p); } return idx.get(p); };
  const regels = [];
  const lijnen = [{ i: 0, ketting: 'aresample=48000,aformat=channel_layouts=stereo,volume=1.0' }];
  for (const c of plan.cues) lijnen.push({ i: voeg(sfxPad(c.naam)), ketting: `aresample=48000,aformat=channel_layouts=stereo,volume=${c.vol},adelay=${Math.round(c.at * 1000)}|${Math.round(c.at * 1000)}` });
  for (const m of plan.muziekLijst) lijnen.push({ i: voeg(m.pad), ketting: `aresample=48000,aformat=channel_layouts=stereo,atrim=${m.sf.toFixed(3)}:${(m.sf + m.len).toFixed(3)},asetpts=N/SR/TB,afade=t=in:d=0.2,afade=t=out:st=${Math.max(0, m.len - 0.27).toFixed(3)}:d=0.27,volume=${m.vol},adelay=${Math.round(m.van * 1000)}|${Math.round(m.van * 1000)}` });
  if (plan.lied) { // één doorlopend lied (zoals Churchill-muziekversie): vanaf `vanaf` s, vaste sterkte, fade-in en nette fade-uit
    const L = plan.lied, len = plan.duur / FPS, fu = L.fadeUit ?? 1.2;
    lijnen.push({ i: voeg(path.join(PUB, L.pad)), ketting: `aresample=48000,aformat=channel_layouts=stereo,atrim=${L.vanaf}:${(L.vanaf + len).toFixed(3)},asetpts=N/SR/TB,afade=t=in:d=0.2,afade=t=out:st=${(len - fu).toFixed(3)}:d=${fu},volume=${L.vol ?? 0.9}` });
  }
  const per = {}; lijnen.forEach((l) => (per[l.i] = (per[l.i] ?? 0) + 1));
  const teller = {};
  for (const [i, n] of Object.entries(per)) regels.push(n > 1 ? `[${i}:a]asplit=${n}${Array.from({ length: n }, (_, j) => `[s${i}_${j}]`).join('')}` : `[${i}:a]anull[s${i}_0]`);
  const uitn = lijnen.map((l, k) => { teller[l.i] = (teller[l.i] ?? -1) + 1; regels.push(`[s${l.i}_${teller[l.i]}]${l.ketting}[m${k}]`); return `[m${k}]`; });
  regels.push(`${uitn.join('')}amix=inputs=${uitn.length}:normalize=0:dropout_transition=0,atrim=0:${(plan.duur / FPS).toFixed(3)},alimiter=limit=0.95[o]`);
  const fg = path.join(WERK, 'mix-filter.txt'); schrijf(fg, regels.join(';\n'));
  const mix = path.join(WERK, 'mix.wav');
  ffmpeg([...bronnen.flatMap((b) => ['-i', b]), '-/filter_complex', fg, '-map', '[o]', '-ar', '48000', mix], 'mixen');
  // master: loudnorm in twee passes naar -14 LUFS / -1,5 dBTP
  const m1 = run('ffmpeg', ['-hide_banner', '-i', mix, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']).stderr;
  const j = JSON.parse(m1.slice(m1.lastIndexOf('{'), m1.lastIndexOf('}') + 1));
  const master = path.join(WERK, 'master.wav');
  ffmpeg(['-i', mix, '-af', `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`, '-ar', '48000', master], 'masteren');
  fs.writeFileSync(hashF, h);
  return master;
}
function muziekLijst(plan) {
  const cat = plan.cat, gespeeld = {}, uit = [];
  for (const m of plan.muziek) {
    const info = cat.MUZIEK[m.stemming], pad = path.join(PUB, 'toon/eleven', `${info.bestand}.mp3`);
    const L = probeDuur(pad), len = m.tot - m.van, sf = ((gespeeld[m.stemming] ?? 0)) % Math.max(0.1, L - len);
    gespeeld[m.stemming] = (gespeeld[m.stemming] ?? 0) + len;
    uit.push({ pad, van: m.van, len, sf, vol: info.vol });
  }
  return uit;
}

// ---------- 8. controles op het eindresultaat ----------
function loudness(f) {
  const r = run('ffmpeg', ['-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr;
  const i = [...r.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)?.[1], tp = [...r.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].at(-1)?.[1];
  return { lufs: +i, tp: +tp };
}
function freeze(f) {
  const r = run('ffmpeg', ['-hide_banner', '-i', f, '-vf', 'freezedetect=n=0.001:d=0.2', '-an', '-f', 'null', '-']).stderr;
  return [...r.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => +m[1]);
}
function ondertitelCheck(bron) {
  const uit = path.join(WERK, 'whisper.json');
  const r = run(PYTHON, [path.join(ROOT, 'scripts/toon/whisper_check.py'), bron, path.join(WERK, 'timing.json'), uit]);
  log((r.stdout || '').trim());
  if (r.status !== 0 && !fs.existsSync(uit)) throw new Fout(50, `whisper-check kon niet draaien: ${(r.stderr || '').slice(-400)}`);
  return { ok: r.status === 0, rapport: lees(uit) };
}

// ---------- 9. uitvoer ----------
function uitvoer(v, plan, zinT, ruw, master, res) {
  const eind = path.join(MAP, `${v.naam}.mp4`);
  ffmpeg(['-i', ruw, '-i', master, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', eind], 'muxen');
  const ig = path.join(MAP, 'ig-upload.mp4'), yt = path.join(MAP, 'yt-upload.mp4');
  const mb = (f) => fs.statSync(f).size / 1e6;
  if (mb(eind) <= 34) fs.copyFileSync(eind, ig); else ffmpeg(['-i', eind, '-c:v', 'libx264', '-preset', 'slow', '-b:v', '4500k', '-maxrate', '6000k', '-bufsize', '9000k', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', ig], 'ig-kopie');
  for (const b of [1050, 900, 750, 600]) { ffmpeg(['-i', eind, '-c:v', 'libx264', '-preset', 'slow', '-b:v', `${b}k`, '-maxrate', `${b * 2.4}k`, '-bufsize', `${b * 4.8}k`, '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', yt], 'yt-kopie'); if (mb(yt) < 9.8) break; }
  if (mb(yt) >= 10) throw new Fout(40, `yt-upload is ${mb(yt).toFixed(1)} MB (moet < 10 MB)`);
  res.mb = { master: mb(eind), ig: mb(ig), yt: mb(yt) };
  const ov = run(PYTHON, [path.join(ROOT, 'scripts/toon/overzicht.py'), eind, path.join(WERK, 'plan.json'), path.join(WERK, 'timing.json'), path.join(MAP, 'overzicht.png')]);
  if (ov.status !== 0) warn('overzicht.png mislukt: ' + (ov.stderr || '').slice(-300));
  return eind;
}
function postenMd(v, zinT, plan, res) {
  const p = v.posten ?? {}, tekst = v.zinnen.map((z) => strip(z.tekst)).join(' ');
  const r = [
    `# ${v.titel ?? v.naam} (toon-short, gebouwd met de toon-machine)`, '',
    `Eén video voor Instagram, YouTube Shorts en TikTok: \`${v.naam}.mp4\` (9:16, ${(plan.duur / FPS).toFixed(1)} s, stem + muziek zitten erin). \`ig-upload.mp4\` voor Instagram, \`yt-upload.mp4\` (${res.mb.yt.toFixed(1)} MB, ook voor TikTok). Overzicht van alle shots met ondertitel: \`overzicht.png\`. Bron en tussenbestanden: \`werk/\`.`,
    p.app ? `App-verhaal: ${p.app}` : '', '',
    '## Voor Wouter (caption, hashtags en vastgezette reactie schrijft Wouter)', '',
    '**Tekst in beeld = gesproken tekst** (ondertitels komen uit de woordtiming van de stem, gecontroleerd met whisper):', '', `> ${tekst}`, '',
    '**Feiten:**', ...(p.feiten ?? ['(geen feiten opgegeven in video.json)']).map((f) => `- ${f}`), '',
    '## Slagingskans', p.slagingskans ?? '(niet ingevuld)', '',
    '## Controles (machine)', '',
    '| Controle | Uitkomst |', '|---|---|',
    `| Duur | ${(plan.duur / FPS).toFixed(1)} s (max ${MAXDUUR}) |`,
    `| Woorden/s | ${res.recept.wps.toFixed(2)} (3,3-3,8) |`,
    `| Framewissels/min | ${res.recept.wissels.toFixed(1)} (24-29), ${plan.shots.length} shots |`,
    `| Ondertitel = stem | ${res.sub.ok ? 'ja' : 'NEE'}: ${res.sub.rapport.samenvatting} |`,
    `| Bevroren beeld (freezedetect n=0.001:d=0.2) | ${res.bevroren.length} plekken |`,
    `| Luidheid | ${res.lu.lufs} LUFS, piek ${res.lu.tp} dBFS (doel -14 / max -1,5) |`,
    `| ElevenLabs deze run | ${res.tekens} tekens betaald |`, '',
    ...(waarschuwingen.length ? ['**Waarschuwingen:**', ...waarschuwingen.map((w) => `- ${w}`), ''] : []),
  ].filter((x) => x !== undefined);
  fs.writeFileSync(path.join(MAP, 'posten.md'), r.join('\n'));
}

// ---------- hoofdprogramma ----------
let MOTOR_HASH = '';
async function main() {
  const abs = path.resolve(invoer);
  const json = abs.endsWith('.json') ? abs : path.join(abs, 'werk', 'video.json');
  if (!fs.existsSync(json)) throw new Fout(10, `geen video.json op ${json}`);
  WERK = path.dirname(json); MAP = path.dirname(WERK); LOG = path.join(WERK, 'machine.log');
  const oud = fs.existsSync(path.join(WERK, 'status.json')) ? lees(path.join(WERK, 'status.json')) : {};
  if (oud.bezig && Date.now() - Date.parse(oud.start) < 3 * 3600e3) throw new Fout(60, `er loopt al een run (gestart ${oud.start}); wacht of zet bezig:false in status.json`);
  status({ bezig: true, start: new Date().toISOString(), stap: 'start', exitcode: null, fout: null });
  log(`=== toon-machine ${path.basename(MAP)} ${vlag('droog') ? '(droog)' : ''}`);
  const bronnen = ['catalogus.ts', 'hulp.ts', 'props.tsx', 'settings.tsx', 'vlak.tsx', 'v1.tsx', 'Machine.tsx'].map((f) => fs.readFileSync(path.join(ROOT, 'src/toon/machine', f), 'utf8')).join('') + ['poppetje.ts', 'wereld.tsx', 'Postduif.tsx', 'duif.tsx', 'postduifTeken.ts'].map((f) => fs.readFileSync(path.join(ROOT, 'src/toon', f), 'utf8')).join('');
  MOTOR_HASH = sha(bronnen);
  const cat = await laadCatalogus();
  const v = lees(json);
  status({ stap: 'valideren' }); valideer(v, cat); log(`video.json ok: ${v.zinnen.length} zinnen, ${v.shots.length} shots`);
  status({ stap: 'stem' }); const tekens = maakStem(v);
  if (waarde('tot', '') === 'stem') { log('gestopt na stem (--tot=stem)'); return 0; }
  if (vlag('droog') && v.zinnen.some((z) => !fs.existsSync(path.join(WERK, 'stem', `${z.id}.json`)))) { log('droog: stem ontbreekt, verder kan niet'); return 0; }
  status({ stap: 'timing' }); const { zinT, eindStem } = maakTiming(v);
  status({ stap: 'plan' }); const plan = maakPlan(v, zinT, eindStem, cat); plan.cat = cat;
  const recept = receptControle(v, zinT, plan);
  if (waarde('tot', '') === 'plan') { log('gestopt na plan (--tot=plan)'); schrijf(path.join(WERK, 'plan.json'), { ...plan, cat: undefined }); return 0; }
  const planBestand = { ...plan, cat: undefined }; schrijf(path.join(WERK, 'plan.json'), planBestand);
  status({ stap: 'render' });
  const ruw = await render(plan);
  if (!ruw) { log('droog klaar'); return 0; }
  status({ stap: 'audio' });
  plan.muziekLijst = muziekLijst(plan);
  plan.lied = v.lied;
  const master = mixAudio(plan);
  status({ stap: 'uitvoer' });
  const res = { recept, tekens, mb: {} };
  const eind = uitvoer(v, plan, zinT, ruw, master, res);
  status({ stap: 'controle' });
  res.lu = loudness(eind); log(`luidheid ${res.lu.lufs} LUFS, piek ${res.lu.tp} dBFS`);
  res.bevroren = freeze(eind); log(`freezedetect: ${res.bevroren.length} plekken ${res.bevroren.join(', ')}`);
  const bron = (vlag('zonder-whisper') || v.lied) ? null : waarde('stem-bron', 'mp4') === 'stem' ? path.join(WERK, 'stem.wav') : eind;
  res.sub = bron ? ondertitelCheck(bron) : { ok: true, rapport: { samenvatting: v.lied ? 'n.v.t. (versie zonder stem; tekstkaarten gecontroleerd op leestijd)' : 'OVERGESLAGEN (--zonder-whisper)' } };
  if (!bron && !v.lied) warn('whisper-check overgeslagen');
  const fouten = [];
  if (probeDuur(eind) > MAXDUUR) fouten.push(`duur ${probeDuur(eind).toFixed(1)} s > ${MAXDUUR} s`);
  if (res.bevroren.length) fouten.push(`bevroren beeld op ${res.bevroren.join(', ')} s`);
  if (!res.sub.ok) fouten.push('ondertitel komt niet woord voor woord overeen met de stem: ' + res.sub.rapport.samenvatting);
  if (Math.abs(res.lu.lufs + 14) > 1.5 || res.lu.tp > -1.0) fouten.push(`luidheid ${res.lu.lufs} LUFS / piek ${res.lu.tp} dBFS buiten doel`);
  postenMd(v, zinT, plan, res);
  if (fouten.length) throw new Fout(50, 'controle mislukt:\n  - ' + fouten.join('\n  - '));
  if (v.omslag && !vlag('droog')) { // omslagfoto (alleen een still): video.json "omslag": { shot, t, regel1, regel2 } -> <map>/omslag.png
    const r = run('node', [path.join(ROOT, 'scripts/toon-omslag.mjs'), MAP]);
    if (r.status !== 0) warn('omslag.png mislukt: ' + (r.stderr || r.stdout || '').slice(-300)); else log('omslag.png gemaakt');
  }
  log(`KLAAR: ${eind} (${res.mb.master.toFixed(1)} MB), ig ${res.mb.ig.toFixed(1)} MB, yt ${res.mb.yt.toFixed(1)} MB, ${waarschuwingen.length} waarschuwing(en)`);
  return 0;
}

main().then((c) => { if (WERK) status({ bezig: false, stap: 'klaar', exitcode: c, waarschuwingen }); process.exit(c); }).catch((e) => {
  const code = e instanceof Fout ? e.code : 1;
  console.error(e instanceof Fout ? e.message : e);
  if (LOG) { fs.appendFileSync(LOG, `${nu()}  MISLUKT (exit ${code}): ${e instanceof Fout ? e.message : e.stack}\n`); status({ bezig: false, exitcode: code, fout: String(e.message).slice(0, 800) }); }
  process.exit(code);
});
