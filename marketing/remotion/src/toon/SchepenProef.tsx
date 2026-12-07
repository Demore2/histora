import { loadFont } from '@remotion/google-fonts/LilitaOne';
import { useMemo, type FC } from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import type { Pose } from './poppetje';
import { BOL, CIL, doek, DOOS, GEEN_LOGS, Heuvel, hoogte, Huizen, Loper, PAAL, padX, Plons, Pop, Schip, SleeSchip, Toneel, Vorm, Water, type Huis, type V3 } from './wereld';

/** Proef toon-stijl: "Ships Over the Hill" (app: The Fall of Constantinople, hoofdstuk 3). */

export const { fontFamily: DIK } = loadFont('normal', { weights: ['400'], subsets: ['latin'] });
export const lin = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
export const zacht = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
export const veer = (f: number, a: number) => (f < a ? 0 : 1 - Math.exp(-(f - a) * 0.32) * Math.cos((f - a) * 0.75));

export const WACHT: Pose = { hoed: 'helm', tuniek: '#7A3E8E', accent: '#C43A31' };

export const Muur = ({ z, y, x0 = -8, n = 14 }: { z: number; y: number; x0?: number; n?: number }) => {
  const plek = useMemo(() => Array.from({ length: n }, (_, i) => ({ p: [x0 + i * 1.25, y + 0.3, z] as V3, s: [0.72, 0.75, 0.6] as V3, k: i % 2 ? '#EAD3A6' : '#E2C794' })), [x0, n, y, z]);
  return (
    <>
      <Vorm geo={DOOS} plekken={plek} dikte={0.035} />
      <Vorm geo={DOOS} kleur="#DDBF8A" pos={[x0 + (n * 1.25) / 2, y - 1.6, z]} schaal={[n * 1.25 + 2, 3.1, 0.7]} dikte={0.02} />
      <Vorm geo={DOOS} kleur="#C9A873" pos={[x0 + (n * 1.25) / 2, y - 1.05, z + 3]} schaal={[n * 1.25 + 2, 0.2, 6]} dikte={0} />
    </>
  );
};

/** 1. Wakker worden: gapen, omkijken, gillen. De vloot komt achter hem de heuvel af. */
export const S1 = () => {
  const f = useCurrentFrame();
  const schrik = veer(f, 31);
  const om = f >= 19 && f < 31;
  const pose: Pose =
    f < 19
      ? { ...WACHT, ogen: 0, mond: 'gaap', brauw: 0.4, armR: [150, -520 - Math.sin(f * 0.2) * 14], armL: [-104, -170], hoofd: -0.08 + Math.sin(f * 0.16) * 0.05 }
      : om
        ? { ...WACHT, ogen: 0.85, mond: 'recht', kijk: [1, -0.5], hoofd: 0.1, armR: [116, -170], armL: [-112, -160] }
        : { ...WACHT, ogen: 1 + 0.42 * schrik, pupil: 8, mond: 'gil', brauw: 1, zweet: true, hoofd: Math.sin(f * 1.7) * 0.025, armL: [-150, -476 - schrik * 22], armR: [150, -476 - schrik * 22] };
  const zoom = zacht(f, 31, 38, 0, 1);
  return (
    <Toneel pos={[0.15, 4.7, 26.2 - zoom * 0.7 - f * 0.004]} kijk={[0.1, 5.15, 4]} fov={34} midden={[0, 4, 2]}>
      <Heuvel f={f} />
      {[0, 1, 2, 3, 4, 5].map((i) => <SleeSchip key={i} z={-1.5 - i * 6.2 + f * 0.055} f={f} soort={i} schaal={0.95} trekkers={i < 4 ? 6 : 2} />)}
      <Schip pos={[-3.9, -0.5, 8.5]} rot={[Math.sin(f * 0.08) * 0.03, 0.75, Math.sin(f * 0.1) * 0.04]} schaal={0.75} soort={1} />
      <Muur z={20.2} y={2.75} />
      <Pop pose={pose} pos={[f < 31 ? -0.12 : -0.12 + zoom * 0.14, 3.2 + (f >= 31 ? schrik * 0.1 : 0), 21.3]} h={2.7} fijn={2} />
    </Toneel>
  );
};

