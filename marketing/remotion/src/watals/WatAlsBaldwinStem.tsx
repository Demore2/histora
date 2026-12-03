import { Banier, Camera, Daglicht, Grond, Heuvels, Leger, Lucht, Rots, Zon } from './Decor';
import { Blok, Figuur } from './Figuur';
import { useCurrentFrame } from 'remotion';
import { ease, FPS, Shot } from '../lang/basis';
import { RIDDER, S_Kameel } from '../lang/SaladinScenes';
import { BALDWIN_STEM_A } from './baldwin-stem-a';
import { BALDWIN_STEM_B } from './baldwin-stem-b';
import { BLAUW, BW, GOUD_VLAG, S_Blind, S_Charge, S_Knijpen, S_Kroning, S_Leraar, S_Ridders, S_Rijden, S_Saladin, S_Sterfbed, S_Valt } from './WatAlsBaldwin';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';

/**
 * Baldwin IV, stemversies voor de IG-trials van 3 dec 2026 (herrun van de virale What-if, nieuwe hooks, geen "What if you were").
 *   A = "At sixteen, you crush Saladin. You can't feel your own right arm." Eerste scène: Baldwin op zijn 16e in maliënkolder op een
 *       woestijnrug, helder blauw middaglicht, lage camera, banier erachter, rechterarm slap. Tekst onderin, schuin (standaard).
 *   B = "You're blind. You can't walk. So why is Saladin backing away from you?" Eerste scène: Baldwin op de draagbaar, gemaskerd,
 *       Kerak erachter, grijsroze ochtend, camera lager en dichterbij. Tekst als rechtop hoofdletterplaat, teller onderin.
 * Na de hook lopen A en B door dezelfde (opgeschoonde) kit, maar in een andere volgorde. Feiten: feiten.md naast de video.
 */

/** Hook A: woestijnrug, Baldwin op zijn 16e. Fel daglicht, lage camera, arm slap. */
export const BaldwinScèneA = ({ f, omslag = false }: { f: number; omslag?: boolean }) => {
  const t = f / FPS;
  return (
    <>
      <fog attach="fog" args={['#F4E4C4', 40, 220]} />
      <Lucht boven="#2A70C8" horizon="#F8EACB" />
      <Zon position={[26, 40, -150]} grootte={9} kleur="#FFF8DE" />
      <Daglicht zon={[7, 16, 9]} kleur="#FFF4DC" kracht={2.3} />
      <Grond kleur="#DCBE86" />
      <Heuvels kleur="#C9A870" z={-80} />
      {/* de rug: een lage zandtrap waar hij bovenop staat */}
      <Blok p={[0, 0.2, -0.6]} s={[9, 0.4, 5]} c="#D2B27A" rough={1} />
      <Blok p={[-6.2, 0.1, -2]} s={[5, 0.2, 4]} c="#CBAA72" rough={1} />
      <Blok p={[6.4, 0.12, -1.6]} s={[5, 0.24, 4]} c="#CBAA72" rough={1} />
      <Banier position={[-2.1, 0.4, -2.3]} kleur={BLAUW} t={t} />
      <Banier position={[2.3, 0.4, -2.6]} kleur={GOUD_VLAG} t={t + 1.4} />
      <Leger rijen={2} kolommen={9} kleur="#ECE6D8" schild={BLAUW} position={[0, 0, -8]} t={t} />
      <Figuur {...BW(0)} position={[0, 0.4, 0]} rotation={[0, -0.12, 0]} pose={{ hoofd: [-0.02, 0.06, 0], mond: 'dicht', wenk: 0.25, armR: { schouder: [0.04, 0, -0.04], elleboog: [0, -0.05] }, armL: { schouder: [-0.3, 0, 0.35], elleboog: [0, 0.5] } }} />
      {omslag ? <Camera pos={[-0.7, 0.9, 5.0]} kijk={[0, 2.5, 0]} fov={36} /> : <Camera pos={[ease(f, 0, 140, -1.5, -0.5), ease(f, 0, 140, 0.55, 0.95), ease(f, 0, 140, 7.4, 6.4)]} kijk={[0, 2.35, 0]} fov={34} />}
    </>
  );
};
export const BaldwinOpeningA = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  return (
    <Shot focus={[0, omslag ? 2.5 : 2.1, 0]} scherpte={omslag ? 3.2 : 2.2}>
      <BaldwinScèneA f={f} omslag={omslag} />
    </Shot>
  );
};

