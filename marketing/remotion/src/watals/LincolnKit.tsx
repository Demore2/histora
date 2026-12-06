import type { ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { Banier, Boom, Heuvels, Menigte, Sokkel, TekstVlak, Zuil } from './Decor';
import { Blok, BRONS, Figuur, wijs, type Kleding, type Pose, type V3 } from './Figuur';
import { Muur, Plek, Raam, Vloer } from './ChurchillKit';
import { ease } from '../lang/basis';

/**
 * Lincoln-kit voor de stemversies van de What-if (4 dec 2026, model: ChurchillKit): herkenbaar aan hoge zijden hoed, baard zonder snor
 * (kinbaard, groeit mee met de tijd), zwarte gesloten jas, wit overhemd met zwarte strik, lang (schaal 1,1). Vier openingsscènes (A station,
 * B werkplaats, C Gettysburg, D bureau met celdeur) met elk eigen hemel, licht, camerahoek en kleurstelling. Geen geweld in beeld:
 * de moord wordt niet getoond (alleen het theater van buiten en het huis aan de overkant), geen lijden.
 */

export const LI: Kleding = { huid: '#E0B393', haar: '#1C1713', tuniek: '#17171B', rok: '#17171B', benen: '#1B1B20', schoenen: '#0E0D0C' };
const ROBERT: Kleding = { huid: '#E6BE9D', haar: '#4A3222', tuniek: '#2A3A5C', benen: '#2A3A5C', schoenen: '#121110' };
const EDWIN: Kleding = { huid: '#E2B795', haar: '#17120F', tuniek: '#1A1A22', rok: '#1A1A22', benen: '#1A1A22', schoenen: '#0E0D0C', cape: '#2A2038' };
const JONGEN: Kleding = { huid: '#E0B393', haar: '#1C1713', tuniek: '#7A5A3A', benen: '#4A3A2A', schoenen: '#2A2018' };
const MEISJE: Kleding = { huid: '#EBC3A3', haar: '#8A5A32', tuniek: '#7A9AC4', rok: '#7A9AC4', schoenen: '#3A2A1C' };
const EVERETT: Kleding = { huid: '#E6BE9D', haar: '#D2CEC4', tuniek: '#1E1E24', benen: '#25252B', schoenen: '#0E0D0C' };
const DOUGLAS: Kleding = { huid: '#E2B795', haar: '#2A2018', tuniek: '#2E3248', benen: '#2E3248', schoenen: '#0E0D0C' };
const TANEY: Kleding = { huid: '#DDB08A', haar: '#C9C4BA', tuniek: '#101014', rok: '#101014', schoenen: '#0E0D0C' };

const HoedBlokken = ({ p = [0, 0, 0] as V3 }: { p?: V3 }) => (
  <group position={p}>
    <Blok p={[0, 0.72, 0.02]} s={[0.8, 0.04, 0.76]} c="#121214" rough={0.55} />
    <Blok p={[0, 1.06, 0]} s={[0.52, 0.64, 0.5]} c="#121214" rough={0.55} />
    <Blok p={[0, 1.39, 0]} s={[0.56, 0.04, 0.54]} c="#121214" rough={0.55} />
    <Blok p={[0, 0.79, 0]} s={[0.54, 0.08, 0.52]} c="#33333A" rough={0.5} />
  </group>
);

const LiHoofd = ({ hoed, baard }: { hoed: boolean; baard: number }) => (
  <>
    {baard > 0.02 && (
      <group position={[0, 0.12, 0]} scale={[1, Math.min(1, baard), 1]}>
        <Blok p={[0, -0.09, 0.12]} s={[0.62, 0.18, 0.36]} c="#1C1713" rough={1} />
        <Blok p={[-0.31, 0.1, 0]} s={[0.05, 0.3, 0.44]} c="#1C1713" rough={1} />
        <Blok p={[0.31, 0.1, 0]} s={[0.05, 0.3, 0.44]} c="#1C1713" rough={1} />
      </group>
    )}
    {hoed && <HoedBlokken />}
  </>
);

/** Lincoln. `baard` 0..1 (groeit), `hoed` = hoge hoed op het hoofd. */
export const Lincoln = ({ hoed = true, baard = 1, pose, inHand, position, rotation, scale = 1.1, o }: {
  hoed?: boolean;
  baard?: number;
  pose?: Pose;
  inHand?: ReactNode;
  position?: V3;
  rotation?: V3;
  scale?: number;
  o?: typeof BRONS;
}) => (
  <Figuur
    kleding={LI}
    haar="kort"
    pose={{ hoofd: [0, 0, 0], mond: 'dicht', ...pose }}
    position={position}
    rotation={rotation}
    scale={scale}
    o={o}
    inHand={inHand}
    levend
    hoofdExtra={<LiHoofd hoed={hoed} baard={baard} />}
    extra={
      o ? null : (
        <>
          <Blok p={[0, 1.4, 0.205]} s={[0.2, 0.42, 0.02]} c="#F2EEE6" />
          <Blok p={[0, 1.6, 0.225]} s={[0.17, 0.07, 0.03]} c="#0C0C0E" />
          <Blok p={[0, 0.52, 0]} s={[0.68, 0.5, 0.44]} c="#17171B" />
        </>
      )
    }
  />
);

/* ---------- gedeelde rekwisieten ---------- */

const Locomotief = ({ position, rotation, kleur = '#1A1A1E', rood = '#9A2A22' }: { position: V3; rotation?: V3; kleur?: string; rood?: string }) => (
  <group position={position} rotation={rotation}>
    <mesh position={[0.4, 1.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.9, 0.9, 4.2, 16]} />
      <meshStandardMaterial color={kleur} roughness={0.5} metalness={0.3} />
    </mesh>
    <Blok p={[-2.2, 1.9, 0]} s={[1.6, 2.3, 2.0]} c={kleur} rough={0.5} />
    <Blok p={[-2.2, 3.15, 0]} s={[2.0, 0.2, 2.3]} c="#2A2A30" />
    <Blok p={[1.8, 3.0, 0]} s={[0.5, 0.9, 0.5]} c={kleur} />
    <Blok p={[1.8, 3.5, 0]} s={[0.9, 0.2, 0.9]} c={kleur} />
    <Blok p={[2.7, 0.6, 0]} s={[0.8, 0.6, 1.7]} c="#2A2A30" r={[0, 0, 0.4]} />
    <Blok p={[0.4, 1.5, 0.92]} s={[4.2, 0.12, 0.04]} c={rood} />
    {[-2.1, -0.9, 0.3].map((x) => <Blok key={x} p={[x, 0.6, 1.02]} s={[1.1, 1.1, 0.12]} c="#2A2A30" />)}
    {[-2.1, -0.9, 0.3].map((x) => <Blok key={`b${x}`} p={[x, 0.6, -1.02]} s={[1.1, 1.1, 0.12]} c="#2A2A30" />)}
    <Blok p={[1.55, 0.45, 1.02]} s={[0.7, 0.7, 0.12]} c="#2A2A30" />
    <Blok p={[2.35, 1.7, 0]} s={[0.1, 0.5, 0.5]} c="#FFE8A8" emissive="#FFE8A8" />
  </group>
);

const Lantaarn = ({ p }: { p: V3 }) => (
  <group position={p}>
    <Blok p={[0, 1.7, 0]} s={[0.1, 3.4, 0.1]} c="#222428" />
    <Blok p={[0, 3.5, 0]} s={[0.36, 0.3, 0.36]} c="#FFE8A8" emissive="#FFE8A8" />
    <pointLight position={[0, 3.3, 0.4]} intensity={6} distance={8} color="#FFD890" />
  </group>
);

const Stempel = ({ p, r }: { p: V3; r?: V3 }) => (
  <group position={p} rotation={r}>
    <Blok p={[0, 0.1, 0]} s={[0.4, 0.2, 0.3]} c="#B3231B" />
    <Blok p={[0, 0.3, 0]} s={[0.1, 0.25, 0.1]} c="#2A1E16" />
    <Blok p={[0, 0.45, 0]} s={[0.22, 0.12, 0.22]} c="#2A1E16" />
  </group>
);

const Boekenkast = ({ x, z = -3 }: { x: number; z?: number }) => (
  <group position={[x, 0, z]}>
    <Blok p={[0, 2.4, 0]} s={[2.6, 4.8, 0.5]} c="#3A271A" />
    {[0.9, 2.1, 3.3, 4.2].map((y) => <Blok key={y} p={[0, y, 0.2]} s={[2.2, 0.14, 0.4]} c="#6A4A30" />)}
    {[0.4, 1.6, 2.8, 3.7].map((y) => <Blok key={`b${y}`} p={[0, y + 0.3, 0.18]} s={[2.0, 0.5, 0.3]} c={['#7A2A22', '#2A4A6A', '#5A6A3A', '#8A6A2A'][Math.round(y * 3) % 4]} />)}
  </group>
);

/* ---------- vier openingen ---------- */

/** A: station Jersey City, koud staalblauw, lage camera omhoog, locomotief achter je, een man trekt een jongeman terug van de rails. */
export const LincolnOpeningA = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [0.6, 1.4, 6.8] : [0.9, 0.9, 7.8, 0.6, 1.2, 6.8]} kijk={[0.5, omslag ? 3.3 : 3.0, 0]} hemel="grijs" licht="dag" grond="#DDE5EE" scherpte={omslag ? 3 : 2.2} mist={[14, 70]}>
    <Blok p={[0, 0.04, -3.6]} s={[40, 0.08, 1.4]} c="#2A2824" />
    <Blok p={[0, 0.09, -4.4]} s={[40, 0.06, 0.1]} c="#8A8A90" />
    <Blok p={[0, 0.09, -5.4]} s={[40, 0.06, 0.1]} c="#8A8A90" />
    <Locomotief position={[-0.4, 0, -4.9]} />
    <Blok p={[-7.4, 1.2, -4.9]} s={[5.4, 2.4, 2.2]} c="#6A2A22" />
    <Blok p={[0, 4.4, -7.4]} s={[30, 0.4, 3]} c="#4A4A52" />
    {[-3.2, 3.6].map((x) => <Blok key={x} p={[x, 2.2, -2.4]} s={[0.25, 4.4, 0.25]} c="#3A3A40" />)}
    <Blok p={[0, 4.5, -2.4]} s={[12, 0.3, 1.2]} c="#4A4A52" />
    <Lantaarn p={[-2.6, 0, -1.9]} />
    <Lantaarn p={[3.0, 0, -1.7]} />
    <Figuur kleding={ROBERT} haar="kort" position={[-1.0, 0, -3.1]} rotation={[-0.32, 0.3, 0]} pose={{ hoofd: [0.1, 0, 0], armR: { schouder: [-0.4, 0, -0.9], elleboog: [0, -0.3] }, armL: { schouder: [-0.4, 0, 0.9], elleboog: [0, -0.3] } }} />
    <Figuur kleding={EDWIN} haar="kort" hoofddeksel={null} position={[-0.7, 0, -2.0]} rotation={[0, Math.PI + 0.4, 0]} pose={{ armR: wijs(1.3), armL: { schouder: [-0.2, 0, 0.2] } }} />
    <Lincoln position={[0.9, 0, 0.7]} rotation={[0, -0.08, 0]} pose={{ hoofd: [-0.04, 0, 0], armR: { schouder: [-0.1, 0, -0.1], elleboog: [0, -0.2] } }} />
  </Plek>
);