/** 2. Laag bij de grond: de galei dendert naar de camera, mannen rennen ervoor weg. */
export const S2 = () => {
  const f = useCurrentFrame();
  const z = -14.5 + f * 0.17;
  const c: V3 = [padX(-1.5) + 1.0, hoogte(padX(-1.5), -1.5) + 0.75, -1.5];
  return (
    <Toneel pos={[c[0] + Math.sin(f * 1.9) * 0.02, c[1] + Math.cos(f * 2.3) * 0.025, c[2]]} kijk={[padX(-10), hoogte(padX(-10), -10) + 2.0, -10]} fov={50} rol={-0.06} midden={[0, 6, -10]} bereik={24}>
      <Heuvel f={f + 52} />
      <SleeSchip z={z} f={f} soort={0} schaal={1.2} trekkers={0} />
      <SleeSchip z={z - 9} f={f} soort={1} schaal={1.1} trekkers={0} />
      {Array.from({ length: 9 }, (_, i) => {
        const lz = z + 4.7 + Math.floor(i / 3) * 0.85 + (i % 3) * 0.2, lx = padX(lz) + ((i % 3) - 1) * 0.92 + (Math.floor(i / 3) % 2) * 0.35;
        return <Loper key={i} soort={i + 1} f={f * 1.3} pos={[lx, hoogte(lx, lz) + 0.12, lz]} h={1.45} />;
      })}
    </Toneel>
  );
};

const stadHoogte = (x: number, z: number) => 1.2 + 5.2 * Math.exp(-((x - 1) ** 2) / 170 - (z + 30) ** 2 / 130);
const STAD: Huis[] = Array.from({ length: 210 }, (_, i) => {
  const x = -26 + random(`sx${i}`) * 52, z = -17.5 - random(`sz${i}`) * 20;
  return { x, y: stadHoogte(x, z) - 0.4, z, s: 1.25 + random(`ss${i}`) * 0.75, r: random(`sr${i}`) * 0.8 - 0.4 };
}).filter((h) => !(Math.abs(h.x - 1) < 5.4 && h.z > -34 && h.z < -22));
export const TORENS = [-28, -20, -12, -4.4, 5.6, 13, 21];
const steen = (bogen: boolean) =>
  doek(512, 256, (c) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 512, 256);
    if (bogen) {
      c.fillStyle = '#7A4038';
      for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { const x = 34 + i * 68, y = 70 + r * 100; c.beginPath(); c.arc(x + 18, y, 18, Math.PI, 0); c.lineTo(x + 36, y + 42); c.lineTo(x, y + 42); c.fill(); }
      c.fillStyle = '#E8B08E';
      c.fillRect(0, 126, 512, 10);
      return;
    }
    c.strokeStyle = '#B99465';
    c.lineWidth = 4;
    for (let i = 0; i < 46; i++) { const x = Math.floor(random(`bx${i}`) * 16) * 32, y = Math.floor(random(`by${i}`) * 12) * 21 + 4, w = 34 + random(`bw${i}`) * 30; c.strokeRect(x, y, w, 17); }
  });
const CIPS = Array.from({ length: 40 }, (_, i) => { const x = -24 + random(`cx${i}`) * 48, z = -18 - random(`cz${i}`) * 18; return { p: [x, stadHoogte(x, z) + 1.6, z] as V3, s: [0.5, 1.9, 0.5] as V3, k: i % 2 ? '#2F7D4B' : '#4A9A55' }; }).filter((b) => Math.abs(b.p[0] - 1) > 5.5);
const KOEPEL = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);

