import type { ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { Avondlicht, Banier, Binnenlicht, Camera, Daglicht, Grond, Heuvels, Lucht, Menigte, Nachtlicht, Rots, Sokkel, TekstVlak, Vuur, Zee } from './Decor';
import { Blok, BRONS, Figuur, omhoog, wijs, type Kleding, type Pose, type V3 } from './Figuur';
import { ease, FPS, Shot } from '../lang/basis';

/**
 * Churchill-kit voor de stemversies van de What-if (3 dec 2026): herkenbare blokfiguur (homburg of bolhoed, sigaar, blauwe strik met
 * stippen, donker pak met vest en horlogeketting, ronde wangen), een set-wrapper (`Plek`) en alle scènes. De vier openingsscènes
 * (A balkon 1945, B cadet 1893 met FAILED-stempel, C Fifth Avenue 1931, D kaartentafel) hebben elk eigen hemel, licht, camerahoek en
 * kostuum, zodat de omslagen in één oogopslag verschillen. Respect: bij de hongersnood geen mensen in beeld, alleen lege objecten.
 */

export const CH: Kleding = { huid: '#EDBB9E', haar: '#E9E5DC', tuniek: '#262A33', benen: '#2C2F38', schoenen: '#121110' };
export const CH_JONG: Kleding = { huid: '#EBC09F', haar: '#9A5A32', tuniek: '#27345C', benen: '#27345C', schoenen: '#121110', riem: '#C9A646' };
export const CH_JAS: Kleding = { ...CH, tuniek: '#3A3D44', rok: '#3A3D44', benen: '#2C2F38' };
const ATTLEE: Kleding = { huid: '#E6BE9D', haar: '#B9B4AA', tuniek: '#6A6E74', benen: '#6A6E74', schoenen: '#1A1816' };
const HEER: Kleding = { huid: '#DDB08A', haar: '#4A3A2C', tuniek: '#3C3F46', benen: '#34363C', schoenen: '#161412' };

export type Hoed = 'homburg' | 'bolhoed' | 'cadet' | 'slouch' | 'geen';

const Hoofd = ({ hoed, sigaar, jong }: { hoed: Hoed; sigaar: boolean; jong: boolean }) => (
  <>
    {/* ronde wangen en kin (0,01 voor het gezicht, geen z-fighting) */}
    {!jong && <Blok p={[0, 0.1, 0.04]} s={[0.69, 0.17, 0.5]} c={CH.huid} />}
    {!jong && <Blok p={[0, 0.34, -0.01]} s={[0.66, 0.05, 0.5]} c={CH.huid} />}
    {hoed === 'geen' && !jong && (
      <>
        <Blok p={[0, 0.71, 0]} s={[0.62, 0.05, 0.56]} c="#EBB598" />
        <Blok p={[-0.33, 0.52, -0.05]} s={[0.04, 0.22, 0.3]} c="#E9E5DC" />
        <Blok p={[0.33, 0.52, -0.05]} s={[0.04, 0.22, 0.3]} c="#E9E5DC" />
        <Blok p={[0, 0.5, -0.29]} s={[0.5, 0.22, 0.04]} c="#E9E5DC" />
      </>
    )}
    {hoed === 'homburg' && (
      <>
        <Blok p={[0, 0.7, 0.02]} s={[0.86, 0.05, 0.8]} c="#1B1B20" rough={0.6} />
        <Blok p={[0, 0.87, 0]} s={[0.6, 0.3, 0.58]} c="#1B1B20" rough={0.6} />
        <Blok p={[0, 0.75, 0]} s={[0.62, 0.08, 0.6]} c="#34343C" rough={0.5} />
        <Blok p={[0, 1.04, 0]} s={[0.46, 0.05, 0.44]} c="#1B1B20" rough={0.6} />
      </>
    )}
    {hoed === 'bolhoed' && (
      <>
        <Blok p={[0, 0.71, 0.02]} s={[0.78, 0.05, 0.74]} c="#141416" rough={0.5} />
        <Blok p={[0, 0.88, 0]} s={[0.58, 0.3, 0.56]} c="#141416" rough={0.5} />
        <Blok p={[0, 1.06, 0]} s={[0.46, 0.08, 0.44]} c="#141416" rough={0.5} />
        <Blok p={[0, 0.75, 0]} s={[0.6, 0.07, 0.58]} c="#2A2A30" />
      </>
    )}
    {hoed === 'cadet' && (
      <>
        <Blok p={[0, 0.78, 0]} s={[0.68, 0.22, 0.64]} c="#27345C" />
        <Blok p={[0, 0.94, 0]} s={[0.78, 0.07, 0.72]} c="#1E2A4C" />
        <Blok p={[0, 0.7, 0.36]} s={[0.6, 0.04, 0.2]} c="#101010" rough={0.3} />
        <Blok p={[0, 0.8, 0.33]} s={[0.12, 0.1, 0.03]} c="#C9A646" metal={0.7} rough={0.3} />
      </>
    )}
    {hoed === 'slouch' && (
      <>
        <Blok p={[0, 0.7, 0.02]} s={[0.9, 0.04, 0.84]} c="#7A6244" />
        <Blok p={[0, 0.82, 0]} s={[0.6, 0.2, 0.58]} c="#7A6244" />
      </>
    )}
    {sigaar && (
      <>
        <Blok p={[0.05, 0.16, 0.4]} s={[0.06, 0.06, 0.28]} c="#6A4524" rough={0.7} />
        <Blok p={[0.05, 0.16, 0.55]} s={[0.07, 0.07, 0.04]} c="#D8D4CC" />
      </>
    )}
  </>
);

/** Churchill: pak, vest met horlogeketting, blauwe strik. `jong` = cadet (slank, geen wangen). */
export const Churchill = ({ hoed = 'homburg', sigaar = true, jong = false, jas = false, pose, inHand, position, rotation, scale, o }: {
  hoed?: Hoed;
  sigaar?: boolean;
  jong?: boolean;
  jas?: boolean;
  pose?: Pose;
  inHand?: ReactNode;
  position?: V3;
  rotation?: V3;
  scale?: number;
  o?: typeof BRONS;
}) => (
  <Figuur
    kleding={jong ? CH_JONG : jas ? CH_JAS : CH}
    haar="kaal"
    pose={{ hoofd: [0, 0, 0], mond: 'dicht', ...pose }}
    position={position}
    rotation={rotation}
    scale={scale}
    o={o}
    inHand={inHand}
    levend
    hoofdExtra={<Hoofd hoed={hoed} sigaar={sigaar && !o} jong={jong} />}
    extra={
      o ? null : (
        <>
          {!jong && <Blok p={[0, 1.4, 0.215]} s={[0.22, 0.46, 0.02]} c="#F4F0E8" />}
          {!jong && <Blok p={[0, 1.07, 0.215]} s={[0.46, 0.32, 0.02]} c="#5A5750" />}
          {!jong && <Blok p={[0.1, 1.12, 0.232]} s={[0.22, 0.025, 0.012]} c="#E0B04E" metal={0.6} rough={0.3} />}
          <Blok p={[-0.075, 1.6, 0.225]} s={[0.11, 0.09, 0.03]} c="#2B4C9A" />
          <Blok p={[0.075, 1.6, 0.225]} s={[0.11, 0.09, 0.03]} c="#2B4C9A" />
          <Blok p={[0, 1.6, 0.232]} s={[0.045, 0.07, 0.03]} c="#1E3A7A" />
          <Blok p={[-0.075, 1.6, 0.242]} s={[0.025, 0.025, 0.006]} c="#FFFFFF" />
          <Blok p={[0.075, 1.6, 0.242]} s={[0.025, 0.025, 0.006]} c="#FFFFFF" />
        </>
      )
    }
  />
);

/** V-teken: twee vingers omhoog uit de gebalde hand (arm omhoog). */
export const VTeken = () => (
  <>
    <Blok p={[-0.05, -0.17, 0.02]} s={[0.06, 0.32, 0.07]} c="#EDBB9E" r={[0, 0, -0.3]} />
    <Blok p={[0.05, -0.17, 0.02]} s={[0.06, 0.32, 0.07]} c="#EDBB9E" r={[0, 0, 0.3]} />
  </>
);
/** arm schuin omhoog naar buiten, zodat het V-teken naast het hoofd vrij in beeld staat */
const VARM: Pose['armR'] = { schouder: [0, 0, 2.55], elleboog: [0, 0] };

/* ---------- set-wrapper ---------- */

const HEMEL = {
  dag: { boven: '#4F8FD8', horizon: '#EEF3F6', mist: '#E6EDF2' },
  grijs: { boven: '#7C8794', horizon: '#D5D9DC', mist: '#CDD2D6' },
  avond: { boven: '#35406E', horizon: '#F2A96A', mist: '#E3A070' },
  nacht: { boven: '#0F1530', horizon: '#3A2C3C', mist: '#1E1A2A' },
  binnen: { boven: '#2E241C', horizon: '#4A3A2C', mist: '#33281F' },
  schemer: { boven: '#4A5878', horizon: '#C8C0B0', mist: '#B8B4AC' },
} as const;
export type Hemel = keyof typeof HEMEL;

const camPad = (f: number, c: number[], duur: number): V3 => [ease(f, 0, duur, c[0], c[3] ?? c[0]), ease(f, 0, duur, c[1], c[4] ?? c[1]), ease(f, 0, duur, c[2], c[5] ?? c[2])];

export const Plek = ({ children, cam, kijk, hemel = 'dag', licht = 'dag', grond = '#8A8478', zonder = false, duur = 140, scherpte = 2.6, fov = 34, mist = [20, 110] }: {
  children?: ReactNode;
  cam: number[];
  kijk: V3;
  hemel?: Hemel;
  licht?: 'dag' | 'binnen' | 'avond' | 'nacht';
  grond?: string;
  zonder?: boolean; // geen grondvlak (binnenscènes met eigen vloer)
  duur?: number;
  scherpte?: number;
  fov?: number;
  mist?: [number, number];
}) => {
  const f = useCurrentFrame();
  const H = HEMEL[hemel];
  return (
    <Shot focus={kijk} scherpte={scherpte} mist={[H.mist, mist[0], mist[1]]}>
      <Lucht boven={H.boven} horizon={H.horizon} />
      {licht === 'dag' && <Daglicht zon={[7, 16, 10]} />}
      {licht === 'binnen' && <Binnenlicht />}
      {licht === 'avond' && <Avondlicht />}
      {licht === 'nacht' && <Nachtlicht />}
      {!zonder && <Grond kleur={grond} />}
      <Camera pos={camPad(f, cam, duur)} kijk={kijk} fov={fov} />
      {children}
    </Shot>
  );
};

export const Vloer = ({ kleur = '#5A4330', b = 40 }: { kleur?: string; b?: number }) => <Blok p={[0, -0.05, 0]} s={[b, 0.1, b]} c={kleur} rough={0.9} />;
export const Muur = ({ z = -6, kleur = '#4A3626', b = 40, h = 12 }: { z?: number; kleur?: string; b?: number; h?: number }) => <Blok p={[0, h / 2, z]} s={[b, h, 0.4]} c={kleur} rough={1} />;
export const Raam = ({ p, s = [1.2, 1.8] as [number, number], c = '#9CC2E8' }: { p: V3; s?: [number, number]; c?: string }) => (
  <>
    <Blok p={p} s={[s[0], s[1], 0.1]} c={c} emissive={c} rough={0.3} />
    <Blok p={[p[0], p[1], p[2] + 0.02]} s={[0.07, s[1], 0.1]} c="#2A1E16" />
    <Blok p={[p[0], p[1], p[2] + 0.02]} s={[s[0], 0.07, 0.1]} c="#2A1E16" />
  </>
);
const Wolkenkrabber = ({ p, b = 5, h = 22, z = 5, kleur = '#8C8A84' }: { p: V3; b?: number; h?: number; z?: number; kleur?: string }) => (
  <group position={p}>
    <Blok p={[0, h / 2, 0]} s={[b, h, z]} c={kleur} rough={1} />
    {Array.from({ length: Math.floor(h / 2.2) }, (_, r) =>
      [-1, 0, 1].map((k) => <Blok key={`${r}${k}`} p={[k * (b / 3.4), 1.6 + r * 2.2, z / 2 + 0.02]} s={[b / 6, 0.9, 0.05]} c={r % 3 === 0 ? '#F2D58A' : '#3A4452'} emissive={r % 3 === 0 ? '#F2D58A' : undefined} />),
    )}
  </group>
);
const Auto = ({ position, rotation, kleur = '#1E2A24' }: { position: V3; rotation?: V3; kleur?: string }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0.6, 0]} s={[1.7, 0.7, 3.8]} c={kleur} rough={0.35} metal={0.3} />
    <Blok p={[0, 1.2, -0.4]} s={[1.5, 0.6, 1.8]} c={kleur} rough={0.35} metal={0.3} />
    <Blok p={[0, 1.2, -0.4]} s={[1.52, 0.4, 1.5]} c="#9FB4C4" rough={0.2} />
    {[-0.9, 0.9].flatMap((x) => [-1.2, 1.2].map((z) => <Blok key={`${x}${z}`} p={[x, 0.34, z]} s={[0.2, 0.68, 0.68]} c="#111111" />))}
    {[-0.5, 0.5].map((x) => <Blok key={x} p={[x, 0.7, 1.92]} s={[0.3, 0.3, 0.06]} c="#FFF2C0" emissive="#FFF2C0" />)}
    <Blok p={[0, 0.5, 1.93]} s={[1.2, 0.3, 0.05]} c="#C8CCD0" metal={0.7} rough={0.3} />
  </group>
);
const Lantaarn = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Blok p={[0, 2, 0]} s={[0.12, 4, 0.12]} c="#222428" />
    <Blok p={[0, 4.1, 0]} s={[0.4, 0.3, 0.4]} c="#FFE8A8" emissive="#FFE8A8" />
    <pointLight position={[0, 3.9, 0]} intensity={6} distance={9} color="#FFD890" />
  </group>
);

