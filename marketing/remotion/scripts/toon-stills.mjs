#!/usr/bin/env node
/** Snelle stills uit werk/plan.json: node scripts/toon-stills.mjs <video-map> s01 s05 ... [--q=0.5]  -> werk/stills/<id>.png */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), map = path.resolve(a[0]), ids = a.slice(1).filter((x) => !x.startsWith('--'));
const q = parseFloat((a.find((x) => x.startsWith('--q=')) ?? '--q=0.5').slice(4));
const werk = path.join(map, 'werk'), plan = JSON.parse(fs.readFileSync(path.join(werk, 'plan.json'), 'utf8'));
const { bundle } = await import('@remotion/bundler');
const { renderStill, selectComposition, openBrowser } = await import('@remotion/renderer');
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.ts'), publicDir: path.join(ROOT, 'public') });
const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
const inputProps = { plan: { duur: plan.duur, shots: plan.shots.map(({ id, van, dur, spec }) => ({ id, van, dur, spec })), blokken: plan.blokken, ondertitelTop: plan.ondertitelTop, timing: plan.timing } };
const composition = await selectComposition({ serveUrl, id: 'toon-machine', inputProps, puppeteerInstance: browser });
fs.mkdirSync(path.join(werk, 'stills'), { recursive: true });
for (const s of plan.shots.filter((x) => !ids.length || ids.includes(x.id))) {
  const frame = s.van + Math.min(s.dur - 1, Math.round(s.dur * q));
  await renderStill({ composition, serveUrl, output: path.join(werk, 'stills', `${s.id}.png`), frame, inputProps, puppeteerInstance: browser, scale: 0.4, logLevel: 'error' });
  console.log(s.id, frame);
}
await browser.close({ silent: true });
