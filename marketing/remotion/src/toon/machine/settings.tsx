import { useMemo, type ReactNode } from 'react';
import { random } from 'remotion';
import { BOL, DOOS, Heuvel, hoogte, padX, PAAL, type Plek, Schip, Toneel, Vorm, Water, type V3 } from '../wereld';
import { val } from './hulp';

/** 3D-settings (decor + toneelinstellingen). Elke setting krijgt de opties uit video.json en rendert zijn decor. */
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

/** Loopgraaf met zandzakken, planken en (optioneel) stijgend water. */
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

/** Kamer (thuis, school, veldhospitaal): vloer, achterwand en lambrisering. */
const Kamer = ({ kleur = '#E8D2A8' }: { kleur?: string }) => (
  <>
    <Vorm geo={DOOS} kleur="#B8834F" pos={[0, -0.1, 0]} schaal={[14, 0.2, 14]} dikte={0} />
    <Vorm geo={DOOS} kleur={kleur} pos={[0, 5, -3.2]} schaal={[14, 10, 0.3]} dikte={0} />
    <Vorm geo={DOOS} kleur="#9B6F42" pos={[0, 0.5, -3.0]} schaal={[14, 1, 0.1]} dikte={0} />
  </>
);

/** Open veld: grote vlakke grond in een kleur. */
const Buiten = ({ grond = '#8CC24A' }: { grond?: string }) => <Vorm geo={DOOS} kleur={grond} pos={[0, -0.3, 0]} schaal={[120, 0.6, 120]} dikte={0} />;

/** Woestijn: zandvlakte (kleur via `grond`), een paar duinen en optioneel een nat (donkerder) stuk grond. */
const DUINEN: Plek[] = [[-14, -22, 9, 2.2], [10, -26, 12, 3], [-30, -30, 14, 3.2], [26, -18, 8, 1.8], [2, -40, 18, 4]].map(([x, z, r, h], i) => ({ p: [x, -0.2, z] as V3, s: [r, h, r * 0.7] as V3, k: i % 2 ? '#E3BC74' : '#DCB46C' }));
const Woestijn = ({ grond = '#EBCB8A' }: { grond?: string }) => (
  <>
    <Vorm geo={DOOS} kleur={grond} pos={[0, -0.3, 0]} schaal={[160, 0.6, 160]} dikte={0} />
    <Vorm geo={BOL} plekken={DUINEN} dikte={0} />
  </>
);

/** Normandië bij nacht: donker veld met heggen, in de verte strand en zee (zee: false = alleen veld). Maanlicht en sterren komen uit Toneel (nacht). */
const HEGGEN: Plek[] = [[-9, -8, 7, 1.0], [8, -14, 9, 1.2], [-15, -22, 10, 1.1], [14, -30, 12, 1.3], [-4, -40, 14, 1.1]].map(([x, z, b, h], i) => ({ p: [x, h / 2 - 0.1, z] as V3, s: [b, h, 0.9] as V3, k: i % 2 ? '#1B3426' : '#203C2C' }));
const Normandie = ({ grond = '#2C4636', zee = true }: { grond?: string; zee?: boolean }) => (
  <>
    <Vorm geo={DOOS} kleur={grond} pos={[0, -0.3, 0]} schaal={[160, 0.6, 80]} dikte={0} />
    <Vorm geo={BOL} plekken={HEGGEN} dikte={0} />
    {zee && (
      <>
        <Vorm geo={DOOS} kleur="#A29E84" pos={[0, -0.3, -43]} schaal={[160, 0.6, 6]} dikte={0} />
        <Vorm geo={DOOS} kleur="#2D5A9E" pos={[0, -0.34, -181]} schaal={[400, 0.6, 270]} dikte={0} />
        <Vorm geo={DOOS} kleur="#86AEE8" pos={[-14, -0.3, -100]} schaal={[3.4, 0.6, 110]} dikte={0} />
      </>
    )}
  </>
);

