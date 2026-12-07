/**
 * Toon-stijl (proef 7 dec 2026): platte, getekende poppetjes (canvas 2D) die als bord in een 3D-wereld staan.
 * Eigen ontwerp: warme huidkleur, knoopneus, blosjes, wantenhanden. Voeten op y = 0, omhoog is negatief.
 */
export type Mond = 'gaap' | 'gil' | 'grijns' | 'recht' | 'oh' | 'lach';
export type Hoed = 'helm' | 'tulband' | 'muts' | 'kap' | 'band' | 'kroon' | 'bloot';
export type Pose = {
  hoed: Hoed;
  tuniek: string;
  accent?: string;
  huid?: string;
  mond?: Mond;
  /** 0 = dicht, 1 = open, 1.4 = schrik */
  ogen?: number;
  pupil?: number;
  kijk?: [number, number];
  /** -1 = boos, 1 = bang */
  brauw?: number;
  armL?: [number, number];
  armR?: [number, number];
  wijs?: boolean;
  stap?: number;
  kantel?: number;
  hoofd?: number;
  baard?: string;
  snor?: string;
  zweet?: boolean;
  mantel?: string;
  /** in de rechterhand */
  zwaard?: boolean;
  trom?: boolean;
  emmer?: boolean;
};

const INKT = '#2B1A1C';
export const DOEK_W = 640;
export const DOEK_H = 920;

