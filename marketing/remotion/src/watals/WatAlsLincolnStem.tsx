import {
  LincolnOpeningA, LincolnOpeningB, LincolnOpeningC, LincolnOpeningD,
  S_Baard, S_Bevel, S_Boot, S_Brief, S_Cellen, S_Debat, S_Edwin, S_Emancipatie, S_Everett, S_Hut, S_Huis, S_Kapitool, S_Octrooi, S_Rang,
  S_Robert, S_Spreekt, S_Taney, S_Telegram, S_Theater, S_Veld, S_Verkiezing, S_WeegschaalLi, S_Zug,
  S_1776, S_Boeken, S_Krant, S_Nacht, S_Publiek, S_Rede,
} from './LincolnKit';
import { LINCOLN_STEM_A } from './lincoln-stem-a';
import { LINCOLN_STEM_B } from './lincoln-stem-b';
import { LINCOLN_STEM_C } from './lincoln-stem-c';
import { LINCOLN_STEM_D } from './lincoln-stem-d';
import { LINCOLN_STEM_C85 } from './lincoln-stem-c85';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';

/**
 * Lincoln, vier stemversies voor zo 6 dec 2026 (A = hoofdreel 17:00, C 19:00, D 20:30, B 22:00 = IG-trials). Elke versie heeft een eigen hook,
 * eerste scène (andere lucht, licht, camerahoek, rekwisiet), eigen omslag, eigen scènevolgorde en een eigen muziekbed.
 *   A = "A stranger saves your son from a train. His brother shoots you." station, koud staalblauw, lage camera.
 *   B = "You're the only president with a patent. It lifts boats." werkplaats 1849, warm amber.
 *   C = "You speak for two minutes. The man before you spoke for two hours." Gettysburg, gouden herfstuur, hoge camera.
 *   D = "You end slavery. You also jail thousands without a trial." donker bureau met celdeur. Geen oordeel in het beeld.
 * De moord wordt nergens getoond (alleen theater van buiten, huis aan de overkant); geen lijden in beeld.
 */

const acc = (voor: string, woord: string, na = '') => [{ t: voor }, { t: woord, accent: true }, ...(na ? [{ t: na }] : [])];

const HUT: StemScène = { C: S_Hut, teller: { label: 'Kentucky', waarde: '1809', pil: 'one-room log cabin' }, tekst: acc('you are born in a one-room log cabin, with barely a year of ', 'school'), klank: [{ src: 'glans', vol: 0.12, bij: 20 }] };
const BAARD: StemScène = { C: S_Baard, teller: { label: 'October 1860', waarde: 'age 11', pil: 'a girl writes to you' }, tekst: acc('an eleven-year-old girl writes: grow a ', 'beard'), klank: [{ src: 'tik', vol: 0.12, bij: 30 }] };
const VERKIEZING: StemScène = { C: S_Verkiezing, teller: { label: '6 November 1860', waarde: 'elected', pil: 'seven states leave' }, tekst: acc('you are elected president, and seven states leave the ', 'Union'), klank: [{ src: 'inslag', vol: 0.14, bij: 8 }] };
const EMANCIPATIE: StemScène = { C: S_Emancipatie, teller: { label: '1 January 1863', waarde: 'signed', pil: 'Emancipation Proclamation' }, tekst: acc('in 1863, you sign the Emancipation ', 'Proclamation'), klank: [{ src: 'munt', vol: 0.14, bij: 40 }] };
const THEATER: StemScène = { C: S_Theater, teller: { label: '14 April 1865', waarde: "Ford's Theatre", pil: 'Washington' }, tekst: acc("you go to Ford's ", 'Theatre'), klank: [{ src: 'val', vol: 0.12, bij: 6 }] };
const ZUG: StemScène = { C: S_Zug, teller: { label: 'April-May 1865', waarde: 'Springfield', pil: 'funeral train' }, tekst: acc('a funeral train carries you ', 'home'), klank: [{ src: 'glans', vol: 0.12, bij: 20 }] };