/* ---------- vier openingen ---------- */

/** A: balkon in Whitehall, 8 mei 1945. Fel blauw, hoge stenen gevel, menigte beneden, V-teken. */
export const ChurchillOpeningA = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  const t = f / FPS;
  return (
    <Plek cam={omslag ? [0.3, 2.5, 8.8] : [0.6, 2.0, 8.6, 0.2, 2.3, 7.2]} kijk={[0, omslag ? 4.25 : 3.15, 0]} hemel="dag" grond="#9A9686" scherpte={omslag ? 3 : 2.2}>
      <Blok p={[0, 3.2, -1.6]} s={[22, 6.4, 0.8]} c="#D3CAB4" rough={1} />
      <Blok p={[0, 6.55, -1.5]} s={[22.4, 0.3, 1.2]} c="#BDB5A0" rough={1} />
      {[-7, -3.5, 3.5, 7].map((x) => <Raam key={x} p={[x, 4.3, -1.15]} s={[1.5, 2.4]} c="#7FA2C8" />)}
      {[-7, -3.5, 3.5, 7].map((x) => <Blok key={`s${x}`} p={[x, 3.0, -1.1]} s={[1.9, 0.2, 0.4]} c="#BDB5A0" />)}
      <Blok p={[0, 1.2, -0.2]} s={[5.4, 0.3, 2.6]} c="#BDB5A0" rough={0.9} />
      <Blok p={[0, 0.55, -0.3]} s={[4.8, 1.1, 2.2]} c="#C9C1AB" rough={0.9} />
      {[-2.5, -1.6, -0.8, 0.8, 1.6, 2.5].map((x) => <Blok key={x} p={[x, 1.75, 1.05]} s={[0.12, 0.8, 0.12]} c="#E9E2D0" />)}
      <Blok p={[0, 2.2, 1.05]} s={[5.4, 0.14, 0.22]} c="#E9E2D0" />
      <Blok p={[-2.9, 0.45, 1.3]} s={[0.5, 0.9, 0.5]} c="#C9C1AB" />
      <Blok p={[2.9, 0.45, 1.3]} s={[0.5, 0.9, 0.5]} c="#C9C1AB" />
      <Banier position={[-2.9, 1.3, 1.3]} kleur="#C02A2A" t={t} />
      <Banier position={[2.9, 1.3, 1.3]} kleur="#2A4A9A" t={t + 1} />
      <Blok p={[0, 4.6, 0.6]} s={[11, 0.05, 0.05]} c="#8A7A6A" />
      {Array.from({ length: 14 }, (_, i) => <Blok key={i} p={[-5.2 + i * 0.8, 4.35, 0.6]} s={[0.4, 0.5, 0.03]} c={['#C02A2A', '#F4F1EA', '#2A4A9A'][i % 3]} r={[0, 0, (i % 2 ? 1 : -1) * 0.08]} />)}
      <group position={[0, 0, 8]} rotation={[0, Math.PI, 0]}>
        <Menigte n={16} z={0} x0={-9} t={t} juich />
        <Menigte n={12} z={1.8} x0={-6.5} t={t + 0.6} juich />
      </group>
      <Churchill hoed="homburg" position={[0, 1.35, 0]} rotation={[0, 0, 0]} pose={{ hoofd: [-0.03, 0, 0], armR: VARM, armL: { schouder: [-0.35, 0, 0.35], elleboog: [0, -0.4] } }} inHand={<VTeken />} />
    </Plek>
  );
};

