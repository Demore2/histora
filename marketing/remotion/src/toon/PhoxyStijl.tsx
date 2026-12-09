import { createContext, useContext, useId, type ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/LilitaOne';
import { loadFont as loadSerif } from '@remotion/google-fonts/EBGaramond';

/**
 * Stijltest Phoxy (10 dec 2026): DEZELFDE scene (tijdportaal, Theems 1858, Great Stink) in 4 stijlen.
 * Eén vector-scene (SVG); elke stijl bepaalt hoe vlak/lijn/schaduw/textuur getekend worden.
 *  A toon (inktlijn + schaduwkant, als poppetje.ts)  B inkt & oud papier  C papier-knipsel (12 fps)  D houtsnede (4 kleuren, offset)
 */
export type StijlId = 'A' | 'B' | 'C' | 'D';
export const PHOXY_DUUR = 225;
const lilita = loadFont().fontFamily;
const serif = loadSerif('italic', { weights: ['700'] }).fontFamily;

/* ---------- kleur ---------- */
const ORANJE = '#E8743B', ROOM = '#FFF1DC', BLAUW = '#0EA5E9', POOT = '#4A2C22', INKT = '#2B1A1C';
const D_INK = '#1D1A22', D_CREAM = '#F3E5C4';
const hex2 = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const rgb = (c: number[]) => `rgb(${c.map((x) => Math.round(x)).join(',')})`;
const lum = (c: number[]) => (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
const mixC = (a: number[], b: number[], q: number) => a.map((x, i) => x + (b[i] - x) * q);
const donker = (hex: string, f = 0.78) => rgb(hex2(hex).map((c, i) => c * (i === 2 ? Math.min(1, f + 0.08) : f)));
const huesat = (c: number[]) => {
  const [r, g, b] = c.map((x) => x / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d === 0) return [0, 0];
  const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(mx + mn - 1) || 1)];
};
type Kind = 'ink' | 'cream' | 'or' | 'bl' | 'mid';
const tint = (id: StijlId, hex: string, ph: boolean): { fill: string; kind: Kind } => {
  const c = hex2(hex), l = lum(c);
  if (id === 'A') return { fill: hex, kind: 'cream' };
  if (id === 'B') return { fill: ph ? hex : rgb(mixC([58, 40, 26], [238, 224, 192], Math.min(1, Math.max(0, (l - 0.05) / 0.9)))), kind: 'cream' };
  if (id === 'C') return { fill: ph ? hex : rgb(mixC(c, [243, 231, 208], 0.1)), kind: 'cream' };
  const [h, s] = huesat(c);
  let kind: Kind;
  if (s > 0.4 && (h < 42 || h > 335) && l > 0.35) kind = 'or';
  else if (s > 0.62 && h > 40 && h < 68 && l > 0.5 && l < 0.8) kind = 'or';
  else if (s > 0.35 && h > 175 && h < 255 && l > 0.3) kind = 'bl';
  else if (h > 70 && h < 170 && s > 0.15 && l < 0.6) kind = 'bl';
  else if (l < 0.32) kind = 'ink';
  else if (l > 0.78) kind = 'cream';
  else kind = 'mid';
  const fill = kind === 'ink' ? D_INK : kind === 'or' ? ORANJE : kind === 'bl' ? BLAUW : D_CREAM;
  return { fill, kind };
};

/* ---------- context ---------- */
type CtxT = { id: StijlId; layer: 'alles' | 'vlak' | 'inkt'; f: number; stap: number };
const Ctx = createContext<CtxT>({ id: 'A', layer: 'alles', f: 0, stap: 0 });
const useS = () => useContext(Ctx);
const rnd = (k: number, s: number) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const klem = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ez = (f: number, a: number, b: number, e: (t: number) => number = Easing.inOut(Easing.quad)) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
const lerp = (a: number, b: number, q: number) => a + (b - a) * q;

/** ellips als pad (r in radialen) */
const ov = (x: number, y: number, rx: number, ry: number, r = 0) => {
  const c = Math.cos(r), s = Math.sin(r), ax = x + rx * c, ay = y + rx * s, bx = x - rx * c, by = y - rx * s;
  return `M${bx} ${by}A${rx} ${ry} ${(r * 180) / Math.PI} 1 0 ${ax} ${ay}A${rx} ${ry} ${(r * 180) / Math.PI} 1 0 ${bx} ${by}Z`;
};
const ruim = { maskUnits: 'userSpaceOnUse' as const, x: -3000, y: -3000, width: 7000, height: 7000 };

/* ---------- primitieven ---------- */
/** Vlak met stijl-afhankelijke schaduw en rand. ph = Phoxy-kleuren behouden; flat = geen schaduw. */
const Vl = ({ d, f, w = 10, dx = -22, dy = -10, ph = false, flat = false, op = 1 }: { d: string; f: string; w?: number; dx?: number; dy?: number; ph?: boolean; flat?: boolean; op?: number }) => {
  const { id, layer } = useS();
  const uid = useId().replace(/:/g, '');
  const t = tint(id, f, ph);
  const sk = `translate(${dx} ${dy})`;
  if (id === 'A') {
    return (
      <g opacity={op}>
        <path d={d} fill={flat ? f : donker(f)} />
        {!flat && (
          <>
            <clipPath id={`c${uid}`}><path d={d} /></clipPath>
            <g clipPath={`url(#c${uid})`}>
              <path d={d} fill={f} transform={sk} />
              <path d={d} fill={f} transform={`translate(${2 * dx} 0)`} />
            </g>
          </>
        )}
        {w > 0 && <path d={d} fill="none" stroke={INKT} strokeWidth={w} strokeLinejoin="round" />}
      </g>
    );
  }
  if (id === 'B') {
    return (
      <g opacity={op}>
        <path d={d} fill={t.fill} />
        {!flat && (
          <>
            <mask id={`m${uid}`} {...ruim}>
              <path d={d} fill="#fff" />
              <path d={d} fill="#000" transform={`translate(${dx * 0.9} ${dy * 0.9})`} />
            </mask>
            <path d={d} fill="url(#hatchB)" mask={`url(#m${uid})`} />
          </>
        )}
        {w > 0 && <path d={d} fill="none" stroke="#2A1D14" strokeWidth={w * 1.1} strokeLinejoin="round" />}
      </g>
    );
  }
  if (id === 'C') {
    return (
      <g opacity={op}>
        <path d={d} fill="rgba(60,38,16,0.3)" transform="translate(7 11)" />
        <path d={d} fill="#FFF8E8" stroke="#FFF8E8" strokeWidth={w > 0 ? 13 : 0} strokeLinejoin="round" />
        <path d={d} fill={t.fill} stroke="rgba(70,45,20,0.16)" strokeWidth={2} />
      </g>
    );
  }
  // D: twee lagen die niet precies op elkaar vallen
  if (layer === 'vlak') return <path d={d} fill={t.fill} opacity={op} />;
  return (
    <g opacity={op}>
      {!flat && t.kind === 'mid' && <path d={d} fill="url(#hatchD2)" />}
      {!flat && Math.abs(dx) >= 15 && t.kind !== 'ink' && t.kind !== 'mid' && (
        <>
          <mask id={`m${uid}`} {...ruim}>
            <path d={d} fill="#fff" />
            <path d={d} fill="#000" transform={`translate(${dx * 0.8} ${dy * 0.8})`} />
          </mask>
          <path d={d} fill="url(#hatchD)" mask={`url(#m${uid})`} />
        </>
      )}
      {w > 0 && <path d={d} fill="none" stroke={D_INK} strokeWidth={w * 1.12} strokeLinejoin="round" />}
    </g>
  );
};

