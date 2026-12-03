import { useCurrentFrame } from 'remotion';
import { Menigte, Zon } from './Decor';
import { Blok, Figuur, wijs, type Kleding } from './Figuur';
import { FPS } from '../lang/basis';
import { Geweer, Krijtbord, Loopgraaf, Kust, OFF_P, PAK, PRES_P, SOLDAAT2_P, SOLDAAT_P, Straat, Zakhorloge } from '../lang/AtaturkKit';
import { S_Horloge, S_Kemal } from '../lang/AtaturkScenes';
import { S_Alfabet, S_Ataturk, S_Basleraar, S_Krijtbord, S_Middellandse, S_Republiek, S_Stemrecht, S_Stil, S_Vrouwen } from '../lang/AtaturkScenes2';
import { ATATURK_STEM_A } from './ataturk-stem-a';
import { ATATURK_STEM_B } from './ataturk-stem-b';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';

/**
 * Atatürk, stemversies voor de IG-trials van 3 dec 2026 (herrun van de virale What-if, nieuwe hooks, geen "What if you were").
 * Respectvol (Turkse wet 5816): geen spot, geen geweld in beeld, geen Sultan-hook. Het origineel opende met zes jeugdscènes en
 * kwam pas op 0:23 bij Gallipoli; hier staat de hookscène vooraan en volgt hooguit één jeugdscène.
 *   A = "You tell your men: I don't order you to attack. I order you to die." Eerste scène: luitenant-kolonel 1915 met kalpak op de
 *       bergrug bij zonsopgang, zakhorloge in de hand, soldaten achter hem, hij kijkt in de camera. Tekst onderin, schuin.
 *   B = "You run a country. Then you stand at a chalkboard and teach it the alphabet." Eerste scène: 1928, witte jas, krijt in de
 *       hand bij een krijtbord op een druk Turks plein, helder daglicht. Tekst als rechtop hoofdletterplaat, teller onderin.
 */

const WIT: Kleding = { ...PAK, tuniek: '#F4F1E8', benen: '#EDE8DA', schoenen: '#2A1E16' };

/** Hook A: Gallipoli bij zonsopgang. Lage camera, hij houdt het zakhorloge op naar de camera. */
export const AtaturkOpeningA = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  const cam = omslag ? [0.8, 1.4, 8.0, 0.8, 1.4, 8.0] : [1.8, 1.1, 9.6, 0.6, 1.5, 7.8];
  return (
    <Kust tijd="ochtend" schepen={2} cam={cam} kijk={[0, omslag ? 3.2 : 2.55, 0]} duur={140}>
      <Zon position={[-34, 12, -150]} grootte={13} kleur="#FFD79A" />
      <Blok p={[0, 0.3, -0.4]} s={[7, 0.6, 5]} c="#9A8A62" rough={1} />
      <Blok p={[-5.6, 0.18, -1.2]} s={[5, 0.36, 4]} c="#928258" rough={1} />
      <Blok p={[5.8, 0.2, -1.6]} s={[5, 0.4, 4]} c="#928258" rough={1} />
      {[-2.6, -1.3, 1.3, 2.6].map((x, i) => (
        <Figuur key={x} {...(i % 2 ? SOLDAAT_P : SOLDAAT2_P)} position={[x, 0.6, -2.2 - (i % 2) * 0.7]} rotation={[0, x > 0 ? -0.25 : 0.25, 0]} pose={{ hoofd: [0.02, 0, 0] }} inHand={<Geweer />} />
      ))}
      {[-3.6, 0, 3.6].map((x, i) => (
        <Figuur key={x} {...(i % 2 ? SOLDAAT2_P : SOLDAAT_P)} position={[x, 0.4, -4.6]} inHand={<Geweer />} />
      ))}
      <Figuur
        {...OFF_P}
        position={[0, 0.6, 0]}
        rotation={[0, -0.1, 0]}
        pose={{ hoofd: [-0.02, 0.05, 0], mond: 'dicht', wenk: 0.35, armR: { schouder: [-0.65, 0, -0.18], elleboog: [0, -1.35] } }}
        inHand={<group rotation={[2.0, 0, 0]} position={[0, 0.08, 0.1]} scale={0.34}><Zakhorloge position={[0, 0, 0]} deuk={false} /></group>}
      />
    </Kust>
  );
};

