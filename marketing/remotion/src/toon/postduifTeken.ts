/** Getekende bordjes voor de toon-short "Why Paris Put Pigeons in Balloons". Alles in dezelfde dikke inktlijn als de poppetjes. */
import { DIK } from './SchepenProef';

type C = CanvasRenderingContext2D;
const INKT = '#2B1A1C';
export const ink = (c: C, p: Path2D, kl: string, w = 9) => {
  c.fillStyle = kl;
  c.fill(p);
  c.strokeStyle = INKT;
  c.lineWidth = w;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.stroke(p);
};
const streep = (c: C, d: string, w = 8, kl = INKT) => {
  c.strokeStyle = kl;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke(new Path2D(d));
};
const rond = (c: C, x: number, y: number, r: number, kl: string, w = 0) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fillStyle = kl;
  c.fill();
  if (w) {
    c.strokeStyle = INKT;
    c.lineWidth = w;
    c.stroke();
  }
};
const dik = (c: C, t: string, x: number, y: number, s: number, kl: string, rand = true) => {
  c.font = `${s}px ${DIK}`;
  c.textAlign = 'center';
  if (rand) {
    c.lineJoin = 'round';
    c.strokeStyle = INKT;
    c.lineWidth = s * 0.2;
    c.strokeText(t, x, y);
  }
  c.fillStyle = kl;
  c.fillText(t, x, y);
};