/** B: werkplaats 1849, warm amber, camera van rechts op ooghoogte, houten model stoomboot met luchtkamers en octrooi. */
const ModelBoot = ({ lift = 0 }: { lift?: number }) => (
  <group position={[0, lift, 0]}>
    <Blok p={[0, 0.1, 0]} s={[1.0, 0.2, 0.34]} c="#8A5A32" />
    <Blok p={[-0.1, 0.28, 0]} s={[0.5, 0.2, 0.28]} c="#F2EAD6" />
    <Blok p={[0.18, 0.46, 0]} s={[0.07, 0.3, 0.07]} c="#2A2A30" />
    {[-0.19, 0.19].map((z) => <Blok key={z} p={[0, 0.06, z]} s={[0.8, 0.14, 0.1]} c="#E8E2D2" />)}
  </group>
);

export const LincolnOpeningB = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [1.7, 2.2, 5.6] : [2.6, 1.9, 7.0, 1.9, 2.0, 5.6]} kijk={[-0.1, omslag ? 3.1 : 2.7, 0]} hemel="binnen" licht="binnen" zonder scherpte={omslag ? 3 : 2.4} mist={[14, 60]}>
    <Vloer kleur="#8A6238" />
    <Muur z={-3.0} kleur="#9A6A3A" />
    <Raam p={[-2.6, 3.0, -2.75]} s={[1.8, 2.6]} c="#FFE2A0" />
    <Blok p={[-1.6, 0.5, -2.6]} s={[3.0, 1.0, 0.7]} c="#6A4426" />
    {[-0.6, 0.1, 0.8, 1.5].map((x, i) => <Blok key={x} p={[x + 1.4, 3.3, -2.8]} s={[0.12, 1.1 - i * 0.12, 0.05]} c="#CFCAC0" metal={0.6} rough={0.3} />)}
    <Blok p={[2.4, 0.5, -2.4]} s={[1.3, 1.0, 1.0]} c="#5A3A22" />
    <Blok p={[0, 0.98, 1.0]} s={[4.2, 0.14, 1.6]} c="#8E5C30" rough={0.6} />
    {[-1.9, 1.9].map((x) => <Blok key={x} p={[x, 0.45, 1.0]} s={[0.2, 0.9, 1.4]} c="#6A4426" />)}
    <group position={[-0.3, 1.05, 1.2]} scale={1.5}><ModelBoot /></group>
    <TekstVlak regels={['PATENT', 'No. 6,469']} b={0.9} h={1.15} achter="#F2EAD6" voor="#2A1E16" fontPx={86} position={[1.2, 1.1, 1.4]} rotation={[-1.2, 0.1, 0]} />
    {[-1.2, 0, 1.4].map((x, i) => <Blok key={x} p={[x, 0.07, 3.1 + i * 0.3]} s={[0.5, 0.02, 0.4]} c="#D9B778" r={[0, i, 0]} />)}
    <pointLight position={[-1.5, 4.0, 3]} intensity={18} distance={12} color="#FFC070" />
    <pointLight position={[2.0, 3.0, 5]} intensity={8} distance={10} color="#FFE0B0" />
    <Lincoln baard={0} hoed position={[0.2, 0, -0.5]} rotation={[0, -0.12, 0]} pose={{ hoofd: [-0.03, -0.1, 0], mond: 'lach', armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.5, 0, 0.3], elleboog: [-0.5, 0] } }} />
  </Plek>
);

/** C: Gettysburg 1863, gouden herfstuur, hoge camera, podium met Everett (enorme rol) en Lincoln (één klein papier). */
export const LincolnOpeningC = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [-0.3, 4.2, 6.3] : [-1.0, 3.8, 8.4, -0.3, 3.4, 7.2]} kijk={[0.3, omslag ? 3.85 : 3.75, 0]} hemel="dag" licht="dag" grond="#A8A04A" scherpte={omslag ? 3 : 2.3} mist={[20, 90]}>
    <Heuvels kleur="#8A6A3A" z={-34} />
    {[-9, -6.2, 6, 8.5, 11].map((x, i) => <Boom key={x} position={[x, 0, -7 - (i % 3) * 2.2]} schaal={1.5 + (i % 2) * 0.4} kleur={['#C9742A', '#D9A12E', '#B8481F'][i % 3]} />)}
    <Blok p={[0, 0.4, -0.2]} s={[9, 0.8, 4.4]} c="#8A6A44" rough={0.9} />
    <Blok p={[0, 0.85, 1.9]} s={[9, 0.12, 0.2]} c="#6A4A2C" />
    <Blok p={[0.3, 1.35, 0.9]} s={[1.2, 1.1, 0.7]} c="#6A4A2C" />
    <Blok p={[0.3, 1.93, 0.86]} s={[1.3, 0.06, 0.8]} c="#7A5A38" r={[-0.25, 0, 0]} />
    <Blok p={[4.2, 3.2, -1.6]} s={[0.12, 5.2, 0.12]} c="#B8B2A4" />
    <Banier position={[4.8, 4.9, -1.6]} kleur="#C02A2A" t={0.3} />
    <Blok p={[-4.2, 3.2, -1.6]} s={[0.12, 5.2, 0.12]} c="#B8B2A4" />
    <Banier position={[-3.6, 4.9, -1.6]} kleur="#2A4A9A" t={1.1} />
    <Blok p={[-2.6, 0.95, 0.4]} s={[1.0, 0.1, 1.0]} c="#7A5A38" />
    <Figuur kleding={EVERETT} haar="grijs" hoofddeksel={null} position={[-1.9, 0.8, 0.3]} rotation={[0, 0.15, 0]} pose={{ hoofd: [0, 0.1, 0], mond: 'open', armR: wijs(0.9), armL: { schouder: [-0.5, 0, 0.5], elleboog: [-0.6, 0] } }} levend inHand={<Blok p={[0.05, -1.0, 0.1]} s={[0.55, 2.2, 0.03]} c="#F6F0DC" />} />
    <Lincoln position={[0.3, 0.8, 0.0]} rotation={[0, -0.05, 0]} pose={{ hoofd: [0.0, 0.05, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.7, 0] } }} inHand={<Blok p={[0, -0.02, 0.06]} s={[0.22, 0.02, 0.3]} c="#FFFFFF" rough={0.4} />} />
  </Plek>
);