export const Stad = () => {
  const grond = useMemo(() => {
    const g = new THREE.PlaneGeometry(90, 34, 70, 34).rotateX(-Math.PI / 2).translate(0, 0, -31);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, stadHoogte(p.getX(i), p.getZ(i)) - 0.3);
    g.computeVertexNormals();
    return g;
  }, []);
  const kantelen = useMemo(() => Array.from({ length: 66 }, (_, i) => ({ p: [-32 + i, 3.6, -14] as V3, s: [0.55, 0.6, 0.9] as V3, k: '#EAD3A6' })), []);
  const banden = useMemo(() => [1.1, 2.3].map((y) => ({ p: [0, y, -13.48] as V3, s: [66, 0.28, 0.1] as V3, k: '#C76B4A' })), []);
  const torens = useMemo(() => TORENS.map((x) => ({ p: [x, 2.6, -13.6] as V3, s: [2.2, 5.6, 2.2] as V3, k: '#E6CB98' })), []);
  const kap = useMemo(() => TORENS.flatMap((x) => [-0.8, 0, 0.8].map((d) => ({ p: [x + d, 5.65, -12.8] as V3, s: [0.5, 0.55, 0.5] as V3, k: '#EAD3A6' }))), []);
  const spleten = useMemo(() => TORENS.map((x) => ({ p: [x, 3.6, -12.47] as V3, s: [0.22, 0.95, 0.06] as V3, k: '#4A2C28' })), []);
  const { muur, toren, boog } = useMemo(() => { const m = steen(false); m.wrapS = THREE.RepeatWrapping; m.repeat.set(9, 1); return { muur: m, toren: steen(false), boog: steen(true) }; }, []);
  const b = stadHoogte(1, -28);
  return (
    <>
      <Vorm geo={grond} kleur="#8DBB55" dikte={0} />
      <Vorm geo={DOOS} kleur="#E2C794" pos={[0, 1.5, -14]} schaal={[66, 3.8, 0.9]} map={muur} dikte={0.015} />
      <Vorm geo={DOOS} plekken={kantelen} dikte={0.05} />
      <Vorm geo={DOOS} plekken={banden} dikte={0} />
      <Vorm geo={DOOS} plekken={torens} map={toren} dikte={0.03} />
      <Vorm geo={DOOS} plekken={spleten} dikte={0} />
      <Vorm geo={DOOS} plekken={kap} dikte={0.06} />
      <Huizen plek={STAD} />
      <Vorm geo={BOL} plekken={CIPS} dikte={0.06} />
      {/* Hagia Sophia, 1453: nog zonder minaretten */}
      <group position={[1, b - 0.6, -28]} scale={1.15}>
        <Vorm geo={DOOS} kleur="#EDB08A" pos={[0, 1.6, 0]} schaal={[7.4, 3.6, 6.4]} map={boog} dikte={0.015} />
        <Vorm geo={DOOS} kleur="#E39D78" pos={[0, 4, 0]} schaal={[4.9, 1.6, 4.9]} map={boog} dikte={0.015} />
        {[-1, 1].map((k) => <Vorm key={k} geo={KOEPEL} kleur="#8FA9B8" pos={[k * 2.5, 3.4, 0.6]} schaal={[1.7, 1.6, 2]} dikte={0.03} />)}
        {[-1, 1].map((k) => <Vorm key={k} geo={DOOS} kleur="#D98E68" pos={[k * 2.7, 2.4, 3.3]} schaal={[0.9, 4.6, 0.9]} dikte={0.04} />)}
        <Vorm geo={CIL} kleur="#F3C6A2" pos={[0, 5.1, 0]} schaal={[2.45, 0.9, 2.45]} dikte={0.02} />
        <Vorm geo={KOEPEL} kleur="#9DB7C6" pos={[0, 5.5, 0]} schaal={[2.6, 1.9, 2.6]} dikte={0.025} />
        <Vorm geo={DOOS} kleur="#F0BE50" pos={[0, 7.95, 0]} schaal={[0.14, 1.2, 0.14]} dikte={0.25} />
        <Vorm geo={DOOS} kleur="#F0BE50" pos={[0, 8.15, 0]} schaal={[0.66, 0.14, 0.14]} dikte={0.2} />
      </group>
    </>
  );
};