/** B: studeerkamer 1893, warm bruin, cadet met FAILED-stempel, twee mislukte examens op het bureau. */
export const ChurchillOpeningB = ({ omslag = false }: { omslag?: boolean }) => {
  return (
    <Plek cam={omslag ? [0, 2.3, 5.9] : [0.4, 2.8, 7.4, 0, 2.3, 5.9]} kijk={[0, omslag ? 2.35 : 1.95, 0]} hemel="binnen" licht="binnen" zonder scherpte={omslag ? 3 : 2.4} mist={[14, 60]}>
      <Vloer kleur="#6A4A30" />
      <Muur z={-3.2} kleur="#4B3424" />
      {[-4.2, 4.2].map((x) => <Blok key={x} p={[x, 2.4, -2.9]} s={[2.6, 4.8, 0.5]} c="#3A271A" />)}
      {[-4.2, 4.2].flatMap((x) => [0.9, 2.1, 3.3, 4.2].map((y, i) => <Blok key={`${x}${y}`} p={[x, y, -2.6]} s={[2.2, 0.14, 0.4]} c="#6A4A30" />))}
      {[-4.2, 4.2].flatMap((x) => [0.4, 1.6, 2.8, 3.7].map((y) => <Blok key={`b${x}${y}`} p={[x, y + 0.3, -2.62]} s={[2.0, 0.5, 0.3]} c={['#7A2A22', '#2A4A6A', '#5A6A3A', '#8A6A2A'][Math.round(y * 3) % 4]} />))}
      <Raam p={[0, 3.2, -2.95]} s={[2.2, 2.6]} c="#E8D8A8" />
      <Blok p={[0, 0.95, 0.7]} s={[4.0, 0.14, 1.6]} c="#7A4A28" rough={0.6} />
      {[-1.8, 1.8].map((x) => <Blok key={x} p={[x, 0.45, 0.7]} s={[0.2, 0.9, 1.4]} c="#5A3A22" />)}
      <Blok p={[0, 0.55, 0.35]} s={[3.2, 0.9, 0.1]} c="#5A3A22" />
      <Blok p={[-1.15, 1.04, 0.95]} s={[0.9, 0.03, 1.1]} c="#F2EAD6" r={[0, 0.08, 0]} />
      <Blok p={[0.15, 1.04, 1.0]} s={[0.9, 0.03, 1.1]} c="#F2EAD6" r={[0, -0.06, 0]} />
      <TekstVlak regels={['ATTEMPT 1', 'FAILED']} b={0.9} h={1.1} achter="#F2EAD6" voor="#B3231B" fontPx={78} position={[-1.15, 1.34, 1.3]} rotation={[-1.1, 0.08, 0]} />
      <TekstVlak regels={['ATTEMPT 2', 'FAILED']} b={0.9} h={1.1} achter="#F2EAD6" voor="#B3231B" fontPx={78} position={[0.15, 1.34, 1.32]} rotation={[-1.1, -0.06, 0]} />
      <Blok p={[1.35, 1.2, 0.8]} s={[0.4, 0.3, 0.4]} c="#C9A646" metal={0.5} />
      <Blok p={[1.35, 1.04, 0.8]} s={[0.46, 0.04, 0.46]} c="#B3231B" />
      <Churchill jong hoed="cadet" sigaar={false} position={[0, 0.0, -0.5]} pose={{ hoofd: [-0.05, 0.05, 0], mond: 'dicht', wenk: 0.45, armR: { schouder: [-1.05, 0, -0.1], elleboog: [-0.35, 0] }, armL: { schouder: [-0.5, 0, 0.3], elleboog: [-0.6, 0] } }} inHand={<Blok p={[0, -0.05, 0.05]} s={[0.12, 0.3, 0.12]} c="#3A2412" />} />
      <pointLight position={[0, 4.6, 2.5]} intensity={14} distance={12} color="#FFD9A0" />
    </Plek>
  );
};

/** C: Fifth Avenue 1931, kil staalgrijs, wolkenkrabbers, oude auto, overjas en doktersbriefje. */
export const ChurchillOpeningC = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [-0.2, 1.9, 6.4] : [1.4, 1.5, 8.6, 0.5, 1.9, 6.8]} kijk={[0, 2.45, 0]} hemel="schemer" licht="dag" grond="#46464C" scherpte={omslag ? 3 : 2.5} mist={[16, 90]}>
    <Blok p={[0, 0.06, -3]} s={[40, 0.12, 5]} c="#8A8880" />
    <Blok p={[0, 0.03, 5]} s={[40, 0.06, 0.2]} c="#E8D8A0" />
    {[-14, -8, -2, 5, 12].map((x, i) => <Wolkenkrabber key={x} p={[x, 0, -6.5]} b={5.4} h={20 + (i % 3) * 7} z={5} kleur={['#8C8A84', '#9A9488', '#7C7C80'][i % 3]} />)}
    <Auto position={[-2.3, 0, 0.2]} rotation={[0, 0.9, 0]} />
    <Auto position={[3.2, 0, -2.4]} rotation={[0, -0.5, 0]} kleur="#6A1E1E" />
    <Lantaarn p={[-5.4, 0, -0.6]} />
    <Lantaarn p={[4.2, 0, -0.9]} />
    {[-6, -4.4, 5.2, 7].map((x, i) => <Figuur key={x} kleding={HEER} hoofddeksel={null} haar="kort" position={[x, 0, -1.8 - (i % 2) * 0.6]} rotation={[0, 0.5 * (x < 0 ? 1 : -1), 0]} />)}
    <Churchill hoed="homburg" jas position={[0.2, 0.12, 0.2]} rotation={[0, -0.05, 0]} pose={{ hoofd: [0, 0.03, 0], mond: 'dicht', armR: { schouder: [-1.15, 0, -0.18], elleboog: [-0.2, 0] }, armL: { schouder: [-0.12, 0, 0.1], elleboog: [0, -0.2] } }} inHand={<group position={[0.05, -0.22, 0.08]}><TekstVlak regels={['Rx', 'ALCOHOL']} b={0.62} h={0.78} achter="#F6F2E4" voor="#2A2A30" fontPx={92} /></group>} />
  </Plek>
);

