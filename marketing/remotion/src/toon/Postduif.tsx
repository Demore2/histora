import { useMemo, type ReactNode } from 'react';
import { AbsoluteFill, Audio, Img, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import type { Pose } from './poppetje';
import { DIK, lin, veer, zacht } from './SchepenProef';
import { Duif, ZwermDuif, type DuifPose } from './duif';
import * as D from './postduifTeken';
import timing from './postduif-v2-timing.json';
import { Bord, BOL, CIL, doek, DOOS, KEGEL, PAAL, Pop, Toneel, Vorm, type Plek, type V3 } from './wereld';

/** Toon-short "Why Paris Put Pigeons in Balloons" (app: German Unification, hoofdstuk 4). Parijs 1870: gasballonnen, Pruisen met pickelhaube, Fransen met kepi. */
type Zin = { begin: number; eind: number; woorden: { w: string; a: number }[] };
export const Z: Zin[] = [...(timing as Zin[])];
/** De toon-machine levert de woordtijden van de echte stem (v1-tekst); zet ze in dezelfde vorm als de v2-timing waar de scenes op rekenen. */
export const zetZinnen = (zt: { begin: number; eind: number; woorden: { w: string; a: number }[] }[]) => {
  const v = (i: number, skip = 0) => zt[i].woorden.slice(skip);
  const rij = [v(0, 2), v(1), v(2), v(3), v(4), v(5), v(6), v(7, 5), v(9, 4), [zt[10].woorden[0], ...v(10, 5)], v(11), v(12), v(13), v(13), v(14)];
  Z.length = 0;
  rij.forEach((w) => Z.push({ begin: w[0].a, eind: w.at(-1)!.a, woorden: w }));
};
const fr = (s: number) => Math.round(s * 30);
/** begin (frame) van woord n in zin i */
export const T = (i: number, n = 0) => Math.max(0, fr(Z[i].woorden[n].a) - 1);
export const POSTDUIF_DUUR = fr(Z[14].eind) + 36;
if (POSTDUIF_DUUR > 58 * 30) throw new Error(`te lang: ${POSTDUIF_DUUR / 30} s`);
const useN = () => useVideoConfig().durationInFrames;
const sw = (f: number, per: number, amp: number, ph = 0) => Math.sin((f / per) * Math.PI * 2 + ph) * amp;
const knip = (f: number, k = 70, o = 0) => ((f + o) % k < 3 ? 0.05 : 1);
const glad = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };
const mixV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** wereldpositie van een punt in het poppetjesdoek (px t.o.v. de voeten, omhoog = negatief) */
const hnd = (p: V3, h: number, a: [number, number], dz = 0.04): V3 => [p[0] + (a[0] * h) / 920, p[1] - (a[1] * h) / 920, p[2] + dz];

// ---------- personages ----------
const SNOR = '#4A2C22';
const PHX_OP = 1.15; // hoeveel hoger de ballon hangt in de Phoxy-variant
let PHX_BALLON = false; // gezet door zetPhoxy: alleen de Phoxy-variant krijgt de hogere ballon
const HERO_FRANS: Pose = { hoed: 'kepi', tuniek: '#2E4A86', accent: '#C9352E', huid: '#F2BE90', snor: SNOR };
/** Phoxy-variant (32-phoxy-postduif): de vos als de ballonvaarder, bruine ballonvaarderjas, rode kepi hoog tussen de oren. */
const HERO_PHOXY: Pose = { hoed: 'kepi', tuniek: '#7A4A2E', accent: '#C9352E', vos: true };
export const HERO: Pose = { ...HERO_FRANS };
export const zetPhoxy = (aan: boolean) => { PHX_BALLON = aan; for (const k of Object.keys(HERO)) delete (HERO as any)[k]; Object.assign(HERO, aan ? HERO_PHOXY : HERO_FRANS); };
const MAKKER: Pose = { hoed: 'platpet', tuniek: '#6B4A8A', accent: '#5A6A4A', huid: '#E3AE80', snor: '#3A2018' };
const PRUIS = (i: number): Pose => ({ hoed: 'pickel', tuniek: ['#27346E', '#2D3B78', '#222E62'][i % 3], accent: '#C9352E', huid: ['#F0BC90', '#E3AE80', '#D49C70'][i % 3], snor: i % 2 ? '#4A2C22' : '#7A5A3A' });
const BURGER = (i: number): Pose => ({ hoed: i % 3 === 2 ? 'baret' : 'cilinder', tuniek: ['#6B4A3A', '#4A5A6A', '#7A4A5A', '#5A6A4A'][i % 4], accent: ['#C9352E', '#2F5A7A', '#E3A93B'][i % 3], huid: ['#F2BE90', '#E3AE80', '#D49C70', '#F0C8A0'][i % 4], snor: i % 2 ? SNOR : undefined });
const FOTO: Pose = { hoed: 'baret', tuniek: '#E8E0D0', accent: '#7A2E3A', huid: '#F2BE90', snor: '#3A2A22' };
const HOK: Pose = { hoed: 'baret', tuniek: '#8A6A44', accent: '#3E5A3A', huid: '#E3AE80', snor: '#5A3A2A' };

// ---------- camera + toneel ----------
type Cam = { c: [V3, V3]; k: [V3, V3]; fov?: [number, number]; ease?: number; /** start van de beweging als fractie van de shot */ van?: number; /** idem voor het kijkpunt */ vanK?: number };
/** camera glijdt van c[0] naar c[1] (en kijkt van k[0] naar k[1]) over de hele shot */
const Sc = ({ cam, avond, z = 0, bereik = 14, mist = [40, 120], children }: { cam: Cam; avond?: boolean; z?: number; bereik?: number; mist?: [number, number]; children?: ReactNode }) => {
  const f = useCurrentFrame(), n = useN();
  const t0 = f / Math.max(1, n - 1), pr = (v = 0) => { const x = Math.min(1, Math.max(0, (t0 - v) / (1 - v))); return (cam.ease ?? 1) ? glad(x) : x; };
  const t = pr(cam.van), tk = pr(cam.vanK ?? cam.van);
  const fov = cam.fov ? cam.fov[0] + (cam.fov[1] - cam.fov[0]) * t : 42;
  return (
    <Toneel pos={mixV(cam.c[0], cam.c[1], t)} kijk={mixV(cam.k[0], cam.k[1], tk)} fov={fov} midden={[0, 0, z]} bereik={bereik} mist={mist} avond={avond}>
      {children}
    </Toneel>
  );
};

// ---------- 3D-bouwstenen ----------
const CREME = ['#F2E3C6', '#EAD6B0', '#F6EBD2', '#E3CDA4'];
const ZINK = ['#7E8FA2', '#6F8094', '#8A9BAD'];
const raamTex = () =>
  doek(256, 256, (c) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 2; k++) {
        const x = 26 + k * 112, y = 22 + r * 80;
        c.fillStyle = '#5B4A4A';
        c.fillRect(x, y, 78, 58);
        c.fillStyle = '#7C9AB8';
        c.fillRect(x + 8, y + 8, 62, 42);
        c.fillStyle = '#6B7E6B';
        c.fillRect(x - 12, y, 12, 58);
        c.fillRect(x + 78, y, 12, 58);
      }
  });
type Geb = { x: number; z: number; b: number; h: number; d: number; y?: number };
export const Gebouwen = ({ lijst }: { lijst: Geb[] }) => {
  const raam = useMemo(raamTex, []);
  const { muur, dak, pijp } = useMemo(
    () => ({
      muur: lijst.map((g, i): Plek => ({ p: [g.x, (g.y ?? 0) + g.h / 2, g.z], s: [g.b, g.h, g.d], k: CREME[i % 4] })),
      dak: lijst.map((g, i): Plek => ({ p: [g.x, (g.y ?? 0) + g.h + 0.5, g.z], s: [g.b * 0.9, 1.0, g.d * 0.86], k: ZINK[i % 3] })),
      pijp: lijst.map((g, i): Plek => ({ p: [g.x + g.b * 0.25 * (i % 2 ? 1 : -1), (g.y ?? 0) + g.h + 1.25, g.z], s: [0.28, 0.9, 0.28], k: '#B8603C' })),
    }),
    [lijst],
  );
  return (
    <>
      <Vorm geo={DOOS} map={raam} plekken={muur} dikte={0.03} />
      <Vorm geo={DOOS} plekken={dak} dikte={0.03} />
      <Vorm geo={DOOS} plekken={pijp} dikte={0.025} />
    </>
  );
};
export const rij = (xs: number[], z: number, h0: number, b = 4.2, d = 3): Geb[] => xs.map((x, i) => ({ x, z, b, h: h0 + (i % 3) * 0.9, d }));
export const PLEIN_GEB: Geb[] = [...rij([-17, -12.6, -8.2, -3.8, 0.6, 5, 9.4, 13.8, 18.2], -13, 6), ...rij([-9.5, -9.5, -9.5].map((x) => x), -8, 5.5).map((g, i) => ({ ...g, z: -8 + i * 4.2, b: 3.4, d: 4 })), ...[0, 1, 2].map((i): Geb => ({ x: 9.5, z: -8 + i * 4.2, b: 3.4, h: 6 + (i % 2) * 0.8, d: 4 }))];
export const MINI_GEB: Geb[] = Array.from({ length: 22 }, (_, i): Geb => ({ x: (random(`mx${i}`) - 0.5) * 8, z: (random(`mz${i}`) - 0.5) * 6, b: 1.2 + random(`mb${i}`) * 0.6, h: 1.0 + random(`mh${i}`) * 0.7, d: 1.1 }));
export const SMALL_GEB: Geb[] = Array.from({ length: 14 }, (_, i): Geb => ({ x: -16 + i * 2.6, z: -2.4 - (i % 3) * 1.6, b: 1.8, h: 1.6 + (i % 4) * 0.4, d: 1.5 }));

const stenen = () =>
  doek(
    256,
    256,
    (c) => {
      c.fillStyle = '#BDB19C';
      c.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 8; r++)
        for (let k = 0; k < 8; k++) {
          c.fillStyle = (r + k) % 3 ? '#C9BEA8' : '#ADA189';
          c.beginPath();
          c.roundRect(k * 32 + (r % 2) * 16 + 2, r * 32 + 2, 28, 28, 7);
          c.fill();
        }
    },
    [26, 26],
  );
export const Grond = ({ kleur = '#fff', map, y = -0.1, maat = 140 }: { kleur?: string; map?: THREE.Texture; y?: number; maat?: number }) => <Vorm geo={DOOS} kleur={kleur} map={map} pos={[0, y, -20]} schaal={[maat, 0.2, maat]} dikte={0} />;