/** Hook B: druk plein in 1928. Helder daglicht, hij wijst met krijt naar het bord en kijkt in de camera. */
export const AtaturkOpeningB = ({ omslag = false }: { omslag?: boolean }) => {
  const fr = useCurrentFrame();
  const f = omslag ? 60 : fr;
  const t = f / FPS;
  return (
    <Straat tijd="dag" cam={omslag ? [0.1, 1.8, 8.4, 0.1, 1.8, 8.4] : [0.9, 1.5, 10.2, 0.1, 1.8, 8.6]} kijk={[0.1, omslag ? 3.0 : 2.3, 0]} duur={140} moskee>
      <Krijtbord position={[0.85, 0, -0.5]} rotation={[0, -0.3, 0]} regels={['A B C Ç D', 'TÜRKİYE']} />
      <Menigte n={16} z={-2.8} x0={-9} t={t} juich />
      <Menigte n={9} z={-1.4} x0={-5} t={t + 0.7} />
      <Figuur
        {...PRES_P}
        kleding={WIT}
        position={[-0.75, 0, 0.2]}
        rotation={[0, 0.2, 0]}
        pose={{ hoofd: [-0.02, -0.1, 0], mond: 'lach', armR: wijs(1.25), wenk: 0.1 }}
        inHand={<Blok p={[0, -0.05, 0.12]} s={[0.05, 0.05, 0.2]} c="#F8F8F2" />}
      />
    </Straat>
  );
};

/** De 57e na de aanval: een lege loopgraaf met geplante geweren en kalpaks op de zandzakken (geen letsel, niets rood). */
const S_Linie = () => (
  <Kust tijd="avond" schepen={2} cam={[3, 1.6, 8, 2.2, 1.6, 7]} kijk={[0, 0.9, -2]}>
    <Loopgraaf z={-1.4} van={-7} tot={7} />
    {[-4, -2, 0, 2, 4].map((x, i) => <group key={i} position={[x, 0.5, -1.7]} rotation={[0.2, 0, 0.12 * (i % 2 ? 1 : -1)]}><Geweer /></group>)}
    {[-5, -3, -1, 1, 3, 5].map((x, i) => <Blok key={`k${i}`} p={[x, 0.78, -1.8]} s={[0.5, 0.34, 0.46]} c="#3E3A38" rough={1} />)}
  </Kust>
);

