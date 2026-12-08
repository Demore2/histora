import { useMemo, type ReactNode } from 'react';
import { AbsoluteFill, Audio, Img, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Pose } from './poppetje';
import { DIK, lin, veer, zacht } from './SchepenProef';
import timing from './loopgraaf-timing.json';
import { Bord, BOL, DOOS, PAAL, Pop, Toneel, Vorm, type Plek, type V3 } from './wereld';

/** Toon-short "How to survive a trench" (app: How the First World War Began, hoofdstuk 4 "The Trenches"). Winter 1915: soldaten met pet, geen Brodie-helm. */
type Zin = { begin: number; eind: number; woorden: { w: string; a: number }[] };
const Z = timing as Zin[];
const fr = (s: number) => Math.round(s * 30);
/** begin (frame) van woord n in zin i */
const T = (i: number, n = 0) => Math.max(0, fr(Z[i].woorden[n].a) - 1);
export const LOOPGRAAF_DUUR = fr(Z[15].eind) + 36;
if (LOOPGRAAF_DUUR > 58 * 30) throw new Error(`te lang: ${LOOPGRAAF_DUUR / 30} s`);
const useN = () => useVideoConfig().durationInFrames;
const sw = (f: number, per: number, amp: number, ph = 0) => Math.sin((f / per) * Math.PI * 2 + ph) * amp;
const knip = (f: number, k = 70, o = 0) => ((f + o) % k < 3 ? 0.05 : 1);

// ---------- personages ----------
const HERO: Pose = { hoed: 'pet', tuniek: '#8F8A55', accent: '#6E6A3E', huid: '#F2BE90' };
const MAAT: Pose = { hoed: 'pet', tuniek: '#7F8A52', accent: '#5F6A3A', huid: '#E3AE80', snor: '#4A2C22' };
const OFFICIER: Pose = { hoed: 'pet', tuniek: '#66714A', accent: '#9B2D2D', huid: '#F0BC90', snor: '#5A3A2A', brauw: -1 };
const EXTRA = (i: number): Pose => ({ hoed: 'pet', tuniek: ['#8F8A55', '#7E8650', '#948A5C', '#7A8352'][i % 4], accent: ['#6E6A3E', '#5F6A3A', '#7A5A3A', '#4F5A38'][i % 4], huid: ['#F2BE90', '#E3AE80', '#D49C70', '#F0C8A0'][i % 4], snor: i % 2 ? '#4A2C22' : undefined });

// ---------- loopgraaf ----------
const AARDE = '#8E6C47', MODDER = '#6A5238';
const POST = PAAL(0.09, 2.5);
const zakkenPlek = (z0: number, z1: number): Plek[] => {
  const o: Plek[] = [];
  for (const k of [-1, 1])
    for (let r = 0; r < 2; r++)
      for (let z = z0 + (r % 2) * 0.3; z < z1; z += 0.62) {
        const j = random(`zak${k}${r}${z}`);
        o.push({ p: [k * (1.62 + r * 0.05 + j * 0.06), 2.55 + r * 0.28, z], r: [0, j * 0.3 - 0.15, 0], s: [0.3, 0.17, 0.4], k: ['#B8A67C', '#A8996F', '#C4B48A'][Math.floor(j * 3)] });
      }
  return o;
};
const plankPlek = (z0: number, z1: number): Plek[] => {
  const o: Plek[] = [];
  for (let z = z0, i = 0; z < z1; z += 0.64, i++) o.push({ p: [0, 0.04, z], s: [1.3, 0.08, 0.52], k: i % 2 ? '#A87C4B' : '#B68A55' });
  return o;
};
const postPlek = (z0: number, z1: number): Plek[] => {
  const o: Plek[] = [];
  for (let z = z0; z < z1; z += 4) for (const k of [-1, 1]) o.push({ p: [k * 1.58, 1.2, z], k: '#6B4A2B' });
  return o;
};

const Greppel = ({ water = 0, z0 = -34, z1 = 16 }: { water?: number; z0?: number; z1?: number }) => {
  const zc = (z0 + z1) / 2, len = z1 - z0;
  const zakken = useMemo(() => zakkenPlek(z0, z1), [z0, z1]);
  const planken = useMemo(() => plankPlek(z0, z1), [z0, z1]);
  const posten = useMemo(() => postPlek(z0, z1), [z0, z1]);
  return (
    <>
      <Vorm geo={DOOS} kleur={MODDER} pos={[0, -0.3, zc]} schaal={[3.4, 0.6, len]} dikte={0} />
      <Vorm geo={DOOS} kleur={AARDE} pos={[21.7, 1.2, zc]} schaal={[40, 2.4, len]} dikte={0} />
      <Vorm geo={DOOS} kleur={AARDE} pos={[-21.7, 1.2, zc]} schaal={[40, 2.4, len]} dikte={0} />
      <Vorm geo={DOOS} kleur="#7D7A4A" pos={[0, 1.2, z0 - 0.3]} schaal={[3.6, 2.4, 0.6]} dikte={0} />
      <Vorm geo={DOOS} kleur="#7D7A4A" pos={[0, 1.2, z1 + 0.3]} schaal={[3.6, 2.4, 0.6]} dikte={0} />
      <Vorm geo={DOOS} plekken={planken} dikte={0.02} />
      <Vorm geo={BOL} plekken={zakken} dikte={0.03} />
      <Vorm geo={POST} plekken={posten} dikte={0.02} />
      {water > 0 && (
        <mesh position={[0, water, zc]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.4, len]} />
          <meshBasicMaterial color="#7C6F55" transparent opacity={0.86} />
        </mesh>
      )}
    </>
  );
};

/** Camera in de loopgraaf. c = positie, k = kijkpunt. */
const Sc = ({ c, k, fov = 42, z = 0, water = 0, children }: { c: V3; k: V3; fov?: number; z?: number; water?: number; children?: ReactNode }) => (
  <Toneel pos={c} kijk={k} fov={fov} midden={[0, 0, z]} bereik={13} mist={[22, 62]}>
    <Greppel water={water} />
    {children}
  </Toneel>
);

/** Kamer thuis of in het veldhospitaal. */
const Kamer = ({ c, k, fov = 42, kleur = '#E8D2A8', children }: { c: V3; k: V3; fov?: number; kleur?: string; children?: ReactNode }) => (
  <Toneel pos={c} kijk={k} fov={fov} midden={[0, 0, 0]} bereik={11} mist={[30, 80]}>
    <Vorm geo={DOOS} kleur="#B8834F" pos={[0, -0.1, 0]} schaal={[14, 0.2, 14]} dikte={0} />
    <Vorm geo={DOOS} kleur={kleur} pos={[0, 2.5, -3.2]} schaal={[14, 5, 0.3]} dikte={0} />
    <Vorm geo={DOOS} kleur="#9B6F42" pos={[0, 0.5, -3.0]} schaal={[14, 1, 0.1]} dikte={0} />
    {children}
  </Toneel>
);