/** D: oorlogskamer, donker blauwgroen, kaartentafel met Londen links en India rechts, beide kanten neutraal in beeld. */
export const ChurchillOpeningD = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [0, 3.0, 6.4] : [0, 4.3, 8.4, 0, 3.4, 6.7]} kijk={[0, omslag ? 2.7 : 1.9, 0]} hemel="binnen" licht="nacht" zonder scherpte={omslag ? 3 : 2.6} mist={[14, 60]}>
    <Vloer kleur="#2C3A38" />
    <Muur z={-3.4} kleur="#27403F" />
    <TekstVlak regels={['WAR ROOMS']} b={3.4} h={0.7} achter="#1A2B2A" voor="#C9B27A" fontPx={86} position={[0, 4.6, -3.1]} />
    <pointLight position={[0, 4.4, 1]} intensity={18} distance={13} color="#FFE0A8" />
    <pointLight position={[0, 3.2, 5.5]} intensity={16} distance={10} color="#FFE8C8" />
    <Blok p={[0, 4.1, 0.6]} s={[0.05, 1.6, 0.05]} c="#222222" />
    <Blok p={[0, 3.3, 0.6]} s={[1.3, 0.3, 1.0]} c="#1F5A3A" emissive="#17402A" />
    <Blok p={[0, 0.95, 1.2]} s={[7.4, 0.12, 3.3]} c="#5A3A22" rough={0.5} />
    {[-3.3, 3.3].flatMap((x) => [0.2, 2.6].map((z) => <Blok key={`${x}${z}`} p={[x, 0.45, z]} s={[0.2, 0.9, 0.2]} c="#4A2E1A" />))}
    <Blok p={[0, 1.02, 1.2]} s={[7.0, 0.04, 2.9]} c="#D9CBA0" />
    <Blok p={[-2.2, 1.07, 1.3]} s={[2.0, 0.06, 1.2]} c="#6E9A5A" />
    <Blok p={[-2.2, 1.14, 1.3]} s={[0.4, 0.5, 0.4]} c="#C9B88A" />
    <Blok p={[-2.2, 1.46, 1.3]} s={[0.3, 0.18, 0.3]} c="#E0B04E" metal={0.4} />
    <Blok p={[-1.5, 1.4, 1.0]} s={[0.04, 0.7, 0.04]} c="#4A3A2A" />
    <Blok p={[-1.34, 1.66, 1.0]} s={[0.34, 0.22, 0.02]} c="#2A4A9A" />
    <Blok p={[-1.34, 1.66, 1.02]} s={[0.34, 0.05, 0.02]} c="#F4F1EA" />
    <Blok p={[-1.34, 1.66, 1.02]} s={[0.05, 0.22, 0.02]} c="#C02A2A" />
    <Blok p={[2.4, 1.07, 1.3]} s={[2.2, 0.06, 1.7]} c="#D8B878" />
    <Blok p={[2.4, 1.1, 1.0]} s={[1.5, 0.05, 1.0]} c="#C9A862" />
    {/* leeg rijstkarretje en lege kom: geen mensen, geen lijden */}
    <group position={[2.9, 1.1, 1.55]}>
      <Blok p={[0, 0.3, 0]} s={[0.9, 0.08, 0.5]} c="#7A5A38" />
      {[-0.4, 0.4].map((x) => <Blok key={x} p={[x, 0.1, 0.3]} s={[0.07, 0.34, 0.34]} c="#3A2A1A" />)}
      <Blok p={[-0.45, 0.42, 0]} s={[0.04, 0.2, 0.5]} c="#7A5A38" />
      <Blok p={[0.45, 0.42, 0]} s={[0.04, 0.2, 0.5]} c="#7A5A38" />
    </group>
    <group position={[1.7, 1.1, 1.6]}>
      <Blok p={[0, 0.07, 0]} s={[0.42, 0.14, 0.42]} c="#E8E2D2" />
      <Blok p={[0, 0.145, 0]} s={[0.34, 0.02, 0.34]} c="#B8B0A0" />
    </group>
    <Churchill hoed="homburg" jas={false} position={[0, 0, -0.8]} pose={{ hoofd: [-0.06, 0, 0], mond: 'dicht', wenk: 0.1, armR: { schouder: [-0.62, 0, -0.1], elleboog: [-0.1, 0] }, armL: { schouder: [-0.62, 0, 0.1], elleboog: [0.1, 0] } }} />
  </Plek>
);

/* ---------- body-scènes ---------- */

/** 1945: kiesbureau (stem) of de uitslag op een groot bord (uitslag). */
export const S_Stem = ({ uitslag = false }: { uitslag?: boolean }) => (
  <Plek cam={uitslag ? [0.6, 2.6, 12.8, 0, 2.5, 11.4] : [1.2, 2.2, 11.0, 0.4, 2.1, 9.6]} kijk={[0, 1.9, 0]} hemel={uitslag ? 'grijs' : 'dag'} licht={uitslag ? 'binnen' : 'dag'} grond="#8E8A7C" zonder={uitslag} mist={[18, 90]}>
    {uitslag ? (
      <>
        <Vloer kleur="#6A5A48" />
        <Muur z={-4} kleur="#5A4E40" />
        <Blok p={[0, 3.0, -2.4]} s={[7.4, 3.6, 0.3]} c="#1E2A3A" />
        <TekstVlak regels={['LABOUR', '393']} b={3.0} h={2.4} achter="#B02A22" voor="#FFF4E0" fontPx={170} position={[-1.7, 3.0, -2.2]} />
        <TekstVlak regels={['CONSERVATIVE', '197']} b={3.0} h={2.4} achter="#2A4A8A" voor="#FFF4E0" fontPx={74} position={[1.7, 3.0, -2.2]} />
        <pointLight position={[0, 5, 3]} intensity={14} distance={14} color="#FFE8C0" />
        <Menigte n={9} z={-0.4} x0={-5} t={0} />
        <Churchill hoed="geen" position={[0, 0, 2]} pose={{ hoofd: [0.08, 0, 0], wenk: -0.6, mond: 'dicht', armR: { schouder: [-0.2, 0, -0.15], elleboog: [0, -0.4] } }} />
      </>
    ) : (
      <>
        <Blok p={[0, 3, -5]} s={[16, 6, 0.6]} c="#C8B890" rough={1} />
        <Blok p={[0, 6.4, -5]} s={[16.6, 0.8, 1.4]} c="#7A3A2A" />
        {[-4, 4].map((x) => <Raam key={x} p={[x, 3.2, -4.65]} s={[1.6, 2.0]} c="#7FA2C8" />)}
        <Blok p={[-3.4, 1.0, 0.2]} s={[1.6, 2.0, 0.12]} c="#5A6A8A" />
        <Blok p={[-3.4, 2.15, 0.2]} s={[1.9, 0.3, 0.4]} c="#C02A2A" />
        <Blok p={[2.6, 0.7, 1.0]} s={[1.0, 1.4, 1.0]} c="#6A4A30" />
        <Blok p={[2.6, 1.42, 1.0]} s={[0.7, 0.04, 0.08]} c="#101010" />
        <Blok p={[2.6, 1.45, 1.0]} s={[0.04, 0.4, 0.04]} c="#E8E2D2" />
        <Blok p={[2.6, 1.3, 1.52]} s={[0.5, 0.18, 0.02]} c="#F6F2E4" />
        {[0, 1, 2, 3, 4].map((i) => <Figuur key={i} kleding={HEER} haar="kort" hoofddeksel={null} position={[-1 - i * 1.5, 0, -0.6 - (i % 2) * 0.5]} rotation={[0, 0.8, 0]} scale={0.95} />)}
        <Churchill hoed="homburg" position={[0.7, 0, 1.0]} rotation={[0, -0.35, 0]} pose={{ hoofd: [0, 0.35, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.4, 0] } }} inHand={<Blok p={[0, -0.05, 0.05]} s={[0.3, 0.02, 0.4]} c="#F6F2E4" />} />
      </>
    )}
  </Plek>
);

/** Potsdam: Attlee zit op jouw plek, Churchill loopt weg met de hoed in de hand. */
export const S_Potsdam = () => (
  <Plek cam={[0, 3.3, 12.2, 0.3, 3.1, 10.8]} kijk={[0.4, 1.7, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#7A6A52" />
    <Muur z={-4.5} kleur="#B9AC90" />
    {[-5, -1.6, 1.6, 5].map((x) => <Raam key={x} p={[x, 3.6, -4.2]} s={[1.4, 3.0]} c="#BCD2E8" />)}
    <Blok p={[0, 1.0, 0.5]} s={[6.4, 0.14, 2.4]} c="#6A4328" rough={0.5} />
    <Blok p={[0, 0.5, 0.5]} s={[5.8, 0.9, 1.9]} c="#4A2E1A" />
    <Figuur kleding={ATTLEE} haar="grijs" snor position={[-0.2, -0.3, -0.5]} pose={{ hoofd: [0.02, 0, 0], armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.9, 0, 0.1], elleboog: [0.6, 0] } }} levend />
    <TekstVlak regels={['ATTLEE']} b={0.9} h={0.3} achter="#E9E2CE" voor="#2A2A30" fontPx={100} position={[-0.2, 1.2, 1.4]} rotation={[-0.15, 0, 0]} />
    <Figuur kleding={HEER} haar="kort" position={[-2.5, -0.3, -0.4]} pose={{ hoofd: [0, 0.35, 0] }} levend />
    <Figuur kleding={{ ...HEER, tuniek: '#5A6A52', benen: '#5A6A52' }} haar="kort" position={[2.2, -0.3, -0.4]} pose={{ hoofd: [0, -0.35, 0] }} levend />
    <Churchill hoed="homburg" position={[1.15, 0, 4.2]} rotation={[0, -0.25, 0]} pose={{ hoofd: [0.05, 0.1, 0], wenk: -0.5, armR: { schouder: [-0.25, 0, -0.12], elleboog: [0, -0.4] } }} />
  </Plek>
);