/** Dierentuinhek met boog en ZOO erboven (de spijlen zijn doorzichtig). */
export const tekenZoo = (c: C) => {
  ink(c, new Path2D('M10 520 L10 120 L70 120 L70 520Z'), '#B9B2A2', 10);
  ink(c, new Path2D('M530 520 L530 120 L590 120 L590 520Z'), '#B9B2A2', 10);
  for (let i = 0; i < 7; i++) streep(c, `M${100 + i * 56} 520 L${100 + i * 56} 190`, 16);
  for (let i = 0; i < 7; i++) streep(c, `M${100 + i * 56} 520 L${100 + i * 56} 190`, 8, '#3A3F4A');
  streep(c, 'M70 400 L530 400', 14);
  streep(c, 'M70 400 L530 400', 7, '#3A3F4A');
  ink(c, new Path2D('M40 190 Q300 40 560 190 L560 120 Q300 -30 40 120Z'), '#3A3F4A', 10);
  ink(c, new Path2D('M170 150 Q300 70 430 150 L430 98 Q300 30 170 98Z'), '#F4E4B0', 9);
  dik(c, 'ZOO', 300, 128, 62, '#C5352E');
};
export const tekenGiraf = (c: C) => {
  ink(c, new Path2D('M70 650 L90 130 L172 130 L190 650Z'), '#F2C14E', 10);
  for (const [x, y, r] of [[120, 560, 26], [150, 430, 22], [112, 330, 24], [146, 230, 20], [118, 160, 16]]) {
    c.beginPath();
    c.ellipse(x, y, r, r * 1.2, 0.3, 0, 7);
    c.fillStyle = '#B0732B';
    c.fill();
  }
  ink(c, new Path2D('M62 140 C60 60 110 30 170 40 C220 50 236 110 214 150 C190 176 100 180 62 140Z'), '#F2C14E', 10);
  for (const x of [96, 160]) {
    streep(c, `M${x} 50 L${x - 4} 14`, 16);
    rond(c, x - 4, 10, 12, '#B0732B', 7);
  }
  for (const [x, ey] of [[108, 94], [176, 94]]) {
    c.beginPath();
    c.ellipse(x, ey, 25, 30, 0, 0, 7);
    c.fillStyle = '#fff';
    c.fill();
    c.strokeStyle = INKT;
    c.lineWidth = 7;
    c.stroke();
    rond(c, x - 9, ey + 8, 10, INKT);
  }
  streep(c, 'M90 64 L130 44', 10);
  streep(c, 'M152 44 L194 64', 10);
  ink(c, new Path2D('M150 138 Q172 132 196 140 Q192 160 170 160 Q150 158 150 138Z'), '#C98A4A', 8);
  for (const [x, y] of [[44, 120], [30, 160]]) ink(c, new Path2D(`M${x} ${y} q-14 24 0 34 q16 -10 0 -34Z`), '#8FD8F5', 6);
};
export const tekenServet = (c: C) => {
  ink(c, new Path2D('M10 20 L190 20 L150 140 Q100 170 50 140Z'), '#FFFDF4', 9);
  streep(c, 'M34 52 L166 52', 7, '#C5352E');
  streep(c, 'M44 84 L156 84', 7, '#C5352E');
};
export const tekenVork = (c: C) => {
  ink(c, new Path2D('M20 10 L28 10 L28 70 L36 70 L36 10 L44 10 L44 70 L52 70 L52 10 L60 10 L60 90 Q40 110 40 110 L40 230 L32 230 L32 110 Q20 100 20 90Z'), '#DDE2E8', 7);
};
export const tekenMes = (c: C) => {
  ink(c, new Path2D('M30 10 Q70 40 66 120 L50 120 L50 230 L40 230 L40 120 L30 120Z'), '#DDE2E8', 7);
};
export const tekenSchaar = (c: C) => {
  ink(c, new Path2D('M40 250 L170 130 L196 156 L66 276Z'), '#E5C65A', 10);
  ink(c, new Path2D('M260 250 L130 130 L104 156 L234 276Z'), '#E5C65A', 10);
  ink(c, new Path2D('M130 130 L90 0 L120 -4 L150 120Z'), '#DDE2E8', 8);
  ink(c, new Path2D('M130 130 L170 0 L140 -4 L110 120Z'), '#C7CED6', 8);
  rond(c, 150, 140, 12, '#5A5A66', 6);
};
export const tekenLoco = (c: C) => {
  ink(c, new Path2D('M20 260 L500 260 L500 300 L20 300Z'), '#3A3A44', 9);
  ink(c, new Path2D('M30 130 L330 130 L330 250 L30 250Z'), '#2F3340', 10);
  ink(c, new Path2D('M30 120 L330 120 L330 140 L30 140Z'), '#E3A93B', 7);
  ink(c, new Path2D('M300 60 L500 60 L500 250 L300 250Z'), '#C5352E', 10);
  ink(c, new Path2D('M320 80 L480 80 L480 140 L320 140Z'), '#BFE0F0', 8);
  ink(c, new Path2D('M60 40 L120 40 L132 130 L48 130Z'), '#2F3340', 9);
  ink(c, new Path2D('M40 30 L140 30 L140 52 L40 52Z'), '#E3A93B', 7);
  for (const x of [90, 190, 290, 420]) rond(c, x, 270, 40, '#6A6A74', 10);
  for (const x of [90, 190, 290, 420]) rond(c, x, 270, 12, '#E3A93B', 5);
};
export const tekenBrievenbus = (c: C) => {
  ink(c, new Path2D('M40 420 L40 120 Q40 20 110 20 Q180 20 180 120 L180 420Z'), '#2F5A7A', 11);
  ink(c, new Path2D('M40 420 L40 396 L180 396 L180 420Z'), '#1F3A52', 8);
  ink(c, new Path2D('M62 150 L158 150 L158 176 L62 176Z'), '#1A1A22', 7);
  dik(c, 'LETTERS', 110, 260, 36, '#F4E4B0');
  // spinnenweb in de hoek
  c.strokeStyle = '#F4F4F4';
  c.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(150, 40);
    c.lineTo(150 - 60 * Math.cos(i * 0.4), 40 + 90 * Math.sin(i * 0.4));
    c.stroke();
  }
  for (const r of [26, 50, 74]) {
    c.beginPath();
    c.arc(150, 40, r, 0.1, 1.9);
    c.stroke();
  }
  c.beginPath();
  c.arc(150, 40, 10, 0, 7);
  c.fillStyle = INKT;
  c.fill();
};
export const tekenBal = (c: C) => {
  ink(c, new Path2D('M30 130 C10 60 70 20 120 40 C190 10 240 80 220 140 C230 190 160 220 120 200 C70 220 10 190 30 130Z'), '#E8D9B0', 8);
  streep(c, 'M70 110 Q120 90 170 130', 5, '#8E7F78');
};
export const tekenZak = (c: C) => {
  ink(c, new Path2D('M60 40 L150 40 L136 80 Q220 110 210 190 Q200 220 105 220 Q10 220 0 190 Q-6 110 74 80Z'), '#C9A76A', 10);
  ink(c, new Path2D('M62 62 L148 62 L152 84 L58 84Z'), '#8E6A3A', 7);
  ink(c, new Path2D('M60 130 L150 130 L150 180 L60 180Z'), '#FFF6DE', 6);
  dik(c, 'MAIL', 105, 172, 40, '#C5352E', false);
};
export const tekenKooi = (c: C) => {
  ink(c, new Path2D('M10 330 L400 330 L400 350 L10 350Z'), '#8A5A32', 9);
  ink(c, new Path2D('M10 40 L400 40 L400 60 L10 60Z'), '#8A5A32', 9);
  for (let i = 0; i < 9; i++) streep(c, `M${30 + i * 44} 60 L${30 + i * 44} 330`, 14);
  for (let i = 0; i < 9; i++) streep(c, `M${30 + i * 44} 60 L${30 + i * 44} 330`, 7, '#D9C9A0');
  streep(c, 'M130 40 Q205 -30 280 40', 14);
  streep(c, 'M130 40 Q205 -30 280 40', 7, '#8A5A32');
};
export const tekenRoer = (c: C) => {
  for (let i = 0; i < 8; i++) {
    c.save();
    c.translate(210, 210);
    c.rotate((i * Math.PI) / 4);
    ink(c, new Path2D('M-9 0 L9 0 L9 -180 Q0 -206 -9 -180Z'), '#B9783F', 8);
    rond(c, 0, -194, 17, '#8A5230', 7);
    c.restore();
  }
  c.beginPath();
  c.arc(210, 210, 130, 0, 7);
  c.strokeStyle = INKT;
  c.lineWidth = 36;
  c.stroke();
  c.strokeStyle = '#B9783F';
  c.lineWidth = 20;
  c.stroke();
  rond(c, 210, 210, 38, '#E3A93B', 9);
};
export const tekenPijl = (c: C) => {
  ink(c, new Path2D('M10 80 Q200 40 330 80 L330 30 L500 110 L330 190 L330 140 Q200 170 10 130Z'), '#F4FBFF', 10);
  for (const [x, y] of [[100, 10], [200, 6], [80, 190]]) streep(c, `M${x} ${y} q60 -10 110 6`, 10, '#BFD8EE');
};
export const tekenNoorwegen = (c: C) => {
  ink(c, new Path2D('M20 40 L420 40 L500 110 L420 180 L20 180Z'), '#B9783F', 11);
  dik(c, 'NORWAY', 220, 138, 74, '#FFF6DE');
  ink(c, new Path2D('M210 180 L250 180 L250 300 L210 300Z'), '#8A5230', 9);
};
export const tekenEenRichting = (c: C) => {
  ink(c, new Path2D('M10 10 L490 10 L490 220 L10 220Z'), '#1F5FA8', 12);
  ink(c, new Path2D('M40 90 L300 90 L300 50 L440 115 L300 180 L300 140 L40 140Z'), '#FFFFFF', 9);
  dik(c, 'ONE WAY', 250, 214, 0, '#fff', false);
  ink(c, new Path2D('M215 220 L275 220 L275 420 L215 420Z'), '#6A6A74', 9);
};
export const tekenNotreDame = (c: C) => {
  const steen = '#C8B79A';
  ink(c, new Path2D('M300 60 L318 -10 L336 60Z'), '#6C7C8C', 7);
  ink(c, new Path2D('M270 300 L270 60 L370 60 L370 300Z'), '#B8A888', 9);
  ink(c, new Path2D('M30 520 L30 90 L240 90 L240 520Z'), steen, 11);
  ink(c, new Path2D('M400 520 L400 90 L610 90 L610 520Z'), steen, 11);
  ink(c, new Path2D('M30 90 L30 66 L240 66 L240 90Z'), '#A99878', 8);
  ink(c, new Path2D('M400 90 L400 66 L610 66 L610 90Z'), '#A99878', 8);
  ink(c, new Path2D('M240 520 L240 250 L400 250 L400 520Z'), '#BEAE90', 11);
  for (const x of [62, 140]) {
    ink(c, new Path2D(`M${x} 300 L${x} 190 Q${x + 28} 150 ${x + 56} 190 L${x + 56} 300Z`), '#4A3F3A', 8);
    ink(c, new Path2D(`M${x + 400 - 62 + 0} 300 L${x + 400 - 62} 190 Q${x + 400 - 62 + 28} 150 ${x + 400 - 62 + 56} 190 L${x + 400 - 62 + 56} 300Z`), '#4A3F3A', 8);
  }
  rond(c, 320, 190, 62, '#6F8FB8', 10);
  rond(c, 320, 190, 24, '#E3A93B', 6);
  for (const x of [270, 320, 370]) ink(c, new Path2D(`M${x - 30} 520 L${x - 30} 400 Q${x} 340 ${x + 30} 400 L${x + 30} 520Z`), '#3A302C', 8);
};
export const tekenWolk = (c: C) => {
  for (const [x, y, r, k] of [[70, 150, 52, '#E9C9B4'], [190, 150, 52, '#E9C9B4'], [100, 100, 60, '#E9C9B4'], [160, 96, 62, '#E9C9B4'], [130, 150, 66, '#E9C9B4'], [66, 146, 46, '#FFF9EC'], [186, 146, 46, '#FFF9EC'], [96, 98, 54, '#FFF9EC'], [156, 94, 56, '#FFF9EC'], [126, 146, 60, '#FFF9EC']] as [number, number, number, string][]) rond(c, x, y, r, k);
};
export const tekenFilm = (c: C) => {
  ink(c, new Path2D('M10 10 L490 10 L490 90 L10 90Z'), '#2B2B33', 7);
  for (let i = 0; i < 6; i++) {
    c.fillStyle = '#E8E4D4';
    c.fillRect(24 + i * 78, 24, 62, 52);
    streep(c, `M${30 + i * 78} 36 L${76 + i * 78} 36 M${30 + i * 78} 50 L${76 + i * 78} 50 M${30 + i * 78} 64 L${58 + i * 78} 64`, 4, '#6A5E5A');
  }
  for (let i = 0; i < 16; i++) {
    c.fillStyle = '#E8E4D4';
    c.fillRect(14 + i * 30, 14, 10, 6);
    c.fillRect(14 + i * 30, 80, 10, 6);
  }
};
export const tekenKoker = (c: C) => {
  ink(c, new Path2D('M30 20 L250 20 Q280 20 280 50 Q280 80 250 80 L30 80 Q8 80 8 50 Q8 20 30 20Z'), '#F4EBCB', 9);
  rond(c, 18, 50, 14, '#6E5A3A', 6);
  for (const x of [90, 120, 150]) streep(c, `M${x} 20 L${x} 80`, 8, '#8E7F78');
};
export const tekenBrief = (c: C) => {
  ink(c, new Path2D('M10 20 L190 20 L190 130 L10 130Z'), '#FFF6DE', 8);
  streep(c, 'M12 22 L100 84 L188 22', 6);
  rond(c, 100, 86, 10, '#D8342F', 4);
};
export const tekenBriefbord = (c: C) => {
  ink(c, new Path2D('M10 10 L510 10 L510 410 L10 410Z'), '#8A5A32', 14);
  for (let r = 0; r < 2; r++)
    for (let k = 0; k < 3; k++) {
      c.save();
      c.translate(40 + k * 160, 40 + r * 180);
      c.rotate((k - 1) * 0.04);
      ink(c, new Path2D('M0 0 L140 0 L140 160 L0 160Z'), '#FFF6DE', 6);
      for (let i = 0; i < 6; i++) streep(c, `M16 ${28 + i * 22} L${i % 3 === 2 ? 80 : 124} ${28 + i * 22}`, 5, '#6A5E5A');
      rond(c, 120, 140, 8, '#D8342F', 3);
      c.restore();
    }
};
export const tekenLantaarn = (c: C) => {
  rond(c, 60, 70, 56, '#FFE9A0');
  rond(c, 60, 70, 36, '#FFD044');
  ink(c, new Path2D('M36 50 L84 50 L84 120 L36 120Z'), '#FFE9A0', 7);
  ink(c, new Path2D('M30 40 L90 40 L60 10Z'), '#2F3340', 6);
  ink(c, new Path2D('M54 120 L66 120 L66 250 L54 250Z'), '#2F3340', 6);
};
export const tekenMaan = (c: C) => {
  c.beginPath();
  c.arc(128, 128, 100, 0, 7);
  c.fillStyle = '#F4F0D8';
  c.fill();
  c.strokeStyle = INKT;
  c.lineWidth = 9;
  c.stroke();
  for (const [x, y, r] of [[96, 100, 18], [160, 150, 24], [110, 170, 12]]) rond(c, x, y, r, '#D9D3B0');
};
export const tekenVlam = (c: C) => {
  ink(c, new Path2D('M100 10 C150 80 190 120 180 180 C170 240 30 240 22 180 C16 130 60 100 100 10Z'), '#FF8A2B', 10);
  ink(c, new Path2D('M100 110 C124 150 140 170 130 200 C120 230 80 230 72 200 C66 170 90 150 100 110Z'), '#FFD044', 7);
};
export const tekenPincet = (c: C) => {
  ink(c, new Path2D('M40 10 L66 10 L50 300 L44 300Z'), '#C7CED6', 6);
  ink(c, new Path2D('M90 10 L64 10 L80 300 L86 300Z'), '#DDE2E8', 6);
};
export const tekenSter = (c: C) => ink(c, new Path2D('M64 4 L80 46 L124 50 L90 78 L102 122 L64 98 L26 122 L38 78 L4 50 L48 46Z'), '#FFD044', 6);
export const tekenLandschap = (c: C) => {
  ink(c, new Path2D('M10 10 L390 10 L390 290 L10 290Z'), '#BFE6F7', 14);
  c.save();
  c.beginPath();
  c.rect(12, 12, 376, 276);
  c.clip();
  ink(c, new Path2D('M0 200 C60 130 140 140 200 190 C260 140 340 130 400 190 L400 300 L0 300Z'), '#7FB650', 8);
  ink(c, new Path2D('M0 250 C100 210 300 230 400 250 L400 300 L0 300Z'), '#5C9A38', 8);
  rond(c, 310, 70, 34, '#FFE066', 7);
  c.restore();
  streep(c, 'M200 10 L200 290 M10 150 L390 150', 12);
};
export const tekenLijn = (c: C) => {
  ink(c, new Path2D('M10 10 L390 10 L390 40 L10 40Z'), '#F4F0E0', 6);
};
export const tekenRegel = (t: string, w: number, s: number, kl = '#C5352E') => (c: C) => {
  ink(c, new Path2D(`M10 10 L${w - 10} 10 L${w - 10} ${s * 1.5 + 14} L10 ${s * 1.5 + 14}Z`), '#F4E4B0', 10);
  dik(c, t, w / 2, s * 1.15 + 10, s, kl, false);
};
export const tekenNoorwegen2 = (c: C) => {
  ink(c, new Path2D('M10 20 L290 20 L290 140 L10 140Z'), '#B9783F', 11);
  dik(c, 'NORWAY', 150, 106, 66, '#FFF6DE');
};
