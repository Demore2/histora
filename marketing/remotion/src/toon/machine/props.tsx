import { DIK } from '../SchepenProef';
import { Bord, DOOS, PAAL, Vorm, type V3 } from '../wereld';
import { PROPS } from './catalogus';
import { val } from './hulp';

/** Voorwerpen als getekend bord in de 3D-wereld (uit Loopgraaf). Eén tekening per type + kleurvariant, gedeeld over alle frames. */
const INKT = '#2B1A1C';
const ink = (c: CanvasRenderingContext2D, p: Path2D, kl: string, w = 9) => { c.fillStyle = kl; c.fill(p); c.strokeStyle = INKT; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p); };
type Opt = { kleur?: string; kleur2?: string; lijnen?: string[]; titel?: string; n?: number };
type Teken = { w: number; hp: number; f: (c: CanvasRenderingContext2D, o: Opt) => void };
const wolk = (kl: string, kl2: string) => (c: CanvasRenderingContext2D) => { for (const [x, y, r, k] of [[70, 150, 52, kl2], [190, 150, 52, kl2], [100, 100, 60, kl2], [160, 96, 62, kl2], [130, 150, 66, kl2], [66, 146, 46, kl], [186, 146, 46, kl], [96, 98, 54, kl], [156, 94, 56, kl], [126, 146, 60, kl]] as [number, number, number, string][]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = k; c.fill(); } };

const TEKEN: Record<Exclude<(typeof PROPS)[number], 'doos' | 'paal'>, Teken> = {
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
