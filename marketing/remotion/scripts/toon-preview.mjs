#!/usr/bin/env node
// Stills van shots uit plan.json (alleen kijken): node scripts/toon-preview.mjs <map> <uitmap> s01:0.2 s02:1.5 ... [--scale=0.35]
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), map = path.resolve(a[0]), uit = path.resolve(a[1]); fs.mkdirSync(uit, { recursive: true });
const scale = parseFloat(a.find((x) => x.startsWith('--scale='))?.slice(8) ?? '0.35');
const lijst = a.slice(2).filter((x) => !x.startsWith('--'));
const plan = JSON.parse(fs.readFileSync(path.join(map, 'werk', 'plan.json'), 'utf8'));
const { bundle } = await import('@remotion/bundler');
const { renderStill, selectComposition, openBrowser } = await import('@remotion/renderer');
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.ts'), publicDir: path.join(ROOT, 'public') });
const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
const inputProps = { plan: { duur: plan.duur, shots: plan.shots.map(({ id, van, dur, spec }) => ({ id, van, dur, spec })), blokken: plan.blokken, ondertitelTop: plan.ondertitelTop, timing: plan.timing } };
const composition = await selectComposition({ serveUrl, id: 'toon-machine', inputProps, puppeteerInstance: browser });
for (const it of lijst) {
  const [id, t] = it.split(':'), s = plan.shots.find((x) => x.id === id);
  if (!s) { console.error('geen shot', id); continue; }
  const frame = Math.min(s.van + s.dur - 1, s.van + Math.round(parseFloat(t ?? '0.5') * 30));
  await renderStill({ composition, serveUrl, output: path.join(uit, `${id}-${t}.png`), frame, inputProps, scale, puppeteerInstance: browser, logLevel: 'error' });
  console.log('ok', id, t, 'frame', frame);
}
await browser.close({ silent: true });
