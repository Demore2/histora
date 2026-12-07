import type { ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Avondlicht, Banier, Bed, Binnenlicht, Boom, Camera, Daglicht, Fakkel, Galei, Grond, Heuvels, Leger, Lucht, Menigte, Nachtlicht, Paard, Piramide, Rivier, Strijdwagen, TekstVlak, Vuur, Zee, Zon, Zuil } from './Decor';
import { Blok, BRONS, Figuur, GOUD, omhoog, wijs, type Kleding, type Pose, type V3 } from './Figuur';
import { Vloer } from './ChurchillKit';
import { ease, Shot } from '../lang/basis';

/**
 * Alexander-kit voor de zes versies van 8 dec 2026 (hoofdreel A + IG-trials B-F). Eén gedeelde scènebibliotheek (S_*) en zes eigen
 * openingsscènes (Open*) met elk eigen lucht, kleur, camerahoek, houding en rekwisiet. Geen geweld in beeld: alleen voor en na.
 * Alexander = gouden krullen tot de schouders, dun gouden diadeem, gouden borstpantser met leren stroken, kobaltblauwe mantel,
 * geen baard (zo beschrijven de bronnen hem).
 */

export const AL: Kleding = { huid: '#E6B98E', haar: '#D2A648', tuniek: '#EFE5CE', rok: '#EFE5CE', schoenen: '#6B4A2E', cape: '#2A4C9E', borst: '#F2D783', riem: '#6B4A2E' };
export const AL_JONG: Kleding = { ...AL, borst: undefined, cape: undefined, tuniek: '#F0E7D2', rok: '#F0E7D2', riem: undefined };
const FILIP: Kleding = { huid: '#D9AA82', haar: '#2E2018', tuniek: '#6E2A3E', rok: '#6E2A3E', schoenen: '#4A3424', cape: '#6E2A3E', riem: '#C9A646' };
const ARISTO: Kleding = { huid: '#DDB08A', haar: '#B9B4AA', tuniek: '#E8E2D2', rok: '#E8E2D2', schoenen: '#5A4030' };
const HEFAI: Kleding = { huid: '#DDAA82', haar: '#2A1E16', tuniek: '#8A2A2A', rok: '#8A2A2A', borst: '#8D8A84', cape: '#EDE4D3', schoenen: '#4A3424', riem: '#4A3424' };
const KLEITOS: Kleding = { huid: '#C98F62', haar: '#2A1E16', tuniek: '#7A5A3A', rok: '#7A5A3A', borst: '#8D8A84', cape: '#7A2A22', schoenen: '#3A2A1C', riem: '#3A2A1C' };
const SISY: Kleding = { huid: '#C9925F', haar: '#B9B4AA', tuniek: '#5A2E8A', rok: '#5A2E8A', schoenen: '#2A1E16', cape: '#D8A945' };
const THAIS: Kleding = { huid: '#E6B98E', haar: '#2A1810', tuniek: '#C9443A', rok: '#C9443A', schoenen: '#3A2A1C', riem: '#C9A646' };
const MAK: Kleding = { huid: '#D2A075', haar: '#2E2018', tuniek: '#A8322B', rok: '#A8322B', borst: '#B8863A', schoenen: '#4A3424', riem: '#4A3424' };
const GENERAAL: Kleding[] = [
  { huid: '#D2A075', haar: '#2E2018', tuniek: '#3E6B8A', rok: '#3E6B8A', borst: '#8D8A84', cape: '#3E6B8A', schoenen: '#4A3424' },
  { huid: '#DDB08A', haar: '#6A4A30', tuniek: '#7B5BA0', rok: '#7B5BA0', borst: '#8D8A84', cape: '#7B5BA0', schoenen: '#4A3424' },
  { huid: '#C98F62', haar: '#1A1210', tuniek: '#5D8A40', rok: '#5D8A40', borst: '#B8863A', cape: '#5D8A40', schoenen: '#4A3424' },
  { huid: '#E2B48E', haar: '#8A6A3A', tuniek: '#B5543A', rok: '#B5543A', borst: '#B8863A', cape: '#B5543A', schoenen: '#4A3424' },
];
const PERS: Kleding = { huid: '#C9925F', haar: '#1A1210', tuniek: '#4E3A7A', rok: '#4E3A7A', borst: '#B8912F', benen: '#3A2A5A', schoenen: '#2A1E16' };
const ZIENER: Kleding = { huid: '#C9A07A', haar: '#B9B4AA', tuniek: '#2A2A3A', rok: '#2A2A3A', schoenen: '#2A1E16', cape: '#3F362E' };
const WERKER: Kleding = { huid: '#C98F62', haar: '#2A1E16', tuniek: '#B8A27A', rok: '#B8A27A', schoenen: '#4A3424' };
const DOKTER: Kleding = { huid: '#D9AA82', haar: '#4A3A2C', tuniek: '#E8E2D2', rok: '#E8E2D2', schoenen: '#5A4030' };

/* ---------- Alexander ---------- */

export const Alexander = ({ pose, inHand, position, rotation, scale = 1.08, o, band = true, jong = false }: {
  pose?: Pose;
  inHand?: ReactNode;
  position?: V3;
  rotation?: V3;
  scale?: number;
  o?: typeof BRONS;
  band?: boolean;
  jong?: boolean;
}) => (
  <Figuur
    kleding={jong ? AL_JONG : AL}
    haar="bob"
    hoofddeksel={band && !jong ? 'hoofdband' : null}
    pose={{ hoofd: [0, 0, 0], mond: 'dicht', ...pose }}
    position={position}
    rotation={rotation}
    scale={scale}
    o={o}
    inHand={inHand}
    levend
    extra={
      o || jong ? null : (
        <>
          {[-0.24, -0.08, 0.08, 0.24].map((x) => <Blok key={x} p={[x, 0.66, 0.235]} s={[0.1, 0.3, 0.04]} c="#F2EAD8" rough={0.8} />)}
          <Blok p={[0, 1.28, 0.265]} s={[0.1, 0.1, 0.03]} c="#E8D8A0" metal={0.8} rough={0.3} />
        </>
      )
    }
  />
);

const Man = ({ k, position, rotation, scale = 1, pose, haar = 'kort', hoofddeksel = null, baard = false, snor = false, inHand, hoofdExtra, extra, o }: {
  k: Kleding;
  position?: V3;
  rotation?: V3;
  scale?: number;
  pose?: Pose;
  haar?: 'kort' | 'bob' | 'lang' | 'kaal' | 'grijs';
  hoofddeksel?: 'helm' | 'korinth' | 'kidaris' | 'tulband' | 'krans' | 'hoofdband' | 'kap' | null;
  baard?: boolean;
  snor?: boolean;
  inHand?: ReactNode;
  hoofdExtra?: ReactNode;
  extra?: ReactNode;
  o?: typeof BRONS;
}) => <Figuur kleding={k} haar={haar} hoofddeksel={hoofddeksel} baard={baard} snor={snor} position={position} rotation={rotation} scale={scale} pose={pose} inHand={inHand} hoofdExtra={hoofdExtra} extra={extra} o={o} levend />;

/* ---------- set-wrapper met eigen lucht ---------- */

type Licht = 'dag' | 'binnen' | 'avond' | 'nacht';
export const Set = ({ children, cam, kijk, lucht, licht = 'dag', grond = '#8A8478', scherpte = 2.5, fov = 34, mist = [18, 100], duur = 105 }: {
  children?: ReactNode;
  cam: number[];
  kijk: V3;
  lucht: [string, string];
  licht?: Licht;
  grond?: string | null;
  scherpte?: number;
  fov?: number;
  mist?: [number, number];
  duur?: number;
}) => {
  const f = useCurrentFrame();
  const pad: V3 = [ease(f, 0, duur, cam[0], cam[3] ?? cam[0]), ease(f, 0, duur, cam[1], cam[4] ?? cam[1]), ease(f, 0, duur, cam[2], cam[5] ?? cam[2])];
  return (
    <Shot focus={kijk} scherpte={scherpte} mist={[lucht[1], mist[0], mist[1]]}>
      <Lucht boven={lucht[0]} horizon={lucht[1]} />
      {licht === 'dag' && <Daglicht zon={[7, 16, 10]} />}
      {licht === 'binnen' && <Binnenlicht />}
      {licht === 'avond' && <Avondlicht />}
      {licht === 'nacht' && <Nachtlicht />}
      {grond && <Grond kleur={grond} />}
      <Camera pos={pad} kijk={kijk} fov={fov} />
      {children}
    </Shot>
  );
};

const useT = () => useCurrentFrame() / 30;

/* ---------- gedeelde rekwisieten ---------- */