/** D: donker bureau, bordeaux en zwart met één groene lamp, celdeur achter je, HABEAS CORPUS-stempel op een bevel. */
export const LincolnOpeningD = ({ omslag = false }: { omslag?: boolean }) => (
  <Plek cam={omslag ? [-0.3, 1.9, 5.8] : [-0.9, 1.7, 7.0, -0.3, 1.9, 5.8]} kijk={[0.1, omslag ? 3.0 : 2.7, 0]} hemel="nacht" licht="nacht" zonder scherpte={omslag ? 3 : 2.6} mist={[12, 55]}>
    <Vloer kleur="#201418" />
    <Muur z={-3.2} kleur="#3A1A20" />
    <Blok p={[1.8, 1.7, -2.9]} s={[2.0, 3.4, 0.2]} c="#14100E" />
    {[-0.75, -0.4, -0.05, 0.3, 0.65].map((x) => <Blok key={x} p={[1.8 + x, 1.9, -2.76]} s={[0.07, 2.6, 0.07]} c="#6A6E76" metal={0.7} rough={0.35} />)}
    {[0.6, 1.5, 2.6].map((y) => <Blok key={y} p={[1.8, y, -2.74]} s={[2.0, 0.08, 0.08]} c="#6A6E76" metal={0.7} rough={0.35} />)}
    <Blok p={[0.9, 1.7, -2.8]} s={[0.1, 0.3, 0.1]} c="#B8923A" metal={0.7} />
    <Blok p={[0, 0.95, 1.1]} s={[4.4, 0.14, 1.8]} c="#3A2418" rough={0.5} />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.1]} s={[0.2, 0.9, 1.6]} c="#2A1A12" />)}
    <TekstVlak regels={['ORDER', 'HABEAS', 'CORPUS', 'SUSPENDED']} b={0.9} h={1.2} achter="#E9DEBE" voor="#2A1A12" fontPx={64} position={[-0.7, 1.05, 1.2]} rotation={[-1.45, 0.05, 0]} />
    <Stempel p={[-0.2, 1.05, 1.1]} />
    <Blok p={[1.2, 1.15, 0.9]} s={[0.1, 0.4, 0.1]} c="#1F5A3A" />
    <Blok p={[1.2, 1.5, 0.9]} s={[0.5, 0.3, 0.36]} c="#1F7A4A" emissive="#17603A" />
    <pointLight position={[1.2, 2.2, 1.4]} intensity={20} distance={9} color="#FFD590" />
    <pointLight position={[-1.2, 3.6, 4.5]} intensity={9} distance={11} color="#FFB898" />
    <Lincoln position={[-0.2, 0, -0.6]} pose={{ hoofd: [-0.03, 0, 0], armR: { schouder: [-0.62, 0, -0.1], elleboog: [-0.1, 0] }, armL: { schouder: [-0.62, 0, 0.1], elleboog: [0.1, 0] } }} />
  </Plek>
);

/* ---------- body-scènes ---------- */

/** Geboren in een blokhut in Kentucky: jongen met een boek voor de hut. */
export const S_Hut = () => (
  <Plek cam={[1.0, 1.7, 9.4, 0.4, 1.9, 8.2]} kijk={[0, 1.7, 0]} hemel="dag" grond="#7E8A52" mist={[16, 90]}>
    <Heuvels kleur="#6A7A4A" z={-30} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Blok key={i} p={[0, 0.2 + i * 0.4, -1.6]} s={[3.8 - (i > 4 ? 0.8 : 0), 0.36, 2.6]} c={i % 2 ? '#7A5230' : '#8A6038'} rough={1} />)}
    <Blok p={[0, 3.2, -1.6]} s={[4.2, 0.2, 3.0]} c="#5A3E24" r={[0, 0, 0.0]} />
    <Blok p={[0, 3.45, -1.6]} s={[3.0, 0.3, 2.8]} c="#4E3520" />
    <Blok p={[1.6, 2.6, -2.4]} s={[0.7, 3.4, 0.7]} c="#8A8478" />
    <Blok p={[-0.2, 0.9, -0.28]} s={[0.9, 1.8, 0.1]} c="#3A2614" />
    <Blok p={[1.1, 1.5, -0.28]} s={[0.6, 0.6, 0.1]} c="#2A2018" />
    <Boom position={[-4.5, 0, -4]} schaal={1.6} />
    <Figuur kleding={JONGEN} haar="kort" hoofddeksel={null} position={[0.8, 0, 1.9]} scale={0.7} rotation={[0, -0.15, 0]} pose={{ hoofd: [0.3, 0, 0], mond: 'lach', armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.9, 0] }, armL: { schouder: [-0.9, 0, 0.1], elleboog: [0.9, 0] } }} levend inHand={<Blok p={[-0.1, -0.02, 0.1]} s={[0.3, 0.05, 0.4]} c="#7A2A22" />} />
  </Plek>
);

