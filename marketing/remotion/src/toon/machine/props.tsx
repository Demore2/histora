import { DIK } from '../SchepenProef';
import { Bord, DOOS, PAAL, Vorm, type V3 } from '../wereld';
import { PROPS } from './catalogus';
import { val } from './hulp';

const NIEUW = { slede: 1, beeld: 1, golf: 1, plons: 1, pyramide: 1, schildering: 1, bak: 1 };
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
  damp: { w: 240, hp: 220, f: (c) => { for (const [x, y, r] of [[70, 150, 46], [140, 150, 42], [105, 100, 52], [100, 170, 44]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#F4F7FA'; c.fill(); } } },
  druppel: { w: 64, hp: 112, f: (c) => ink(c, new Path2D('M32 4 C50 40 60 54 60 76 C60 96 48 108 32 108 C16 108 4 96 4 76 C4 54 14 40 32 4Z'), '#8FD8F5', 6) },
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

export type PropSpec = {
  type: (typeof PROPS)[number];
  pos: any; h?: any; rol?: any; kleur?: string; kleur2?: string; schaal?: any; lijnen?: string[]; titel?: string; onthul?: any;
  /** herhaal n keer met faseverschil (alleen bij anim stijg/cirkel/fonkel) */
  herhaal?: number;
  anim?: 'stijg' | 'val' | 'zweef' | 'cirkel' | 'fonkel' | 'puls' | 'draai';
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
    return bordMet(p, f, n, p.anim === 'zweef' ? [pos[0] + Math.sin(f * 0.07) * (p.sterkte ?? 0.1), pos[1], pos[2]] : pos, p.anim === 'puls' ? h * (1 + Math.sin(f * 0.4) * 0.08) : h, p.anim === 'draai' ? rol + f * 0.1 : p.anim === 'zweef' ? rol + Math.sin(f * 0.1) * 0.15 : rol, sleutel);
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