const BALK = PAAL(0.36, 2.1);
const SCHAKEL = new THREE.TorusGeometry(0.5, 0.17, 12, 26).scale(1.45, 1, 1);
/** Ketting van links voor naar rechts achter, op drijvende balken. */
export const Ketting = ({ f, schok = 0, z = 0 }: { f: number; schok?: number; z?: number }) => {
  const n = 34;
  const y = (x: number) => 0.62 + Math.sin(f * 0.1 + x * 0.5) * 0.07 + Math.sin(x * 2.2 + f) * 0.1 * schok;
  const schakels = Array.from({ length: n }, (_, i) => { const x = -17 + i * 1.02; return { p: [x, y(x), z + schok * 0.5 * Math.exp(-x * x * 0.12)] as V3, r: [i % 2 ? Math.PI / 2 : 0.25, 0, 0] as V3, k: i % 2 ? '#8795A3' : '#A3B1BD' }; });
  const balken = Array.from({ length: 12 }, (_, i) => { const x = -16.5 + i * 3.06; return { p: [x, y(x) - 0.62, z] as V3, r: [Math.PI / 2, 0, 0] as V3, k: i % 2 ? '#A86C3C' : '#93582F' }; });
  return <><Vorm geo={SCHAKEL} plekken={schakels} dikte={0.045} /><Vorm geo={BALK} plekken={balken} dikte={0.04} /></>;
};

/** 3. De stad. */
export const S3 = () => {
  const f = useCurrentFrame();
  return (
    <Toneel pos={[-5 + f * 0.05, 9.5 - f * 0.03, 17 - f * 0.1]} kijk={[0.6, 4.4, -22]} fov={38} midden={[0, 0, -16]} bereik={36}>
      <Water f={f} y={0} />
      <Stad />
      <Ketting f={f} z={-3} />
      <Schip pos={[4.2, -0.5, -9.2]} rot={[0, -1.1, Math.sin(f * 0.1) * 0.04]} schaal={0.6} soort={2} />
    </Toneel>
  );
};

export const KAPITEIN: Pose = { hoed: 'tulband', tuniek: '#2F8C82', accent: '#C43A31', snor: '#2A1A18', huid: '#E9B486' };

/** 4. De ketting, en het schip dat er tegenaan knalt. */
export const S4 = () => {
  const f = useCurrentFrame();
  const dichtbij = f < 40;
  const t = f - 40, knal = t >= 12;
  const schok = knal ? Math.exp(-(t - 12) * 0.14) : 0;
  if (dichtbij)
    return (
      <Toneel pos={[-4.2 + f * 0.05, 2.3, 5.4]} kijk={[0.9 + f * 0.05, 1.75, -5.5]} fov={44} midden={[0, 0, -6]} bereik={30}>
        <Water f={f} /><Stad /><Ketting f={f} />
      </Toneel>
    );
  const boegZ = knal ? -4.45 - Math.sin(Math.min(1, (t - 12) / 14) * Math.PI) * 0.1 - zacht(t, 12, 26, 0, 0.9) : lin(t, 0, 12, -9.5, -4.45);
  return (
    <Toneel pos={[2.4 + schok * Math.sin(t * 3) * 0.12, 2.9 + schok * Math.cos(t * 4) * 0.1, 6.6]} kijk={[-0.1, 2.35, -3.6]} fov={44} zon={[-20, 30, 24]} midden={[0, 0, -3]} bereik={22}>
      <Water f={f} />
      <Schip pos={[0, -0.45, boegZ]} rot={[knal ? -0.12 * schok : 0.02, 0, Math.sin(t * 0.6) * 0.05 * schok]} schaal={1.25} soort={0} />
      <Pop pose={{ ...KAPITEIN, ogen: knal ? 1.35 : 0.8, pupil: knal ? 8 : 15, mond: knal ? 'gil' : 'grijns', brauw: knal ? 1 : -0.8, zweet: knal, kantel: knal ? -0.16 * schok : 0, armL: knal ? [-190, -410] : [-112, -160], armR: knal ? [190, -410] : [150, -330] }} pos={[0, 1.5 + schok * 0.35, boegZ + 2.2]} h={2.15} />
      <Ketting f={f} schok={schok} />
      {knal && [-1.3, 0, 1.4].map((x, i) => <Plons key={i} pos={[x, 0, -0.75 + Math.abs(i - 1) * 0.2]} q={(t - 12 - Math.abs(i - 1) * 2) / 20} b={1.7} h={i === 1 ? 1.5 : 1.9} />)}
    </Toneel>
  );
};