/** 1860: een meisje schrijft "grow a beard"; de baard groeit tijdens de scène. */
export const S_Baard = () => {
  const f = useCurrentFrame();
  return (
    <Plek cam={[0.9, 2.3, 8.6, 0.3, 2.2, 7.4]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
      <Vloer kleur="#6A4A30" />
      <Muur z={-3.2} kleur="#6A4A3A" />
      <Raam p={[-2.4, 3.2, -2.95]} s={[1.6, 2.4]} c="#BCD2E8" />
      <Blok p={[2.2, 1.0, 0.3]} s={[1.6, 0.12, 1.0]} c="#5A3A22" />
      <Blok p={[2.2, 0.5, 0.3]} s={[1.4, 1.0, 0.1]} c="#4A2E1A" />
      <Figuur kleding={MEISJE} haar="lang" hoofddeksel={null} position={[2.0, 0, 1.2]} scale={0.7} rotation={[0, -0.4, 0]} pose={{ hoofd: [0.1, 0, 0], mond: 'lach' }} levend />
      <TekstVlak regels={['GROW A', 'BEARD']} b={0.62} h={0.55} achter="#F6F0DC" voor="#2A1E16" fontPx={110} position={[-0.7, 1.9, 1.6]} rotation={[0, 0.25, 0.04]} />
      <pointLight position={[0, 4.5, 3]} intensity={12} distance={12} color="#FFE2B8" />
      <Lincoln baard={ease(f, 12, 80, 0, 1)} hoed={false} position={[0.3, 0, -0.4]} pose={{ hoofd: [0.12, -0.12, 0], mond: 'lach', armR: { schouder: [-0.5, 0, -0.1], elleboog: [-0.5, 0] } }} />
    </Plek>
  );
};

/** Gekozen in 1860: Lincoln voor een banier, juichende menigte met hoeden. */
export const S_Verkiezing = () => (
  <Plek cam={[-0.8, 2.2, 9.6, -0.2, 2.3, 8.2]} kijk={[0, 2.2, 0]} hemel="dag" grond="#8A9070" mist={[18, 90]}>
    <Blok p={[0, 3.0, -3.4]} s={[12, 6, 0.5]} c="#C8B890" rough={1} />
    <TekstVlak regels={['LINCOLN', '1860']} b={3.0} h={1.2} achter="#1F3A8A" voor="#F4F1EA" fontPx={92} position={[0, 4.6, -3.1]} />
    <Blok p={[0, 3.9, -3.14]} s={[3.2, 0.14, 0.04]} c="#C02A2A" />
    {[-4.6, 4.6].map((x, i) => <Banier key={x} position={[x, 3.4, -2.8]} kleur={i ? '#2A4A9A' : '#C02A2A'} t={i} />)}
    <group position={[0, 0, 6.6]} rotation={[0, Math.PI, 0]}>
      <Menigte n={10} z={0} x0={-5.6} t={0.2} juich />
      <Menigte n={8} z={1.6} x0={-4.4} t={0.8} juich />
    </group>
    <Lincoln position={[0, 0, 0]} pose={{ hoofd: [-0.03, 0, 0], mond: 'lach', armR: { schouder: [0, 0, 2.5], elleboog: [0, 0] }, armL: { schouder: [-0.3, 0, 0.3], elleboog: [0, -0.3] } }} inHand={<Blok p={[0, -0.04, 0.0]} s={[0.1, 0.1, 0.1]} c="#E0B393" />} />
  </Plek>
);

/** 1863: Lincoln tekent de Emancipatieproclamatie. */
export const S_Emancipatie = () => (
  <Plek cam={[-1.0, 2.4, 7.8, -0.4, 2.3, 6.4]} kijk={[0, 1.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#5A4430" />
    <Muur z={-3.2} kleur="#4A5A6A" />
    <Raam p={[-2.6, 3.4, -2.95]} s={[1.5, 2.6]} c="#F2E2B0" />
    <Banier position={[2.8, 2.2, -2.6]} kleur="#2A4A9A" t={0.5} />
    <Blok p={[0, 0.95, 1.2]} s={[4.6, 0.14, 1.9]} c="#5A3A22" rough={0.5} />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 1.7]} c="#4A2E1A" />)}
    <TekstVlak regels={['EMANCIPATION', 'PROCLAMATION', '1 JAN 1863']} b={1.1} h={0.95} achter="#F2EAD6" voor="#2A1E16" fontPx={60} position={[0.0, 1.14, 1.0]} rotation={[-1.2, 0, 0]} />
    <Blok p={[1.4, 1.1, 1.3]} s={[0.3, 0.2, 0.3]} c="#1A1A1E" />
    <Blok p={[1.4, 1.35, 1.3]} s={[0.04, 0.4, 0.04]} c="#EDE6D2" r={[0, 0, 0.3]} />
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFE6C0" />
    <Lincoln position={[0, 0, -0.5]} pose={{ hoofd: [0.3, 0, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.9, 0, 0.2], elleboog: [0.2, 0] } }} inHand={<Blok p={[0, -0.05, 0.08]} s={[0.04, 0.3, 0.04]} c="#EDE6D2" r={[0.6, 0, 0]} />} />
  </Plek>
);

/** 9 april 1865: telegram "LEE SURRENDERS", Lincoln opgelucht. */
export const S_Telegram = () => (
  <Plek cam={[0.8, 2.3, 8.0, 0.2, 2.2, 6.8]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#6A4A30" />
    <Muur z={-3.2} kleur="#6A7A62" />
    <Raam p={[2.4, 3.4, -2.95]} s={[1.6, 2.4]} c="#FFE8B8" />
    <Blok p={[0, 0.95, 1.2]} s={[4.2, 0.14, 1.6]} c="#5A3A22" />
    {[-1.9, 1.9].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 1.4]} c="#4A2E1A" />)}
    <Blok p={[-1.2, 1.1, 1.3]} s={[0.7, 0.2, 0.5]} c="#2A2A30" />
    <Blok p={[-1.2, 1.25, 1.3]} s={[0.1, 0.12, 0.3]} c="#C9A646" metal={0.6} />
    <TekstVlak regels={['LEE', 'SURRENDERS']} b={0.95} h={0.7} achter="#F2EAD6" voor="#2A1E16" fontPx={70} position={[0.7, 1.12, 1.0]} rotation={[-1.2, 0, 0]} />
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFE6C0" />
    <Lincoln position={[0, 0, -0.5]} pose={{ hoofd: [0.14, 0, 0], mond: 'lach', armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.5, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.2, 0] } }} />
  </Plek>
);

/** Ford's Theatre van buiten, nacht. Niets van de aanslag in beeld. */
export const S_Theater = () => (
  <Plek cam={[0.8, 2.0, 11.0, 0.2, 2.6, 9.6]} kijk={[0, 2.8, 0]} hemel="nacht" licht="nacht" grond="#2A2420" mist={[14, 70]}>
    <Blok p={[0, 4.4, -3.6]} s={[10, 8.8, 1.6]} c="#7A3A2A" rough={1} />
    {[-3.6, -1.2, 1.2, 3.6].flatMap((x) => [2.2, 5.8].map((y) => <Raam key={`${x}${y}`} p={[x, y, -2.75]} s={[1.0, 1.8]} c="#FFD88A" />))}
    <Blok p={[0, 8.9, -3.6]} s={[10.4, 0.5, 1.9]} c="#4A2A20" />
    <TekstVlak regels={["FORD'S THEATRE"]} b={4.2} h={0.8} achter="#14100E" voor="#F2D58A" fontPx={44} position={[0, 4.1, -2.6]} />
    <Blok p={[0, 1.0, -2.7]} s={[1.6, 2.0, 0.3]} c="#2A1A12" />
    <Lantaarn p={[-2.2, 0, -1.8]} />
    <Lantaarn p={[2.4, 0, -1.8]} />
    <pointLight position={[0, 3.0, 4]} intensity={14} distance={12} color="#FFD8A0" />
    <Lincoln position={[0.2, 0, -0.2]} rotation={[0, 0.25, 0]} pose={{ hoofd: [0, -0.15, 0], armR: { schouder: [-0.15, 0, -0.1], elleboog: [0, -0.3] } }} />
  </Plek>
);

/** Het huis aan de overkant bij het ochtendgloren: één verlicht raam, een stille menigte. */
export const S_Huis = () => (
  <Plek cam={[-0.6, 2.6, 12.0, 0, 3.2, 10.4]} kijk={[0, 3.2, 0]} hemel="schemer" grond="#4A4640" mist={[16, 90]}>
    <Blok p={[0, 3.6, -3]} s={[3.6, 7.2, 3.0]} c="#7A3E2E" rough={1} />
    <Blok p={[-3.9, 3.0, -3]} s={[4.2, 6.0, 3.0]} c="#6A4A3A" rough={1} />
    <Blok p={[3.9, 3.4, -3]} s={[4.2, 6.8, 3.0]} c="#7A5A44" rough={1} />
    {[1.4, 3.4, 5.4].flatMap((y) => [-0.9, 0.9].map((x) => <Raam key={`${x}${y}`} p={[x, y, -1.45]} s={[0.8, 1.2]} c={y === 3.4 && x > 0 ? '#FFD88A' : '#2A3040'} />))}
    <Blok p={[0, 0.8, -1.4]} s={[1.0, 1.6, 0.2]} c="#2A1A12" />
    <Blok p={[0, 0.2, -0.6]} s={[2.0, 0.4, 1.2]} c="#8A8478" />
    <pointLight position={[1.0, 3.4, 0]} intensity={8} distance={7} color="#FFD890" />
    <group position={[0, 0, 7.6]} rotation={[0, Math.PI, 0]}>
      <Menigte n={9} z={0} x0={-4.6} t={0} />
      <Menigte n={7} z={1.6} x0={-3.4} t={0.7} />
    </group>
  </Plek>
);