// ---------- bordjes (getekend, eenmalig) ----------
const INKT = '#2B1A1C';
const ink = (c: CanvasRenderingContext2D, p: Path2D, kl: string, w = 9) => { c.fillStyle = kl; c.fill(p); c.strokeStyle = INKT; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p); };
const tekenLaars = (c: CanvasRenderingContext2D) => {
  c.translate(60, 20);
  ink(c, new Path2D('M0 0 L70 0 L76 120 Q140 124 144 168 L144 196 L-4 196 L4 0Z'), '#6B3F2B');
  ink(c, new Path2D('M-4 176 L144 176 L144 198 L-4 198Z'), '#2E2018', 7);
};
const tekenDamp = (c: CanvasRenderingContext2D) => { for (const [x, y, r] of [[70, 150, 46], [140, 150, 42], [105, 100, 52], [100, 170, 44]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#F4F7FA'; c.fill(); } };
const tekenBlik = (c: CanvasRenderingContext2D) => {
  ink(c, new Path2D('M20 40 L260 40 L260 250 L20 250Z'), '#C9CED4', 10);
  ink(c, new Path2D('M20 90 L260 90 L260 210 L20 210Z'), '#2F6FB0', 8);
  ink(c, new Path2D('M60 160 C80 110 140 110 190 140 L230 120 L226 165 C200 190 120 200 60 160Z'), '#F4FBFF', 6);
  c.fillStyle = INKT; c.beginPath(); c.arc(92, 148, 6, 0, 7); c.fill();
};
const tekenDeksel = (c: CanvasRenderingContext2D) => { ink(c, new Path2D('M10 30 Q130 -4 250 30 L250 56 Q130 24 10 56Z'), '#DDE2E8', 9); };
const tekenSokB = (kl: string) => (c: CanvasRenderingContext2D) => { c.translate(40, 20); ink(c, new Path2D('M0 0 L60 0 L62 110 Q130 114 134 162 Q130 200 56 200 Q-10 200 -6 140Z'), kl, 9); ink(c, new Path2D('M0 0 L60 0 L60 28 L0 28Z'), '#B8352F', 7); };
const tekenSter = (c: CanvasRenderingContext2D) => { ink(c, new Path2D('M64 4 L80 46 L124 50 L90 78 L102 122 L64 98 L26 122 L38 78 L4 50 L48 46Z'), '#FFD044', 6); };
const tekenDruppel = (c: CanvasRenderingContext2D) => { ink(c, new Path2D('M32 4 C50 40 60 54 60 76 C60 96 48 108 32 108 C16 108 4 96 4 76 C4 54 14 40 32 4Z'), '#8FD8F5', 6); };
const tekenZon = (c: CanvasRenderingContext2D) => {
  for (let i = 0; i < 12; i++) { c.save(); c.translate(256, 256); c.rotate((i * Math.PI) / 6); ink(c, new Path2D('M-22 -150 L0 -240 L22 -150Z'), '#FFC93C', 8); c.restore(); }
  c.beginPath(); c.arc(256, 256, 130, 0, 7); c.fillStyle = '#FFE066'; c.fill(); c.strokeStyle = INKT; c.lineWidth = 10; c.stroke();
};
const tekenWolk = (kl: string, kl2: string) => (c: CanvasRenderingContext2D) => { for (const [x, y, r, k] of [[70, 150, 52, kl2], [190, 150, 52, kl2], [100, 100, 60, kl2], [160, 96, 62, kl2], [130, 150, 66, kl2], [66, 146, 46, kl], [186, 146, 46, kl], [96, 98, 54, kl], [156, 94, 56, kl], [126, 146, 60, kl]] as [number, number, number, string][]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = k; c.fill(); } };
const tekenKruis = (c: CanvasRenderingContext2D) => { ink(c, new Path2D('M0 0 L220 0 L220 220 L0 220Z'), '#FFFFFF', 10); c.fillStyle = '#D8342F'; c.fillRect(80, 30, 60, 160); c.fillRect(30, 80, 160, 60); };
const tekenKrijt = (n: number) => (c: CanvasRenderingContext2D) => {
  ink(c, new Path2D('M10 10 L630 10 L630 400 L10 400Z'), '#2F4A3C', 16);
  c.strokeStyle = '#5B3A22'; c.lineWidth = 18; c.strokeRect(10, 10, 620, 390);
  c.font = `86px ${DIK}`; c.fillStyle = '#F6F1DE'; c.textAlign = 'center';
  c.fillText('RULES', 320, 110);
  c.textAlign = 'left'; c.font = `54px ${DIK}`;
  ['1. DRY SOCKS', '2. WHALE OIL', '3. FIND A FRIEND'].forEach((t, i) => { if (n > i) c.fillText(t, 70, 190 + i * 68); });
};

// ---------- overlays ----------
const Tint = ({ kleur, o = 0.5 }: { kleur: string; o?: number }) => <AbsoluteFill style={{ background: kleur, mixBlendMode: 'multiply', opacity: o }} />;
const Sneeuw = ({ n = 46, snel = 5 }: { n?: number; snel?: number }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={(random(`sx${i}`) * 1080 + Math.sin(f * 0.05 + i) * 40 + 1080) % 1080} cy={(random(`sy${i}`) * 1920 + f * snel * (0.6 + random(`ss${i}`))) % 1920} r={5 + random(`sr${i}`) * 9} fill="#fff" opacity={0.85} />)}
    </svg>
  );
};
const Badge = ({ t, f, o = 0 }: { t: string; f: number; o?: number }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: DIK, fontSize: 150, lineHeight: 1, color: '#FFD044', WebkitTextStroke: '26px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${0.6 + veer(f - o, 0) * 0.4}) rotate(${-3 + Math.sin(f * 0.2) * 1}deg)` }}>{t}</div>
);
const Bg = ({ kleur, children }: { kleur: string; children: ReactNode }) => <AbsoluteFill style={{ background: kleur }}>{children}</AbsoluteFill>;
const tekst = (x: number, y: number, t: string, s = 80, kl = '#FFF8E6', hoek = 0) => <text x={x} y={y} textAnchor="middle" fontFamily={DIK} fontSize={s} fill={kl} stroke="#2B1A1C" strokeWidth={s * 0.22} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${hoek} ${x} ${y})`}>{t}</text>;

// ---------- 3D-shots ----------
/** 0: jij trekt je laars uit, de officier komt aanlopen. */
const Open1 = () => {
  const f = useCurrentFrame(), n = useN();
  const hop = Math.abs(Math.sin(f * 0.4)) * 0.1;
  return (
    <Sc c={[1.4, 1.45, 4.6]} k={[0, 1.0, 0]} z={0}>
      <Pop pose={{ ...HERO, voet: 'sok', mond: 'oh', ogen: 1.15, brauw: 0.9, prop: 'laars', armR: [150, -300 + Math.sin(f * 0.8) * 50], kantel: sw(f, 16, 0.12), zweet: true }} pos={[0.1, 0.06 + hop, 0.6]} h={2.3} />
      <Pop pose={{ ...OFFICIER, stap: f * 0.5, mond: 'recht' }} pos={[-0.35, 0.06, lin(f, 0, n, -11, -3)]} h={2.3} />
    </Sc>
  );
};
/** "Boots off!": de officier brult en wijst. */
const Open2 = () => {
  const f = useCurrentFrame();
  return (
    <Sc c={[-0.7, 0.8, 3.4]} k={[0, 1.55, 0]} fov={46}>
      <Pop pose={{ ...OFFICIER, mond: 'gil', ogen: 1.05, brauw: -1.3, wijs: true, armR: [170, -250 + Math.sin(f * 1.1) * 14], kantel: sw(f, 6, 0.03) }} pos={[0, 0.06, 0.4]} h={2.8} />
      <Pop pose={{ ...HERO, mond: 'oh', ogen: 1.3, brauw: 1, voet: 'sok', zweet: true, kantel: sw(f, 5, 0.04) }} pos={[0.45, 0.06, -3.2]} h={2.2} />
    </Sc>
  );
};
/** Laars uit, damp stijgt. */
const LaarsUit = () => {
  const f = useCurrentFrame();
  return (
    <Sc c={[1.1, 0.5, 3.0]} k={[0, 0.55, 0]} fov={46}>
      <Pop pose={{ ...HERO, voet: 'sok', mond: 'lach', ogen: 0.5, brauw: 0.5, stap: 1.4 + sw(f, 24, 0.2), kantel: sw(f, 24, 0.05) }} pos={[0.1, 0.06, 0]} h={2.6} />
      <Bord naam="laars" w={300} hp={260} f={tekenLaars} pos={[-0.95, 0.06, 0.6]} h={0.55} rol={-0.6} />
      <Bord naam="laars" w={300} hp={260} f={tekenLaars} pos={[-0.55, 0.06, 1.0]} h={0.55} rol={0.4} />
      {[0, 1, 2].map((i) => { const q = ((f * 0.03 + i / 3) % 1); return <Bord key={i} naam="damp" w={240} hp={220} f={tekenDamp} pos={[-0.55 + Math.sin(q * 6 + i) * 0.12, 0.2 + q * 1.0, 0.7]} h={0.3 + q * 0.3} />; })}
    </Sc>
  );
};
/** De officier loopt langs een rij voeten. */
const Rij = () => {
  const f = useCurrentFrame(), n = useN();
  return (
    <Sc c={[0.0, 1.2, 8.5]} k={[0, 1.0, -2]} fov={44}>
      {[0, 1, 2, 3].map((i) => <Pop key={i} pose={{ ...EXTRA(i), voet: 'sok', mond: 'recht', ogen: knip(f, 60, i * 17) * 0.8, kantel: sw(f, 40, 0.02, i) }} pos={[(i % 2 ? 0.55 : -0.55), 0.06, 1 - i * 2.6]} h={2.2} />)}
      <Pop pose={{ ...OFFICIER, stap: f * 0.4, mond: 'recht', brauw: -0.5 }} pos={[0, 0.06, lin(f, 0, n, 6, -6)]} h={2.4} />
    </Sc>
  );
};
/** Close-up: vergrootglas boven een sokkenvoet. */
const Glas = () => {
  const f = useCurrentFrame();
  const x = sw(f, 50, 0.35);
  return (
    <Sc c={[0, 0.9, 5.2]} k={[0, 0.4, 0]} fov={44}>
      <Pop pose={{ ...HERO, voet: 'sok', mond: 'oh', ogen: 1, brauw: 0.8, kijk: [x, 0.6], zweet: true }} pos={[-0.45, 0.06, 0]} h={2.3} />
      <Pop pose={{ ...OFFICIER, mond: 'recht', brauw: -0.7, kantel: 0.2, kijk: [0, 1] }} pos={[0.48, 0.06, 0.2]} h={2.3} />
      <Bord naam="glas" w={300} hp={300} f={(c) => { ink(c, new Path2D('M150 150 L270 290 L250 300 L130 170Z'), '#6B3F2B', 10); c.beginPath(); c.arc(130, 120, 90, 0, 7); c.fillStyle = '#BEE6FF'; c.fill(); ink(c, new Path2D('M95 70 L140 70 L145 115 Q200 120 190 150 Q180 165 100 160 Q85 120 95 70Z'), '#F3EEE0', 8); c.beginPath(); c.arc(130, 120, 90, 0, 7); c.strokeStyle = INKT; c.lineWidth = 16; c.stroke(); }} pos={[-0.3 + x * 0.4, 0.12, 0.9]} h={0.6} />
    </Sc>
  );
};
/** Het water stijgt. */
const Stijgt = () => {
  const f = useCurrentFrame(), n = useN();
  const w = lin(f, 4, n - 6, 0.02, 0.62);
  return (
    <Sc c={[0.6, 1.0, 6.0]} k={[0, 0.7, 0]} water={w} fov={44}>
      <Pop pose={{ ...HERO, mond: 'oh', ogen: 1, brauw: 0.9, kantel: sw(f, 30, 0.04) }} pos={[0, 0.06, 0.6]} h={2.2} />
      <Bord naam="laars" w={300} hp={260} f={tekenLaars} pos={[-0.7 + Math.sin(f * 0.07) * 0.1, w - 0.05, 2.4]} h={0.5} rol={0.5 + Math.sin(f * 0.1) * 0.15} />
      <Bord naam="blik" w={280} hp={260} f={tekenBlik} pos={[0.8, w - 0.05, 3.4]} h={0.4} rol={Math.sin(f * 0.08) * 0.2} />
    </Sc>
  );
};
/** Dagen staan: DAY 1, 2, 3. */
const Dagen = () => {
  const f = useCurrentFrame();
  const d = f < 14 ? 1 : f < 30 ? 2 : 3;
  return (
    <>
      <Sc c={[0.5, 0.45, 3.4]} k={[0, 1.0, 0]} water={0.5} fov={46}>
        <Pop pose={{ ...HERO, mond: 'recht', ogen: 0.7, brauw: 0.6, kantel: sw(f, 6, 0.025), zweet: false }} pos={[0, 0.06, 0.2]} h={2.4} />
      </Sc>
      <Badge t={`DAY ${d}`} f={f} o={d === 1 ? 0 : d === 2 ? 14 : 30} />
    </>
  );
};
/** Voeten worden bleek. */
const Bleek = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.7, 0.5, 3.0]} k={[0, 0.8, 0]} fov={46}>
        <Pop pose={{ ...HERO, voet: f < 22 ? 'sok' : 'bleek', mond: 'recht', ogen: 0.8, brauw: 0.7, kantel: sw(f, 8, 0.015) }} pos={[0, 0.06, 0]} h={3.2} />
      </Sc>
      <Tint kleur="#9FB8E8" o={lin(f, 18, 34, 0, 0.55)} />
      <Sneeuw n={24} snel={3} />
    </>
  );
};
/** Gezwollen voet (getekend). */
const Voet = ({ kleur = '#A9C2E4', zwel = 0, schaal = 1 }: { kleur?: string; zwel?: number; schaal?: number }) => (
  <g transform={`scale(${schaal * (1 + zwel * 0.55)})`} stroke="#2B1A1C" strokeWidth={14} strokeLinejoin="round">
    <path d="M-120 200 C-190 60 -150 -150 -60 -200 C40 -250 140 -170 150 -40 C160 100 140 230 40 290 C-40 330 -90 280 -120 200Z" fill={kleur} />
    {[[-110, -250, 44], [-40, -300, 40], [30, -296, 36], [92, -262, 32], [140, -210, 28]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.15} fill={kleur} />)}
    <path d="M-70 40 q40 -30 90 -10 M-60 110 q50 -20 100 0" fill="none" stroke="#6B7FA8" strokeWidth={9} />
  </g>
);
const Gezwollen = () => {
  const f = useCurrentFrame(), n = useN();
  const z = lin(f, 0, n, 0, 1);
  return (
    <Bg kleur="#4A3A2C">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform={`translate(540 960) rotate(${sw(f, 14, 3)})`}>
          <Voet kleur={`rgb(${Math.round(169 - z * 20)},${Math.round(194 - z * 8)},${Math.round(228 - z * 70)})`} zwel={z + Math.sin(f * 0.5) * 0.04} schaal={1.1} />
        </g>
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={120 + i * 170} cy={300 + (i % 2) * 90} r={14} fill="#C8DCF5" opacity={0.7 - z * 0.3} />)}
      </svg>
    </Bg>
  );
};
const Stempel = () => {
  const f = useCurrentFrame();
  return (
    <Bg kleur="#4A3A2C">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <g transform="translate(540 1020) rotate(-3)" opacity={0.55}><Voet kleur="#8FA3C2" zwel={0.85} schaal={1} /></g>
        <g transform={`translate(540 760) rotate(-7) scale(${1 + (1 - Math.min(1, veer(f, 3) * 1)) * 1.4})`} opacity={f < 3 ? 0 : 1}>
          <rect x={-470} y={-130} width={940} height={260} rx={30} fill="#FFF3DA" stroke="#2B1A1C" strokeWidth={16} />
          <rect x={-440} y={-104} width={880} height={208} rx={18} fill="none" stroke="#C5352E" strokeWidth={12} />
          <text x={0} y={52} textAnchor="middle" fontFamily={DIK} fontSize={158} fill="#C5352E">TRENCH FOOT</text>
        </g>
      </svg>
    </Bg>
  );
};
/** Natte sok + strakke laars (getekend). */
const SokLaars = () => {
  const f = useCurrentFrame();
  const sy = zacht(f, 0, 9, -500, 760), splat = f > 9;
  const l = lin(f, 26, 36, 1200, 560), druk = f > 40 ? 1 + Math.sin(f * 0.9) * 0.04 : 1;
  return (
    <Bg kleur="#7A5A3A">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={0} y={i * 170} width={1080} height={164} fill={i % 2 ? '#8A6642' : '#7A5A3A'} stroke="#2B1A1C" strokeWidth={8} />)}
        <g transform={`translate(${splat ? 340 : 360} ${splat ? 800 : sy}) scale(${splat ? 1.5 : 1.3}, ${splat ? 1.2 - Math.min(0.2, (f - 9) * 0.04) : 1.3})`} stroke="#2B1A1C" strokeWidth={9}>
          <path d="M-60 -170 L60 -170 L62 -30 Q150 -20 156 50 Q150 130 40 130 Q-80 130 -76 20Z" fill="#B9B7A3" />
          <path d="M-60 -170 L60 -170 L60 -120 L-60 -120Z" fill="#B8352F" />
        </g>
        {splat && Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={300 + i * 60 + Math.sin(i) * 30} cy={860 + ((f * 6 + i * 40) % 160)} rx={12} ry={18} fill="#8FD8F5" stroke="#2B1A1C" strokeWidth={5} />)}
        <g transform={`translate(${l} 1180) scale(${druk * 1.7} ${druk * 1.7 * (1 / druk) ** 2})`} stroke="#2B1A1C" strokeWidth={9}>
          <path d="M-70 -170 L70 -170 L76 -20 Q170 -16 176 60 L176 100 L-80 100Z" fill="#6B3F2B" />
          <path d="M-80 70 L176 70 L176 104 L-80 104Z" fill="#2E2018" />
        </g>
        {f > 40 && <g stroke="#2B1A1C" strokeWidth={14} fill="#FFD044"><path d={`M${420 - Math.abs(Math.sin(f * 0.5)) * 40} 1080 l70 -40 v26 h120 v28 h-120 v26z`} /><path d={`M${990 + Math.abs(Math.sin(f * 0.5)) * 40} 1080 l-70 -40 v26 h-120 v28 h120 v26z`} /></g>}
      </svg>
    </Bg>
  );
};
/** Rillend bij een uitdovend vuurtje. */
const Rillen = () => {
  const f = useCurrentFrame(), n = useN();
  const vlam = lin(f, 0, n - 4, 1, 0.05);
  return (
    <>
      <Sc c={[0.9, 1.0, 3.8]} k={[0, 1.0, 0]} fov={46}>
        <Pop pose={{ ...HERO, mond: 'gil', ogen: 0.9, brauw: 0.9, kantel: sw(f, 3, 0.04), zweet: true, armL: [-60, -200], armR: [60, -200] }} pos={[-0.3, 0.06, 0]} h={2.4} />
        <Vorm geo={DOOS} kleur="#4C4C54" pos={[0.75, 0.3, 0.2]} schaal={[0.6, 0.6, 0.6]} />
        <Bord naam="vlam" w={200} hp={260} f={(c) => { ink(c, new Path2D('M100 10 C150 80 190 120 180 180 C170 240 30 240 22 180 C16 130 60 100 100 10Z'), '#FF8A2B', 10); ink(c, new Path2D('M100 110 C124 150 140 170 130 200 C120 230 80 230 72 200 C66 170 90 150 100 110Z'), '#FFD044', 7); }} pos={[0.75, 0.55, 0.2]} h={0.8 * vlam} />
        <Bord naam="rookje" w={256} hp={256} f={tekenWolk('#6B6573', '#8C8794')} pos={[0.75, 0.9 + (f % 40) * 0.02, 0.2]} h={0.4 + (1 - vlam) * 0.6} />
      </Sc>
      <Tint kleur="#8CA4C8" o={0.35} />
    </>
  );
};
const Droog = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.3, 1.4, 3.0]} k={[0, 1.3, 0]} fov={40}>
        <Pop pose={{ ...HERO, mond: 'recht', ogen: knip(f, 50, 10) * 0.65, brauw: 0.3 }} pos={[0, 0.06, 0]} h={2.8} />
      </Sc>
      <Tint kleur="#A7B6CF" o={0.3} />
      <Sneeuw n={20} snel={2} />
    </>
  );
};
/** Sneeuw: het eerste winter in de loopgraaf. */
const Winter = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.3, 3.4, 9 - f * 0.02]} k={[0, 0.8, -4]} fov={50}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Pop key={i} pose={{ ...EXTRA(i), mond: i % 3 ? 'recht' : 'oh', ogen: 0.8, brauw: 0.5, kantel: sw(f, 40, 0.03, i) }} pos={[(i % 2 ? 0.55 : -0.55), 0.06, 2 - i * 2.4]} h={2.2} />)}
      </Sc>
      <Tint kleur="#B7C4D8" o={0.45} />
      <Sneeuw n={70} snel={6} />
    </>
  );
};
/** Een rij soldaten strompelt naar het hospitaal. */
const Stoet = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.0, 1.25, 7.2]} k={[0, 0.95, -2]} fov={46}>
        {Array.from({ length: 8 }, (_, i) => <Pop key={i} pose={{ ...EXTRA(i), voet: 'bleek', mond: 'recht', ogen: 0.75, brauw: 0.6, stap: f * 0.3 + i, kantel: sw(f, 20, 0.06, i) }} pos={[(i % 2 ? 0.45 : -0.45), 0.06, -28 + i * 3.6 + f * 0.27]} h={2.1} fijn={1.2} />)}
      </Sc>
      <Tint kleur="#B7C4D8" o={0.3} />
    </>
  );
};
const Hospitaal = () => {
  const f = useCurrentFrame();
  return (
    <Kamer c={[0, 1.5, 4.8]} k={[0, 1.0, 0]} fov={46} kleur="#E6EDF0">
      {[0, 1].map((i) => (
        <group key={i}>
          <Pop pose={{ ...EXTRA(i + 1), hoed: 'bloot', mond: 'lach', ogen: 0.7, brauw: 0.3, kantel: sw(f, 50, 0.02, i), armR: [140, -330 + sw(f, 16, 30, i)] }} pos={[-0.85 + i * 1.7, 0.5, -0.8]} h={2.2} />
          <Vorm geo={DOOS} kleur="#F4F8FA" pos={[-0.85 + i * 1.7, 0.25, 0.0]} schaal={[1.6, 0.5, 2.0]} />
          <Vorm geo={DOOS} kleur="#B8352F" pos={[-0.85 + i * 1.7, 0.52, 0.3]} schaal={[1.62, 0.05, 0.6]} dikte={0} />
        </group>
      ))}
      <Bord naam="kruis" w={220} hp={220} f={tekenKruis} pos={[0, 2.5, -3.0]} h={1.4} />
      <Pop pose={{ hoed: 'zuster', tuniek: '#F4F8FA', accent: '#D8342F', huid: '#F5C6A0', mond: 'lach', ogen: 0.9, stap: f * 0.4 }} pos={[lin(f, 0, 22, 3.0, -3.0), 0.06, 1.6]} h={2.4} />
    </Kamer>
  );
};
/** Regelbord. */
const Regels = ({ zij }: { zij?: boolean }) => {
  const f = useCurrentFrame(), n = useN();
  const k = zij ? 3 : Math.min(2, Math.floor(f / 18));
  return (
    <Sc c={[0, 1.3, 6.9 - lin(f, 0, n, zij ? 0.1 : 0, zij ? 0.2 : 0.1)]} k={[0, 1.0, 0]} fov={44}>
      <Bord naam={`regels${k}`} w={640} hp={410} f={tekenKrijt(k)} pos={[-0.48, 1.0, 0]} h={1.12} />
      <Vorm geo={PAAL(0.06, 1)} kleur="#6B4A2B" pos={[-1.1, 0.5, -0.1]} />
      <Vorm geo={PAAL(0.06, 1)} kleur="#6B4A2B" pos={[0.14, 0.5, -0.1]} />
      <Pop pose={{ ...OFFICIER, brauw: -0.2, mond: 'lach', kijk: [-0.7, 0], armL: [-210, -330 - (zij ? Math.sin(f * 0.6) * 20 : 0)], kantel: sw(f, 36, 0.02) }} pos={[0.85, 0.06, 0.2]} h={2.0} />
    </Sc>
  );
};
/** Regel 1: sok wisselen. */
const Wissel = () => {
  const f = useCurrentFrame();
  const af = f < 20, vlucht = lin(f, 20, 38, 0, 1);
  return (
    <>
      <Sc c={[0.9, 1.25, 4.2]} k={[0, 1.0, 0]} fov={44}>
        <Pop pose={{ ...HERO, voet: 'sok', mond: af ? 'grijns' : 'lach', ogen: 1, brauw: af ? 0.6 : -0.3, prop: af ? 'sok' : undefined, propKleur: '#9A9784', armR: [150, -300 + sw(f, 20, 40)], kantel: sw(f, 12, 0.04) }} pos={[0, 0.06, 0.4]} h={2.3} />
        {!af && vlucht < 1 && <Bord naam="sokgrijs" w={200} hp={240} f={tekenSokB('#9A9784')} pos={[0.5 - vlucht * 2.4, 1.1 + Math.sin(vlucht * Math.PI) * 1.5, 0.5]} h={0.7} rol={vlucht * 9} />}
        {f >= 38 && <Bord naam="sokdroog" w={200} hp={240} f={tekenSokB('#F4EEDA')} pos={[0.45, 0.9, 0.5]} h={0.7} rol={0.3} />}
      </Sc>
    </>
  );
};
const Klok = () => {
  const f = useCurrentFrame(), n = useN();
  const h = lin(f, 0, n - 4, 0, 720);
  return (
    <Bg kleur="#9BC7D8">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(540 700)" stroke="#2B1A1C" strokeWidth={16}>
          <circle r={320} fill="#FFF6DE" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -270 L0 -296`} transform={`rotate(${i * 30})`} strokeWidth={14} />)}
          <path d={`M0 0 L0 -250`} transform={`rotate(${h})`} strokeWidth={18} stroke="#C5352E" />
          <path d={`M0 0 L0 -150`} transform={`rotate(${h / 12})`} strokeWidth={26} />
          <circle r={22} fill="#2B1A1C" />
        </g>
        <g transform={`translate(540 1140) scale(${1 + Math.sin(f * 0.5) * 0.04})`}>{tekst(0, 0, '2X A DAY', 150, '#FFD044')}</g>
      </svg>
    </Bg>
  );
};
/** Drie paar sokken, alle nat. */
const Drie = ({ nat }: { nat?: boolean }) => {
  const f = useCurrentFrame();
  const k = nat ? 3 : f < 14 ? 1 : f < 25 ? 2 : 3;
  return (
    <Sc c={nat ? [1.0, 1.3, 2.6] : [0.6, 1.3, 4.2]} k={nat ? [0.5, 1.15, 0] : [0, 1.1, 0]} fov={nat ? 40 : 44}>
      <Pop pose={{ ...HERO, voet: 'sok', mond: nat ? 'recht' : 'lach', ogen: nat ? knip(f, 44, 6) * 0.7 : 1, brauw: nat ? 0.4 : -0.4, prop: 'sokken', propN: k, armR: [140, -330 + sw(f, 40, 12)], kantel: sw(f, 40, 0.02) }} pos={[0, 0.06, 0.4]} h={2.4} />
      {nat && [0, 1, 2, 3].map((i) => { const q = ((f * 0.04 + i * 0.27) % 1); return <Bord key={i} naam="druppel" w={64} hp={112} f={tekenDruppel} pos={[0.65 + (i % 2) * 0.35 - 0.35 + Math.sin(i) * 0.15, 1.1 - q * 1.0, 0.7]} h={0.2} />; })}
      {nat && <Vorm geo={DOOS} kleur="#6A5C45" pos={[0.55, 0.1, 0.6]} schaal={[0.4 + f * 0.012, 0.02, 0.2 + f * 0.006]} dikte={0} />}
    </Sc>
  );
};
/** Regel 2: het blik walvisolie. */
const Blik = () => {
  const f = useCurrentFrame(), n = useN();
  const val = zacht(f, 4, 14, 3, 0.3), deksel = f > 36;
  return (
    <>
      <Sc c={[0.4, 1.0, 3.2]} k={[0, 0.7, 0]} fov={44}>
        <Vorm geo={DOOS} kleur="#B88B5A" pos={[0, 0.3, 0.4]} schaal={[1.1, 0.5, 0.8]} />
        <Bord naam="blik" w={280} hp={260} f={tekenBlik} pos={[0, 0.55 + val * 0.5 - 0.15, 0.4]} h={0.8} rol={f < 14 ? sw(f, 6, 0.08) : 0} />
        {deksel && <Bord naam="deksel" w={260} hp={70} f={tekenDeksel} pos={[0.1 + (f - 36) * 0.03, 1.4 + Math.sin(Math.min(1, (f - 36) / 14) * Math.PI) * 0.8, 0.5]} h={0.25} rol={(f - 36) * 0.5} />}
        <Pop pose={{ ...HERO, mond: 'oh', ogen: 1.1, brauw: 0.7, kijk: [0, 0.8] }} pos={[-0.2, 0.06, -1.0]} h={2.0} />
      </Sc>
    </>
  );
};
const Smeren = () => {
  const f = useCurrentFrame();
  return (
    <Sc c={[0.9, 0.95, 3.0]} k={[0, 0.7, 0]} fov={44}>
      <Pop pose={{ ...HERO, voet: 'bloot', mond: 'lach', ogen: 0.6, brauw: -0.2, kantel: 0.38, armL: [-60, -90 + Math.sin(f * 0.7) * 30], armR: [60, -90 - Math.sin(f * 0.7) * 30] }} pos={[0, 0.06, 0.4]} h={2.4} />
      {[0, 1, 2].map((i) => <Bord key={i} naam="ster" w={128} hp={128} f={tekenSter} pos={[-0.35 + i * 0.35, 0.18 + ((f * 0.04 + i * 0.3) % 0.5), 0.9]} h={0.14 + (((f + i * 5) % 12) / 12) * 0.12} />)}
    </Sc>
  );
};
const Stank = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.1, 1.2, 4.4]} k={[0, 1.0, 0]} fov={44}>
        <Pop pose={{ ...HERO, voet: 'bloot', mond: 'lach', ogen: 0.9, brauw: -0.2 }} pos={[-0.6, 0.06, 0.4]} h={2.2} />
        <Pop pose={{ ...MAAT, mond: 'gil', ogen: 0, brauw: 1, armR: [30, -440], kantel: sw(f, 5, 0.05) }} pos={[0.7, 0.06, 0.2]} h={2.2} />
        {[0, 1, 2, 3].map((i) => { const q = (f * 0.03 + i * 0.25) % 1; return <Bord key={i} naam="groen" w={256} hp={256} f={tekenWolk('#6E9A3A', '#90C04A')} pos={[-0.6 + Math.sin(q * 5 + i * 2) * 0.35, 0.3 + q * 1.8, 0.8]} h={0.4 + q * 0.5} />; })}
      </Sc>
    </>
  );
};
const Flauw = () => {
  const f = useCurrentFrame();
  const v = zacht(f, 6, 22, 0, 1);
  return (
    <Sc c={[0.0, 0.9, 4.0]} k={[0, 0.8, 0]} fov={46}>
      <Pop pose={{ ...OFFICIER, mond: v > 0.3 ? 'oh' : 'recht', ogen: v > 0.4 ? 0 : 1, brauw: 0.6, kantel: 0, stap: f < 6 ? f * 0.5 : undefined }} pos={[-0.2, 0.06 + v * 0.1, 0.5]} h={2.3} rol={v * 1.35} />
      {v > 0.5 && [0, 1, 2].map((i) => <Bord key={i} naam="ster" w={128} hp={128} f={tekenSter} pos={[-0.7 + Math.cos(f * 0.2 + i * 2.1) * 0.5, 0.5 + Math.sin(f * 0.2 + i * 2.1) * 0.12, 1.0]} h={0.25} rol={f * 0.1} />)}
    </Sc>
  );
};
/** Regel 3: zoek een maat. */
const ZoekMaat = ({ n3 = 0 }: { n3?: number }) => {
  const f = useCurrentFrame(), n = useN();
  const x = lin(f, 0, n - 4, 3.0, 0.9);
  return (
    <>
      <Sc c={[0.0, 1.25, 5.0]} k={[0, 1.0, 0]} fov={44}>
        <Pop pose={{ ...HERO, mond: n3 ? 'lach' : 'recht', ogen: 1, brauw: n3 ? -0.4 : 0.3, kijk: [n3 ? 0.9 : sw(f, 40, 1), 0], armL: n3 ? [-130, -420] : undefined, armR: n3 ? undefined : [100, -110] }} pos={[-0.45, 0.06, 0.2]} h={2.3} />
        <Pop pose={{ ...MAAT, mond: 'lach', ogen: 0.9, stap: n3 ? f * 0.5 : undefined, armR: [140, -400 + sw(f, 10, 40)] }} pos={[x, 0.06, 0.3]} h={2.3} />
      </Sc>
    </>
  );
};
/** Twee soldaten wrijven elkaars voeten. */
const Wrijf = ({ wissel }: { wissel?: boolean }) => {
  const f = useCurrentFrame();
  const zit: Partial<Pose> = { voet: 'bloot', mond: 'lach', ogen: 0.4, brauw: 0.3, stap: 1.3 };
  const buk: Partial<Pose> = { mond: 'lach', ogen: 0.8, kantel: 0.1, kijk: [0.8, 0.3], armL: [235 + Math.sin(f * 0.8) * 25, -300], armR: [275 - Math.sin(f * 0.8) * 25, -335] };
  const a = wissel ? { ...HERO } : { ...MAAT }, b = wissel ? { ...MAAT } : { ...HERO };
  return (
    <Sc c={[0, 1.0, 5.4]} k={[0, 0.65, 0]} fov={42}>
      <Vorm geo={DOOS} kleur="#B88B5A" pos={[0.5, 0.28, 0.1]} schaal={[0.9, 0.52, 0.7]} />
      <Pop pose={{ ...a, ...zit, kantel: sw(f, 6, 0.05) }} pos={[0.45, 0.55, 0.3]} h={2.0} />
      <Pop pose={{ ...b, ...buk }} pos={[-0.42, 0.06, 0.6]} h={2.0} />
      {[0, 1].map((i) => <Bord key={i} naam="ster" w={128} hp={128} f={tekenSter} pos={[-0.1 + i * 0.4, 0.75 + ((f * 0.05 + i * 0.4) % 0.6), 0.9]} h={0.13} />)}
    </Sc>
  );
};
const JaEcht = () => {
  const f = useCurrentFrame();
  const z = lin(f, 0, 36, 5.2, 3.6);
  return (
    <Sc c={[0.15, 1.25, z]} k={[0, 1.2, 0]} fov={40}>
      <Pop pose={{ ...HERO, voet: 'bloot', mond: 'recht', ogen: 0.55, brauw: 0.1, prop: undefined }} pos={[-0.5, 0.06, 0.3]} h={2.4} />
      <Pop pose={{ ...MAAT, voet: 'bloot', mond: 'recht', ogen: f < 24 ? 0.55 : 0.05 + 0.5 * (f > 26 ? 1 : 0), brauw: 0.1 }} pos={[0.55, 0.06, 0.3]} h={2.4} />
    </Sc>
  );
};
const Werkt = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.0, 1.0, 6.5]} k={[0, 2.0, 0]} fov={46}>
        <Pop pose={{ ...HERO, mond: 'lach', ogen: 1, brauw: -0.4, stap: f * 0.4, kantel: sw(f, 16, 0.05) }} pos={[-0.5, 0.06, lin(f, 0, 40, -3, 2.2)]} h={2.2} />
        <Pop pose={{ ...MAAT, mond: 'lach', ogen: 1, brauw: -0.4, stap: f * 0.4 + 1, kantel: sw(f, 16, 0.05, 1) }} pos={[0.5, 0.06, lin(f, 0, 40, -3.5, 1.8)]} h={2.2} />
        <Bord naam="zon" w={512} hp={512} f={tekenZon} pos={[0.3, 4.4, -14]} h={7} rol={f * 0.01} />
      </Sc>
      <Tint kleur="#FFE9A8" o={0.35} />
    </>
  );
};
/** Oma's breien. */
const Omas = () => {
  const f = useCurrentFrame();
  return (
    <Kamer c={[0, 1.5, 6.2]} k={[0, 1.2, 0]} fov={46}>
      <Bord naam="raam" w={320} hp={320} f={(c) => { ink(c, new Path2D('M20 20 L300 20 L300 300 L20 300Z'), '#BFD8EE', 14); c.strokeStyle = INKT; c.lineWidth = 12; c.beginPath(); c.moveTo(160, 20); c.lineTo(160, 300); c.moveTo(20, 160); c.lineTo(300, 160); c.stroke(); }} pos={[2.2, 1.0, -3.0]} h={2.2} />
      {[0, 1].map((i) => (
        <group key={i}>
          <Vorm geo={DOOS} kleur="#8E4A3A" pos={[-0.8 + i * 1.6, 0.35, 0.0]} schaal={[1.3, 0.7, 0.9]} />
          <Pop pose={{ hoed: 'grijs', tuniek: i ? '#5C7FA8' : '#8B5A8C', accent: '#E3A93B', huid: '#F0C8A0', mond: 'lach', ogen: knip(f, 90, i * 30), brauw: 0.3, prop: 'breien', armR: [60, -140 + sw(f, 10, 18, i)], kantel: sw(f, 60, 0.03, i) }} pos={[-0.8 + i * 1.6, 0.55, 0.0]} h={2.3} />
        </group>
      ))}
    </Kamer>
  );
};
const Kinderen = () => {
  const f = useCurrentFrame();
  return (
    <Kamer c={[0, 1.4, 6.0]} k={[0, 1.2, 0]} fov={46} kleur="#DCE8D0">
      <Bord naam="bord-sokken" w={640} hp={410} f={(c) => { ink(c, new Path2D('M10 10 L630 10 L630 400 L10 400Z'), '#2F4A3C', 16); c.font = `92px ${DIK}`; c.fillStyle = '#F6F1DE'; c.textAlign = 'center'; c.fillText('SOCKS', 320, 150); c.fillText('FOR THE FRONT', 320, 270); }} pos={[0, 1.7, -2.9]} h={2.0} />
      {[0, 1, 2].map((i) => (
        <group key={i}>
          <Vorm geo={DOOS} kleur="#B8834F" pos={[-0.95 + i * 0.95, 0.5, 0.2]} schaal={[1.3, 0.12, 0.7]} />
          <Pop pose={{ hoed: 'muts', tuniek: ['#D8584A', '#4F8FC4', '#E3B04A'][i], accent: ['#3E8E7E', '#C43A31', '#5577B8'][i], huid: ['#F2BE90', '#E3AE80', '#F0C8A0'][i], mond: 'lach', ogen: 1, brauw: -0.2, prop: 'breien', armR: [60, -140 + sw(f, 8, 20, i)], kantel: sw(f, 40, 0.03, i) }} pos={[-0.95 + i * 0.95, 0.06, 0.8]} h={1.7} />
        </group>
      ))}
    </Kamer>
  );
};
/** Pakket dichtbinden, dan met de trein naar het front (getekend). */
const PakketTrein = () => {
  const f = useCurrentFrame();
  const split = T(13, 9) - T(13, 7), t = f - split;
  return (
    <Bg kleur={f < split ? '#D9C8A0' : '#9BD0E8'}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round">
        {f < split ? (
          <g transform={`translate(540 960) scale(${1.2 + f * 0.004})`} stroke="#2B1A1C" strokeWidth={12}>
            <rect x={-260} y={-190} width={520} height={380} fill="#B88B5A" />
            <path d={`M0 -190 L0 ${-190 + Math.min(1, f / 8) * 380} M-260 0 L${-260 + Math.min(1, f / 12) * 520} 0`} stroke="#F2E6C8" strokeWidth={22} />
            {f > 10 && <ellipse cx={0} cy={0} rx={50} ry={34} fill="#F2E6C8" />}
            {f > 12 && <g transform={`translate(150 -110) rotate(-6) scale(${1 + Math.max(0, 1 - (f - 12) * 0.25)})`}><rect x={-60} y={-50} width={120} height={100} fill="#FFF3DA" stroke="#C5352E" strokeWidth={10} /><text x={0} y={22} textAnchor="middle" fontFamily={DIK} fontSize={56} fill="#C5352E" stroke="none">FRONT</text></g>}
          </g>
        ) : (
          <>
            <path d="M-20 1300 C200 1200 400 1240 600 1220 C800 1200 960 1160 1100 1200 L1100 1920 L-20 1920Z" fill="#8CC24A" stroke="#2B1A1C" strokeWidth={12} />
            <g transform={`translate(${-150 + t * 28} 1160)`} stroke="#2B1A1C" strokeWidth={10}>
              <rect x={0} y={-110} width={230} height={150} fill="#C5352E" /><rect x={20} y={-200} width={80} height={90} fill="#C5352E" /><rect x={110} y={-160} width={110} height={50} fill="#3A3A44" />
              {[0, 1, 2].map((i) => <g key={i}><rect x={250 + i * 250} y={-90} width={230} height={130} fill="#6B4A2B" /><rect x={290 + i * 250} y={-150} width={150} height={60} fill="#B88B5A" /></g>)}
              {Array.from({ length: 3 }, (_, i) => <circle key={i} cx={40 + i * 60} cy={50} r={26} fill="#2B1A1C" />)}
              {[0, 1, 2].map((i) => <circle key={i} cx={-30 - i * 60 - ((t * 3) % 60)} cy={-260 - i * 40} r={30 + i * 14} fill="#F4F7FA" stroke="none" opacity={0.9 - i * 0.2} />)}
            </g>
          </>
        )}
      </svg>
    </Bg>
  );
};
const Modder = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.0, 5.6, 9.5 + f * 0.02]} k={[0, 0.2, -3]} water={0.3} fov={50}>
        <Pop pose={{ ...HERO, mond: 'recht', ogen: 0.7, brauw: 0.5, kantel: sw(f, 40, 0.02) }} pos={[0, 0.06, 0]} h={2.0} />
      </Sc>
      <Tint kleur="#B79B72" o={0.6} />
    </>
  );
};
const Pak = () => {
  const f = useCurrentFrame();
  const open = f > 18;
  return (
    <>
      <Sc c={[0.5, 1.2, 3.8]} k={[0, 1.1, 0]} fov={42}>
        <Pop pose={{ ...HERO, voet: 'sok', mond: open ? 'lach' : 'oh', ogen: 1.1, brauw: open ? -0.5 : 0.4, prop: open ? 'sok' : 'pakket', propKleur: '#F4EEDA', armR: [140, -330 + sw(f, 14, open ? 10 : 24)] }} pos={[0, 0.06, 0.2]} h={2.4} />
        {open && [0, 1, 2, 3, 4].map((i) => <Bord key={i} naam="ster" w={128} hp={128} f={tekenSter} pos={[0.2 + Math.cos(f * 0.15 + i * 1.3) * 0.7, 1.4 + Math.sin(f * 0.15 + i * 1.3) * 0.5, 0.8]} h={0.14 + (((f + i * 4) % 10) / 10) * 0.12} rol={f * 0.05} />)}
      </Sc>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(255,214,120,.55), transparent 70%)', opacity: open ? 1 : 0 }} />
    </>
  );
};
const Briefje = () => {
  const f = useCurrentFrame(), n = useN();
  const z = lin(f, 0, n, 1, 1.18);
  return (
    <Bg kleur="#7A5A3A">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={0} y={i * 170} width={1080} height={164} fill={i % 2 ? '#8A6642' : '#7A5A3A'} stroke="#2B1A1C" strokeWidth={8} />)}
        <g transform={`translate(540 880) rotate(${-4 + sw(f, 60, 1)}) scale(${z})`} stroke="#2B1A1C" strokeWidth={14}>
          <rect x={-330} y={-420} width={660} height={840} fill="#FFF6DE" />
          {tekst(0, -200, 'KEEP', 130, '#3A2A5A')}
          {tekst(0, -60, 'WARM!', 130, '#3A2A5A')}
          <path d="M0 250 C-120 130 -80 40 0 100 C80 40 120 130 0 250Z" fill="#D8342F" />
          <path d={`M-250 340 q${Math.min(1, f / 24) * 500} -30 0 0`} fill="none" stroke="#8E7F78" strokeWidth={8} />
        </g>
        <g transform="translate(850 1500) rotate(14) scale(1.4)" stroke="#2B1A1C" strokeWidth={9}>
          <path d="M-60 -170 L60 -170 L62 -30 Q150 -20 156 50 Q150 130 40 130 Q-80 130 -76 20Z" fill="#F4EEDA" /><path d="M-60 -170 L60 -170 L60 -120 L-60 -120Z" fill="#B8352F" />
        </g>
      </svg>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,214,120,.4), transparent 70%)' }} />
    </Bg>
  );
};
const Einde = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc c={[0.0, 1.0, 5.2]} k={[0, 1.55, 0]} fov={44}>
        <Vorm geo={DOOS} kleur="#B88B5A" pos={[0, 0.3, 0.2]} schaal={[1.9, 0.5, 0.9]} />
        <Pop pose={{ ...HERO, voet: 'sok', mond: 'lach', ogen: knip(f, 80, 20), brauw: -0.5, kantel: sw(f, 70, 0.02) }} pos={[-0.45, 0.58, 0.2]} h={2.0} />
        <Pop pose={{ ...MAAT, voet: 'sok', mond: 'lach', ogen: knip(f, 80, 50), brauw: -0.5, kantel: sw(f, 70, 0.02, 2) }} pos={[0.5, 0.58, 0.2]} h={2.0} />
      </Sc>
      <Tint kleur="#FFE9B8" o={0.3} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', transform: `rotate(-3deg) scale(${0.7 + veer(f, 4) * 0.3})` }}>
        <div style={{ background: '#FFF6DE', border: '10px solid #2B1A1C', padding: 18, width: 560 }}>
          <Img src={staticFile('toon/first-world-war-4.webp')} style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} />
          <div style={{ fontFamily: DIK, fontSize: 52, textAlign: 'center', color: '#2B1A1C', marginTop: 10 }}>CHAPTER 4: THE TRENCHES</div>
        </div>
      </div>
    </>
  );
};