const Poort = ({ z = -9 }: { z?: number }) => (
  <group position={[0, 0, z]}>
    {[-1, 1].map((k) => (
      <group key={k}>
        <Blok p={[k * 7, 6.5, 0]} s={[7, 13, 3]} c="#1F4F9A" rough={0.5} />
        {[1.6, 3.6, 5.6, 7.6, 9.6].map((y, i) =>
          [-2, 0, 2].map((x) => <Blok key={`${y}${x}`} p={[k * 7 + x, y, 1.55]} s={[1.0, 0.7, 0.1]} c={(i + x) % 2 ? '#E0B04E' : '#F2EAD6'} metal={0.3} rough={0.5} />),
        )}
        {[-2.6, -0.9, 0.9, 2.6].map((x) => <Blok key={x} p={[k * 7 + x, 13.4, 0]} s={[1.0, 0.9, 3]} c="#1A4488" />)}
      </group>
    ))}
    <Blok p={[0, 9.8, 0]} s={[7.2, 6.4, 3]} c="#1F4F9A" rough={0.5} />
    <Blok p={[0, 3.3, -0.2]} s={[7.2, 6.6, 2.4]} c="#0E1E3E" />
    {[-2.4, 0, 2.4].map((x) => <Blok key={x} p={[x, 9.0, 1.55]} s={[1.2, 0.8, 0.1]} c="#E0B04E" metal={0.3} rough={0.5} />)}
    {[-2.8, -0.9, 0.9, 2.8].map((x) => <Blok key={`t${x}`} p={[x, 13.4, 0]} s={[1.0, 0.9, 3]} c="#1A4488" />)}
  </group>
);

const Sarissas = ({ x0, z, n, afstand = 1.1, hoog = 4.4, t = 0 }: { x0: number; z: number; n: number; afstand?: number; hoog?: number; t?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <Blok key={i} p={[x0 + i * afstand, hoog, z - 2.6]} s={[0.06, 0.06, 7.4]} c="#6A4A2E" r={[0.32 + Math.sin(t * 1.4 + i) * 0.02, 0, 0]} />
    ))}
  </>
);

const Fakkels = ({ pos, t }: { pos: V3[]; t: number }) => (
  <>
    {pos.map((p, i) => (
      <group key={i} position={p}>
        <Blok p={[0, 1.4, 0]} s={[0.12, 2.8, 0.12]} c="#3A2A1C" />
        <Fakkel position={[0, 2.9, 0]} t={t + i} />
      </group>
    ))}
  </>
);

const Beker = () => (
  <group position={[0, -0.02, 0.1]}>
    <Blok p={[0, 0.06, 0]} s={[0.16, 0.14, 0.16]} c="#E0B04E" metal={0.7} rough={0.3} />
    <Blok p={[0, -0.04, 0]} s={[0.06, 0.1, 0.06]} c="#E0B04E" metal={0.7} rough={0.3} />
    <Blok p={[0, 0.14, 0]} s={[0.14, 0.02, 0.14]} c="#7A1A2A" rough={0.3} />
  </group>
);

const Fakkelhand = ({ licht = true }: { licht?: boolean }) => (
  <group rotation={[-0.2, 0, 0]}>
    <Blok p={[0, 0.2, 0.0]} s={[0.07, 0.8, 0.07]} c="#3A2A1C" />
    <Blok p={[0, 0.72, 0]} s={[0.2, 0.28, 0.2]} c="#FF9A2A" emissive="#FF7A1A" />
    <Blok p={[0, 0.92, 0]} s={[0.12, 0.2, 0.12]} c="#FFD36A" emissive="#FFC040" />
    {licht && <pointLight position={[0, 1.1, 0.3]} intensity={14} distance={12} color="#FFA050" />}
  </group>
);

const Tafel = ({ x = 0, z = -2.6, b = 9, h = 0.95, dek = '#7A3B26' }: { x?: number; z?: number; b?: number; h?: number; dek?: string }) => (
  <group position={[x, 0, z]}>
    <Blok p={[0, h / 2, 0]} s={[b, h, 1.5]} c="#5A3A22" />
    <Blok p={[0, h + 0.03, 0]} s={[b + 0.2, 0.08, 1.7]} c={dek} />
    {Array.from({ length: Math.floor(b / 1.3) }, (_, i) => (
      <group key={i} position={[-b / 2 + 0.8 + i * 1.3, h + 0.07, 0.2]}>
        <Blok p={[0, 0.07, 0]} s={[0.22, 0.14, 0.22]} c="#E0B04E" metal={0.7} rough={0.3} />
        <Blok p={[0.35, 0.03, -0.1]} s={[0.4, 0.05, 0.4]} c="#D8D0C0" />
      </group>
    ))}
    <Blok p={[-b / 4, h + 0.3, -0.3]} s={[0.3, 0.5, 0.3]} c="#8A4A2A" />
    <Blok p={[b / 5, h + 0.3, -0.3]} s={[0.3, 0.5, 0.3]} c="#8A4A2A" />
  </group>
);

const Stoel = ({ position, rotation, mantel }: { position: V3; rotation?: V3; mantel?: string }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0.5, 0]} s={[0.8, 0.12, 0.8]} c="#7A5232" />
    {[-0.34, 0.34].map((x) => [-0.34, 0.34].map((z) => <Blok key={`${x}${z}`} p={[x, 0.22, z]} s={[0.08, 0.44, 0.08]} c="#5A3A22" />))}
    <Blok p={[0, 1.0, -0.38]} s={[0.8, 0.9, 0.08]} c="#7A5232" />
    {mantel && <Blok p={[0, 0.8, -0.3]} s={[0.7, 0.9, 0.1]} c={mantel} />}
  </group>
);

const Kamer = ({ muur = '#1F4F9A', vloer = '#8A7A5A', z = -4.2 }: { muur?: string; vloer?: string; z?: number }) => (
  <>
    <Vloer kleur={vloer} />
    <Blok p={[0, 5, z]} s={[40, 10, 0.4]} c={muur} rough={0.8} />
    {[-6, -3, 0, 3, 6].map((x) => <Blok key={x} p={[x, 3.6, z + 0.25]} s={[1.2, 0.5, 0.1]} c="#E0B04E" rough={0.5} />)}
    {[-6, -3, 0, 3, 6].map((x) => <Blok key={`b${x}`} p={[x, 1.1, z + 0.25]} s={[1.0, 0.4, 0.1]} c="#F2EAD6" rough={0.5} />)}
  </>
);

/** Deken die over het lichaam ligt (heupen en benen), met zijkanten die langs het bed omlaag hangen. z = midden van de deken. */
const Deken = ({ z, c, len = 1.15 }: { z: number; c: string; len?: number }) => (
  <group position={[0, 0, z]}>
    <Blok p={[0, 1.2, 0]} s={[0.9, 0.2, len]} c={c} rough={0.95} />
    {[-1, 1].map((k) => <Blok key={k} p={[k * 0.47, 0.98, 0]} s={[0.07, 0.5, len + 0.12]} c={c} rough={0.95} r={[0, 0, k * 0.1]} />)}
    <Blok p={[0, 0.98, len / 2 + 0.03]} s={[0.94, 0.5, 0.07]} c={c} rough={0.95} />
  </group>
);