/** Theems, Londen 1858: stenen oever voorin, bruingroene rivier, overkant met gras (waar het parlement als prop komt te staan). */
const RIMPEL: [number, number, number][] = [[-5, -5, 3.2], [4, -7, 2.4], [-2, -10, 4], [6, -12, 3], [-7, -14, 2.6], [1, -16, 3.6], [-4, -19, 3], [7, -21, 2.4], [-1, -24, 4], [4, -27, 3], [-6, -29, 2.8]];
const Theems = ({ water = '#857A3C' }: { water?: string }) => (
  <>
    <Vorm geo={DOOS} kleur="#A9A59A" pos={[0, -0.3, 6]} schaal={[160, 0.6, 16]} dikte={0} />
    <Vorm geo={DOOS} kleur="#8F8A80" pos={[0, 0.25, -1.9]} schaal={[160, 0.8, 0.5]} dikte={0} />
    <Vorm geo={DOOS} kleur={water} pos={[0, -0.34, -17]} schaal={[160, 0.6, 30]} dikte={0} />
    {RIMPEL.map(([x, z, b], i) => (
      <Vorm key={i} geo={DOOS} kleur={i % 3 === 0 ? '#E6DFA0' : '#B8B466'} pos={[x, -0.03, z]} schaal={[b * 1.6, 0.02, 0.3 + Math.abs(z) * 0.02]} dikte={0} />
    ))}
    <Vorm geo={DOOS} kleur="#8F8A80" pos={[0, 0.0, -32.5]} schaal={[160, 0.8, 0.8]} dikte={0} />
    <Vorm geo={DOOS} kleur="#7F8F5E" pos={[0, -0.3, -42]} schaal={[160, 0.6, 18]} dikte={0} />
  </>
);

export type SettingSpec = { type: string; [k: string]: any };

/** Alles wat een setting nodig heeft om het Toneel (camera, licht, schaduwbereik) in te stellen. */
export const Scene3D = ({ s, cam, f, n, children }: { s: SettingSpec; cam: { pos: V3; kijk: V3; fov: number }; f: number; n: number; children?: ReactNode }) => {
  const t = s.type;
  if (t === 'greppel')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, s.z ?? 0]} bereik={13} mist={[22, 62]} avond={s.avond}>
        <Greppel water={val(s.water ?? 0, f, n)} />
        {children}
      </Toneel>
    );
  if (t === 'kamer')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={11} mist={[30, 80]} avond={s.avond}>
        <Kamer kleur={s.kleur} />
        {children}
      </Toneel>
    );
  if (t === 'heuvel') {
    const x = padX(-9), y = hoogte(x, -9);
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[x, y, -8]} bereik={24} avond={s.avond}>
        <Heuvel f={f} />
        {children}
      </Toneel>
    );
  }
  if (t === 'zee')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={20} avond={s.avond}>
        <Water f={f} />
        {s.schip && <Schip pos={val(s.schip.pos ?? [0, -0.1, 0], f, n)} rot={val(s.schip.rot ?? [0, 0, 0], f, n)} schaal={s.schip.schaal ?? 1} soort={s.schip.soort ?? 0} />}
        {children}
      </Toneel>
    );
  if (t === 'woestijn')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={16} mist={[26, 70]} avond={s.avond}>
        <Woestijn grond={s.grond} />
        {children}
      </Toneel>
    );
  if (t === 'normandie')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={16} mist={[70, 420]} nacht>
        <Normandie grond={s.grond} zee={s.zee} />
        {children}
      </Toneel>
    );
  if (t === 'theems')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={18} mist={[50, 160]} avond={s.avond}>
        <Theems water={s.water} />
        {children}
      </Toneel>
    );
  // buiten (standaard)
  return (
    <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={20} avond={s.avond}>
      <Buiten grond={s.grond} />
      {children}
    </Toneel>
  );
};
