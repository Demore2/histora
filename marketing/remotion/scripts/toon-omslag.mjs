#!/usr/bin/env node
/**
 * Omslagfoto van een toon-short: node scripts/toon-omslag.mjs <video-map> [--shot=s06] [--t=0.8] [--r1="ARMY OF"] [--r2="STRAW MEN"]
 * Leest werk/plan.json (shots) en het blok "omslag" uit werk/video.json: { "shot": "s06", "t": 0.8, "regel1": "ARMY OF", "regel2": "STRAW MEN" }
 * (CLI-opties winnen). Schrijft <map>/omslag.png (1080x1920). Rendert alleen een still, nooit de video. Titel binnen het middelste 3:4-vlak.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), map = path.resolve(a[0]), opt = (k) => a.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3);
const werk = path.join(map, 'werk'), plan = JSON.parse(fs.readFileSync(path.join(werk, 'plan.json'), 'utf8'));
const vj = JSON.parse(fs.readFileSync(path.join(werk, 'video.json'), 'utf8')), o = vj.omslag ?? {};
const id = opt('shot') ?? o.shot, regel1 = opt('r1') ?? o.regel1, regel2 = opt('r2') ?? o.regel2, t = parseFloat(opt('t') ?? o.t ?? 0.8);
if (!id || !regel1 || !regel2) { console.log('geen omslag-blok (shot, regel1, regel2) in video.json: overgeslagen'); process.exit(0); }
const s0 = plan.shots.find((x) => x.id === id);
// optioneel (schakelaar): omslag.camera = { pos, kijk, fov } vervangt de shotcamera alleen voor het omslag
const s = s0 && o.spec ? { ...s0, spec: o.spec } : s0 && o.camera ? { ...s0, spec: { ...s0.spec, camera: { van: o.camera, naar: o.camera, stijl: 'hold' } } } : s0;
if (!s) { console.error(`shot ${id} niet in plan.json`); process.exit(1); }
const { bundle } = await import('@remotion/bundler');
const { renderStill, selectComposition, openBrowser } = await import('@remotion/renderer');
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.ts'), publicDir: path.join(ROOT, 'public') });
const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
const inputProps = { spec: s.spec, n: s.dur, regel1, regel2, timing: plan.timing, ...((opt('fs') ?? o.fs) ? { fs: +(opt('fs') ?? o.fs) } : {}), ...((opt('top') ?? o.top) ? { top: +(opt('top') ?? o.top) } : {}) };
const composition = await selectComposition({ serveUrl, id: 'toon-omslag', inputProps, puppeteerInstance: browser });
const frame = Math.min(s.dur - 1, Math.max(0, Math.round(t * 30)));
const uit = opt('uit') ? path.resolve(opt('uit')) : path.join(map, 'omslag.png');
await renderStill({ composition, serveUrl, output: uit, frame, inputProps, puppeteerInstance: browser, logLevel: 'error' });
await browser.close({ silent: true });
console.log(`omslag: ${uit} (shot ${id}, t ${t}s)`);