export const Plein = () => {
  const map = useMemo(stenen, []);
  const lantaarns = useMemo<Plek[]>(() => [-4.5, 4.5, -4.5, 4.5].map((x, i) => ({ p: [x, 1.7, -2 - (i > 1 ? 5 : 0)], s: [0.07, 3.4, 0.07], k: '#2F3340' })), []);
  return (
    <>
      <Grond map={map} />
      <Gebouwen lijst={PLEIN_GEB} />
      <Vorm geo={EENPAAL} plekken={lantaarns} dikte={0.02} />
      <Bord naam="pd-notre" w={640} hp={540} f={D.tekenNotreDame} pos={[-4.5, 0, -26]} h={14} />
    </>
  );
};

const EENPAAL = PAAL(1, 1);
const ENV = new THREE.SphereGeometry(1, 30, 22);
const TORUS = new THREE.TorusGeometry(0.55, 0.035, 8, 24).rotateX(Math.PI / 2);
const ballonTex = (v: number) =>
  doek(1024, 512, (c) => {
    const kl = [['#C9352E', '#F3E6C4'], ['#2F5FA8', '#F3E6C4'], ['#E3A93B', '#7A4A8A']][v % 3];
    for (let i = 0; i < 16; i++) {
      c.fillStyle = i % 2 ? kl[1] : kl[0];
      c.fillRect(i * 64, 0, 64, 512);
    }
    c.strokeStyle = 'rgba(60,40,30,.5)';
    c.lineWidth = 3;
    for (let i = -8; i < 24; i++) {
      c.beginPath();
      c.moveTo(i * 64, 0);
      c.lineTo(i * 64 + 256, 512);
      c.moveTo(i * 64 + 256, 0);
      c.lineTo(i * 64, 512);
      c.stroke();
    }
    c.fillStyle = '#2B1A1C';
    c.fillRect(0, 0, 1024, 16);
  });
/** op=0: de oorspronkelijke Franse ballon. op=1 (Phoxy-variant): ballon een stuk hoger en de ophanging breder, zodat geen touw door Phoxy's oren en kepi loopt. */
const touwPlekken = (op = 0, as = false, achter = false): Plek[] => {
  const o: Plek[] = [], q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), e = new THREE.Euler();
  const lijn = (a: V3, b: V3, d = 0.018) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), dir = vb.clone().sub(va), len = dir.length();
    q.setFromUnitVectors(up, dir.normalize());
    e.setFromQuaternion(q);
    o.push({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r: [e.x, e.y, e.z], s: [d, len, d], k: '#6B4A2B' });
  };
  const hg = op ? PHX_OP : 0, rr = op ? 1.0 : 0.55, rb = op ? 1.05 : 0.4;
  for (let i = 0; i < 12; i++) {
    const th = (i / 12) * Math.PI * 2;
    if (achter && Math.sin(th) > 0.2) continue; // alleen de touwen aan de achterkant (camera aan de voorkant, held valt uit de mand)
    lijn([Math.cos(th) * 1.97, 3.36 + hg, Math.sin(th) * 1.97], [Math.cos(th) * rr, 1.9 + hg, Math.sin(th) * rr]);
  }
  // as=true: vier touwen op de assen (midden van de wanden) i.p.v. de hoeken; voor een camerahoek waarin een hoektouw voor Phoxy's gezicht valt
  for (const [sx, sz] of as ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (!(achter && sz > 0)) lijn([sx * rb * (as ? 1.0 : 1), 1.9 + hg, sz * rb * (as ? 1.0 : 1)], [sx * (as ? 0.66 : 0.68), 0.6, sz * (as ? 0.66 : 0.68)], 0.022);
  return o;
};
const TOUWEN = touwPlekken();
const TOUWEN_PHX = touwPlekken(1);
const TOUWEN_PHX_AS = touwPlekken(1, true);
const TOUWEN_PHX_ACHTER = touwPlekken(1, false, true);
/** Gasballon met net, mand en zandzakken (geen brander, geen vuur). Mand-vloer op pos. */
export const Ballon = ({ pos, s = 1, v = 0, zakken = true, leeg = 0, as = false, achter = false }: { pos: V3; s?: number; v?: number; zakken?: boolean; leeg?: number; as?: boolean; achter?: boolean }) => {
  const tex = useMemo(() => ballonTex(v), [v]);
  const up = PHX_BALLON ? PHX_OP : 0;
  return (
    <group position={pos} scale={s}>
      <Vorm geo={ENV} map={tex} pos={[0, 4.9 + up - leeg * 1.5, 0]} schaal={[2.4 + leeg * 0.5, 2.7 - leeg * 1.6, 2.4 + leeg * 0.5]} dikte={0.03} />
      <Vorm geo={KEGEL} kleur="#E8D9B0" pos={[0, 1.9 + up + 0.2, 0]} schaal={up ? [0.9, 0.5, 0.9] : [0.5, 0.5, 0.5]} rot={[Math.PI, 0, 0]} dikte={0.03} />
      <Vorm geo={TORUS} kleur="#6B4A2B" pos={[0, 1.9 + up, 0]} schaal={up ? [1.82, 1, 1.82] : undefined} dikte={0.02} />
      <Vorm geo={EENPAAL} plekken={up ? (achter ? TOUWEN_PHX_ACHTER : as ? TOUWEN_PHX_AS : TOUWEN_PHX) : TOUWEN} dikte={0} />
      <Vorm geo={DOOS} kleur="#B8834F" pos={[0, 0.06, 0]} schaal={[1.4, 0.12, 1.4]} dikte={0.03} />
      <Vorm geo={DOOS} kleur="#B8834F" pos={[0, 0.34, 0.66]} schaal={[1.4, 0.46, 0.08]} dikte={0.03} />
      <Vorm geo={DOOS} kleur="#B8834F" pos={[0, 0.34, -0.66]} schaal={[1.4, 0.46, 0.08]} dikte={0.03} />
      <Vorm geo={DOOS} kleur="#B8834F" pos={[0.66, 0.34, 0]} schaal={[0.08, 0.46, 1.4]} dikte={0.03} />
      <Vorm geo={DOOS} kleur="#B8834F" pos={[-0.66, 0.34, 0]} schaal={[0.08, 0.46, 1.4]} dikte={0.03} />
      {[[0.7, 0.6, 0.7], [-0.7, 0.6, 0.7], [0.7, 0.6, -0.7], [-0.7, 0.6, -0.7]].map((q, i) => <Vorm key={i} geo={PAAL(1, 1)} kleur="#7A4F2A" pos={q as V3} schaal={[0.045, 0.16, 0.045]} dikte={0.02} />)}
      {zakken && [[0.84, 0.35, 0.35], [-0.84, 0.35, -0.1], [0.84, 0.35, -0.4]].map((q, i) => <Vorm key={i} geo={BOL} kleur="#CBB98A" pos={q as V3} schaal={[0.2, 0.26, 0.2]} dikte={0.025} />)}
    </group>
  );
};
/** Basis voor een figuur in de mand van een ballon op pos (wereldcoördinaten). */
export const inMand = (pos: V3, dx = 0, dz = -0.05): V3 => [pos[0] + dx, pos[1] + 0.14, pos[2] + dz];

export const Zaal = ({ b = 9, d = 8, h = 4.6, vloer = '#9B6F42', muur = '#D9B98A', plafond = true, children }: { b?: number; d?: number; h?: number; vloer?: string; muur?: string; plafond?: boolean; children?: ReactNode }) => (
  <>
    <Vorm geo={DOOS} kleur={vloer} pos={[0, -0.1, 1 - d / 2]} schaal={[b, 0.2, d]} dikte={0} />
    <Vorm geo={DOOS} kleur={muur} pos={[0, h / 2, 1 - d]} schaal={[b, h, 0.2]} dikte={0} />
    <Vorm geo={DOOS} kleur={muur} pos={[-b / 2, h / 2, 1 - d / 2]} schaal={[0.2, h, d]} dikte={0} />
    <Vorm geo={DOOS} kleur={muur} pos={[b / 2, h / 2, 1 - d / 2]} schaal={[0.2, h, d]} dikte={0} />
    <Vorm geo={DOOS} kleur="#8A6540" pos={[0, 0.5, 0.9 - d]} schaal={[b, 1, 0.1]} dikte={0} />
    {plafond && (
      <mesh position={[0, h, 1 - d / 2]}>
        <boxGeometry args={[b, 0.2, d]} />
        <meshBasicMaterial color="#6B4A2B" />
      </mesh>
    )}
    {children}
  </>
);