/** Begrafenistrein: zwart gedrapeerde locomotief, mensen langs de rails, vlag halfstok. */
export const S_Zug = () => {
  const f = useCurrentFrame();
  const x = ease(f, 0, 140, 7, -7);
  return (
    <Plek cam={[0.0, 2.6, 20.0, 0, 2.6, 18.4]} kijk={[0, 2.4, 0]} hemel="schemer" grond="#7A7E58" mist={[20, 120]}>
      <Heuvels kleur="#6A7050" z={-40} />
      <Blok p={[0, 0.06, -2.0]} s={[60, 0.1, 0.1]} c="#6A6A70" />
      <Blok p={[0, 0.06, 0.2]} s={[60, 0.1, 0.1]} c="#6A6A70" />
      <Blok p={[0, 0.02, -0.9]} s={[60, 0.04, 2.6]} c="#4A4238" />
      <group position={[x, 0, -0.9]} rotation={[0, Math.PI, 0]}>
        <Locomotief position={[0, 0, 0]} kleur="#0C0C10" rood="#2A2A30" />
        <Blok p={[-6.6, 1.5, 0]} s={[5.4, 2.6, 2.1]} c="#101014" />
        <Blok p={[-6.6, 2.9, 0]} s={[5.6, 0.16, 2.3]} c="#2A2A30" />
        <Blok p={[-6.6, 1.6, 1.07]} s={[4.6, 0.2, 0.04]} c="#C9A646" />
        <Blok p={[-6.6, 1.6, -1.07]} s={[4.6, 0.2, 0.04]} c="#C9A646" />
        <Blok p={[0.4, 2.0, 1.0]} s={[2.4, 0.9, 0.04]} c="#0C0C10" />
        <Blok p={[-2.2, 4.0, 0]} s={[0.08, 1.6, 0.08]} c="#B8B2A4" />
        <Blok p={[-2.0, 4.4, 0]} s={[0.8, 0.5, 0.04]} c="#2A4A9A" />
      </group>
      <group position={[0, 0, 7.0]} rotation={[0, Math.PI, 0]}>
        <Menigte n={11} z={0} x0={-6.4} t={0} />
      </group>
    </Plek>
  );
};

/** Lincoln Memorial: brons op sokkel tussen zuilen. */
export const S_Rang = () => (
  <Plek cam={[0.6, 2.6, 13.8, 0.2, 2.8, 12.2]} kijk={[0, 3.2, 0]} hemel="dag" grond="#9A9A90" mist={[22, 120]}>
    <Blok p={[0, 5.5, -5]} s={[16, 11, 0.8]} c="#D8D4C6" rough={1} />
    {[-5.2, -2.6, 2.6, 5.2].map((x) => <Zuil key={x} position={[x, 0, -2.4]} h={9} kleur="#EDE8DA" />)}
    <Blok p={[0, 9.4, -2.4]} s={[14, 0.9, 1.4]} c="#E4DFD0" />
    <Blok p={[0, 0.2, 1.0]} s={[12, 0.4, 6]} c="#C9C5B8" />
    <Sokkel position={[0, 0.4, 0]} h={1.4} />
    <Lincoln o={BRONS} hoed baard={1} position={[0, 1.8, 0]} scale={1.3} pose={{ hoofd: [0, 0, 0] }} />
  </Plek>
);

/** 1909: de brief van Robert; links een affiche van Edwin Booth als Hamlet. */
export const S_Robert = () => (
  <Plek cam={[0.4, 2.4, 8.4, 0, 2.3, 7.0]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#5A4430" />
    <Muur z={-3.2} kleur="#3E4A5C" />
    <TekstVlak regels={['EDWIN', 'BOOTH', 'as HAMLET']} b={1.5} h={2.2} achter="#E9DEBE" voor="#3A1A12" fontPx={84} position={[-1.1, 3.4, -2.9]} />
    <Blok p={[0.6, 0.95, 1.0]} s={[3.2, 0.14, 1.6]} c="#5A3A22" />
    {[-0.8, 1.9].map((x) => <Blok key={x} p={[x, 0.45, 1.0]} s={[0.2, 0.9, 1.4]} c="#4A2E1A" />)}
    <TekstVlak regels={['"A HAND', 'PULLED ME', 'BACK"']} b={0.6} h={0.6} achter="#F6F0DC" voor="#2A1E16" fontPx={80} position={[0.9, 1.1, 0.8]} rotation={[-1.2, 0, 0]} />
    <pointLight position={[0, 4.4, 3]} intensity={12} distance={12} color="#FFE2B8" />
    <Figuur kleding={{ ...ROBERT, haar: '#B9B4AA' }} haar="grijs" hoofddeksel={null} position={[0.3, 0, -0.3]} pose={{ hoofd: [0.3, 0, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.2, 0] } }} levend />
  </Plek>
);

/** Edwin Booth, getroffen door wat zijn broer deed (hoofd gebogen, krant). */
export const S_Edwin = () => (
  <Plek cam={[0.0, 2.2, 8.2, 0, 2.2, 6.8]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#3A2A28" />
    <Muur z={-3.4} kleur="#5A1E26" />
    {[-2.6, 2.6].map((x) => <Blok key={x} p={[x, 3.5, -3.1]} s={[1.6, 7, 0.4]} c="#7A1E2A" />)}
    <Blok p={[0, 6.4, -3.1]} s={[7.6, 1.2, 0.4]} c="#6A1822" />
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFD0A0" />
    <Figuur kleding={EDWIN} haar="kort" hoofddeksel={null} position={[0, 0, -0.2]} pose={{ hoofd: [0.35, 0, 0], wenk: -0.7, mond: 'dicht', armR: { schouder: [-0.8, 0, -0.2], elleboog: [-0.8, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.8, 0] } }} levend />
  </Plek>
);

/** Boot op een zandbank, de luchtkamers tillen hem omhoog (animatie). */
export const S_Boot = () => {
  const f = useCurrentFrame();
  const lift = ease(f, 12, 90, 0, 0.55);
  return (
    <Plek cam={[0.6, 2.2, 19.0, 0.2, 1.9, 17.6]} kijk={[0, 1.6, 0]} hemel="dag" grond="#C8B078" mist={[20, 110]}>
      <Blok p={[0, -0.1, -6]} s={[60, 0.3, 24]} c="#5A8AA8" rough={0.4} />
      <Blok p={[0.6, 0.06, -3.4]} s={[7, 0.3, 2.8]} c="#C8B078" rough={1} />
      <Blok p={[-4, 0.06, -3.2]} s={[4, 0.2, 2]} c="#C8B078" rough={1} />
      <group position={[0, 0.4 + lift, -3.4]} rotation={[0, 0, 0.1 - lift * 0.14]}>
        <Blok p={[0, 0.3, 0]} s={[5.0, 0.8, 1.8]} c="#F2EAD6" />
        <Blok p={[-0.3, 1.1, 0]} s={[3.0, 0.8, 1.5]} c="#F2EAD6" />
        <Blok p={[-0.3, 1.6, 0]} s={[3.2, 0.14, 1.7]} c="#9A2A22" />
        {[0.8, 1.6].map((x) => <Blok key={x} p={[x, 2.2, 0]} s={[0.3, 1.2, 0.3]} c="#1A1A1E" />)}
        <Blok p={[-2.2, 0.6, 1.1]} s={[0.4, 1.3, 0.3]} c="#9A2A22" />
        {[-1, 1].map((z) => (
          <mesh key={z} position={[0.4, -0.2, z * 1.05]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 3.4, 14]} />
            <meshStandardMaterial color="#E8E2D2" roughness={0.6} />
          </mesh>
        ))}
      </group>
      <Lincoln baard={0} position={[2.6, 0, 2.2]} rotation={[0, -0.5, 0]} pose={{ hoofd: [0, -0.3, 0], mond: 'lach', armR: wijs(1.2) }} />
    </Plek>
  );
};