const SCÈNES_A: StemScène[] = [
  { C: () => <LincolnOpeningA />, groot: { klein: 'BOOTH', tekst: '2 BROTHERS', grootte: 124 }, teller: { label: 'Your son Robert', waarde: 'saved', pil: 'by Edwin Booth' }, tekst: acc('A famous actor saves your son from a train. His brother shoots ', 'you', '.'), klank: [{ src: 'glans', vol: 0.14, bij: 6 }] },
  { C: S_Robert, teller: { label: 'Edwin Booth', waarde: 'actor', pil: "Robert's own account" }, tekst: acc('your son Robert later said it was the actor Edwin ', 'Booth'), klank: [{ src: 'tik', vol: 0.12, bij: 30 }] },
  HUT,
  BAARD,
  VERKIEZING,
  EMANCIPATIE,
  { C: S_Telegram, teller: { label: '9 April 1865', waarde: 'Lee', pil: 'surrenders to Grant' }, tekst: acc('on April 9th, General Lee ', 'surrenders'), klank: [{ src: 'inslag', vol: 0.12, bij: 10 }] },
  { ...THEATER, tekst: acc("five days later, you go to Ford's ", 'Theatre') },
  { C: S_Huis, teller: { label: '15 April 1865', waarde: 'age 56', pil: 'the next morning' }, tekst: acc("Edwin's younger brother shoots you. you die the next ", 'morning'), klank: [{ src: 'val', vol: 0.14, bij: 6 }] },
  ZUG,
  { C: S_Edwin, teller: { label: 'Edwin Booth', waarde: 'horrified', pil: 'by his brother' }, tekst: acc('Edwin Booth, who once saved your son, is ', 'horrified'), klank: [{ src: 'glans', vol: 0.12, bij: 30 }] },
];

const SCÈNES_B: StemScène[] = [
  { C: () => <LincolnOpeningB />, plaat: true, groot: { klein: 'LINCOLN', tekst: 'PATENT 6,469', grootte: 118 }, teller: { label: 'Patent', waarde: 'No. 6,469', pil: 'buoying vessels' }, tekst: acc("You're the only president with a patent. It lifts ", 'boats', '.'), klank: [{ src: 'inslag', vol: 0.18, bij: 20 }] },
  { C: S_Boot, teller: { label: '1849', waarde: 'air chambers', pil: 'lift steamboats' }, tekst: acc('in 1849, you design air chambers that lift steamboats over ', 'sandbars'), klank: [{ src: 'val', vol: 0.12, bij: 20 }] },
  { C: S_Octrooi, teller: { label: 'Patent', waarde: '6,469', pil: 'never used' }, tekst: acc('patent number 6,469. the invention is never ', 'used'), klank: [{ src: 'munt', vol: 0.14, bij: 40 }] },
  HUT,
  { C: S_Debat, teller: { label: '1858', waarde: 'Senate race', pil: 'lost to Douglas' }, tekst: acc('in 1858, you lose the Senate race, but the debates make you ', 'famous'), klank: [{ src: 'tik', vol: 0.1, bij: 40 }] },
  BAARD,
  VERKIEZING,
  EMANCIPATIE,
  { ...THEATER, tekst: acc("on April 14th, 1865, you are shot at Ford's ", 'Theatre') },
  ZUG,
  { C: S_Rang, teller: { label: 'Historians', waarde: 'top ranks', pil: 'greatest presidents' }, tekst: acc('historians still rank you among the ', 'greatest'), klank: [{ src: 'glans', vol: 0.16, bij: 30 }] },
];

export const SCÈNES_C: StemScène[] = [
  { C: () => <LincolnOpeningC />, plaat: true, groot: { klein: 'GETTYSBURG 1863', tekst: '2 MIN\nvs 2 HOURS', grootte: 128 }, teller: { label: 'Gettysburg', waarde: '2 min', pil: 'vs 2 hours' }, tekst: acc('You speak for two minutes. The man before you spoke for two ', 'hours', '.'), klank: [{ src: 'inslag', vol: 0.18, bij: 14 }] },
  { C: S_Everett, teller: { label: '19 November 1863', waarde: 'Everett', pil: 'about 2 hours' }, tekst: acc('Edward Everett speaks for about two ', 'hours'), klank: [{ src: 'tik', vol: 0.1, bij: 40 }] },
  { C: S_Spreekt, teller: { label: 'Gettysburg Address', waarde: '~270', pil: 'words' }, tekst: acc('then you rise and read about two hundred seventy ', 'words'), klank: [{ src: 'munt', vol: 0.14, bij: 24 }] },
  { C: S_Veld, teller: { label: 'July 1863', waarde: '~50,000', pil: 'casualties' }, tekst: acc('more than four months earlier, this ground saw about fifty thousand ', 'casualties'), klank: [{ src: 'val', vol: 0.12, bij: 6 }] },
  { C: S_Brief, teller: { label: '20 November 1863', waarde: 'Everett', pil: 'writes to you' }, tekst: acc('Everett writes: you came closer to the heart of it in two ', 'minutes'), klank: [{ src: 'glans', vol: 0.14, bij: 30 }] },
  HUT,
  BAARD,
  VERKIEZING,
  EMANCIPATIE,
  { ...THEATER, tekst: acc("five days after Lee surrenders, you are shot at Ford's ", 'Theatre') },
  ZUG,
];

