import { Ln, Vl, ov, rect, serif, ORANJE, ACCENT, ez, ROOM } from './kern';

/**
 * Props in stijl B (herbruikbaar). Alles staat met het midden (of de onderkant) op (0,0), in eigen eenheden; schaal via transform.
 * Respect: geen gore; alleen kleur voor Phoxy en het accent (ACCENT, ph).
 */
export const Laars = ({ rol = 0 }: { rol?: number }) => (
  <g transform={`rotate(${rol})`}>
    <Vl d="M-40 -150 H40 V-30 Q110 -30 120 20 Q120 50 90 50 H-60 Q-70 50 -60 20Z" f="#3A2418" dx={-14} />
    <Ln d="M-40 -110 H40 M-40 -80 H40" w={5} c="#E8D8B0" />
  </g>
);
export const Sok = ({ kleur = '#E9E2C8', rol = 0 }: { kleur?: string; rol?: number }) => (
  <g transform={`rotate(${rol})`}>
    <Vl d="M-34 -120 H34 V-20 Q90 -20 96 22 Q96 46 66 46 H-40 Q-62 46 -52 14 Q-34 -6 -34 -30Z" f={kleur} dx={-10} />
    <Ln d="M-34 -96 H34" w={6} />
  </g>
);
export const Blik = () => (
  <g>
    <Vl d={rect(-120, -110, 240, 220, 14)} f="#E8E2D0" dx={-14} />
    <Vl d={rect(-120, -110, 240, 40, 10)} f="#9A9484" w={7} dx={-6} />
    <Vl d="M-60 0 Q-10 -40 50 -6 L86 -34 L82 30 L50 10 Q-10 40 -60 0Z" f="#FFFFFF" w={7} flat />
  </g>
);
export const Deksel = () => <Vl d={ov(0, 0, 120, 26)} f="#9A9484" w={8} dx={-8} />;
export const Doos = ({ b = 300, h = 160 }: { b?: number; h?: number }) => (
  <g>
    <Vl d={rect(-b / 2, -h, b, h, 8)} f="#B88B5A" dx={-16} />
    <Ln d={`M${-b / 2} ${-h * 0.5} H${b / 2}`} w={6} c="#4A3322" />
  </g>
);
export const Kruis = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <Vl d={rect(-130, -130, 260, 260, 6)} f="#F4F0E4" w={8} dx={-10} />
    <Vl d="M-30 -90 h60 v60 h60 v60 h-60 v60 h-60 v-60 h-60 v-60 h60Z" f="#D8342F" w={0} flat ph />
  </g>
);
export const Wolkje = ({ f, kleur = '#B9B49C', groen = false, s = 1 }: { f: number; kleur?: string; groen?: boolean; s?: number }) => (
  <g transform={`scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const q = ((f + i * 14) % 42) / 42;
      return <Vl key={i} d={ov(Math.sin(f / 8 + i) * 18, -q * 160 - 30, 34 + q * 26, 28 + q * 20)} f={groen ? '#C9D08A' : kleur} w={6} dx={-6} flat op={1 - q * 0.8} />;
    })}
  </g>
);
export const Druppel = ({ f, off = 0 }: { f: number; off?: number }) => {
  const q = ((f + off) % 24) / 24;
  return <Vl d={`M0 ${-26 + q * 120} q-14 28 0 36 q14 -8 0 -36Z`} f="#D9E4EE" w={5} flat op={1 - q * 0.6} />;
};
export const Ster = ({ f, s = 1, off = 0 }: { f: number; s?: number; off?: number }) => {
  const k = 0.7 + 0.3 * Math.sin(f / 3 + off), r = 24 * s * k;
  return <Vl d={`M0 ${-r * 1.8} L${r * 0.45} ${-r * 0.45} L${r * 1.8} 0 L${r * 0.45} ${r * 0.45} L0 ${r * 1.8} L${-r * 0.45} ${r * 0.45} L${-r * 1.8} 0 L${-r * 0.45} ${-r * 0.45}Z`} f={ACCENT} ph w={5} dx={-3} flat />;
};
/** grote opgezwollen voet (s07) — bleek, onschuldig getekend */
export const GrootVoet = ({ zwel = 1, wiebel = 0 }: { zwel?: number; wiebel?: number }) => (
  <g transform={`rotate(${wiebel}) scale(${0.7 + 0.3 * zwel})`}>
    <Vl d="M-150 -40 Q-190 -320 -60 -420 Q120 -480 190 -300 Q230 -100 150 40 Q0 120 -150 -40Z" f="#C9D6E4" dx={-26} dy={-14} />
    {[[-110, -480, 46], [-30, -520, 48], [56, -520, 44], [130, -484, 40], [190, -420, 32]].map(([x, y, r], i) => <Vl key={i} d={ov(x, y + 40, r, r * 1.05)} f="#C9D6E4" w={8} dx={-8} />)}
    <Ln d="M-60 -200 Q-10 -150 60 -190" w={9} />
  </g>
);
export const Pakket = () => (
  <g>
    <Vl d={rect(-110, -80, 220, 160, 8)} f="#C7A77A" dx={-14} />
    <Ln d="M0 -80 V80 M-110 0 H110" w={8} c="#6A4A2A" />
    <Vl d={ov(0, 0, 22, 18)} f="#F4EEDA" w={6} flat />
  </g>
);
export const Bord = ({ f, regels }: { f: number; regels: string[] }) => (
  <g>
    <Ln d="M-190 160 V430 M190 160 V430" w={22} c="#6A4A2A" />
    <Vl d={rect(-330, -150, 660, 340, 14)} f="#4A5A44" w={12} dx={-16} />
    <text x={0} y={-60} textAnchor="middle" fontFamily={serif} fontSize={78} fill="#F2EBD4" stroke="#2A1D14" strokeWidth={0} letterSpacing={6}>RULES</text>
    {regels.map((r, i) => {
      const q = ez(f, 6 + i * 22, 22 + i * 22);
      return <text key={i} x={-280} y={20 + i * 64} fontFamily={serif} fontSize={46} fill="#F2EBD4" opacity={q} clipPath="none">{r}</text>;
    })}
  </g>
);
export const Stempel = ({ tekst, q = 1 }: { tekst: string; q?: number }) => (
  <g transform={`rotate(-6) scale(${0.7 + 0.3 * q})`} opacity={q}>
    <path d={rect(-380, -90, 760, 180, 10)} fill="none" stroke={ACCENT} strokeWidth={14} />
    <text x={0} y={42} textAnchor="middle" fontFamily={serif} fontSize={120} fill={ACCENT} letterSpacing={6}>{tekst}</text>
  </g>
);
export const Brief = ({ regels }: { regels: string[] }) => (
  <g>
    <Vl d={rect(-250, -380, 500, 760, 8)} f="#F6F0DC" dx={-18} />
    {regels.map((r, i) => <text key={i} x={0} y={-230 + i * 120} textAnchor="middle" fontFamily={serif} fontSize={100} fill="#2A1D14">{r}</text>)}
    <Vl d="M0 80 C-90 0 -150 90 0 200 C150 90 90 0 0 80Z" f={ACCENT} ph w={7} dx={-6} flat />
  </g>
);
export const Vlam = ({ f, s = 1 }: { f: number; s?: number }) => (
  <g transform={`scale(${s * (1 + Math.sin(f / 3) * 0.06)})`}>
    <Vl d="M0 0 C-60 -40 -50 -120 -10 -170 C-6 -120 20 -110 30 -150 C70 -90 60 -30 0 0Z" f="#F2D68A" w={7} dx={-5} flat />
  </g>
);
export const Kaartje = ({ href, tekst }: { href: string; tekst: string }) => (
  <g transform="rotate(-3)">
    <Vl d={rect(-250, -190, 500, 400, 6)} f="#F6F0DC" dx={-14} />
    <image href={href} x={-228} y={-170} width={456} height={260} preserveAspectRatio="xMidYMid slice" style={{ filter: 'sepia(1) contrast(1.05)' }} />
    <rect x={-228} y={-170} width={456} height={260} fill="none" stroke="#2A1D14" strokeWidth={5} />
    <text x={0} y={162} textAnchor="middle" fontFamily={serif} fontSize={40} fill="#2A1D14" letterSpacing={1}>{tekst}</text>
  </g>
);
export const Waslijn = ({ f }: { f: number }) => (
  <g>
    <Ln d="M-380 0 Q0 60 380 0" w={7} />
    {[-250, 0, 250].map((x, i) => (
      <g key={i} transform={`translate(${x} ${i === 1 ? 40 : 18}) rotate(${Math.sin(f / 12 + i) * 3})`}>
        <Sok kleur="#B9B49C" />
        <g transform="translate(0 70)"><Druppel f={f} off={i * 8} /></g>
      </g>
    ))}
  </g>
);
export { ORANJE, ROOM };