/** Het octrooi: bureau van het octrooibureau met het papier en een zegel. */
export const S_Octrooi = () => (
  <Plek cam={[-0.6, 2.4, 8.0, 0, 2.3, 6.6]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#6A4A30" />
    <Muur z={-3.2} kleur="#4A5A52" />
    <Boekenkast x={-3.4} />
    <Blok p={[0, 0.95, 1.2]} s={[4.4, 0.14, 1.8]} c="#5A3A22" />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 1.6]} c="#4A2E1A" />)}
    <TekstVlak regels={['PATENT 6,469', 'BUOYING VESSELS', 'OVER SHOALS']} b={1.1} h={0.9} achter="#F2EAD6" voor="#2A1E16" fontPx={50} position={[0.5, 1.12, 0.9]} rotation={[-1.2, 0, 0]} />
    <Blok p={[1.1, 1.06, 1.9]} s={[0.3, 0.05, 0.3]} c="#B3231B" />
    <group position={[-1.3, 1.02, 1.4]}><ModelBoot /></group>
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFE6C0" />
    <Lincoln baard={0} position={[0.2, 0, -0.5]} pose={{ hoofd: [0.15, 0, 0], mond: 'lach', armR: { schouder: [-0.9, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.2, 0] } }} />
  </Plek>
);

/** 1858: Lincoln (lang) en Douglas (klein) op het debatpodium. */
export const S_Debat = () => (
  <Plek cam={[0.0, 2.2, 10.4, 0, 2.2, 9.0]} kijk={[0, 2.0, 0]} hemel="dag" grond="#8A9A5A" mist={[18, 100]}>
    <Heuvels kleur="#6A7A4A" z={-30} />
    <Blok p={[0, 0.4, -0.2]} s={[8, 0.8, 3.4]} c="#8A6A44" />
    <TekstVlak regels={['DOUGLAS']} b={1.5} h={0.5} achter="#2A4A8A" voor="#F4F1EA" fontPx={100} position={[-1.3, 4.0, -1.6]} />
    <TekstVlak regels={['LINCOLN']} b={1.5} h={0.5} achter="#B02A22" voor="#F4F1EA" fontPx={100} position={[1.3, 4.4, -1.6]} />
    
    <group position={[0, 0, 5.8]} rotation={[0, Math.PI, 0]}><Menigte n={9} z={0} x0={-5} t={0.3} /></group>
    <Figuur kleding={DOUGLAS} haar="kort" hoofddeksel={null} position={[-1.0, 0.8, 0]} scale={0.82} rotation={[0, 0.3, 0]} pose={{ mond: 'open', armR: wijs(0.9) }} levend />
    <Lincoln position={[1.1, 0.8, 0]} rotation={[0, -0.3, 0]} pose={{ hoofd: [0, -0.1, 0], armR: { schouder: [-0.3, 0, -0.1], elleboog: [0, -0.3] } }} />
  </Plek>
);

/** C: Everett met een enorme rol, Lincoln in de verte; podium. */
export const S_Everett = () => (
  <Plek cam={[-0.6, 3.2, 10.8, -0.2, 3.0, 9.4]} kijk={[0, 2.4, 0]} hemel="dag" licht="dag" grond="#A8A04A" mist={[20, 90]}>
    <Heuvels kleur="#8A6A3A" z={-34} />
    {[-7, 6.4, 8.6].map((x, i) => <Boom key={x} position={[x, 0, -6 - i]} schaal={1.6} kleur={['#C9742A', '#D9A12E', '#B8481F'][i % 3]} />)}
    <Blok p={[0, 0.4, -0.2]} s={[8, 0.8, 3.4]} c="#8A6A44" />
    <Blok p={[0, 1.35, -0.4]} s={[1.2, 1.1, 0.7]} c="#6A4A2C" />
    <Figuur kleding={EVERETT} haar="grijs" hoofddeksel={null} position={[0, 0.8, 0.5]} pose={{ hoofd: [0, 0, 0], mond: 'open', armR: wijs(0.9), armL: { schouder: [-0.5, 0, 0.5], elleboog: [-0.6, 0] } }} levend inHand={<Blok p={[0.05, -1.0, 0.1]} s={[0.6, 2.3, 0.03]} c="#F6F0DC" />} />
    <Lincoln position={[2.6, 0.8, -0.4]} rotation={[0, -0.5, 0]} pose={{ hoofd: [0, -0.2, 0] }} />
    <Banier position={[-3.6, 3.8, -1.6]} kleur="#2A4A9A" t={0.8} />
  </Plek>
);

/** C: Lincoln alleen aan het woord, klein papier. */
export const S_Spreekt = () => (
  <Plek cam={[-0.6, 2.2, 8.0, -0.2, 2.3, 6.6]} kijk={[0, 2.3, 0]} hemel="dag" licht="dag" grond="#A8A04A" mist={[18, 90]}>
    <Heuvels kleur="#8A6A3A" z={-34} />
    {[-5, 5.4].map((x, i) => <Boom key={x} position={[x, 0, -6]} schaal={1.5} kleur={['#C9742A', '#D9A12E'][i]} />)}
    <Blok p={[0, 0.4, -0.2]} s={[8, 0.8, 3.4]} c="#8A6A44" />
    <Blok p={[0, 1.35, 0.9]} s={[1.2, 1.1, 0.7]} c="#6A4A2C" />
    <Blok p={[0, 1.93, 0.86]} s={[1.3, 0.06, 0.8]} c="#7A5A38" r={[-0.25, 0, 0]} />
    <Lincoln position={[0, 0.8, -0.2]} pose={{ hoofd: [0.1, 0, 0], mond: 'open', armR: { schouder: [-1.1, 0, -0.1], elleboog: [-0.8, 0] }, armL: { schouder: [-0.4, 0, 0.3], elleboog: [0, -0.2] } }} inHand={<Blok p={[0, -0.02, 0.06]} s={[0.22, 0.02, 0.3]} c="#FFFFFF" rough={0.4} />} />
  </Plek>
);

/** C: het veld vier maanden eerder, nu een begraafplaats; rijen witte stenen, geen mensen. */
export const S_Veld = () => (
  <Plek cam={[0.6, 2.4, 12.4, 0.2, 2.2, 11.0]} kijk={[0, 1.2, 0]} hemel="grijs" grond="#8A9A5A" mist={[18, 100]}>
    <Heuvels kleur="#6A7A4A" z={-34} />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 11 }, (_, k) => <Blok key={`${r}${k}`} p={[-6 + k * 1.2 + (r % 2) * 0.5, 0.25, -2 + r * 1.4]} s={[0.4, 0.5, 0.1]} c="#E8E4D8" />))}
    <Blok p={[-5.6, 1.0, -5]} s={[3, 2, 2.4]} c="#C8BC9A" />
    <Blok p={[4.8, 0.9, -5]} s={[3, 1.8, 2.4]} c="#C8BC9A" />
    <Lincoln hoed={false} position={[3.4, 0, 3.6]} rotation={[0, -0.6, 0]} pose={{ hoofd: [0.35, 0, 0] }} inHand={<HoedBlokken p={[0, -0.4, 0.2]} />} />
  </Plek>
);

/** C: Everetts brief aan Lincoln, "2 hours vs 2 minutes". */
export const S_Brief = () => (
  <Plek cam={[0.5, 2.4, 8.2, 0.1, 2.3, 6.8]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#5A4430" />
    <Muur z={-3.2} kleur="#4A5A6A" />
    <Boekenkast x={3.2} />
    <Blok p={[0, 0.95, 1.2]} s={[4.4, 0.14, 1.8]} c="#5A3A22" />
    {[-2.0, 2.0].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 1.6]} c="#4A2E1A" />)}
    <TekstVlak regels={['2 HOURS', 'vs', '2 MINUTES']} b={0.7} h={0.8} achter="#F6F0DC" voor="#2A1E16" fontPx={64} position={[0.5, 1.2, 1.2]} rotation={[-1.0, 0, 0]} />
    <pointLight position={[0, 4.4, 3]} intensity={12} distance={12} color="#FFE6C0" />
    <Lincoln position={[0, 0, -0.5]} pose={{ hoofd: [0.2, 0, 0], mond: 'lach', armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.5, 0] }, armL: { schouder: [-0.9, 0, 0.2], elleboog: [0.3, 0] } }} />
  </Plek>
);