/** Lijn (wenkbrauw, bril, rimpel). */
const Ln = ({ d, w = 8, c = INKT, ph = false, op = 1, cap = 'round' }: { d: string; w?: number; c?: string; ph?: boolean; op?: number; cap?: 'round' | 'butt' }) => {
  const { id, layer } = useS();
  const t = tint(id, c, ph);
  if (id === 'D') {
    const isInk = t.kind === 'ink' || t.kind === 'mid' && lum(hex2(c)) < 0.5;
    if ((layer === 'inkt') !== isInk) return null;
    return <path d={d} fill="none" stroke={isInk ? D_INK : t.fill} strokeWidth={w * 1.1} strokeLinecap={cap} strokeLinejoin="round" opacity={op} />;
  }
  return <path d={d} fill="none" stroke={id === 'B' && c === INKT ? '#2A1D14' : t.fill} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={op} />;
};

/** Buis (arm/been): vulling + omranding in stijl. */
const Buis = ({ d, w, c, ph = false, o = 8 }: { d: string; w: number; c: string; ph?: boolean; o?: number }) => {
  const { id, layer } = useS();
  const uid = useId().replace(/:/g, '');
  const t = tint(id, c, ph);
  if (id === 'C') {
    return (
      <g>
        <path d={d} fill="none" stroke="rgba(60,38,16,0.3)" strokeWidth={w + 12} strokeLinecap="round" transform="translate(7 11)" />
        <path d={d} fill="none" stroke="#FFF8E8" strokeWidth={w + 14} strokeLinecap="round" />
        <path d={d} fill="none" stroke={t.fill} strokeWidth={w} strokeLinecap="round" />
      </g>
    );
  }
  if (id === 'D') {
    if (layer === 'vlak') return <path d={d} fill="none" stroke={t.fill} strokeWidth={w} strokeLinecap="round" />;
    return (
      <g>
        <mask id={`m${uid}`} {...ruim}>
          <rect x={-3000} y={-3000} width={7000} height={7000} fill="#fff" />
          <path d={d} fill="none" stroke="#000" strokeWidth={w} strokeLinecap="round" />
        </mask>
        <path d={d} fill="none" stroke={D_INK} strokeWidth={w + o * 2.4} strokeLinecap="round" mask={`url(#m${uid})`} />
      </g>
    );
  }
  return (
    <g>
      <path d={d} fill="none" stroke={id === 'B' ? '#2A1D14' : INKT} strokeWidth={w + o * 2} strokeLinecap="round" />
      <path d={d} fill="none" stroke={t.fill} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
};

/** Jitter per stop-motion-stap (alleen C). */
const J = ({ k, a = 3, children }: { k: number; a?: number; children: ReactNode }) => {
  const { id, stap } = useS();
  if (id !== 'C') return <g>{children}</g>;
  return <g transform={`translate(${(rnd(k, stap) - 0.5) * a * 2} ${(rnd(k + 9, stap) - 0.5) * a * 2}) rotate(${(rnd(k + 5, stap) - 0.5) * 0.7})`}>{children}</g>;
};

/* ---------- Phoxy ---------- */
export type VosPose = { ogen?: number; kijk?: [number, number]; knijp?: number; oor?: number; staart?: number; groen?: number; sjaal?: number; hoofd?: number; mond?: 'recht' | 'bah' | 'gil' | 'mies'; zwaai?: number };
const Vos = ({ p }: { p: VosPose }) => {
  const { id } = useS();
  const vacht = ORANJE, room = ROOM, poot = POOT;
  const [kx, ky] = p.kijk ?? [0, 0], open = p.ogen ?? 1, kn = p.knijp ?? 0, oor = p.oor ?? 0, g = p.groen ?? 0, zw = p.zwaai ?? 0;
  const sq = open < 0.2;
  const ledemaat = (d: string, w = 35) => <Buis d={d} w={w} c={vacht} ph o={9} />;
  const hx = lerp(-206 + zw * 14, -16, kn), hy = lerp(-372 - Math.abs(zw) * 6, -402, kn);
  const ex = lerp(-168, -176, kn), ey = lerp(-258, -352, kn);
  const linkerArm = (
    <g>
      {ledemaat(`M-72 -280 Q${ex} ${ey} ${hx} ${hy + (kn > 0.5 ? 6 : 20)}`)}
      <Vl d={ov(hx, hy, 36, 35)} f={poot} ph w={9} dx={-8} dy={-4} />
      {[[-24, -32], [0, -42], [24, -32]].map(([x, y], i) => <Vl key={i} d={ov(hx + x * (kn > 0.5 ? 0.6 : 1), hy + y * (kn > 0.5 ? 0.5 : 1), 14, 16)} f={poot} ph w={8} dx={-3} dy={-2} />)}
    </g>
  );
  const kop = 'M0 -606 C96 -606 150 -546 152 -460 L188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410 L-188 -424 L-152 -460 C-150 -546 -96 -606 0 -606Z';
  const mond =
    p.mond === 'mies' ? <Ln d="M-40 -346 Q-14 -366 0 -350 Q14 -366 40 -346" w={11} c={poot} ph /> : p.mond === 'bah' ? (
      <g>
        <Vl d="M-44 -388 Q0 -360 44 -388 Q38 -318 0 -314 Q-38 -318 -44 -388Z" f="#6B1B26" ph w={9} flat />
        <Vl d={ov(0, -334, 26, 20)} f="#EE7F7B" ph w={0} flat />
      </g>
    ) : p.mond === 'gil' ? (
      <Vl d="M-52 -394 Q0 -416 52 -394 Q66 -322 0 -314 Q-66 -322 -52 -394Z" f="#6B1B26" ph w={9} flat />
    ) : (
      <g>
        <Vl d="M-46 -390 Q0 -376 46 -390 Q40 -334 0 -332 Q-40 -334 -46 -390Z" f="#6B1B26" ph w={9} flat />
        <Vl d={ov(0, -332, 30, 18)} f="#EE7F7B" ph w={0} flat />
      </g>
    );
  return (
    <g>
      {/* staart */}
      <g transform={`rotate(${p.staart ?? 0} 60 -100)`}>
        <Vl d="M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z" f={vacht} ph />
        <Vl d="M206 -318 C226 -274 256 -236 254 -176 L250 -226 L226 -196 L200 -226 L172 -200 L168 -226 C170 -226 168 -270 206 -318Z" f={room} ph w={0} flat />
        <Ln d="M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z" w={10} />
      </g>
      {[-1, 1].map((k) => (
        <g key={k}>
          {ledemaat(`M${k * 44} -110 L${k * 46} -34`, 40)}
          <Vl d={ov(k * 52, -18, 42, 23)} f={poot} ph w={9} dx={-8} />
        </g>
      ))}
      {ledemaat('M70 -280 Q128 -230 116 -172')}
      <Vl d={ov(115, -160, 31, 29)} f={poot} ph w={9} dx={-8} dy={-4} />
      <Vl d="M-64 -342 Q-118 -200 -106 -84 Q0 -54 106 -84 Q118 -200 64 -342Z" f={vacht} ph />
      <Vl d={ov(-4, -186, 62, 92)} f={room} ph w={0} flat />
      {kn <= 0.5 && linkerArm}
      {/* hoofd */}
      <g transform={`rotate(${((p.hoofd ?? 0) * 180) / Math.PI} 0 -340)`}>
        {[-1, 1].map((k) => (
          <g key={k} transform={`rotate(${k * oor} ${k * 90} -540)`}>
            <Vl d={`M${k * 34} -580 C${k * 60} -660 ${k * 100} -712 ${k * 138} -712 C${k * 166} -670 ${k * 166} -590 ${k * 142} -500Z`} f={vacht} ph dx={-14} />
            <Vl d={`M${k * 78} -580 C${k * 92} -624 ${k * 112} -650 ${k * 128} -656 C${k * 140} -620 ${k * 138} -580 ${k * 126} -536Z`} f={room} ph w={7} dx={-6} />
            <Vl d={`M${k * 118} -690 C${k * 140} -716 ${k * 164} -690 ${k * 166} -640 L${k * 140} -650 C${k * 130} -668 ${k * 124} -680 ${k * 118} -690Z`} f={poot} ph w={0} flat />
          </g>
        ))}
        <Vl d={kop} f={vacht} ph dx={-20} dy={-12} />
        <Vl d="M-188 -424 C-130 -440 -70 -420 0 -440 C70 -420 130 -440 188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410Z" f={room} ph w={0} flat />
        <Ln d={kop} w={10} />
        <Vl d="M-30 -596 Q-22 -640 8 -646 Q4 -624 14 -616 Q30 -634 50 -628 Q38 -612 40 -594 Q4 -612 -30 -596Z" f={vacht} ph w={8} dx={-6} />
        {g > 0.05 && [-1, 1].map((k) => <Vl key={k} d={ov(k * 100, -398, 34, 22)} f="#8CCB3E" w={0} flat op={Math.min(0.9, g)} />)}
        {/* ogen en bril */}
        <g transform={`translate(${kx * 6} ${ky * 4})`}>
          {[-1, 1].map((k) => (
            <g key={k}>
              {sq ? (
                <Ln d={`M${k * 96} -498 L${k * 40} -468 L${k * 96} -440`} w={13} c={POOT} ph />
              ) : (
                <g>
                  <Vl d={ov(k * 62, -472, 35, 40 * Math.min(1.2, open))} f="#FFFEFA" ph w={7} flat />
                  <g>
                    <Vl d={ov(k * 62 + kx * 14, -470 + ky * 14, 20, 23)} f={INKT} ph w={0} flat />
                    <Vl d={ov(k * 62 + kx * 14 - 7, -479 + ky * 14, 7, 8)} f="#FFFFFF" ph w={0} flat />
                  </g>
                </g>
              )}
              <Ln d={ov(k * 62, -470, 54, 54)} w={13} c={poot} ph />
              <Ln d={`M${k * 116} -474 L${k * 150} -480`} w={13} c={poot} ph />
              <Ln d={sq ? `M${k * 30} -552 Q${k * 60} -540 ${k * 92} -566` : `M${k * 36} -548 Q${k * 62} -562 ${k * 88} -546`} w={13} c={poot} ph />
            </g>
          ))}
          <Ln d="M-10 -478 Q0 -486 10 -478" w={13} c={poot} ph />
        </g>
        {mond}
        <Ln d="M0 -410 L0 -386" w={8} />
        <Vl d={ov(0, -420, 24, 18)} f="#3A2320" ph w={8} dx={0} dy={0} flat />
        {id !== 'D' && <Vl d={ov(-6, -427, 7, 4)} f="#B89A92" ph w={0} flat />}
      </g>
      {/* sjaal */}
      <g transform={`rotate(${p.sjaal ?? 0} 60 -300)`}>
        <Vl d="M30 -300 L90 -300 L96 -172 Q66 -162 36 -172Z" f={BLAUW} ph dx={-12} />
      </g>
      <Vl d="M-104 -326 Q0 -286 104 -326 Q126 -300 106 -272 Q0 -232 -106 -272 Q-126 -300 -104 -326Z" f={BLAUW} ph dx={-18} />
      <Ln d="M-84 -296 Q-40 -276 10 -276" w={6} c="#0B6FA3" ph />
      {kn > 0.5 && linkerArm}
    </g>
  );
};

/* ---------- Victoriaans parlementslid, eigen verhoudingen per stijl ---------- */
const HP: Record<StijlId, { L: number; T: number; tw: number; hrx: number; hry: number; hatH: number; nose: number; limb: number; tot: number }> = {
  A: { L: 150, T: 230, tw: 270, hrx: 130, hry: 130, hatH: 130, nose: 36, limb: 50, tot: 760 },
  B: { L: 300, T: 300, tw: 170, hrx: 68, hry: 112, hatH: 210, nose: 72, limb: 28, tot: 1010 },
  C: { L: 200, T: 260, tw: 240, hrx: 96, hry: 98, hatH: 150, nose: 42, limb: 44, tot: 810 },
  D: { L: 260, T: 300, tw: 210, hrx: 84, hry: 100, hatH: 300, nose: 50, limb: 36, tot: 1070 },
};
export type HeerPose = { stap?: number; hanky?: number; ogen?: number; kijk?: number; hoofd?: number; bob?: number; waai?: number; traan?: number };
const Heer = ({ v, p }: { v: StijlId; p: HeerPose }) => {
  const P = HP[v], { L, T, tw, hrx, hry, hatH, nose, limb } = P;
  const hoek = v === 'C' || v === 'D';
  const sy = -(L + T), hc = sy - hry * 0.8, sw = Math.sin(p.stap ?? 0), hk = p.hanky ?? 0, kijk = p.kijk ?? 0, open = p.ogen ?? 1;
  const COAT = '#3B3F5C', BROEK = '#4E4B58', VEST = '#B8423A', HUID = '#F2C7A0', HAAR = '#CFCBC2', HOED = '#26242C', LAARS = '#2A1E1A', HANKY = '#FFFDF4';
  const coat = hoek
    ? `M${-tw / 2} ${sy} L${-tw * 0.62} ${-L * 0.3} L${tw * 0.62} ${-L * 0.3} L${tw / 2} ${sy} L0 ${sy - 16}Z`
    : `M${-tw / 2} ${sy} Q${-tw * 0.6} ${sy + T * 0.6} ${-tw * 0.64} ${-L * 0.3} L${tw * 0.64} ${-L * 0.3} Q${tw * 0.6} ${sy + T * 0.6} ${tw / 2} ${sy} Q0 ${sy - 40} ${-tw / 2} ${sy}Z`;
  const hand = { x: lerp(-tw * 0.66, -hrx * 0.5, hk), y: lerp(sy + T * 0.82, hc + hry * 0.55, hk) };
  const handArm = `M${-tw / 2 + 10} ${sy + 28} Q${-tw * 0.92} ${(sy + hand.y) / 2 + 10} ${hand.x} ${hand.y}`;
  const cx = tw * 0.68, cy = sy + T * 0.84;
  const ey = hc - hry * 0.06, oogW = hrx * 0.2, oogH = hry * 0.2 * Math.min(1.2, open);
  const kopPad = hoek
    ? `M${-hrx * 0.5} ${hc - hry} L${hrx * 0.5} ${hc - hry} L${hrx} ${hc - hry * 0.4} L${hrx} ${hc + hry * 0.5} L${hrx * 0.5} ${hc + hry} L${-hrx * 0.5} ${hc + hry} L${-hrx} ${hc + hry * 0.5} L${-hrx} ${hc - hry * 0.4}Z`
    : ov(0, hc, hrx, hry);
  const brimY = hc - hry * 0.7;
  const hoedPad = hoek ? `M${-hrx * 0.86} ${brimY} L${-hrx * 0.7} ${brimY - hatH} L${hrx * 0.7} ${brimY - hatH} L${hrx * 0.86} ${brimY}Z` : `M${-hrx * 0.9} ${brimY} L${-hrx * 0.74} ${brimY - hatH} Q0 ${brimY - hatH - 22} ${hrx * 0.74} ${brimY - hatH} L${hrx * 0.9} ${brimY}Z`;
  const waai = p.waai ?? 0;
  return (
    <g transform={`translate(0 ${p.bob ?? 0})`}>
      {/* benen */}
      {[-1, 1].map((k) => {
        const x = k * tw * 0.2 + sw * k * tw * 0.12, lift = Math.max(0, sw * k) * 26;
        return (
          <g key={k}>
            <Buis d={`M${k * tw * 0.2} ${-L * 0.4} L${x} ${-34 - lift}`} w={limb * 1.1} c={BROEK} o={7} />
            <Vl d={hoek ? `M${x - limb * 0.7} ${-lift} L${x - limb * 0.7} ${-lift - 36} L${x + limb * 1.5} ${-lift - 36} L${x + limb * 1.7} ${-lift}Z` : ov(x + limb * 0.5, -lift - 16, limb * 1.1, 22)} f={LAARS} w={8} dx={-6} />
          </g>
        );
      })}
      {/* stok */}
      <Ln d={`M${cx + 14} ${cy + 20} L${cx + 30} -4`} w={11} c="#7A5230" />
      <Vl d={ov(cx + 12, cy + 12, 17, 17)} f="#E3B13F" w={7} dx={-4} />
      {/* rok en romp */}
      <Vl d={coat} f={COAT} />
      <Vl d={hoek ? `M${-tw * 0.18} ${sy} L${tw * 0.18} ${sy} L${tw * 0.14} ${-L * 0.6} L${-tw * 0.14} ${-L * 0.6}Z` : `M${-tw * 0.2} ${sy + 6} Q0 ${sy - 14} ${tw * 0.2} ${sy + 6} L${tw * 0.15} ${-L * 0.62} Q0 ${-L * 0.55} ${-tw * 0.15} ${-L * 0.62}Z`} f={VEST} w={8} dx={-8} />
      <Ln d={`M${-tw * 0.12} ${sy + T * 0.45} Q0 ${sy + T * 0.7} ${tw * 0.12} ${sy + T * 0.45}`} w={6} c="#E3B13F" />
      {/* linkerarm (aan de stok) */}
      <Buis d={`M${tw / 2 - 10} ${sy + 28} Q${tw * 0.84} ${(sy + cy) / 2 + 8} ${cx} ${cy}`} w={limb} c={COAT} o={7} />
      <Vl d={ov(cx, cy + 4, limb * 0.62, limb * 0.58)} f={HUID} w={8} dx={-5} dy={-3} />
      {/* hoofd */}
      <g transform={`rotate(${((p.hoofd ?? 0) * 180) / Math.PI} 0 ${sy})`}>
        <Vl d={hoek ? `M${-hrx * 0.3} ${sy + 8} L${hrx * 0.3} ${sy + 8} L${hrx * 0.4} ${hc + hry * 0.6} L${-hrx * 0.4} ${hc + hry * 0.6}Z` : ov(0, sy - 10, hrx * 0.42, 40)} f={HUID} w={8} dx={-6} />
        <Vl d={kopPad} f={HUID} dx={-16} dy={-10} />
        {/* bakkebaarden */}
        {[-1, 1].map((k) => (
          <Vl key={k} d={`M${k * hrx * 0.98} ${hc - hry * 0.25} Q${k * hrx * 1.12} ${hc + hry * 0.5} ${k * hrx * 0.62} ${hc + hry * 0.84} Q${k * hrx * 0.74} ${hc + hry * 0.3} ${k * hrx * 0.66} ${hc - hry * 0.2}Z`} f={HAAR} w={7} dx={-4} />
        ))}
        {/* ogen */}
        <g transform={`translate(${kijk * 7} 0)`}>
          {[-1, 1].map((k) => (
            <g key={k}>
              {open < 0.2 ? (
                <Ln d={`M${k * hrx * 0.42 - oogW * 1.1} ${ey - 10} L${k * hrx * 0.42 + oogW * 1.1 * k * 0} ${ey + 2} L${k * hrx * 0.42 + oogW * 1.1} ${ey - 10}`} w={9} />
              ) : (
                <g>
                  <Vl d={ov(k * hrx * 0.42, ey, oogW, oogH)} f="#FFFEFA" w={6} flat />
                  <Vl d={ov(k * hrx * 0.42 + kijk * oogW * 0.4, ey + 2, oogW * 0.5, oogH * 0.6)} f={INKT} w={0} flat />
                </g>
              )}
              <Ln d={`M${k * hrx * 0.42 - oogW * 1.3} ${ey - oogH - 16 + (open < 0.4 ? 8 : 0) - k * 0}  L${k * hrx * 0.42 + oogW * 1.3} ${ey - oogH - 16 + (open < 0.4 ? -6 : 4) * -k}`} w={9} c="#7A7468" />
              {(p.traan ?? 0) > 0 && <Vl d={`M${k * hrx * 0.5} ${ey + oogH + 12 + ((p.traan ?? 0) % 1) * 40} q-12 22 0 28 q12 -6 0 -28Z`} f={BLAUW} ph w={5} flat />}
            </g>
          ))}
        </g>
        {/* neus */}
        <Vl d={hoek ? `M0 ${hc - hry * 0.1} L${nose * 0.6} ${hc + hry * 0.4} L${-nose * 0.2} ${hc + hry * 0.44}Z` : ov(0, hc + hry * 0.24, nose * 0.5, nose * (v === 'B' ? 1.15 : 0.7))} f="#EBA783" w={8} dx={-5} />
        {hk < 0.6 && <Ln d={`M${-hrx * 0.3} ${hc + hry * 0.68} Q0 ${hc + hry * 0.6} ${hrx * 0.3} ${hc + hry * 0.7}`} w={8} />}
        {/* hoed */}
        <Vl d={hoedPad} f={HOED} dx={-18} />
        <Vl d={hoek ? `M${-hrx * 0.88} ${brimY - 6} L${hrx * 0.88} ${brimY - 6} L${hrx * 0.86} ${brimY - 38} L${-hrx * 0.86} ${brimY - 38}Z` : `M${-hrx * 0.9} ${brimY - 4} L${hrx * 0.9} ${brimY - 4} L${hrx * 0.88} ${brimY - 38} L${-hrx * 0.88} ${brimY - 38}Z`} f={VEST} w={6} dx={-8} />
        <Vl d={hoek ? `M${-hrx * 1.3} ${brimY + 8} L${hrx * 1.3} ${brimY + 8} L${hrx * 1.1} ${brimY - 10} L${-hrx * 1.1} ${brimY - 10}Z` : ov(0, brimY + 2, hrx * 1.34, 22)} f="#1C1B22" w={8} dx={-10} />
      </g>
      {/* zakdoek-arm (voor het gezicht) */}
      <Buis d={handArm} w={limb} c={COAT} o={7} />
      <g transform={`rotate(${waai * 6} ${hand.x} ${hand.y})`}>
        <Vl d={`M${hand.x - 62} ${hand.y - 14} Q${hand.x - 20} ${hand.y - 66} ${hand.x + 60} ${hand.y - 30} L${hand.x + 72} ${hand.y + 30} Q${hand.x + 20} ${hand.y + 62} ${hand.x - 54} ${hand.y + 42}Z`} f={HANKY} w={7} dx={-8} />
        <Ln d={`M${hand.x - 30} ${hand.y - 6} Q${hand.x} ${hand.y + 10} ${hand.x + 36} ${hand.y - 4}`} w={5} c="#9A9488" />
        <Vl d={ov(hand.x - 30, hand.y + 36, limb * 0.62, limb * 0.56)} f={HUID} w={8} dx={-5} dy={-3} />
      </g>
    </g>
  );
};

/* ---------- achtergrond ---------- */
const wiek = (x: number, b: number, h: number, ph: number) => {
  // geschulpte rookpluim van (x, b) omhoog (y neemt af)
  let l = `M${x - b} 0`, r = '';
  const n = 7;
  for (let i = 1; i <= n; i++) l += ` L${x - b * (1 - i / n * 0.5) + Math.sin(ph + i * 1.3) * 46} ${-h * i / n}`;
  for (let i = n; i >= 0; i--) r += ` L${x + b * (1 - i / n * 0.5) * (i === 0 ? 1 : 1) + Math.sin(ph + i * 1.3 + 1) * 46} ${-h * i / n}`;
  return `${l}${r}Z`;
};

const Achter = () => {
  const { id, f } = useS();
  const drift = f * 0.6;
  const rip = (n: number) => ((f * (1.2 + n * 0.3) + n * 170) % 340) - 170;
  const HZ = 1060;
  return (
    <g>
      {/* lucht */}
      <Vl d="M-100 -100 H1180 V1100 H-100Z" f="#C9D4A0" w={0} flat />
      <Vl d="M-100 760 H1180 V1100 H-100Z" f="#DDDCA8" w={0} flat />
      <J k={1}>
        <Vl d={ov(830 - drift * 0.1, 560, 120, 120)} f="#EBD97F" w={8} dx={-10} />
        {[[160, 300, 1], [640, 210, 0.8], [980, 400, 0.9]].map(([x, y, s], i) => {
          const xx = ((x + drift * (0.4 + i * 0.2) + 300) % 1600) - 300;
          return <Vl key={i} d={`M${xx - 150 * s} ${y} Q${xx - 190 * s} ${y - 70 * s} ${xx - 90 * s} ${y - 78 * s} Q${xx - 60 * s} ${y - 150 * s} ${xx + 20 * s} ${y - 100 * s} Q${xx + 120 * s} ${y - 130 * s} ${xx + 130 * s} ${y - 50 * s} Q${xx + 190 * s} ${y - 10 * s} ${xx + 120 * s} ${y}Z`} f="#B8B88C" w={8} dx={-12} />;
        })}
      </J>
      {/* Paleis van Westminster */}
      <J k={2}>
        <Vl d={`M-20 ${HZ} V${HZ - 190} H140 V${HZ - 250} H190 V${HZ - 190} H520 V${HZ - 230} H570 V${HZ - 190} H700 V${HZ - 170} H1100 V${HZ}Z`} f="#C7B58C" dx={-20} />
        {[0, 1].map((r) => [...Array(14)].map((_, i) => <Vl key={`${r}${i}`} d={`M${20 + i * 78} ${HZ - 140 + r * 66} h26 v40 h-26Z`} f="#4B4452" w={0} flat />))}
        {[[165, 130, 90], [545, 90, 60]].map(([x, h, w], i) => (
          <g key={i}>
            <Vl d={`M${x - w / 2} ${HZ - 190 - h} L${x} ${HZ - 190 - h - 90} L${x + w / 2} ${HZ - 190 - h}Z`} f="#6F6A78" dx={-8} />
          </g>
        ))}
        {/* Victoria Tower */}
        <Vl d={`M30 ${HZ - 190} V${HZ - 440} H150 V${HZ - 190}Z`} f="#BBA87E" dx={-18} />
        <Vl d={`M20 ${HZ - 440} L90 ${HZ - 540} L160 ${HZ - 440}Z`} f="#6F6A78" dx={-10} />
        {/* klokkentoren */}
        <Vl d={`M770 ${HZ - 170} V${HZ - 470} H910 V${HZ - 170}Z`} f="#C4B088" dx={-20} />
        <Vl d={`M752 ${HZ - 470} H928 L910 ${HZ - 530} H770Z`} f="#B29E76" dx={-14} />
        <Vl d={`M770 ${HZ - 530} L840 ${HZ - 690} L910 ${HZ - 530}Z`} f="#6F6A78" dx={-12} />
        <Vl d={ov(840, HZ - 400, 48, 48)} f="#FFF6DE" w={8} dx={-8} flat />
        <Ln d={`M840 ${HZ - 400} V${HZ - 428}`} w={6} />
        <Ln d={`M840 ${HZ - 400} L${860} ${HZ - 390}`} w={6} />
        <Ln d={`M800 ${HZ - 300} v60 M840 ${HZ - 300} v60 M880 ${HZ - 300} v60`} w={10} c="#4B4452" />
      </J>
      {/* rivier */}
      <J k={3} a={2}>
        <Vl d={`M-60 ${HZ - 6} H1140 V1480 H-60Z`} f="#6F7E43" w={0} dx={0} flat />
        <Vl d={`M-60 1290 H1140 V1480 H-60Z`} f="#5A6A33" w={0} dx={0} flat />
        {[0, 1, 2, 3, 4, 5].map((n) => {
          const y = 1110 + n * 62;
          return <g key={n} transform={`translate(${rip(n)} 0)`}><Ln d={`M${-100 + (n % 2) * 140} ${y} q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} w={7} c={n % 2 ? '#8FA05A' : '#46532A'} op={0.9} /></g>;
        })}
        {/* dode vissen */}
        {[[210, 1215, 0.9], [720, 1345, 1.15], [470, 1170, 0.7]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + Math.sin(f / 18 + i) * 14} ${y + Math.sin(f / 11 + i * 2) * 5}) scale(${s}) rotate(${i % 2 ? 6 : -4})`}>
            <Vl d="M-60 0 Q-10 -38 50 -6 L86 -34 L82 30 L50 10 Q-10 40 -60 0Z" f="#B7BCB0" w={7} dx={-6} />
            <Ln d="M-34 -4 l12 12 M-34 8 l12 -12" w={5} />
          </g>
        ))}
        {/* gasbellen */}
        {[0, 1, 2, 3, 4].map((i) => {
          const q = ((f + i * 29) % 80) / 80;
          return <Vl key={i} d={ov(150 + i * 190, 1400 - q * 90, 14 + 10 * (1 - q), 14 + 10 * (1 - q))} f="#A9C94E" w={4} dx={-3} flat op={1 - q} />;
        })}
      </J>
      {/* kade */}
      <J k={4} a={2}>
        <Vl d="M-60 1410 H1140 V1600 H-60Z" f="#A89C88" w={0} flat />
        {[0, 1].map((r) => [...Array(9)].map((_, i) => <Ln key={`${r}${i}`} d={`M${-60 + i * 140 + r * 70} ${1450 + r * 70} h120`} w={5} c="#6E6559" />))}
        <Vl d="M-60 1380 H1140 V1428 H-60Z" f="#C6BAA4" w={9} dx={-14} dy={-4} />
        <Vl d="M-60 1596 H1140 V1960 H-60Z" f="#7C7264" w={0} flat />
        <Ln d="M-60 1596 H1140" w={9} />
        {[...Array(5)].map((_, r) => [...Array(7)].map((_, i) => <Vl key={`${r}${i}`} d={ov(40 + i * 160 + (r % 2) * 80, 1650 + r * 62, 52, 20)} f="#8B8070" w={5} dx={-4} dy={-2} flat />))}
      </J>
      {/* gaslantaarn */}
      <J k={5} a={2}>
        <Vl d="M54 1600 H108 L100 1560 H62Z" f="#2E2B30" dx={-6} />
        <Vl d="M72 1560 V1010 H92 V1560Z" f="#2E2B30" w={8} dx={-6} />
        <Vl d="M52 1010 H112 L100 930 H64Z" f="#2E2B30" w={8} dx={-6} />
        <Vl d="M66 1006 H98 V940 H66Z" f="#F2E7A0" w={0} dx={0} flat />
      </J>
    </g>
  );
};

/** stinkpluimen (alpha-groen; stijl-afhankelijk) */
const Stank = ({ voor }: { voor: boolean }) => {
  const { id, f, layer } = useS();
  const sterkte = ez(f, 20, 90);
  const xs = voor ? [250, 640, 900] : [90, 380, 560, 760, 990];
  return (
    <g opacity={voor ? 0.7 : 1}>
      {xs.map((x, i) => {
        const ph = f / 22 + i * 1.7, h = (voor ? 330 : 520 + (i % 2) * 140) * (0.35 + 0.65 * sterkte), b = voor ? 40 : 58;
        const d = wiek(x, b, h, ph);
        return (
          <g key={i} transform={`translate(0 ${1400})`}>
            {id === 'A' && <path d={d} fill="#9DCC3C" fillOpacity={0.42} stroke="#5E8A1E" strokeOpacity={0.55} strokeWidth={5} />}
            {id === 'B' && (
              <g>
                <path d={d} fill="#8A8A3A" fillOpacity={0.12} />
                <path d={d} fill="none" stroke="#3A2A1A" strokeOpacity={0.75} strokeWidth={4} strokeDasharray="22 12" />
              </g>
            )}
            {id === 'C' && <path d={d} fill="#8DC04A" fillOpacity={0.62} stroke="#F7F1DE" strokeOpacity={0.8} strokeWidth={9} />}
            {id === 'D' && layer === 'vlak' && <path d={d} fill={D_CREAM} fillOpacity={0.8} />}
            {id === 'D' && layer === 'inkt' && <path d={d} fill="none" stroke={D_INK} strokeWidth={6} strokeDasharray="30 14" />}
          </g>
        );
      })}
    </g>
  );
};

/* ---------- portaal ---------- */
const Portaal = ({ f }: { f: number }) => {
  const open = ez(f, 0, 9, Easing.out(Easing.back(1.6))), dicht = 1 - ez(f, 32, 50, Easing.in(Easing.cubic));
  const s = Math.max(0, open * dicht);
  if (s <= 0.01) return null;
  const rot = f * 9 + (f > 32 ? (f - 32) * 14 : 0);
  const sterren = [...Array(8)].map((_, i) => {
    const a = (i / 8) * Math.PI * 2 + f * 0.09, r = 330 + Math.sin(f / 4 + i) * 24;
    return [540 + Math.cos(a) * r * s, 640 + Math.sin(a) * r * s * 1.05, 18 + 10 * Math.sin(f / 3 + i * 2)];
  });
  const spiraal = (off: number) => {
    let d = '';
    for (let t = 0; t < 7.5; t += 0.2) { const a = t + off, r = 14 + t * 30; d += `${t === 0 ? 'M' : 'L'}${Math.cos(a) * r} ${Math.sin(a) * r * 1.05}`; }
    return d;
  };
  return (
    <g>
      <g transform={`translate(540 640) scale(${s})`}>
        <Vl d={ov(0, 0, 290, 305)} f="#38BDF8" ph w={11} dx={-16} />
        <Vl d={ov(0, 0, 232, 244)} f={ORANJE} ph w={9} dx={-12} />
        <Vl d={ov(0, 0, 178, 190)} f={BLAUW} ph w={9} dx={-10} />
        <Vl d={ov(0, 0, 126, 136)} f="#21124A" w={8} flat />
        <g transform={`rotate(${rot})`}>
          <Ln d={spiraal(0)} w={13} c={ROOM} ph />
          <Ln d={spiraal(Math.PI)} w={13} c={ORANJE} ph />
        </g>
        <Vl d={ov(0, 0, 36 + 10 * Math.sin(f / 3), 38 + 10 * Math.sin(f / 3))} f={ROOM} ph w={0} flat />
      </g>
      {sterren.map(([x, y, r], i) => (
        <Vl key={i} d={`M${x} ${y - r * 1.8} L${x + r * 0.45} ${y - r * 0.45} L${x + r * 1.8} ${y} L${x + r * 0.45} ${y + r * 0.45} L${x} ${y + r * 1.8} L${x - r * 0.45} ${y + r * 0.45} L${x - r * 1.8} ${y} L${x - r * 0.45} ${y - r * 0.45}Z`} f={i % 2 ? ROOM : ORANJE} ph w={6} dx={-3} flat />
      ))}
    </g>
  );
};

/* ---------- titel ---------- */
const Titel = ({ f }: { f: number }) => {
  const { id, layer } = useS();
  const q = ez(f, 36, 52, Easing.out(Easing.back(2))), sc = 0.4 + 0.6 * q;
  if (q <= 0.01) return null;
  const hoofd = (fill: string, stroke: string, sw: number, fam: string, size: number, y: number, txt: string, ls = 2) => (
    <text x={540} y={y} textAnchor="middle" fontFamily={fam} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" letterSpacing={ls}>{txt}</text>
  );
  return (
    <g transform={`translate(540 250) scale(${sc}) rotate(${id === 'C' ? -3 : id === 'D' ? -2 : 0}) translate(-540 -250)`} opacity={q}>
      {id === 'A' && (
        <g>
          {hoofd('#FFFFFF', INKT, 20, lilita, 124, 262, 'LONDON, 1858')}
          {hoofd('#EE7A3E', INKT, 14, lilita, 66, 342, 'THE GREAT STINK')}
        </g>
      )}
      {id === 'B' && (
        <g>
          <path d="M120 150 H960 V360 H120Z" fill="#EBDDBB" stroke="#2A1D14" strokeWidth={5} />
          <path d="M136 166 H944 V344 H136Z" fill="none" stroke="#2A1D14" strokeWidth={2} />
          {hoofd('#2A1D14', 'none', 0, serif, 118, 266, 'London, 1858', 1)}
          {hoofd(ORANJE, '#2A1D14', 1.5, serif, 62, 332, 'The Great Stink', 4)}
        </g>
      )}
      {id === 'C' && (
        <g>
          <path d="M96 156 H986 L968 372 H112Z" fill="rgba(60,38,16,0.3)" transform="translate(8 12)" />
          <path d="M96 156 H986 L968 372 H112Z" fill="#FFF8E8" stroke="#FFF8E8" strokeWidth={10} strokeLinejoin="round" />
          <path d="M110 170 H970 L956 358 H124Z" fill={ORANJE} />
          {hoofd('#FFF8E8', 'none', 0, lilita, 112, 274, 'LONDON, 1858')}
          {hoofd('#FFF1DC', 'none', 0, lilita, 58, 338, 'THE GREAT STINK', 6)}
        </g>
      )}
      {id === 'D' && (
        <g>
          {layer === 'inkt' && <path d="M110 160 H970 V370 H110Z" fill={D_CREAM} />}
          {layer === 'inkt' && <path d="M110 300 H970 V370 H110Z" fill={ORANJE} />}
          {layer === 'inkt' && (
            <g>
              <path d="M110 160 H970 V370 H110Z" fill="none" stroke={D_INK} strokeWidth={14} />
              <path d="M128 178 H952 V352 H128Z" fill="none" stroke={D_INK} strokeWidth={4} />
              <text x={540} y={270} textAnchor="middle" fontFamily={lilita} fontSize={116} fill={D_INK} letterSpacing={3}>LONDON 1858</text>
              <text x={540} y={346} textAnchor="middle" fontFamily={lilita} fontSize={56} fill={D_INK} letterSpacing={8}>THE GREAT STINK</text>
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ---------- globale lagen ---------- */
const Defs = ({ id, f }: { id: StijlId; f: number }) => {
  const seed = (Math.floor(f / 3) % 5) + 1;
  return (
    <defs>
      <pattern id="hatchB" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <line x1={0} y1={0} x2={0} y2={14} stroke="#2A1D14" strokeWidth={3} />
      </pattern>
      <pattern id="hatchD" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <line x1={0} y1={0} x2={0} y2={16} stroke={D_INK} strokeWidth={6} />
      </pattern>
      <pattern id="hatchD2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
        <line x1={0} y1={0} x2={0} y2={14} stroke={D_INK} strokeWidth={3.2} />
      </pattern>
      <filter id="wobB" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={3} seed={Math.floor(f / 2.5) % 9} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={id === 'C' ? 7 : 5} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="grainB" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} seed={seed} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 1.4 -0.45" />
      </filter>
      <filter id="fibreC" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.35" numOctaves={3} seed={4} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 1.1 -0.45" />
      </filter>
      <filter id="spkD" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves={2} seed={seed + 3} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0 0.77  1 0 0 0 0" />
        <feComponentTransfer>
          <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1" />
        </feComponentTransfer>
      </filter>
      <filter id="blotD" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={8} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0 0.77  0 0 0 4 -2.55" />
      </filter>
      <radialGradient id="vigB" cx="50%" cy="50%" r="72%">
        <stop offset="60%" stopColor="#5A3A1C" stopOpacity={0} />
        <stop offset="100%" stopColor="#5A3A1C" stopOpacity={0.62} />
      </radialGradient>
      <radialGradient id="vigC" cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#3A2410" stopOpacity={0} />
        <stop offset="100%" stopColor="#3A2410" stopOpacity={0.5} />
      </radialGradient>
    </defs>
  );
};

/* ---------- de scene ---------- */
const Scene = () => {
  const { id, f } = useS();
  const FY = 1745;
  // Phoxy
  const val = ez(f, 8, 34, Easing.in(Easing.quad));
  const uit = Easing.out(Easing.cubic)(ez(f, 8, 34, (t) => t));
  const geland = f >= 34;
  const sPhoxy = geland ? 0.84 : lerp(0.14, 0.84, ez(f, 8, 30, Easing.out(Easing.cubic)));
  const fy = geland ? FY : lerp(640 + 350 * 0.14, FY, val);
  const px = geland ? 330 : lerp(540, 330, uit);
  const rot = geland ? 0 : 720 * (1 - uit);
  const bump = f >= 34 ? Math.exp(-(f - 34) / 6) * Math.cos((f - 34) / 2.2) : 0;
  const sqx = 1 + 0.26 * bump, sqy = 1 - 0.3 * bump;
  const nuf = f - 34;
  // stank en reactie
  const groen = ez(f, 62, 104) * 0.85;
  const knijpBasis = ez(f, 76, 90, Easing.out(Easing.cubic));
  const gasp = ez(f, 172, 178) * (1 - ez(f, 190, 198));
  const knijp = knijpBasis * (1 - gasp);
  const schud = f > 78 ? Math.sin(f * 0.55) * 0.1 * Math.exp(-Math.max(0, f - 120) / 80) * ez(f, 78, 84) : 0;
  const kijkX = f < 34 ? 0 : f < 60 ? Math.sin((f - 34) / 7) : f < 112 ? 0.1 : f < 170 ? 0.9 : 0;
  const ogen = f < 34 ? 1.2 : f < 62 ? 1 : f < 76 ? 1.15 : f < 90 ? lerp(1.15, 0.1, ez(f, 78, 90)) : gasp > 0.1 ? 1.1 : 0.1;
  const vos: VosPose = {
    ogen, kijk: [kijkX, f < 34 ? -0.6 : 0], knijp, groen, hoofd: schud + (f > 92 ? Math.sin(f / 13) * 0.03 : 0),
    oor: f < 34 ? -30 : lerp(0, 36, ez(f, 70, 92)), staart: Math.sin(f / (f < 34 ? 3 : 9)) * 8, sjaal: f < 34 ? Math.sin(f / 2) * 26 : Math.sin(f / 10) * 4,
    mond: f < 34 ? 'gil' : gasp > 0.3 ? 'bah' : knijp > 0.3 ? 'mies' : 'recht',
  };
  // heer
  const kom = ez(f, 88, 138, Easing.out(Easing.quad));
  const mx = lerp(1380, 800, kom);
  const loopt = f > 88 && f < 138;
  const hk = ez(f, 104, 124, Easing.out(Easing.cubic));
  const hoest = f > 140 ? Math.max(0, Math.sin(((f - 140) / 26) * Math.PI * 2)) : 0;
  const heer: HeerPose = {
    stap: loopt ? (f - 88) * 0.5 : 0, hanky: hk, ogen: f < 124 ? 1 : 0.1, kijk: f < 150 ? -1 : f < 200 ? -0.4 : -1,
    hoofd: -0.05 + hoest * 0.09, bob: loopt ? -Math.abs(Math.sin((f - 88) * 0.5)) * 14 : hoest * 12, waai: Math.sin(f / 3) + hoest * 2, traan: f > 124 ? ((f - 124) / 20) % 1 + 0.01 : 0,
  };
  const HS = (820 / HP[id].tot);
  const zoom = lerp(1, 1.045, ez(f, 0, 225, (t) => t));
  const shake = f >= 34 ? Math.exp(-(f - 34) / 5) * Math.sin(f * 2.2) * 14 : 0;
  const stof = [...Array(7)].map((_, i) => {
    const q = klem(nuf / 16), a = (i / 7) * Math.PI * 2 + 0.3;
    return nuf > 0 && nuf < 22 ? [px + Math.cos(a) * 140 * q, FY + Math.abs(Math.sin(a)) * -50 * q - 20, 40 * (1 - q * 0.4), 1 - q] : null;
  });
  return (
    <g transform={`translate(540 960) scale(${zoom}) translate(-540 -960) translate(${shake} ${shake * -0.4})`}>
      <Achter />
      <Stank voor={false} />
      <Portaal f={f} />
      {/* Phoxy */}
      {f >= 8 && (
        <J k={21} a={2}>
          <g transform={`translate(${px} ${fy}) translate(0 ${-350 * sPhoxy}) rotate(${rot}) translate(0 ${350 * sPhoxy}) scale(${sPhoxy}) scale(${sqx} ${sqy})`}>
            <Vos p={vos} />
          </g>
        </J>
      )}
      {stof.map((s, i) => s && <Vl key={i} d={ov(s[0], s[1], s[2], s[2] * 0.7)} f="#EADFC3" w={5} dx={-3} flat op={s[3]} />)}
      {/* parlementslid */}
      <J k={22} a={2}>
        <g transform={`translate(${mx} ${FY + 4}) scale(${HS})`}>
          <Heer v={id} p={heer} />
        </g>
      </J>
      <Stank voor />
      <Titel f={f} />
    </g>
  );
};

export const PhoxyStijl = ({ stijl = 'A' }: { stijl?: StijlId }) => {
  const f0 = useCurrentFrame();
  const stap = Math.floor(f0 / 2.5);
  const f = stijl === 'C' ? stap * 2.5 : f0;
  const ctx = (layer: CtxT['layer']): CtxT => ({ id: stijl, layer, f, stap });
  const filter = stijl === 'B' ? 'url(#wobB)' : stijl === 'C' || stijl === 'D' ? 'url(#rough)' : undefined;
  return (
    <AbsoluteFill style={{ background: stijl === 'B' ? '#E9DBB8' : stijl === 'D' ? D_CREAM : stijl === 'C' ? '#D9C9A8' : '#C9D4A0' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <Defs id={stijl} f={f0} />
        <g filter={filter}>
          {stijl === 'D' ? (
            <>
              <rect width={1080} height={1920} fill={D_CREAM} />
              <g transform="translate(11 8)"><Ctx.Provider value={ctx('vlak')}><Scene /></Ctx.Provider></g>
              <Ctx.Provider value={ctx('inkt')}><Scene /></Ctx.Provider>
            </>
          ) : (
            <Ctx.Provider value={ctx('alles')}><Scene /></Ctx.Provider>
          )}
        </g>
        {stijl === 'B' && (
          <>
            <rect width={1080} height={1920} filter="url(#grainB)" opacity={0.55} style={{ mixBlendMode: 'multiply' }} />
            <rect width={1080} height={1920} fill="url(#vigB)" />
          </>
        )}
        {stijl === 'C' && (
          <>
            <rect width={1080} height={1920} filter="url(#fibreC)" opacity={0.5} style={{ mixBlendMode: 'multiply' }} />
            <rect width={1080} height={1920} fill="url(#vigC)" />
          </>
        )}
        {stijl === 'D' && (
          <>
            <rect width={1080} height={1920} filter="url(#spkD)" />
            <rect width={1080} height={1920} filter="url(#blotD)" opacity={0.7} />
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};
