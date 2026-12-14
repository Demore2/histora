import { DIK } from '../SchepenProef';
import { Bord, DOOS, PAAL, Vorm, type V3 } from '../wereld';
import { PROPS } from './catalogus';
import { val } from './hulp';

const NIEUW = { slede: 1, beeld: 1, golf: 1, plons: 1, pyramide: 1, schildering: 1, bak: 1, strozak: 1, vliegtuig: 1, maan: 1, flits: 1, luidspreker: 1, telefoon: 1, tank: 1, schip: 1, gordijn: 1, parlement: 1, pomp: 1, riool: 1, stank: 1, roeiboot: 1, raamwand: 1, maatlat: 1, stankwolk: 1, brug: 1, lantaarn: 1, kade: 1, raket: 1, lanceerplatform: 1, uitlaat: 1, envelop: 1, stapel: 1, poststempel: 1, afstempel: 1, kalender: 1, capsule: 1, vliegdekschip: 1, vitrine: 1, rekening: 1, torpedo: 1, torpedobuis: 1, buizen: 1, meter: 1, noodlamp: 1, duikboot: 1, dieptebom: 1, bel: 1, kastje: 1, sleutel: 1, titanic: 1, telegram: 1, schuim: 1 };
/** Voorwerpen als getekend bord in de 3D-wereld (uit Loopgraaf). Eén tekening per type + kleurvariant, gedeeld over alle frames. */
const INKT = '#2B1A1C';
const ink = (c: CanvasRenderingContext2D, p: Path2D, kl: string, w = 9) => { c.fillStyle = kl; c.fill(p); c.strokeStyle = INKT; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p); };
type Opt = { kleur?: string; kleur2?: string; lijnen?: string[]; titel?: string; n?: number };
type Teken = { w: number; hp: number; f: (c: CanvasRenderingContext2D, o: Opt) => void };
const wolk = (kl: string, kl2: string) => (c: CanvasRenderingContext2D) => { for (const [x, y, r, k] of [[70, 150, 52, kl2], [190, 150, 52, kl2], [100, 100, 60, kl2], [160, 96, 62, kl2], [130, 150, 66, kl2], [66, 146, 46, kl], [186, 146, 46, kl], [96, 98, 54, kl], [156, 94, 56, kl], [126, 146, 60, kl]] as [number, number, number, string][]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = k; c.fill(); } };

