// shot.mjs: render alleen de gewijzigde frames en plak ze in de bestaande video; de rest en het geluid blijven exact staan.
//   node scripts/shot.mjs <compositie> <video.mp4> <van-tot> [van-tot ...] [--yt <kopie.mp4>]
// Frames zijn inclusief (30 fps). Alleen voor beeld: verandert het geluid of de timing, dan een volledige render.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const i = args.indexOf('--yt');
const yt = i >= 0 ? args.splice(i, 2)[1] : null;
const [comp, video, ...stukken] = args;
if (!stukken.length || !stukken.every((s) => /^\d+-\d+$/.test(s))) throw new Error('gebruik: shot.mjs <compositie> <video.mp4> <van-tot> [...] [--yt kopie.mp4]');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shot-'));
const doe = (c) => execSync(c, { stdio: ['ignore', 'ignore', 'inherit'] });

let invoer = `-i "${video}"`, filter = '', vorig = '0:v';
stukken.forEach((s, k) => {
  const [van, tot] = s.split('-').map(Number), clip = path.join(tmp, `${s}.mp4`);
  doe(`npx remotion render src/index.ts ${comp} "${clip}" --frames=${s} --gl=angle --crf=12 --muted`);
  invoer += ` -i "${clip}"`;
  filter += `[${k + 1}:v]setpts=PTS-STARTPTS+${van}/30/TB[c${k}];[${vorig}][c${k}]overlay=enable='between(n,${van},${tot})':eof_action=pass[v${k}];`;
  vorig = `v${k}`;
});
const uit = path.join(tmp, 'uit.mp4');
doe(`ffmpeg -v error -y ${invoer} -filter_complex "${filter.slice(0, -1)}" -map "[${vorig}]" -map 0:a -c:a copy -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p -movflags +faststart "${uit}"`);
fs.copyFileSync(uit, video);
// YouTube-kopie onder 10 MB (uploadgrens van de browsertool)
if (yt) doe(`ffmpeg -v error -y -i "${video}" -c:v libx264 -preset slow -b:v 1050k -maxrate 2500k -bufsize 5000k -c:a aac -b:a 160k -movflags +faststart "${yt}"`);
console.log('klaar:', video, yt ?? '');