const SCÈNES_A: StemScène[] = [
  { C: AtaturkOpeningA, teller: { label: 'Gallipoli', waarde: '1915', pil: '25 April' }, tekst: [{ t: 'You tell your men: "I don’t order you to attack. I order you to ' }, { t: 'die', accent: true }, { t: '."' }], klank: [{ src: 'wind', vol: 0.08, lus: true }, { src: 'inslag', vol: 0.18, bij: 4 }] },
  { C: S_Linie, teller: { label: 'The 57th', waarde: 'nearly all fell', pil: 'but the line holds' }, tekst: [{ t: 'most of your regiment falls. but the line ' }, { t: 'holds', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Horloge, teller: { label: 'Shrapnel', waarde: 'chest', pil: 'August 1915' }, tekst: [{ t: 'a shell hits your chest. your pocket watch takes the ' }, { t: 'blow', accent: true }], klank: [{ src: 'inslag', vol: 0.22, bij: 4 }, { src: 'tik', vol: 0.16, bij: 40 }] },
  { C: S_Kemal, teller: { label: 'Age', waarde: '12', pil: 'military school' }, tekst: [{ t: 'it began with a boy named Mustafa. his teacher calls him Kemal: ' }, { t: 'perfection', accent: true }], klank: [{ src: 'glans', vol: 0.16, bij: 40 }] },
  { C: S_Vrouwen, teller: { label: 'Your army', waarde: 'no boots', pil: 'War of Independence' }, tekst: [{ t: 'in your war of independence, women carry shells to the ' }, { t: 'front', accent: true }], klank: [{ src: 'wind', vol: 0.14, lus: true }] },
  { C: S_Middellandse, teller: { label: 'August 1922', waarde: 'attack' }, tekst: [{ t: 'in 1922 you tell your army: your first goal is the ' }, { t: 'Mediterranean', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Republiek, teller: { label: '29 October', waarde: '1923', pil: 'Republic of Turkey' }, tekst: [{ t: 'in 1923, you found the Republic of ' }, { t: 'Turkey', accent: true }], klank: [{ src: 'menigte', vol: 0.1, lus: true }] },
  { C: S_Krijtbord, teller: { label: '1928', waarde: 'A B C', pil: 'a new alphabet' }, tekst: [{ t: 'in 1928, you teach the new alphabet ' }, { t: 'yourself', accent: true }], klank: [{ src: 'tik', vol: 0.12, bij: 30 }, { src: 'tik', vol: 0.12, bij: 44 }] },
  { C: S_Stemrecht, teller: { label: '1934', waarde: 'women vote', pil: 'before France and Italy' }, tekst: [{ t: 'in 1934, Turkish women get the vote, before France or ' }, { t: 'Italy', accent: true }], klank: [{ src: 'glans', vol: 0.12, bij: 30 }] },
  { C: S_Ataturk, teller: { label: 'New surname', waarde: 'Atatürk', pil: 'Father of the Turks' }, tekst: [{ t: 'parliament gives you a new name: ' }, { t: 'Atatürk', accent: true }], klank: [{ src: 'glans', vol: 0.18, bij: 20 }] },
  { C: S_Stil, teller: { label: 'Every 10 November', waarde: '09:05' }, tekst: [{ t: 'every November 10th at 9:05, the whole country ' }, { t: 'stops', accent: true }, { t: ' for you' }], klank: [{ src: 'wind', vol: 0.12, lus: true }] },
];

const SCÈNES_B: StemScène[] = [
  { C: AtaturkOpeningB, plaat: true, teller: { label: 'Turkey', waarde: '1928', pil: 'a new alphabet' }, tekst: [{ t: 'You run a country. Then you stand at a chalkboard and teach it the ' }, { t: 'alphabet', accent: true }, { t: '.' }], klank: [{ src: 'menigte', vol: 0.1, lus: true }, { src: 'tik', vol: 0.14, bij: 20 }] },
  { C: S_Alfabet, teller: { label: '1928', waarde: '1 in 10', pil: 'could read' }, tekst: [{ t: 'in 1928, only about one in ten Turks can ' }, { t: 'read', accent: true }], klank: [{ src: 'tik', vol: 0.12, bij: 30 }] },
  { C: S_Basleraar, teller: { label: 'Your nickname', waarde: 'Head Teacher', pil: 'Başöğretmen' }, tekst: [{ t: 'you replace the Arabic script with Latin letters. the people call you ' }, { t: 'Head Teacher', accent: true }], klank: [{ src: 'glans', vol: 0.14, bij: 50 }] },
  { C: S_Kemal, teller: { label: 'Age', waarde: '12', pil: 'military school' }, tekst: [{ t: 'it began with a boy named Mustafa. his teacher calls him Kemal: ' }, { t: 'perfection', accent: true }], klank: [{ src: 'glans', vol: 0.16, bij: 40 }] },
  { C: S_Horloge, teller: { label: 'Gallipoli', waarde: 'chest', pil: 'August 1915' }, tekst: [{ t: 'at Gallipoli, a shell hits your chest. your pocket watch takes the ' }, { t: 'blow', accent: true }], klank: [{ src: 'inslag', vol: 0.22, bij: 4 }, { src: 'tik', vol: 0.16, bij: 40 }] },
  { C: S_Middellandse, teller: { label: 'August 1922', waarde: 'attack' }, tekst: [{ t: 'in 1922 you tell your army: your first goal is the ' }, { t: 'Mediterranean', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Republiek, teller: { label: '29 October', waarde: '1923', pil: 'Republic of Turkey' }, tekst: [{ t: 'in 1923, you found the Republic of ' }, { t: 'Turkey', accent: true }], klank: [{ src: 'menigte', vol: 0.1, lus: true }] },
  { C: S_Stemrecht, teller: { label: '1934', waarde: 'women vote', pil: 'before France and Italy' }, tekst: [{ t: 'in 1934, Turkish women get the vote, before France or ' }, { t: 'Italy', accent: true }], klank: [{ src: 'glans', vol: 0.12, bij: 30 }] },
  { C: S_Ataturk, teller: { label: 'New surname', waarde: 'Atatürk', pil: 'Father of the Turks' }, tekst: [{ t: 'parliament gives you a new name: ' }, { t: 'Atatürk', accent: true }], klank: [{ src: 'glans', vol: 0.18, bij: 20 }] },
  { C: S_Stil, teller: { label: 'Every 10 November', waarde: '09:05' }, tekst: [{ t: 'every November 10th at 9:05, the whole country ' }, { t: 'stops', accent: true }, { t: ' for you' }], klank: [{ src: 'wind', vol: 0.12, lus: true }] },
];

export const ATATURK_STEM_A_DUUR = stemTotaal(ATATURK_STEM_A, 'ATATURK_STEM_A');
export const ATATURK_STEM_B_DUUR = stemTotaal(ATATURK_STEM_B, 'ATATURK_STEM_B');

export const WatAlsAtaturkStem = ({ hook = 'A', bed = 'lokaal/stem-bed.mp3' }: { hook?: 'A' | 'B'; bed?: string }) =>
  hook === 'A' ? (
    <StemMotor naam="ATATURK_STEM_A" scenes={SCÈNES_A} timing={ATATURK_STEM_A} wav="lokaal/ataturk-A-stem.wav" bed={bed} bedVol={0.32} bedOnder={0.15} />
  ) : (
    <StemMotor naam="ATATURK_STEM_B" scenes={SCÈNES_B} timing={ATATURK_STEM_B} wav="lokaal/ataturk-B-stem.wav" bed={bed} bedVol={0.32} bedOnder={0.15} plaatTop={470} plaatTellerY={1120} />
  );