/** Jaren dertig: een lege zaal, jij aan het spreekgestoelte voor rijen lege stoelen. */
export const S_Waarschuwing = () => (
  <Plek cam={[0.8, 3.2, 10.6, 0.1, 3.0, 8.8]} kijk={[0, 1.9, 0]} hemel="grijs" licht="binnen" zonder mist={[16, 70]}>
    <Vloer kleur="#6A5A48" />
    <Muur z={-4} kleur="#6A6A68" />
    <Blok p={[0, 2.5, -3.7]} s={[6, 3.4, 0.2]} c="#8A8A86" />
    <Blok p={[0, 0.5, 0.2]} s={[1.0, 1.0, 0.7]} c="#4A2E1A" />
    <Blok p={[0, 1.1, 0.1]} s={[1.2, 0.08, 0.9]} c="#5A3A22" r={[-0.2, 0, 0]} />
    {[0, 1, 2].flatMap((r) => [-4.2, -2.8, -1.4, 1.4, 2.8, 4.2].map((x) => (
      <group key={`${r}${x}`} position={[x, 0, 3.4 + r * 1.5]} rotation={[0, Math.PI, 0]}>
        <Blok p={[0, 0.42, 0]} s={[0.7, 0.08, 0.7]} c="#6A4A30" />
        <Blok p={[0, 0.8, -0.3]} s={[0.7, 0.8, 0.08]} c="#6A4A30" />
        <Blok p={[0, 0.2, 0]} s={[0.5, 0.4, 0.5]} c="#4A3220" />
      </group>
    )))}
    <Figuur kleding={HEER} haar="kort" position={[3.4, 0.2, 3.2]} rotation={[0, Math.PI + 0.3, 0]} scale={0.9} />
    <Churchill hoed="bolhoed" position={[0, 0, -0.6]} pose={{ hoofd: [-0.04, 0, 0], mond: 'open', wenk: 0.4, armR: wijs(1.3), armL: { schouder: [-0.5, 0, 0.3], elleboog: [-0.5, 0] } }} />
    <pointLight position={[0, 4.4, 2]} intensity={10} distance={12} color="#EDE6D2" />
  </Plek>
);

/** 10 Downing Street, 10 mei 1940. */
export const S_Downing = () => (
  <Plek cam={[-1.2, 1.8, 8.6, -0.3, 2.0, 7.2]} kijk={[0, 2.0, 0]} hemel="dag" grond="#7A7468" mist={[18, 90]}>
    <Blok p={[0, 4.2, -2.2]} s={[14, 8.4, 0.8]} c="#7A4A38" rough={1} />
    {[-4.6, 4.6].flatMap((x) => [2.6, 5.8].map((y) => <Raam key={`${x}${y}`} p={[x, y, -1.75]} s={[1.5, 2.0]} c="#2A3A4A" />))}
    {[-4.6, 4.6].flatMap((x) => [2.6, 5.8].map((y) => <Blok key={`l${x}${y}`} p={[x, y - 1.2, -1.7]} s={[1.9, 0.14, 0.3]} c="#E8E2D2" />))}
    <Blok p={[0, 1.55, -1.72]} s={[1.5, 3.1, 0.2]} c="#14141A" rough={0.3} />
    <Blok p={[0, 3.35, -1.7]} s={[2.1, 0.5, 0.3]} c="#E8E2D2" />
    <TekstVlak regels={['10']} b={0.7} h={0.5} achter="#14141A" voor="#F4F0E8" fontPx={300} position={[0, 2.0, -1.58]} />
    <Blok p={[0, 0.2, -1.1]} s={[2.6, 0.4, 1.4]} c="#A8A294" />
    <Blok p={[0, 0.55, -1.15]} s={[2.0, 0.3, 0.9]} c="#B8B2A4" />
    {[-5, -3.6, 3.6, 5].map((x) => <Blok key={x} p={[x, 0.6, 0.2]} s={[0.06, 1.2, 0.06]} c="#101012" />)}
    <Blok p={[0, 1.2, 0.2]} s={[10.4, 0.06, 0.06]} c="#101012" />
    <Figuur kleding={{ ...HEER, tuniek: '#1E1E24', benen: '#1E1E24' }} haar="kort" hoofddeksel={null} position={[2.6, 0, 0.6]} rotation={[0, -0.5, 0]} />
    <Churchill hoed="homburg" jas position={[0, 0.7, -0.2]} pose={{ hoofd: [-0.02, 0.04, 0], armR: { schouder: [-0.2, 0, -0.1], elleboog: [0, -0.3] } }} inHand={<Blok p={[0, -0.12, 0.05]} s={[0.04, 0.8, 0.04]} c="#4A2E1A" r={[0, 0, 0]} />} />
  </Plek>
);

