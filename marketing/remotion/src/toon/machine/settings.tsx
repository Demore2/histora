import { useMemo, type ReactNode } from 'react';
import { random } from 'remotion';
import { BOL, DOOS, Heuvel, hoogte, KEGEL, padX, PAAL, type Plek, Schip, Toneel, Vorm, Water, type V3 } from '../wereld';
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
const Kamer = ({ kleur = '#E8D2A8', vloer = '#B8834F', plint = '#9B6F42' }: { kleur?: string; vloer?: string; plint?: string }) => (
  <>
    <Vorm geo={DOOS} kleur={vloer} pos={[0, -0.1, 0]} schaal={[14, 0.2, 14]} dikte={0} />
    <Vorm geo={DOOS} kleur={kleur} pos={[0, 5, -3.2]} schaal={[14, 10, 0.3]} dikte={0} />
    <Vorm geo={DOOS} kleur={plint} pos={[0, 0.5, -3.0]} schaal={[14, 1, 0.1]} dikte={0} />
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

/** Alpen: sneeuwgrond met een bergpad, achter een rij bergen met witte toppen. */
const BERGEN: Plek[] = ([[-34, -64, 24, 36], [-9, -74, 28, 46], [19, -66, 24, 32], [42, -76, 30, 46], [-58, -74, 26, 34], [8, -100, 44, 64], [-26, -100, 30, 40], [58, -62, 22, 30]] as number[][]).map(([x, z, r, h], i) => ({ p: [x, h / 2 - 0.5, z] as V3, s: [r, h, r] as V3, k: i % 2 ? '#7E8AA8' : '#6F7C9C' }));
const TOPPEN: Plek[] = ([[-34, -64, 24, 36], [-9, -74, 28, 46], [19, -66, 24, 32], [42, -76, 30, 46], [-58, -74, 26, 34], [8, -100, 44, 64], [-26, -100, 30, 40], [58, -62, 22, 30]] as number[][]).map(([x, z, r, h]) => ({ p: [x, h * 0.85 - 0.5, z] as V3, s: [r * 0.3, h * 0.3, r * 0.3] as V3, k: '#F4F8FC' }));
const Berg = ({ grond = '#EAF1F6', pad = '#B5ADA0' }: { grond?: string; pad?: string }) => (
  <>
    <Vorm geo={DOOS} kleur={grond} pos={[0, -0.3, 0]} schaal={[160, 0.6, 120]} dikte={0} />
    <Vorm geo={DOOS} kleur={pad} pos={[0, -0.01, -4]} schaal={[3.6, 0.04, 60]} dikte={0} />
    <Vorm geo={KEGEL} plekken={BERGEN} dikte={0} />
    <Vorm geo={KEGEL} plekken={TOPPEN} dikte={0} />
  </>
);


/** IJsberg (Titanic): een witblauwe massa van kegels en blokken, voet op zeeniveau (y), h = hoogte. */
const Ijsberg = ({ pos, h = 8, kleur = '#C9DDF0', schaduw = '#8FAECB' }: { pos: V3; h?: number; kleur?: string; schaduw?: string }) => {
  const d: Plek[] = useMemo(() => [
    { p: [0, h * 0.4, 0] as V3, s: [h * 1.5, h * 0.8, h * 1.1] as V3, k: schaduw },
    { p: [h * 0.35, h * 0.62, 0.2] as V3, s: [h * 0.9, h * 1.25, h * 0.7] as V3, k: kleur },
    { p: [-h * 0.55, h * 0.32, 0.4] as V3, s: [h * 0.9, h * 0.64, h * 0.8] as V3, k: kleur },
    { p: [h * 0.05, h * 0.3, h * 0.55] as V3, s: [h * 1.1, h * 0.6, h * 0.6] as V3, k: '#E6F1FA' },
    { p: [-h * 0.2, h * 0.55, -0.2] as V3, s: [h * 0.5, h * 1.0, h * 0.5] as V3, k: '#DCEAF6' },
  ], [h, kleur, schaduw]);
  return (
    <group position={pos}>
      <Vorm geo={KEGEL} plekken={d} dikte={0.02} />
    </group>
  );
};

/** Kraaiennest bij nacht: houten ton met reling en mast, ver beneden de zee; ijs = optioneel een ijsberg die nadert. "Vooruit" is naar links (-x). */
const Kraaiennest = ({ f, n, s }: { f: number; n: number; s: SettingSpec }) => {
  const HOUT = s.hout ?? '#6B4A2B', DONKER = s.donker ?? '#4A3320';
  const ijs = s.ijs ? (val(s.ijs.pos, f, n) as V3) : null;
  return (
    <>
      <Vorm geo={DOOS} kleur={HOUT} pos={[0, -0.15, 0]} schaal={[3.6, 0.3, 3.2]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={DONKER} pos={[0, -1.5, 0]} schaal={[3.4, 2.4, 3.0]} dikte={0.02} />
      <Vorm geo={DOOS} kleur="#8A949D" pos={[0, -0.9, 0]} schaal={[3.5, 0.12, 3.1]} dikte={0} />
      <Vorm geo={DOOS} kleur={DONKER} pos={[0, 9, -1.9]} schaal={[0.55, 24, 0.55]} dikte={0.02} />
      {[-1, 1].map((k) => <Vorm key={`p${k}`} geo={DOOS} kleur={DONKER} pos={[k * 1.75, 0.6, -1.5]} schaal={[0.16, 1.3, 0.16]} dikte={0.02} />)}
      <Vorm geo={DOOS} kleur={HOUT} pos={[0, 1.2, -1.55]} schaal={[3.6, 0.14, 0.18]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={HOUT} pos={[0, 0.6, -1.55]} schaal={[3.5, 0.1, 0.12]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={HOUT} pos={[-1.75, 1.2, 0]} schaal={[0.18, 0.14, 3.2]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={HOUT} pos={[1.75, 1.2, 0]} schaal={[0.18, 0.14, 3.2]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={DONKER} pos={[-1.75, 0.6, 1.5]} schaal={[0.16, 1.3, 0.16]} dikte={0.02} />
      <Vorm geo={DOOS} kleur={DONKER} pos={[1.75, 0.6, 1.5]} schaal={[0.16, 1.3, 0.16]} dikte={0.02} />
      <Water f={f} y={-(s.diepte ?? 16)} />
      {ijs && <Ijsberg pos={[ijs[0], -(s.diepte ?? 16) - 0.4, ijs[2]]} h={val(s.ijs.h ?? 9, f, n) as number} kleur={s.ijs.kleur} schaduw={s.ijs.schaduw} />}
    </>
  );
};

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
        <Kamer kleur={s.kleur} vloer={s.vloer} plint={s.plint} />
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
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={20} avond={s.avond} nacht={s.nacht}>
        <Water f={f} />
        {s.ijs && <Ijsberg pos={[(val(s.ijs.pos, f, n) as V3)[0], (val(s.ijs.pos, f, n) as V3)[1], (val(s.ijs.pos, f, n) as V3)[2]]} h={val(s.ijs.h ?? 9, f, n) as number} kleur={s.ijs.kleur} schaduw={s.ijs.schaduw} />}
        {s.schip && <Schip pos={val(s.schip.pos ?? [0, -0.1, 0], f, n)} rot={val(s.schip.rot ?? [0, 0, 0], f, n)} schaal={s.schip.schaal ?? 1} soort={s.schip.soort ?? 0} />}
        {children}
      </Toneel>
    );
  if (t === 'kraaiennest')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={s.bereik ?? 16} mist={[40, 120]} avond={s.avond} nacht={!s.avond && s.nacht !== false}>
        <Kraaiennest f={f} n={n} s={s} />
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
  if (t === 'berg')
    return (
      <Toneel pos={cam.pos} kijk={cam.kijk} fov={cam.fov} midden={[0, 0, 0]} bereik={18} mist={[45, 150]} avond={s.avond}>
        <Berg grond={s.grond} pad={s.pad} />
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
