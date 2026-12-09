import type { ReactNode } from 'react';
import { Ln, Vl, ez, lerp, ov, ROOM, rect } from './kern';

/**
 * Decors in stijl B (herbruikbaar), allemaal een vol 1080x1920-kader. f = frames sinds de start van de shot.
 * Greppel (loopgraaf, perspectief met zandzakken + planken + water), Kamer (muur, raam, vloer), Buiten (heuvel, zon), Papier (effen + planken).
 */
const wolk = (x: number, y: number, s: number) => `M${x - 150 * s} ${y} Q${x - 190 * s} ${y - 70 * s} ${x - 90 * s} ${y - 78 * s} Q${x - 60 * s} ${y - 150 * s} ${x + 20 * s} ${y - 100 * s} Q${x + 120 * s} ${y - 130 * s} ${x + 130 * s} ${y - 50 * s} Q${x + 190 * s} ${y - 10 * s} ${x + 120 * s} ${y}Z`;

export const Lucht = ({ f, kleur = '#D9CDAA', wolken = true }: { f: number; kleur?: string; wolken?: boolean }) => (
  <g>
    <Vl d="M-100 -100 H1180 V1300 H-100Z" f={kleur} w={0} flat />
    {wolken && [[200, 330, 1], [760, 210, 0.8], [1000, 470, 0.7]].map(([x, y, s], i) => (
      <Vl key={i} d={wolk(((x + f * (0.5 + i * 0.25) + 300) % 1600) - 300, y, s)} f="#F2EBD4" w={7} dx={-10} />
    ))}
  </g>
);

const bags = (k: number, f: number) => {
  // k = -1 links, 1 rechts; rijen zandzakken langs de wand
  const out: ReactNode[] = [];
  for (let j = 0; j < 13; j++) {
    const s = 1 - Math.pow(1 - j / 13, 1.9), s2 = 1 - Math.pow(1 - (j + 1) / 13, 1.9);
    for (let i = 0; i < 6; i++) {
      const q = (i + 0.5) / 6;
      const at = (ss: number) => {
        const xTop = lerp(k < 0 ? -200 : 1280, k < 0 ? 400 : 680, ss), yTop = lerp(300, 760, ss), yBot = lerp(1920 * 1, 800, ss);
        return [xTop, lerp(yTop, yBot, q)];
      };
      const [x1, y1] = at(s), [x2, y2] = at(s2);
      const w = Math.abs(x2 - x1) * 0.58 + 4, h = Math.abs(lerp(1920, 800, s) - lerp(300, 760, s)) / 6 * 0.45 + 2;
      out.push(<path key={`${j}${i}`} d={ov((x1 + x2) / 2, (y1 + y2) / 2 + (j % 2) * 3, w, h)} fill={(i + j) % 3 ? '#C9B98F' : '#B6A57C'} stroke="#2A1D14" strokeWidth={Math.max(3, 8 * (1 - s))} opacity={1} />);
    }
  }
  return out;
};

