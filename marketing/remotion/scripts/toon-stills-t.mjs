#!/usr/bin/env node
/** Controle-stills: node scripts/toon-stills-t.mjs <video-map> s01@0.3,0.9 s07@0.5 ... [--uit=werk/stills]
 *  Leest werk/plan.json; schrijft <uit>/<shot>_<t>.png (1080x1920, zonder titel/ondertitel). Een bundel voor alle stills. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const a = process.argv.slice(2), map = path.resolve(a[0]);
const uitDir = path.resolve(map, (a.find((x) => x.startsWith('--uit='))?.slice(6)) ?? 'werk/stills');
fs.mkdirSync(uitDir, { recursive: true });
const plan = JSON.parse(fs.readFileSync(path.join(map, 'werk', 'plan.json'), 'utf8'));
const { bundle } = await import('@remotion/bundler');
const { renderStill, selectComposition, openBrowser } = await import('@remotion/renderer');
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.ts'), publicDir: path.join(ROOT, 'public') });
const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
for (const arg of a.slice(1).filter((x) => !x.startsWith('--'))) {
  const [id, ts] = arg.split('@');
  const s = plan.shots.find((x) => x.id === id);
  if (!s) { console.error('geen shot', id); continue; }
  for (const t of (ts ?? '0.5').split(',')) {
    const inputProps = { spec: s.spec, n: s.dur, regel1: ' ', regel2: ' ', timing: plan.timing };
    const composition = await selectComposition({ serveUrl, id: 'toon-omslag', inputProps, puppeteerInstance: browser });
    const output = path.join(uitDir, `${id}_${t}.png`);
    await renderStill({ composition, serveUrl, output, frame: Math.min(s.dur - 1, Math.round(parseFloat(t) * 30)), inputProps, puppeteerInstance: browser, logLevel: 'error' });
    console.log(output);
  }
}
await browser.close({ silent: true });