/** Lagerhuis: groene banken, jij aan de tafel (despatch box), armen in beweging. */
export const S_Toespraak = () => (
  <Plek cam={[0.4, 2.2, 8.8, 0, 2.2, 7.4]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#7A6A3A" />
    <Muur z={-6.5} kleur="#5A4430" />
    {[-3, 0, 3].map((x) => <Blok key={x} p={[x, 3.6, -6.2]} s={[1.6, 3.4, 0.2]} c="#3A2A1C" />)}
    {[-1, 1].flatMap((s) => [0, 1, 2].map((r) => (
      <group key={`${s}${r}`}>
        <Blok p={[s * (2.5 + r * 1.2), 0.3 + r * 0.35, -1.2]} s={[1.2, 0.6 + r * 0.7, 6.6]} c="#3C6A3A" rough={0.9} />
        {[0, 1, 2, 3].map((i) => <Figuur key={i} kleding={{ ...HEER, tuniek: ['#2A2A32', '#3A3A44', '#4A4238', '#2E3A44'][i % 4], benen: '#2A2A32' }} haar={i % 2 ? 'grijs' : 'kort'} position={[s * (2.5 + r * 1.2), 0.6 + r * 0.7, -3.4 + i * 1.5]} rotation={[0, -s * 1.3, 0]} scale={0.9} />)}
      </group>
    )))}
    <Blok p={[0, 0.55, 0.4]} s={[1.6, 1.1, 0.9]} c="#4A2E1A" />
    <Blok p={[0, 1.15, 0.4]} s={[1.8, 0.08, 1.0]} c="#5A3A22" />
    <pointLight position={[0, 4.5, 3]} intensity={12} distance={12} color="#FFE6C0" />
    <Churchill hoed="geen" position={[0, 0, -0.5]} pose={{ hoofd: [-0.04, 0.0, 0], mond: 'open', wenk: 0.5, armR: wijs(1.45), armL: { schouder: [-0.7, 0, 0.35], elleboog: [-0.7, 0] } }} sigaar={false} />
  </Plek>
);

/** Krijtrotsen van Dover: jij alleen op de klif, zee en grijze lucht, sandzakken en een betonnen bunker. */
export const S_Kust = () => (
  <Plek cam={[-1.2, 1.9, 9.6, -0.2, 2.3, 8.0]} kijk={[0, 2.2, 0]} hemel="grijs" grond="#6E8A4E" mist={[18, 120]}>
    <Blok p={[0, -9, -2]} s={[60, 18, 24]} c="#F2F0E8" rough={1} />
    <Blok p={[0, -0.05, -2]} s={[60, 0.3, 18]} c="#6E8A4E" rough={1} />
    <group position={[0, -14, -26]}><Zee t={0} kleur="#4A6272" grootte={160} golf={0.1} /></group>
    {[-3.4, -1.7, 1.7, 3.4].map((x, i) => <Blok key={x} p={[x, 0.3, 1.3 + (i % 2) * 0.1]} s={[1.4, 0.6, 0.6]} c="#B8A47E" rough={1} />)}
    {[-3.4, -1.7, 1.7, 3.4].map((x, i) => <Blok key={`b${x}`} p={[x + 0.4, 0.8, 1.35]} s={[1.2, 0.5, 0.55]} c="#A8946E" rough={1} />)}
    <Blok p={[3.2, 0.6, -1.4]} s={[2.6, 1.2, 1.8]} c="#8E8C84" />
    <Blok p={[3.2, 0.9, -0.48]} s={[1.6, 0.3, 0.04]} c="#1A1A1A" />
    <Blok p={[-5, 1.1, -1]} s={[0.1, 2.2, 0.1]} c="#222" />
    <Blok p={[-5, 2.1, -1]} s={[1.5, 0.9, 0.04]} c="#F2F0E8" />
    <Blok p={[-5, 2.1, -0.97]} s={[1.5, 0.15, 0.03]} c="#C02A2A" />
    <Blok p={[-5, 2.1, -0.97]} s={[0.15, 0.9, 0.03]} c="#C02A2A" />
    <Churchill hoed="homburg" jas position={[0, 0, 0]} rotation={[0, 0.0, 0]} pose={{ hoofd: [-0.03, 0.05, 0], wenk: 0.35, armR: { schouder: [-0.15, 0, -0.1], elleboog: [0, -0.2] } }} />
  </Plek>
);

/** Blitz: ruïnestraat, brandende gebouwen ver weg, zoeklichten; jij op een puinhoop met het V-teken, omstanders juichen. */
export const S_Blitz = () => (
  <Plek cam={[1.0, 1.7, 9.8, 0.2, 2.0, 8.4]} kijk={[0, 2.1, 0]} hemel="avond" licht="avond" grond="#4A443E" mist={[12, 80]}>
    {[-9, -5.4].map((x, i) => <Blok key={x} p={[x, 3 + i, -4]} s={[3.4, 6 + i * 2, 2.4]} c="#6A4A3A" rough={1} />)}
    {[5.4, 9].map((x, i) => <Blok key={x} p={[x, 2.4 + i, -4]} s={[3.4, 4.8 + i * 2, 2.4]} c="#7A5A44" rough={1} />)}
    <Blok p={[-2.2, 1.6, -4.4]} s={[1.4, 3.2, 0.6]} c="#6A4A3A" r={[0, 0, 0.1]} />
    <Blok p={[2.4, 1.1, -4.4]} s={[1.0, 2.2, 0.6]} c="#7A5A44" r={[0, 0, -0.12]} />
    {[[-6, 0.4, -2], [-4.2, 0.3, -1], [4.2, 0.3, -1.6], [6.2, 0.45, -2.4], [-1.4, 0.2, -2.6], [2.2, 0.25, -2.4]].map((p, i) => <Blok key={i} p={p as V3} s={[1.6 + (i % 3) * 0.4, 0.5 + (i % 2) * 0.3, 1.2]} c={['#5A4A40', '#6A5A4E', '#4E4038'][i % 3]} r={[0.1 * i, 0.4 * i, 0.08]} rough={1} />)}
    <Vuur position={[-5.4, 0.2, -7]} grootte={1.8} t={0} />
    <Vuur position={[6.2, 0.2, -8]} grootte={1.5} t={0.5} />
    {[-7, 3].map((x, i) => <Blok key={x} p={[x, 8, -14]} s={[0.5, 22, 0.5]} c="#FFF4D0" emissive="#FFE8B0" r={[0, 0, i ? -0.5 : 0.4]} />)}
    <group position={[0, 0, 6.2]} rotation={[0, Math.PI, 0]}><Menigte n={10} z={0} x0={-5.2} juich t={0.4} /></group>
    <Blok p={[0, 0.3, 0.3]} s={[2.4, 0.6, 1.6]} c="#5A4A40" r={[0, 0.2, 0]} />
    <Churchill hoed="homburg" jas position={[0, 0.6, 0.2]} pose={{ hoofd: [-0.03, 0, 0], armR: VARM, armL: { schouder: [-0.3, 0, 0.3], elleboog: [0, -0.4] } }} inHand={<VTeken />} />
  </Plek>
);

/** Nobelprijs 1953: studeerkamer met zes dikke delen en de gouden medaille. */
export const S_Nobel = () => (
  <Plek cam={[0.8, 2.6, 7.8, 0.2, 2.4, 6.2]} kijk={[0, 1.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#6A5238" />
    <Muur z={-3.4} kleur="#3A5A6A" />
    <Blok p={[0, 2.6, -3.1]} s={[7, 3.6, 0.2]} c="#2A4A5A" />
    {[-2.4, -0.8, 0.8, 2.4].map((x) => <Blok key={x} p={[x, 4.0, -3.0]} s={[0.3, 0.8, 0.1]} c="#C9A646" metal={0.5} />)}
    <Blok p={[0, 0.95, 1.0]} s={[4.6, 0.14, 1.8]} c="#5A3A22" />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.0]} s={[0.2, 0.9, 1.6]} c="#4A2E1A" />)}
    {['#7A2A22', '#2A4A6A', '#5A6A3A', '#8A6A2A', '#5A2A5A', '#2A5A5A'].map((c, i) => <Blok key={i} p={[-1.7 + i * 0.1, 1.15 + i * 0.22, 1.2]} s={[1.0, 0.2, 0.7]} c={c} r={[0, (i - 2.5) * 0.06, 0]} />)}
    <group position={[1.2, 1.05, 1.4]}>
      <Blok p={[0, 0.06, 0]} s={[0.8, 0.12, 0.6]} c="#7A1E2A" />
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 24]} />
        <meshStandardMaterial color="#E0B04E" metalness={0.6} roughness={0.25} />
      </mesh>
    </group>
    <Churchill hoed="geen" position={[0, 0, -0.3]} pose={{ hoofd: [-0.03, 0.04, 0], mond: 'lach', armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.5, 0] }, armL: { schouder: [-0.4, 0, 0.3], elleboog: [-0.4, 0] } }} />
  </Plek>
);

/** Begrafenis 1965: dokkranen op de Theems buigen als de bark met de kist voorbijvaart. */
export const S_Kranen = () => {
  const f = useCurrentFrame();
  const buig = ease(f, 6, 70, 0, 0.75);
  /** kraan met de giek zijwaarts (richting +x), buigt voorover; dir = -1 spiegelt */
  const Kraan = ({ x, z, dir, h = 8 }: { x: number; z: number; dir: number; h?: number }) => (
    <group position={[x, 0, z]} scale={[dir, 1, 1]}>
      <Blok p={[0, h / 2, 0]} s={[0.6, h, 0.6]} c="#7A2A22" />
      <Blok p={[0, 0.3, 0]} s={[1.6, 0.6, 1.2]} c="#3A3A3E" />
      <group position={[0, h, 0]} rotation={[0, 0, -buig]}>
        <Blok p={[2.4, 0, 0]} s={[5.2, 0.35, 0.35]} c="#7A2A22" />
        <Blok p={[-0.9, 0.3, 0]} s={[1.8, 0.7, 0.5]} c="#3A3A3E" />
        <Blok p={[4.9, -1.1, 0]} s={[0.08, 2.2, 0.08]} c="#1A1A1A" />
      </group>
    </group>
  );
  return (
    <Plek cam={[0.3, 3.6, 21, 0, 3.8, 18]} kijk={[0, 3.6, 0]} hemel="schemer" grond="#3E4650" mist={[22, 120]}>
      <Blok p={[0, -0.1, 0]} s={[90, 0.2, 60]} c="#4A5A68" />
      <Blok p={[0, 0.3, -6]} s={[70, 0.8, 5]} c="#5A5E62" />
      <Kraan x={-4.2} z={-5} dir={1} />
      <Kraan x={4.2} z={-5} dir={-1} />
      <Kraan x={-8} z={-9} dir={1} h={9} />
      <Kraan x={8} z={-9} dir={-1} h={9} />
      <group position={[0, 0.1, 9]}>
        <Blok p={[0, 0.2, 0]} s={[3.2, 0.5, 8]} c="#2A2E34" />
        <Blok p={[0, 0.8, 0]} s={[1.4, 0.7, 3.2]} c="#E8E2D2" />
        <Blok p={[0, 1.18, 0]} s={[1.5, 0.08, 3.3]} c="#B02A22" />
        <Blok p={[0, 1.22, 0]} s={[0.4, 0.06, 3.3]} c="#1F3A8A" />
        <Blok p={[0, 1.24, 0]} s={[1.5, 0.05, 0.4]} c="#1F3A8A" />
      </group>
    </Plek>
  );
};