// ---------- montage ----------
const SHOTS: [ReactNode, number][] = [
  [<Open1 key="1" />, 0], [<Open2 key="2" />, T(0, 6)], [<LaarsUit key="3" />, T(1, 0)], [<Rij key="4" />, T(1, 4)], [<Glas key="5" />, T(1, 9)],
  [<Kaart key="6" />, T(2, 0)], [<Kaart key="7" pan />, T(2, 7)], [<Stijgt key="8" />, T(2, 12)],
  [<Dagen key="9" />, T(3, 0)], [<Bleek key="10" />, T(3, 6)], [<Gezwollen key="11" />, T(3, 10)], [<Stempel key="12" />, T(3, 13)],
  [<SokLaars key="13" />, T(4, 0)], [<Rillen key="14" />, T(4, 4)], [<Droog key="15" />, T(4, 8)],
  [<Winter key="16" />, T(5, 0)], [<Stoet key="17" />, T(5, 4)], [<Hospitaal key="18" />, T(5, 10)],
  [<Regels key="19" />, T(6, 0)], [<Regels key="20" zij />, T(6, 5)],
  [<Wissel key="21" />, T(7, 0)], [<Klok key="22" />, T(7, 6)],
  [<Drie key="23" />, T(8, 0)], [<Drie key="24" nat />, T(8, 4)],
  [<Blik key="25" />, T(9, 0)], [<Smeren key="26" />, T(9, 6)], [<Stank key="27" />, T(9, 8)], [<Flauw key="28" />, T(9, 11)],
  [<ZoekMaat key="29" />, T(10, 0)], [<ZoekMaat key="30" n3={1} />, T(10, 2)], [<Wrijf key="31" />, T(10, 5)], [<Wrijf key="32" wissel />, T(10, 9)],
  [<JaEcht key="33" />, T(11, 0)], [<Werkt key="34" />, T(12, 0)],
  [<Omas key="35" />, T(13, 0)], [<Kinderen key="36" />, T(13, 4)], [<PakketTrein key="37" />, T(13, 7)],
  [<Modder key="38" />, T(14, 0)], [<Pak key="39" />, T(14, 5)], [<Briefje key="40" />, T(14, 12)],
  [<Einde key="41" />, T(15, 0)],
];

