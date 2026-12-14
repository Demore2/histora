/**
 * Toon-stijl (proef 7 dec 2026): platte, getekende poppetjes (canvas 2D) die als bord in een 3D-wereld staan.
 * Eigen ontwerp: warme huidkleur, knoopneus, blosjes, wantenhanden. Voeten op y = 0, omhoog is negatief.
 */
export type Mond = 'gaap' | 'gil' | 'grijns' | 'recht' | 'oh' | 'lach';
export type Hoed = 'helm' | 'tulband' | 'muts' | 'kap' | 'band' | 'kroon' | 'bloot' | 'krans' | 'steek' | 'brodie' | 'pet' | 'grijs' | 'zuster' | 'kepi' | 'pickel' | 'cilinder' | 'baret' | 'platpet' | 'stahl' | 'schirm' | 'doek' | 'snoopy';
export type Pose = {
  hoed: Hoed;
  tuniek: string;
  accent?: string;
  /** kleur van de omgeslagen rand van een muts (standaard crème, gestreept) */
  mutsRand?: string;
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
  /** voeten: laars (standaard), sok, bleek (koude voeten) of bloot */
  voet?: 'laars' | 'sok' | 'bleek' | 'bloot';
  /** voorwerp aan de rechterhand */
  prop?: 'laars' | 'sok' | 'sokken' | 'blik' | 'brief' | 'pakket' | 'breien' | 'kooi' | 'stro' | 'meetlint' | 'kaart' | 'verrekijker' | 'stokjes' | 'aansteker' | 'horloge' | 'thee' | 'plaat' | 'baret' | 'pen' | 'envelop' | 'stempel' | 'hamer';
  /** hoed af (Phoxy neemt zijn baret af) */
  hoedAf?: boolean;
  propN?: number;
  propKleur?: string;
  /** Phoxy: de vos als dit personage (vossenkop, oren, snuit, bril, staart, blauwe sjaal); uniform en hoed blijven. */
  vos?: boolean;
  /** Alleen Phoxy: schuif het figuur tegen de kanteling in, zodat het oor bij sterk voorover leunen niet door de rand van het doek wordt afgesneden (schakelaar; zonder = ongewijzigd). */
  ruim?: boolean;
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
export const vlak = (c: C, pad: Path2D, kleur: string, o: { lijn?: number; dx?: number; dy?: number } = {}) => {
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
export const lijn = (c: C, d: string, w = 8, kleur = INKT) => {
  c.strokeStyle = kleur;
  c.lineWidth = w;
  c.stroke(new Path2D(d));
};
export const ovaal = (x: number, y: number, rx: number, ry: number, r = 0) => {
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
    vlak(c, new Path2D('M-136 -484 C-156 -520 -140 -566 -104 -566 Q0 -596 104 -566 C140 -566 156 -520 136 -484 Q0 -534 -136 -484Z'), p.mutsRand ?? '#F4E8CF', { dx: -22 });
    if (!p.mutsRand) {
      lijn(c, 'M-112 -512 Q-40 -570 40 -576', 6, '#9A8877');
      lijn(c, 'M-20 -520 Q60 -560 122 -546', 6, '#9A8877');
    }
  } else if (p.hoed === 'kap') {
    vlak(c, new Path2D('M-112 -520 C-104 -690 -40 -748 40 -742 C136 -730 196 -620 178 -470 C160 -440 134 -450 130 -486 Q120 -520 110 -520Z'), '#FBF4E6', { dx: -30 });
    vlak(c, new Path2D('M-134 -484 Q0 -536 134 -484 L128 -532 Q0 -584 -128 -532Z'), '#E3A93B', { lijn: 9 });
  } else if (p.hoed === 'krans') {
    // Romein met lauwerkrans
    vlak(c, new Path2D('M-134 -470 C-142 -600 -70 -624 0 -622 C70 -624 142 -600 134 -470 C116 -508 96 -520 70 -512 Q52 -540 24 -514 Q0 -542 -24 -514 Q-52 -540 -72 -512 Q-112 -512 -134 -470Z'), '#8A6244');
    for (const k of [-1, 1]) for (let i = 0; i < 5; i++) vlak(c, ovaal(k * (134 - i * 25), -520 - i * 17, 13, 31, k * (0.35 + i * 0.16)), i % 2 ? '#7DB84A' : '#5C9A38', { lijn: 7, dx: -5 });
  } else if (p.hoed === 'steek') {
    // Napoleon: steek dwars
    vlak(c, new Path2D('M-134 -470 C-138 -560 -100 -580 0 -580 C100 -580 138 -560 134 -470 Q100 -520 30 -508 Q-20 -490 -50 -512 Q-110 -520 -134 -470Z'), '#4A2E22');
    vlak(c, new Path2D('M-236 -508 C-196 -560 -150 -690 0 -700 C150 -690 196 -560 236 -508 C150 -540 80 -552 0 -552 C-80 -552 -150 -540 -236 -508Z'), '#2F3550', { dx: -18 });
    lijn(c, 'M-206 -534 C-160 -600 -120 -672 0 -680 C120 -672 160 -600 206 -534', 8, '#E3A93B');
    vlak(c, ovaal(0, -628, 30, 30), '#D8342F', { lijn: 8, dx: 0, dy: 0 });
    c.fillStyle = '#FFFDF6';
    c.fill(ovaal(0, -628, 18, 18));
    c.fillStyle = '#2F6FB0';
    c.fill(ovaal(0, -628, 9, 9));
  } else if (p.hoed === 'doek') {
    // Egyptische hoofddoek (Phoxy in Piramide): wit linnen, gouden band, blauwe strepen; hoog op de schedel, ogen vrij
    vlak(c, new Path2D('M-132 -484 C-138 -590 -70 -626 0 -626 C70 -626 138 -590 132 -484 Q0 -526 -132 -484Z'), '#F4EDE0');
    lijn(c, 'M-90 -560 Q-40 -604 20 -610', 7, '#2F7FB0');
    lijn(c, 'M-110 -526 Q-50 -586 40 -604', 7, '#2F7FB0');
    vlak(c, new Path2D('M-140 -470 Q0 -524 140 -470 L138 -500 Q0 -552 -138 -500Z'), '#D9A93B', { lijn: 8, dx: -16 });
    vlak(c, ovaal(0, -520, 17, 15), '#2F7FB0', { lijn: 6, dx: -3 });
  } else if (p.hoed === 'snoopy') {
    // Apollo-astronaut: witte "Snoopy cap" (communicatiekap), hoog op de schedel, ogen vrij; bruine band, zwarte oorschelpen
    vlak(c, new Path2D('M-132 -484 C-138 -590 -70 -626 0 -626 C70 -626 138 -590 132 -484 Q0 -526 -132 -484Z'), '#F6F6F0');
    lijn(c, 'M0 -624 L0 -526', 6, '#BDBDB2');
    vlak(c, new Path2D('M-140 -470 Q0 -524 140 -470 L138 -500 Q0 -552 -138 -500Z'), a, { lijn: 8, dx: -16 });
    for (const k of [-1, 1]) vlak(c, ovaal(k * 132, -490, 18, 34), '#2B2B33', { lijn: 7, dx: -4 });
    vlak(c, ovaal(0, -632, 9, 7), '#BDBDB2', { lijn: 6, dx: 0 });
  } else if (p.hoed === 'pet') {
    // Britse soldaat 1915: zachte pet met klep, geen helm
    vlak(c, new Path2D('M-132 -484 C-138 -590 -70 -626 0 -626 C70 -626 138 -590 132 -484 Q0 -526 -132 -484Z'), '#8A8450');
    vlak(c, new Path2D('M-140 -470 Q0 -524 140 -470 L138 -500 Q0 -552 -138 -500Z'), a, { lijn: 8, dx: -16 });
    // klep weggelaten: hing over de ogen (eigenaar 9 dec)
    vlak(c, ovaal(0, -520, 17, 15), '#E3A93B', { lijn: 6, dx: -3 });
    vlak(c, ovaal(0, -632, 9, 7), '#6E6A3E', { lijn: 6, dx: 0 });
  } else if (p.hoed === 'kepi') {
    // Frans 1870: kepi hoog op het voorhoofd, korte klep, ogen en wenkbrauwen vrij
    vlak(c, new Path2D('M-126 -536 L-118 -606 Q0 -632 118 -600 L130 -536 Q0 -568 -126 -536Z'), '#C9352E');
    vlak(c, ovaal(2, -606, 112, 20, -0.06), '#D9564C', { lijn: 8, dx: -12, dy: -2 });
    vlak(c, new Path2D('M-130 -528 Q0 -560 132 -528 L128 -556 Q0 -588 -126 -556Z'), '#27407A', { lijn: 8, dx: -16 });
    // klep weggelaten: hing over de ogen (eigenaar 9 dec)
    vlak(c, ovaal(0, -552, 13, 10), '#E3A93B', { lijn: 5, dx: -2 });
  } else if (p.hoed === 'pickel') {
    // Pruisische pickelhaube: zwart leer, gouden plaat, band en punt
    vlak(c, new Path2D('M-132 -476 C-138 -600 -62 -656 0 -656 C62 -656 138 -600 132 -476 Q0 -526 -132 -476Z'), '#2A2D3A');
    vlak(c, new Path2D('M-140 -474 Q0 -522 140 -474 L146 -450 Q0 -500 -146 -450Z'), '#1E2029', { lijn: 8, dx: -10 });
    vlak(c, new Path2D('M-34 -560 Q0 -586 34 -560 Q42 -520 0 -508 Q-42 -520 -34 -560Z'), '#E3B13F', { lijn: 7, dx: -6 });
    vlak(c, new Path2D('M-12 -650 L0 -748 L12 -650Z'), '#E3B13F', { lijn: 7, dx: -3 });
    vlak(c, ovaal(0, -652, 20, 12), '#E3B13F', { lijn: 6, dx: -4 });
    c.restore();
  } else if (p.hoed === 'cilinder') {
    // pijp loopt door tot onder de rand (rand tekent erover), zodat de hoed op de schedel zit en niet zweeft (eigenaar 9 dec)
    vlak(c, new Path2D('M-88 -556 L-78 -774 Q0 -792 78 -774 L88 -556Z'), '#2A2A33');
    vlak(c, new Path2D('M-90 -606 L90 -606 L89 -566 L-89 -566Z'), a, { lijn: 7, dx: -10 });
    vlak(c, new Path2D('M-160 -552 Q0 -594 160 -552 Q80 -524 0 -524 Q-80 -524 -160 -552Z'), '#1F1F27', { lijn: 8, dx: -14 });
  } else if (p.hoed === 'platpet') {
    vlak(c, new Path2D('M-134 -520 Q-120 -592 -98 -598 L98 -598 Q120 -592 136 -522 Q0 -560 -134 -520Z'), a);
    vlak(c, ovaal(0, -598, 100, 18), a, { lijn: 8, dx: -10 });
    // klep weggelaten: hing over de ogen (eigenaar 9 dec)
  } else if (p.hoed === 'baret') {
    vlak(c, ovaal(-14, -566, 150, 52, -0.08), a, { lijn: 9, dx: -14 });
    vlak(c, ovaal(0, -616, 12, 14), a, { lijn: 6, dx: -2 });
  } else if (p.hoed === 'grijs') {
    vlak(c, ovaal(0, -648, 52, 44), '#D6D6DC');
    vlak(c, new Path2D('M-134 -470 C-140 -600 -70 -622 0 -620 C70 -622 140 -600 134 -470 C110 -520 60 -536 0 -532 C-60 -536 -110 -520 -134 -470Z'), '#D6D6DC');
  } else if (p.hoed === 'zuster') {
    vlak(c, new Path2D('M-132 -486 C-136 -600 -70 -628 0 -628 C70 -628 136 -600 132 -486 Q0 -530 -132 -486Z'), '#FDFDFD');
    c.fillStyle = '#D8342F';
    c.fillRect(-10, -604, 20, 56);
    c.fillRect(-28, -586, 56, 20);
  } else if (p.hoed === 'brodie') {
    // soldaat Eerste Wereldoorlog
    vlak(c, new Path2D('M-126 -520 C-120 -626 -62 -650 0 -650 C62 -650 120 -626 126 -520Z'), '#8A8A52');
    vlak(c, new Path2D('M-202 -488 Q-190 -534 -120 -546 Q0 -562 120 -546 Q190 -534 202 -488 Q0 -534 -202 -488Z'), '#7C7C48', { dy: -6 });
    lijn(c, 'M-78 -586 Q-56 -618 -18 -628', 10, '#B9B97E');
  } else if (p.hoed === 'stahl') {
    // Duitse stalen helm 1944: grijs, ronde koepel, uitlopende rand, geen embleem
    vlak(c, new Path2D('M-132 -500 C-130 -616 -62 -658 0 -658 C62 -658 130 -616 132 -500Z'), '#6C737C');
    vlak(c, new Path2D('M-176 -468 Q-170 -516 -128 -528 Q0 -556 128 -528 Q170 -516 176 -468 Q0 -520 -176 -468Z'), '#5E656E', { dy: -6 });
    lijn(c, 'M-84 -590 Q-60 -628 -20 -640', 10, '#9AA2AB');
  } else if (p.hoed === 'schirm') {
    // officierspet 1944: grijze pet met donkere band en zwarte klep, geen embleem
    vlak(c, new Path2D('M-136 -500 C-150 -590 -92 -622 0 -616 C92 -622 150 -590 136 -500 Q0 -544 -136 -500Z'), '#7A8070');
    vlak(c, new Path2D('M-138 -496 Q0 -546 138 -496 L136 -524 Q0 -572 -136 -524Z'), '#2E322E', { lijn: 8, dx: -14 });
    // klep weggelaten: hing over de ogen (eigenaar 9 dec)
    vlak(c, ovaal(0, -548, 11, 10), '#B9B9AE', { lijn: 5, dx: -2 });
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

const VACHT = '#E8743B', ROOM = '#FFF1DC', POOT = '#4A2C22', SJAAL = '#0EA5E9';
/** Vossenstaart met crème punt, achter het lijf. */
const vosStaart = (c: C) => {
  const staart = new Path2D('M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z');
  vlak(c, staart, VACHT);
  c.save();
  c.clip(staart);
  vlak(c, new Path2D('M140 -340 L280 -340 L280 -206 L250 -226 L226 -196 L200 -226 L172 -200 L140 -222Z'), ROOM, { lijn: 8, dx: -10 });
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 10;
  c.stroke(staart);
};
/** Blauwe sjaal om de nek, een flap hangt over het uniform (komt onder de kraag uit). */
const vosSjaal = (c: C) => {
  vlak(c, new Path2D('M30 -300 L90 -300 L96 -172 Q66 -162 36 -172Z'), SJAAL, { lijn: 9, dx: -12 });
  vlak(c, new Path2D('M-104 -326 Q0 -286 104 -326 Q126 -300 106 -272 Q0 -232 -106 -272 Q-126 -300 -104 -326Z'), SJAAL, { lijn: 9, dx: -18 });
  lijn(c, 'M-84 -296 Q-40 -276 10 -276', 6, '#0B6FA3');
};
/** Vossenkop in poppetje-formaat: oren, snuit, ronde bril, neus; de hoed zit hoog tussen de oren en nooit over bril of ogen. */
const vosKop = (c: C, p: Pose) => {
  const kop = new Path2D('M0 -606 C96 -606 150 -546 152 -460 L188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410 L-188 -424 L-152 -460 C-150 -546 -96 -606 0 -606Z');
  vlak(c, kop, VACHT, { dx: -20, dy: -12 });
  c.save();
  c.clip(kop);
  c.fillStyle = ROOM;
  c.fill(new Path2D('M-200 -424 C-130 -440 -70 -420 0 -440 C70 -420 130 -440 200 -424 L200 -290 L-200 -290Z'));
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 10;
  c.stroke(kop);
  // hoed: hoog op de schedel, daarna oren erdoorheen
  if (p.hoed !== 'bloot' && !p.hoedAf) {
    c.save();
    c.translate(0, -84);
    hoed(c, p);
    c.restore();
  } else vlak(c, new Path2D('M-30 -596 Q-22 -640 8 -646 Q4 -624 14 -616 Q30 -634 50 -628 Q38 -612 40 -594 Q4 -612 -30 -596Z'), VACHT, { lijn: 8, dx: -6 });
  for (const k of [-1, 1]) {
    const oor = new Path2D(`M${k * 92} -640 C${k * 120} -700 ${k * 150} -738 ${k * 186} -738 C${k * 214} -690 ${k * 206} -600 ${k * 170} -520Z`);
    vlak(c, oor, VACHT, { dx: -14 });
    c.save();
    c.clip(oor);
    c.fillStyle = POOT;
    c.fillRect(-260, -760, 520, 74);
    c.restore();
    c.strokeStyle = INKT;
    c.lineWidth = 10;
    c.stroke(oor);
    vlak(c, new Path2D(`M${k * 126} -640 C${k * 140} -666 ${k * 160} -690 ${k * 176} -696 C${k * 188} -660 ${k * 184} -620 ${k * 170} -576Z`), ROOM, { lijn: 7, dx: -6 });
  }
  // ogen, bril, wenkbrauwen
  const [kx, ky] = p.kijk ?? [0, 0], o = p.ogen ?? 1, b = p.brauw ?? 0, pr = p.pupil ?? 20;
  for (const k of [-1, 1]) {
    if (o < 0.12) lijn(c, `M${k * 62 - 30} -474 q30 22 60 0`, 11);
    else {
      const e = ovaal(k * 62, -472, 35 * Math.min(1.12, 0.9 + o * 0.12), 40 * o);
      c.fillStyle = '#FFFEFA';
      c.fill(e);
      c.save();
      c.clip(e);
      c.fillStyle = INKT;
      c.fill(ovaal(k * 62 + kx * 14, -470 + ky * 14, pr, pr * 1.15));
      c.fillStyle = '#fff';
      c.fill(ovaal(k * 62 + kx * 14 - 7, -479 + ky * 14, 7, 8));
      c.restore();
      c.strokeStyle = INKT;
      c.lineWidth = 7;
      c.stroke(e);
    }
    c.strokeStyle = POOT;
    c.lineWidth = 13;
    c.stroke(ovaal(k * 62, -470, 54, 54));
    lijn(c, `M${k * 116} -474 L${k * 150} -480`, 13, POOT);
    const by = -552 - Math.max(0, o - 1) * 20;
    lijn(c, `M${k * 30} ${by - b * 14} Q${k * 62} ${by - 14} ${k * 94} ${by + b * 14}`, 14, POOT);
  }
  lijn(c, 'M-10 -478 Q0 -486 10 -478', 13, POOT);
  mond(c, p.mond ?? 'recht');
  lijn(c, 'M0 -412 L0 -386', 8);
  vlak(c, ovaal(0, -420, 24, 18), '#3A2320', { lijn: 8, dx: 0, dy: 0 });
  c.fillStyle = '#B89A92';
  c.fill(ovaal(-6, -427, 7, 4));
  if (p.zweet) for (const [x, y] of [[-190, -520], [200, -500], [-206, -452]]) vlak(c, new Path2D(`M${x} ${y} q-18 28 0 36 q18 -8 0 -36Z`), '#8FD8F5', { lijn: 6, dx: -3 });
};

/** Tekent één pose; `fijn` = resolutieschaal van het doek. */
export const teken = (c: C, p: Pose, fijn = 1) => {
  const huid = p.vos ? '#E8743B' : (p.huid ?? '#F6C79B');
  const hand = p.vos ? '#4A2C22' : huid;
  c.setTransform(fijn, 0, 0, fijn, 0, 0);
  c.clearRect(0, 0, DOEK_W, DOEK_H);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.translate(DOEK_W / 2, DOEK_H - 22);
  if (p.ruim) c.translate(-(p.kantel ?? 0) * 200, 0);
  c.rotate(p.kantel ?? 0);
  const s = p.stap === undefined ? 0 : Math.sin(p.stap);
  if (p.mantel) vlak(c, new Path2D('M-74 -332 Q-176 -180 -160 -44 Q0 -8 160 -44 Q176 -180 74 -332Z'), p.mantel);
  for (const k of [-1, 1]) {
    const x = k * 42 + s * k * 34, y = -14 - Math.max(0, s * k) * 40;
    lijn(c, `M${k * 40} -110 L${x} ${y - 12}`, 46);
    lijn(c, `M${k * 40} -110 L${x} ${y - 12}`, 27, p.hoed === 'helm' ? '#8C5A3C' : p.hoed === 'pet' ? '#6F6A44' : '#E9D7B4');
    vlak(c, ovaal(x + k * 8, y - 4, 37, 20), p.voet === 'sok' ? '#E8E0C4' : p.voet === 'bleek' ? '#A9C2E4' : p.voet === 'bloot' ? huid : '#6B3F2B', { lijn: 9, dx: -8 });
  }
  if (p.vos) vosStaart(c);
  const aL = p.armL ?? [-112, -158], aR = p.armR ?? [112, -158];
  const hoogL = aL[1] < -330, hoogR = aR[1] < -330;
  if (!hoogL) arm(c, -1, aL, p.tuniek, hand);
  if (!hoogR) arm(c, 1, aR, p.tuniek, hand, p.wijs);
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
  if (p.vos) vosKop(c, p);
  else {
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
  }
  if (p.zweet && !p.vos) for (const [x, y] of [[-168, -520], [176, -500], [-186, -452]]) vlak(c, new Path2D(`M${x} ${y} q-18 28 0 36 q18 -8 0 -36Z`), '#8FD8F5', { lijn: 6, dx: -3 });
  c.restore();
  if (p.vos) vosSjaal(c);
  if (p.trom) {
    vlak(c, new Path2D('M-128 -236 L-112 -70 Q0 -30 112 -70 L128 -236Z'), '#C5352E');
    for (let i = -2; i < 3; i++) lijn(c, `M${i * 50} -214 L${i * 44 + 20} -56`, 6, '#F0BE50');
    vlak(c, ovaal(0, -236, 128, 34), '#FFF3DA', { lijn: 9 });
  }
  if (hoogL || p.trom) arm(c, -1, aL, p.tuniek, hand);
  if (p.zwaard) {
    c.save();
    c.translate(aR[0], aR[1]);
    c.rotate(0.35);
    vlak(c, new Path2D('M-13 -30 L-13 -250 L0 -284 L13 -250 L13 -30Z'), '#DCE6EE', { lijn: 8, dx: -10 });
    vlak(c, new Path2D('M-44 -40 L44 -40 L44 -20 L-44 -20Z'), '#F0BE50', { lijn: 8 });
    c.restore();
  }
  if (hoogR || p.trom || p.zwaard) arm(c, 1, aR, p.tuniek, hand, p.wijs);
  if (p.trom) for (const [x, y, k] of [[...aL, 1], [...aR, -1]]) lijn(c, `M${x} ${y} l${k * 60} 46`, 13, '#7C4A2A');
  if (p.prop) voorwerp(c, p, aR[0], aR[1] + 22);
  if (p.emmer) {
    const [x, y] = aR;
    lijn(c, `M${x - 44} ${y + 46} Q${x} ${y - 24} ${x + 44} ${y + 46}`, 8);
    vlak(c, new Path2D(`M${x - 52} ${y + 44} L${x - 38} ${y + 124} L${x + 38} ${y + 124} L${x + 52} ${y + 44}Z`), '#A8622F', { lijn: 8 });
    vlak(c, ovaal(x, y + 44, 52, 15), '#FFE08A', { lijn: 7 });
  }
};

/** Voorwerpen die IN de hand zitten (oorsprong = midden van de hand). Geeft true als p.prop er één is. */
const handVoorwerp = (c: C, p: Pose, kl: string): boolean => {
  c.translate(0, -22);
  const w = p.prop;
  if (w === 'stro') {
    for (let i = -5; i <= 5; i++) lijn(c, `M0 -6 L${i * 15} ${-86 - (5 - Math.abs(i)) * 7}`, 9, '#B89430');
    for (let i = -5; i <= 5; i++) lijn(c, `M0 -6 L${i * 15} ${-86 - (5 - Math.abs(i)) * 7}`, 5, '#EBCB5E');
    lijn(c, 'M-26 -16 L26 -16', 16, '#8A5A33');
  } else if (w === 'meetlint') {
    lijn(c, 'M-20 8 L-150 22', 22, INKT);
    lijn(c, 'M-20 8 L-150 22', 12, '#FFD044');
    for (let i = 1; i < 5; i++) lijn(c, `M${-20 - i * 26} ${8 + i * 2.8} l-2 -9`, 4);
    vlak(c, ovaal(0, 0, 40, 38), '#FFD044', { lijn: 9, dx: -8 });
    vlak(c, ovaal(0, 0, 14, 13), '#8A5A33', { lijn: 6, dx: -2 });
  } else if (w === 'kaart') {
    c.save();
    c.rotate(-0.07);
    vlak(c, new Path2D('M-130 -200 L130 -200 L130 -6 L-130 -6Z'), '#F1E2B8', { lijn: 9 });
    c.fillStyle = '#7DB3DE';
    c.fillRect(-124, -194, 248, 74);
    c.fillStyle = '#8FB36A';
    c.fillRect(-124, -92, 248, 80);
    lijn(c, 'M-124 -120 Q-80 -106 -40 -118 Q10 -132 60 -112 Q100 -102 124 -120', 9, '#C9A25A');
    for (const x of [-70, 0, 70]) {
      lijn(c, `M${x} -180 L${x} -112`, 11, '#D8342F');
      vlak(c, new Path2D(`M${x - 20} -118 L${x} -92 L${x + 20} -118Z`), '#D8342F', { lijn: 6, dx: -2 });
    }
    c.restore();
  } else if (w === 'verrekijker') {
    for (const k of [-1, 1]) {
      vlak(c, new Path2D(`M${k * 62 - 30} -52 L${k * 62 + 30} -52 L${k * 62 + 36} 50 L${k * 62 - 36} 50Z`), '#3C4338', { lijn: 9, dx: -8 });
      vlak(c, ovaal(k * 62, 50, 38, 14), '#9DB9D4', { lijn: 7, dx: -4 });
    }
    vlak(c, new Path2D('M-36 -12 L36 -12 L36 14 L-36 14Z'), '#2B3027', { lijn: 8 });
  } else if (w === 'stokjes') {
    c.scale(1.3, 1.3);
    for (const [dx, r] of [[-34, -0.3], [0, 0], [34, 0.3]] as [number, number][]) {
      c.save();
      c.translate(dx, -8);
      c.rotate(r);
      vlak(c, new Path2D('M-16 0 L16 0 L16 -112 L-16 -112Z'), '#D8342F', { lijn: 8, dx: -8 });
      vlak(c, new Path2D('M-16 -40 L16 -40 L16 -62 L-16 -62Z'), '#F2D26B', { lijn: 6 });
      lijn(c, 'M0 -112 Q14 -134 4 -150', 6);
      c.restore();
    }
    lijn(c, 'M-44 -34 L44 -34', 10, '#8A5A33');
  } else if (w === 'aansteker') {
    vlak(c, new Path2D('M-24 -4 L24 -4 L24 -64 L-24 -64Z'), '#C9CED4', { lijn: 9, dx: -8 });
    vlak(c, new Path2D('M-24 -64 L24 -64 L24 -80 L-24 -80Z'), '#8F959C', { lijn: 8 });
    vlak(c, new Path2D('M0 -176 C34 -132 52 -112 44 -96 C38 -78 10 -78 0 -80 C-12 -78 -38 -78 -44 -96 C-52 -112 -26 -132 0 -176Z'), '#FF8A2B', { lijn: 8 });
    vlak(c, new Path2D('M0 -130 C16 -108 22 -98 14 -88 C8 -82 -8 -82 -14 -88 C-22 -98 -16 -108 0 -130Z'), '#FFD044', { lijn: 5 });
  } else if (w === 'horloge') {
    lijn(c, 'M0 -34 Q-40 40 -30 120', 8, '#B8922F');
    vlak(c, ovaal(0, -62, 56, 56), '#E8C458', { lijn: 10, dx: -10 });
    vlak(c, ovaal(0, -62, 40, 40), '#FFF6DE', { lijn: 6, dx: -4 });
    lijn(c, 'M0 -62 L0 -90', 7);
    lijn(c, 'M0 -62 L22 -52', 7);
    vlak(c, ovaal(0, -124, 12, 10), '#B8922F', { lijn: 6, dx: -2 });
  } else if (w === 'thee') {
    vlak(c, ovaal(0, -2, 78, 18), '#F4F0E6', { lijn: 8, dx: -8 });
    lijn(c, 'M46 -64 Q92 -64 74 -28 Q64 -14 44 -22', 14);
    lijn(c, 'M46 -64 Q92 -64 74 -28 Q64 -14 44 -22', 6, '#F4F0E6');
    vlak(c, new Path2D('M-56 -86 L56 -86 L46 -20 Q0 -4 -46 -20Z'), '#F4F0E6', { lijn: 9, dx: -10 });
    vlak(c, ovaal(0, -86, 56, 12), '#B86A33', { lijn: 6, dx: -4 });
    if (p.propN !== 0) for (const [x, ph] of [[-16, 1], [14, -1]] as [number, number][]) lijn(c, `M${x} -108 Q${x + 18 * ph} -132 ${x} -154 Q${x - 16 * ph} -176 ${x + 6} -196`, 7, '#FFFFFF');
  } else if (w === 'plaat') {
    vlak(c, ovaal(0, -84, 84, 84), '#2E2A2C', { lijn: 9, dx: -10 });
    for (const r of [70, 58, 46]) { c.strokeStyle = '#5A5458'; c.lineWidth = 3; c.stroke(ovaal(0, -84, r, r)); }
    vlak(c, ovaal(0, -84, 30, 30), '#EE7A3E', { lijn: 7, dx: -4 });
    c.fillStyle = INKT;
    c.fill(ovaal(0, -84, 6, 6));
  } else if (w === 'baret') {
    vlak(c, new Path2D('M-62 -6 Q-70 -46 -26 -56 Q0 -66 30 -54 Q72 -44 66 -6 Q0 12 -62 -6Z'), '#C8B07C', { lijn: 9, dx: -10 });
    vlak(c, ovaal(2, -60, 9, 7), '#C8B07C', { lijn: 6, dx: -2 });
  } else if (w === 'pen') {
    // vulpen, schuin; punt linksonder
    lijn(c, 'M30 -160 L-12 10', 24, INKT);
    lijn(c, 'M30 -160 L-12 10', 12, '#2F6FB0');
    lijn(c, 'M-6 -16 L-12 10', 12, '#E3B13F');
    lijn(c, 'M26 -150 L22 -120', 8, '#F4EEDA');
  } else if (w === 'envelop') {
    c.save();
    c.rotate(-0.1);
    vlak(c, new Path2D('M-120 -190 L120 -190 L120 -20 L-120 -20Z'), '#F6EBCB', { lijn: 9 });
    lijn(c, 'M-120 -190 L0 -100 L120 -190', 7, '#8E7F78');
    vlak(c, new Path2D('M64 -176 L108 -176 L108 -136 L64 -136Z'), '#EE7A3E', { lijn: 5, dx: -3 });
    lijn(c, 'M-86 -64 q22 -34 40 -4 q16 22 36 -14 q18 -26 36 6', 7, '#2F6FB0');
    c.restore();
  } else if (w === 'stempel') {
    vlak(c, new Path2D('M-16 -168 L16 -168 L16 -84 L-16 -84Z'), '#8A5A33', { lijn: 8, dx: -6 });
    vlak(c, ovaal(0, -176, 24, 20), '#8A5A33', { lijn: 8, dx: -4 });
    vlak(c, new Path2D('M-54 -84 L54 -84 L54 -28 L-54 -28Z'), '#2F3E8F', { lijn: 9, dx: -10 });
    lijn(c, 'M-54 -28 L54 -28', 10, '#1B2560');
  } else if (w === 'hamer') {
    lijn(c, 'M0 8 L-6 -120', 18, INKT);
    lijn(c, 'M0 8 L-6 -120', 9, '#A87040');
    c.save();
    c.translate(-8, -128);
    vlak(c, new Path2D('M-62 -34 L62 -34 L62 34 L-62 34Z'), '#7A4F2E', { lijn: 9, dx: -10 });
    lijn(c, 'M-30 -34 L-30 34 M30 -34 L30 34', 8, '#4A2E1A');
    c.restore();
  } else return false;
  return true;
};

/** Voorwerp dat aan de hand hangt (x, y = onderrand van de hand). */
const voorwerp = (c: C, p: Pose, x: number, y: number) => {
  c.save();
  c.translate(x, y);
  const kl = p.propKleur ?? '#E8E0C4';
  if (handVoorwerp(c, p, kl)) { c.restore(); return; }
  const sok = (dx: number, k: string, hoek: number) => {
    c.save();
    c.translate(dx, 0);
    c.rotate(hoek);
    vlak(c, new Path2D('M-26 0 L26 0 L28 96 Q76 100 80 142 Q76 182 22 182 Q-34 182 -30 126Z'), k, { lijn: 8, dx: -10 });
    vlak(c, new Path2D('M-27 0 L27 0 L27 22 L-27 22Z'), '#B8352F', { lijn: 6 });
    c.restore();
  };
  if (p.prop === 'laars') {
    vlak(c, new Path2D('M-34 0 L34 0 L40 124 Q100 128 104 170 L104 196 L-38 196 Z'), '#6B3F2B', { lijn: 9 });
    vlak(c, new Path2D('M-38 176 L104 176 L104 198 L-38 198Z'), '#2E2018', { lijn: 7 });
    lijn(c, 'M-30 40 L32 40', 6, '#B08A60');
  } else if (p.prop === 'sok') sok(0, kl, 0);
  else if (p.prop === 'sokken') {
    const n = p.propN ?? 3;
    if (n > 0) sok(-70, '#9A9A8C', -0.35);
    if (n > 1) sok(70, '#8E9A5A', 0.35);
    if (n > 2) sok(0, '#E8E0C4', 0);
  } else if (p.prop === 'blik') {
    vlak(c, new Path2D('M-62 0 L62 0 L62 112 L-62 112Z'), '#C9CED4', { lijn: 9 });
    vlak(c, new Path2D('M-62 26 L62 26 L62 88 L-62 88Z'), '#2F6FB0', { lijn: 7 });
    vlak(c, ovaal(0, 56, 36, 18), '#F4FBFF', { lijn: 6 });
  } else if (p.prop === 'brief') {
    c.rotate(-0.1);
    vlak(c, new Path2D('M-80 0 L80 0 L80 190 L-80 190Z'), '#FFF6DE', { lijn: 8 });
    for (let i = 0; i < 4; i++) lijn(c, `M-56 ${50 + i * 28} L${i === 3 ? 10 : 56} ${50 + i * 28}`, 6, '#8E7F78');
    vlak(c, new Path2D('M0 150 C-30 124 -20 104 0 120 C20 104 30 124 0 150Z'), '#D8342F', { lijn: 5 });
  } else if (p.prop === 'pakket') {
    vlak(c, new Path2D('M-100 0 L100 0 L100 150 L-100 150Z'), '#B88B5A', { lijn: 9 });
    lijn(c, 'M0 0 L0 150', 9, '#F2E6C8');
    lijn(c, 'M-100 70 L100 70', 9, '#F2E6C8');
    vlak(c, ovaal(0, 70, 22, 16), '#F2E6C8', { lijn: 7 });
  } else if (p.prop === 'kooi') {
    vlak(c, new Path2D('M-100 20 L100 20 L100 170 L-100 170Z'), '#D9C9A0', { lijn: 9 });
    for (const [dx, k] of [[-52, '#8FA3B8'], [4, '#A9B7C6'], [58, '#7D90A6']] as [number, string][]) {
      vlak(c, ovaal(dx, 128, 30, 26), k, { lijn: 6, dx: -4 });
      c.fillStyle = '#F28A1E'; c.beginPath(); c.arc(dx + 10, 118, 8, 0, 7); c.fill();
      c.fillStyle = INKT; c.beginPath(); c.arc(dx + 11, 118, 4, 0, 7); c.fill();
    }
    for (let i = -4; i <= 4; i++) lijn(c, `M${i * 22} 20 L${i * 22} 170`, 5, '#6B4A2B');
    lijn(c, 'M-100 90 L100 90', 5, '#6B4A2B');
    lijn(c, 'M-100 20 Q0 -50 100 20', 11);
  } else if (p.prop === 'breien') {
    lijn(c, 'M-70 150 L40 -10', 14);
    lijn(c, 'M-70 150 L40 -10', 7, '#C9A06A');
    lijn(c, 'M70 150 L-40 -10', 14);
    lijn(c, 'M70 150 L-40 -10', 7, '#C9A06A');
    vlak(c, new Path2D('M-60 120 L60 120 L60 190 L-60 190Z'), '#D8584A', { lijn: 8 });
    for (let i = 0; i < 4; i++) lijn(c, `M${-44 + i * 28} 126 L${-44 + i * 28} 184`, 5, '#A63A30');
  }
  c.restore();
};

/** De vos in toon-stijl: zelfde inktlijn, schaduwkant en ogen als de poppetjes. Doek DOEK_W x DOEK_H, zwaait met links. */
export const tekenVos = (c: C, fijn = 1, o: { zwaai?: number; ogen?: number; kijk?: [number, number] } = {}) => {
  const vacht = '#E4682B', room = '#FFF1DC', poot = '#4A2C22', [kx, ky] = o.kijk ?? [0, 0], z = o.zwaai ?? 0, open = o.ogen ?? 1;
  c.setTransform(fijn, 0, 0, fijn, 0, 0);
  c.clearRect(0, 0, DOEK_W, DOEK_H);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.translate(DOEK_W / 2, DOEK_H - 22);
  const ledemaat = (d: string, w = 35) => { lijn(c, d, w + 19); lijn(c, d, w, vacht); };
  // staart met witte punt
  const staart = new Path2D('M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z');
  vlak(c, staart, vacht);
  c.save();
  c.clip(staart);
  vlak(c, new Path2D('M140 -340 L280 -340 L280 -206 L250 -226 L226 -196 L200 -226 L172 -200 L140 -222Z'), room, { lijn: 8, dx: -10 });
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 10;
  c.stroke(staart);
  for (const k of [-1, 1]) {
    ledemaat(`M${k * 44} -110 L${k * 46} -34`, 40);
    vlak(c, ovaal(k * 52, -18, 42, 23), poot, { lijn: 9, dx: -8 });
  }
  // rechterarm hangt, linkerarm zwaait
  ledemaat('M70 -280 Q128 -230 116 -172');
  vlak(c, ovaal(115, -160, 31, 29), poot, { lijn: 9, dx: -8, dy: -4 });
  const romp = new Path2D('M-64 -342 Q-118 -200 -106 -84 Q0 -54 106 -84 Q118 -200 64 -342Z');
  vlak(c, romp, vacht);
  c.save();
  c.clip(romp);
  c.fillStyle = room;
  c.fill(ovaal(-4, -186, 66, 98));
  c.restore();
  const hx = -206 + z * 14, hy = -372 - Math.abs(z) * 6;
  ledemaat(`M-72 -280 Q-168 -258 ${hx} ${hy + 20}`);
  vlak(c, ovaal(hx, hy, 36, 35), poot, { lijn: 9, dx: -8, dy: -4 });
  for (const [x, y] of [[-24, -32], [0, -42], [24, -32]]) vlak(c, ovaal(hx + x, hy + y, 14, 16), poot, { lijn: 8, dx: -3, dy: -2 });
  c.fillStyle = '#8A5A48';
  c.fill(ovaal(hx, hy + 4, 15, 13));
  // oren
  for (const k of [-1, 1]) {
    const oor = new Path2D(`M${k * 34} -580 C${k * 60} -660 ${k * 100} -712 ${k * 138} -712 C${k * 166} -670 ${k * 166} -590 ${k * 142} -500Z`);
    vlak(c, oor, vacht, { dx: -14 });
    c.save();
    c.clip(oor);
    c.fillStyle = poot;
    c.fillRect(-190, -730, 380, 70);
    c.restore();
    c.strokeStyle = INKT;
    c.lineWidth = 10;
    c.stroke(oor);
    vlak(c, new Path2D(`M${k * 78} -580 C${k * 92} -624 ${k * 112} -650 ${k * 128} -656 C${k * 140} -620 ${k * 138} -580 ${k * 126} -536Z`), room, { lijn: 7, dx: -6 });
  }
  // hoofd met wangen
  const kop = new Path2D('M0 -606 C96 -606 150 -546 152 -460 L188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410 L-188 -424 L-152 -460 C-150 -546 -96 -606 0 -606Z');
  vlak(c, kop, vacht, { dx: -20, dy: -12 });
  c.save();
  c.clip(kop);
  c.fillStyle = room;
  c.fill(new Path2D('M-200 -424 C-130 -440 -70 -420 0 -440 C70 -420 130 -440 200 -424 L200 -290 L-200 -290Z'));
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 10;
  c.stroke(kop);
  vlak(c, new Path2D('M-30 -596 Q-22 -640 8 -646 Q4 -624 14 -616 Q30 -634 50 -628 Q38 -612 40 -594 Q4 -612 -30 -596Z'), vacht, { lijn: 8, dx: -6 });
  // ogen, bril
  for (const k of [-1, 1]) {
    const e = ovaal(k * 62, -472, 35, 40 * open);
    c.fillStyle = '#FFFEFA';
    c.fill(e);
    c.save();
    c.clip(e);
    c.fillStyle = INKT;
    c.fill(ovaal(k * 62 + kx * 14, -470 + ky * 14, 20, 23));
    c.fillStyle = '#fff';
    c.fill(ovaal(k * 62 + kx * 14 - 7, -479 + ky * 14, 7, 8));
    c.restore();
    c.strokeStyle = INKT;
    c.lineWidth = 7;
    c.stroke(e);
    c.strokeStyle = poot;
    c.lineWidth = 13;
    c.stroke(ovaal(k * 62, -470, 54, 54));
    lijn(c, `M${k * 116} -474 L${k * 150} -480`, 13, poot);
    lijn(c, `M${k * 36} -548 Q${k * 62} -562 ${k * 88} -546`, 13, poot);
  }
  lijn(c, 'M-10 -478 Q0 -486 10 -478', 13, poot);
  // snuit
  const bek = new Path2D('M-46 -390 Q0 -376 46 -390 Q40 -334 0 -332 Q-40 -334 -46 -390Z');
  c.fillStyle = '#6B1B26';
  c.fill(bek);
  c.save();
  c.clip(bek);
  c.fillStyle = '#EE7F7B';
  c.fill(ovaal(0, -332, 30, 22));
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 9;
  c.stroke(bek);
  lijn(c, 'M0 -410 L0 -386', 8);
  vlak(c, ovaal(0, -420, 24, 18), '#3A2320', { lijn: 8, dx: 0, dy: 0 });
  c.fillStyle = '#B89A92';
  c.fill(ovaal(-6, -427, 7, 4));
  // sjaal
  vlak(c, new Path2D('M30 -300 L90 -300 L96 -172 Q66 -162 36 -172Z'), '#0EA5E9', { lijn: 9, dx: -12 });
  vlak(c, new Path2D('M-104 -326 Q0 -286 104 -326 Q126 -300 106 -272 Q0 -232 -106 -272 Q-126 -300 -104 -326Z'), '#0EA5E9', { lijn: 9, dx: -18 });
  lijn(c, 'M-84 -296 Q-40 -276 10 -276', 6, '#0B6FA3');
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
