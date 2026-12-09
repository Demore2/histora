import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const root = 'G:/History App/marketing/remotion';
const uit = process.argv[2];
const frames = process.argv.slice(3).map(Number);
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts') });
const comp = await selectComposition({ serveUrl, id: 'inkt-loopgraaf-B' });
fs.mkdirSync(uit, { recursive: true });
for (const fr of frames) {
  const t = Date.now();
  await renderStill({ composition: comp, serveUrl, frame: fr, output: path.join(uit, `f${String(fr).padStart(4, '0')}.png`), scale: 0.4, logLevel: 'error' });
  console.log(fr, Date.now() - t, 'ms');
}