/** Draagstoel: Baldwin zit rechtop op een kussen op een plank die vier ridders op hun schouders dragen (hij kijkt in de camera, masker op). */
const DraagStoel = ({ t = 0 }: { t?: number }) => {
  const deining = Math.sin(t * 5) * 0.04;
  return (
    <group position={[0, deining, 0]}>
      <Blok p={[0, 1.74, 0]} s={[2.4, 0.1, 1.2]} c="#5A3B24" />
      {[-0.55, 0.55].map((z) => <Blok key={z} p={[0, 1.76, z]} s={[3.6, 0.09, 0.09]} c="#4A2E1C" />)}
      <Blok p={[0, 2.12, 0]} s={[1.5, 0.66, 1.0]} c={BLAUW} />
      <Blok p={[0, 2.12, 0.51]} s={[1.5, 0.18, 0.03]} c={GOUD_VLAG} />
      <Blok p={[0, 3.2, -0.55]} s={[1.5, 1.6, 0.1]} c={BLAUW} />
      <Figuur {...BW(2, true, true)} position={[0, 1.78, 0.02]} rotation={[0, 0, 0]} pose={{ wenk: 0.35, hoofd: [0, 0, 0], armL: { schouder: [-0.9, 0, 0.12], elleboog: [0, 0.5] }, armR: { schouder: [-0.9, 0, -0.12], elleboog: [0, -0.5] } }} />
      {[[-1.4, -0.55], [1.4, -0.55], [-1.4, 0.55], [1.4, 0.55]].map(([x, z], i) => (
        <Figuur key={i} kleding={RIDDER} hoofddeksel="helm" levend position={[x, -deining, z]} rotation={[0, Math.PI / 2, 0]} pose={{ armL: { schouder: [-0.2, 0, z < 0 ? 0.1 : -0.1], elleboog: [0, 0] }, armR: { schouder: [-0.2, 0, z < 0 ? 0.1 : -0.1], elleboog: [0, 0] } }} />
      ))}
    </group>
  );
};

/** Hook B: Baldwin op de draagbaar, gemaskerd, Kerak op de rots erachter; grijsroze ochtend, dichterbij en lager. */
export const BaldwinScèneB = ({ f, omslag = false, alt = false }: { f: number; omslag?: boolean; alt?: boolean }) => {
  const t = f / FPS;
  return (
    <>
      <fog attach="fog" args={alt ? ['#7E96B0', 22, 130] : ['#B8A0A8', 22, 130]} />
      {alt ? <Lucht boven="#1E3A66" horizon="#8FB8D8" /> : <Lucht boven="#4A4E78" horizon="#EBC1A6" />}
      <Zon position={alt ? [30, 14, -140] : [-34, 10, -140]} grootte={11} kleur={alt ? '#E8F2FF' : '#FFE0C0'} />
      <Daglicht zon={alt ? [10, 9, 11] : [-9, 11, 9]} kleur={alt ? '#CFE2FF' : '#FFDCC4'} kracht={1.9} />
      <Grond kleur="#B49872" />
      <Rots position={[1.4, -1, -14]} schaal={[13, 7, 6]} kleur="#8A7458" />
      <group position={[1.4, 6, -14]}>
        <Blok p={[0, 2, 0]} s={[9, 4, 4]} c="#9A8A70" />
        {[-3.8, 0, 3.8].map((bx) => <Blok key={bx} p={[bx, 3.2, 0]} s={[1.4, 6.4, 1.4]} c="#86765E" />)}
        {[-4, -2, 0, 2, 4].map((bx) => <Blok key={bx} p={[bx, 4.3, 2.1]} s={[0.8, 0.5, 0.3]} c="#9A8A70" />)}
      </group>
      {alt
        ? (omslag ? <Camera pos={[-5.6, 0.7, 6.2]} kijk={[0, 4.1, 0]} fov={38} /> : <Camera pos={[ease(f, 0, 140, -7.5, -4.6), ease(f, 0, 140, 0.7, 1.1), ease(f, 0, 140, 9.6, 7.4)]} kijk={[0, 3.0, 0]} fov={36} />)
        : (omslag ? <Camera pos={[1.0, 2.6, 8.4]} kijk={[0, 3.9, 0]} fov={36} /> : <Camera pos={[ease(f, 0, 140, 3.4, 1.0), ease(f, 0, 140, 1.8, 2.6), ease(f, 0, 140, 13.5, 10.8)]} kijk={[0, 3.0, 0]} fov={34} />)}
      <DraagStoel t={t * 0.8} />
      <Banier position={[-3.6, 0, -3.2]} kleur={BLAUW} t={t} />
      <Leger rijen={2} kolommen={6} kleur="#ECE6D8" schild={BLAUW} position={[-1, 0, -8]} t={t} />
    </>
  );
};
export const BaldwinOpeningB2 = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  return (
    <Shot focus={[0, omslag ? 2.4 : 2.2, 0]} scherpte={omslag ? 3.2 : 2.4}>
      <BaldwinScèneB f={f} omslag={omslag} alt />
    </Shot>
  );
};
export const BaldwinOpeningB = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  return (
    <Shot focus={[0, omslag ? 2.4 : 2.2, 0]} scherpte={omslag ? 3.2 : 2.4}>
      <BaldwinScèneB f={f} omslag={omslag} />
    </Shot>
  );
};