/** Sandhurst 1893: cadetten in het gelid voor de poort, jij met de pet recht in de zon. */
export const S_Sandhurst = () => (
  <Plek cam={[-1.0, 1.9, 9.6, -0.2, 2.0, 8.2]} kijk={[0, 2.0, 0]} hemel="dag" grond="#8A9A6A" mist={[18, 100]}>
    <Blok p={[0, 4.5, -5]} s={[16, 9, 1.2]} c="#D8CDB0" rough={1} />
    {[-5.5, -2.7, 2.7, 5.5].map((x) => <Blok key={x} p={[x, 3.4, -4.3]} s={[0.7, 6.8, 0.7]} c="#EAE2CC" />)}
    <Blok p={[0, 7.2, -4.3]} s={[12, 0.6, 1.2]} c="#EAE2CC" />
    <Blok p={[0, 9.6, -5]} s={[3, 3.2, 1.6]} c="#C9BEA2" />
    <Blok p={[0, 9.8, -4.15]} s={[1.5, 1.5, 0.1]} c="#F4F0E4" />
    <Blok p={[0, 2.0, -4.35]} s={[2.4, 4.0, 0.2]} c="#2A2018" />
    {[0, 1, 2, 3, 4, 5].map((i) => <Figuur key={i} kleding={CH_JONG} haar="kort" hoofddeksel={null} position={[-5.4 + (i % 3) * 1.1 - (i > 2 ? 0 : 0) + (i > 2 ? 7.4 : 0), 0, -1.8 - Math.floor(i / 3) * 0 - (i % 2) * 0.9]} scale={0.95} hoofdExtra={<Hoofd hoed="cadet" sigaar={false} jong />} />)}
    <Blok p={[0, 0.0, 0.3]} s={[14, 0.02, 0.1]} c="#B8B0A0" />
    <Churchill jong hoed="cadet" sigaar={false} position={[0, 0, 0.3]} pose={{ hoofd: [-0.04, 0.02, 0], mond: 'lach', armR: { schouder: [-0.1, 0, -0.1], elleboog: [0, -0.2] } }} />
  </Plek>
);

/** Boerenoorlog 1899: nacht, gevangenismuur met een steekbrief, jij bovenop de muur. */
export const S_Boer = () => (
  <Plek cam={[0.8, 3.3, 9.6, 0.2, 3.5, 8.2]} kijk={[0, 4.7, 0]} hemel="nacht" licht="nacht" grond="#2A2A24" mist={[14, 70]}>
    <Blok p={[0, 1.8, -0.6]} s={[16, 3.6, 0.6]} c="#6A6358" rough={1} />
    <Blok p={[0, 3.7, -0.6]} s={[16, 0.2, 0.9]} c="#7A7468" />
    <group position={[5.8, 0, 0]}>
      <Blok p={[0, 2.6, 0.7]} s={[0.2, 5.2, 0.2]} c="#2A2018" />
      <Blok p={[0, 5.3, 0.7]} s={[0.7, 0.2, 0.6]} c="#FFE8A8" emissive="#FFE8A8" />
      <pointLight position={[0, 5, 1.5]} intensity={22} distance={14} color="#FFD890" />
    </group>
    <TekstVlak regels={['WANTED', 'DEAD OR ALIVE', '£25']} b={1.5} h={1.9} achter="#E9DEBE" voor="#3A1A12" fontPx={64} position={[-1.1, 2.0, -0.26]} />
    <Blok p={[-3.0, 0.7, 2.4]} s={[0.04, 1.4, 0.04]} c="#222" />
    <mesh position={[-9, 12, -20]}><circleGeometry args={[2.2, 24]} /><meshBasicMaterial color="#EDEBDE" fog={false} /></mesh>
    <pointLight position={[0, 6, 4]} intensity={12} distance={14} color="#E8E0FF" />
    <pointLight position={[0, 2.5, 5]} intensity={22} distance={12} color="#C8D0FF" />
    <Churchill jong hoed="slouch" sigaar={false} position={[0.4, 3.8, -0.3]} pose={{ hoofd: [-0.02, -0.12, 0], wenk: 0.3, armR: { schouder: [-0.5, 0, -0.5], elleboog: [-0.4, 0] }, armL: { schouder: [-0.8, 0, 0.4], elleboog: [-0.3, 0] } }} />
  </Plek>
);

/** Doktersbriefje: whisky, karaf, jij met een glas en de briefje op tafel. */
export const S_Briefje = () => (
  <Plek cam={[0.9, 2.6, 7.6, 0.1, 2.3, 6.2]} kijk={[0, 1.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#4A3A28" />
    <Muur z={-3} kleur="#5A2A2A" />
    <Raam p={[-2.2, 3.2, -2.75]} s={[1.6, 2.4]} c="#F2D58A" />
    <Blok p={[0, 0.95, 1.0]} s={[4.6, 0.14, 1.8]} c="#6A4328" rough={0.5} />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.0]} s={[0.2, 0.9, 1.6]} c="#4A2E1A" />)}
    <TekstVlak regels={['PRESCRIPTION', 'ALCOHOL', 'AT MEALS']} b={0.8} h={1.05} achter="#F6F2E4" voor="#3A1A12" fontPx={42} position={[0.62, 1.45, 1.9]} rotation={[-0.45, -0.1, 0]} />
    <Blok p={[-1.0, 1.4, 1.2]} s={[0.4, 0.8, 0.4]} c="#8A4A1E" rough={0.2} />
    <Blok p={[-1.0, 1.95, 1.2]} s={[0.16, 0.34, 0.16]} c="#8A4A1E" rough={0.2} />
    <Blok p={[-1.0, 1.5, 1.41]} s={[0.3, 0.3, 0.02]} c="#F2EAD0" />
    <Blok p={[-0.4, 1.12, 1.5]} s={[0.24, 0.3, 0.24]} c="#E8C890" rough={0.1} />
    <Churchill hoed="geen" position={[0, 0, -0.4]} pose={{ hoofd: [-0.02, 0.05, 0], mond: 'lach', armR: { schouder: [-1.1, 0, -0.3], elleboog: [-0.9, 0] }, armL: { schouder: [-0.5, 0, 0.3], elleboog: [-0.5, 0] } }} inHand={<Blok p={[0, -0.05, 0.05]} s={[0.2, 0.3, 0.2]} c="#E8C890" rough={0.1} />} />
  </Plek>
);

/** Parliament Square: jouw standbeeld in brons voor Westminster. */
export const S_Standbeeld = () => (
  <Plek cam={[-1.2, 2.2, 11.4, -0.4, 2.8, 9.8]} kijk={[0, 3.2, 0]} hemel="dag" grond="#8A8E7A" mist={[22, 130]}>
    <Blok p={[0, 5, -9]} s={[18, 10, 3]} c="#C9B88A" rough={1} />
    {[-7, -3.5, 3.5, 7].map((x) => <Raam key={x} p={[x, 5, -7.45]} s={[1.0, 3.2]} c="#6A7A8A" />)}
    <Blok p={[11.5, 12, -9]} s={[3.4, 24, 3.4]} c="#C9B88A" rough={1} />
    <Blok p={[11.5, 25, -9]} s={[2.4, 3.2, 2.4]} c="#B8A878" />
    <Blok p={[11.5, 20, -7.28]} s={[1.9, 1.9, 0.06]} c="#F4F0E4" />
    <Sokkel position={[0, 0, 0]} h={1.8} />
    <Churchill o={BRONS} hoed="geen" jas position={[0, 1.8, 0]} pose={{ hoofd: [0, 0.05, 0], armR: { schouder: [-0.2, 0, -0.1], elleboog: [0, -0.4] } }} inHand={<Blok p={[0, -0.12, 0.05]} s={[0.05, 1.1, 0.05]} c="#6A5230" />} />
    {[-5, 5].map((x) => <Blok key={x} p={[x, 1.3, 1]} s={[1.6, 0.3, 0.7]} c="#B8B2A4" />)}
  </Plek>
);