const e = (n: string) => `toon/eleven/${n}.wav`, t = (n: string) => `toon/sfx-${n}.wav`, w = (n: string) => `watals-sfx/${n}.wav`;
const s = (sec: number) => fr(sec);
/** [bestand, frame, volume] */
const SFX: [string, number, number][] = [
  [e('laars'), 10, 0.55], [e('plank'), 26, 0.35], [e('plank'), 56, 0.35], [e('popop'), T(0, 10), 0.45],
  [e('laars'), T(1, 1), 0.55], [e('klodder'), T(1, 1) + 20, 0.4], [e('plank'), T(1, 4) + 6, 0.3], [e('plank'), T(1, 4) + 34, 0.3],
  [e('knipper'), T(1, 9) + 4, 0.4], [e('knipper'), T(1, 9) + 22, 0.4], [e('knipper'), T(1, 9) + 38, 0.4],
  [e('krabbel'), T(2, 0) + 4, 0.5], [w('whoosh'), T(2, 7) - 2, 0.3], [e('meeuw'), T(2, 8), 0.3], [e('vlag'), T(2, 11), 0.4],
  [e('plons'), T(2, 12) + 8, 0.3], [e('druppel'), T(2, 12) + 28, 0.4], [e('plons'), T(2, 12) + 46, 0.3],
  [e('popop'), T(3, 0), 0.3], [e('druppel'), T(3, 0) + 10, 0.4], [e('popop'), T(3, 0) + 14, 0.3], [e('popop'), T(3, 0) + 30, 0.3],
  [e('knipper'), T(3, 6) + 22, 0.4], [e('opblaas'), T(3, 10) + 3, 0.55], [e('opblaas'), T(3, 10) + 24, 0.5],
  [t('hout'), T(3, 13) + 3, 0.7], [w('inslag'), T(3, 13) + 3, 0.35],
  [e('natsok'), T(4, 0) + 9, 0.7], [e('uitglij'), T(4, 0) + 26, 0.3], [e('popop'), T(4, 0) + 40, 0.3],
  [e('poef'), T(4, 4) + 24, 0.4], [e('knipper'), T(4, 8) + 12, 0.4],
  [e('plank'), T(5, 0) + 12, 0.25], [e('plank'), T(5, 4) + 4, 0.4], [e('plank'), T(5, 4) + 18, 0.4], [e('plank'), T(5, 4) + 32, 0.4], [e('plank'), T(5, 4) + 46, 0.4], [e('klok'), T(5, 10) + 2, 0.35],
  [e('kaart'), T(6, 0), 0.4], [e('krabbel'), T(6, 0) + 8, 0.5], [e('krabbel'), T(6, 0) + 26, 0.5], [e('krabbel'), T(6, 0) + 44, 0.5],
  [e('popop'), T(7, 0), 0.4], [e('zeil'), T(7, 0) + 22, 0.4], [e('natsok'), T(7, 0) + 34, 0.55], [e('klok'), T(7, 6) + 2, 0.4], [e('klok'), T(7, 6) + 18, 0.4],
  [e('popop'), T(8, 1), 0.35], [e('popop'), T(8, 2), 0.35], [e('popop'), T(8, 3), 0.35],
  [e('druppel'), T(8, 4) + 6, 0.5], [e('wring'), T(8, 4) + 14, 0.4], [e('druppel'), T(8, 4) + 28, 0.5], [e('druppel'), T(8, 4) + 44, 0.5],
  [e('popop'), T(9, 0), 0.4], [t('plop'), T(9, 0) + 12, 0.5], [e('blik'), T(9, 0) + 38, 0.6],
  [e('klodder'), T(9, 6) + 2, 0.35], [e('klodder'), T(9, 6) + 12, 0.35],
  [e('stank'), T(9, 8) + 4, 0.5], [e('uitglij'), T(9, 11) + 6, 0.5], [t('hout'), T(9, 11) + 20, 0.5],
  [e('popop'), T(10, 0), 0.4], [e('plank'), T(10, 2) + 3, 0.3], [e('plank'), T(10, 2) + 17, 0.3], [e('grinnik'), T(10, 2) + 20, 0.3],
  [e('klodder'), T(10, 5) + 4, 0.2], [e('giechel'), T(10, 5) + 10, 0.4], [e('klodder'), T(10, 9) + 4, 0.2], [e('giechel'), T(10, 9) + 14, 0.4],
  [e('knipper'), T(11, 0) + 24, 0.3],
  [e('popop'), T(12, 0) + 2, 0.35], [e('plank'), T(12, 0) + 6, 0.3], [e('plank'), T(12, 0) + 20, 0.3], [e('meeuw'), T(12, 0) + 8, 0.2],
  [e('breien'), T(13, 0) + 6, 0.5], [e('breien'), T(13, 4) - 10, 0.45], [e('pakket'), T(13, 7), 0.55], [e('trein'), T(13, 9), 0.5],
  [e('druppel'), T(14, 0) + 20, 0.25], [e('pakket'), T(14, 5) + 2, 0.5], [e('popop'), T(14, 5) + 24, 0.35], [e('kaart'), T(14, 12) + 4, 0.4],
  [e('popop'), T(15, 0) + 3, 0.4],
];