/** 5. De sultan krijgt een idee. */
export const S5 = ({ plan }: { plan?: boolean }) => {
  const f = useCurrentFrame();
  const p = veer(f, 3);
  const z = -27, x = padX(z), y = hoogte(x, z) + 0.1;
  return (
    <Toneel pos={[x + 0.5, y + 2.0, z + 4.6 - f * 0.018]} kijk={[x - 0.1, y + 1.72, z]} fov={38} midden={[x, y, z]} bereik={14}>
      <Heuvel f={f} logs={plan ? GEEN_LOGS : undefined} />
      <Pop pose={{ hoed: 'tulband', tuniek: '#B8352F', accent: '#8E2433', mantel: '#244E8C', baard: '#5A2E1E', huid: '#F0BD90', mond: 'grijns', ogen: 0.72, brauw: -1, kijk: [0.55, 0.2], wijs: true, armR: [160, -330 - 90 * p], armL: [-120, -170], hoofd: -0.05 * p }} pos={[x - 0.12, y, z]} h={2.9} fijn={2} />
      {!plan && <SleeSchip z={z - 6.5} f={f} soort={1} schaal={1} trekkers={0} />}
      <Loper soort={2} f={0} pos={[x - 1.25, y, z - 1.6]} h={1.9} trek />
      <Loper soort={1} f={4} pos={[x + 1.4, hoogte(x + 1.4, z - 1.8), z - 1.8]} h={1.9} trek spiegel />
    </Toneel>
  );
};

/** 6. De hele stoet over de heuvel; de voorste plonst het water in. */
export const S6 = () => {
  const f = useCurrentFrame();
  const g = zacht(f, 0, 56, 0, 1);
  const plons = f - 30;
  const vz = 4.2 + f * 0.13;
  return (
    <Toneel pos={[-12.5 + g * 2, 10.5 + g * 1.5, 18 + g * 3]} kijk={[1.9, 2.0, -0.6]} fov={42} midden={[0, 5, -10]} bereik={32}>
      <Heuvel f={f} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <SleeSchip key={i} z={-2.4 - i * 5.1 + f * 0.06} f={f} soort={i + 1} schaal={0.82} trekkers={i < 5 ? 8 : 4} />)}
      <Schip pos={[padX(4) + (vz - 4) * 0.1, lin(f, 0, 30, 0.35, -0.42) + (plons > 0 ? Math.sin(plons * 0.35) * 0.18 * Math.exp(-plons * 0.08) : 0), vz]} rot={[lin(f, 0, 30, 0.3, 0), 0.12, 0]} schaal={0.82} soort={0} />
      {[[-3.4, 8.6, 0.9, 2], [6.5, 9.5, -0.7, 1]].map(([a, b, r, s], i) => <Schip key={i} pos={[a, -0.42, b]} rot={[0, r, Math.sin(f * 0.1 + i) * 0.04]} schaal={0.8} soort={s} />)}
      {[-1.1, 0.1, 1.2].map((x, i) => <Plons key={i} pos={[padX(4) + x, 0, vz + 2.6 - Math.abs(x) * 0.8]} q={(f - 14 - i * 3) / 26} b={2.3} h={i === 1 ? 2.3 : 1.7} />)}
    </Toneel>
  );
};