/** Bengalen 1943: droge, lege rijstvelden. Alleen een leeg karretje en een lege kom: geen mensen en geen lijden in beeld. */
export const S_Bengalen = () => (
  <Plek cam={[0.8, 2.0, 12.6, 0.2, 2.1, 11.2]} kijk={[0, 1.3, 0]} hemel="schemer" grond="#B8A070" mist={[16, 90]}>
    <Heuvels kleur="#9A8A5E" z={-40} />
    {Array.from({ length: 9 }, (_, i) => <Blok key={i} p={[0, 0.02, 6 - i * 1.3]} s={[26, 0.04, 0.12]} c="#8E7A50" />)}
    {[-7, -4, 4, 7].map((x, i) => <Blok key={x} p={[x, 0.12, -1.4 - (i % 2)]} s={[2.2, 0.24, 1.6]} c="#A8946A" rough={1} />)}
    <Rots position={[6, 0, -6]} schaal={[1.4, 1.2, 1.2]} kleur="#9A8A6E" />
    <group position={[-0.6, 0, 0.4]} rotation={[0, 0.35, 0]}>
      <Blok p={[0, 0.85, 0]} s={[2.0, 0.1, 1.2]} c="#7A5A38" />
      {[-1, 1].map((s) => <Blok key={s} p={[s * 1.0, 1.1, 0]} s={[0.06, 0.4, 1.2]} c="#7A5A38" />)}
      {[-0.55, 0.55].map((z) => <Blok key={z} p={[0, 1.1, z]} s={[2.0, 0.4, 0.06]} c="#7A5A38" />)}
      <mesh position={[0, 0.6, 0.7]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.6, 0.6, 0.12, 14]} /><meshStandardMaterial color="#3A2A1A" roughness={0.9} /></mesh>
      <Blok p={[-1.4, 0.65, 0]} s={[1.0, 0.07, 0.07]} c="#5A4028" />
    </group>
    <group position={[1.3, 0, 2.2]}>
      <Blok p={[0, 0.1, 0]} s={[0.55, 0.2, 0.55]} c="#E8E2D2" />
      <Blok p={[0, 0.205, 0]} s={[0.44, 0.02, 0.44]} c="#B8B0A0" />
    </group>
    <Blok p={[3.6, 0.35, 0.2]} s={[0.9, 0.7, 0.6]} c="#C9B88A" />
    <Blok p={[3.6, 0.35, 0.52]} s={[0.5, 0.18, 0.02]} c="#6A5A3A" />
  </Plek>
);

/** "Historians still argue": twee stapels dossiers, links oorlog, rechts beleid, jij erachter met neutrale blik. */
export const S_Dossiers = () => (
  <Plek cam={[0.6, 2.6, 8.4, 0, 2.3, 6.8]} kijk={[0, 1.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#3A3A30" />
    <Muur z={-3} kleur="#34423A" />
    <Blok p={[0, 0.95, 1.0]} s={[6.0, 0.14, 1.8]} c="#5A3A22" />
    {[-2.8, 2.8].map((x) => <Blok key={x} p={[x, 0.45, 1.0]} s={[0.2, 0.9, 1.6]} c="#4A2E1A" />)}
    {[-1.8, 1.8].map((x, k) => (
      <group key={x}>
        {Array.from({ length: 6 }, (_, i) => <Blok key={i} p={[x + ((i * 7) % 3 - 1) * 0.05, 1.15 + i * 0.12, 1.3]} s={[1.0, 0.1, 0.74]} c={k ? '#2A4A6A' : '#6A2A22'} r={[0, ((i * 5) % 3 - 1) * 0.06, 0]} />)}
        <TekstVlak regels={[k ? 'POLICY' : 'WAR']} b={1.3} h={0.45} achter={k ? '#2A4A6A' : '#6A2A22'} voor="#F4EDD8" fontPx={110} position={[x, 2.05, 1.5]} rotation={[-0.2, 0, 0]} />
      </group>
    ))}
    <Churchill hoed="homburg" position={[0, 0, -0.5]} pose={{ hoofd: [-0.02, 0, 0], mond: 'dicht', armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.9, 0, 0.1], elleboog: [0.6, 0] } }} />
  </Plek>
);

/** Twee vlaggen: Union Jack links, tricolor rechts, jij in het midden. */
export const S_Vlaggen = () => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 14) * 0.06;
  return (
    <Plek cam={[0, 2.8, 13.8, 0, 2.8, 12.6]} kijk={[0, 2.5, 0]} hemel="dag" grond="#8A9070" mist={[22, 110]}>
      <group position={[-2.3, 0, -1.2]} rotation={[0, w, 0]}>
        <Blok p={[-1.4, 2.6, 0]} s={[0.1, 5.2, 0.1]} c="#B8B2A4" />
        <Blok p={[0, 4.4, 0]} s={[2.8, 1.6, 0.05]} c="#1F3A8A" />
        <Blok p={[0, 4.4, 0.03]} s={[3.2, 0.34, 0.03]} c="#F4F1EA" r={[0, 0, 0.5]} />
        <Blok p={[0, 4.4, 0.03]} s={[3.2, 0.34, 0.03]} c="#F4F1EA" r={[0, 0, -0.5]} />
        <Blok p={[0, 4.4, 0.06]} s={[2.8, 0.38, 0.03]} c="#F4F1EA" />
        <Blok p={[0, 4.4, 0.06]} s={[0.38, 1.6, 0.03]} c="#F4F1EA" />
        <Blok p={[0, 4.4, 0.09]} s={[2.8, 0.2, 0.03]} c="#C02A2A" />
        <Blok p={[0, 4.4, 0.09]} s={[0.2, 1.6, 0.03]} c="#C02A2A" />
      </group>
      <group position={[2.3, 0, -1.2]} rotation={[0, -w, 0]}>
        <Blok p={[1.4, 2.6, 0]} s={[0.1, 5.2, 0.1]} c="#B8B2A4" />
        <Blok p={[0, 4.8, 0]} s={[2.8, 0.55, 0.05]} c="#E8812A" />
        <Blok p={[0, 4.25, 0]} s={[2.8, 0.55, 0.05]} c="#F4F1EA" />
        <Blok p={[0, 3.7, 0]} s={[2.8, 0.55, 0.05]} c="#2E8A3E" />
        <Blok p={[0, 4.25, 0.04]} s={[0.4, 0.4, 0.03]} c="#1F3A8A" />
      </group>
      <Churchill hoed="homburg" jas position={[0, 0, 0]} pose={{ hoofd: [-0.02, 0, 0], mond: 'dicht', armR: { schouder: [-0.15, 0, -0.1], elleboog: [0, -0.3] } }} />
    </Plek>
  );
};

/** Weegschaal: HERO en VILLAIN in balans, jij erachter. */
export const S_Weegschaal = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 18) * 0.07;
  return (
    <Plek cam={[0, 3.3, 12.4, 0, 3.1, 11.0]} kijk={[0, 3.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
      <Vloer kleur="#2E2A26" />
      <Muur z={-4} kleur="#2A3438" />
      <Blok p={[0, 2.3, -2.6]} s={[0.2, 4.6, 0.2]} c="#5A4A38" />
      <Blok p={[0, 0.1, -2.6]} s={[1.6, 0.2, 0.9]} c="#4A3A28" />
      <group position={[0, 4.4, -2.6]} rotation={[0, 0, tilt]}>
        <Blok p={[0, 0, 0]} s={[3.0, 0.12, 0.12]} c="#C9A646" metal={0.6} rough={0.3} />
        {[-1.4, 1.4].map((x, i) => (
          <group key={x} position={[x, 0, 0]} rotation={[0, 0, -tilt]}>
            <Blok p={[0, -0.6, 0]} s={[0.03, 1.2, 0.03]} c="#C9A646" />
            <Blok p={[0, -1.25, 0]} s={[1.2, 0.08, 0.7]} c="#C9A646" metal={0.6} rough={0.3} />
            <TekstVlak regels={[i ? 'VILLAIN?' : 'HERO?']} b={1.1} h={0.42} achter={i ? '#6A1E22' : '#1F3A6A'} voor="#F4EDD8" fontPx={96} position={[0, -0.95, 0.1]} />
          </group>
        ))}
      </group>
      <Churchill hoed="homburg" position={[0, 0, -1.4]} pose={{ hoofd: [-0.02, 0, 0], mond: 'dicht', armR: { schouder: [-0.2, 0, -0.1], elleboog: [0, -0.3] } }} />
      <pointLight position={[0, 4.6, 3]} intensity={14} distance={12} color="#FFE8C0" />
    </Plek>
  );
};