const TopScrim = ({ sterkte = 0.72, onder = 0 }: { sterkte?: number; onder?: number }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(14,10,8,${sterkte}) 0%, rgba(14,10,8,${sterkte * 0.85}) 24%, rgba(14,10,8,0) 44%, rgba(14,10,8,0) 62%, rgba(14,10,8,${onder}) 80%)` }} />
);

/** Slaapkamer in Babylon met bed, zieke Alexander (ligt, hoofd op het kussen) en toortsen. */
const Ziekbed = ({ t, extra }: { t: number; extra?: ReactNode }) => (
  <>
    <Kamer />
    <Fakkels pos={[[-3.6, 0, -3.5], [3.6, 0, -3.5]]} t={t} />
    <pointLight position={[0, 4, 2]} intensity={14} distance={12} color="#FFC890" />
    <Bed position={[0, 0, 0]} />
    <Alexander position={[0, 1.0, 0.9]} rotation={[-Math.PI / 2, 0, 0]} pose={{ mond: 'dicht', wenk: -0.5, hoofd: [0, 0, 0] }} />
    <Deken z={0.45} c="#C9C2B0" />
    {extra}
  </>
);

/* =====================================================================
   ZES OPENINGEN (frame 0: Alexander groot, alleen, gezicht naar de camera)
   ===================================================================== */

/** A: Babylon, voor zonsopgang, koud blauwgrijs; Ishtar-poort achter je, lage camera. Hier begint het einde. */
export const OpenA = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  return (
    <Set cam={omslag ? [0.5, 1.2, 6.4] : [0.8, 0.9, 7.9, 0.3, 1.3, 7.0]} kijk={[0, omslag ? 2.9 : 2.7, 0]} lucht={['#6F8FB4', '#EAE2D6']} grond="#CDB68C" scherpte={omslag ? 3 : 2.3} mist={[15, 62]}>
      <Poort z={-9} />
      <Boom position={[-5.6, 0, -5]} schaal={1.6} kleur="#6A8A4A" />
      <Boom position={[5.8, 0, -5.4]} schaal={1.7} kleur="#6A8A4A" />
      <Leger rijen={2} kolommen={4} afstand={1.3} position={[-8.6, 0, -4.4]} kleur="#3E6B8A" schild="#B8863A" t={t} />
      <Leger rijen={2} kolommen={4} afstand={1.3} position={[4.2, 0, -4.4]} kleur="#3E6B8A" schild="#B8863A" t={t} />
      <Menigte n={5} z={-3.2} x0={-2.6} t={t} />
      <Man k={DOKTER} position={[-2.1, 0, -1.2]} rotation={[0, 0.5, 0]} pose={{ hoofd: [0.15, 0.2, 0], armR: { schouder: [-0.9, 0, -0.2], elleboog: [-1.1, 0] } }} />
      <Alexander position={[0.1, 0, 0]} pose={{ hoofd: [0.02, 0, 0.05], wenk: -0.3 }} />
    </Set>
  );
};

/** B: feestzaal bij toortslicht, amber en bordeaux; Alexander met gouden beker, naast hem een lege stoel. */
export const OpenB = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  const gasten: Kleding[] = [GENERAAL[0], GENERAAL[1], GENERAAL[2], GENERAAL[3], { ...GENERAAL[0], tuniek: '#C9A646' }];
  return (
    <Set cam={omslag ? [-1.4, 2.0, 6.0] : [-1.9, 1.7, 7.6, -0.9, 1.9, 6.6]} kijk={[-0.1, omslag ? 2.9 : 2.7, 0]} lucht={['#2A1812', '#5A2E1C']} licht="binnen" grond={null} scherpte={omslag ? 3 : 2.4} mist={[12, 48]}>
      <Vloer kleur="#6A4A30" />
      <Blok p={[0, 5, -6]} s={[40, 10, 0.4]} c="#5A2A22" rough={1} />
      {[-7, -3.5, 0, 3.5, 7].map((x) => <Zuil key={x} position={[x, 0, -5.2]} h={7} kleur="#A8322B" />)}
      <Tafel x={0} z={-3.0} b={10} />
      {gasten.map((k, i) => <Man key={i} k={k} position={[-3.6 + i * 1.8, -0.18, -3.9]} pose={{ armR: { schouder: [-0.8, 0, -0.1], elleboog: [-1.0, 0] }, hoofd: [0, i % 2 ? 0.3 : -0.3, 0] }} />)}
      <Fakkels pos={[[-5.2, 0, -4.6], [5.4, 0, -4.6]]} t={t} />
      <Stoel position={[2.3, 0, -0.6]} rotation={[0, -0.35, 0]} mantel="#7A2A22" />
      <Blok p={[3.3, 0.06, 0.3]} s={[0.2, 0.12, 0.2]} c="#E0B04E" r={[0, 0, 1.4]} metal={0.7} rough={0.3} />
      <pointLight position={[-1, 4, 5]} intensity={14} distance={12} color="#FFD0A0" />
      <Alexander position={[-0.2, 0, 0.3]} rotation={[0, 0.08, 0]} pose={{ hoofd: [0, 0, 0], wenk: 0.2, armR: { schouder: [-0.95, 0, -0.1], elleboog: [-0.8, 0] } }} inHand={<Beker />} />
    </Set>
  );
};

/** C: weide in Pella, felblauwe lucht en groen gras; jonge Alexander naast het paard dat niemand kan berijden. */
export const OpenC = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  return (
    <Set cam={omslag ? [0.1, 1.4, 6.4] : [-0.2, 0.9, 8.0, 0.1, 1.3, 7.1]} kijk={[0.1, omslag ? 2.4 : 2.2, 0]} lucht={['#2E86E0', '#D6ECFF']} grond="#6FA042" scherpte={omslag ? 3 : 2.3} mist={[20, 90]}>
      <Heuvels kleur="#7FA05A" z={-40} />
      <Zon position={[-18, 22, -70]} kleur="#FFF6D0" grootte={9} />
      {[-7, 6.5, 9].map((x, i) => <Boom key={x} position={[x, 0, -7 - i * 2]} schaal={1.7} kleur="#4E8A3A" />)}
      <Blok p={[0, 0.6, -5.4]} s={[18, 1.2, 0.2]} c="#8A6A44" />
      <Menigte n={7} z={-5.0} x0={-4.4} t={t} juich />
      <Paard position={[-1.5, 0, -1.4]} rotation={[0, Math.PI + 0.4, 0]} kleur="#14100D" manen="#0A0806" dek="#14100D" t={t} />
      <Alexander jong scale={0.92} position={[0.45, 0, 0.7]} rotation={[0, -0.05, 0]} pose={{ hoofd: [0, 0, 0], armL: { schouder: [-0.5, 0, 0.5], elleboog: [-0.5, 0] } }} />
    </Set>
  );
};

/** D: kust bij Tyrus, vioolpaars-oranje avondhemel; Alexander op het eind van de dam, de eilandstad achter hem. */
const Tyrus = ({ z = -34 }: { z?: number }) => (
  <group position={[0, 0, z]}>
    <Blok p={[0, 2.5, 0]} s={[22, 5, 5]} c="#E3D3B0" />
    {Array.from({ length: 11 }, (_, i) => <Blok key={i} p={[-10 + i * 2, 5.4, 2.2]} s={[1.0, 0.8, 0.6]} c="#E3D3B0" />)}
    {[-9, -3, 4, 10].map((x, i) => (
      <group key={x}>
        <Blok p={[x, 6.4, 0]} s={[3, 8, 3]} c="#D9C7A0" />
        <Blok p={[x, 10.8, 0]} s={[3.6, 0.6, 3.6]} c="#B5543A" />
      </group>
    ))}
    <Blok p={[0, 8, -2]} s={[6, 6, 4]} c="#CFBE98" />
    <Blok p={[0, 11.4, -2]} s={[6.6, 0.6, 4.6]} c="#9A4A30" />
  </group>
);

export const OpenD = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  return (
    <Set cam={omslag ? [-0.9, 1.9, 6.0] : [-1.4, 1.5, 7.5, -0.6, 1.8, 6.5]} kijk={[0, omslag ? 2.8 : 2.6, 0]} lucht={['#5A2E6E', '#FFA25A']} licht="dag" grond={null} scherpte={omslag ? 3 : 2.4} mist={[20, 75]}>
      <Zee t={t} kleur="#2E5A86" grootte={160} golf={0.2} />
      <Blok p={[0, 0.2, -12]} s={[6, 0.7, 40]} c="#CDA46E" rough={1} />
      <Blok p={[0, 0.2, 6]} s={[8, 0.7, 6]} c="#CDA46E" rough={1} />
      {[-2.4, 2.4].map((x) => [-4, -9, -14, -19].map((z) => <Blok key={`${x}${z}`} p={[x * 1.3, 0.65, z]} s={[1.2, 0.5, 1.4]} c="#8A7A66" r={[0, x + z, 0]} />))}
      <Blok p={[0, 3.2, -21.5]} s={[3.6, 6.4, 3.6]} c="#6A4A2E" />
      <Blok p={[0, 6.6, -21.5]} s={[4.0, 0.4, 4.0]} c="#4A3220" />
      <Tyrus z={-38} />
      <Galei position={[8, 0, -8]} rotation={[0, 0.2, 0]} deining={t * 1.3} schilden="#2A4C9E" />
      <Galei position={[-9, 0, -14]} rotation={[0, -0.25, 0]} deining={t * 1.3 + 2} schilden="#2A4C9E" />
      {[0, 1, 2, 3].map((i) => <Man key={i} k={WERKER} scale={0.9} position={[(i % 2 ? 1.5 : -1.7), 0.5, -3.5 - i * 2.2]} rotation={[0, i % 2 ? 0.5 : -0.5, 0]} pose={{ armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.9, 0] }, armL: { schouder: [-0.9, 0, 0.1], elleboog: [0.9, 0] } }} inHand={<Blok p={[0, 0.1, 0.2]} s={[0.5, 0.4, 0.5]} c="#8A7A66" />} />)}
      <Alexander position={[0, 0.55, 0.3]} pose={{ hoofd: [0, 0, 0], armR: { schouder: [-0.05, 0, -0.5], elleboog: [0, 0] } }} />
    </Set>
  );
};

/** E: Gordium, bleek zandgeel licht; de ossenkar met de knoop, Alexander met het zwaard omlaag. */
const Knoop = ({ s = 1 }: { s?: number }) => (
  <group scale={s}>
    {[
      [0, 0, 0, 0, 0, 0.5], [0.05, 0.06, 0.02, 0.4, 1.0, -0.4], [-0.05, -0.05, 0.05, 1.2, 0.3, 0.9], [0.08, 0.02, -0.06, 0.2, 2.0, 1.4],
      [-0.1, 0.09, 0.0, 0.9, 0.6, 0.1], [0.0, -0.1, 0.08, 1.5, 1.4, 0.7], [0.1, 0.0, 0.1, 0.3, 0.2, 2.0], [-0.08, 0.0, -0.1, 1.0, 1.9, 0.3],
    ].map((q, i) => <Blok key={i} p={[q[0], q[1], q[2]]} s={[0.55, 0.14, 0.14]} c={i % 2 ? '#8A6A44' : '#6A4A2E'} r={[q[3], q[4], q[5]]} rough={1} />)}
  </group>
);

export const OpenE = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  return (
    <><Set cam={omslag ? [1.3, 1.5, 5.6] : [2.0, 1.1, 7.2, 1.2, 1.5, 6.4]} kijk={[-0.2, omslag ? 2.6 : 2.4, 0]} lucht={['#E6C26A', '#FFF3CC']} grond="#E2C98A" scherpte={omslag ? 3 : 2.3} mist={[18, 80]}>
      {[-7, -3.5, 0, 3.5, 7].map((x) => <Zuil key={x} position={[x, 0, -7]} h={6} kleur="#EADCB8" />)}
      <Blok p={[0, 6.4, -7]} s={[17, 0.8, 1.6]} c="#E2D2A8" />
      <Blok p={[0, 7.2, -7]} s={[14, 0.8, 1.2]} c="#D6C49A" />
      <Menigte n={9} z={-4.2} x0={-6} t={t} />
      <group position={[-2.1, 0, -0.6]} rotation={[0, 0.5, 0]}>
        <Blok p={[0, 1.1, 0]} s={[1.5, 0.2, 3.2]} c="#6A4A2E" />
        {[-0.8, 0.8].map((x) => (
          <mesh key={x} position={[x, 0.7, 0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.7, 0.7, 0.14, 10]} />
            <meshStandardMaterial color="#5A3B24" roughness={0.9} />
          </mesh>
        ))}
        <Blok p={[0, 1.2, -2.6]} s={[0.16, 0.16, 3.2]} c="#7A5232" />
        <group position={[0, 1.6, -1.7]}><Knoop s={3.1} /></group>
        <Blok p={[0, 1.75, -1.0]} s={[0.1, 1.2, 0.1]} c="#6A4A2E" />
      </group>
      <Alexander position={[0.35, 0, 0.6]} rotation={[0, -0.1, 0]} pose={{ hoofd: [0.03, 0, 0], wenk: 0.35, armR: { schouder: [-0.1, 0, -0.35], elleboog: [0, 0] } }} inHand={<group rotation={[Math.PI / 2, 0, 0]}><ZwaardLaag /></group>} />
    </Set><TopScrim sterkte={0.7} onder={0.55} /></>
  );
};

const ZwaardLaag = () => (
  <group rotation={[Math.PI / 2, 0, 0]}>
    <Blok p={[0, 0, 0]} s={[0.07, 0.18, 0.07]} c="#4A3424" />
    <Blok p={[0, 0.1, 0]} s={[0.24, 0.05, 0.08]} c="#B8912F" metal={0.8} rough={0.3} />
    <Blok p={[0, 0.5, 0]} s={[0.07, 0.75, 0.025]} c="#C9CDD2" metal={0.9} rough={0.2} />
  </group>
);

/** F: Persepolis bij nacht, zwart en vuur; Alexander (en Thais) met een toorts, brandende zuilenhal achter je. */
export const OpenF = ({ omslag = false }: { omslag?: boolean }) => {
  const t = useT();
  return (
    <><Set cam={omslag ? [0.4, 1.0, 5.8] : [0.2, 0.7, 7.0, 0.5, 1.1, 6.0]} kijk={[0.1, omslag ? 2.7 : 2.5, 0]} lucht={['#08060E', '#7A2A10']} licht="nacht" grond="#2E2622" scherpte={omslag ? 3 : 2.4} mist={[14, 60]}>
      {[-7.5, -4.2, 3.4, 7.5].map((x, i) => <Zuil key={x} position={[x, 0, -6.5 - (i % 2) * 2]} h={9} kleur="#BBA98A" />)}
      <Blok p={[0, 9.5, -7.5]} s={[19, 1.0, 3]} c="#9A8A6E" />
      <Vuur position={[-5.6, 0, -4.4]} t={t} grootte={1.7} />
      <Vuur position={[5.8, 0, -4.8]} t={t + 1} grootte={2.0} />
      <Vuur position={[0, 3.2, -9]} t={t + 2} grootte={1.6} />
      <Vuur position={[-9, 4, -9]} t={t + 3} grootte={2.2} />
      <Menigte n={8} z={-3.0} x0={-5.2} t={t} juich />
      <pointLight position={[0.6, 2.4, 4.6]} intensity={17} distance={12} color="#FFC08A" />
      <Man k={THAIS} haar="lang" position={[2.1, 0, 0.0]} rotation={[0, -0.3, 0]} pose={{ mond: 'lach', armR: { schouder: [-0.6, 0, -0.45], elleboog: [-0.4, 0] } }} inHand={<Fakkelhand licht={false} />} />
      <Alexander position={[-0.4, 0, 0.4]} rotation={[0, 0.06, 0]} pose={{ hoofd: [0, 0, 0], wenk: 0.2, armR: { schouder: [-0.55, 0, -0.55], elleboog: [-0.5, 0] } }} inHand={<Fakkelhand />} />
    </Set><TopScrim sterkte={0.78} /></>
  );
};

/* =====================================================================
   SCÈNEBIBLIOTHEEK
   ===================================================================== */

/** Koorts: de zieke koning in zijn bed, artsen en generaals eromheen. */
export const S_Bed = () => {
  const t = useT();
  return (
    <Set cam={[3.2, 3.6, 6.4, 2.2, 3.2, 5.6]} kijk={[0, 1.2, -0.2]} lucht={['#241810', '#3A2A1C']} licht="binnen" grond={null} scherpte={2.4} mist={[12, 40]}>
      <Ziekbed t={t} extra={
        <>
          <Man k={DOKTER} position={[-1.7, 0, 0.6]} rotation={[0, 1.1, 0]} pose={{ hoofd: [0.2, 0, 0], armR: { schouder: [-0.9, 0, -0.1], elleboog: [-1.2, 0] } }} />
          <Man k={DOKTER} position={[1.7, 0, 0.0]} rotation={[0, -1.1, 0]} pose={{ hoofd: [0.25, 0, 0], armL: { schouder: [-0.7, 0, 0.1], elleboog: [-1.0, 0] } }} />
          {GENERAAL.slice(0, 3).map((k, i) => <Man key={i} k={k} position={[-2.4 + i * 2.4, 0, -2.4]} pose={{ hoofd: [0.2, 0, 0], wenk: -0.4 }} />)}
          <Blok p={[1.3, 0.5, 1.6]} s={[0.6, 1.0, 0.6]} c="#6A4A2E" />
          <Blok p={[1.3, 1.1, 1.6]} s={[0.3, 0.2, 0.3]} c="#E0B04E" metal={0.6} rough={0.3} />
        </>
      } />
    </Set>
  );
};

/** Wat was het? Een gouden standbeeld van Alexander en vier borden met de theorieën. */
export const S_Theorie = () => {
  const t = useT();
  const borden = ['TYPHOID', 'MALARIA', 'POISON', 'LIVER'];
  return (
    <Set cam={[0, 3.6, 12.8, 0, 3.4, 12.0]} kijk={[0, 2.8, 0]} lucht={['#14100E', '#2E2018']} licht="binnen" grond={null} scherpte={2.2} mist={[14, 50]}>
      <Vloer kleur="#2A2018" />
      <Blok p={[0, 5, -6]} s={[40, 10, 0.4]} c="#3A2A20" rough={1} />
      <pointLight position={[0, 8, 4]} intensity={30} distance={20} color="#FFE0B0" />
      <group position={[0, 0, 0]} rotation={[0, Math.sin(t * 0.6) * 0.2, 0]}>
        <Blok p={[0, 0.7, 0]} s={[1.8, 1.4, 1.8]} c="#D9CFBC" rough={0.7} />
        <Alexander o={GOUD} position={[0, 1.4, 0]} scale={1.15} pose={{ hoofd: [0, 0, 0] }} />
      </group>
      {borden.map((b, i) => (
        <group key={b} position={[i % 2 ? 1.25 : -1.25, 0, -1.2]}>
          <Blok p={[0, 1.2, -0.05]} s={[0.1, 2.4, 0.1]} c="#5A3A22" />
          <TekstVlak regels={[b, '?']} b={1.3} h={0.9} achter="#E9DFC6" voor="#6A1A1A" fontPx={90} position={[0, i < 2 ? 2.2 : 3.5, 0]} />
        </group>
      ))}
    </Set>
  );
};

/** "To the strongest": de ring gaat naar Perdikkas, generaals om het bed. */
export const S_Ring = () => {
  const t = useT();
  return (
    <Set cam={[2.8, 2.8, 6.4, 2.2, 2.6, 5.6]} kijk={[0, 1.6, 0.3]} lucht={['#241810', '#3A2A1C']} licht="binnen" grond={null} scherpte={2.3} mist={[12, 40]}>
      <Ziekbed t={t} extra={
        <>
          <Man k={GENERAAL[1]} position={[-1.15, 0, 1.0]} rotation={[0, 1.2, 0]} pose={{ hoofd: [0.15, 0, 0], armR: { schouder: [-1.2, 0, -0.4], elleboog: [-0.4, 0] } }} inHand={<Blok p={[0, -0.08, 0.06]} s={[0.1, 0.1, 0.1]} c="#E0B04E" metal={0.8} rough={0.2} />} />
          {[GENERAAL[0], GENERAAL[2], GENERAAL[3]].map((k, i) => <Man key={i} k={k} position={[-1.8 + i * 1.8, 0, -2.5]} pose={{ hoofd: [0.15, 0, 0], wenk: -0.3 }} />)}
        </>
      } />
    </Set>
  );
};

/** Je leger trekt langs je bed (Arrianus): niemand wordt tegengehouden, je kunt alleen nog knikken. */
export const S_Soldaten = () => {
  const t = useT();
  return (
    <Set cam={[-2.0, 3.0, 6.2, -1.6, 2.8, 5.6]} kijk={[-0.1, 1.2, -0.5]} lucht={['#241810', '#3A2A1C']} licht="binnen" grond={null} scherpte={2.3} mist={[12, 40]}>
      <Ziekbed t={t} />
      {Array.from({ length: 5 }, (_, i) => (
        <Man key={i} k={i % 3 ? MAK : { ...MAK, tuniek: '#2A4C9E', rok: '#2A4C9E' }} hoofddeksel="helm" position={[1.55 + (i % 2) * 0.3, 0, 2.6 - i * 0.95 + Math.sin(t * 2 + i) * 0.04]} rotation={[0, -Math.PI / 2, 0]} pose={{ hoofd: [0.2, 0.2, 0], armL: { schouder: [-0.1, 0, 0.1] } }} />
      ))}
    </Set>
  );
};

/** De erfgenamen: vier generaals om een lege troon met zwaard en kroon. */
export const S_Erben = () => {
  const t = useT();
  return (
    <Set cam={[0, 3.0, 13.5, 0, 2.8, 12.5]} kijk={[0, 1.6, 0]} lucht={['#241810', '#3A2A1C']} licht="binnen" grond={null} scherpte={2.4} mist={[14, 50]}>
      <Kamer />
      <Fakkels pos={[[-4.8, 0, -3.5], [4.8, 0, -3.5]]} t={t} />
      <pointLight position={[0, 5, 3]} intensity={16} distance={14} color="#FFD0A0" />
      <Blok p={[0, 0.3, -0.4]} s={[2.2, 0.6, 1.6]} c="#8A6A44" />
      <Blok p={[0, 0.85, -0.5]} s={[1.2, 0.5, 1.0]} c="#E0B04E" metal={0.6} rough={0.3} />
      <Blok p={[0, 1.7, -0.95]} s={[1.3, 1.5, 0.2]} c="#E0B04E" metal={0.6} rough={0.3} />
      <group position={[0, 1.2, -0.4]} scale={1.2}><Blok p={[0, 0, 0]} s={[0.5, 0.06, 0.5]} c="#2A4C9E" /></group>
      <group position={[0.1, 1.15, -0.2]}><ZwaardLiggend /></group>
      {GENERAAL.map((k, i) => {
        const x = -2.1 + i * 1.4;
        return <Man key={i} k={k} hoofddeksel="helm" position={[x, 0, 1.6 + (i % 2) * 0.5]} rotation={[0, (1.5 - i) * 0.3, 0]} pose={{ mond: i % 2 ? 'open' : 'dicht', wenk: 0.6, armR: i % 2 ? wijs(1.0) : undefined, armL: !(i % 2) ? { schouder: [-0.9, 0, 0.3], elleboog: [-0.5, 0] } : undefined }} />;
      })}
    </Set>
  );
};

const ZwaardLiggend = () => (
  <group rotation={[0, 0, Math.PI / 2]}>
    <Blok p={[0, 0, 0]} s={[0.07, 0.18, 0.07]} c="#4A3424" />
    <Blok p={[0, 0.1, 0]} s={[0.24, 0.05, 0.08]} c="#B8912F" metal={0.8} rough={0.3} />
    <Blok p={[0, 0.5, 0]} s={[0.07, 0.75, 0.025]} c="#C9CDD2" metal={0.9} rough={0.2} />
  </group>
);

/** De lijkwagen met gouden dak, getrokken door muilezels, naar Egypte. Niemand weet nu waar het graf is. */
export const S_Graf = () => {
  const t = useT();
  return (
    <Set cam={[6.5, 3.0, 11, 4.2, 2.8, 9.6]} kijk={[0, 2.0, -1.5]} lucht={['#E6C26A', '#FFEDC0']} grond="#DDBE82" scherpte={2.2} mist={[20, 120]}>
      <Duinen2 />
      <Piramide position={[-22, 0, -60]} h={18} />
      <Piramide position={[10, 0, -75]} h={22} />
      {[[-0.7, -3.5], [0.7, -3.5], [-0.7, -6.2], [0.7, -6.2]].map(([x, z], i) => <Paard key={i} position={[x, 0, z]} ezel kleur="#8A6A4A" manen="#4A3624" dek="#2A4C9E" t={t} loopt />)}
      <group position={[0, 0.4, 0]}>
        <Blok p={[0, 0.5, 0]} s={[2.6, 0.4, 4.6]} c="#6A4A2E" />
        {[-1.2, 1.2].map((x) => [-1.8, 0, 1.8].map((z) => (
          <mesh key={`${x}${z}`} position={[x * 1.15, 0.2, z]} rotation={[t * 2, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.6, 0.6, 0.16, 10]} />
            <meshStandardMaterial color="#4A3220" roughness={0.9} />
          </mesh>
        )))}
        {[-1.1, 1.1].map((x) => [-2, 2].map((z) => <Blok key={`${x}${z}`} p={[x, 2.2, z]} s={[0.16, 3.0, 0.16]} c="#E0B04E" metal={0.6} rough={0.3} />))}
        <Blok p={[0, 3.9, 0]} s={[2.9, 0.4, 5.0]} c="#E0B04E" metal={0.6} rough={0.3} />
        <Blok p={[0, 4.25, 0]} s={[2.0, 0.35, 4.0]} c="#2A4C9E" />
        <Blok p={[0, 1.4, 0]} s={[1.4, 1.2, 3.0]} c="#E0B04E" metal={0.7} rough={0.3} />
        <Blok p={[0, 2.1, 0]} s={[1.6, 0.2, 3.2]} c="#C9A646" metal={0.6} rough={0.3} />
      </group>
      <Menigte n={6} z={-1.5} x0={-8} t={t} />
      <Menigte n={5} z={2.5} x0={3} t={t} />
    </Set>
  );
};

const Duinen2 = () => (
  <>
    {Array.from({ length: 9 }, (_, i) => <Blok key={i} p={[-40 + i * 10, 0.3 + (i % 3) * 0.4, -28 - (i % 2) * 8]} s={[14, 2 + (i % 3), 6]} c={i % 2 ? '#D6B676' : '#E3C688'} r={[0, 0.2, 0.04]} />)}
  </>
);

/** Aristoteles leert je lezen (Mieza), zon op de zuilengang. */
export const S_School = () => {
  const t = useT();
  return (
    <Set cam={[-0.4, 1.9, 9.8, 0.0, 2.0, 8.8]} kijk={[0, 1.8, 0]} lucht={['#4F9AE8', '#EEF6FF']} grond="#C9B88C" scherpte={2.4} mist={[18, 90]}>
      <Heuvels kleur="#8AA064" z={-40} />
      {[-6, -3, 0, 3, 6].map((x) => <Zuil key={x} position={[x, 0, -5]} h={5.4} />)}
      <Blok p={[0, 5.6, -5]} s={[14, 0.6, 1.4]} c="#E3D8C3" />
      <Blok p={[3.2, 0.4, -1.2]} s={[2.2, 0.8, 0.8]} c="#CFC4AF" />
      <Menigte n={4} z={-3.2} x0={3.6} t={t} />
      <Man k={ARISTO} haar="grijs" baard position={[-1.1, 0, -0.2]} rotation={[0, 0.5, 0]} pose={{ mond: 'open', armR: wijs(0.9), armL: { schouder: [-0.5, 0, 0.4], elleboog: [-0.5, 0] } }} />
      <Alexander jong scale={0.9} position={[0.6, 0, 0.4]} rotation={[0, -0.35, 0]} pose={{ hoofd: [0.1, 0.1, 0], armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.9, 0] } }} inHand={<group rotation={[0, 0, 0]}><Blok p={[0, -0.1, 0.12]} s={[0.4, 0.08, 0.28]} c="#EFE3C4" /></group>} />
    </Set>
  );
};

/** Bucephalus gekeerd naar de zon: het paard staat rustig bij de jongen, het hof kijkt. */
export const S_Paard = () => {
  const t = useT();
  return (
    <Set cam={[3.6, 1.4, 9.4, 2.6, 1.6, 8.4]} kijk={[-0.4, 1.8, 0]} lucht={['#2E86E0', '#D6ECFF']} grond="#6FA042" scherpte={2.4} mist={[20, 90]}>
      <Heuvels kleur="#7FA05A" z={-40} />
      <Zon position={[-30, 14, 10]} kleur="#FFF6D0" grootte={9} />
      <Menigte n={7} z={-5.0} x0={-6} t={t} juich />
      <Man k={FILIP} baard hoofddeksel="krans" position={[-4.8, 0, -2.8]} rotation={[0, 0.3, 0]} pose={{ mond: 'open', wenk: -0.2, armR: wijs(0.7) }} hoofdExtra={<Blok p={[0.14, 0.42, 0.3]} s={[0.17, 0.17, 0.03]} c="#0E0C0A" />} />
      <Paard position={[0, 0, -0.5]} rotation={[0, Math.PI / 2 + 0.2, 0]} kleur="#14100D" manen="#0A0806" dek="#14100D" t={t} />
      <Alexander jong scale={0.92} position={[-1.3, 0, 0.5]} rotation={[0, 0.9, 0]} pose={{ hoofd: [0, 0.1, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.3, 0] }, mond: 'lach' }} />
    </Set>
  );
};

/** Filips goedkeuring: "Macedonië is te klein voor je" (Plutarchus), menigte juicht. */
export const S_Filip = () => {
  const t = useT();
  return (
    <Set cam={[0, 1.8, 9.6, 0.6, 2.2, 8.4]} kijk={[0, 2.2, 0]} lucht={['#4F9AE8', '#EEF6FF']} grond="#C9B88C" scherpte={2.4} mist={[18, 90]}>
      <Heuvels kleur="#8AA064" z={-40} />
      <Banier position={[-5, 0, -4]} kleur="#2A4C9E" t={t} />
      <Banier position={[5, 0, -4]} kleur="#A8322B" t={t + 1} />
      <Blok p={[0, 0.5, -0.2]} s={[6, 1.0, 3]} c="#CFC4AF" />
      <Menigte n={12} z={-2.6} x0={-7} t={t} juich />
      <Man k={FILIP} baard hoofddeksel="krans" position={[-0.9, 1.0, -0.2]} rotation={[0, 0.2, 0]} pose={{ mond: 'lach', armR: { schouder: [0, 0, 2.55], elleboog: [0, 0] } }} hoofdExtra={<Blok p={[0.14, 0.42, 0.3]} s={[0.17, 0.17, 0.03]} c="#0E0C0A" />} />
      <Alexander jong scale={0.92} position={[0.9, 1.0, 0.3]} rotation={[0, -0.1, 0]} pose={{ hoofd: [0, 0, 0], mond: 'lach' }} />
    </Set>
  );
};

/** Granicus: Kleitos houdt de slag af die op jou gericht is; rivier, ruiters, geen bloed. */
export const S_Granicus = () => {
  const t = useT();
  return (
    <Set cam={[3.4, 2.6, 11.5, 2.4, 2.6, 10.4]} kijk={[0, 2.4, -1]} lucht={['#4F8FD8', '#EEF3F6']} grond="#8A9A5A" scherpte={2.3} mist={[22, 100]}>
      <Heuvels kleur="#7A8A5A" z={-45} />
      <Rivier t={t} breed={7} nacht={false} />
      <Leger rijen={2} kolommen={7} afstand={1.2} position={[-9, 0, -9]} kleur="#4E3A7A" schild="#D8A945" t={t} />
      <Paard position={[-1.3, 0, -1.8]} rotation={[0, Math.PI + 0.4, 0]} kleur="#EDE8DE" manen="#CFC6B6" dek="#2A4C9E" t={t} ruiter={<Alexander position={[0, 0, 0]} scale={1.0} pose={{ hoofd: [0, 0.4, 0], wenk: 0.4, armL: { schouder: [-0.7, 0, 0.4], elleboog: [-0.8, 0] } }} />} />
      <Paard position={[1.7, 0, -1.2]} rotation={[0, Math.PI - 0.3, 0]} kleur="#3A2A20" dek="#7A2A22" t={t} ruiter={<Man k={KLEITOS} baard hoofddeksel="helm" scale={1.05} pose={{ hoofd: [0, -0.3, 0], wenk: 0.5, armR: omhoog(), mond: 'open' }} />} />
      <Paard position={[-4.2, 0, -4.2]} rotation={[0, Math.PI + 0.2, 0]} kleur="#3A2A20" t={t} ruiter={<Man k={MAK} hoofddeksel="helm" />} />
      <Paard position={[4.4, 0, -4.8]} rotation={[0, Math.PI - 0.2, 0]} kleur="#6A4A30" t={t} ruiter={<Man k={MAK} hoofddeksel="helm" />} />
    </Set>
  );
};

/** De ruzie in Samarkand: Kleitos wijst, jij staat met de beker, tafel vol wijn. Geen wapen in beeld. */
export const S_Tafel = () => {
  const t = useT();
  return (
    <Set cam={[-1.8, 1.8, 9.2, -0.8, 2.0, 8.4]} kijk={[0, 1.8, 0]} lucht={['#2A1812', '#5A2E1C']} licht="binnen" grond={null} scherpte={2.3} mist={[12, 48]}>
      <Vloer kleur="#6A4A30" />
      <Blok p={[0, 5, -6]} s={[40, 10, 0.4]} c="#5A2A22" rough={1} />
      <Tafel x={0} z={-3.0} b={10} />
      <Fakkels pos={[[-5.2, 0, -4.6], [5.4, 0, -4.6]]} t={t} />
      <pointLight position={[0, 4, 4]} intensity={14} distance={12} color="#FFD0A0" />
      {GENERAAL.map((k, i) => <Man key={i} k={k} position={[-4 + i * 2.2, -0.18, -3.9]} pose={{ hoofd: [0.1, 0.3, 0], wenk: 0.3 }} />)}
      <Man k={KLEITOS} baard position={[-1.0, 0, 0.6]} rotation={[0, 0.9, 0]} pose={{ mond: 'open', wenk: 0.6, armR: wijs(1.15) }} />
      <Alexander position={[1.0, 0, 0.8]} rotation={[0, -0.9, 0]} pose={{ mond: 'open', wenk: 0.9, hoofd: [0, 0.1, 0] }} inHand={<Beker />} />
      <Blok p={[0.2, 0.06, 1.8]} s={[0.2, 0.12, 0.2]} c="#E0B04E" r={[0, 0, 1.4]} metal={0.7} rough={0.3} />
    </Set>
  );
};

/** Drie dagen in je tent, ongeroerd eten, wachtende generaals buiten. */
export const S_Zelt = () => {
  const t = useT();
  return (
    <Set cam={[3.4, 3.8, 6.8, 2.4, 3.2, 6.0]} kijk={[0, 1.2, 0]} lucht={['#3A2A20', '#6A4A30']} licht="binnen" grond={null} scherpte={2.3} mist={[12, 44]}>
      <Vloer kleur="#B8A27A" />
      <Blok p={[-4.2, 3, 0]} s={[0.2, 6, 14]} c="#D9C8A4" r={[0, 0, -0.15]} rough={1} />
      <Blok p={[4.2, 3, 0]} s={[0.2, 6, 14]} c="#D9C8A4" r={[0, 0, 0.15]} rough={1} />
      <Blok p={[0, 3, -6]} s={[9, 6, 0.2]} c="#C9B88E" rough={1} />
      <Blok p={[0, 6, 0]} s={[0.2, 0.2, 14]} c="#5A3B24" />
      <Bed position={[0, 0, -1]} />
      <Alexander position={[0, 1.0, -0.1]} rotation={[-Math.PI / 2, 0, 0]} pose={{ wenk: -0.8, traan: 0.8, hoofd: [0, 0, 0] }} />
      <Deken z={-0.55} c="#2A4C9E" />
      <Blok p={[2.4, 0.5, 1.5]} s={[1.6, 1.0, 1.0]} c="#6A4A2E" />
      {[-0.4, 0.2, 0.7].map((x, i) => <Blok key={i} p={[2.4 + x, 1.06, 1.5]} s={[0.3, 0.1, 0.3]} c={['#D8D0C0', '#E0B04E', '#8A4A2A'][i]} />)}
      <pointLight position={[0, 3, 2]} intensity={10} distance={10} color="#FFC890" />
      {GENERAAL.slice(0, 3).map((k, i) => <Man key={i} k={k} position={[-1.8 + i * 1.8, 0, -4.6]} pose={{ hoofd: [0.2, 0, 0], wenk: -0.4 }} />)}
    </Set>
  );
};

/** Beas-rivier: je leger zit met de rug naar de camera en wil niet verder; jij op de heuvel. */
export const S_Hyphasis = () => {
  const t = useT();
  return (
    <Set cam={[0.4, 5.8, 15.5, 0.2, 5.4, 14.6]} kijk={[0, 3.0, -4.6]} lucht={['#8A9AA8', '#E6DCCB']} grond="#A8A070" scherpte={2.4} mist={[22, 90]}>
      <Heuvels kleur="#6A7A5A" z={-50} />
      <Blok p={[0, 0.9, -4.5]} s={[8, 1.8, 5]} c="#8A7A66" />
      <Blok p={[0, 1.3, -4.5]} s={[6, 1.2, 3.6]} c="#9A8A74" />
      <Rivier t={t} breed={10} nacht={false} />
      <group rotation={[0, Math.PI, 0]} position={[0, 0, -0.5]}>
        <Leger rijen={3} kolommen={8} afstand={1.2} position={[0, 0, -1]} kleur="#A8322B" schild="#B8863A" t={t * 0.2} />
      </group>
      <Man k={GENERAAL[0]} position={[-1.7, 1.8, -3.8]} rotation={[0, 0.1, 0]} pose={{ mond: 'open', armR: wijs(0.9) }} />
      <Alexander position={[0.5, 1.8, -4.6]} pose={{ hoofd: [0.1, 0, 0], wenk: -0.3, armL: { schouder: [-0.6, 0, 0.7], elleboog: [-0.4, 0] }, armR: { schouder: [-0.6, 0, -0.7], elleboog: [-0.4, 0] } }} />
    </Set>
  );
};

/** De Gordiaanse knoop doorgehakt: zwaard omhoog, flits, Frygiërs kijken toe. */
export const S_Knoop = () => {
  const t = useT();
  return (
    <Set cam={[-0.4, 1.4, 9.4, 0.1, 1.9, 8.4]} kijk={[0.3, 1.9, 0]} lucht={['#E6C26A', '#FFF3CC']} grond="#E2C98A" scherpte={2.3} mist={[18, 80]}>
      {[-7, -3.5, 3.5, 7].map((x) => <Zuil key={x} position={[x, 0, -7]} h={6} kleur="#EADCB8" />)}
      <Menigte n={9} z={-4.2} x0={-6} t={t} />
      <group position={[1.0, 0, -1.6]}>
        <Blok p={[0, 1.0, 0.3]} s={[0.3, 2.0, 0.3]} c="#7A5232" />
        <group position={[0, 2.0, 0.3]}><Knoop s={2.2} /></group>
      </group>
      <pointLight position={[0.8, 3.4, 2.5]} intensity={10} distance={8} color="#FFFFFF" />
      <Alexander position={[-0.1, 0, 1.2]} rotation={[0, -0.3, 0]} pose={{ hoofd: [-0.05, -0.2, 0], wenk: 0.5, mond: 'open', armR: { schouder: [-0.1, 0, 2.2], elleboog: [0, 0] } }} inHand={<group rotation={[0, 0, -0.63]}><group rotation={[0, Math.PI / 2, 0]}><ZwaardLaag /></group></group>} />
    </Set>
  );
};

/** Issos: Darius' moeder buigt voor de verkeerde man; "ook hij is Alexander". */
export const S_Issos = () => {
  const t = useT();
  return (
    <Set cam={[0, 2.4, 12.0, 0.2, 2.2, 11.0]} kijk={[0, 1.8, 0]} lucht={['#3A2A20', '#7A4A30']} licht="binnen" grond={null} scherpte={2.4} mist={[12, 46]}>
      <Vloer kleur="#8A2A32" />
      {Array.from({ length: 5 }, (_, i) => <Blok key={i} p={[-3.2 + i * 1.6, 0.01, 1.2]} s={[1.4, 0.02, 4.2]} c={i % 2 ? '#E0B04E' : '#1F4F9A'} rough={1} />)}
      <Blok p={[0, 3.6, -4.4]} s={[14, 7.2, 0.3]} c="#C9443A" rough={1} />
      {[-5, -2.5, 0, 2.5, 5].map((x) => <Blok key={x} p={[x, 3.6, -4.2]} s={[0.12, 7.2, 0.1]} c="#E0B04E" />)}
      <Blok p={[-5.6, 3, 0]} s={[0.3, 6, 10]} c="#B5463A" rough={1} />
      <Blok p={[5.6, 3, 0]} s={[0.3, 6, 10]} c="#B5463A" rough={1} />
      <Fakkels pos={[[-4, 0, -3.8], [4, 0, -3.8]]} t={t} />
      <pointLight position={[0, 4.5, 3]} intensity={14} distance={12} color="#FFD0A0" />
      <Man k={SISY} haar="grijs" position={[-1.5, 0.0, 0.9]} rotation={[0.5, 0.6, 0]} pose={{ armR: { schouder: [-0.5, 0, -0.2] }, armL: { schouder: [-0.5, 0, 0.2] } }} />
      <Man k={{ ...SISY, tuniek: '#2E7D7A', rok: '#2E7D7A', haar: '#1A1210' }} haar="lang" position={[-2.6, 0, -0.8]} rotation={[0, 0.5, 0]} scale={0.95} pose={{ hoofd: [0.2, 0, 0] }} />
      <Man k={HEFAI} position={[-0.2, 0, 0.7]} rotation={[0, -0.25, 0]} scale={1.1} pose={{ hoofd: [0.1, 0, 0], armR: { schouder: [-0.1, 0, -0.3] } }} />
      <Alexander position={[1.4, 0, 0.6]} rotation={[0, -0.55, 0]} pose={{ mond: 'lach', hoofd: [0, -0.15, 0], armR: wijs(0.8) }} />
    </Set>
  );
};

/** Tyrus van opzij: de dam loopt over het water naar het eiland; werkers, belegeringstoren, galeien. */
export const S_Tyrus = () => {
  const t = useT();
  return (
    <Set cam={[11, 5.2, 10, 8, 4.4, 6]} kijk={[-1, 2.6, -10]} lucht={['#4F8FD8', '#EEF3F6']} grond={null} scherpte={2.2} mist={[24, 110]}>
      <Zee t={t} kleur="#2F6E9C" grootte={200} golf={0.2} />
      <Blok p={[0, 0.2, -2]} s={[6, 0.8, 50]} c="#CDA46E" rough={1} />
      <Tyrus z={-30} />
      <Blok p={[0, 4.4, -16]} s={[3.6, 8, 3.6]} c="#6A4A2E" />
      <Blok p={[0, 8.6, -16]} s={[4.2, 0.4, 4.2]} c="#4A3220" />
      <Blok p={[0, 7.0, -14.1]} s={[2.4, 1.6, 0.2]} c="#2A4C9E" />
      <Galei position={[9, 0, -10]} rotation={[0, 0.3, 0]} deining={t * 1.3} schilden="#2A4C9E" />
      <Galei position={[-9, 0, -8]} rotation={[0, -0.3, 0]} deining={t * 1.3 + 2} schilden="#2A4C9E" />
      {Array.from({ length: 8 }, (_, i) => <Man key={i} k={WERKER} scale={0.9} position={[(i % 2 ? 1.2 : -1.2), 0.6, -0.5 - i * 1.8]} rotation={[0, i % 2 ? 0.4 : -0.4, 0]} pose={{ armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.9, 0] }, armL: { schouder: [-0.9, 0, 0.1], elleboog: [0.9, 0] } }} inHand={<Blok p={[0, 0.1, 0.2]} s={[0.5, 0.4, 0.5]} c="#8A7A66" />} />)}
      <Alexander position={[0, 0.6, 3.0]} rotation={[0, 0.5, 0]} pose={{ armR: wijs(1.2), hoofd: [0, 0.3, 0] }} />
    </Set>
  );
};

/** Alexandrië: je tekent de straten met gerstemeel op de grond; vogels eten het op (Plutarchus). */
export const S_Alexandria = () => {
  const t = useT();
  return (
    <Set cam={[-2.4, 2.6, 8.4, -1.4, 2.3, 7.4]} kijk={[0, 1.2, 0]} lucht={['#4F8FD8', '#EEF3F6']} grond="#D8C694" scherpte={2.3} mist={[20, 100]}>
      <group position={[0, -0.7, 0]}><Zee t={t} kleur="#2F8AA8" grootte={200} golf={0.12} /></group>
      <Blok p={[0, -0.05, 0]} s={[44, 0.1, 40]} c="#D8C694" rough={1} />
      {[-4, -2, 0, 2, 4].map((x) => <Blok key={x} p={[x, 0.07, -1.4]} s={[0.14, 0.02, 9]} c="#F6F2E6" />)}
      {[-3, 0, 3].map((z) => <Blok key={z} p={[0, 0.07, z - 2]} s={[10, 0.02, 0.14]} c="#F6F2E6" />)}
      {Array.from({ length: 12 }, (_, i) => (
        <Blok key={i} p={[Math.sin(t * 1.4 + i) * 5 + (i - 6) * 0.5, 4 + (i % 4) * 0.5 + Math.cos(t * 2 + i) * 0.3, -2 + Math.cos(t + i * 1.7) * 3]} s={[0.5, 0.06, 0.2]} c={i % 3 ? '#F4F2EC' : '#3A3A40'} r={[0, 0, Math.sin(t * 9 + i) * 0.5]} />
      ))}
      <Man k={DOKTER} position={[-3.2, 0, -0.4]} rotation={[0, 0.5, 0]} pose={{ hoofd: [0.1, 0.2, 0], armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.9, 0] } }} inHand={<Blok p={[0, 0, 0.1]} s={[0.4, 0.05, 0.3]} c="#EFE3C4" />} />
      <Menigte n={5} z={-5.5} x0={3} t={t} />
      <Alexander position={[0.4, 0, 0.4]} rotation={[0, -0.2, 0]} pose={{ hoofd: [0.2, 0, 0], armR: { schouder: [-0.5, 0, -0.9], elleboog: [-0.5, 0] } }} inHand={<Blok p={[0, -0.05, 0.1]} s={[0.4, 0.4, 0.3]} c="#E8E0CC" />} />
    </Set>
  );
};

/** Gaugamela: een klein, dicht leger met sarissa's tegenover een veel groter Perzisch leger. */
export const S_Gaugamela = () => {
  const t = useT();
  return (
    <Set cam={[-2, 5.2, 16, 0, 4.8, 14.6]} kijk={[0, 2.0, -8]} lucht={['#D9A06A', '#F6E4C8']} grond="#C9B07A" scherpte={2.2} mist={[26, 130]}>
      <Heuvels kleur="#9A8A6A" z={-55} />
      <Leger rijen={3} kolommen={9} afstand={1.1} position={[-4.5, 0, -1]} kleur="#A8322B" schild="#B8863A" t={t} />
      <Sarissas x0={-8.5} z={-1} n={9} afstand={1.1} t={t} hoog={3.8} />
      <Leger rijen={5} kolommen={22} afstand={1.15} position={[-3, 0, -16]} kleur="#4E3A7A" schild="#D8A945" t={t} />
      <Strijdwagen position={[5, 0, -10]} rotation={[0, Math.PI, 0]} t={t} />
      <Paard position={[-0.4, 0, 3.4]} rotation={[0, Math.PI + 0.3, 0]} kleur="#14100D" manen="#0A0806" dek="#2A4C9E" t={t} ruiter={<Alexander pose={{ hoofd: [0, 0.2, 0], armR: wijs(1.2), wenk: 0.4 }} />} />
    </Set>
  );
};

/** Persepolis: de zuilenhal staat in brand; feestgangers met toortsen op de voorgrond. */
export const S_Persepolis = () => {
  const t = useT();
  return (
    <Set cam={[3.0, 1.6, 14, 1.6, 2.6, 12.6]} kijk={[0, 4.0, -4]} lucht={['#08060E', '#7A2A10']} licht="nacht" grond="#2E2622" scherpte={2.3} mist={[16, 70]}>
      {[-7.5, -3.8, 0, 3.8, 7.5].map((x, i) => <Zuil key={x} position={[x, 0, -6.5 - (i % 2) * 2]} h={9} kleur="#BBA98A" />)}
      <Blok p={[0, 9.5, -7.5]} s={[19, 1.0, 3]} c="#9A8A6E" />
      {[-7, -3.5, 0, 3.5, 7].map((x, i) => <Vuur key={i} position={[x, 0.2 + (i % 2) * 4, -7]} t={t + i} grootte={1.0 + (i % 3) * 0.3} />)}
      <Vuur position={[0, 9.8, -7.5]} t={t + 5} grootte={3} />
      <Menigte n={9} z={-2.2} x0={-5.5} t={t} juich />
      {[-4.4, 1.2, 4.6].map((x, i) => <Man key={i} k={i % 2 ? THAIS : MAK} haar={i % 2 ? 'lang' : 'kort'} position={[x, 0, 1.0 + (i % 2) * 0.8]} rotation={[0, -0.3 + i * 0.3, 0]} pose={{ mond: 'lach', armR: { schouder: [-0.7, 0, -0.55], elleboog: [-0.4, 0] } }} inHand={<Fakkelhand licht={false} />} />)}
    </Set>
  );
};

/** Hefaistion: je beste vriend ligt opgebaard; jij buigt het hoofd, de paarden hebben geen manen meer (Arrianus). */
export const S_Hefaistion = () => {
  const t = useT();
  return (
    <Set cam={[-0.6, 2.6, 10.0, 0.2, 2.6, 9.0]} kijk={[0, 1.4, 0]} lucht={['#8A9AA8', '#D9D5CC']} grond="#B8B09A" scherpte={2.3} mist={[18, 80]}>
      <Heuvels kleur="#7A7A6A" z={-45} />
      <Blok p={[0, 0.4, -0.4]} s={[1.6, 0.8, 3.4]} c="#6A4A2E" />
      <Blok p={[0, 0.9, -0.4]} s={[1.4, 0.2, 3.2]} c="#F2EEE4" rough={0.95} />
      <Man k={HEFAI} o={undefined} position={[0, 1.0, -0.4]} rotation={[-Math.PI / 2, 0, 0]} pose={{ ogen: 'dicht', mond: 'dicht' }} />
      <Blok p={[0, 1.2, 0.2]} s={[1.3, 0.12, 1.8]} c="#F2EEE4" rough={0.95} />
      {[-1.5, 1.5].map((x) => [-1.2, 1.4].map((z) => <Blok key={`${x}${z}`} p={[x, 1.6, z]} s={[0.14, 3.2, 0.14]} c="#E0B04E" metal={0.6} rough={0.3} />))}
      <Blok p={[0, 3.3, 0.1]} s={[3.4, 0.14, 3.2]} c="#2A4C9E" />
      <Paard position={[-5, 0, -2.5]} rotation={[0, 0.5, 0]} kleur="#3A2A20" manen="#3A2A20" t={t} />
      <Paard position={[5, 0, -3.5]} rotation={[0, -0.5, 0]} kleur="#8A6A4A" manen="#8A6A4A" t={t} />
      {Array.from({ length: 7 }, (_, i) => <Man key={i} k={i % 2 ? MAK : GENERAAL[i % 4]} hoofddeksel={i % 2 ? 'helm' : null} position={[-4.8 + i * 1.6, 0, -4.5 + (i % 2)]} pose={{ hoofd: [0.45, 0, 0] }} />)}
      <Alexander position={[0.55, 0, 2.0]} rotation={[0, -0.45, 0]} pose={{ hoofd: [0.5, -0.2, 0], traan: 0.9, wenk: -0.9, mond: 'dicht', armL: { schouder: [-0.5, 0, 0.3], elleboog: [-0.5, 0] } }} />
    </Set>
  );
};

/** Babylon: waarzeggers waarschuwen je de stad niet te betreden; je loopt door de Ishtar-poort. */
export const S_Babylon = () => {
  const t = useT();
  return (
    <Set cam={[-0.4, 1.3, 11.5, 0.2, 1.8, 10.5]} kijk={[0, 2.6, -2]} lucht={['#6F8FB4', '#EAE2D6']} grond="#CDB68C" scherpte={2.4} mist={[18, 70]}>
      <Poort z={-8} />
      <Boom position={[-6, 0, -5]} schaal={1.6} kleur="#6A8A4A" />
      <Boom position={[6.4, 0, -5]} schaal={1.6} kleur="#6A8A4A" />
      <Menigte n={6} z={-3.4} x0={2.0} t={t} />
      {[-2.6, -1.8, -1.0].map((x, i) => <Man key={i} k={ZIENER} haar="grijs" baard position={[x, 0, 0.2 - i * 0.5]} rotation={[0, 0.5, 0]} pose={{ mond: 'open', wenk: 0.4, armR: wijs(1.3 + i * 0.1) }} />)}
      {[GENERAAL[0], GENERAAL[2]].map((k, i) => <Man key={i} k={k} position={[2.3 + i * 1.2, 0, 0.8 - i * 0.4]} rotation={[0, -0.4, 0]} />)}
      <Alexander position={[0.7, 0, 0.9]} rotation={[0, -0.2, 0]} pose={{ hoofd: [0, -0.3, 0], mond: 'dicht' }} />
    </Set>
  );
};

export const BIB = { S_Bed, S_Theorie, S_Ring, S_Soldaten, S_Erben, S_Graf, S_School, S_Paard, S_Filip, S_Granicus, S_Tafel, S_Zelt, S_Hyphasis, S_Knoop, S_Issos, S_Tyrus, S_Alexandria, S_Gaugamela, S_Persepolis, S_Hefaistion, S_Babylon };