/** Kerak 1183, breed: de draagstoel trekt langs de burcht, Saladins leger keert zich af. */
const S_KerakBreed = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const x = ease(f, 0, 120, -2.4, 1.2);
  return (
    <Shot focus={[x, 2.6, 0]} scherpte={2.2} mist={['#9A7A5A', 22, 130]}>
      <Lucht boven="#6A7A8A" horizon="#D8C2A0" />
      <Daglicht zon={[-10, 12, 8]} kracht={1.6} />
      <Grond kleur="#A88A62" />
      <Rots position={[2, -1, -17]} schaal={[12, 6, 6]} kleur="#8A7458" />
      <group position={[2, 5, -17]}>
        <Blok p={[0, 2, 0]} s={[9, 4, 4]} c="#8E7E66" />
        {[-3.8, 0, 3.8].map((bx) => <Blok key={bx} p={[bx, 3.2, 0]} s={[1.4, 6.4, 1.4]} c="#7E6E58" />)}
      </group>
      <Camera pos={[x + 0.6, 2.8, 13.5]} kijk={[x, 2.8, 0]} fov={34} />
      <group position={[x, 0, 0]}><DraagStoel t={t} /></group>
      <Leger rijen={3} kolommen={7} kleur="#E2D6BC" schild={GOUD_VLAG} position={[x + 8 + ease(f, 0, 120, 0, 3), 0, -3]} rotation={[0, -Math.PI / 2, 0]} t={t} />
      <Banier position={[x - 3.4, 0, -2]} kleur={BLAUW} t={t} />
    </Shot>
  );
};