const TEKEN: Record<Exclude<(typeof PROPS)[number], 'doos' | 'paal' | keyof typeof NIEUW>, Teken> & Record<string, Teken> = {
  laars: { w: 300, hp: 260, f: (c) => { c.translate(60, 20); ink(c, new Path2D('M0 0 L70 0 L76 120 Q140 124 144 168 L144 196 L-4 196 L4 0Z'), '#6B3F2B'); ink(c, new Path2D('M-4 176 L144 176 L144 198 L-4 198Z'), '#2E2018', 7); } },
  sok: { w: 200, hp: 240, f: (c, o) => { c.translate(40, 20); ink(c, new Path2D('M0 0 L60 0 L62 110 Q130 114 134 162 Q130 200 56 200 Q-10 200 -6 140Z'), o.kleur ?? '#F4EEDA'); ink(c, new Path2D('M0 0 L60 0 L60 28 L0 28Z'), '#B8352F', 7); } },
  blik: { w: 280, hp: 260, f: (c) => { ink(c, new Path2D('M20 40 L260 40 L260 250 L20 250Z'), '#C9CED4', 10); ink(c, new Path2D('M20 90 L260 90 L260 210 L20 210Z'), '#2F6FB0', 8); ink(c, new Path2D('M60 160 C80 110 140 110 190 140 L230 120 L226 165 C200 190 120 200 60 160Z'), '#F4FBFF', 6); c.fillStyle = INKT; c.beginPath(); c.arc(92, 148, 6, 0, 7); c.fill(); } },
  deksel: { w: 260, hp: 70, f: (c) => ink(c, new Path2D('M10 30 Q130 -4 250 30 L250 56 Q130 24 10 56Z'), '#DDE2E8', 9) },
  damp: { w: 240, hp: 220, f: (c, o) => { for (const [x, y, r] of [[70, 150, 46], [140, 150, 42], [105, 100, 52], [100, 170, 44]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = o.kleur ?? '#F4F7FA'; c.fill(); } } },
  druppel: { w: 64, hp: 112, f: (c, o) => ink(c, new Path2D('M32 4 C50 40 60 54 60 76 C60 96 48 108 32 108 C16 108 4 96 4 76 C4 54 14 40 32 4Z'), o.kleur ?? '#8FD8F5', 6) },
  ster: { w: 128, hp: 128, f: (c) => ink(c, new Path2D('M64 4 L80 46 L124 50 L90 78 L102 122 L64 98 L26 122 L38 78 L4 50 L48 46Z'), '#FFD044', 6) },
  zon: { w: 512, hp: 512, f: (c) => { for (let i = 0; i < 12; i++) { c.save(); c.translate(256, 256); c.rotate((i * Math.PI) / 6); ink(c, new Path2D('M-22 -150 L0 -240 L22 -150Z'), '#FFC93C', 8); c.restore(); } c.beginPath(); c.arc(256, 256, 130, 0, 7); c.fillStyle = '#FFE066'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 10; c.stroke(); } },
  wolk: { w: 256, hp: 256, f: (c, o) => wolk(o.kleur ?? '#8C8794', o.kleur2 ?? '#B0ACB8')(c) },
  kruis: { w: 220, hp: 220, f: (c) => { ink(c, new Path2D('M0 0 L220 0 L220 220 L0 220Z'), '#FFFFFF', 10); c.fillStyle = '#D8342F'; c.fillRect(80, 30, 60, 160); c.fillRect(30, 80, 160, 60); } },
  vlam: { w: 200, hp: 260, f: (c) => { ink(c, new Path2D('M100 10 C150 80 190 120 180 180 C170 240 30 240 22 180 C16 130 60 100 100 10Z'), '#FF8A2B', 10); ink(c, new Path2D('M100 110 C124 150 140 170 130 200 C120 230 80 230 72 200 C66 170 90 150 100 110Z'), '#FFD044', 7); } },
  glas: { w: 300, hp: 300, f: (c) => { ink(c, new Path2D('M150 150 L270 290 L250 300 L130 170Z'), '#6B3F2B', 10); c.beginPath(); c.arc(130, 120, 90, 0, 7); c.fillStyle = '#BEE6FF'; c.fill(); ink(c, new Path2D('M95 70 L140 70 L145 115 Q200 120 190 150 Q180 165 100 160 Q85 120 95 70Z'), '#F3EEE0', 8); c.beginPath(); c.arc(130, 120, 90, 0, 7); c.strokeStyle = INKT; c.lineWidth = 16; c.stroke(); } },
  raam: { w: 320, hp: 320, f: (c) => { ink(c, new Path2D('M20 20 L300 20 L300 300 L20 300Z'), '#BFD8EE', 14); c.strokeStyle = INKT; c.lineWidth = 12; c.beginPath(); c.moveTo(160, 20); c.lineTo(160, 300); c.moveTo(20, 160); c.lineTo(300, 160); c.stroke(); } },
  /** krijtbord: titel + regels, `n` = hoeveel regels al zichtbaar zijn */
  bord: { w: 640, hp: 410, f: (c, o) => { ink(c, new Path2D('M10 10 L630 10 L630 400 L10 400Z'), o.kleur ?? '#2F4A3C', 16); c.strokeStyle = '#5B3A22'; c.lineWidth = 18; c.strokeRect(10, 10, 620, 390); c.fillStyle = '#F6F1DE'; c.textAlign = 'center'; c.font = `86px ${DIK}`; c.fillText(o.titel ?? '', 320, 110); c.textAlign = 'left'; c.font = `54px ${DIK}`; (o.lijnen ?? []).forEach((t, i) => { if ((o.n ?? 99) > i) c.fillText(t, 70, 190 + i * 68); }); } },
};

// ---------- Egypte / lab (Piramide-zand) ----------
const HOUT = '#8A5A33', HOUT2 = '#A87040', ZAND = '#E8C47E';
/** Een man in Egyptische schilderstijl (profiel, kilt) voor de wandschildering. (x, y) = voeten. */
const schilderMan = (c: CanvasRenderingContext2D, x: number, y: number, s: number, o: { arm?: 'trek' | 'giet'; kl?: string } = {}) => {
  c.save(); c.translate(x, y); c.scale(s, s);
  ink(c, new Path2D('M-14 0 L-10 -70 L8 -70 L12 0Z'), '#A8552E', 5);
  ink(c, new Path2D('M-20 -66 L22 -66 L28 -104 L-14 -104Z'), o.kl ?? '#F2EAD8', 5);
  ink(c, new Path2D('M-14 -104 L20 -104 L24 -150 L-8 -150Z'), '#A8552E', 5);
  c.beginPath(); c.arc(8, -166, 17, 0, 7); c.fillStyle = '#A8552E'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 5; c.stroke();
  ink(c, new Path2D('M-10 -170 Q8 -196 28 -170 L26 -158 L-6 -158Z'), '#1F1A1A', 4);
  c.strokeStyle = '#A8552E'; c.lineWidth = 11; c.lineCap = 'round';
  c.beginPath();
  if (o.arm === 'giet') { c.moveTo(14, -138); c.lineTo(46, -128); } else { c.moveTo(14, -138); c.lineTo(-30, -122); }
  c.stroke();
  c.restore();
};
const SCHILDERING = (c: CanvasRenderingContext2D) => {
  ink(c, new Path2D('M10 10 L890 10 L890 550 L10 550Z'), '#D9B27A', 16);
  c.fillStyle = '#B8352F'; c.fillRect(30, 30, 840, 26); c.fillStyle = '#2F6FB0'; c.fillRect(30, 56, 840, 14);
  c.strokeStyle = INKT; c.lineWidth = 6; c.strokeRect(30, 30, 840, 40);
  c.fillStyle = INKT;
  for (let i = 0; i < 17; i++) { c.fillRect(50 + i * 50, 92, 10, 24); c.beginPath(); c.arc(80 + i * 50, 104, 9, 0, 7); c.fill(); }
  c.fillStyle = '#C9A06A'; c.fillRect(30, 480, 840, 50);
  // sledge + statue (right)
  ink(c, new Path2D('M560 470 Q600 505 640 505 L850 505 L850 470Z'), HOUT, 7);
  ink(c, new Path2D('M580 440 L850 440 L850 472 L580 472Z'), HOUT2, 7);
  ink(c, new Path2D('M630 440 L640 330 L800 330 L810 440Z'), '#9C9484', 7);
  ink(c, new Path2D('M650 330 L660 210 L780 210 L790 330Z'), '#9C9484', 7);
  c.beginPath(); c.arc(720, 176, 34, 0, 7); c.fillStyle = '#9C9484'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 7; c.stroke();
  ink(c, new Path2D('M684 168 Q720 120 756 168 L760 200 L680 200Z'), '#3A6FA0', 6);
  // ropes + pullers (left)
  c.strokeStyle = INKT; c.lineWidth = 7; c.beginPath(); c.moveTo(580, 452); c.lineTo(110, 380); c.stroke();
  for (let i = 0; i < 5; i++) schilderMan(c, 150 + i * 80, 480, 1.0, { arm: 'trek', kl: i % 2 ? '#F2EAD8' : '#E6D5B0' });
  // the man with the bucket (in front of the sledge)
  schilderMan(c, 520, 480, 1.1, { arm: 'giet' });
  ink(c, new Path2D('M556 340 L572 380 L606 380 L616 340Z'), '#6B4A2B', 5);
  c.strokeStyle = INKT; c.lineWidth = 15; c.beginPath(); c.moveTo(560, 352); c.quadraticCurveTo(540, 420, 535, 470); c.stroke();
  c.strokeStyle = '#6EC6F0'; c.lineWidth = 8; c.stroke();
};

const TEKEN2: Record<'slede' | 'beeld' | 'golf' | 'plons' | 'pyramide' | 'schildering' | 'bak', Teken> = {
  /** houten slede van opzij, voorkant links, met touwoog */
  slede: { w: 700, hp: 260, f: (c) => {
    ink(c, new Path2D('M30 168 Q60 238 160 238 L600 238 Q650 238 668 204 L668 170Z'), HOUT, 10);
    ink(c, new Path2D('M60 118 L640 118 L640 174 L60 174Z'), HOUT2, 10);
    c.strokeStyle = INKT; c.lineWidth = 7; for (const x of [170, 290, 410, 530]) { c.beginPath(); c.moveTo(x, 118); c.lineTo(x, 174); c.stroke(); }
    c.beginPath(); c.arc(40, 150, 16, 0, 7); c.strokeStyle = INKT; c.lineWidth = 9; c.stroke();
  } },
  /** zittend kolossaal beeld, van voren */
  beeld: { w: 400, hp: 560, f: (c) => {
    ink(c, new Path2D('M30 548 L370 548 L370 470 L30 470Z'), '#8F877A', 10);
    ink(c, new Path2D('M66 470 L334 470 L322 330 L78 330Z'), '#A39B8C', 10);
    ink(c, new Path2D('M98 330 L302 330 L292 150 L108 150Z'), '#B2AA9A', 10);
    ink(c, new Path2D('M96 332 L60 440 L112 450 L136 340Z'), '#A39B8C', 8);
    ink(c, new Path2D('M304 332 L340 440 L288 450 L264 340Z'), '#A39B8C', 8);
    ink(c, new Path2D('M128 120 Q200 14 272 120 L296 200 L104 200Z'), '#3A6FA0', 10);
    c.strokeStyle = '#E3B04A'; c.lineWidth = 9; for (const x of [140, 170, 200, 230, 260]) { c.beginPath(); c.moveTo(x, 56 + Math.abs(x - 200) * 0.5); c.lineTo(x * 0.6 + 80, 192); c.stroke(); }
    ink(c, new Path2D('M152 110 Q200 70 248 110 L242 176 Q200 196 158 176Z'), '#C98F62', 8);
    c.fillStyle = INKT; c.fillRect(170, 130, 14, 10); c.fillRect(216, 130, 14, 10); c.fillRect(190, 160, 20, 6);
    ink(c, new Path2D('M184 188 L216 188 L220 232 L180 232Z'), '#3A6FA0', 6);
  } },
  /** golf zand die voor de slede opstuwt; kleur = zandkleur */
  golf: { w: 300, hp: 200, f: (c, o) => {
    ink(c, new Path2D('M0 192 Q36 192 60 138 Q96 54 166 70 Q214 84 232 124 Q256 188 300 192Z'), o.kleur ?? ZAND, 10);
    c.strokeStyle = 'rgba(43,26,28,.35)'; c.lineWidth = 6; for (const d of ['M70 150 Q110 96 160 100', 'M100 170 Q140 126 200 130']) { c.beginPath(); c.stroke(new Path2D(d)); }
    c.fillStyle = INKT; for (const [x, y] of [[90, 158], [130, 140], [180, 120], [210, 150], [60, 180], [250, 178]]) { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
  } },
  /** waterstraal uit een emmer, schuin omlaag, met plons */
  plons: { w: 300, hp: 300, f: (c) => {
    const d = new Path2D('M20 20 Q170 10 220 250');
    c.strokeStyle = INKT; c.lineWidth = 44; c.lineCap = 'round'; c.stroke(d);
    c.strokeStyle = '#6EC6F0'; c.lineWidth = 28; c.stroke(d);
    for (const [x, y, r] of [[214, 262, 30], [170, 270, 20], [262, 268, 20], [196, 228, 16]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#6EC6F0'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 8; c.stroke(); }
  } },
  pyramide: { w: 900, hp: 450, f: (c) => {
    ink(c, new Path2D('M10 440 L450 20 L890 440Z'), '#E7C27A', 12);
    ink(c, new Path2D('M450 20 L890 440 L580 440Z'), '#C9A05A', 12);
    c.strokeStyle = 'rgba(43,26,28,.4)'; c.lineWidth = 5; for (let y = 100; y < 440; y += 56) { c.beginPath(); c.moveTo(450 - (y - 20) * 1.05, y); c.lineTo(450 + (y - 20) * 1.05, y); c.stroke(); }
  } },
  schildering: { w: 900, hp: 560, f: SCHILDERING },
  /** zandbak van het lab: houten bak met zand (kleur) en een bakje met gewicht erin */
  bak: { w: 520, hp: 300, f: (c, o) => {
    ink(c, new Path2D('M20 120 L500 120 L470 280 L50 280Z'), HOUT, 11);
    ink(c, new Path2D('M36 120 L484 120 L496 150 L24 150Z'), o.kleur ?? ZAND, 9);
    ink(c, new Path2D('M170 70 L320 70 L320 126 L170 126Z'), '#7C8794', 8);
    ink(c, new Path2D('M190 40 L300 40 L300 70 L190 70Z'), '#9BA5B0', 7);
    c.strokeStyle = INKT; c.lineWidth = 7; c.beginPath(); c.moveTo(170, 100); c.lineTo(20, 80); c.stroke();
  } },
};
for (const k of Object.keys(TEKEN2) as (keyof typeof TEKEN2)[]) (TEKEN as any)[k] = TEKEN2[k];

// ---------- Normandië 1944 (D-Day-poppen) ----------
const JUTE = '#C9A56B', JUTE2 = '#A8854E', STROO = '#E3C25C';
const stro = (c: CanvasRenderingContext2D, x: number, y: number, n: number, rot: number) => {
  c.save(); c.translate(x, y); c.rotate(rot);
  for (let i = 0; i < n; i++) { ink(c, new Path2D(`M${(i - n / 2) * 12} 0 L${(i - n / 2) * 12 + 5} -${34 + (i % 3) * 8} L${(i - n / 2) * 12 + 10} 0Z`), STROO, 4); }
  c.restore();
};
/** strozak met knoopogen en een genaaide glimlach; (cx, top) = bovenkant van het hoofd */
const zakFiguur = (c: CanvasRenderingContext2D, cx: number, top: number) => {
  ink(c, new Path2D(`M${cx - 92} ${top + 108} L${cx - 118} ${top + 230} L${cx - 94} ${top + 236} L${cx - 66} ${top + 150}Z`), JUTE2, 7);
  ink(c, new Path2D(`M${cx + 92} ${top + 108} L${cx + 118} ${top + 230} L${cx + 94} ${top + 236} L${cx + 66} ${top + 150}Z`), JUTE2, 7);
  ink(c, new Path2D(`M${cx - 62} ${top + 250} L${cx - 70} ${top + 372} L${cx - 14} ${top + 372} L${cx - 8} ${top + 250}Z`), JUTE2, 7);
  ink(c, new Path2D(`M${cx + 62} ${top + 250} L${cx + 70} ${top + 372} L${cx + 14} ${top + 372} L${cx + 8} ${top + 250}Z`), JUTE2, 7);
  stro(c, cx - 106, top + 236, 4, 0.25); stro(c, cx + 106, top + 236, 4, -0.25); stro(c, cx - 42, top + 374, 4, 0); stro(c, cx + 42, top + 374, 4, 0);
  ink(c, new Path2D(`M${cx - 96} ${top + 100} Q${cx} ${top + 84} ${cx + 96} ${top + 100} L${cx + 84} ${top + 262} Q${cx} ${top + 280} ${cx - 84} ${top + 262}Z`), JUTE, 9);
  c.strokeStyle = 'rgba(43,26,28,.55)'; c.lineWidth = 5; c.setLineDash([12, 9]);
  c.beginPath(); c.moveTo(cx, top + 96); c.lineTo(cx, top + 268); c.moveTo(cx - 80, top + 180); c.lineTo(cx + 80, top + 180); c.stroke(); c.setLineDash([]);
  ink(c, new Path2D(`M${cx - 54} ${top + 96} L${cx - 40} ${top + 60} L${cx + 40} ${top + 60} L${cx + 54} ${top + 96}Z`), JUTE2, 7);
  stro(c, cx, top + 62, 5, 0);
  ink(c, new Path2D(`M${cx - 70} ${top + 30} Q${cx - 70} ${top - 34} ${cx} ${top - 34} Q${cx + 70} ${top - 34} ${cx + 70} ${top + 30} Q${cx + 70} ${top + 74} ${cx} ${top + 74} Q${cx - 70} ${top + 74} ${cx - 70} ${top + 30}Z`), JUTE, 9);
  for (const x of [-26, 26]) { c.beginPath(); c.arc(cx + x, top + 14, 13, 0, 7); c.fillStyle = '#F4EEDA'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 5; c.stroke(); c.beginPath(); c.arc(cx + x, top + 14, 6, 0, 7); c.fillStyle = INKT; c.fill(); }
  c.strokeStyle = INKT; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - 28, top + 42); c.quadraticCurveTo(cx, top + 62, cx + 28, top + 42); c.stroke();
  for (const x of [-22, -8, 8, 22]) { c.beginPath(); c.moveTo(cx + x, top + 42 + Math.abs(x) * -0.1); c.lineTo(cx + x, top + 54 - Math.abs(x) * 0.15); c.stroke(); }
};
const SCHERM = '#EFE6CF', SCHERM2 = '#B9A878';
const TEKEN3: Record<'strozak' | 'vliegtuig' | 'maan' | 'flits' | 'luidspreker' | 'telefoon' | 'tank' | 'schip' | 'gordijn' | 'parlement' | 'pomp' | 'riool' | 'stank' | 'roeiboot' | 'raamwand' | 'maatlat' | 'stankwolk' | 'brug' | 'lantaarn' | 'kade', Teken> = {
  /** gele maatlat/meetlint, rechtop, met streepjes */
  maatlat: { w: 120, hp: 760, f: (c) => {
    ink(c, new Path2D('M30 10 L90 10 L90 750 L30 750Z'), '#FFD044', 10);
    c.strokeStyle = INKT; c.lineWidth = 6;
    for (let i = 0; i < 18; i++) { const y = 40 + i * 40; c.beginPath(); c.moveTo(90, y); c.lineTo(i % 2 ? 66 : 48, y); c.stroke(); }
  } },
  /** strozak aan een parachute (titel 'los' = zonder parachute, 'hoop' = alleen opgevouwen parachutedoek) */
  strozak: { w: 420, hp: 760, f: (c, o) => {
    if (o.titel === 'hoop') {
      ink(c, new Path2D('M20 740 Q40 640 130 650 Q170 600 250 640 Q330 620 380 700 L400 740Z'), SCHERM, 9);
      c.strokeStyle = 'rgba(43,26,28,.5)'; c.lineWidth = 5; for (const d of ['M90 735 Q130 680 170 650', 'M200 735 Q230 680 250 640', 'M300 735 Q330 690 345 660']) c.stroke(new Path2D(d));
      return;
    }
    if (o.titel === 'los') { zakFiguur(c, 210, 280); return; }
    if (o.titel === 'kap') {
      const kap = 'M16 250 Q20 30 210 22 Q400 30 404 250 Q370 218 335 250 Q300 218 262 250 Q236 218 210 250 Q184 218 158 250 Q120 218 85 250 Q50 218 16 250Z';
      ink(c, new Path2D(kap), o.kleur ?? SCHERM, 10);
      c.save(); c.clip(new Path2D(kap));
      c.fillStyle = SCHERM2; for (const x of [70, 196, 322]) { c.beginPath(); c.moveTo(x + 24, 20); c.quadraticCurveTo(x - 20, 140, x + 8, 260); c.lineTo(x + 60, 260); c.quadraticCurveTo(x + 40, 140, x + 70, 20); c.fill(); }
      c.restore();
      c.strokeStyle = INKT; c.lineWidth = 5;
      for (const [x, tx] of [[40, 90], [120, 90], [210, 90], [210, 330], [300, 330], [380, 330]]) { c.beginPath(); c.moveTo(x, 246); c.lineTo(tx, 520); c.stroke(); }
      return;
    }
    ink(c, new Path2D('M16 250 Q20 30 210 22 Q400 30 404 250 Q370 218 335 250 Q300 218 262 250 Q236 218 210 250 Q184 218 158 250 Q120 218 85 250 Q50 218 16 250Z'), o.kleur ?? SCHERM, 10);
    c.save(); c.clip(new Path2D('M16 250 Q20 30 210 22 Q400 30 404 250 Q370 218 335 250 Q300 218 262 250 Q236 218 210 250 Q184 218 158 250 Q120 218 85 250 Q50 218 16 250Z'));
    c.fillStyle = SCHERM2; for (const x of [70, 196, 322]) { c.beginPath(); c.moveTo(x + 24, 20); c.quadraticCurveTo(x - 20, 140, x + 8, 260); c.lineTo(x + 60, 260); c.quadraticCurveTo(x + 40, 140, x + 70, 20); c.fill(); }
    c.restore();
    c.strokeStyle = INKT; c.lineWidth = 5;
    for (const x of [40, 120, 210, 300, 380]) { c.beginPath(); c.moveTo(x, 246); c.lineTo(210, 330); c.stroke(); }
    zakFiguur(c, 210, 330 - 40 + 40);
  } },
  /** Dakota-transportvliegtuig van opzij, neus rechts, bij nacht */
  vliegtuig: { w: 640, hp: 230, f: (c) => {
    ink(c, new Path2D('M40 108 Q70 76 150 74 L470 80 Q590 86 616 116 Q592 146 470 154 L150 158 Q70 154 40 108Z'), '#252E4A', 10);
    ink(c, new Path2D('M44 100 L34 20 Q70 18 150 76Z'), '#252E4A', 9);
    ink(c, new Path2D('M250 120 L330 118 L392 208 L296 212Z'), '#1B2238', 9);
    c.fillStyle = '#FFE9A8'; for (let i = 0; i < 8; i++) c.fillRect(180 + i * 38, 100, 18, 16);
    c.beginPath(); c.ellipse(604, 116, 14, 52, 0, 0, 7); c.fillStyle = 'rgba(220,230,255,.85)'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.arc(330, 200, 9, 0, 7); c.fillStyle = '#FF8A2B'; c.fill();
  } },
  maan: { w: 512, hp: 512, f: (c) => {
    c.beginPath(); c.arc(256, 256, 220, 0, 7); c.fillStyle = '#F2EFDA'; c.fill(); c.strokeStyle = 'rgba(43,26,28,.0)'; c.stroke();
    c.fillStyle = '#D6D3BA'; for (const [x, y, r] of [[190, 190, 44], [320, 250, 56], [230, 330, 36], [330, 150, 24], [160, 290, 22]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  } },
  /** knalflits: oranje ster met wit hart */
  flits: { w: 256, hp: 256, f: (c) => {
    const ster = (r1: number, r2: number, n: number) => { let d = ''; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = (i / (n * 2)) * Math.PI * 2; d += `${i ? 'L' : 'M'}${128 + Math.cos(a) * r} ${128 + Math.sin(a) * r} `; } return new Path2D(d + 'Z'); };
    ink(c, ster(120, 52, 11), '#FF8A2B', 9); ink(c, ster(78, 34, 11), '#FFF1CE', 6);
  } },
  /** hoornluidspreker op een driepoot, geluidsgolven naar rechts */
  luidspreker: { w: 440, hp: 400, f: (c) => {
    c.strokeStyle = INKT; c.lineWidth = 14; c.lineCap = 'round'; for (const [x, y] of [[120, 392], [180, 396], [240, 392]]) { c.beginPath(); c.moveTo(180, 270); c.lineTo(x, y); c.stroke(); }
    ink(c, new Path2D('M40 170 L120 170 L120 250 L40 250Z'), '#4C5A3E', 9);
    ink(c, new Path2D('M120 176 L290 70 L290 340 L120 244Z'), '#6B7A5A', 10);
    c.beginPath(); c.ellipse(290, 205, 30, 135, 0, 0, 7); c.fillStyle = '#2B2F26'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 9; c.stroke();
    c.strokeStyle = INKT; c.lineWidth = 20; c.lineCap = 'round'; for (const [r, w] of [[60, 1], [110, 1], [160, 1]] as [number, number][]) { c.beginPath(); c.arc(300, 205, r + 30, -0.7 * w, 0.7 * w); c.stroke(); }
    c.strokeStyle = '#F4EEDA'; c.lineWidth = 9; for (const r of [60, 110, 160]) { c.beginPath(); c.arc(300, 205, r + 30, -0.7, 0.7); c.stroke(); }
  } },
  /** zwarte draaischijftelefoon met bellende boogjes */
  telefoon: { w: 320, hp: 270, f: (c) => {
    ink(c, new Path2D('M40 160 L280 160 L256 250 L64 250Z'), '#33333B', 10);
    ink(c, new Path2D('M60 130 Q160 62 260 130 L250 162 Q160 112 70 162Z'), '#44444E', 10);
    c.beginPath(); c.arc(160, 206, 34, 0, 7); c.fillStyle = '#F4EEDA'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 7; c.stroke();
    c.fillStyle = INKT; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 1.6 + 0.4; c.beginPath(); c.arc(160 + Math.cos(a) * 21, 206 + Math.sin(a) * 21, 5, 0, 7); c.fill(); }
    c.strokeStyle = INKT; c.lineWidth = 20; c.lineCap = 'round'; for (const k of [0, 1]) for (const sgn of [-1, 1]) { c.beginPath(); c.arc(160 + sgn * 0, 120, 100 + k * 40, -Math.PI / 2 + sgn * 0.5, -Math.PI / 2 + sgn * 1.0, sgn < 0); c.stroke(); }
    c.strokeStyle = '#FFE9C8'; c.lineWidth = 8; for (const k of [0, 1]) for (const sgn of [-1, 1]) { c.beginPath(); c.arc(160, 120, 100 + k * 40, -Math.PI / 2 + sgn * 0.5, -Math.PI / 2 + sgn * 1.0, sgn < 0); c.stroke(); }
  } },
  /** Duitse tank van opzij (grijs, zonder enig embleem), loop naar rechts */
  tank: { w: 720, hp: 330, f: (c) => {
    ink(c, new Path2D('M40 220 L100 150 L600 150 L668 220 L650 262 L60 262Z'), '#757B84', 10);
    ink(c, new Path2D('M250 152 L292 92 L446 92 L482 152Z'), '#848A93', 10);
    ink(c, new Path2D('M446 112 L700 122 L700 140 L446 140Z'), '#5E646C', 8);
    ink(c, new Path2D('M30 258 Q30 232 70 232 L640 232 Q690 232 690 258 Q690 306 640 306 L80 306 Q30 306 30 258Z'), '#3A3F47', 10);
    for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(90 + i * 90, 270, 26, 0, 7); c.fillStyle = '#5A6068'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 7; c.stroke(); }
  } },
  /** schip in de verte als donker silhouet */
  schip: { w: 600, hp: 240, f: (c) => {
    ink(c, new Path2D('M10 168 L590 168 L540 222 L64 222Z'), '#26304C', 9);
    ink(c, new Path2D('M190 104 L410 104 L432 168 L168 168Z'), '#2E3A5A', 9);
    ink(c, new Path2D('M262 52 L330 52 L330 104 L262 104Z'), '#222B44', 8);
    ink(c, new Path2D('M470 140 L540 140 L540 168 L470 168Z'), '#222B44', 7);
    ink(c, new Path2D('M60 144 L130 144 L130 168 L60 168Z'), '#222B44', 7);
  } },
  /** raam met twee gordijnen en roede (titel 'nat' = donker en druipend van de kalk) */
  gordijn: { w: 360, hp: 520, f: (c, o) => {
    const nat = o.titel === 'nat', kl = nat ? '#5A1E2A' : '#9B2D3E', kl2 = nat ? '#3E121C' : '#7A1F30';
    ink(c, new Path2D('M60 70 L300 70 L300 470 L60 470Z'), '#BFD8EE', 12);
    c.strokeStyle = INKT; c.lineWidth = 8; c.beginPath(); c.moveTo(180, 70); c.lineTo(180, 470); c.moveTo(60, 250); c.lineTo(300, 250); c.stroke();
    ink(c, new Path2D('M10 60 L350 60 L350 78 L10 78Z'), '#6B4A2B', 8);
    ink(c, new Path2D('M24 78 L150 78 Q120 280 160 500 L24 500Z'), kl, 9);
    ink(c, new Path2D('M336 78 L210 78 Q240 280 200 500 L336 500Z'), kl, 9);
    c.strokeStyle = kl2; c.lineWidth = 8; for (const d of ['M60 80 Q50 280 66 498', 'M100 80 Q86 280 104 498', 'M300 80 Q310 280 294 498', 'M260 80 Q274 280 256 498']) c.stroke(new Path2D(d));
    if (nat) { c.fillStyle = '#EFEFE6'; for (const [x, y] of [[44, 200], [96, 300], [128, 420], [316, 240], [270, 360], [232, 450]]) { c.beginPath(); c.ellipse(x, y, 9, 20, 0, 0, 7); c.fill(); } }
  } },
  /** gotisch parlementsgebouw aan de rivier (zonder klokkentoren: die was in 1858 nog in aanbouw) */
  parlement: { w: 1400, hp: 360, f: (c) => {
    const ST = '#CDBB8E', ST2 = '#B8A573', DAK = '#4A5A6A';
    ink(c, new Path2D('M30 130 L1370 130 L1370 340 L30 340Z'), ST, 9);
    ink(c, new Path2D('M30 120 L1370 120 L1370 140 L30 140Z'), ST2, 7);
    for (const x of [90, 700, 1310]) { ink(c, new Path2D(`M${x - 70} 340 L${x - 70} 60 L${x + 70} 60 L${x + 70} 340Z`), ST, 9); ink(c, new Path2D(`M${x - 84} 60 L${x} 4 L${x + 84} 60Z`), DAK, 9); }
    for (const x of [330, 520, 880, 1070]) { ink(c, new Path2D(`M${x - 24} 340 L${x - 24} 140 L${x + 24} 140 L${x + 24} 340Z`), ST2, 7); ink(c, new Path2D(`M${x - 28} 140 L${x} 96 L${x + 28} 140Z`), DAK, 7); }
    c.fillStyle = '#34414E'; for (let x = 150; x < 1300; x += 48) { if (Math.abs(x - 700) < 90) continue; for (const y of [175, 255]) { c.beginPath(); c.moveTo(x, y + 48); c.lineTo(x, y + 14); c.quadraticCurveTo(x, y - 8, x + 12, y - 12); c.quadraticCurveTo(x + 24, y - 8, x + 24, y + 14); c.lineTo(x + 24, y + 48); c.fill(); } }
  } },
  /** stankdamp: zachte groene dampslierten met een krul bovenaan, halfdoorzichtig */
  stank: { w: 260, hp: 340, f: (c, o) => {
    const g = o.kleur ?? '#9DB35A';
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [x, ph, top] of [[82, 1, 70], [178, -1, 40]] as [number, number, number][]) {
      const p = new Path2D(`M${x} 326 C${x + 64 * ph} 282 ${x - 64 * ph} 236 ${x} 196 C${x + 56 * ph} 158 ${x - 48 * ph} 126 ${x + 8 * ph} ${top + 36} C${x + 50 * ph} ${top + 6} ${x + 22 * ph} ${top - 28} ${x - 12 * ph} ${top - 8}`);
      c.strokeStyle = '#5E7A2A'; c.globalAlpha = 0.7; c.lineWidth = 56; c.stroke(p);
      c.strokeStyle = g; c.globalAlpha = 0.6; c.lineWidth = 48; c.stroke(p);
      c.strokeStyle = '#D6E6A0'; c.globalAlpha = 0.5; c.lineWidth = 12; c.save(); c.translate(-9, 0); c.stroke(p); c.restore();
      c.globalAlpha = 1;
    }
  } },
  /** roeiboot op het water (zijaanzicht) */
  roeiboot: { w: 400, hp: 190, f: (c) => {
    c.strokeStyle = INKT; c.lineWidth = 14; c.lineCap = 'round';
    for (const [x1, y1, x2, y2] of [[130, 60, 40, 168], [250, 60, 340, 168]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    c.strokeStyle = '#B58A56'; c.lineWidth = 7;
    for (const [x1, y1, x2, y2] of [[130, 60, 40, 168], [250, 60, 340, 168]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    ink(c, new Path2D('M10 70 L390 70 Q372 150 320 164 L84 164 Q30 150 10 70Z'), '#7A4F2E', 10);
    ink(c, new Path2D('M18 70 L382 70 L378 90 L22 90Z'), '#E8D9B0', 7);
    c.strokeStyle = 'rgba(43,26,28,.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(48, 120); c.lineTo(352, 120); c.moveTo(80, 146); c.lineTo(320, 146); c.stroke();
  } },
  /** stuk parlementsmuur (hoog) met een gotisch raam; de gordijnen hangen BINNEN (achter het glas en het kozijn, nooit buiten de gevel). Titel 'nat' = donker en druipend van de kalk. */
  raamwand: { w: 480, hp: 800, f: (c, o) => {
    const nat = o.titel === 'nat', kl = nat ? '#5A1E2A' : '#9B2D3E', kl2 = nat ? '#3E121C' : '#7A1F30';
    const OP = 'M104 704 L104 452 Q104 340 240 326 Q376 340 376 452 L376 704Z';
    ink(c, new Path2D('M20 794 L20 104 L460 104 L460 794Z'), '#CDBB8E', 10);
    ink(c, new Path2D('M6 84 L474 84 L474 112 L6 112Z'), '#B8A573', 8);
    c.save(); c.clip(new Path2D('M20 794 L20 104 L460 104 L460 794Z')); c.strokeStyle = 'rgba(43,26,28,.28)'; c.lineWidth = 3;
    for (let y = 150; y < 794; y += 46) { c.beginPath(); c.moveTo(0, y); c.lineTo(480, y); c.stroke(); }
    c.restore();
    // de kamer achter het glas: warm lamplicht, daarin de gordijnen aan een roede binnen de opening
    c.save(); c.clip(new Path2D(OP));
    c.fillStyle = '#D9C48E'; c.fillRect(100, 320, 280, 390);
    c.fillStyle = '#B89A62'; c.fillRect(100, 600, 280, 110);
    c.strokeStyle = '#6B4A2B'; c.lineWidth = 9; c.beginPath(); c.moveTo(104, 392); c.lineTo(376, 392); c.stroke();
    ink(c, new Path2D('M104 396 L224 396 Q204 540 232 704 L104 704Z'), kl, 8);
    ink(c, new Path2D('M376 396 L256 396 Q276 540 248 704 L376 704Z'), kl, 8);
    c.strokeStyle = kl2; c.lineWidth = 6; for (const d of ['M136 398 Q124 540 142 702', 'M184 398 Q176 540 190 702', 'M344 398 Q356 540 338 702', 'M296 398 Q304 540 290 702']) c.stroke(new Path2D(d));
    if (nat) { c.fillStyle = '#EFEFE6'; for (const [x, y] of [[126, 500], [158, 610], [336, 540], [316, 650], [190, 470]]) { c.beginPath(); c.ellipse(x, y, 8, 18, 0, 0, 7); c.fill(); } }
    // glas ervoor: lichte blauwe sluier en twee weerschijnstrepen
    c.fillStyle = 'rgba(184,210,232,.30)'; c.fillRect(100, 320, 280, 390);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 12; c.beginPath(); c.moveTo(130, 650); c.lineTo(200, 470); c.moveTo(160, 690); c.lineTo(190, 612); c.stroke();
    c.restore();
    // kozijn bovenop de gordijnen: de gordijnen zitten dus achter het raam
    c.strokeStyle = INKT; c.lineWidth = 30; c.lineJoin = 'round'; c.stroke(new Path2D(OP));
    c.strokeStyle = '#F1EAD8'; c.lineWidth = 17; c.stroke(new Path2D(OP));
    c.strokeStyle = INKT; c.lineWidth = 22; c.beginPath(); c.moveTo(240, 332); c.lineTo(240, 704); c.moveTo(104, 540); c.lineTo(376, 540); c.stroke();
    c.strokeStyle = '#F1EAD8'; c.lineWidth = 10; c.beginPath(); c.moveTo(240, 332); c.lineTo(240, 704); c.moveTo(104, 540); c.lineTo(376, 540); c.stroke();
    ink(c, new Path2D('M84 704 L396 704 L396 736 L84 736Z'), '#B8A573', 8);
  } },
  /** ijzeren straatpomp met zwengel */
  pomp: { w: 300, hp: 460, f: (c) => {
    ink(c, new Path2D('M90 420 L90 380 L210 380 L210 420Z'), '#3F4A44', 9);
    ink(c, new Path2D('M110 380 L120 120 L180 120 L190 380Z'), '#4F7A5C', 9);
    ink(c, new Path2D('M100 120 L200 120 L190 80 L110 80Z'), '#3F6A4C', 9);
    ink(c, new Path2D('M120 250 L40 270 L34 300 L124 296Z'), '#3F6A4C', 9);
    c.strokeStyle = INKT; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(180, 100); c.lineTo(270, 30); c.stroke();
    c.strokeStyle = '#8A8F96'; c.lineWidth = 8; c.beginPath(); c.moveTo(180, 100); c.lineTo(270, 30); c.stroke();
  } },
  /** gemetselde rioolbuis (baksteen) met donkere opening */
  riool: { w: 560, hp: 440, f: (c) => {
    ink(c, new Path2D('M20 430 L20 200 Q20 30 280 30 Q540 30 540 200 L540 430Z'), '#A8553A', 12);
    c.save(); c.clip(new Path2D('M20 430 L20 200 Q20 30 280 30 Q540 30 540 200 L540 430Z')); c.strokeStyle = 'rgba(43,26,28,.45)'; c.lineWidth = 4; for (let y = 60; y < 440; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(560, y); c.stroke(); } c.restore();
    ink(c, new Path2D('M110 430 L110 215 Q110 110 280 110 Q450 110 450 215 L450 430Z'), '#1E1A24', 10);
    c.fillStyle = '#7C7A52'; c.fillRect(112, 380, 336, 48);
  } },
  /** horizontale stankwolk (binnen, bovenin de kamer): brede groene banden, halfdoorzichtig; drijft langzaam (anim 'drijf') */
  stankwolk: { w: 760, hp: 200, f: (c) => {
    c.lineCap = 'round';
    const band = (y: number, x0: number, x1: number, dik: number, a: number) => {
      const p = new Path2D(`M${x0} ${y} C${x0 + (x1 - x0) * 0.25} ${y - dik * 0.9} ${x0 + (x1 - x0) * 0.5} ${y + dik * 0.9} ${x0 + (x1 - x0) * 0.75} ${y - dik * 0.5} S${x1 - 20} ${y + 6} ${x1} ${y}`);
      c.globalAlpha = a * 0.75; c.strokeStyle = '#5E7A2A'; c.lineWidth = dik + 12; c.stroke(p);
      c.globalAlpha = a; c.strokeStyle = '#9DB35A'; c.lineWidth = dik; c.stroke(p);
      c.globalAlpha = a * 0.7; c.strokeStyle = '#D6E6A0'; c.lineWidth = dik * 0.22; c.save(); c.translate(0, -dik * 0.22); c.stroke(p); c.restore();
    };
    band(64, 40, 720, 46, 0.55); band(112, 120, 700, 40, 0.5); band(150, 20, 560, 34, 0.45);
    for (const [x, y, r] of [[160, 70, 34], [330, 96, 40], [520, 76, 36], [640, 118, 28]] as [number, number, number][]) { c.globalAlpha = 0.45; c.fillStyle = '#9DB35A'; c.beginPath(); c.ellipse(x, y, r * 1.6, r * 0.8, 0, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  } },
  /** stenen bogenbrug (zijaanzicht, ver weg) met leuning en lantaarns */
  brug: { w: 1400, hp: 300, f: (c) => {
    const ST = '#B9B7A8', ST2 = '#9C9A8E';
    ink(c, new Path2D('M0 120 L1400 120 L1400 160 L0 160Z'), ST2, 9);
    for (let x = 60; x < 1400; x += 120) { ink(c, new Path2D(`M${x - 8} 90 L${x + 8} 90 L${x + 8} 120 L${x - 8} 120Z`), ST2, 5); }
    ink(c, new Path2D('M0 160 L1400 160 L1400 290 L0 290Z'), ST, 9);
    c.fillStyle = '#4A5A6A'; for (let k = 0; k < 6; k++) { const x0 = 40 + k * 226; c.beginPath(); c.moveTo(x0, 290); c.lineTo(x0, 232); c.quadraticCurveTo(x0 + 80, 150, x0 + 160, 232); c.lineTo(x0 + 160, 290); c.fill(); c.strokeStyle = INKT; c.lineWidth = 7; c.stroke(); }
    for (const x of [200, 700, 1200]) { c.fillStyle = INKT; c.fillRect(x - 5, 30, 10, 92); c.fillStyle = '#F2D890'; c.beginPath(); c.arc(x, 28, 18, 0, 7); c.fill(); c.strokeStyle = INKT; c.lineWidth = 6; c.stroke(); }
  } },
  /** Victoriaanse straatlantaarn (gietijzer) */
  lantaarn: { w: 140, hp: 460, f: (c) => {
    ink(c, new Path2D('M40 450 L100 450 L90 410 L50 410Z'), '#2F3A36', 8);
    ink(c, new Path2D('M62 410 L78 410 L74 120 L66 120Z'), '#2F3A36', 8);
    ink(c, new Path2D('M30 120 L110 120 L98 40 L42 40Z'), '#F2D890', 9);
    ink(c, new Path2D('M24 40 L116 40 L70 6Z'), '#2F3A36', 8);
  } },
  /** stenen kademuur met afdeksteen (voorin langs het water) */
  kade: { w: 1400, hp: 200, f: (c) => {
    ink(c, new Path2D('M0 60 L1400 60 L1400 190 L0 190Z'), '#A9A59A', 9);
    ink(c, new Path2D('M0 30 L1400 30 L1400 66 L0 66Z'), '#C4BFB0', 9);
    c.strokeStyle = 'rgba(43,26,28,.35)'; c.lineWidth = 4;
    for (let y = 100; y < 190; y += 45) { c.beginPath(); c.moveTo(0, y); c.lineTo(1400, y); c.stroke(); }
    for (let x = 0; x < 1400; x += 160) { c.beginPath(); c.moveTo(x, 66); c.lineTo(x, 190); c.stroke(); }
  } },
};

for (const k of Object.keys(TEKEN3) as (keyof typeof TEKEN3)[]) (TEKEN as any)[k] = TEKEN3[k];

// ---------- Apollo 11 (enveloppen) ----------
const WIT = '#F6F6F0', ZWART = '#2B1A1C';
/** Saturn V van voren; x = middenlijn, bodem = y van de voet, s = schaal */
const saturn = (c: CanvasRenderingContext2D, x: number, bodem: number, s: number) => {
  c.save(); c.translate(x, bodem); c.scale(s, s);
  for (const k of [-1, 1]) ink(c, new Path2D(`M${k * 44} -150 L${k * 96} -4 L${k * 44} -40Z`), ZWART, 7);
  ink(c, new Path2D('M-44 -150 L44 -150 L44 -520 L-44 -520Z'), WIT, 8);
  ink(c, new Path2D('M-44 -520 L44 -520 L44 -700 L-44 -700Z'), WIT, 8);
  c.fillStyle = ZWART; for (const [y0, y1] of [[-150, -230], [-300, -360], [-440, -520], [-620, -660]]) c.fillRect(-42, y1, 84, y0 - y1);
  c.strokeStyle = ZWART; c.lineWidth = 6; for (const y of [-150, -300, -520, -700]) { c.beginPath(); c.moveTo(-44, y); c.lineTo(44, y); c.stroke(); }
  c.fillStyle = ZWART; for (let i = 0; i < 3; i++) c.fillRect(-9, -396 + i * 20, 18, 12);
  c.fillStyle = '#C43A31'; c.fillRect(-26, -490, 22, 12); c.fillStyle = '#2F5AA8'; c.fillRect(-26, -502, 22, 12);
  for (const k of [-1, 0, 1]) ink(c, new Path2D(`M${k * 26 - 14} -150 L${k * 26 + 14} -150 L${k * 26 + 22} -112 L${k * 26 - 22} -112Z`), '#59606A', 6);
  ink(c, new Path2D('M-44 -700 L44 -700 L44 -770 L-44 -770Z'), '#E4E4DC', 8);
  ink(c, new Path2D('M-44 -770 L44 -770 L12 -846 L-12 -846Z'), WIT, 8);
  c.strokeStyle = ZWART; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -846); c.lineTo(0, -932); c.stroke();
  ink(c, new Path2D('M-9 -846 L9 -846 L9 -890 L-9 -890Z'), '#D8342F', 6);
  c.restore();
};
const TEKEN4: Record<'raket' | 'lanceerplatform' | 'uitlaat' | 'envelop' | 'stapel' | 'poststempel' | 'afstempel' | 'kalender' | 'capsule' | 'vliegdekschip' | 'vitrine' | 'rekening', Teken> = {
  /** Saturn V, rechtop */
  raket: { w: 260, hp: 960, f: (c) => saturn(c, 130, 952, 1) },
  /** lanceerplatform: betonnen voet, rode toren met armen, raket ernaast */
  lanceerplatform: { w: 560, hp: 980, f: (c) => {
    ink(c, new Path2D('M20 972 L540 972 L520 928 L40 928Z'), '#8F939A', 9);
    ink(c, new Path2D('M60 928 L480 928 L460 900 L80 900Z'), '#A8ACB3', 8);
    ink(c, new Path2D('M60 900 L60 120 L170 120 L170 900Z'), '#D8584A', 9);
    c.strokeStyle = INKT; c.lineWidth = 7;
    for (let y = 120; y < 900; y += 110) { c.beginPath(); c.moveTo(60, y); c.lineTo(170, y + 110); c.moveTo(170, y); c.lineTo(60, y + 110); c.stroke(); }
    ink(c, new Path2D('M50 120 L180 120 L180 96 L50 96Z'), '#B8352F', 8);
    for (const y of [300, 470, 640]) ink(c, new Path2D(`M170 ${y} L330 ${y + 8} L330 ${y + 28} L170 ${y + 22}Z`), '#C9CED4', 6);
    saturn(c, 360, 924, 0.96);
  } },
  /** uitlaat: grote vlam met rook, naar beneden; bovenkant = onder de raket */
  uitlaat: { w: 520, hp: 620, f: (c) => {
    for (const [x, y, r] of [[120, 520, 90], [400, 520, 96], [260, 560, 110], [60, 450, 60], [460, 440, 64]] as [number, number, number][]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#E9E6DE'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 8; c.stroke(); }
    ink(c, new Path2D('M170 0 L350 0 L400 220 L330 460 L260 590 L190 460 L120 220Z'), '#FF8A2B', 10);
    ink(c, new Path2D('M205 20 L315 20 L345 210 L290 400 L260 470 L230 400 L175 210Z'), '#FFD044', 8);
    ink(c, new Path2D('M235 40 L285 40 L295 190 L260 330 L225 190Z'), '#FFF4C8', 6);
  } },
  /** envelop; titel 'leeg' = nog geen handtekening, 'stempel' = met poststempel (kleur = datum) */
  envelop: { w: 560, hp: 380, f: (c, o) => {
    ink(c, new Path2D('M20 30 L540 30 L540 350 L20 350Z'), '#F6EBCB', 12);
    c.save(); c.clip(new Path2D('M20 30 L540 30 L540 350 L20 350Z'));
    for (let i = -12; i < 40; i++) { c.fillStyle = i % 2 ? '#C43A31' : '#2F5AA8'; c.beginPath(); c.moveTo(i * 28, 30); c.lineTo(i * 28 + 14, 30); c.lineTo(i * 28 + 2, 44); c.lineTo(i * 28 - 12, 44); c.fill(); c.beginPath(); c.moveTo(i * 28, 336); c.lineTo(i * 28 + 14, 336); c.lineTo(i * 28 + 2, 350); c.lineTo(i * 28 - 12, 350); c.fill(); }
    c.restore();
    c.strokeStyle = INKT; c.lineWidth = 9; c.strokeRect(20, 30, 520, 320);
    ink(c, new Path2D('M430 56 L508 56 L508 132 L430 132Z'), '#EE7A3E', 7);
    c.fillStyle = '#FFF4DC'; c.beginPath(); c.arc(469, 94, 20, 0, 7); c.fill();
    c.strokeStyle = '#8E7F78'; c.lineWidth = 8; for (const y of [250, 284, 316]) { c.beginPath(); c.moveTo(250, y); c.lineTo(250 + (y === 316 ? 120 : 220), y); c.stroke(); }
    if (o.titel !== 'leeg') {
      c.strokeStyle = '#2F6FB0'; c.lineWidth = 9; c.lineCap = 'round';
      for (const [x, y, w] of [[50, 110, 150], [60, 160, 190], [50, 210, 130]] as [number, number, number][]) { c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + w * 0.2, y - 40, x + w * 0.35, y + 34, x + w * 0.5, y - 10); c.bezierCurveTo(x + w * 0.65, y - 38, x + w * 0.8, y + 28, x + w, y - 6); c.stroke(); }
    }
    if (o.titel === 'stempel') {
      c.strokeStyle = '#2A3F8F'; c.lineWidth = 8; c.beginPath(); c.arc(360, 140, 64, 0, 7); c.stroke(); c.beginPath(); c.arc(360, 140, 50, 0, 7); c.stroke();
      c.fillStyle = '#2A3F8F'; c.font = `34px ${DIK}`; c.textAlign = 'center'; c.fillText(o.kleur ?? 'JUL 16', 360, 140); c.fillText('1969', 360, 174);
    }
  } },
  /** stapel enveloppen (n = hoeveel zichtbaar, max 9) */
  stapel: { w: 600, hp: 360, f: (c, o) => {
    const n = Math.max(1, Math.min(9, o.n ?? 9));
    for (let i = 0; i < n; i++) {
      const y = 330 - i * 26, rot = (((i * 7) % 5) - 2) * 0.03;
      c.save(); c.translate(300, y); c.rotate(rot);
      ink(c, new Path2D('M-250 -60 L250 -60 L250 20 L-250 20Z'), i % 2 ? '#F6EBCB' : '#F0E2BC', 9);
      c.strokeStyle = '#8E7F78'; c.lineWidth = 5; c.beginPath(); c.moveTo(-250, -60); c.lineTo(0, 0); c.lineTo(250, -60); c.stroke();
      if (i === n - 1) { c.strokeStyle = '#2F6FB0'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-170, -12); c.bezierCurveTo(-130, -50, -100, 30, -60, -14); c.bezierCurveTo(-30, -40, 0, 22, 40, -6); c.stroke(); }
      c.restore();
    }
  } },
  /** ronde poststempel met golflijnen: kleur = datum ('JUL 16'), titel = bovenboog */
  poststempel: { w: 760, hp: 400, f: (c, o) => {
    const blauw = '#2A3F8F', datum = o.kleur ?? 'JUL 16', boog = o.titel ?? 'KENNEDY SPACE CENTER';
    c.lineCap = 'round'; c.strokeStyle = blauw; c.fillStyle = blauw;
    c.lineWidth = 14; c.beginPath(); c.arc(200, 200, 176, 0, 7); c.stroke();
    c.lineWidth = 8; c.beginPath(); c.arc(200, 200, 112, 0, 7); c.stroke();
    c.font = `40px ${DIK}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const R = 142, n = boog.length;
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.185; c.save(); c.translate(200 + Math.cos(a) * R, 200 + Math.sin(a) * R); c.rotate(a + Math.PI / 2); c.fillText(boog[i], 0, 0); c.restore(); }
    c.font = `58px ${DIK}`; c.fillText(datum, 200, 178); c.fillText('1969', 200, 236);
    c.font = `30px ${DIK}`; c.fillText('FLA', 200, 292);
    c.lineWidth = 12; for (const y of [120, 170, 220, 270]) { c.beginPath(); c.moveTo(390, y); c.bezierCurveTo(470, y - 30, 520, y + 30, 590, y); c.bezierCurveTo(640, y - 26, 690, y + 26, 740, y); c.stroke(); }
  } },
  /** rood rechthoekig stempel: titel = tekst */
  afstempel: { w: 620, hp: 240, f: (c, o) => {
    c.translate(310, 120); c.rotate(-0.1);
    const kl = o.kleur ?? '#C43A31';
    c.strokeStyle = kl; c.lineWidth = 16; c.strokeRect(-280, -88, 560, 176); c.lineWidth = 6; c.strokeRect(-262, -70, 524, 140);
    c.fillStyle = kl; c.font = `104px ${DIK}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.titel ?? 'DENIED', 0, 6);
  } },
  /** kalenderblad: kleur = maand, titel = dag */
  kalender: { w: 380, hp: 440, f: (c, o) => {
    ink(c, new Path2D('M30 30 L350 30 L350 420 L30 420Z'), '#FFFBEF', 12);
    ink(c, new Path2D('M30 30 L350 30 L350 120 L30 120Z'), '#C43A31', 12);
    c.fillStyle = '#FFF'; c.font = `70px ${DIK}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.kleur ?? 'JULY', 190, 78);
    c.fillStyle = INKT; c.font = `190px ${DIK}`; c.fillText(o.titel ?? '16', 190, 290);
  } },
  /** Apollo-capsule met drie parachutes (titel 'water' = alleen de capsule) */
  capsule: { w: 640, hp: 860, f: (c, o) => {
    const cap = (cx: number, top: number) => {
      ink(c, new Path2D(`M${cx - 36} ${top} L${cx + 36} ${top} L${cx + 96} ${top + 130} L${cx - 96} ${top + 130}Z`), '#D8DCE2', 9);
      ink(c, new Path2D(`M${cx - 98} ${top + 130} L${cx + 98} ${top + 130} Q${cx + 80} ${top + 176} ${cx} ${top + 178} Q${cx - 80} ${top + 176} ${cx - 98} ${top + 130}Z`), '#5A4A42', 9);
      ink(c, new Path2D(`M${cx - 14} ${top + 50} L${cx + 14} ${top + 50} L${cx + 14} ${top + 80} L${cx - 14} ${top + 80}Z`), '#2F5AA8', 5);
    };
    if (o.titel === 'water') { cap(320, 60); return; }
    for (const [x, y, r] of [[120, 150, 110], [320, 90, 120], [520, 150, 110]] as [number, number, number][]) {
      c.save(); c.beginPath(); c.arc(x, y + 20, r, Math.PI, 0); c.quadraticCurveTo(x, y + 60, x - r, y + 20); c.closePath(); c.fillStyle = '#FFF6DE'; c.fill(); c.clip();
      c.fillStyle = '#EE7A3E'; for (const k of [-2, 0, 2]) c.fillRect(x + k * r * 0.33 - r * 0.17, y - r, r * 0.34, r + 80);
      c.restore(); c.beginPath(); c.arc(x, y + 20, r, Math.PI, 0); c.quadraticCurveTo(x, y + 60, x - r, y + 20); c.strokeStyle = INKT; c.lineWidth = 10; c.stroke();
    }
    c.strokeStyle = INKT; c.lineWidth = 5; for (const [x, y0, tx] of [[40, 170, 250], [200, 150, 290], [320, 110, 320], [440, 150, 350], [600, 170, 390], [140, 190, 270], [500, 190, 370]] as [number, number, number][]) { c.beginPath(); c.moveTo(x, y0); c.lineTo(tx, 470); c.stroke(); }
    cap(320, 470);
  } },
  /** vliegdekschip van opzij (grijs), neus rechts */
  vliegdekschip: { w: 1300, hp: 320, f: (c) => {
    ink(c, new Path2D('M20 150 L1270 150 L1230 250 Q1180 290 1100 290 L170 290 Q60 280 20 150Z'), '#7E8892', 10);
    ink(c, new Path2D('M10 124 L1290 124 L1270 156 L20 156Z'), '#5E6670', 9);
    ink(c, new Path2D('M720 124 L720 60 L900 60 L900 124Z'), '#9AA3AD', 9);
    ink(c, new Path2D('M760 60 L760 24 L870 24 L870 60Z'), '#AEB6BF', 8);
    c.fillStyle = '#FFE9A8'; for (let i = 0; i < 6; i++) c.fillRect(778 + i * 18, 80, 10, 14);
    c.fillStyle = '#F4F4EE'; c.font = `56px ${DIK}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('12', 250, 214);
    c.strokeStyle = '#F4F4EE'; c.lineWidth = 6; c.setLineDash([36, 28]); c.beginPath(); c.moveTo(60, 140); c.lineTo(1250, 140); c.stroke(); c.setLineDash([]);
  } },
  /** vitrine: glazen kap op een houten voet met een envelop erin */
  vitrine: { w: 460, hp: 600, f: (c) => {
    ink(c, new Path2D('M60 560 L400 560 L380 300 L80 300Z'), '#8A5A33', 11);
    ink(c, new Path2D('M60 300 L400 300 L400 280 L60 280Z'), '#A87040', 9);
    c.save(); c.rotate(-0.06); ink(c, new Path2D('M110 170 L350 190 L344 266 L104 246Z'), '#F6EBCB', 8); c.strokeStyle = '#2F6FB0'; c.lineWidth = 6; c.beginPath(); c.moveTo(130, 210); c.bezierCurveTo(160, 190, 180, 236, 214, 210); c.stroke(); c.restore();
    ink(c, new Path2D('M60 280 L60 70 L400 70 L400 280Z'), 'rgba(190,230,255,.28)', 12);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 12; c.beginPath(); c.moveTo(100, 250); c.lineTo(150, 100); c.stroke();
  } },
  /** stapeltje rekeningen met rode kop */
  rekening: { w: 360, hp: 300, f: (c) => {
    for (let i = 0; i < 3; i++) { c.save(); c.translate(180, 250 - i * 14); c.rotate((i - 1) * 0.1); ink(c, new Path2D('M-110 -190 L110 -190 L110 0 L-110 0Z'), '#FFFBEF', 9); ink(c, new Path2D('M-110 -190 L110 -190 L110 -146 L-110 -146Z'), '#C43A31', 9); c.restore(); }
    c.fillStyle = '#FFF'; c.font = `46px ${DIK}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BILLS', 180, 100);
    c.strokeStyle = '#8E7F78'; c.lineWidth = 7; for (const y of [150, 184, 218]) { c.beginPath(); c.moveTo(100, y); c.lineTo(260, y); c.stroke(); }
  } },
};
for (const k of Object.keys(TEKEN4) as (keyof typeof TEKEN4)[]) (TEKEN as any)[k] = TEKEN4[k];

// ---------- Cubacrisis / onderzeeer (Phoxy): torpedo, luik, buizen, meter, noodlamp, duikboot, dieptebom ----------
const trefoil = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  c.fillStyle = INKT;
  for (let k = 0; k < 3; k++) { const a = (k * 2 * Math.PI) / 3 - Math.PI / 2; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a - Math.PI / 6, a + Math.PI / 6); c.closePath(); c.fill(); }
  c.beginPath(); c.arc(x, y, r * 0.2, 0, 7); c.fill();
};
const TEKEN5: Record<string, Teken> = {
  /** torpedo van opzij, kernkop (geel met stralingsteken) links */
  torpedo: { w: 760, hp: 250, f: (c) => {
    ink(c, new Path2D('M150 60 L610 60 L610 190 L150 190Z'), '#8E9AA6', 10);
    ink(c, new Path2D('M150 60 Q20 60 20 125 Q20 190 150 190Z'), '#F2C94C', 10);
    trefoil(c, 92, 125, 36);
    for (const x of [300, 450]) ink(c, new Path2D(`M${x} 60 L${x + 34} 60 L${x + 34} 190 L${x} 190Z`), '#C43A31', 8);
    ink(c, new Path2D('M610 84 L722 96 L740 125 L722 154 L610 166Z'), '#6F7A85', 9);
    ink(c, new Path2D('M630 60 L690 8 L716 60Z'), '#59636D', 8);
    ink(c, new Path2D('M630 190 L690 242 L716 190Z'), '#59636D', 8);
  } },
  /** rond stalen torpedoluik met groot rood handwiel */
  torpedobuis: { w: 460, hp: 460, f: (c) => {
    c.beginPath(); c.arc(230, 230, 214, 0, 7); c.fillStyle = '#56626C'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 12; c.stroke();
    c.beginPath(); c.arc(230, 230, 168, 0, 7); c.fillStyle = '#7B8894'; c.fill(); c.lineWidth = 9; c.stroke();
    c.fillStyle = '#C9CED4'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.arc(230 + Math.cos(a) * 192, 230 + Math.sin(a) * 192, 9, 0, 7); c.fill(); }
    c.strokeStyle = INKT; c.lineWidth = 30; c.beginPath(); c.arc(230, 230, 88, 0, 7); c.stroke();
    c.strokeStyle = '#C43A31'; c.lineWidth = 16; c.beginPath(); c.arc(230, 230, 88, 0, 7); c.stroke();
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI + 0.3; for (const [w, k] of [[30, INKT], [16, '#C43A31']] as [number, string][]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(230 - Math.cos(a) * 88, 230 - Math.sin(a) * 88); c.lineTo(230 + Math.cos(a) * 88, 230 + Math.sin(a) * 88); c.stroke(); } }
    c.beginPath(); c.arc(230, 230, 24, 0, 7); c.fillStyle = '#C9CED4'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 8; c.stroke();
  } },
  /** muur met buizen, flenzen en ventielwielen */
  buizen: { w: 900, hp: 520, f: (c) => {
    const kl = ['#9BA5AE', '#B88A4A', '#8A949D', '#9BA5AE'];
    [50, 160, 285, 410].forEach((y, i) => {
      ink(c, new Path2D(`M0 ${y} L900 ${y} L900 ${y + 56} L0 ${y + 56}Z`), kl[i], 9);
      for (const x of [150, 470, 760]) ink(c, new Path2D(`M${x} ${y - 12} L${x + 30} ${y - 12} L${x + 30} ${y + 68} L${x} ${y + 68}Z`), '#59636D', 8);
    });
    for (const [x, y] of [[300, 120], [620, 250], [210, 360]] as [number, number][]) {
      c.strokeStyle = INKT; c.lineWidth = 22; c.beginPath(); c.arc(x, y, 36, 0, 7); c.stroke(); c.strokeStyle = '#C43A31'; c.lineWidth = 11; c.stroke();
      c.strokeStyle = INKT; c.lineWidth = 12; c.beginPath(); c.moveTo(x - 36, y); c.lineTo(x + 36, y); c.moveTo(x, y - 36); c.lineTo(x, y + 36); c.stroke();
    }
  } },
  /** meter; titel 'heet' = naald in het rood */
  meter: { w: 300, hp: 300, f: (c, o) => {
    c.beginPath(); c.arc(150, 150, 136, 0, 7); c.fillStyle = '#EDEAE0'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 14; c.stroke();
    c.strokeStyle = '#C43A31'; c.lineWidth = 16; c.beginPath(); c.arc(150, 150, 100, Math.PI * 0.05, Math.PI * 0.45); c.stroke();
    c.strokeStyle = INKT; c.lineWidth = 5; for (let i = 0; i < 9; i++) { const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5; c.beginPath(); c.moveTo(150 + Math.cos(a) * 112, 150 + Math.sin(a) * 112); c.lineTo(150 + Math.cos(a) * 128, 150 + Math.sin(a) * 128); c.stroke(); }
    const a = o.titel === 'heet' ? Math.PI * 0.3 : Math.PI * 1.2; c.lineWidth = 9; c.beginPath(); c.moveTo(150, 150); c.lineTo(150 + Math.cos(a) * 96, 150 + Math.sin(a) * 96); c.stroke();
    c.beginPath(); c.arc(150, 150, 14, 0, 7); c.fillStyle = INKT; c.fill();
  } },
  /** rode noodlamp in een kooi, met gloed */
  noodlamp: { w: 220, hp: 300, f: (c) => {
    const g = c.createRadialGradient(110, 150, 10, 110, 150, 108); g.addColorStop(0, 'rgba(255,60,40,.75)'); g.addColorStop(1, 'rgba(255,60,40,0)');
    c.fillStyle = g; c.fillRect(0, 40, 220, 220);
    ink(c, new Path2D('M80 20 L140 20 L140 70 L80 70Z'), '#59636D', 8);
    c.beginPath(); c.ellipse(110, 150, 48, 62, 0, 0, 7); c.fillStyle = '#E8392E'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 9; c.stroke();
    c.lineWidth = 6; for (const x of [80, 110, 140]) { c.beginPath(); c.moveTo(x, 94); c.lineTo(x, 208); c.stroke(); }
    ink(c, new Path2D('M78 208 L142 208 L142 232 L78 232Z'), '#59636D', 8);
  } },
  /** onderzeeër aan de oppervlakte, van opzij, met schuim */
  duikboot: { w: 1000, hp: 330, f: (c) => {
    ink(c, new Path2D('M40 226 Q40 176 120 176 L880 176 Q960 176 960 226 Q960 276 880 284 L120 284 Q40 276 40 226Z'), '#3A4753', 10);
    ink(c, new Path2D('M410 176 L436 96 L596 96 L626 176Z'), '#2F3A44', 10);
    c.strokeStyle = INKT; c.lineWidth = 9; c.beginPath(); c.moveTo(500, 96); c.lineTo(500, 40); c.lineTo(540, 40); c.stroke();
    c.fillStyle = '#F4F8FA'; c.fillRect(468, 120, 20, 28);
    c.strokeStyle = '#8A949D'; c.lineWidth = 6; c.beginPath(); c.moveTo(130, 200); c.lineTo(880, 200); c.stroke();
    c.fillStyle = '#F4FBFF'; for (const [x, y, r] of [[60, 296, 30], [180, 306, 26], [300, 300, 34], [440, 308, 28], [600, 300, 34], [740, 308, 28], [880, 298, 32], [950, 292, 24]] as [number, number, number][]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = INKT; c.lineWidth = 5; c.stroke(); }
  } },
  /** dieptebom (oefenlading): ton met banden */
  dieptebom: { w: 200, hp: 270, f: (c) => {
    ink(c, new Path2D('M30 44 L170 44 L182 124 L170 236 L30 236 L18 124Z'), '#4F5B66', 10);
    for (const y of [80, 150, 206]) ink(c, new Path2D(`M22 ${y} L178 ${y} L178 ${y + 16} L22 ${y + 16}Z`), '#2B3138', 6);
    ink(c, new Path2D('M80 20 L120 20 L120 44 L80 44Z'), '#C43A31', 7);
  } },
  /** scheepsbel aan een beugel met touw (Titanic-uitkijk) */
  bel: { w: 300, hp: 440, f: (c) => {
    ink(c, new Path2D('M40 20 L260 20 L260 48 L40 48Z'), '#5A4026', 9);
    ink(c, new Path2D('M146 48 L154 48 L154 110 L146 110Z'), '#3A3F47', 6);
    ink(c, new Path2D('M150 100 C70 100 52 190 40 290 L20 320 L280 320 L260 290 C248 190 230 100 150 100Z'), '#E2B13F', 10);
    ink(c, new Path2D('M60 300 L240 300 L246 322 L54 322Z'), '#C48F2A', 7);
    c.beginPath(); c.arc(150, 346, 20, 0, 7); c.fillStyle = '#3A3F47'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 7; c.stroke();
    c.strokeStyle = '#F2D681'; c.lineWidth = 8; c.beginPath(); c.moveTo(98, 150); c.quadraticCurveTo(80, 220, 74, 280); c.stroke();
    c.strokeStyle = '#B8A27A'; c.lineWidth = 12; c.beginPath(); c.moveTo(150, 346); c.lineTo(150, 430); c.stroke();
  } },
  /** wandkastje met glazen deur: verrekijker erin, hangslot ervoor (kleur = hout) */
  kastje: { w: 420, hp: 560, f: (c, o) => {
    ink(c, new Path2D('M20 20 L400 20 L400 540 L20 540Z'), o.kleur ?? '#8A5A33', 14);
    ink(c, new Path2D('M60 60 L360 60 L360 500 L60 500Z'), '#A9CBE0', 10);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(80, 70); c.lineTo(150, 70); c.lineTo(80, 200); c.fill();
    c.beginPath(); c.moveTo(210, 60); c.lineTo(210, 500); c.strokeStyle = INKT; c.lineWidth = 8; c.stroke();
    for (const x of [120, 190]) { ink(c, new Path2D(`M${x} 170 L${x + 44} 170 L${x + 44} 330 L${x} 330Z`), '#2E3640', 8); ink(c, new Path2D(`M${x - 4} 320 L${x + 48} 320 L${x + 48} 352 L${x - 4} 352Z`), '#1B2229', 7); c.beginPath(); c.arc(x + 22, 352, 20, 0, 7); c.fillStyle = '#6FA8C8'; c.fill(); c.stroke(); }
    ink(c, new Path2D('M130 258 L205 258 L205 276 L130 276Z'), '#1B2229', 6);
    ink(c, new Path2D('M184 300 L236 300 L236 360 L184 360Z'), '#E2B13F', 9);
    c.strokeStyle = INKT; c.lineWidth = 11; c.beginPath(); c.arc(210, 300, 24, Math.PI, 0); c.stroke();
    c.fillStyle = INKT; c.beginPath(); c.arc(210, 330, 7, 0, 7); c.fill();
  } },
  /** grote koperen sleutel (rol draait hem) */
  sleutel: { w: 380, hp: 190, f: (c) => {
    c.beginPath(); c.arc(70, 96, 58, 0, 7); c.fillStyle = '#E2B13F'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(70, 96, 24, 0, 7); c.fillStyle = '#2B3350'; c.fill(); c.stroke();
    ink(c, new Path2D('M122 82 L350 82 L350 112 L122 112Z'), '#E2B13F', 9);
    ink(c, new Path2D('M296 112 L330 112 L330 160 L296 160Z'), '#E2B13F', 9);
    ink(c, new Path2D('M246 112 L276 112 L276 146 L246 146Z'), '#E2B13F', 9);
    c.strokeStyle = '#FFF0B8'; c.lineWidth = 6; c.beginPath(); c.moveTo(140, 90); c.lineTo(330, 90); c.stroke();
  } },
  /** Titanic van opzij: zwarte romp, vier schoorstenen, verlichte ramen */
  titanic: { w: 1400, hp: 380, f: (c) => {
    ink(c, new Path2D('M30 250 L1370 250 L1300 340 L120 340Z'), '#1C2236', 10);
    ink(c, new Path2D('M30 250 L1370 250 L1366 266 L34 266Z'), '#C9352E', 6);
    ink(c, new Path2D('M170 160 L1230 160 L1250 250 L150 250Z'), '#EDE6D6', 10);
    c.fillStyle = '#FFD98A'; for (let i = 0; i < 24; i++) c.fillRect(190 + i * 42, 184, 16, 20);
    for (let i = 0; i < 28; i++) { c.beginPath(); c.arc(110 + i * 46, 300, 7, 0, 7); c.fillStyle = '#FFD98A'; c.fill(); }
    for (let i = 0; i < 4; i++) { const x = 330 + i * 190; ink(c, new Path2D(`M${x} 160 L${x + 80} 160 L${x + 76} 40 L${x + 4} 40Z`), '#E5A33A', 9); ink(c, new Path2D(`M${x + 4} 40 L${x + 76} 40 L${x + 76} 16 L${x + 4} 16Z`), '#1E2230', 8); }
    ink(c, new Path2D('M1230 250 L1370 250 L1300 170 L1250 170Z'), '#1C2236', 8);
    c.strokeStyle = INKT; c.lineWidth = 7; c.beginPath(); c.moveTo(1180, 160); c.lineTo(1180, 60); c.moveTo(250, 160); c.lineTo(250, 70); c.stroke();
  } },
  /** wit schuim van brekende golven (aan de voet van een ijsberg) */
  schuim: { w: 400, hp: 140, f: (c) => {
    c.fillStyle = '#F4FBFF'; c.strokeStyle = INKT; c.lineWidth = 8;
    for (const [x, y, r] of [[60, 100, 44], [130, 82, 58], [210, 90, 62], [290, 84, 54], [350, 104, 40], [170, 112, 40], [250, 116, 40]] as [number, number, number][]) { c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.lineTo(x + r, 126); c.lineTo(x - r, 126); c.closePath(); c.fill(); }
    c.strokeStyle = INKT; c.lineWidth = 8; c.beginPath(); c.moveTo(14, 126); c.lineTo(390, 126); c.stroke();
  } },
  /** radiotelegram: papierstrook met drie regels (lijnen), onthul = aantal regels */
  telegram: { w: 520, hp: 420, f: (c, o) => {
    ink(c, new Path2D('M20 20 L500 20 L500 400 L20 400Z'), '#F3EAD0', 12);
    c.fillStyle = '#C9352E'; c.fillRect(20, 20, 480, 56); c.fillStyle = '#FFF6E0'; c.textAlign = 'center'; c.font = `46px ${DIK}`; c.fillText(o.titel ?? 'ICE WARNING', 260, 62);
    c.textAlign = 'left'; c.fillStyle = '#26304C'; c.font = `50px ${DIK}`; (o.lijnen ?? []).forEach((t, i) => { if ((o.n ?? 99) > i) c.fillText(t, 50, 150 + i * 90); });
  } },
};
for (const k of Object.keys(TEKEN5)) (TEKEN as any)[k] = TEKEN5[k];


export type PropSpec = {
  type: (typeof PROPS)[number];
  pos: any; h?: any; rol?: any; kleur?: string; kleur2?: string; schaal?: any; lijnen?: string[]; titel?: string; onthul?: any;
  /** herhaal n keer met faseverschil (alleen bij anim stijg/cirkel/fonkel) */
  herhaal?: number;
  anim?: 'stijg' | 'val' | 'zweef' | 'cirkel' | 'fonkel' | 'puls' | 'draai' | 'drijf';
  /** stijg/val: afstand; cirkel: straal; zweef: amplitude */
  sterkte?: number;
  van?: number; tot?: number;
};

const bordMet = (p: PropSpec, f: number, n: number, pos: V3, h: number, rol: number, sleutel: string) => {
  const t = TEKEN[p.type as keyof typeof TEKEN];
  const nn = p.onthul !== undefined ? Math.floor(val(p.onthul, f, n)) : undefined;
  const o: Opt = { kleur: p.kleur, kleur2: p.kleur2, lijnen: p.lijnen, titel: p.titel, n: nn };
  const naam = `${p.type}|${p.kleur}|${p.kleur2}|${p.titel}|${p.lijnen?.join('/')}|${nn}`;
  return <Bord key={sleutel} naam={naam} w={t.w} hp={t.hp} f={(c) => t.f(c, o)} pos={pos} h={h} rol={rol} />;
};

/** Eén prop uit video.json, op frame f van een shot van n frames. */
export const Prop3D = ({ p, f, n, sleutel }: { p: PropSpec; f: number; n: number; sleutel: string }) => {
  const pos = val(p.pos, f, n) as V3, h = val(p.h ?? 0.5, f, n) as number, rol = val(p.rol ?? 0, f, n) as number;
  if (p.type === 'doos') return <Vorm key={sleutel} geo={DOOS} kleur={p.kleur ?? '#B88B5A'} pos={pos} schaal={val(p.schaal ?? [1, 1, 1], f, n)} dikte={p.h === 0 ? 0 : 0.04} />;
  if (p.type === 'paal') return <Vorm key={sleutel} geo={PAAL(0.06, 1)} kleur={p.kleur ?? '#6B4A2B'} pos={pos} />;
  const k = p.herhaal ?? 1;
  if (!p.anim || k === 1 && !['stijg', 'val', 'cirkel', 'fonkel'].includes(p.anim))
    return bordMet(p, f, n, p.anim === 'zweef' ? [pos[0] + Math.sin(f * 0.07) * (p.sterkte ?? 0.1), pos[1], pos[2]] : p.anim === 'drijf' ? [pos[0] + f * (p.sterkte ?? 0.012), pos[1] + Math.sin(f * 0.05) * 0.04, pos[2]] : pos, p.anim === 'puls' ? h * (1 + Math.sin(f * 0.4) * 0.08) : h, p.anim === 'draai' ? rol + f * 0.1 : p.anim === 'zweef' ? rol + Math.sin(f * 0.1) * 0.15 : rol, sleutel);
  return (
    <>
      {Array.from({ length: k }, (_, i) => {
        const q = (f * 0.03 + i / k) % 1;
        if (p.anim === 'stijg') return bordMet(p, f, n, [pos[0] + Math.sin(q * 6 + i) * 0.12, pos[1] + q * (p.sterkte ?? 1), pos[2]], h * (1 + q * 1.0), rol, `${sleutel}${i}`);
        if (p.anim === 'val') return bordMet(p, f, n, [pos[0] + Math.sin(i * 2) * 0.15, pos[1] - q * (p.sterkte ?? 1), pos[2]], h, rol, `${sleutel}${i}`);
        if (p.anim === 'cirkel') return bordMet(p, f, n, [pos[0] + Math.cos(f * 0.15 + i * 1.3) * (p.sterkte ?? 0.7), pos[1] + Math.sin(f * 0.15 + i * 1.3) * (p.sterkte ?? 0.7) * 0.7, pos[2]], h * (1 + ((f + i * 4) % 10) / 10 * 0.8), f * 0.05, `${sleutel}${i}`);
        return bordMet(p, f, n, [pos[0] + i * 0.35, pos[1] + ((f * 0.04 + i * 0.3) % 0.5), pos[2]], h * (1 + ((f + i * 5) % 12) / 12 * 0.9), rol, `${sleutel}${i}`);
      })}
    </>
  );
};