// ---------- overlays ----------
const Tint = ({ kleur, o = 0.5 }: { kleur: string; o?: number }) => <AbsoluteFill style={{ background: kleur, mixBlendMode: 'multiply', opacity: o }} />;
const Gloed = ({ kleur = 'rgba(255,214,120,.5)', x = 50, y = 55 }: { kleur?: string; x?: number; y?: number }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${x}% ${y}%, ${kleur}, transparent 70%)` }} />;
const Sneeuw = ({ n = 46, snel = 5, zij = 0 }: { n?: number; snel?: number; zij?: number }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={((random(`sx${i}`) * 1080 + Math.sin(f * 0.05 + i) * 40 + f * zij * (0.5 + random(`sz${i}`)) + 2160) % 1080)} cy={(random(`sy${i}`) * 1920 + f * snel * (0.6 + random(`ss${i}`))) % 1920} r={5 + random(`sr${i}`) * 9} fill="#fff" opacity={0.85} />)}
    </svg>
  );
};
const Flits = ({ f, a }: { f: number; a: number }) => <AbsoluteFill style={{ background: '#fff', opacity: f < a ? 0 : Math.max(0, 1 - (f - a) / 7) }} />;
const Bg = ({ kleur, children }: { kleur: string; children?: ReactNode }) => <AbsoluteFill style={{ background: kleur }}>{children}</AbsoluteFill>;

// ---------- shots ----------
/** 1: frame 1 is actie, de held klimt met de kooi in de mand en kijkt in de camera. */
const Open = () => {
  const f = useCurrentFrame();
  const b: V3 = [0, 0, 0], y = lin(f, 0, 30, 0.0, 0.14), nu = f + 6;
  return (
    <Sc cam={{ c: [[1.2, 1.6, 6.0], [0.8, 1.65, 5.6]], k: [[0, 1.9, 0], [0, 1.9, 0]], fov: [44, 43] }}>
      <Plein />
      <Ballon pos={b} />
      <Pop pose={{ ...HERO, mond: 'lach', ogen: 1.1, brauw: -0.3, armR: [150, -330 + sw(nu, 10, 26)], armL: [-100, -190], kantel: 0.08 + sw(nu, 12, 0.04), stap: nu * 0.5, kijk: [0, 0] }} pos={[0.1, y + 0.12, 0.7]} h={3.1} />
      <Bord naam="pd-kooi" w={420} hp={360} f={D.tekenKooi} pos={[-0.55, 0.5, 0.82]} h={0.8} rol={sw(nu, 20, 0.03)} />
      <ZwermDuif f={f} pos={[-0.75, 0.52, 0.78]} h={0.42} fase={0.3} soort="grijs" />
      <ZwermDuif f={f} pos={[-0.38, 0.52, 0.78]} h={0.42} fase={0.7} soort="bruin" spiegel />
      <Duif pose={{ kijk: [0, 0], lid: 0.4, brauw: 1 }} pos={[-0.55, 1.05, 0.8]} h={0.5} />
      <Pop pose={{ ...BURGER(0), mond: 'lach', ogen: 1, armR: [150, -330 + sw(nu, 14, 40)], armL: [-70, -190] }} pos={[-2.5, 0.06, 0.9]} h={2.2} />
      <Pop pose={{ ...BURGER(2), mond: 'oh', ogen: 1, armL: [-150, -320 + sw(nu, 12, 36)], armR: [70, -180] }} pos={[-3.6, 0.06, 0.2]} h={2.1} />
    </Sc>
  );
};
/** 2: de ballon stijgt boven het plein, kraan omhoog. */
const Stijgen = () => {
  const f = useCurrentFrame();
  const y = lin(f, 6, 96, 0, 2.6), b: V3 = [0, y, 0];
  const zakY = f > 30 ? Math.max(0.06, 0.9 + y - Math.pow((f - 30) * 0.075, 2)) : 0;
  return (
    <Sc cam={{ c: [[-3.0, 1.0, 10], [-1.0, 4.2, 14]], k: [[0, 1.6, 0], [0, 3.2, 0]], fov: [46, 48] }}>
      <Plein />
      <Ballon pos={b} />
      <Pop pose={{ ...HERO, mond: 'lach', ogen: 1.1, brauw: -0.3, prop: 'kooi', armR: [150, -300 + sw(f, 10, 18)], kantel: sw(f, 40, 0.03) }} pos={inMand(b, 0.1)} h={2.5} />
      {f > 30 && zakY > 0.1 && <Vorm geo={BOL} kleur="#CBB98A" pos={[0.85, zakY, 0.2]} schaal={[0.2, 0.26, 0.2]} dikte={0.025} />}
      {[0, 1, 2, 3].map((i) => <Pop key={i} pose={{ ...BURGER(i), mond: 'lach', ogen: 1, armR: [150, -330 + sw(f, 12, 40, i)], armL: [-150, -330 - sw(f, 12, 40, i)], kantel: sw(f, 30, 0.03, i) }} pos={[-3 + i * 1.5 - (i > 1 ? -1 : 0), 0.06, 2.2 - (i % 2) * 1.0]} h={2.0} />)}
    </Sc>
  );
};
/** 3: de kooi, vol duiven; de held staart recht in de camera. */
const KooiShot = ({ slot }: { slot?: boolean }) => {
  const f = useCurrentFrame();
  return (
    <Sc cam={slot ? { c: [[0.0, 0.9, 3.0], [0.25, 0.95, 4.2]], k: [[0, 0.8, 0], [0, 0.8, 0]], fov: [40, 40] } : { c: [[0.2, 0.95, 4.0], [0.0, 0.9, 3.0]], k: [[0, 0.8, 0], [0, 0.8, 0]], fov: [40, 40] }} z={0}>
      <Bord naam="pd-kooi" w={420} hp={360} f={D.tekenKooi} pos={[0, 0.05, 0.3]} h={2.0} rol={sw(f, 50, 0.02)} />
      <Duif pose={{ kijk: [0, 0], lid: 0.4, brauw: 1, koker: slot }} pos={[-0.12, 0.42, 0.05]} h={1.15} />
      <ZwermDuif f={f} pos={[-0.78, 0.36, 0.0]} h={0.95} fase={0.3} soort="grijs" />
      <ZwermDuif f={f} pos={[0.82, 0.36, 0.0]} h={0.95} fase={0.7} soort="bruin" spiegel />
      <ZwermDuif f={f} pos={[-0.3, 0.9, -0.1]} h={0.85} fase={0.5} soort="wit" />
    </Sc>
  );
};
/** 4: "Pigeons. The ones that can already fly." Stilte, staren, kijkt naar zijn eigen vleugel. */
const DuifStaar = () => {
  const f = useCurrentFrame();
  const aW = T(1, 3) - T(1, 0), fly = T(1, 6) - T(1, 0);
  const kijkWeg = f > aW && f < fly + 2;
  const vl = f >= fly ? 1.1 * Math.max(0, Math.sin(((f - fly) / 14) * Math.PI)) : 0;
  return (
    <Sc cam={{ c: [[0.15, 1.15, 2.8], [0.55, 1.2, 2.0]], k: [[0.1, 1.05, 0], [0.5, 1.15, 0]], fov: [40, 40] }}>
      <Vorm geo={DOOS} kleur="#B8834F" pos={[0, 0.05, 0]} schaal={[3, 0.18, 0.7]} dikte={0.03} />
      <Duif pose={{ kijk: kijkWeg && f < fly ? [-0.3, 0.9] : [0, 0], lid: f >= fly + 12 ? 0.55 : 0.35, brauw: 1, vleugel: vl, kop: kijkWeg && f < fly ? 0.12 : 0, mond: 0 }} pos={[0, 0.15, 0.3]} h={1.55} />
    </Sc>
  );
};
/** 5: Parijs ingesloten, de ring Pruisen vanuit de lucht. */
const Omsingeld = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc cam={{ c: [[-5, 11, 17], [4, 10, 15]], k: [[0, 0.5, 0], [0, 0.5, 0]], fov: [44, 44] }} mist={[30, 90]}>
        <Grond kleur="#D5DACD" />
        <Gebouwen lijst={MINI_GEB} />
        <Bord naam="pd-notre" w={640} hp={540} f={D.tekenNotreDame} pos={[0, 0.2, -1]} h={4.2} />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2, r = 6.2 + (i % 3) * 0.5, x = Math.cos(a) * r, zz = Math.sin(a) * r * 0.8 - 1;
          return (
            <group key={i}>
              <Vorm geo={KEGEL} kleur="#EDE6D2" pos={[x, 0.55, zz]} schaal={[0.8, 1.1, 0.8]} dikte={0.03} />
              {i % 2 === 0 && <Pop pose={{ ...PRUIS(i), mond: 'recht', ogen: 0.9, kantel: sw(f, 40, 0.02, i) }} pos={[x + 0.8, 0.06, zz + 0.5]} h={2.4} />}
            </group>
          );
        })}
        {[0, 1, 2, 3, 4].map((i) => <Bord key={i} naam="pd-vlam" w={200} hp={260} f={D.tekenVlam} pos={[Math.cos(i * 1.3) * 6, 0.1, Math.sin(i * 1.3) * 5 - 1]} h={0.55 + sw(f + i * 5, 9, 0.06)} />)}
      </Sc>
      <Tint kleur="#C9D6E6" o={0.45} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: DIK, fontSize: 130, lineHeight: 1, color: PHX_BALLON ? '#EE7A3E' : '#FFD044', WebkitTextStroke: '26px #2B1A1C', paintOrder: 'stroke fill', transform: `rotate(-3deg) scale(${0.6 + veer(f, 3) * 0.4})` }}>PARIS, 1870</div>
    </>
  );
};
/** 6: een Pruis knipt de telegraafdraad door, de trein staat stil, en dan de lege brievenbus. */
const Knip = () => {
  const f = useCurrentFrame(), n = useN();
  const snip = T(2, 9) - T(2, 7), pan = glad((f - (T(2, 11) - T(2, 7) - 22)) / 22);
  const na = f - snip;
  return (
    <>
      <Sc cam={{ c: [[0.0, 1.8, 6.2], [2.6, 1.5, 5.6]], k: [[0.0, 2.0, 0], [3.0, 1.2, 0]], fov: [44, 44], van: 0.65 }}>
        <Grond kleur="#D9D4C6" />
        <Vorm geo={DOOS} kleur="#4A4A52" pos={[-3.2, 0.05, -1.0]} schaal={[9, 0.1, 0.12]} dikte={0.01} />
        <Vorm geo={DOOS} kleur="#4A4A52" pos={[-3.2, 0.05, -1.5]} schaal={[9, 0.1, 0.12]} dikte={0.01} />
        <Bord naam="pd-loco" w={520} hp={320} f={D.tekenLoco} pos={[-3.0, 0.0, -1.3]} h={2.3} />
        <Vorm geo={PAAL(0.07, 4.4)} kleur="#6B4A2B" pos={[0.9, 2.2, -0.3]} dikte={0.02} />
        <Vorm geo={DOOS} kleur="#6B4A2B" pos={[0.9, 3.9, -0.3]} schaal={[1.6, 0.1, 0.1]} dikte={0.02} />
        {/* draad: links en rechts hangt na de knip omlaag */}
        {na < 0 ? <Vorm geo={DOOS} kleur="#2B2B33" pos={[-3.6, 3.9, -0.3]} schaal={[9, 0.025, 0.025]} dikte={0} /> : <>
          <Vorm geo={DOOS} kleur="#2B2B33" pos={[-0.2 - Math.min(1, na / 10) * 0.2, 3.9 - Math.min(1, na / 12) * 1.7, -0.3]} schaal={[2.8, 0.025, 0.025]} rot={[0, 0, -Math.min(1, na / 12) * 1.1]} dikte={0} />
          <Vorm geo={DOOS} kleur="#2B2B33" pos={[3.3 + Math.min(1, na / 10) * 0.2, 3.9 - Math.min(1, na / 12) * 1.0, -0.3]} schaal={[4.0, 0.025, 0.025]} rot={[0, 0, Math.min(1, na / 12) * 0.5]} dikte={0} />
        </>}
        <Pop pose={{ ...PRUIS(0), mond: na > 0 ? 'lach' : 'grijns', ogen: 0.9, brauw: -0.6, armR: [120, -330 + (na > 0 ? 0 : sw(f, 8, 10))], kantel: sw(f, 30, 0.03) }} pos={[0.2, 0.06, 0.5]} h={2.4} />
        <Bord naam="pd-schaar" w={300} hp={280} f={D.tekenSchaar} pos={hnd([0.2, 0.06, 0.5], 2.4, [128, -330]) as V3} h={0.62} rol={na > 0 ? 0.3 : 0.1 + Math.abs(sw(f, 10, 0.2))} />
        <Bord naam="pd-bus" w={220} hp={430} f={D.tekenBrievenbus} pos={[3.3, 0.0, 0.2]} h={1.7} />
        {na > 12 && <Bord naam="pd-bal" w={250} hp={220} f={D.tekenBal} pos={[1.5 + (f - snip - 12) * 0.05, 0.05, 1.1]} h={0.4} rol={(f - snip) * 0.3} />}
      </Sc>
      <Tint kleur="#C9D3E2" o={0.35 + pan * 0.1} />
    </>
  );
};
/** 7: hongerige man met vork en servet voor het hele ZOO-hek; de giraf kijkt angstig. */
const Dierentuin = () => {
  const f = useCurrentFrame();
  const eten = T(3, 5) - T(3, 0);
  const P: V3 = [-0.95, 0.06, 0.4];
  const arm = f > eten ? 1 : 0;
  return (
    <>
      <Sc cam={{ c: [[0.5, 1.7, 9.4], [0.5, 1.6, 8.8]], k: [[0.45, 1.5, 0], [0.5, 1.5, 0]], fov: [44, 44] }}>
        <Grond kleur="#D9D2C0" />
        <Bord naam="pd-giraf" w={240} hp={680} f={D.tekenGiraf} pos={[PHX_BALLON ? 2.25 : 1.3, 0.0, -0.9]} h={3.5 + sw(f, 40, 0.08)} rol={sw(f, 30, 0.03)} />
        <Bord naam="pd-zoo" w={600} hp={540} f={D.tekenZoo} pos={[PHX_BALLON ? 0.5 : 1.25, 0.0, -0.2]} h={PHX_BALLON ? 1.9 : 2.1} />
        <Pop pose={{ ...BURGER(0), mond: arm ? 'grijns' : 'oh', ogen: 1.1, brauw: 0.5, kantel: sw(f, 24, 0.04) + 0.04, armL: [-150, -300], armR: [150, -300 + (arm ? sw(f, 8, 24) : 0)], stap: f * 0.3, kijk: [0.8, 0.3] }} pos={P} h={2.4} />
        <Bord naam="pd-servet" w={200} hp={170} f={D.tekenServet} pos={[P[0] - 0.03, 0.91, 0.46]} h={0.4} />
        <Bord naam="pd-vork" w={80} hp={240} f={D.tekenVork} pos={hnd(P, 2.4, [158, -318]) as V3} h={0.62} rol={-0.1} />
        <Bord naam="pd-mes" w={80} hp={240} f={D.tekenMes} pos={hnd(P, 2.4, [-158, -318]) as V3} h={0.62} rol={0.1} />
        {[0, 1, 2].map((i) => <Bord key={i} naam="pd-druppel" w={64} hp={112} f={(c) => D.ink(c, new Path2D('M32 4 C50 40 60 54 60 76 C60 96 48 108 32 108 C16 108 4 96 4 76 C4 54 14 40 32 4Z'), '#8FD8F5', 6)} pos={[(PHX_BALLON ? 1.55 : 0.55) + i * 0.05, 3.2 - ((f * 0.04 + i * 0.3) % 1) * 0.6, -0.8]} h={0.2} />)}
      </Sc>
      <Tint kleur="#CBD5E3" o={0.4} />
    </>
  );
};
/** 8: "The pigeons try not to look delicious." De duif met zijn bordje, de man kijkt hongerig mee. */
const NietLekker = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc cam={{ c: [[0.1, 0.9, 4.3], [0.15, 0.8, 3.6]], k: [[0.1, 0.7, 0], [0.15, 0.65, 0]], fov: [40, 38] }}>
        <Vorm geo={DOOS} kleur="#8A6540" pos={[0, -0.2, 0]} schaal={[6, 0.3, 3]} dikte={0.03} />
        <Pop pose={{ ...BURGER(0), mond: 'oh', ogen: 1.15, brauw: 0.6, kantel: sw(f, 40, 0.02), kijk: [0.9, 0.9], zweet: false }} pos={[-0.55, -0.35, -0.7]} h={3.6} />
        <Bord naam="pd-kooi" w={420} hp={360} f={D.tekenKooi} pos={[0.3, 0.05, -0.3]} h={1.9} />
        <Duif pose={{ kijk: [0, 0], lid: 0.45, brauw: 1, bordje: ['NOT', 'TASTY'], zweet: true, mond: f % 20 < 10 ? 0.5 : 0.15, kop: sw(f, 20, 0.03) }} pos={[-0.12, 0.4, 0.8]} h={1.5} />
        <ZwermDuif f={f} pos={[-0.3, 0.3, 0.0]} h={0.7} fase={0.2} soort="grijs" />
        <ZwermDuif f={f} pos={[0.95, 0.3, 0.0]} h={0.7} fase={0.8} soort="bruin" spiegel />
      </Sc>
    </>
  );
};
/** 9: het enige pad is omhoog, laag standpunt, ballon stijgt uit beeld. */
const Omhoog = () => {
  const f = useCurrentFrame(), n = useN();
  const y = lin(f, 0, n, 0.5, 8.5), b: V3 = [0, y, 0];
  return (
    <>
      <Sc cam={{ c: [[0.8, 0.5, 5.6], [0.3, 1.2, 5.6]], k: [[0, 1.2, 0], [0, 6.2, 0]], fov: [46, 52] }}>
        <Plein />
        <Ballon pos={b} />
        <Pop pose={{ ...HERO, mond: 'lach', ogen: 1.1, brauw: -0.3, armR: [150, -330 + sw(f, 10, 36)], kantel: sw(f, 40, 0.03) }} pos={inMand(b, 0.1)} h={2.3} />
        {[0, 1, 2].map((i) => <Pop key={i} pose={{ ...BURGER(i + 1), mond: 'lach', ogen: 1, armR: [150, -330 + sw(f, 12, 40, i)], armL: [-150, -330 - sw(f, 12, 40, i)] }} pos={[-2.2 + i * 2.2, 0.06, 1.2 - (i % 2) * 0.8]} h={2.0} />)}
      </Sc>
      <Tint kleur="#FFF1D8" o={0.2} />
    </>
  );
};
/** 10: postzakken worden in de mand gegooid. */
const Zakken = () => {
  const f = useCurrentFrame();
  const b: V3 = [0.9, 0, 0], klerk: V3 = [-1.6, 0.06, 0.6];
  const worp = [4, 22, 40];
  return (
    <>
      <Sc cam={{ c: [[-3.6, 1.4, 5.8], [-2.6, 1.5, 5.0]], k: [[-0.2, 0.9, 0], [-0.3, 1.0, 0]], fov: [44, 42] }}>
        <Plein />
        <Ballon pos={b} as />
        <Pop pose={{ ...HERO, mond: 'lach', ogen: 1.1, brauw: -0.3, armL: [-150, -330 + sw(f, 9, 30)], armR: [150, -330], kantel: sw(f, 40, 0.03) }} pos={inMand(b, 0.1)} h={2.5} />
        <Pop pose={{ ...BURGER(1), mond: 'lach', ogen: 1, brauw: -0.2, armR: [140, -300 + sw(f, 18, 20)], armL: [-130, -260], kantel: -0.08 + sw(f, 24, 0.03) }} pos={klerk} h={2.3} />
        {worp.map((a, i) => {
          const t = (f - a) / 16;
          if (t < 0) return <Bord key={i} naam="pd-zak" w={220} hp={230} f={D.tekenZak} pos={[-2.3 - i * 0.3, 0.06, 0.9 + i * 0.1]} h={0.55} />;
          if (t > 1) return null;
          const x = -1.2 + (1.15 - (-1.2)) * t, y = 1.1 + Math.sin(t * Math.PI) * 1.3 + t * 0.2;
          return <Bord key={i} naam="pd-zak" w={220} hp={230} f={D.tekenZak} pos={[x, y, 0.5]} h={0.55} rol={t * 5} />;
        })}
      </Sc>
    </>
  );
};
/** 11: schemer, de ballon zweeft over het Pruisische kamp. */
const Vijand = () => {
  const f = useCurrentFrame(), n = useN();
  const bx = lin(f, 0, n, 5, -3.5), b: V3 = [bx, 3.2, -1.5];
  return (
    <>
      <Sc cam={{ c: [[0, 1.0, 7.5], [0.3, 1.1, 6.6]], k: [[0, 2.4, 0], [-0.5, 3.0, 0]], fov: [54, 54] }} avond>
        <Grond kleur="#C8C4B4" />
        <Ballon pos={b} s={0.9} v={1} />
        {[0, 1, 2].map((i) => <Pop key={i} pose={{ ...PRUIS(i), mond: 'oh', ogen: 1.2, brauw: 0.7, wijs: true, armR: [70, -360 + sw(f, 14, 14, i)], kantel: sw(f, 24, 0.03, i) }} pos={[-1.5 + i * 1.5, 0.06, 1.0 - (i % 2) * 0.9]} h={2.1} />)}
        {[-4.5, 4.5].map((x) => <Vorm key={x} geo={KEGEL} kleur="#EDE6D2" pos={[x, 1.1, -2]} schaal={[1.8, 2.2, 1.8]} dikte={0.03} />)}
        <Bord naam="pd-vlam" w={200} hp={260} f={D.tekenVlam} pos={[0.3, 0.05, 2.2]} h={0.7 + sw(f, 7, 0.07)} />
      </Sc>
      <Tint kleur="#FFB878" o={0.3} />
      <Gloed kleur="rgba(255,150,60,.45)" y={85} />
    </>
  );
};
/** 12: een stuurwiel dat nergens aan vastzit; de wind duwt de ballon weg. */
const Roer = () => {
  const f = useCurrentFrame(), n = useN();
  const pull = glad(f / n), bx = lin(f, 38, n, 0, 3.6);
  const b: V3 = [bx, 0.6, 0];
  return (
    <>
      <Sc cam={{ c: [[0.8, 1.5, 5.6], [1.2, 2.6, 11]], k: [[0, 1.5, 0], [1.4, 2.5, 0]], fov: [42, 46] }}>
        <Plein />
        <Ballon pos={b} />
        <Vorm geo={PAAL(0.06, 1.3)} kleur="#6B4A2B" pos={[b[0] + 0.1, 0.8, 0.2]} dikte={0.02} />
        <Pop pose={{ ...HERO, mond: 'gil', ogen: 1.25, brauw: 1, zweet: true, armL: [-60, -230], armR: [100, -250 + sw(f, 6, 12)], kantel: sw(f, 6, 0.04) }} pos={inMand(b, -0.2)} h={2.5} />
        <Bord naam="pd-roer" w={420} hp={420} f={D.tekenRoer} pos={[b[0] + 0.1, 0.925, 0.85]} h={0.85} rol={f * 0.45} mid />
        {f > 30 && [0, 1].map((i) => <Bord key={i} naam="pd-pijl" w={520} hp={200} f={D.tekenPijl} pos={[-6 + ((f - 30 + i * 18) * 0.35) % 14, (PHX_BALLON ? 4.5 + i * 1.6 : 3.6 - i * 1.7), -1]} h={0.9} rol={0.02} />)}
      </Sc>
      <Tint kleur="#EAF1FA" o={0.3} />
    </>
  );
};
/** 13: nacht, lantaarns, een blauwe ballon stijgt op met twee man. */
const Nacht = () => {
  const f = useCurrentFrame(), n = useN();
  const y = lin(f, 4, n, 0, 3.2), b: V3 = [0, y, 0];
  return (
    <>
      <Sc cam={{ c: [[-1.8, 1.6, 7.5], [-0.8, 3.4, 9.0]], k: [[0, 1.5, 0], [0, 4.4, 0]], fov: [46, 48] }} avond>
        <Plein />
        <Ballon pos={b} v={1} />
        <Pop pose={{ ...HERO, mond: 'lach', ogen: 1, armR: [150, -330 + sw(f, 10, 30)], kantel: sw(f, 40, 0.03) }} pos={inMand(b, -0.3)} h={2.5} />
        <Pop pose={{ ...MAKKER, mond: 'lach', ogen: 1, armL: [-150, -330 - sw(f, 10, 30)], kantel: sw(f, 40, 0.03, 1) }} pos={inMand(b, 0.35)} h={2.5} />
        {[-3.2, 3.0].map((x, i) => <Bord key={i} naam="pd-lantaarn" w={120} hp={260} f={D.tekenLantaarn} pos={[x, 0, 1.2 - i * 1.5]} h={2.4} />)}
        <Bord naam="pd-maan" w={256} hp={256} f={D.tekenMaan} pos={[2.8, 6.4, -9]} h={2.6} />
      </Sc>
      <Tint kleur="#3A52A0" o={0.5} />
      <Gloed kleur="rgba(255,220,130,.35)" x={20} y={80} />
    </>
  );
};
export const Spar = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (
  <>
    <Vorm geo={PAAL(0.12, 0.6)} kleur="#6B4A2B" pos={[x, 0.3, z]} dikte={0.02} />
    {[0, 1, 2].map((i) => <Vorm key={i} geo={KEGEL} kleur="#2F7D4B" pos={[x, 0.9 + i * 0.75 * s, z]} schaal={[(1.2 - i * 0.3) * s, 1.1 * s, (1.2 - i * 0.3) * s]} dikte={0.03} />)}
    <Vorm geo={KEGEL} kleur="#F4F8FC" pos={[x, 2.45 * s, z]} schaal={[0.45 * s, 0.5 * s, 0.45 * s]} dikte={0.02} />
  </>
);
export const Sneeuwland = ({ children, f = 0 }: { children?: ReactNode; f?: number }) => (
  <>
    <Grond kleur="#F2F6FB" />
    {[-14, -6, 4, 14].map((x, i) => <Vorm key={i} geo={KEGEL} kleur={i % 2 ? '#8FA3BF' : '#7E94B2'} pos={[x, 4 + (i % 2) * 1.2, -18 - (i % 3) * 3]} schaal={[10, 9 + (i % 2) * 2.4, 8]} dikte={0.04} />)}
    {[-14, -6, 4, 14].map((x, i) => <Vorm key={`t${i}`} geo={KEGEL} kleur="#F6F9FD" pos={[x, 7.6 + (i % 2) * 1.8, -18 - (i % 3) * 3]} schaal={[4.4, 3.6 + (i % 2), 3.6]} dikte={0.03} />)}
    {[[-3.8, -3, 1], [3.9, -4, 1.2], [-6, -6, 1.4], [6.5, -7, 1.3], [-2, -9, 1.5], [1.5, -10, 1.2]].map(([x, z, s], i) => <Spar key={i} x={x} z={z} s={s} />)}
    {children}
  </>
);
/** 14: de ballon landt in de sneeuw, twee man rollen uit de mand (geen gore, geen schade). */
const Noorwegen = () => {
  const f = useCurrentFrame(), n = useN();
  const x = zacht(f, 0, n - 4, -3.0, 1.2), b: V3 = [x, 0.0 + Math.abs(sw(f, 8, 0.12)) * (f < 22 ? 1 : 0), 0.5];
  const uit = glad((f - 14) / 14);
  return (
    <>
      <Sc cam={{ c: [[-3.2, 1.3, 6.2], [1.6, 1.5, 6.2]], k: [[-2.5, 1.2, 0], [1.4, 1.1, 0]], fov: [46, 46] }}>
        <Sneeuwland />
        <Ballon pos={b} v={1} leeg={Math.min(1, f / 24)} zakken={false} achter />
        <Pop pose={{ ...HERO, mond: 'gil', ogen: 1.3, brauw: 1, armL: [-130, -400], armR: [130, -400], kantel: -0.2 - uit * 1.2 }} pos={[b[0] - 0.4 - uit * 1.4, 0.2 + Math.sin(uit * Math.PI) * 1.0, 0.7]} h={2.2} />
        <Pop pose={{ ...MAKKER, mond: 'gil', ogen: 1.3, brauw: 1, armL: [-130, -400], armR: [130, -400], kantel: 0.2 + uit * 1.3 }} pos={[b[0] + 0.5 + uit * 1.0, 0.2 + Math.sin(uit * Math.PI) * 0.8, 0.7]} h={2.2} />
      </Sc>
      <Tint kleur="#DCEBFF" o={0.3} />
      <Sneeuw n={26} snel={3} zij={4} />
    </>
  );
};
/** 15: "They were not aiming for Norway." Twee man in de sneeuw, vlakke blik. */
const NietNoorwegen = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc cam={{ c: [[0.0, 1.2, 6.4], [0.0, 1.3, 5.2]], k: [[0, 1.3, 0], [0, 1.3, 0]], fov: [42, 40] }}>
        <Sneeuwland />
        <Ballon pos={[-2.6, 0, -1.8]} v={1} leeg={1} zakken={false} s={0.9} />
        <Vorm geo={PAAL(0.07, 2.2)} kleur="#8A5230" pos={[0, 1.1, -0.5]} dikte={0.02} />
        <Bord naam="pd-noorwegen2" w={300} hp={150} f={D.tekenNoorwegen2} pos={[0, 1.85, -0.45]} h={1.15} rol={0.03} />
        <Pop pose={{ ...HERO, mond: 'recht', ogen: knip(f, 60, 8) * 0.55, brauw: 0.1, kantel: sw(f, 70, 0.015), kijk: [0, 0], stap: 1.3, voet: 'laars' }} pos={[-0.6, 0.0, 0.5]} h={2.2} />
        <Pop pose={{ ...MAKKER, mond: 'recht', ogen: knip(f, 60, 30) * 0.55, brauw: 0.1, kantel: sw(f, 70, 0.015, 2), kijk: [0, 0] }} pos={[0.5, 0.0, 0.5]} h={2.2} />
      </Sc>
      <Tint kleur="#DCEBFF" o={0.3} />
      <Sneeuw n={22} snel={2} zij={2} />
    </>
  );
};
/** 16: brieven uit de mand, dan het eenrichtingsbord: een ballon vindt niet terug. */
const EenRichting = () => {
  const f = useCurrentFrame(), n = useN();
  const bx = lin(f, 0, n, -2.4, 2.2), b: V3 = [bx, 2.0 + sw(f, 50, 0.1), -1.0];
  const bord = 14;
  return (
    <>
      <Sc cam={{ c: [[-1.8, 2.0, 8.0], [0.9, 2.0, 8.0]], k: [[-1.4, 1.8, 0], [1.1, 1.9, 0]], fov: [44, 44] }} avond>
        <Grond kleur="#D5D6B8" />
        <Gebouwen lijst={SMALL_GEB} />
        <Ballon pos={b} s={0.85} />
        <Pop pose={{ ...HERO, mond: f < bord ? 'lach' : 'recht', ogen: f < bord ? 1 : 0.65, brauw: f < bord ? -0.3 : 0.4, armL: f < bord ? [-140, -300 + sw(f, 8, 20)] : [-150, -250], armR: f < bord ? [90, -190] : [150, -250], kantel: sw(f, 40, 0.03) }} pos={[b[0] + 0.1 * 0.85, b[1] + 0.12, b[2] - 0.04]} h={1.95} />
        {f < bord + 6 && [0, 1, 2, 3, 4].map((i) => { const q = (f * 0.03 + i * 0.2) % 1; return <Bord key={i} naam="pd-brief" w={200} hp={140} f={D.tekenBrief} pos={[b[0] - 0.4 - q * 1.2 + i * 0.2, b[1] - q * 1.8 - 0.2, b[2] + 0.3]} h={0.26} rol={q * 6 + i} />; })}
        <Bord naam="pd-eenrichting" w={500} hp={430} f={D.tekenEenRichting} pos={[1.3, 0, -0.4]} h={2.5} />
        {[0, 1].map((i) => <Bord key={i} naam="pd-pijl" w={520} hp={200} f={D.tekenPijl} pos={[-5 + ((f + i * 40) * 0.28) % 12, 3.9 - i * 0.9, -2]} h={0.55} />)}
      </Sc>
      <Tint kleur="#FFE2A6" o={0.3} />
    </>
  );
};
/** 17: de duiventil in Parijs, planken vol duiven, honderden. */
const Zolder = () => {
  const f = useCurrentFrame();
  const rijen = [0, 1, 2, 3];
  return (
    <>
      <Sc cam={{ c: [[0.0, 1.6, 7.2], [0.0, 2.7, 6.6]], k: [[0, 1.5, 0], [0, 2.8, 0]], fov: [46, 46] }} mist={[60, 200]}>
        <Zaal b={11} d={9} h={6.5} muur="#C8A276" vloer="#8A6540" plafond>
          <Bord naam="pd-raam" w={400} hp={300} f={D.tekenLandschap} pos={[2.6, 3.4, -7.6]} h={2.6} />
        </Zaal>
        {rijen.map((r) => <Vorm key={`p${r}`} geo={DOOS} kleur="#6B4A2B" pos={[0, 0.82 + r * 1.15, -2.0]} schaal={[9, 0.1, 0.7]} dikte={0.03} />)}
        {rijen.flatMap((r) => Array.from({ length: 6 }, (_, i) => <ZwermDuif key={`${r}${i}`} f={f} pos={[-3.4 + i * 1.35 + (r % 2) * 0.4, 0.88 + r * 1.15, -1.9]} h={0.8} fase={(r * 6 + i) * 0.13} soort={(['blauw', 'grijs', 'bruin', 'wit'] as const)[(r + i) % 4]} spiegel={i % 2 === 0} />))}
        <Pop pose={{ ...HOK, mond: 'lach', ogen: 1, brauw: -0.3, prop: 'kooi', armR: [140, -320 + sw(f, 14, 18)], kantel: sw(f, 40, 0.03) }} pos={[-0.9, 0.0, 0.8]} h={2.6} />
        <Duif pose={{ kijk: [0, 0], lid: 0.4, brauw: 1 }} pos={[1.0, 0.0, 1.0]} h={1.0} />
      </Sc>
      <Tint kleur="#F2C890" o={0.4} />
      <Gloed kleur="rgba(255,190,90,.5)" x={70} y={30} />
    </>
  );
};
/** 18: de fotograaf fotografeert grote vellen brieven en verkleint ze tot een piepklein filmpje. */
const Lab = () => {
  const f = useCurrentFrame();
  const flits = T(8, 2) - T(8, 0) + 3;
  const krimp = glad((f - flits) / 16);
  const push = glad((f - flits - 6) / 40);
  const ox = 0.55;
  const balg = [0, 1, 2, 3, 4].map((i) => ({ x: 0.0 + i * 0.13, w: 0.62 - i * 0.07 }));
  return (
    <>
      <Sc cam={{ c: [[0.15, 1.6, 9.0], [0.6, 1.4, 4.6]], k: [[0.1, 1.3, 0], [0.6, 1.2, 0]], fov: [44, 40] }} mist={[60, 200]}>
        <Zaal b={12} d={9} h={5} muur="#B9C8A8" vloer="#7A5A3A" plafond>
          <Bord naam="pd-raam" w={400} hp={300} f={D.tekenLandschap} pos={[-0.8, 1.9, -7.6]} h={2.6} />
        </Zaal>
        {/* houten plaatcamera: kast, balg, messing lens, zwarte doek, driepoot */}
        <Vorm geo={DOOS} kleur="#7A4F2A" pos={[-0.35 + ox, 1.25, 0]} schaal={[0.4, 0.7, 0.7]} dikte={0.03} />
        {balg.map((b, i) => <Vorm key={i} geo={DOOS} kleur={i % 2 ? '#2F2A28' : '#4A403A'} pos={[b.x + ox, 1.25, 0]} schaal={[0.13, b.w, b.w]} dikte={0.025} />)}
        <Vorm geo={DOOS} kleur="#7A4F2A" pos={[0.72 + ox, 1.25, 0]} schaal={[0.1, 0.4, 0.4]} dikte={0.03} />
        <Vorm geo={CIL} kleur="#D9B03F" pos={[0.88 + ox, 1.25, 0]} rot={[0, 0, Math.PI / 2]} schaal={[0.2, 0.26, 0.2]} dikte={0.03} />
        <Vorm geo={CIL} kleur="#BFE0F0" pos={[0.99 + ox, 1.25, 0]} rot={[0, 0, Math.PI / 2]} schaal={[0.15, 0.05, 0.15]} dikte={0.02} />
        <Vorm geo={DOOS} kleur="#17171D" pos={[-0.45 + ox, 1.7, 0.0]} schaal={[0.4, 0.34, 0.6]} rot={[0, 0, 0.12]} dikte={0.03} />
        <Vorm geo={DOOS} kleur="#17171D" pos={[-0.62 + ox, 1.5, 0.0]} schaal={[0.2, 0.3, 0.66]} rot={[0, 0, -0.25]} dikte={0.03} />
        {[[0, 0.4], [0, -0.4], [-0.45, 0]].map(([dx, dz], i) => <Vorm key={i} geo={PAAL(0.035, 1.1)} kleur="#6B4A2B" pos={[0.1 + ox + dx * 0.8, 0.55, dz]} rot={[dz ? -dz * 0.35 : 0, 0, dx ? -dx * 0.5 : 0]} dikte={0.02} />)}
        <Pop pose={{ ...FOTO, mond: f < flits ? 'grijns' : 'lach', ogen: 1, brauw: -0.4, armR: [130, -250], armL: [-60, -200], kantel: sw(f, 40, 0.025), kijk: [0.6, 0] }} pos={[-1.5, 0.0, 0.7]} h={2.6} />
        <Bord naam="pd-briefbord" w={520} hp={420} f={D.tekenBriefbord} pos={[1.6 - krimp * 0.9, 0.8 + krimp * 0.4, -0.3 + krimp * 2.8]} h={1.45 - krimp * 1.15} />
        {push > 0.3 && <Bord naam="pd-brief" w={200} hp={140} f={D.tekenBrief} pos={[0.2, 0.9, 2.5]} h={0.42} rol={-0.08} />}
        {push > 0.3 && <Bord naam="pd-film" w={500} hp={100} f={D.tekenFilm} pos={[0.8, 1.0, 2.5]} h={0.06} rol={0.1} />}
        {push > 0.3 && <Bord naam="pd-pincet" w={130} hp={310} f={D.tekenPincet} pos={[1.0, 0.84, 2.55]} h={0.32} rol={0.5} />}
        <Duif pose={{ kijk: [0, 0], lid: 0.4, brauw: 1 }} pos={[2.0, 0.0, 1.0]} h={0.8} spiegel />
      </Sc>
      <Tint kleur="#EAF0D0" o={0.25} />
      <Flits f={f} a={flits} />
    </>
  );
};
/** 19: film oprollen, aan de STAARTVEER binden, loslaten; camera volgt omhoog. */
const Binden = () => {
  const f = useCurrentFrame();
  const rol = 0, bind = T(9, 6) - T(9, 0), los = T(9, 7) - T(9, 0);
  const koker = f > bind - 4;
  const t = glad((f - los) / 26);
  const dp: V3 = [0.55 + t * 1.6, 0.62 + t * 2.6, 0.5];
  const q = glad((f - rol) / 14), r2 = glad((f - rol - 14) / 16);
  return (
    <Sc cam={{ c: [[0.0, 1.2, 4.4], [0.35, 1.3, 4.1]], k: [[0.0, 0.9, 0], [0.5, 0.9, 0]], fov: [42, 42], vanK: 0 }}>
      <Grond kleur="#C9D8A8" />
      <Vorm geo={DOOS} kleur="#A87C4B" pos={[0.3, 0.31, 0.3]} schaal={[3.2, 0.6, 1.3]} dikte={0.03} />
      <Pop pose={{ ...FOTO, mond: 'lach', ogen: 0.9, brauw: -0.3, armR: [f < los ? 130 : 150, f < los ? -250 : -420], armL: [-60, -150], kantel: 0.04 + sw(f, 40, 0.02), kijk: [0.5, 0.6] }} pos={[-0.55, 0.0, -0.5]} h={3.2} />
      {f < bind - 4 && <Bord naam="pd-koker" w={300} hp={100} f={D.tekenKoker} pos={[-0.35 + r2 * 0.4, 0.93 - r2 * 0.12, 0.7]} h={0.17} rol={-0.2} />}
      {f < rol + 16 && <Bord naam="pd-film" w={500} hp={100} f={D.tekenFilm} pos={[-0.75 + q * 0.4, 0.93, 0.72]} h={0.12} rol={-0.2} />}
      <Duif pose={{ vlucht: f > los, vleugel: f > los ? Math.sin(f * 0.8) * 0.8 + 0.5 : 0, koker, kijk: [0, 0], lid: 0.4, brauw: 1 }} pos={f > los ? dp : [0.55, 0.62, 0.5]} h={0.95} rol={f > los ? t * 0.4 : 0} />
    </Sc>
  );
};
/** 20: het podium: één truc. */
const Podium = () => {
  const f = useCurrentFrame(), n = useN();
  const ta = T(10, 8) - T(10, 0);
  return (
    <>
      <Sc cam={{ c: [[0, 1.4, 6.0], [0, 1.5, 4.6]], k: [[0, 1.3, 0], [0, 1.4, 0]], fov: [42, 42] }} avond mist={[60, 200]}>
        <Vorm geo={DOOS} kleur="#4A2530" pos={[0, -0.1, -2]} schaal={[10, 0.2, 8]} dikte={0} />
        <Vorm geo={DOOS} kleur="#8E1F2A" pos={[0, 2.6, -4.0]} schaal={[10, 6, 0.3]} dikte={0} />
        {[-3.6, -2.2, 2.2, 3.6].map((x, i) => <Vorm key={x} geo={DOOS} kleur={i % 2 ? '#A62A38' : '#7A1824'} pos={[x, 2.6, -3.7]} schaal={[1.3, 6, 0.3]} dikte={0.02} />)}
        <Vorm geo={CIL} kleur="#1F5FA8" pos={[0, 0.45, 0.2]} schaal={[0.8, 0.9, 0.8]} dikte={0.03} />
        <Vorm geo={CIL} kleur="#E3A93B" pos={[0, 0.92, 0.2]} schaal={[0.86, 0.1, 0.86]} dikte={0.03} />
        <Bord naam="pd-trick" w={560} hp={110} f={D.tekenRegel('ONE TRICK', 560, 64)} pos={[0, 2.5, -0.5]} h={0.7} rol={sw(f, 60, 0.02)} />
        <Duif pose={{ kijk: [0, 0], lid: 0.4, brauw: 1, vleugel: f > ta ? 1.0 : 0 }} pos={[0, 0.98, 0.3]} h={1.35} />
        {f > ta && [0, 1, 2, 3, 4, 5].map((i) => <Bord key={i} naam="pd-ster" w={128} hp={128} f={D.tekenSter} pos={[Math.cos(i * 1.1) * 1.1, 1.8 + Math.sin(i * 1.1 + f * 0.1) * 0.4 + (f - ta) * 0.01, 0.4]} h={0.2} rol={f * 0.1 + i} />)}
      </Sc>
      <Tint kleur="#5A3A5A" o={0.35} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(255,240,180,.5) 0%, rgba(0,0,0,0) 35%, rgba(20,6,30,.7) 80%)' }} />
    </>
  );
};
/** 21: de duif vliegt naar huis, Parijs komt dichterbij, Notre-Dame links. */
const Vlucht = () => {
  const f = useCurrentFrame(), n = useN();
  const q = glad(f / n);
  const dp: V3 = [lin(f, 0, n, -1.6, 0.4), 4.2 + sw(f, 24, 0.1), 0];
  const kijkCam = f > n * 0.55;
  return (
    <>
      <Sc cam={{ c: [[-0.7, 4.1, 6.8], [0.7, 4.0, 5.2]], k: [[-0.7, 3.9, 0], [0.5, 3.8, 0]], fov: [42, 44] }} avond mist={[90, 260]}>
        <Grond kleur="#9BB07A" y={-0.2} />
        <Gebouwen lijst={SMALL_GEB.map((g) => ({ ...g, x: g.x * 1.6, z: g.z - 14 }))} />
        <Bord naam="pd-notre" w={640} hp={540} f={D.tekenNotreDame} pos={[5.0 - q * 2.0, 0, -26]} h={13} />
        <Duif pose={{ vlucht: true, vleugel: Math.sin(f * 0.7) * 0.85 + 0.35, koker: true, kijk: kijkCam ? [0, 0] : [0.9, 0], lid: kijkCam ? 0.5 : 0.2, brauw: 1 }} pos={dp} h={1.2} rol={-0.08 + sw(f, 24, 0.05)} />
        {[0, 1, 2, 3].map((i) => <Bord key={i} naam="pd-wolk" w={256} hp={256} f={D.tekenWolk} pos={[-6 + ((i * 5 + 9 - f * 0.08) % 14), i % 2 ? 6.2 : 2.0, -9 - i * 2]} h={1.8} />)}
      </Sc>
      <Tint kleur="#FFD9A0" o={0.3} />
    </>
  );
};
/** 22: sneeuwstorm, de duif wordt klein en verdwijnt in het wit (niets zichtbaars gebeurt met hem). */
const Storm = () => {
  const f = useCurrentFrame(), n = useN();
  const w = glad((f - n * 0.35) / (n * 0.6));
  return (
    <>
      <Sc cam={{ c: [[0, 2.0, 5.2], [0.2, 2.0, 5.4]], k: [[0, 2.0, 0], [0.2, 2.0, 0]], fov: [42, 42], ease: 0 }} mist={[3, 22]}>
        <Duif pose={{ vlucht: true, vleugel: Math.sin(f * 0.5) * 0.7 + 0.2, koker: true, kijk: [0.8, 0], lid: 0.55, brauw: -0.4, zweet: false }} pos={[-1.2 + f * 0.04 + sw(f, 8, 0.1), 2.0 + sw(f, 11, 0.18) - w * 0.2, 0 - w * 6]} h={1.2 - w * 0.4} rol={0.12 + sw(f, 8, 0.1)} />
      </Sc>
      <Tint kleur="#9FB0C8" o={0.55} />
      <Sneeuw n={150} snel={13} zij={32} />
      <AbsoluteFill style={{ background: '#E9EFF7', opacity: w * 0.85 }} />
    </>
  );
};
/** 23: een paar landen op de duiventil; teller loopt op naar 100.000+. */
const Aankomst = () => {
  const f = useCurrentFrame();
  const a = [8, 24, 40, 56];
  const duivenH = a.map((t, i) => ({ i, q: glad((f - t) / 14), x: lin(f, t, t + 14, 2.4, -0.8 + i * 0.55), y: lin(f, t, t + 14, 2.6, 0.5), vlieg: f >= t && f < t + 14, xe: -0.8 + i * 0.55 }));
  const start = T(11, 9) - T(11, 4), eind = T(11, 12) - T(11, 4) + 6;
  const getal = Math.round(lin(f, start, eind, 0, 100000) / 100) * 100;
  return (
    <>
      <Sc cam={{ c: [[0.2, 1.5, 6.0], [0.1, 1.4, 4.8]], k: [[0, 1.3, 0], [0, 1.2, 0]], fov: [44, 42] }} mist={[60, 200]}>
        <Zaal b={10} d={8} h={5} muur="#C8A276" vloer="#8A6540" plafond>
          <Bord naam="pd-raam" w={400} hp={300} f={D.tekenLandschap} pos={[1.4, 2.4, -6.8]} h={2.6} />
        </Zaal>
        <Vorm geo={DOOS} kleur="#8A5A32" pos={[-0.1, 0.3, 0.0]} schaal={[3.0, 0.12, 0.7]} dikte={0.03} />
        {duivenH.map((d) => d.vlieg ? (
          <Duif key={d.i} pose={{ vlucht: true, vleugel: Math.sin(f * 0.9 + d.i) * 0.8 + 0.4, koker: true, soort: d.i % 2 ? 'grijs' : 'blauw', zonderKuif: d.i % 2 > 0, lid: 0.3 }} pos={[d.x, d.y, 0.1]} h={0.8} rol={0.3 * (1 - d.q)} />
        ) : f >= a[d.i] + 14 ? (
          <Duif key={d.i} pose={{ koker: true, soort: d.i % 2 ? 'grijs' : 'blauw', zonderKuif: d.i % 2 > 0, kijk: d.i === 0 ? [0, 0] : [0.5, 0], lid: 0.4, brauw: 1 }} pos={[d.xe, 0.36, 0.1]} h={0.8} />
        ) : null)}
        <Pop pose={{ ...HOK, mond: 'lach', ogen: 1, brauw: -0.4, armR: [140, -340 + sw(f, 12, 30)], kantel: sw(f, 40, 0.025) }} pos={[-1.0, 0.0, 0.2]} h={2.5} />
        <Bord naam="pd-bel" w={64} hp={64} f={(c) => D.ink(c, new Path2D('M8 50 Q8 10 32 10 Q56 10 56 50Z'), '#E3A93B', 6)} pos={[-0.1, 0.36, 0.5]} h={0.16} />
      </Sc>
      <Tint kleur="#FFD79A" o={0.3} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: DIK, fontSize: 168, lineHeight: 1, color: PHX_BALLON ? '#EE7A3E' : '#FFD044', WebkitTextStroke: '28px #2B1A1C', paintOrder: 'stroke fill', opacity: f >= start - 2 ? 1 : 0, transform: `rotate(-3deg) scale(${f >= start - 2 ? 0.7 + veer(f - start, 0) * 0.3 : 0.5})` }}>{getal >= 100000 ? '100,000+' : getal.toLocaleString('en-US')}</div>
    </>
  );
};
/** 24: de ballonnen waren de post; de duiven waren het antwoord. */
const Post = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sc cam={{ c: [[0.0, 1.8, 8.0], [0.3, 1.5, 6.2]], k: [[-0.3, 2.9, 0], [0.5, 0.8, 0]], fov: [46, 44], van: 0.1, vanK: 0.38 }} avond>
        <Grond kleur="#7E8FA2" y={-0.3} />
        <Ballon pos={[-0.9, 2.2 + sw(f, 50, 0.1), -1.5]} s={0.8} v={2} />
        <Bord naam="pd-zak" w={220} hp={230} f={D.tekenZak} pos={[-0.2, 2.0 + sw(f, 30, 0.04), -0.8]} h={0.6} rol={sw(f, 30, 0.1)} />
        <Vorm geo={DOOS} kleur="#7E8FA2" pos={[0.8, -0.1, 0.2]} schaal={[3.6, 0.5, 1.8]} dikte={0.03} />
        <Vorm geo={DOOS} kleur="#B8603C" pos={[-0.7, 0.5, -0.4]} schaal={[0.5, 1.0, 0.5]} dikte={0.03} />
        <Duif pose={{ koker: true, kijk: [0, 0], lid: 0.45, brauw: 1 }} pos={[0.8, 0.15, 0.6]} h={1.25} />
      </Sc>
      <Tint kleur="#FFC890" o={0.3} />
    </>
  );
};
const Einde = () => {
  const f = useCurrentFrame(), n = useN();
  const P: V3 = [-0.6, 0.0, 0.2];
  return (
    <>
      <Sc cam={{ c: [[0.2, 1.5, 4.8], [0.3, 1.9, 6.0]], k: [[0, 1.6, 0], [0, 1.7, 0]], fov: [44, 44] }} avond>
        <Grond kleur="#7E8FA2" y={-0.3} />
        <Vorm geo={DOOS} kleur="#7E8FA2" pos={[0, -0.2, 0]} schaal={[8, 0.4, 3]} dikte={0.03} />
        <Vorm geo={DOOS} kleur="#B8603C" pos={[-2.4, 0.9, -1.0]} schaal={[0.7, 1.8, 0.7]} dikte={0.03} />
        <Bord naam="pd-notre" w={640} hp={540} f={D.tekenNotreDame} pos={[2.4, -0.3, -16]} h={9.5} />
        <Pop pose={{ ...HERO, mond: 'lach', ogen: 1, brauw: -0.5, armR: [150, -260], kantel: sw(f, 70, 0.02) }} pos={P} h={2.3} />
        <Duif pose={{ koker: true, kijk: [0, 0], lid: 0.3, brauw: 1 }} pos={hnd(P, 2.3, [150, -270], 0.05).map((v, i) => (i === 1 ? v - 0.03 : v)) as V3} h={0.62} />
      </Sc>
      <Tint kleur="#FFC890" o={0.35} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, display: 'flex', justifyContent: 'center', transform: `rotate(-3deg) scale(${0.7 + veer(f, 4) * 0.3})` }}>
        <div style={{ background: '#FFF6DE', border: '10px solid #2B1A1C', padding: 16, width: 520 }}>
          <Img src={staticFile('toon/german-unification-4.webp')} style={{ width: '100%', height: 250, objectFit: 'cover', display: 'block' }} />
          <div style={{ fontFamily: DIK, fontSize: 40, textAlign: 'center', color: '#2B1A1C', marginTop: 8 }}>GERMAN UNIFICATION, CH. 4</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: DIK, lineHeight: 0.95, transform: `scale(${0.6 + veer(f, 2) * 0.4}) rotate(2deg)` }}>
        <div style={{ fontSize: 150, color: '#fff', WebkitTextStroke: '30px #2B1A1C', paintOrder: 'stroke fill' }}>COMMENT</div>
        <div style={{ fontSize: 215, color: PHX_BALLON ? '#EE7A3E' : '#FFD044', WebkitTextStroke: '34px #2B1A1C', paintOrder: 'stroke fill' }}>HISTORY</div>
      </div>
    </>
  );
};

// ---------- montage ----------
const SHOTS: [ReactNode, number][] = [
  [<Open key="1" />, 0], [<Stijgen key="2" />, T(0, 3)], [<KooiShot key="3" />, T(0, 8)],
  [<DuifStaar key="4" />, T(1, 0)], [<Omsingeld key="5" />, T(2, 0)], [<Knip key="6" />, T(2, 7)],
  [<Dierentuin key="7" />, T(3, 0)], [<NietLekker key="8" />, T(3, 8)],
  [<Omhoog key="9" />, T(4, 0)], [<Zakken key="10" />, T(4, 6)], [<Vijand key="11" />, T(4, 13)],
  [<Roer key="12" />, T(5, 0)], [<Nacht key="13" />, T(6, 0)], [<Noorwegen key="14" />, T(6, 6)], [<NietNoorwegen key="15" />, T(6, 10)],
  [<EenRichting key="16" />, T(7, 0)], [<Lab key="18" />, T(8, 0)], [<Binden key="19" />, T(9, 0)],
  [<Podium key="20" />, T(10, 0)], [<Vlucht key="21" />, T(10, 9)], [<Storm key="22" />, T(11, 0)], [<Aankomst key="23" />, T(11, 4)],
  [<Post key="24" />, T(12, 0)], [<KooiShot key="24b" slot />, T(12, 0) + 74], [<Einde key="25" />, T(14, 0)],
];

const e = (n: string) => `toon/eleven/${n}.wav`, t = (n: string) => `toon/sfx-${n}.wav`, w = (n: string) => `watals-sfx/${n}.wav`;
const s = (sec: number) => fr(sec);
/** [bestand, frame, volume] */
const SFX: [string, number, number][] = [
  // 1-3 plein, mand, kooi
  [e('touw'), 4, 0.4], [e('plank'), 6, 0.3], [e('kooi'), 10, 0.5], [e('koer'), 14, 0.35],
  [e('touw'), T(0, 3) + 4, 0.45], [e('gas'), T(0, 3) + 10, 0.4], [w('menigte'), T(0, 3), 0.3], [w('whoosh'), T(0, 8) - 8, 0.3],
  [e('kooi'), T(0, 8) + 1, 0.5], [e('koer'), T(0, 8) + 6, 0.5],
  // grap 1: stilte, staren, dan een vleugel
  [e('koer'), T(1, 0) + 3, 0.4], [e('vleugel'), T(1, 6), 0.6], [e('klap'), T(1, 6) + 8, 0.4],
  // omsingeld, knip
  [w('wind'), T(2, 0), 0.3], [w('vuur'), T(2, 0) + 6, 0.3],
  [e('trein'), T(2, 7) + 3, 0.35], [e('schaar'), T(2, 9), 0.7], [w('wind'), T(2, 7), 0.25], [e('fout'), T(2, 11) + 4, 0.3],
  // honger, dierentuin
  [e('maag'), T(3, 0) + 4, 0.6], [e('blik'), T(3, 5), 0.3], [e('gil'), T(3, 5) + 6, 0.25],
  // grap 2: duif fluit onschuldig
  [e('fluit'), T(3, 8) + 4, 0.5], [e('kooi'), T(3, 8) + 18, 0.35], [e('druppel'), T(3, 8) + 26, 0.3], [e('koer'), T(3, 8) + 36, 0.3],
  // omhoog, zakken, vijand
  [e('gas'), T(4, 0), 0.5], [e('touw'), T(4, 0) + 6, 0.4], [w('whoosh'), T(4, 0) + 20, 0.3],
  [e('zand'), T(4, 6) + 20, 0.5], [e('zand'), T(4, 6) + 38, 0.5], [e('zand'), T(4, 6) + 56, 0.5],
  [w('vuur'), T(4, 13), 0.3], [e('popop'), T(4, 13) + 3, 0.3], [e('gas'), T(4, 13) + 12, 0.3],
  // roer, wind
  [e('draai'), T(5, 0) + 2, 0.5], [e('draai'), T(5, 0) + 14, 0.5], [e('draai'), T(5, 0) + 26, 0.5], [e('gil'), T(5, 0) + 8, 0.3], [w('wind'), T(5, 3), 0.5], [e('uitglij'), T(5, 3) + 6, 0.4],
  // nacht, Noorwegen
  [w('wind'), T(6, 0), 0.2], [e('touw'), T(6, 0) + 3, 0.45], [e('gas'), T(6, 0) + 14, 0.4],
  [e('crash'), T(6, 6) + 6, 0.4], [e('gil'), T(6, 6) + 4, 0.35], [e('sneeuw'), T(6, 6) + 12, 0.5], [e('gas'), T(6, 6) + 16, 0.5], [e('poef'), T(6, 6) + 26, 0.4],
  // grap 3: bijna stilte, alleen wind en een knipoog
  [w('wind'), T(6, 10) + 2, 0.25], [e('knipper'), T(6, 10) + 26, 0.3],
  // brieven en eenrichting
  [e('rooster'), T(7, 0) + 3, 0.45], [e('rooster'), T(7, 0) + 12, 0.4], [w('whoosh'), T(7, 0) + 2, 0.3], [e('snuif'), T(7, 0) + 22, 0.3],
  [w('whoosh'), T(6, 0) - 2, 0.3], [e('popop'), T(11, 4) + 1, 0.4], [e('klap'), T(11, 4) + 2, 0.35],
  // lab
  [e('kaart'), T(8, 0) + 6, 0.3], [e('flits'), T(8, 2) + 3, 0.6], [e('tel'), T(8, 2) + 12, 0.4], [e('knipper'), T(8, 2) + 34, 0.3],
  // film, binden, loslaten
  [t('papier'), T(9, 0) + 1, 0.4], [e('pakket'), T(9, 1), 0.5], [e('knipper'), T(9, 6), 0.4], [e('vleugel'), T(9, 7), 0.7], [e('klap'), T(9, 7) + 8, 0.4], [w('whoosh'), T(9, 7) + 8, 0.3],
  // podium, truc
  [t('trom'), T(10, 0) + 2, 0.5], [e('popop'), T(10, 8), 0.5], [e('vleugel'), T(10, 8) + 2, 0.5], [w('glans'), T(10, 8) + 3, 0.35],
  // vlucht naar huis
  [w('wind'), T(10, 9), 0.35], ...[0, 1, 2, 3, 4, 5].map((i): [string, number, number] => [e('klap'), T(10, 9) + 4 + i * 14, 0.3]), [e('koer'), T(10, 13), 0.4],
  // storm
  [w('wind'), T(11, 0), 0.7], [e('vleugel'), T(11, 0) + 4, 0.3], [e('klap'), T(11, 0) + 24, 0.25],
  // aankomst en teller
  ...[22, 38, 54, 70].map((d): [string, number, number] => [e('klap'), T(11, 4) + d, 0.4]), [e('bel'), T(11, 4) + 24, 0.5], [e('bel'), T(11, 4) + 64, 0.45], [e('koer'), T(11, 4) + 30, 0.4],
  [e('tel'), T(11, 9), 0.5], [e('tel'), T(11, 11), 0.4], [e('bel'), T(11, 12) + 6, 0.4],
  // ballonnen = post, duif = antwoord
  [w('wind'), T(12, 0), 0.3], [e('gas'), T(12, 0) + 5, 0.35], [e('touw'), T(12, 0) + 14, 0.3], [e('koer'), T(12, 5) + 2, 0.6], [e('klap'), T(12, 5) + 12, 0.3],
  // kooi-slot: de kooi uit de opening, nu met een kokertje
  [e('kooi'), T(12, 0) + 76, 0.4], [e('koer'), T(12, 0) + 82, 0.5],
  // slot
  [e('koer'), T(14, 0) + 3, 0.5], [e('popop'), T(14, 0) + 12, 0.4], [e('klok'), T(14, 0) + 6, 0.3],
];

/** Muziek wisselt mee: [bestand, van, tot, startFrom (frames), volume]. Stilte voor de drie droge grappen. */
const MUZIEK: [string, number, number, number, number][] = [
  ['parijs', 0, T(1, 0) - 2, 0, 0.32],
  ['lg-zorg', T(2, 0), T(3, 7), 0, 0.3],
  ['ballon', T(4, 0), T(6, 9) + 8, 0, 0.3],
  ['lg-komisch', T(7, 0), T(8, 0), s(3), 0.26],
  ['schepen', T(8, 0), T(9, 0), s(10), 0.22],
  ['ballon', T(9, 0), T(11, 0), s(6), 0.28],
  ['treur', T(11, 0) - 4, T(11, 4) - 3, 0, 0.3],
  ['finale', T(11, 4), POSTDUIF_DUUR, 0, 0.32],
];

const ACCENT = /^(pigeons?|balloons?|paris|norway|zoo|delicious|film|home|history|enemy|letters|messages?|mail|reply|fly|hundreds?|thousands?|hungry|up|night|steer|trick|german)/i;
const maakBlokken = (zinnen: Zin[]) => zinnen.flatMap((z) => {
  const uit: { t: string; a: number; k: boolean }[] = [];
  let open = false;
  for (const { w: wd, a } of z.woorden) {
    const l = uit[uit.length - 1];
    if (open && l && `${l.t} ${wd}`.length <= 14) { l.t += ` ${wd}`; l.k ||= ACCENT.test(wd.replace(/^"/, '')); }
    else uit.push({ t: wd.replace(/"/g, ''), a, k: ACCENT.test(wd.replace(/^"/, '')) });
    open = !/[.,!?:]$/.test(wd);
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

export const Postduif = () => (
  <AbsoluteFill style={{ background: '#69BDEB' }}>
    {SHOTS.map(([sh, a], i) => <Sequence key={i} from={a} durationInFrames={(SHOTS[i + 1]?.[1] ?? POSTDUIF_DUUR) - a}>{sh}</Sequence>)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(40,25,10,.3) 100%)' }} />
    <Ondertitel />
    <Audio src={staticFile('toon/postduif-stem.wav')} />
    {MUZIEK.map(([n, a, b, sf, v], i) => <Sequence key={i} from={a} durationInFrames={b - a}><Audio src={staticFile(`toon/eleven/muziek-${n}.mp3`)} startFrom={sf} volume={(f) => v * lin(f, 0, 6, 0, 1) * lin(f, b - a - 8, b - a, 1, 0)} /></Sequence>)}
    {SFX.map(([n, a, v], i) => <Sequence key={i} from={a} durationInFrames={90}><Audio src={staticFile(n)} volume={v} /></Sequence>)}
  </AbsoluteFill>
);

/** Scenes voor de toon-machine (setting type v1). */
export const SCENES: Record<string, (p: any) => ReactNode> = { Open, Stijgen, KooiShot, DuifStaar, Omsingeld, Knip, Dierentuin, NietLekker, Omhoog, Zakken, Vijand, Roer, Nacht, Noorwegen, NietNoorwegen, EenRichting, Zolder, Lab, Binden, Podium, Vlucht, Storm, Aankomst, Post, Einde };
