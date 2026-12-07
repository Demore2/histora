import {
  ChurchillOpeningA, ChurchillOpeningB, ChurchillOpeningC, ChurchillOpeningD,
  S_Bengalen, S_Boer, S_Briefje, S_Dossiers, S_Downing, S_Kranen, S_Kust, S_Blitz, S_Nobel, S_Potsdam, S_Sandhurst, S_Standbeeld,
  S_Stem, S_Toespraak, S_Vlaggen, S_Waarschuwing, S_Weegschaal,
} from './ChurchillKit';
import { CHURCHILL_STEM_A } from './churchill-stem-a';
import { CHURCHILL_STEM_B } from './churchill-stem-b';
import { CHURCHILL_STEM_C } from './churchill-stem-c';
import { CHURCHILL_STEM_D } from './churchill-stem-d';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';

/**
 * Churchill, vier stemversies voor za 5 dec 2026 (A = hoofdreel 17:00, B/C/D = IG-trials). Elke versie heeft een eigen hook, eerste
 * scène (andere lucht, licht, camerahoek, kostuum, rekwisiet), eigen omslag, eigen scènevolgorde en een eigen muziekbed.
 *   A = "You win the war. Britain fires you before it ends." balkon 1945, V-teken. Tekst onderin, schuin.
 *   B = "You fail the army exam twice. Your writing wins a Nobel Prize." cadet 1893, FAILED-stempel. Tekstplaat bovenin.
 *   C = "A car hits you in New York. Your doctor prescribes alcohol." Fifth Avenue 1931. Tekstplaat midden.
 *   D = "Britain votes you its greatest ever. India remembers the Bengal famine." kaartentafel. Neutraal, geen lijden in beeld.
 */

const acc = (voor: string, woord: string, na = '') => [{ t: voor }, { t: woord, accent: true }, ...(na ? [{ t: na }] : [])];