/** D: kaart van Maryland en Washington, bevel om habeas corpus op te schorten. */
export const S_Bevel = () => (
  <Plek cam={[0.0, 3.2, 8.6, 0, 2.6, 7.0]} kijk={[0, 1.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#3A2A28" />
    <Muur z={-3.2} kleur="#4A2A2E" />
    <Blok p={[0, 0.95, 1.2]} s={[5.0, 0.14, 2.6]} c="#5A3A22" />
    {[-2.2, 2.2].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 2.2]} c="#4A2E1A" />)}
    <Blok p={[0, 1.04, 1.2]} s={[4.4, 0.04, 2.0]} c="#D9CBA0" />
    <TekstVlak regels={['WASHINGTON']} b={1.0} h={0.26} achter="#2A4A8A" voor="#F4F1EA" fontPx={54} position={[-0.7, 1.12, 1.2]} rotation={[-1.2, 0, 0]} />
    <TekstVlak regels={['BALTIMORE']} b={1.0} h={0.26} achter="#9A2A22" voor="#F4F1EA" fontPx={58} position={[0.8, 1.12, 0.9]} rotation={[-1.2, 0, 0]} />
    <Blok p={[0.05, 1.08, 1.0]} s={[1.4, 0.03, 0.06]} c="#B3231B" r={[0, 0.3, 0]} />
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFD8A8" />
    <Lincoln position={[0, 0, -0.5]} pose={{ hoofd: [0.2, 0, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.2, 0] } }} />
  </Plek>
);

/** D: gang met lege celdeuren (geen mensen, geen lijden). */
export const S_Cellen = () => (
  <Plek cam={[0.0, 2.2, 11.8, 0, 2.2, 10.4]} kijk={[0, 2.0, 0]} hemel="binnen" licht="nacht" zonder mist={[10, 50]}>
    <Vloer kleur="#26201E" />
    <Muur z={-3.0} kleur="#3A3A40" />
    {[-5.6, -2.8, 0, 2.8, 5.6].map((x, i) => (
      <group key={x} position={[x, 0, -2.6]}>
        <Blok p={[0, 1.7, 0]} s={[2.0, 3.4, 0.2]} c="#14100E" />
        {[-0.7, -0.35, 0, 0.35, 0.7].map((b) => <Blok key={b} p={[b, 1.8, 0.14]} s={[0.07, 2.6, 0.07]} c="#6A6E76" metal={0.7} rough={0.35} />)}
        <Blok p={[0, 1.8, 0.16]} s={[2.0, 0.08, 0.08]} c="#6A6E76" metal={0.7} />
        <Blok p={[0.7, 1.3, 0.18]} s={[0.12, 0.25, 0.08]} c="#B8923A" metal={0.7} />
        <TekstVlak regels={[String(i + 1)]} b={0.4} h={0.4} achter="#E9DEBE" voor="#2A1A12" fontPx={200} position={[0, 3.2, 0.12]} />
        <pointLight position={[0, 3.6, 1.2]} intensity={11} distance={6} color="#FFD590" />
      </group>
    ))}
  </Plek>
);