const SCÈNES_D: StemScène[] = [
  { C: () => <LincolnOpeningD />, plaat: true, groot: { klein: '1861-1865', tekst: 'THOUSANDS\nJAILED', grootte: 128 }, teller: { label: 'Habeas corpus', waarde: 'suspended', pil: 'April 1861' }, tekst: acc('You fight to end slavery. You also jail thousands without a ', 'trial', '.'), klank: [{ src: 'glans', vol: 0.14, bij: 12 }] },
  { C: S_Bevel, teller: { label: 'April 1861', waarde: 'Baltimore', pil: 'habeas corpus suspended' }, tekst: acc('after Baltimore, you suspend habeas ', 'corpus'), klank: [{ src: 'inslag', vol: 0.14, bij: 10 }] },
  { C: S_Cellen, teller: { label: '1861-1865', waarde: 'thousands', pil: 'jailed without trial' }, tekst: acc('thousands are locked up without a ', 'trial'), klank: [{ src: 'val', vol: 0.12, bij: 6 }] },
  { C: S_Taney, teller: { label: 'May 1861', waarde: 'Chief Justice', pil: 'only Congress' }, tekst: acc('the Chief Justice says only Congress can. you ', 'ignore', ' him'), klank: [{ src: 'inslag', vol: 0.14, bij: 24 }] },
  { C: () => <S_Kapitool />, teller: { label: '4 July 1861', waarde: 'your message', pil: 'to Congress' }, tekst: acc('you ask: must every other law go unenforced, to keep one from being ', 'broken'), klank: [{ src: 'tik', vol: 0.1, bij: 40 }] },
  EMANCIPATIE,
  { C: () => <S_Kapitool amend />, teller: { label: 'January 1865', waarde: '13th Amendment', pil: 'passes Congress' }, tekst: acc('in 1865, you push the 13th Amendment through, to end ', 'slavery'), klank: [{ src: 'munt', vol: 0.14, bij: 24 }] },
  { ...THEATER, tekst: acc("five days after Lee surrenders, you are shot at Ford's ", 'Theatre') },
  ZUG,
  { C: S_WeegschaalLi, teller: { label: 'Your legacy', waarde: 'hero or tyrant?' }, tekst: acc('so which is it, hero or tyrant? you ', 'decide'), klank: [{ src: 'glans', vol: 0.16, bij: 30 }] },
];


