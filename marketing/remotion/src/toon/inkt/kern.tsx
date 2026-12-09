import { createContext, useContext, useId, type ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont as loadSerif } from '@remotion/google-fonts/EBGaramond';

/**
 * Stijl B "inkt & oud papier" (gekozen door de eigenaar, 10 dec 2026): herbruikbare kern voor alle 2D-video's.
 * Alles is SVG in een 1080x1920-kader. Kleuren van gewone vlakken worden automatisch sepia (op helderheid);
 * alleen vlakken met ph=true (Phoxy + accent) houden hun echte kleur.
 * Gebruik: <InktKader f={frame}> ...scene... </InktKader>, daarbinnen Vl / Ln / Buis / ov.
 * Onderdelen: phoxy.tsx (gids), mensen.tsx (soldaat e.d.), decor.tsx (loopgraaf, kamer, buiten), props.tsx (laars, sok, blik ...).
 */
export const serif = loadSerif('italic', { weights: ['700'] }).fontFamily;
export const ORANJE = '#E8743B', ROOM = '#FFF1DC', BLAUW = '#0EA5E9', POOT = '#4A2C22', INKT = '#2B1A1C', ACCENT = '#EE7A3E';
export const PAPIER = '#E9DBB8', LIJN = '#2A1D14';

export const rnd = (k: number, s: number) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
export const klem = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ez = (f: number, a: number, b: number, e: (t: number) => number = Easing.inOut(Easing.quad)) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const lerp = (a: number, b: number, q: number) => a + (b - a) * q;
/** ellips als pad (r in radialen) */
export const ov = (x: number, y: number, rx: number, ry: number, r = 0) => {
  const c = Math.cos(r), s = Math.sin(r), ax = x + rx * c, ay = y + rx * s, bx = x - rx * c, by = y - rx * s;
  return `M${bx} ${by}A${rx} ${ry} ${(r * 180) / Math.PI} 1 0 ${ax} ${ay}A${rx} ${ry} ${(r * 180) / Math.PI} 1 0 ${bx} ${by}Z`;
};
/** rechthoek met afgeronde hoeken als pad */
export const rect = (x: number, y: number, w: number, h: number, r = 0) => (r <= 0 ? `M${x} ${y}h${w}v${h}h${-w}Z` : `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}Z`);

const hex2 = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb = (c: number[]) => `rgb(${c.map((x) => Math.round(x)).join(',')})`;
const lum = (c: number[]) => (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
const mixC = (a: number[], b: number[], q: number) => a.map((x, i) => x + (b[i] - x) * q);
/** hex -> sepia-papierkleur (donker bruin .. crème) */
export const sepia = (hex: string) => rgb(mixC([58, 40, 26], [238, 224, 192], klem((lum(hex2(hex)) - 0.05) / 0.9)));

const FCtx = createContext(0);
export const useF = () => useContext(FCtx);

/** Vlak: sepia-vulling + schaduw-arcering + trillende lijn. ph = echte kleur; flat = geen arcering. */
export const Vl = ({ d, f, w = 10, dx = -22, dy = -10, ph = false, flat = false, op = 1 }: { d: string; f: string; w?: number; dx?: number; dy?: number; ph?: boolean; flat?: boolean; op?: number }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <g opacity={op}>
      <path d={d} fill={ph ? f : sepia(f)} />
      {!flat && (
        <>
          <mask id={`m${uid}`} maskUnits="userSpaceOnUse" x={-3000} y={-3000} width={7000} height={7000}>
            <path d={d} fill="#fff" />
            <path d={d} fill="#000" transform={`translate(${dx * 0.9} ${dy * 0.9})`} />
          </mask>
          <path d={d} fill="url(#hatchB)" mask={`url(#m${uid})`} />
        </>
      )}
      {w > 0 && <path d={d} fill="none" stroke={LIJN} strokeWidth={w * 1.1} strokeLinejoin="round" />}
    </g>
  );
};
/** Lijn (wenkbrauw, bril, rimpel, plank). */
export const Ln = ({ d, w = 8, c = INKT, ph = false, op = 1, cap = 'round' }: { d: string; w?: number; c?: string; ph?: boolean; op?: number; cap?: 'round' | 'butt' }) => (
  <path d={d} fill="none" stroke={c === INKT ? LIJN : ph ? c : sepia(c)} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={op} />
);
/** Buis (arm/been): vulling + omranding. */
export const Buis = ({ d, w, c, ph = false, o = 8 }: { d: string; w: number; c: string; ph?: boolean; o?: number }) => (
  <g>
    <path d={d} fill="none" stroke={LIJN} strokeWidth={w + o * 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={ph ? c : sepia(c)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Lijn-/papier-filters; seed wisselt elke 3 frames (de inkt "kookt", beeld staat nooit stil). */
const Defs = ({ f }: { f: number }) => {
  const seed = (Math.floor(f / 3) % 5) + 1;
  return (
    <defs>
      <pattern id="hatchB" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1={0} y1={0} x2={0} y2={14} stroke={LIJN} strokeWidth={3} /></pattern>
      <filter id="wobB" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="grainB" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} seed={seed} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 1.4 -0.45" />
      </filter>
      <radialGradient id="vigB" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#5A3A1C" stopOpacity={0} /><stop offset="100%" stopColor="#5A3A1C" stopOpacity={0.62} /></radialGradient>
    </defs>
  );
};

/** Het kader: papier + trillende inktlijn + korrel + vignet. children = de scene in 1080x1920. */
export const InktKader = ({ f, children, bg = PAPIER }: { f: number; children: ReactNode; bg?: string }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <Defs f={f} />
      <FCtx.Provider value={f}><g filter="url(#wobB)">{children}</g></FCtx.Provider>
      <rect width={1080} height={1920} filter="url(#grainB)" opacity={0.55} style={{ mixBlendMode: 'multiply' }} />
      <rect width={1080} height={1920} fill="url(#vigB)" />
    </svg>
  </AbsoluteFill>
);
export { useCurrentFrame };