const SCÈNES_A: StemScène[] = [
  { C: BaldwinOpeningA, teller: { label: 'Montgisard', waarde: 'Age 16', pil: 'November 1177' }, tekst: [{ t: "At sixteen, you crush Saladin. You can't feel your own " }, { t: 'right arm.', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }, { src: 'inslag', vol: 0.2 }] },
  { C: S_Saladin, teller: { label: "Saladin's army", waarde: '26,000', pil: 'William of Tyre' }, tekst: [{ t: 'he marches on Jerusalem with ' }, { t: '26,000', accent: true }, { t: ' men' }], klank: [{ src: 'menigte', vol: 0.1, lus: true }, { src: 'inslag', vol: 0.18, bij: 8 }] },
  { C: S_Ridders, teller: { label: 'Your knights', waarde: '375', pil: 'you are 16' }, tekst: [{ t: 'you ride out with ' }, { t: '375', accent: true }, { t: ' knights' }], klank: [{ src: 'wind', vol: 0.1, lus: true }] },
  { C: S_Charge, teller: { label: 'Montgisard', waarde: '25 Nov 1177' }, tekst: [{ t: 'and his army ' }, { t: 'breaks', accent: true }], klank: [{ src: 'menigte', vol: 0.14, lus: true }, { src: 'inslag', vol: 0.3, bij: 6 }] },
  { C: S_Kameel, teller: { label: 'Saladin', waarde: 'escapes' }, tekst: [{ t: 'Saladin flees on a racing ' }, { t: 'camel', accent: true }], klank: [{ src: 'wind', vol: 0.12, lus: true }] },
  { C: S_Knijpen, teller: { label: 'Age', waarde: '9', pil: 'William of Tyre' }, tekst: [{ t: 'it began at nine. you feel ' }, { t: 'nothing', accent: true }], klank: [{ src: 'menigte', vol: 0.05, lus: true }, { src: 'tik', vol: 0.16, bij: 70 }] },
  { C: S_Leraar, teller: { label: 'Diagnosis', waarde: 'leprosy', pil: 'no cure' }, tekst: [{ t: 'your tutor realises it is ' }, { t: 'leprosy', accent: true }], klank: [{ src: 'vuur', vol: 0.05, lus: true }, { src: 'val', vol: 0.14, bij: 55 }] },
  { C: S_Kroning, teller: { label: 'Age', waarde: '13', pil: '15 July 1174' }, tekst: [{ t: 'your father dies. at 13, you wear his ' }, { t: 'crown', accent: true }], klank: [{ src: 'glans', vol: 0.16, bij: 40 }] },
  { C: S_Blind, teller: { label: 'Age', waarde: '22', pil: '1183' }, tekst: [{ t: 'your eyes go dark. your hands and feet ' }, { t: 'stop working', accent: true }], klank: [{ src: 'wind', vol: 0.05, lus: true }, { src: 'val', vol: 0.16, bij: 50 }] },
  { C: S_KerakBreed, teller: { label: 'Kerak', waarde: '1183' }, tekst: [{ t: 'they carry you to war on a litter. Saladin ' }, { t: 'pulls back', accent: true }], klank: [{ src: 'wind', vol: 0.1, lus: true }, { src: 'glans', vol: 0.14, bij: 50 }] },
  { C: S_Sterfbed, teller: { label: 'Age', waarde: '23', pil: 'March 1185' }, tekst: [{ t: 'you die at 23, still ' }, { t: 'king', accent: true }], klank: [{ src: 'vuur', vol: 0.05, lus: true }] },
  { C: S_Valt, teller: { label: 'Two years later', waarde: '1187' }, tekst: [{ t: 'without you, ' }, { t: 'Jerusalem falls', accent: true }], klank: [{ src: 'wind', vol: 0.12, lus: true }, { src: 'val', vol: 0.18, bij: 40 }] },
];