/** 85-secondentest (4 dec 2026): de Gettysburg-versie met meer verhaal, dezelfde stem en hetzelfde bed; uitzondering op de 58 s-grens alleen voor deze compositie. */
export const C85_MAX = 87 * 30;
const SCÈNES_C85: StemScène[] = [
  SCÈNES_C[0],
  SCÈNES_C[1],
  SCÈNES_C[2],
  SCÈNES_C[3],
  { C: S_Nacht, teller: { label: '18 November 1863', waarde: 'revising', pil: "a lawyer's house" }, tekst: acc("the night before, you revise your speech in a lawyer's ", 'house'), klank: [{ src: 'tik', vol: 0.1, bij: 40 }] },
  { C: S_Rede, teller: { label: 'Opening words', waarde: '87 years', pil: 'four score and seven' }, tekst: acc('you begin with: four score and seven years ', 'ago'), klank: [{ src: 'munt', vol: 0.14, bij: 24 }] },
  { C: S_1776, teller: { label: '1776', waarde: '87 years back', pil: 'Declaration of Independence' }, tekst: acc('eighty-seven years back is 1776: the Declaration of ', 'Independence'), klank: [{ src: 'glans', vol: 0.14, bij: 30 }] },
  { C: S_Publiek, teller: { label: 'The ending', waarde: 'a promise', pil: 'of the people' }, tekst: acc('you end with a promise: government of the people, by the people, for the ', 'people'), klank: [{ src: 'glans', vol: 0.14, bij: 30 }] },
  { C: S_Krant, teller: { label: 'Newspapers', waarde: 'silly', pil: 'and flat' }, tekst: acc('some newspapers call your speech silly and ', 'flat'), klank: [{ src: 'tik', vol: 0.12, bij: 20 }] },
  SCÈNES_C[4],
  SCÈNES_C[5],
  { C: S_Boeken, teller: { label: 'Illinois', waarde: 'self-taught', pil: 'borrowed books' }, tekst: acc('you teach yourself law from borrowed ', 'books'), klank: [{ src: 'tik', vol: 0.1, bij: 40 }] },
  SCÈNES_C[6],
  SCÈNES_C[7],
  SCÈNES_C[8],
  { C: S_Telegram, teller: { label: '9 April 1865', waarde: 'Lee', pil: 'surrenders to Grant' }, tekst: acc('on April 9th, General Lee ', 'surrenders'), klank: [{ src: 'inslag', vol: 0.12, bij: 10 }] },
  { ...THEATER, tekst: acc("five days later, you are shot at Ford's ", 'Theatre') },
  ZUG,
  { C: S_Rang, teller: { label: 'Lincoln Memorial', waarde: 'carved in stone', pil: 'Gettysburg Address' }, tekst: acc('today, the Gettysburg Address is carved into the Lincoln ', 'Memorial'), klank: [{ src: 'glans', vol: 0.16, bij: 30 }] },
];

export const LINCOLN_STEM_A_DUUR = stemTotaal(LINCOLN_STEM_A, 'LINCOLN_STEM_A');
export const LINCOLN_STEM_B_DUUR = stemTotaal(LINCOLN_STEM_B, 'LINCOLN_STEM_B');
export const LINCOLN_STEM_C_DUUR = stemTotaal(LINCOLN_STEM_C, 'LINCOLN_STEM_C');
export const LINCOLN_STEM_D_DUUR = stemTotaal(LINCOLN_STEM_D, 'LINCOLN_STEM_D');
export const LINCOLN_STEM_C85_DUUR = stemTotaal(LINCOLN_STEM_C85, 'LINCOLN_STEM_C85', C85_MAX);

/** Muziekbedden: elke versie een ander echt stuk (geen ruis-ambience). */
export const LINCOLN_BED = { A: 'lokaal/caesar-muziek/m10.mp3', B: 'lokaal/saladin-muziek/h2.mp3', C: 'lokaal/saladin-muziek/h6.mp3', D: 'lokaal/stem-bed2.mp3', C85: 'lokaal/saladin-muziek/h6.mp3' } as const;

export const WatAlsLincolnStem = ({ hook = 'A', bed }: { hook?: 'A' | 'B' | 'C' | 'D' | 'C85'; bed?: string }) => {
  const b = bed ?? LINCOLN_BED[hook];
  const gedeeld = { bed: b, bedVol: 0.32, bedOnder: 0.15 };
  if (hook === 'A') return <StemMotor naam="LINCOLN_STEM_A" scenes={SCÈNES_A} timing={LINCOLN_STEM_A} wav="lokaal/lincoln-A-stem.wav" {...gedeeld} />;
  if (hook === 'B') return <StemMotor naam="LINCOLN_STEM_B" scenes={SCÈNES_B} timing={LINCOLN_STEM_B} wav="lokaal/lincoln-B-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
  if (hook === 'C') return <StemMotor naam="LINCOLN_STEM_C" scenes={SCÈNES_C} timing={LINCOLN_STEM_C} wav="lokaal/lincoln-C-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
  if (hook === 'C85') return <StemMotor naam="LINCOLN_STEM_C85" scenes={SCÈNES_C85} timing={LINCOLN_STEM_C85} wav="lokaal/lincoln-C85-stem.wav" plaatTop={1290} plaatTellerY={0} max={C85_MAX} {...gedeeld} />;
  return <StemMotor naam="LINCOLN_STEM_D" scenes={SCÈNES_D} timing={LINCOLN_STEM_D} wav="lokaal/lincoln-D-stem.wav" plaatTop={1290} plaatTellerY={0} {...gedeeld} />;
};