/** D: Taney achter de hoge rechtersbank, Lincoln draait zich half af. */
export const S_Taney = () => (
  <Plek cam={[0.4, 2.8, 10.4, 0.1, 2.9, 9.0]} kijk={[0, 2.6, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#3A3A3C" />
    <Muur z={-3.4} kleur="#4A4A52" />
    {[-3.4, -1.2, 1.2, 3.4].map((x) => <Zuil key={x} position={[x, 0, -3.0]} h={6} kleur="#CFC9BC" />)}
    <Blok p={[-0.6, 1.1, -1.0]} s={[4.4, 2.2, 1.2]} c="#4A2E1A" />
    <TekstVlak regels={['ONLY', 'CONGRESS']} b={1.5} h={0.8} achter="#F2EAD6" voor="#2A1E16" fontPx={80} position={[-0.6, 1.1, -0.38]} />
    <Figuur kleding={TANEY} haar="grijs" hoofddeksel={null} position={[-0.6, 2.2, -1.0]} pose={{ mond: 'dicht', wenk: 0.4, armR: wijs(0.6) }} levend />
    <pointLight position={[0, 5.4, 3]} intensity={14} distance={13} color="#FFE6C0" />
    <Lincoln position={[0.9, 0, 3.4]} rotation={[0, -2.7, 0]} pose={{ hoofd: [0, 0.2, 0] }} />
  </Plek>
);

/** D: het Capitool (koepel), met optioneel de banier van het 13e amendement en juichende menigte. */
export const S_Kapitool = ({ amend = false }: { amend?: boolean }) => (
  <Plek cam={[0.6, 2.2, 15.4, 0.2, 2.6, 13.8]} kijk={[0, 3.3, 0]} hemel="dag" grond="#9A9A8A" mist={[24, 130]}>
    <Blok p={[0, 3, -9]} s={[16, 6, 3]} c="#EDE8DA" rough={1} />
    <Blok p={[0, 6.4, -9]} s={[8, 1.6, 3]} c="#EDE8DA" />
    <mesh position={[0, 7.2, -9]} castShadow><cylinderGeometry args={[2.3, 2.5, 1.8, 20]} /><meshStandardMaterial color="#EDE8DA" roughness={0.9} /></mesh>
    <mesh position={[0, 8.2, -9]} castShadow><sphereGeometry args={[2.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#F4F0E4" roughness={0.8} /></mesh>
    <Blok p={[0, 10.8, -9]} s={[0.5, 1.4, 0.5]} c="#EDE8DA" />
    {[-5, -3, -1, 1, 3, 5].map((x) => <Zuil key={x} position={[x, 0, -7.2]} h={4} kleur="#F4F0E4" />)}
    {[0, 1, 2].map((i) => <Blok key={i} p={[0, 0.15 + i * 0.3, -6 + (2 - i) * 0.9]} s={[12 - i, 0.3, 1.2]} c="#D8D4C6" />)}
    {amend && <TekstVlak regels={['13TH AMENDMENT']} b={3.0} h={0.6} achter="#1F3A8A" voor="#F4F1EA" fontPx={44} position={[0, 4.4, -4.9]} />}
    {amend && (
      <group position={[0, 0, 11.0]} rotation={[0, Math.PI, 0]}><Menigte n={9} z={0} x0={-4.8} t={0.4} juich /></group>
    )}
    <Lincoln position={[0, 0, 5.0]} pose={{ hoofd: [0, 0, 0], armR: { schouder: [-0.2, 0, -0.1], elleboog: [0, -0.3] } }} />
  </Plek>
);

/** D: weegschaal HERO / TYRANT, Lincoln erachter. */
export const S_WeegschaalLi = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 18) * 0.07;
  return (
    <Plek cam={[0, 3.2, 11.6, 0, 3.0, 10.2]} kijk={[0, 2.9, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
      <Vloer kleur="#2E2A26" />
      <Muur z={-4} kleur="#3A2A2E" />
      <Blok p={[0, 2.3, -2.6]} s={[0.2, 4.6, 0.2]} c="#5A4A38" />
      <Blok p={[0, 0.1, -2.6]} s={[1.6, 0.2, 0.9]} c="#4A3A28" />
      <group position={[0, 4.4, -2.6]} rotation={[0, 0, tilt]}>
        <Blok p={[0, 0, 0]} s={[3.0, 0.12, 0.12]} c="#C9A646" metal={0.6} rough={0.3} />
        {[-1.4, 1.4].map((x, i) => (
          <group key={x} position={[x, 0, 0]} rotation={[0, 0, -tilt]}>
            <Blok p={[0, -0.6, 0]} s={[0.03, 1.2, 0.03]} c="#C9A646" />
            <Blok p={[0, -1.25, 0]} s={[1.2, 0.08, 0.7]} c="#C9A646" metal={0.6} rough={0.3} />
            <TekstVlak regels={[i ? 'TYRANT?' : 'HERO?']} b={1.1} h={0.42} achter={i ? '#6A1E22' : '#1F3A6A'} voor="#F4EDD8" fontPx={96} position={[0, -0.95, 0.1]} />
          </group>
        ))}
      </group>
      <Lincoln scale={1.35} position={[0, 0, -1.2]} pose={{ hoofd: [-0.02, 0, 0], armR: { schouder: [-0.2, 0, -0.1], elleboog: [0, -0.3] } }} />
      <pointLight position={[0, 4.6, 3]} intensity={14} distance={12} color="#FFE8C0" />
    </Plek>
  );
};

/* ---------- extra scènes voor de lange (85 s) Gettysburg-versie ---------- */

const KAARS = (x: number) => (
  <>
    <Blok p={[x, 1.2, 1.3]} s={[0.12, 0.3, 0.12]} c="#E8E2D2" />
    <Blok p={[x, 1.42, 1.3]} s={[0.07, 0.1, 0.07]} c="#FFD890" emissive="#FFC060" />
    <pointLight position={[x, 2.0, 2.0]} intensity={16} distance={9} color="#FFC878" />
  </>
);
const Tafel = ({ b = 3.8 }: { b?: number }) => (
  <>
    <Blok p={[0, 0.95, 1.2]} s={[b, 0.14, 1.6]} c="#5A3A22" />
    {[-(b / 2 - 0.2), b / 2 - 0.2].map((x) => <Blok key={x} p={[x, 0.45, 1.2]} s={[0.2, 0.9, 1.4]} c="#4A2E1A" />)}
  </>
);
const LiLees: Pose = { hoofd: [0.3, 0, 0], armR: { schouder: [-1.0, 0, -0.1], elleboog: [-0.6, 0] }, armL: { schouder: [-0.8, 0, 0.2], elleboog: [0.2, 0] } };

/** De avond ervoor: Lincoln herziet zijn toespraak in een bovenkamer, één lamp. */
export const S_Nacht = () => (
  <Plek cam={[0.6, 2.4, 8.0, 0.2, 2.3, 6.8]} kijk={[0, 2.0, 0]} hemel="nacht" licht="nacht" zonder mist={[12, 55]}>
    <Vloer kleur="#3A2A20" />
    <Muur z={-3.2} kleur="#4A3A34" />
    <Raam p={[-2.4, 3.2, -2.95]} s={[1.4, 2.4]} c="#1A2040" />
    <Tafel />
    {KAARS(1.0)}
    <TekstVlak regels={['FOUR SCORE', 'AND SEVEN']} b={0.8} h={0.6} achter="#F6F0DC" voor="#2A1E16" fontPx={64} position={[-0.3, 1.1, 1.5]} rotation={[-1.2, 0, 0]} />
    <Blok p={[-3.0, 0.5, -1.4]} s={[1.8, 1.0, 3.0]} c="#6A4A3A" />
    <Lincoln baard={1} hoed={false} position={[0, 0, -0.5]} pose={LiLees} />
  </Plek>
);

/** "Four score and seven years ago": Lincoln aan het podium, bord met de eerste woorden. */
export const S_Rede = () => (
  <Plek cam={[0.8, 2.2, 8.0, 0.3, 2.3, 6.6]} kijk={[0, 2.3, 0]} hemel="dag" licht="dag" grond="#A8A04A" mist={[18, 90]}>
    <Heuvels kleur="#8A6A3A" z={-34} />
    {[-5, 5.4].map((x, i) => <Boom key={x} position={[x, 0, -6]} schaal={1.5} kleur={['#C9742A', '#B8481F'][i]} />)}
    <Blok p={[0, 0.4, -0.2]} s={[8, 0.8, 3.4]} c="#8A6A44" />
    <TekstVlak regels={['FOUR SCORE', 'AND SEVEN', 'YEARS AGO']} b={1.6} h={1.3} achter="#1F3A8A" voor="#F4F1EA" fontPx={64} position={[-1.4, 2.5, -1.2]} />
    <Blok p={[0.6, 1.35, 0.9]} s={[1.2, 1.1, 0.7]} c="#6A4A2C" />
    <Lincoln position={[0.6, 0.8, -0.2]} rotation={[0, -0.15, 0]} pose={{ hoofd: [0.05, -0.1, 0], mond: 'open', armR: { schouder: [-1.1, 0, -0.1], elleboog: [-0.8, 0] } }} inHand={<Blok p={[0, -0.02, 0.06]} s={[0.22, 0.02, 0.3]} c="#FFFFFF" rough={0.4} />} />
  </Plek>
);

/** 1776: de Verklaring van Onafhankelijkheid op een ezel, Lincoln kijkt ernaar. */
export const S_1776 = () => (
  <Plek cam={[0.4, 2.4, 8.4, 0, 2.3, 7.0]} kijk={[0, 2.1, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#5A4430" />
    <Muur z={-3.2} kleur="#4A3A3E" />
    <Blok p={[-1.0, 1.4, 0.4]} s={[0.1, 2.8, 0.1]} c="#4A2E1A" r={[0, 0, 0.12]} />
    <Blok p={[-0.2, 1.4, 0.4]} s={[0.1, 2.8, 0.1]} c="#4A2E1A" r={[0, 0, -0.12]} />
    <TekstVlak regels={['1776', 'DECLARATION', 'OF INDEPENDENCE']} b={1.5} h={1.7} achter="#F2EAD6" voor="#2A1E16" fontPx={64} position={[-0.6, 2.2, 0.5]} />
    <pointLight position={[0, 4.4, 3]} intensity={14} distance={12} color="#FFE6C0" />
    <Lincoln position={[1.1, 0, -0.2]} rotation={[0, -0.5, 0]} pose={{ hoofd: [0, -0.5, 0], armR: wijs(1.0) }} />
  </Plek>
);

/** Het publiek in de herfst, vlaggen; alleen de menigte in beeld. */
export const S_Publiek = () => (
  <Plek cam={[0, 2.6, 4.0, 0, 2.4, 2.6]} kijk={[0, 1.8, -6]} hemel="dag" licht="dag" grond="#A8A04A" mist={[20, 100]}>
    <Heuvels kleur="#8A6A3A" z={-34} />
    {[-5, 6].map((x, i) => <Boom key={x} position={[x, 0, -12]} schaal={1.7} kleur={['#C9742A', '#D9A12E'][i]} />)}
    <Menigte n={7} z={-4} x0={-3.6} t={0} />
    <Menigte n={7} z={-6} x0={-3.9} t={0} />
    <Menigte n={7} z={-8} x0={-4.2} t={0} />
    <Blok p={[2.6, 2.6, -3]} s={[0.1, 5.2, 0.1]} c="#B8B2A4" />
    <Banier position={[3.2, 4.4, -3]} kleur="#C02A2A" t={0.5} />
  </Plek>
);

/** Een krant op het bureau: "silly and flat". */
export const S_Krant = () => (
  <Plek cam={[0.4, 2.4, 8.2, 0, 2.3, 6.8]} kijk={[0, 2.0, 0]} hemel="binnen" licht="binnen" zonder mist={[14, 60]}>
    <Vloer kleur="#5A4430" />
    <Muur z={-3.2} kleur="#4A5A4A" />
    <Tafel b={4.2} />
    <TekstVlak regels={['SILLY', 'AND FLAT']} b={0.9} h={0.8} achter="#E4DCC4" voor="#2A2A2A" fontPx={100} position={[0.6, 1.12, 1.0]} rotation={[-1.2, 0, 0]} />
    <pointLight position={[0, 4.4, 3]} intensity={12} distance={12} color="#FFE6C0" />
    <Lincoln position={[0, 0, -0.5]} pose={{ ...LiLees, hoofd: [0.25, 0, 0], wenk: -0.3 }} />
  </Plek>
);

/** Zelf wetten leren uit geleende boeken, bij kaarslicht. */
export const S_Boeken = () => (
  <Plek cam={[0.6, 2.4, 8.2, 0.2, 2.3, 6.8]} kijk={[0, 2.0, 0]} hemel="nacht" licht="nacht" zonder mist={[12, 55]}>
    <Vloer kleur="#3A2A20" />
    <Muur z={-3.2} kleur="#4A3A2E" />
    <Boekenkast x={-2.6} />
    <Tafel b={3.6} />
    {[0, 1, 2].map((i) => <Blok key={i} p={[-0.8, 1.06 + i * 0.12, 1.3]} s={[0.8, 0.1, 0.55]} c={['#7A2A22', '#2A4A6A', '#5A6A3A'][i]} r={[0, i * 0.2, 0]} />)}
    {KAARS(0.9)}
    <Lincoln baard={0} hoed={false} position={[0, 0, -0.5]} pose={LiLees} />
  </Plek>
);