const SCÈNES_B: StemScène[] = [
  { C: BaldwinOpeningB, plaat: true, teller: { label: 'Kerak', waarde: 'Age 22', pil: 'December 1183' }, tekst: [{ t: "You're blind. You can't walk. So why is Saladin " }, { t: 'backing away', accent: true }, { t: ' from you?' }], klank: [{ src: 'wind', vol: 0.08, lus: true }, { src: 'val', vol: 0.18 }] },
  { C: S_Knijpen, teller: { label: 'Age', waarde: '9', pil: 'William of Tyre' }, tekst: [{ t: 'it began at nine. you feel ' }, { t: 'nothing', accent: true }], klank: [{ src: 'menigte', vol: 0.05, lus: true }, { src: 'tik', vol: 0.16, bij: 70 }] },
  { C: S_Leraar, teller: { label: 'Diagnosis', waarde: 'leprosy', pil: 'no cure' }, tekst: [{ t: 'your tutor realises it is ' }, { t: 'leprosy', accent: true }], klank: [{ src: 'vuur', vol: 0.05, lus: true }, { src: 'val', vol: 0.14, bij: 55 }] },
  { C: S_Kroning, teller: { label: 'Age', waarde: '13', pil: '15 July 1174' }, tekst: [{ t: 'your father dies. at 13, you wear his ' }, { t: 'crown', accent: true }], klank: [{ src: 'glans', vol: 0.16, bij: 40 }] },
  { C: S_Rijden, teller: { label: 'Right arm', waarde: 'numb', pil: 'William of Tyre' }, tekst: [{ t: 'your arm goes numb. you learn to ride ' }, { t: 'anyway', accent: true }], klank: [{ src: 'wind', vol: 0.14, lus: true }] },
  { C: S_Saladin, teller: { label: "Saladin's army", waarde: '26,000', pil: 'you have 375 knights' }, tekst: [{ t: 'Saladin comes with ' }, { t: '26,000', accent: true }, { t: ' men. you have 375 knights' }], klank: [{ src: 'menigte', vol: 0.1, lus: true }, { src: 'inslag', vol: 0.18, bij: 8 }] },
  { C: S_Charge, teller: { label: 'Montgisard', waarde: '25 Nov 1177' }, tekst: [{ t: 'and you ' }, { t: 'crush him', accent: true }], klank: [{ src: 'menigte', vol: 0.14, lus: true }, { src: 'inslag', vol: 0.3, bij: 6 }] },
  { C: S_Blind, teller: { label: 'Age', waarde: '22', pil: '1183' }, tekst: [{ t: 'your eyes go dark. your hands and feet ' }, { t: 'stop working', accent: true }], klank: [{ src: 'wind', vol: 0.05, lus: true }, { src: 'val', vol: 0.16, bij: 50 }] },
  { C: S_KerakBreed, teller: { label: 'Kerak', waarde: '1183' }, tekst: [{ t: 'they carry you to Kerak on a litter. Saladin ' }, { t: 'pulls back', accent: true }], klank: [{ src: 'wind', vol: 0.1, lus: true }, { src: 'glans', vol: 0.14, bij: 60 }] },
  { C: S_Sterfbed, teller: { label: 'Age', waarde: '23', pil: 'March 1185' }, tekst: [{ t: 'you die at 23, still ' }, { t: 'king', accent: true }], klank: [{ src: 'vuur', vol: 0.05, lus: true }] },
  { C: S_Valt, teller: { label: 'Two years later', waarde: '1187' }, tekst: [{ t: 'Jerusalem ' }, { t: 'falls', accent: true }], klank: [{ src: 'wind', vol: 0.12, lus: true }, { src: 'val', vol: 0.18, bij: 40 }] },
];

const SCÈNES_B2: StemScène[] = SCÈNES_B.map((sc, i) =>
  i === 0 ? { ...sc, C: BaldwinOpeningB2 } : i === 4 ? { ...sc, C: S_Ridders } : sc,
);

export const BALDWIN_STEM_A_DUUR = stemTotaal(BALDWIN_STEM_A, 'BALDWIN_STEM_A');
export const BALDWIN_STEM_B_DUUR = stemTotaal(BALDWIN_STEM_B, 'BALDWIN_STEM_B');

/** Hoofdcompositie: `hook` A of B. */
export const WatAlsBaldwinStem = ({ hook = 'A', bed = 'lokaal/stem-bed.mp3' }: { hook?: 'A' | 'B' | 'B2'; bed?: string }) =>
  hook === 'B2' ? (
    <StemMotor naam="BALDWIN_STEM_B" scenes={SCÈNES_B2} timing={BALDWIN_STEM_B} wav="lokaal/baldwin-B-stem.wav" bed="lokaal/stem-bed2.mp3" bedVol={0.32} bedOnder={0.15} plaatTop={1010} plaatTellerY={1120} />
  ) : hook === 'A' ? (
    <StemMotor naam="BALDWIN_STEM_A" scenes={SCÈNES_A} timing={BALDWIN_STEM_A} wav="lokaal/baldwin-A-stem.wav" bed={bed} />
  ) : (
    <StemMotor naam="BALDWIN_STEM_B" scenes={SCÈNES_B} timing={BALDWIN_STEM_B} wav="lokaal/baldwin-B-stem.wav" bed={bed} plaatTop={1010} plaatTellerY={1120} />
  );