const SCÈNES_A: StemScène[] = [
  { C: () => <ChurchillOpeningA />, teller: { label: 'Whitehall', waarde: '1945', pil: 'Victory in Europe' }, tekst: acc('You win the war. Britain fires you before it ', 'ends', '.'), klank: [{ src: 'glans', vol: 0.14, bij: 6 }] },
  { C: () => <S_Stem />, teller: { label: 'Germany', waarde: '8 May', pil: 'Japan fights on to 15 Aug' }, tekst: acc('it is July 1945. Germany has surrendered, but Japan fights ', 'on'), klank: [{ src: 'tik', vol: 0.12, bij: 30 }] },
  { C: () => <S_Stem uitslag />, teller: { label: '26 July 1945', waarde: 'Labour', pil: '393 seats' }, tekst: acc('on July 26th, the voters choose Attlee over you, in a ', 'landslide'), klank: [{ src: 'inslag', vol: 0.16, bij: 10 }] },
  { C: S_Potsdam, teller: { label: 'Potsdam', waarde: 'Attlee', pil: 'takes your seat' }, tekst: acc('before the conference ends, Attlee takes your seat at ', 'Potsdam'), klank: [{ src: 'tik', vol: 0.12, bij: 40 }] },
  { C: S_Waarschuwing, teller: { label: 'The 1930s', waarde: 'ignored', pil: 'warning about Hitler' }, tekst: acc('in the 1930s, you warn about Hitler. almost nobody ', 'listens'), klank: [{ src: 'tik', vol: 0.1, bij: 50 }] },
  { C: S_Downing, teller: { label: '10 May 1940', waarde: 'age 65', pil: 'prime minister' }, tekst: acc('then on May 10th, 1940, you become prime ', 'minister'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
  { C: S_Toespraak, teller: { label: '13 May 1940', waarde: 'blood, toil', pil: 'tears and sweat' }, tekst: acc('your first speech promises only blood, toil, tears and ', 'sweat'), klank: [{ src: 'inslag', vol: 0.14, bij: 6 }] },
  { C: S_Kust, teller: { label: 'June 1940', waarde: 'alone', pil: 'France has fallen' }, tekst: acc('after France falls, Britain stands almost ', 'alone'), klank: [{ src: 'val', vol: 0.12, bij: 4 }] },
  { C: S_Blitz, teller: { label: 'London', waarde: '1940-41', pil: 'the Blitz' }, tekst: acc('London burns. you walk the ruins and flash the ', 'V sign'), klank: [{ src: 'inslag', vol: 0.18, bij: 4 }] },
  { C: S_Nobel, teller: { label: '1953', waarde: 'Nobel Prize', pil: 'Literature' }, tekst: acc('in 1953, you win the Nobel Prize in ', 'Literature'), klank: [{ src: 'munt', vol: 0.16, bij: 24 }] },
  { C: S_Kranen, teller: { label: '30 January 1965', waarde: 'state funeral', pil: 'the cranes bow' }, tekst: acc('when you die, the cranes on the Thames bow as your coffin ', 'passes'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
];

export const SCÈNES_B: StemScène[] = [
  { C: () => <ChurchillOpeningB />, plaat: true, teller: { label: 'Age', waarde: '18', pil: 'Sandhurst exam, 1893' }, tekst: acc('You fail the army exam twice. Your writing wins a Nobel ', 'Prize', '.'), klank: [{ src: 'inslag', vol: 0.2, bij: 20 }] },
  { C: S_Sandhurst, teller: { label: '1893', waarde: '3rd try', pil: 'Sandhurst' }, tekst: acc('on the third try, you finally get into ', 'Sandhurst'), klank: [{ src: 'glans', vol: 0.14, bij: 24 }] },
  { C: S_Boer, teller: { label: 'December 1899', waarde: '£25', pil: 'dead or alive' }, tekst: acc('in 1899, you escape a Boer prison. the reward for you: £25, dead or ', 'alive'), klank: [{ src: 'tik', vol: 0.12, bij: 60 }] },
  { C: S_Waarschuwing, teller: { label: 'The 1930s', waarde: 'ignored', pil: 'warning about Hitler' }, tekst: acc('in the 1930s, you warn about Hitler. almost nobody ', 'listens'), klank: [{ src: 'tik', vol: 0.1, bij: 50 }] },
  { C: S_Downing, teller: { label: '10 May 1940', waarde: 'age 65', pil: 'prime minister' }, tekst: acc('then on May 10th, 1940, you become prime ', 'minister'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
  { C: S_Toespraak, teller: { label: '13 May 1940', waarde: 'blood, toil', pil: 'tears and sweat' }, tekst: acc('your first speech promises only blood, toil, tears and ', 'sweat'), klank: [{ src: 'inslag', vol: 0.14, bij: 6 }] },
  { C: S_Kust, teller: { label: 'June 1940', waarde: 'alone', pil: 'France has fallen' }, tekst: acc('after France falls, Britain stands almost ', 'alone'), klank: [{ src: 'val', vol: 0.12, bij: 4 }] },
  { C: S_Blitz, teller: { label: 'London', waarde: '1940-41', pil: 'the Blitz' }, tekst: acc('London burns. you walk the ruins and flash the ', 'V sign'), klank: [{ src: 'inslag', vol: 0.18, bij: 4 }] },
  { C: () => <S_Stem uitslag />, teller: { label: '1945', waarde: 'voted out', pil: 'Japan still at war' }, tekst: acc('in 1945, the voters fire you, while the war against Japan goes ', 'on'), klank: [{ src: 'inslag', vol: 0.16, bij: 10 }] },
  { C: S_Nobel, teller: { label: '1953', waarde: 'Nobel Prize', pil: 'Literature' }, tekst: acc('in 1953, you win the Nobel Prize in Literature, for your writing and ', 'speeches'), klank: [{ src: 'munt', vol: 0.16, bij: 24 }] },
  { C: S_Kranen, teller: { label: '30 January 1965', waarde: 'state funeral', pil: 'the cranes bow' }, tekst: acc('when you die, the cranes on the Thames bow as your coffin ', 'passes'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
];

const SCÈNES_C: StemScène[] = [
  { C: () => <ChurchillOpeningC />, plaat: true, teller: { label: 'New York', waarde: '1931', pil: 'Fifth Avenue' }, tekst: acc('A car hits you in New York. Your doctor prescribes ', 'alcohol', '.'), klank: [{ src: 'inslag', vol: 0.2, bij: 14 }] },
  { C: S_Briefje, teller: { label: 'Prohibition', waarde: '1920-33', pil: 'alcohol banned' }, tekst: acc('the note says: alcohol, especially at meals. Prohibition is still the ', 'law'), klank: [{ src: 'munt', vol: 0.14, bij: 40 }] },
  { C: S_Boer, teller: { label: 'December 1899', waarde: '£25', pil: 'dead or alive' }, tekst: acc('in 1899, you escape a Boer prison. the reward for you: £25, dead or ', 'alive'), klank: [{ src: 'tik', vol: 0.12, bij: 60 }] },
  { C: S_Waarschuwing, teller: { label: 'The 1930s', waarde: 'ignored', pil: 'warning about Hitler' }, tekst: acc('in the 1930s, you warn about Hitler. almost nobody ', 'listens'), klank: [{ src: 'tik', vol: 0.1, bij: 50 }] },
  { C: S_Downing, teller: { label: '10 May 1940', waarde: 'age 65', pil: 'prime minister' }, tekst: acc('then on May 10th, 1940, you become prime ', 'minister'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
  { C: S_Toespraak, teller: { label: '13 May 1940', waarde: 'blood, toil', pil: 'tears and sweat' }, tekst: acc('your first speech promises only blood, toil, tears and ', 'sweat'), klank: [{ src: 'inslag', vol: 0.14, bij: 6 }] },
  { C: S_Kust, teller: { label: 'June 1940', waarde: 'alone', pil: 'France has fallen' }, tekst: acc('after France falls, Britain stands almost ', 'alone'), klank: [{ src: 'val', vol: 0.12, bij: 4 }] },
  { C: S_Blitz, teller: { label: 'London', waarde: '1940-41', pil: 'the Blitz' }, tekst: acc('London burns. you walk the ruins and flash the ', 'V sign'), klank: [{ src: 'inslag', vol: 0.18, bij: 4 }] },
  { C: () => <S_Stem uitslag />, teller: { label: '1945', waarde: 'voted out', pil: 'Japan still at war' }, tekst: acc('in 1945, the voters fire you, while the war against Japan goes ', 'on'), klank: [{ src: 'inslag', vol: 0.16, bij: 10 }] },
  { C: S_Nobel, teller: { label: '1953', waarde: 'Nobel Prize', pil: 'Literature' }, tekst: acc('in 1953, you win the Nobel Prize in ', 'Literature'), klank: [{ src: 'munt', vol: 0.16, bij: 24 }] },
  { C: S_Kranen, teller: { label: '30 January 1965', waarde: 'state funeral', pil: 'the cranes bow' }, tekst: acc('when you die, the cranes on the Thames bow as your coffin ', 'passes'), klank: [{ src: 'glans', vol: 0.14, bij: 20 }] },
];

const SCÈNES_D: StemScène[] = [
  { C: () => <ChurchillOpeningD />, plaat: true, teller: { label: 'Greatest Briton', waarde: '2002', pil: 'BBC poll' }, tekst: acc('Britain votes you its greatest ever. India remembers the Bengal ', 'famine', '.'), klank: [{ src: 'glans', vol: 0.14, bij: 12 }] },
  { C: S_Toespraak, teller: { label: '4 June 1940', waarde: 'never', pil: 'we shall surrender' }, tekst: acc('in 1940, you tell Parliament: we shall never ', 'surrender'), klank: [{ src: 'inslag', vol: 0.14, bij: 6 }] },
  { C: S_Kust, teller: { label: 'June 1940', waarde: 'alone', pil: 'France has fallen' }, tekst: acc('after France falls, Britain stands almost ', 'alone'), klank: [{ src: 'val', vol: 0.12, bij: 4 }] },
  { C: S_Blitz, teller: { label: 'London', waarde: '1940-41', pil: 'the Blitz' }, tekst: acc('London burns. you walk the ruins and flash the ', 'V sign'), klank: [{ src: 'inslag', vol: 0.18, bij: 4 }] },
  { C: S_Standbeeld, teller: { label: 'Parliament Square', waarde: 'bronze', pil: 'statue since 1973' }, tekst: acc('in Britain, you stand in bronze outside ', 'Parliament'), klank: [{ src: 'munt', vol: 0.14, bij: 24 }] },
  { C: S_Bengalen, teller: { label: 'Bengal', waarde: '1943', pil: 'famine' }, tekst: acc('but in 1943, famine hits Bengal, and millions ', 'die'), klank: [{ src: 'val', vol: 0.12, bij: 6 }] },
  { C: S_Dossiers, teller: { label: 'Historians', waarde: 'disagree', pil: 'war or policy?' }, tekst: acc('some blame the war. others blame your decisions. historians still ', 'argue'), klank: [{ src: 'tik', vol: 0.12, bij: 50 }] },
  { C: S_Vlaggen, teller: { label: 'India / Britain', waarde: 'two views' }, tekst: acc('in India, many see a villain. in Britain, many see a ', 'hero'), klank: [{ src: 'glans', vol: 0.12, bij: 40 }] },
  { C: S_Nobel, teller: { label: '1953', waarde: 'Nobel Prize', pil: 'Literature' }, tekst: acc('in 1953, you win the Nobel Prize in ', 'Literature'), klank: [{ src: 'munt', vol: 0.16, bij: 24 }] },
  { C: S_Weegschaal, teller: { label: 'Your legacy', waarde: 'hero or villain?' }, tekst: acc('so which is it, hero or villain? you ', 'decide'), klank: [{ src: 'glans', vol: 0.16, bij: 30 }] },
];

export const CHURCHILL_STEM_A_DUUR = stemTotaal(CHURCHILL_STEM_A, 'CHURCHILL_STEM_A');
export const CHURCHILL_STEM_B_DUUR = stemTotaal(CHURCHILL_STEM_B, 'CHURCHILL_STEM_B');
export const CHURCHILL_STEM_C_DUUR = stemTotaal(CHURCHILL_STEM_C, 'CHURCHILL_STEM_C');
export const CHURCHILL_STEM_D_DUUR = stemTotaal(CHURCHILL_STEM_D, 'CHURCHILL_STEM_D');

/** Muziekbedden: elke versie een ander echt stuk (geen ruis-ambience). */
export const CHURCHILL_BED = { A: 'lokaal/caesar-muziek/m10.mp3', B: 'lokaal/saladin-muziek/h2.mp3', C: 'lokaal/saladin-muziek/h6.mp3', D: 'lokaal/stem-bed2.mp3' } as const;

export const WatAlsChurchillStem = ({ hook = 'A', bed }: { hook?: 'A' | 'B' | 'C' | 'D'; bed?: string }) => {
  const b = bed ?? CHURCHILL_BED[hook];
  const gedeeld = { bed: b, bedVol: 0.32, bedOnder: 0.15 };
  if (hook === 'A') return <StemMotor naam="CHURCHILL_STEM_A" scenes={SCÈNES_A} timing={CHURCHILL_STEM_A} wav="lokaal/churchill-A-stem.wav" {...gedeeld} />;
  if (hook === 'B') return <StemMotor naam="CHURCHILL_STEM_B" scenes={SCÈNES_B} timing={CHURCHILL_STEM_B} wav="lokaal/churchill-B-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
  if (hook === 'C') return <StemMotor naam="CHURCHILL_STEM_C" scenes={SCÈNES_C} timing={CHURCHILL_STEM_C} wav="lokaal/churchill-C-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
  return <StemMotor naam="CHURCHILL_STEM_D" scenes={SCÈNES_D} timing={CHURCHILL_STEM_D} wav="lokaal/churchill-D-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
};
