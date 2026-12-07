import fs from 'node:fs';
import path from 'node:path';
import Replicate from 'replicate';
const root = 'g:/History App';
const out = 'G:/dev-temp/claude/s/410256461710/scratchpad/ch5';
const token = fs.readFileSync(path.join(root, '.env.local'), 'utf8').match(/^REPLICATE_API_TOKEN=(.+)$/m)[1].trim();
const r = new Replicate({ auth: token });
const STIJL_C = 'Luxury illustrated history book plate, fine ink linework with rich gouache colour, elegant composition, warm paper tones, highly detailed. No text, no lettering, no watermark.';
const P = 'Place de la Revolution in Paris on a cold foggy morning of 21 January 1793, wide view across the square: a tall wooden scaffold with a guillotine in the centre, dense rows of soldiers in blue coats and bicorne hats with bayonets around it, a large crowd of Parisians in 1793 clothing with tricorne hats, bicornes and red Phrygian caps, on the far north side two identical grand stone palace buildings with tall rows of columns (the Hotel de la Marine) flanking a street, in the middle of the square an empty stone pedestal where an equestrian statue once stood, cold winter mist over everything, solemn and restrained, nothing graphic, no obelisk, no Eiffel Tower, no London, no modern buildings.';
for (let i = 1; i <= 4; i++) {
  try {
    const o = await r.run('black-forest-labs/flux-1.1-pro', { input: { prompt: `${P} ${STIJL_C}`, aspect_ratio: '16:9', output_format: 'webp', output_quality: 90, safety_tolerance: 2 } });
    const url = typeof o === 'string' ? o : (o?.url?.() ?? o?.[0]);
    const b = Buffer.from(await (await fetch(String(url))).arrayBuffer());
    fs.writeFileSync(path.join(out, `fr5_${i}.webp`), b);
    console.log('ok', i, b.length);
  } catch (e) { console.log('fail', i, e.message); }
  if (i < 4) await new Promise((s) => setTimeout(s, 12000));
}