export const Greppel = ({ f, water = 0, lucht = '#D9CDAA' }: { f: number; water?: number; lucht?: string }) => {
  const rijen = [...Array(10)].map((_, i) => { const t = Math.pow(i / 9, 1.8), y = 800 + t * 1120; return [y, lerp(400, -180, t), lerp(680, 1260, t)]; });
  const wy = 1920 - water * 1100;
  return (
    <g>
      <Lucht f={f} kleur={lucht} />
      <Vl d="M300 790 H780 V760 Q700 700 540 706 Q380 700 300 760Z" f="#B7A981" w={6} flat />
      <Vl d="M400 800 H680 L1260 1920 H-180Z" f="#9C7F55" w={0} flat />
      {rijen.map(([y, a, b], i) => <Ln key={i} d={`M${a} ${y} L${b} ${y}`} w={5 + i * 0.5} c="#4A3322" />)}
      {[-1, 0, 1].map((k) => <Ln key={k} d={`M${540 + k * 70} 800 L${540 + k * 520} 1920`} w={4} c="#4A3322" op={0.6} />)}
      <g>{bags(-1, f)}{bags(1, f)}</g>
      <path d="M-200 300 L400 760 L400 800 L-180 1920 L-200 1920Z M1280 300 L680 760 L680 800 L1260 1920 L1280 1920Z" fill="url(#hatchB)" opacity={0.18} />
      {water > 0.01 && (
        <g>
          <path d={`M${lerp(400, -180, Math.max(0, (wy - 800) / 1120))} ${Math.max(800, wy)} L${lerp(680, 1260, Math.max(0, (wy - 800) / 1120))} ${Math.max(800, wy)} L1260 1920 L-180 1920Z`} fill="#D3CDB4" opacity={0.8} />
          {[0, 1, 2, 3].map((n) => <Ln key={n} d={`M${-100 + ((f * 2 + n * 120) % 260) - 100} ${wy + 40 + n * 90} q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} w={6} c="#5B5A42" op={0.7} />)}
          <Ln d={`M${lerp(400, -180, Math.max(0, (wy - 800) / 1120))} ${Math.max(800, wy)} L${lerp(680, 1260, Math.max(0, (wy - 800) / 1120))} ${Math.max(800, wy)}`} w={7} />
        </g>
      )}
    </g>
  );
};

export const Kamer = ({ f, vloer = '#A7865C' }: { f: number; vloer?: string }) => (
  <g>
    <Vl d="M-100 -100 H1180 V1350 H-100Z" f="#D9C8A4" w={0} flat />
    {[...Array(14)].map((_, i) => <Ln key={i} d={`M${i * 90 - 20} 0 V1350`} w={4} c="#A8946E" op={0.55} />)}
    <Vl d={rect(700, 330, 300, 420, 6)} f="#F2EBD4" w={9} dx={-10} />
    <Ln d="M850 330 V750 M700 540 H1000" w={9} />
    <Vl d="M-100 1350 H1180 V1960 H-100Z" f={vloer} w={0} flat />
    <Ln d="M-100 1350 H1180" w={9} />
    {[...Array(7)].map((_, i) => <Ln key={i} d={`M-100 ${1420 + i * 90} H1180`} w={5} c="#4A3322" op={0.8} />)}
  </g>
);

export const Buiten = ({ f }: { f: number }) => (
  <g>
    <Lucht f={f} kleur="#E0D2AA" />
    <Vl d={ov(250, 560, 150, 150)} f="#F7EAB6" w={9} dx={-12} />
    {[...Array(12)].map((_, i) => <Ln key={i} d={`M${250 + Math.cos(i / 12 * 6.283 + f / 90) * 190} ${560 + Math.sin(i / 12 * 6.283 + f / 90) * 190} L${250 + Math.cos(i / 12 * 6.283 + f / 90) * 250} ${560 + Math.sin(i / 12 * 6.283 + f / 90) * 250}`} w={10} />)}
    <Vl d="M-100 900 Q300 760 640 860 Q900 780 1180 880 V1960 H-100Z" f="#B2A874" w={9} dx={-14} />
    {[...Array(14)].map((_, i) => <Ln key={i} d={`M${i * 80 + 20} ${1450 + (i % 3) * 120} l8 -34 M${i * 80 + 20} ${1450 + (i % 3) * 120} l20 -26`} w={6} c="#5A5A38" />)}
  </g>
);

/** effen papier-achtergrond met optioneel planken (brief-shot, kaart) */
export const Papier = ({ planken = false, kleur = '#D9C8A4' }: { planken?: boolean; kleur?: string }) => (
  <g>
    <Vl d="M-100 -100 H1180 V2000 H-100Z" f={kleur} w={0} flat />
    {planken && [...Array(11)].map((_, i) => <Ln key={i} d={`M-100 ${i * 190} H1180`} w={6} c="#6A5236" op={0.7} />)}
  </g>
);

export const Ziekenzaal = ({ f }: { f: number }) => (
  <g>
    <Vl d="M-100 -100 H1180 V1350 H-100Z" f="#EFE9D6" w={0} flat />
    <Vl d="M-100 1350 H1180 V1960 H-100Z" f="#CFC6AC" w={0} flat />
    <Ln d="M-100 1350 H1180" w={9} />
    <Vl d={rect(80, 1000, 380, 300, 10)} f="#FFFFFF" dx={-12} />
    <Vl d={rect(620, 1000, 380, 300, 10)} f="#FFFFFF" dx={-12} />
    <Vl d={rect(80, 1190, 380, 120, 10)} f="#9A9484" w={8} dx={-8} />
    <Vl d={rect(620, 1190, 380, 120, 10)} f="#9A9484" w={8} dx={-8} />
  </g>
);
export { ez, ROOM };