/** Muziek wisselt mee: [bestand, van, tot, startFrom (frames), volume]. Stilte vóór "Yes, really." en tot "And slowly". */
const MUZIEK: [string, number, number, number, number][] = [
  ['lg-komisch', 0, T(2, 0) + 12, 0, 0.26],
  ['lg-zorg', T(2, 0), T(4, 8) + 20, 0, 0.3],
  ['lg-zorg', T(4, 8) + 10, T(6, 0) + 30, s(2), 0.28],
  ['lg-komisch', T(6, 0) - 6, T(10, 12) - 2, s(3), 0.26],
  ['lg-teder', T(12, 0) - 4, LOOPGRAAF_DUUR, 0, 0.3],
];

const ACCENT = /^(boots|trench|foot|numb|swollen|sick|thousands|hospital|strange|socks?|wet|whale|friend|really|works|knit|front|mud|dry|letter|never|history|full|cold|hundred|switzerland|rule)/i;
const maakBlokken = (zinnen: Zin[]) => zinnen.flatMap((z) => {
  const uit: { t: string; a: number; k: boolean }[] = [];
  let open = false;
  for (const { w: wd, a } of z.woorden) {
    const l = uit[uit.length - 1];
    if (open && l && `${l.t} ${wd}`.length <= 14) { l.t += ` ${wd}`; l.k ||= ACCENT.test(wd.replace(/^"/, '')); }
    else uit.push({ t: wd.replace(/"/g, ''), a, k: ACCENT.test(wd.replace(/^"/, '')) });
    open = !/[.,!?]$/.test(wd);
  }
  return uit;
});
const BLOKKEN = maakBlokken(Z);
/** Ondertitels binnen de veilige zone van IG en YouTube Shorts (onder 1330 niet, boven 1560 niet). */
const Ondertitel = () => {
  const f = useCurrentFrame();
  const b = BLOKKEN[Math.max(0, BLOKKEN.findLastIndex((x) => f >= fr(x.a) - 1))];
  const sc = b.a === 0 ? 1 : zacht(f - fr(b.a) + 1, 0, 4, 0.8, 1);
  return <div style={{ position: 'absolute', left: 60, right: 140, top: 1330, textAlign: 'center', fontFamily: DIK, fontSize: b.t.length > 13 ? 100 : 114, lineHeight: 1, textTransform: 'uppercase', color: b.k ? '#FFD044' : '#fff', WebkitTextStroke: '20px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${sc})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>{b.t}</div>;
};

export const Loopgraaf = () => (
  <AbsoluteFill style={{ background: '#69BDEB' }}>
    {SHOTS.map(([sh, a], i) => <Sequence key={i} from={a} durationInFrames={(SHOTS[i + 1]?.[1] ?? LOOPGRAAF_DUUR) - a}>{sh}</Sequence>)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(40,25,10,.3) 100%)' }} />
    <Ondertitel />
    <Audio src={staticFile('toon/loopgraaf-stem.wav')} />
    {MUZIEK.map(([n, a, b, sf, v], i) => <Sequence key={i} from={a} durationInFrames={b - a}><Audio src={staticFile(`toon/eleven/muziek-${n}.mp3`)} startFrom={sf} volume={(f) => v * lin(f, 0, 6, 0, 1) * lin(f, b - a - 8, b - a, 1, 0)} /></Sequence>)}
    {SFX.map(([n, a, v], i) => <Sequence key={i} from={a} durationInFrames={90}><Audio src={staticFile(n)} volume={v} /></Sequence>)}
  </AbsoluteFill>
);

// ---------- kaart (zee naar Zwitserland) ----------
function Kaart({ pan }: { pan?: boolean }) {
  const f = useCurrentFrame(), n = useN();
  const p = pan ? 1 : lin(f, 3, n - 4, 0, 1);
  const s2 = pan ? 1.5 : 1;
  const [cx, cy] = pan ? [lin(f, 4, 28, 330, 780), lin(f, 4, 28, 520, 1440)] : [540, 960];
  const route = 'M250 380 C330 520 280 640 380 760 S520 960 560 1100 S700 1300 790 1470';
  return (
    <Bg kleur="#EAD9A8">
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round">
        <g transform={`translate(${540 - cx * s2} ${960 - cy * s2}) scale(${s2})`}>
          <path d="M-40 -40 H560 C500 220 340 300 250 420 C150 520 60 560 -40 580Z" fill="#4FA8C8" stroke="#2B1A1C" strokeWidth={10} />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${40 + (i % 4) * 110} ${60 + Math.floor(i / 4) * 120 + Math.sin(f * 0.2 + i) * 6} q20 -16 40 0 t40 0`} stroke="#CFEFF7" strokeWidth={7} fill="none" />)}
          {Array.from({ length: 26 }, (_, i) => { const x = 420 + random(`kx${i}`) * 600, y = 150 + random(`ky${i}`) * 1100; return <ellipse key={i} cx={x} cy={y} rx={22} ry={34} fill={i % 2 ? '#7DA84A' : '#5C9A38'} stroke="#2B1A1C" strokeWidth={5} />; })}
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${640 + i * 90} 1540 l60 -150 l60 150Z`} fill="#C9D6DE" stroke="#2B1A1C" strokeWidth={9} />)}
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${676 + i * 90} 1470 l24 -60 l24 60Z`} fill="#fff" stroke="#2B1A1C" strokeWidth={5} />)}
          <path d="M860 1540 V1300" stroke="#2B1A1C" strokeWidth={10} />
          <g transform={`translate(860 1300) skewY(${Math.sin(f * 0.3) * 4})`}><rect width={110} height={76} fill="#D8342F" stroke="#2B1A1C" strokeWidth={7} /><path d="M55 14V62M24 38H86" stroke="#fff" strokeWidth={16} /></g>
          <path d={route} fill="none" stroke="#2B1A1C" strokeWidth={40} strokeDasharray={1700} strokeDashoffset={1700 * (1 - p)} />
          <path d={route} fill="none" stroke="#B2693A" strokeWidth={24} strokeDasharray={1700} strokeDashoffset={1700 * (1 - p)} />
          {p > 0.55 && <g transform="translate(560 1060)">{tekst(0, 0, '700 KM', 96, '#FFD044', -8)}</g>}
          {tekst(190, 190, 'NORTH SEA', 70, '#fff')}
          {tekst(880, 1700, 'SWITZERLAND', 64, '#fff')}
        </g>
      </svg>
    </Bg>
  );
}