/** 7. De wachter wijst naar het verhaal in de app. */
export const S7 = () => {
  const f = useCurrentFrame();
  const op = veer(f, 2);
  return (
    <AbsoluteFill>
      <Toneel pos={[0.35, 4.5, 26.6]} kijk={[0.35, 4.75, 4]} fov={34} midden={[0, 4, 2]}>
        <Heuvel f={f} />
        {[0, 1, 2, 3].map((i) => <SleeSchip key={i} z={-4 - i * 7 + f * 0.04} f={f} soort={i} schaal={0.9} trekkers={4} />)}
        <Muur z={20.2} y={2.75} />
        <Pop pose={{ ...WACHT, ogen: f % 44 < 3 ? 0 : 1.05, mond: 'lach', brauw: 0.4, kijk: [0.9, -0.2], hoofd: 0.04 + Math.sin(f * 0.18) * 0.03, armR: [176, -300], armL: [-112, -160] }} pos={[-0.27, 3.05, 21.6]} h={2.5} fijn={2} />
      </Toneel>
      <div style={{ position: 'absolute', right: 60, top: 370, width: 520, height: 900, transform: `translateY(${(1 - op) * 900}px) rotate(${4 + Math.sin(f * 0.1) * 0.6}deg)`, borderRadius: 64, background: '#2B1A1C', padding: 18, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(40,15,10,.45)' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: '#FFF6E6', color: '#2B1A1C', fontFamily: DIK }}>
          <Img src={staticFile('toon/fall-of-constantinople-3.webp')} style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }} />
          <div style={{ padding: '26px 32px' }}>
            <div style={{ fontSize: 28, color: '#A45A2A' }}>The Fall of Constantinople</div>
            <div style={{ fontSize: 58, lineHeight: 1.02, marginTop: 10 }}>Ships Over the Hill</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 36 }}>
              <Img src={staticFile('app-icon.png')} style={{ width: 92, height: 92, borderRadius: 22 }} />
              <div style={{ fontSize: 50 }}>Histora</div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- montage ----------
const SHOTS: [FC, number][] = [[S1, 52], [S2, 33], [S3, 41], [S4, 81], [S5, 23], [S6, 55], [S7, 75]];
export const SCHEPEN_DUUR = SHOTS.reduce((a, [, d]) => a + d, 0);

/** [tekst, start in s, accent]; tijden van whisper, omgerekend naar het ingekorte, 1,14x snellere stembestand. */
const TEKST: [string, number, boolean?][] = [
  ['YOU WAKE UP,', 0], ['AND ENEMY', 0.84], ['WARSHIPS', 1.21, true], ['ARE SAILING', 1.58], ['DOWN A HILL!', 2.05, true],
  ['THIS IS', 2.82], ['CONSTANTINOPLE,', 3.2, true], ['AND A GIANT', 4.24], ['IRON CHAIN', 4.9, true], ['BLOCKS', 5.6], ['YOUR HARBOR.', 6.1],
  ['SO THE SULTAN', 6.89, true], ['DRAGGED', 7.43], ['70 SHIPS', 7.92, true], ['OVER LAND.', 8.6], ['READ THE', 9.51], ['FULL STORY', 9.93], ['IN HISTORA', 10.45, true],
];
const Ondertitel = () => {
  const f = useCurrentFrame();
  const i = TEKST.findLastIndex((t) => f >= Math.round(t[1] * 30));
  const [tekst, start, accent] = TEKST[Math.max(0, i)];
  const s = i === 0 ? 1 : zacht(f - Math.round(start * 30), 0, 4, 0.8, 1);
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1450, textAlign: 'center', fontFamily: DIK, fontSize: tekst.length > 13 ? 104 : 118, lineHeight: 1, color: accent ? '#FFD044' : '#fff', WebkitTextStroke: '20px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${s})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>
      {tekst}
    </div>
  );
};

const SFX: [string, number, number][] = [['whoosh', 29, 0.35], ['whoosh', 50, 0.4], ['whoosh', 83, 0.25], ['inslag', 178, 0.6], ['tik', 210, 0.6], ['whoosh', 228, 0.35], ['munt', 288, 0.3]];

export const SchepenProef = () => {
  let van = 0;
  return (
    <AbsoluteFill style={{ background: '#69BDEB' }}>
      {SHOTS.map(([S, d], i) => {
        const a = van;
        van += d;
        return <Sequence key={i} from={a} durationInFrames={d}><S /></Sequence>;
      })}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(60,20,10,.28) 100%)' }} />
      <Ondertitel />
      <Audio src={staticFile('toon/schepen-stem.wav')} />
      <Audio src={staticFile('lokaal/stem-bed2.mp3')} volume={(f) => 0.2 * lin(f, SCHEPEN_DUUR - 20, SCHEPEN_DUUR, 1, 0)} />
      {SFX.map(([n, a, v], i) => <Sequence key={i} from={a} durationInFrames={50}><Audio src={staticFile(`watals-sfx/${n}.wav`)} volume={v} /></Sequence>)}
    </AbsoluteFill>
  );
};