const donker = (hex: string, f = 0.78) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((c, i) => Math.round(c * (i === 2 ? Math.min(1, f + 0.08) : f))).join(',')})`;
};

type C = CanvasRenderingContext2D;
/** Vlak met schaduwkant rechts en een dikke inktlijn. */
const vlak = (c: C, pad: Path2D, kleur: string, o: { lijn?: number; dx?: number; dy?: number } = {}) => {
  const { lijn = 10, dx = -26, dy = -10 } = o;
  c.fillStyle = donker(kleur);
  c.fill(pad);
  c.save();
  c.clip(pad);
  c.translate(dx, dy);
  c.fillStyle = kleur;
  c.fill(pad);
  // aan de lichtkant (links/onder) geen schaduwrand laten staan
  c.translate(dx, -dy);
  c.fill(pad);
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = lijn;
  c.stroke(pad);
};
const lijn = (c: C, d: string, w = 8, kleur = INKT) => {
  c.strokeStyle = kleur;
  c.lineWidth = w;
  c.stroke(new Path2D(d));
};
const ovaal = (x: number, y: number, rx: number, ry: number, r = 0) => {
  const p = new Path2D();
  p.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
  return p;
};

const arm = (c: C, kant: number, hand: [number, number], mouw: string, huid: string, wijs = false) => {
  const sx = kant * 68, sy = -292;
  const [hx, hy] = hand;
  const ex = (sx + hx) / 2 + kant * 34, ey = (sy + hy) / 2 + 26;
  const d = `M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`;
  lijn(c, d, 54);
  lijn(c, d, 35, mouw);
  if (wijs) {
    lijn(c, `M${hx} ${hy} l${kant * 8} -58`, 34);
    lijn(c, `M${hx} ${hy} l${kant * 8} -58`, 17, huid);
  }
  vlak(c, ovaal(hx, hy, 31, 29), huid, { lijn: 9, dx: -8, dy: -4 });
  lijn(c, `M${hx - kant * 4} ${hy - 6} q${kant * 14} 4 ${kant * 10} 18`, 6);
};

/** Byzantijnse kroon, onderrand op (x, y). */
export const kroon = (c: C, x: number, y: number) => {
  c.save();
  c.translate(x, y);
  vlak(c, new Path2D('M-112 20 L-122 -70 Q-84 -50 -62 -92 Q-30 -60 0 -116 Q30 -60 62 -92 Q84 -50 122 -70 L112 20 Q0 -14 -112 20Z'), '#F2BD3F', { lijn: 9 });
  for (const [i, kl] of ['#D8342F', '#2E9C8F', '#D8342F', '#2E9C8F', '#D8342F'].entries()) vlak(c, ovaal(-76 + i * 38, -24 + Math.abs(i - 2) * 6, 12, 13), kl, { lijn: 6, dx: -3 });
  c.restore();
};

const hoed = (c: C, p: Pose) => {
  const a = p.accent ?? '#C43A31';
  if (p.hoed === 'helm') {
    vlak(c, new Path2D('M14 -648 C60 -742 150 -726 158 -640 C120 -668 84 -640 40 -610 Z'), a, { lijn: 9, dy: -18 });
    vlak(c, new Path2D('M-136 -488 C-146 -590 -60 -652 4 -670 C76 -650 146 -590 136 -488 Q0 -536 -136 -488Z'), '#B9C6D2');
    lijn(c, 'M-84 -560 Q-62 -606 -22 -626', 12, '#F3F8FB');
    vlak(c, new Path2D('M-144 -476 Q0 -530 144 -476 L142 -512 Q0 -566 -142 -512Z'), '#E3A93B', { lijn: 9, dx: -20 });
    c.fillStyle = INKT;
    for (const x of [-96, -48, 0, 48, 96]) c.fill(ovaal(x, -521 + Math.abs(x) * 0.16, 6, 6));
    vlak(c, ovaal(2, -672, 16, 16), '#E3A93B', { lijn: 8, dx: -5 });
  } else if (p.hoed === 'tulband') {
    vlak(c, new Path2D('M-56 -650 Q-46 -742 0 -746 Q48 -742 58 -650Z'), a);
    vlak(c, new Path2D('M-150 -500 C-212 -560 -176 -678 -70 -684 C-30 -706 40 -704 74 -684 C180 -676 210 -560 150 -500 Q0 -560 -150 -500Z'), '#FBF4E6', { dx: -30, dy: -18 });
    lijn(c, 'M-168 -566 Q-40 -690 92 -676', 7, '#8E7F78');
    lijn(c, 'M-160 -526 Q10 -664 160 -622', 7, '#8E7F78');
    lijn(c, 'M-96 -522 Q40 -600 178 -570', 7, '#8E7F78');
    vlak(c, new Path2D('M-6 -628 C-44 -700 -22 -768 12 -800 C40 -762 44 -690 14 -628Z'), '#2E9C8F', { lijn: 8, dx: -12 });
    vlak(c, ovaal(4, -608, 27, 31), '#D8342F', { lijn: 9, dx: -8 });
    c.fillStyle = '#FFD9C8';
    c.fill(ovaal(-5, -619, 7, 9));
  } else if (p.hoed === 'muts') {
    vlak(c, new Path2D('M-118 -520 C-112 -640 -60 -664 0 -664 C60 -664 112 -640 118 -520Z'), a);
    vlak(c, new Path2D('M-136 -484 C-156 -520 -140 -566 -104 -566 Q0 -596 104 -566 C140 -566 156 -520 136 -484 Q0 -534 -136 -484Z'), '#F4E8CF', { dx: -22 });
    lijn(c, 'M-112 -512 Q-40 -570 40 -576', 6, '#9A8877');
    lijn(c, 'M-20 -520 Q60 -560 122 -546', 6, '#9A8877');
  } else if (p.hoed === 'kap') {
    vlak(c, new Path2D('M-112 -520 C-104 -690 -40 -748 40 -742 C136 -730 196 -620 178 -470 C160 -440 134 -450 130 -486 Q120 -520 110 -520Z'), '#FBF4E6', { dx: -30 });
    vlak(c, new Path2D('M-134 -484 Q0 -536 134 -484 L128 -532 Q0 -584 -128 -532Z'), '#E3A93B', { lijn: 9 });
  } else if (p.hoed === 'kroon' || p.hoed === 'bloot') {
    vlak(c, new Path2D('M-134 -470 C-140 -600 -70 -622 0 -620 C70 -622 140 -600 134 -470 C110 -520 60 -536 0 -532 C-60 -536 -110 -520 -134 -470Z'), '#7A5238');
    if (p.hoed === 'kroon') kroon(c, 0, -560);
  } else {
    vlak(c, new Path2D('M-128 -500 C-120 -590 -60 -574 0 -576 C60 -574 120 -590 128 -500 Q0 -540 -128 -500Z'), '#3A2624');
    vlak(c, new Path2D('M-133 -474 Q0 -520 133 -474 L130 -506 Q0 -550 -130 -506Z'), a, { lijn: 8 });
    vlak(c, new Path2D('M126 -494 q48 -14 60 22 q-30 6 -58 -8Z'), a, { lijn: 8 });
  }
};

const mond = (c: C, m: Mond) => {
  if (m === 'recht') return lijn(c, 'M-26 -372 Q0 -378 28 -368', 9);
  if (m === 'grijns') {
    vlak(c, new Path2D('M-52 -388 Q6 -366 62 -402 Q52 -334 2 -338 Q-38 -342 -52 -388Z'), '#FFFDF6', { lijn: 8, dx: 0, dy: -8 });
    for (const x of [-22, 4, 30]) lijn(c, `M${x} -378 l2 32`, 4);
    return;
  }
  const p =
    m === 'gaap' ? ovaal(0, -368, 40, 46)
    : m === 'gil' ? new Path2D('M-52 -398 Q0 -420 52 -398 Q66 -326 0 -318 Q-66 -326 -52 -398Z')
    : m === 'oh' ? ovaal(0, -366, 19, 23)
    : new Path2D('M-50 -394 Q0 -376 50 -394 Q44 -334 0 -332 Q-44 -334 -50 -394Z');
  c.fillStyle = '#6B1B26';
  c.fill(p);
  c.save();
  c.clip(p);
  if (m !== 'oh') {
    c.fillStyle = '#EE7F7B';
    c.fill(ovaal(0, -322, 34, 24));
  }
  if (m === 'gil' || m === 'lach') {
    c.fillStyle = '#FFFDF6';
    c.fillRect(-60, -420, 120, m === 'gil' ? 30 : 46);
  }
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 9;
  c.stroke(p);
};

/** Tekent één pose; `fijn` = resolutieschaal van het doek. */
export const teken = (c: C, p: Pose, fijn = 1) => {
  const huid = p.huid ?? '#F6C79B';
  c.setTransform(fijn, 0, 0, fijn, 0, 0);
  c.clearRect(0, 0, DOEK_W, DOEK_H);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.translate(DOEK_W / 2, DOEK_H - 22);
  c.rotate(p.kantel ?? 0);
  const s = p.stap === undefined ? 0 : Math.sin(p.stap);
  if (p.mantel) vlak(c, new Path2D('M-74 -332 Q-176 -180 -160 -44 Q0 -8 160 -44 Q176 -180 74 -332Z'), p.mantel);
  for (const k of [-1, 1]) {
    const x = k * 42 + s * k * 34, y = -14 - Math.max(0, s * k) * 40;
    lijn(c, `M${k * 40} -110 L${x} ${y - 12}`, 46);
    lijn(c, `M${k * 40} -110 L${x} ${y - 12}`, 27, p.hoed === 'helm' ? '#8C5A3C' : '#E9D7B4');
    vlak(c, ovaal(x + k * 8, y - 4, 37, 20), '#6B3F2B', { lijn: 9, dx: -8 });
  }
  const aL = p.armL ?? [-112, -158], aR = p.armR ?? [112, -158];
  const hoogL = aL[1] < -330, hoogR = aR[1] < -330;
  if (!hoogL) arm(c, -1, aL, p.tuniek, huid);
  if (!hoogR) arm(c, 1, aR, p.tuniek, huid, p.wijs);
  const romp = new Path2D('M-64 -342 Q-112 -200 -102 -84 Q0 -58 102 -84 Q112 -200 64 -342Z');
  vlak(c, romp, p.tuniek);
  c.save();
  c.clip(romp);
  if (p.hoed === 'helm') {
    c.fillStyle = '#C08A3A';
    c.fillRect(-130, -350, 260, 150);
    for (let r = 0; r < 5; r++)
      for (let x = -5; x < 6; x++) {
        const q = ovaal(x * 34 + (r % 2) * 17, -318 + r * 28, 18, 20);
        c.fillStyle = r % 2 ? '#E0AC52' : '#EDBE66';
        c.fill(q);
        c.strokeStyle = '#7A4F22';
        c.lineWidth = 4;
        c.stroke(q);
      }
  } else if (p.hoed === 'tulband') {
    c.fillStyle = '#E3A93B';
    c.fillRect(-16, -350, 32, 300);
    c.fillStyle = '#FFF0C4';
    for (let y = -320; y < -80; y += 34) c.fill(ovaal(0, y, 8, 8));
  } else lijn(c, 'M-34 -344 L0 -268 L34 -344', 8, donker(p.tuniek, 0.6));
  c.restore();
  vlak(c, new Path2D('M-110 -196 Q0 -168 110 -196 L110 -160 Q0 -132 -110 -160Z'), p.accent ?? '#C43A31', { lijn: 8 });
  c.strokeStyle = INKT;
  c.lineWidth = 10;
  c.stroke(romp);

  c.save();
  c.translate(0, -340);
  c.rotate(p.hoofd ?? 0);
  c.translate(0, 340);
  for (const k of [-1, 1]) vlak(c, ovaal(k * 134, -436, 24, 29), huid, { lijn: 9, dx: -6 });
  const kop = new Path2D('M0 -572 C92 -572 140 -520 138 -440 C136 -352 84 -312 0 -312 C-84 -312 -136 -352 -138 -440 C-140 -520 -92 -572 0 -572Z');
  vlak(c, kop, huid, { dx: -22, dy: -12 });
  if (p.baard) vlak(c, new Path2D('M-136 -430 C-138 -320 -70 -262 0 -256 C70 -262 138 -320 136 -430 Q112 -396 70 -408 Q0 -430 -70 -408 Q-112 -396 -136 -430Z'), p.baard);
  const [kx, ky] = p.kijk ?? [0, 0];
  c.save();
  c.translate(kx * 14, ky * 5);
  if (!p.baard) {
    c.fillStyle = 'rgba(232,96,84,0.42)';
    c.fill(ovaal(-90, -398, 25, 16));
    c.fill(ovaal(90, -398, 25, 16));
  }
  const o = p.ogen ?? 1, b = p.brauw ?? 0, pr = p.pupil ?? 16;
  for (const k of [-1, 1]) {
    if (o < 0.12) lijn(c, `M${k * 50 - 28} -444 q28 20 56 0`, 10);
    else {
      const e = ovaal(k * 50, -452, 33 * Math.min(1.15, 0.9 + o * 0.12), 38 * o);
      c.fillStyle = '#FFFEFA';
      c.fill(e);
      c.save();
      c.clip(e);
      c.fillStyle = INKT;
      c.fill(ovaal(k * 50 + kx * 15, -450 + ky * 16, pr, pr * 1.12));
      c.fillStyle = '#fff';
      c.fill(ovaal(k * 50 + kx * 15 - pr * 0.3, -450 + ky * 16 - pr * 0.4, pr * 0.3, pr * 0.3));
      c.restore();
      c.strokeStyle = INKT;
      c.lineWidth = 8;
      c.stroke(e);
    }
    const by = -506 - Math.max(0, o - 1) * 28;
    lijn(c, `M${k * 22} ${by - b * 14} Q${k * 52} ${by - 12} ${k * 84} ${by + b * 14}`, 14, p.baard ?? p.snor ?? '#4A2C22');
  }
  mond(c, p.mond ?? 'recht');
  if (p.snor) vlak(c, new Path2D('M0 -410 C-40 -424 -76 -404 -98 -372 C-60 -376 -24 -384 0 -394 C24 -384 60 -376 98 -372 C76 -404 40 -424 0 -410Z'), p.snor, { lijn: 7, dx: -6 });
  vlak(c, ovaal(4, -418, 17, 14), '#EFA27E', { lijn: 7, dx: -4 });
  c.restore();
  hoed(c, p);
  if (p.zweet) for (const [x, y] of [[-168, -520], [176, -500], [-186, -452]]) vlak(c, new Path2D(`M${x} ${y} q-18 28 0 36 q18 -8 0 -36Z`), '#8FD8F5', { lijn: 6, dx: -3 });
  c.restore();
  if (p.trom) {
    vlak(c, new Path2D('M-128 -236 L-112 -70 Q0 -30 112 -70 L128 -236Z'), '#C5352E');
    for (let i = -2; i < 3; i++) lijn(c, `M${i * 50} -214 L${i * 44 + 20} -56`, 6, '#F0BE50');
    vlak(c, ovaal(0, -236, 128, 34), '#FFF3DA', { lijn: 9 });
  }
  if (hoogL || p.trom) arm(c, -1, aL, p.tuniek, huid);
  if (p.zwaard) {
    c.save();
    c.translate(aR[0], aR[1]);
    c.rotate(0.35);
    vlak(c, new Path2D('M-13 -30 L-13 -250 L0 -284 L13 -250 L13 -30Z'), '#DCE6EE', { lijn: 8, dx: -10 });
    vlak(c, new Path2D('M-44 -40 L44 -40 L44 -20 L-44 -20Z'), '#F0BE50', { lijn: 8 });
    c.restore();
  }
  if (hoogR || p.trom || p.zwaard) arm(c, 1, aR, p.tuniek, huid, p.wijs);
  if (p.trom) for (const [x, y, k] of [[...aL, 1], [...aR, -1]]) lijn(c, `M${x} ${y} l${k * 60} 46`, 13, '#7C4A2A');
  if (p.emmer) {
    const [x, y] = aR;
    lijn(c, `M${x - 44} ${y + 46} Q${x} ${y - 24} ${x + 44} ${y + 46}`, 8);
    vlak(c, new Path2D(`M${x - 52} ${y + 44} L${x - 38} ${y + 124} L${x + 38} ${y + 124} L${x + 52} ${y + 44}Z`), '#A8622F', { lijn: 8 });
    vlak(c, ovaal(x, y + 44, 52, 15), '#FFE08A', { lijn: 7 });
  }
};

/** Paard van opzij, kijkt naar rechts; doek 900 x 800, hoeven op y = 780. */
export const tekenPaard = (c: C) => {
  const W = '#F4EDE3', M = '#8A5A3C';
  c.lineCap = c.lineJoin = 'round';
  for (const d of ['M250 500 L190 640 L230 770', 'M600 500 L690 610 L650 740']) { lijn(c, d, 62); lijn(c, d, 42, '#CFC3B8'); }
  vlak(c, new Path2D('M170 380 C70 360 40 470 60 600 C100 560 130 520 180 470Z'), M);
  vlak(c, new Path2D('M170 400 C170 320 300 330 420 340 C520 345 560 260 600 190 C640 120 720 110 750 150 C800 180 850 250 862 300 C860 350 800 352 770 318 C740 300 722 300 712 320 C716 420 690 560 590 570 C480 590 330 590 260 570 C190 550 170 480 170 400Z'), W, { dx: -14, dy: -26 });
  for (const d of ['M300 520 L290 650 L320 780', 'M560 520 L600 650 L570 780']) { lijn(c, d, 64); lijn(c, d, 44, W); }
  vlak(c, new Path2D('M690 130 C660 90 600 120 570 190 C540 250 500 300 440 336 C520 350 600 300 640 240 C660 210 690 180 690 130Z'), M);
  vlak(c, new Path2D('M676 138 L690 66 L730 130Z'), W, { lijn: 9 });
  vlak(c, ovaal(748, 208, 34, 40), '#FFFEFA', { lijn: 8, dx: 0, dy: 0 });
  c.fillStyle = INKT;
  c.fill(ovaal(758, 214, 11, 13));
  c.fill(ovaal(836, 296, 8, 11));
  lijn(c, 'M712 158 Q744 140 772 162', 11, M);
  lijn(c, 'M800 338 Q822 326 846 330', 8);
  vlak(c, new Path2D('M340 330 Q430 312 500 330 L510 470 Q420 500 336 470Z'), '#C5352E');
  lijn(c, 'M346 452 Q424 478 502 452', 10, '#F0BE50');
  lijn(c, 'M424 350 Q470 420 452 510', 58);
  lijn(c, 'M424 350 Q470 420 452 510', 38, '#B8352F');
  vlak(c, ovaal(470, 530, 44, 24), '#6B3F2B', { lijn: 9 });
  lijn(c, 'M800 300 Q660 330 510 290', 9, '#6B3F2B');
};

/** Os van voren; doek 700 x 700, hoeven op y = 680. */
export const tekenOs = (c: C) => {
  const B = '#B5713F';
  c.lineCap = c.lineJoin = 'round';
  for (const x of [210, 490, 270, 430]) { lijn(c, `M${x} 500 L${x} 650`, 78); lijn(c, `M${x} 500 L${x} 650`, 56, x === 270 || x === 430 ? B : '#8A532D'); lijn(c, `M${x - 14} 664 l28 0`, 34); }
  vlak(c, ovaal(350, 420, 220, 180), B);
  vlak(c, new Path2D('M110 250 Q350 190 590 250 L590 300 Q350 240 110 300Z'), '#7C4A2A');
  for (const k of [-1, 1]) {
    vlak(c, new Path2D(`M${350 + k * 90} 220 C${350 + k * 200} 220 ${350 + k * 250} 150 ${350 + k * 226} 60 C${350 + k * 200} 130 ${350 + k * 150} 150 ${350 + k * 80} 160Z`), '#FFF3DA');
    vlak(c, ovaal(350 + k * 178, 268, 58, 28, k * 0.3), B, { lijn: 9 });
  }
  vlak(c, new Path2D('M210 230 C220 150 480 150 490 230 C500 330 470 380 466 450 C450 540 250 540 234 450 C230 380 200 330 210 230Z'), '#C98550');
  vlak(c, ovaal(350, 458, 112, 72), '#F3C6A2');
  c.fillStyle = INKT;
  c.fill(ovaal(312, 440, 13, 17));
  c.fill(ovaal(388, 440, 13, 17));
  lijn(c, 'M300 492 Q350 512 400 492', 9);
  for (const k of [-1, 1]) {
    vlak(c, ovaal(350 + k * 62, 300, 34, 38), '#FFFEFA', { lijn: 8, dx: 0, dy: 0 });
    c.fillStyle = INKT;
    c.fill(ovaal(350 + k * 50, 306, 14, 17));
    lijn(c, `M${350 + k * 28} 258 L${350 + k * 94} 240`, 14, '#5A331C');
  }
};
