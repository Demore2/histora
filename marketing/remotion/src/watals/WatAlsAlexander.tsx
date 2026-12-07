import { AbsoluteFill, Freeze, Sequence } from 'remotion';
import {
  BIB, OpenA, OpenB, OpenC, OpenD, OpenE, OpenF,
  S_Alexandria, S_Babylon, S_Bed, S_Erben, S_Filip, S_Gaugamela, S_Graf, S_Granicus, S_Hefaistion, S_Hyphasis, S_Issos, S_Knoop,
  S_Paard, S_Persepolis, S_Ring, S_School, S_Soldaten, S_Tafel, S_Theorie, S_Tyrus, S_Zelt,
} from './AlexanderKit';
import { Kader } from './OmslagenStem';
import { StemMotor, stemTotaal, type StemScène, type Zin } from './StemMotor';

/**
 * What if you were Alexander the Great? Zes muziekversies (geen stem, "Amour plastique" ingebakken vanaf 0:14) voor di 8 dec 2026.
 * A = hoofdreel, B-F = IG-trials. Elke versie heeft een eigen eerste scène, eigen omslag, eigen eerste ~15 s (vier eigen scènes)
 * en daarna een andere selectie en volgorde uit dezelfde bibliotheek.
 *   A "You never lose a battle. A fever kills you at 32."            Babylon, blauwgrijze dageraad          (getal bovenin: 32)
 *   B "At dinner, drunk, you kill the man who saved your life."      feestzaal, amber/bordeaux              (geen getal)
 *   C "No one can ride this horse. You're a boy, and you see why."   weide, felblauw en groen               (geen getal)
 *   D "The city is on an island. So you build a road into the sea."  kust bij Tyrus, paars-oranje avond     (getal bovenin: 7 MONTHS)
 *   E "Legend says whoever unties this knot rules Asia. You don't untie it."  Gordium, bleek zandgeel        (geen getal; paar met D)
 *   F "You burn the palace of Persia's kings. Hero or tyrant?"       Persepolis, nacht en vuur              (geen getal)
 */

export type AlexHook = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

const acc = (voor: string, woord: string, na = '') => [{ t: voor }, { t: woord, accent: true }, ...(na ? [{ t: na }] : [])];

const KL = {
  glans: (bij = 20) => [{ src: 'glans', vol: 0.12, bij }],
  tik: (bij = 30) => [{ src: 'tik', vol: 0.12, bij }],
  inslag: (bij = 10) => [{ src: 'inslag', vol: 0.14, bij }],
  val: (bij = 8) => [{ src: 'val', vol: 0.12, bij }],
  munt: (bij = 30) => [{ src: 'munt', vol: 0.14, bij }],
};

type Def = Omit<StemScène, 'C'> & { C: React.FC };
const D = (C: React.FC, label: string, waarde: string, pil: string, tekst: ReturnType<typeof acc>, klank = KL.tik()): Def => ({ C, teller: { label, waarde, pil }, tekst, klank });

/** Standaardregels per bibliotheekscène (een versie mag er een eigen regel overheen leggen). */
const LIB: Record<string, Def> = {
  Bed: D(S_Bed, 'June 323 BC', 'fever', 'after a feast', acc('after a drinking party in Babylon, a fever starts. it does not ', 'break'), KL.val()),
  Theorie: D(S_Theorie, 'Cause of death', 'unknown', 'still debated', acc('typhoid, malaria, poison? nobody knows ', 'why'), KL.glans()),
  Ring: D(S_Ring, 'Your empire', '"to the strongest"', 'Arrian, Curtius', acc('they say you whisper who inherits: to the ', 'strongest'), KL.munt()),
  Soldaten: D(S_Soldaten, 'June 323 BC', 'farewell', 'Arrian', acc('your soldiers file past your bed. you can only ', 'nod'), KL.glans()),
  Erben: D(S_Erben, 'After 323 BC', 'generals', 'rivals for decades', acc('your generals fight over your empire for ', 'decades'), KL.inslag()),
  Graf: D(S_Graf, 'Alexandria', 'your tomb', 'lost today', acc('your body is taken to Egypt. today nobody knows where you ', 'lie'), KL.glans()),
  School: D(S_School, '343 BC', 'Aristotle', 'your teacher', acc('Aristotle teaches you, and you take his Iliad to ', 'war'), KL.tik()),
  Paard: D(S_Paard, 'Pella', 'Bucephalus', '13 talents', acc('you turn the horse toward the sun, away from its own ', 'shadow'), KL.glans(14)),
  Filip: D(S_Filip, 'Plutarch', 'Philip', 'proud father', acc('your father says: Macedon is too ', 'small', ' for you'), KL.munt(20)),
  Granicus: D(S_Granicus, '334 BC', 'Granicus', 'Cleitus saves you', acc('at the Granicus, Cleitus stops a blow aimed at your ', 'head'), KL.inslag(14)),
  Tafel: D(S_Tafel, '328 BC', 'Samarkand', 'a drinking party', acc('at a drinking party, Cleitus says your father did ', 'greater', ' things'), KL.val(10)),
  Zelt: D(S_Zelt, '3 days', 'no food', 'Arrian', acc('you lie in your tent for three days and will not ', 'eat'), KL.glans(30)),
  Hyphasis: D(S_Hyphasis, '326 BC', '8 years', 'Beas river', acc('after eight years, your army refuses to go one step ', 'further'), KL.inslag(12)),
  Knoop: D(S_Knoop, '333 BC', 'Gordium', 'legend', acc('you cut through the knot with your sword, or so they ', 'say'), KL.inslag(24)),
  Issos: D(S_Issos, '333 BC', 'Issus', "Darius' mother", acc('his mother bows to the wrong man. you say: he too is ', 'Alexander'), KL.tik(40)),
  Tyrus: D(S_Tyrus, '332 BC', '7 months', 'Tyre falls', acc('after seven months of siege, the island city of Tyre ', 'falls'), KL.inslag(18)),
  Alexandria: D(S_Alexandria, '331 BC', 'Alexandria', 'barley flour', acc('you found Alexandria and draw its streets in barley ', 'flour'), KL.tik(36)),
  Gaugamela: D(S_Gaugamela, '331 BC', 'Gaugamela', 'outnumbered', acc('at Gaugamela, a far bigger Persian army faces you. you ', 'win'), KL.inslag(8)),
  Persepolis: D(S_Persepolis, '330 BC', 'Persepolis', 'palace burns', acc('after a feast, the royal palace goes up in ', 'flames'), KL.val(10)),
  Hefaistion: D(S_Hefaistion, '324 BC', 'Hephaestion', 'dies', acc("your closest friend dies. in grief, you have the horses' manes ", 'cut'), KL.val(10)),
  Babylon: D(S_Babylon, '323 BC', 'Babylon', 'seers warn you', acc('seers warn you not to enter Babylon. you go in ', 'anyway'), KL.tik(36)),
};

type Open = { C: React.FC; groot: { klein: string; tekst: string; grootte: number }; teller: { label: string; waarde: string; pil: string }; tekst: ReturnType<typeof acc>; plaat: boolean; klank: ReturnType<typeof KL.glans> };

const OPEN: Record<AlexHook, Open> = {
  A: { C: () => <OpenA />, groot: { klein: 'UNDEFEATED', tekst: 'DEAD AT 32', grootte: 150 }, teller: { label: 'Babylon', waarde: '323 BC', pil: 'age 32' }, tekst: acc('You never lose a battle. A fever kills you at ', '32', '.'), plaat: false, klank: KL.glans(6) },
  B: { C: () => <OpenB />, groot: { klein: 'THE MAN WHO', tekst: 'SAVED YOUR\nLIFE', grootte: 150 }, teller: { label: 'Samarkand', waarde: '328 BC', pil: 'Cleitus' }, tekst: acc('At dinner, drunk, you kill the man who saved your ', 'life', '.'), plaat: true, klank: KL.inslag(14) },
  C: { C: () => <OpenC />, groot: { klein: 'BUCEPHALUS', tekst: 'NO ONE\nCOULD RIDE HIM', grootte: 104 }, teller: { label: 'Pella', waarde: 'a boy', pil: 'Bucephalus' }, tekst: acc("No one can ride this horse. You're a boy, and you see ", 'why', '.'), plaat: false, klank: KL.glans(8) },
  D: { C: () => <OpenD />, groot: { klein: 'TYRE 332 BC', tekst: '7 MONTHS\nINTO THE SEA', grootte: 124 }, teller: { label: 'Tyre', waarde: '332 BC', pil: '7 months' }, tekst: acc('The city is on an island. So you build a road into the ', 'sea', '.'), plaat: true, klank: KL.inslag(14) },
  E: { C: () => <OpenE />, groot: { klein: 'GORDIUM 333 BC', tekst: 'THE KNOT\nNO ONE UNTIED', grootte: 98 }, teller: { label: 'Gordium', waarde: '333 BC', pil: 'legend' }, tekst: acc("Legend says whoever unties this knot rules Asia. You don't ", 'untie', ' it.'), plaat: false, klank: KL.glans(8) },
  F: { C: () => <OpenF />, groot: { klein: 'PERSEPOLIS 330 BC', tekst: 'HERO OR\nTYRANT?', grootte: 150 }, teller: { label: 'Persepolis', waarde: '330 BC', pil: 'palace burns' }, tekst: acc("You burn the palace of Persia's kings. Hero or ", 'tyrant', '?'), plaat: true, klank: KL.val(10) },
};

/** Per versie: de scènes na de opening. De eerste drie (met de opening de eerste ~15 s) komen in geen andere versie vooraan. */
const VOLGORDE: Record<AlexHook, string[]> = {
  A: ['Bed', 'Theorie', 'Ring', 'Paard', 'Granicus', 'Issos', 'Tyrus', 'Gaugamela', 'Hyphasis', 'Hefaistion', 'Babylon', 'Soldaten', 'Graf'],
  B: ['Granicus', 'Tafel', 'Zelt', 'Issos', 'Gaugamela', 'Persepolis', 'Hyphasis', 'Hefaistion', 'Babylon', 'Bed', 'Ring', 'Erben', 'Graf'],
  C: ['Paard', 'Filip', 'School', 'Granicus', 'Knoop', 'Tyrus', 'Alexandria', 'Gaugamela', 'Persepolis', 'Hyphasis', 'Hefaistion', 'Bed', 'Graf'],
  D: ['Tyrus', 'Alexandria', 'Gaugamela', 'Issos', 'Persepolis', 'Tafel', 'Hyphasis', 'Hefaistion', 'Babylon', 'Bed', 'Ring', 'Erben', 'Graf'],
  E: ['Knoop', 'Issos', 'Hyphasis', 'School', 'Paard', 'Granicus', 'Tyrus', 'Alexandria', 'Gaugamela', 'Persepolis', 'Babylon', 'Soldaten', 'Graf'],
  F: ['Persepolis', 'Hefaistion', 'Babylon', 'Tyrus', 'Issos', 'Alexandria', 'Tafel', 'Zelt', 'Gaugamela', 'Hyphasis', 'Soldaten', 'Erben', 'Graf'],
};

/** Eigen regels waar het verhaal van de versie dat vraagt (anders de standaardregel van de bibliotheek). */
const REGEL: Partial<Record<AlexHook, Record<string, Def>>> = {
  A: { Paard: D(S_Paard, 'Pella', 'Bucephalus', 'it began with a horse', acc('it began with a horse nobody could ', 'ride'), KL.glans(14)) },
  B: {
    Granicus: D(S_Granicus, '334 BC', 'Granicus', 'Cleitus saves you', acc('years earlier, Cleitus stopped a blow aimed at your ', 'head'), KL.inslag(14)),
    Tafel: D(S_Tafel, '328 BC', 'Samarkand', 'Arrian, Plutarch', acc('he says your father did greater things. you reach for a ', 'spear'), KL.val(10)),
    Zelt: D(S_Zelt, '3 days', 'no food', 'Arrian', acc('then you lie in your tent for three days, and will not ', 'eat'), KL.glans(30)),
  },
  F: {
    Tyrus: D(S_Tyrus, '332 BC', 'Tyre', 'thousands enslaved', acc('Tyre falls, and thousands of its people are sold as ', 'slaves'), KL.val(14)),
    Issos: D(S_Issos, '333 BC', 'Issus', 'a rival\'s family', acc("you treat Darius's captured mother with respect: he too is ", 'Alexander'), KL.tik(40)),
    Alexandria: D(S_Alexandria, '331 BC', 'Alexandria', 'a city built', acc('you also found cities: Alexandria in ', 'Egypt'), KL.tik(36)),
    Soldaten: D(S_Soldaten, 'June 323 BC', 'farewell', 'Arrian', acc('at 32, your soldiers file past your bed. so which is it? you ', 'decide'), KL.glans()),
  },
  D: { Alexandria: D(S_Alexandria, '331 BC', 'Alexandria', 'barley flour', acc('in Egypt you plan a new city with barley ', 'flour'), KL.tik(36)) },
};

const FR_OPEN = 120;
const FR_MID = 112;
const FR_LAATSTE = 210;

export const alexFrames = (hook: AlexHook): number[] => {
  const n = 1 + VOLGORDE[hook].length;
  return Array.from({ length: n }, (_, i) => (i === 0 ? FR_OPEN : i === n - 1 ? FR_LAATSTE : FR_MID));
};

/** Synthetische tijdlijn zodat StemMotor precies zoveel frames per scène geeft (geen stem, alleen de maten). */
const tijdlijn = (hook: AlexHook): Zin[] => {
  const fr = alexFrames(hook);
  let t = 0;
  return fr.map((f, i) => {
    const v = i === fr.length - 1 ? f - 100 : f - 6;
    const begin = t;
    const eind = begin + (v - 0.5) / 30;
    t = eind + 0.1;
    return { i, begin, eind, zin: '' };
  });
};

const scènes = (hook: AlexHook): StemScène[] => {
  const o = OPEN[hook];
  const eerste: StemScène = { C: o.C, groot: o.groot, teller: o.teller, tekst: o.tekst, plaat: o.plaat, klank: o.klank };
  return [eerste, ...VOLGORDE[hook].map((k) => REGEL[hook]?.[k] ?? LIB[k])];
};

export const alexDuur = (hook: AlexHook) => stemTotaal(tijdlijn(hook), `ALEXANDER_${hook}`);

export const WatAlsAlexander = ({ hook = 'A', cta }: { hook?: AlexHook; cta?: 'dm' | 'standaard' }) => (
  <StemMotor
    cta={cta}
    naam={`ALEXANDER_${hook}`}
    scenes={scènes(hook)}
    timing={tijdlijn(hook)}
    wav="lokaal/amour-plastique.mp3"
    bed="lokaal/amour-plastique.mp3"
    zonderStem
    bedVanaf={14}
    bedVol={0.9}
    plaatTop={1290}
    plaatTellerY={0}
  />
);

/* ---------- omslagen ---------- */

const OM = {
  A: { klein: 'UNDEFEATED', groot: 'DEAD\nAT 32', grootte: 200, C: OpenA },
  B: { klein: 'THE MAN WHO', groot: 'SAVED YOUR\nLIFE', grootte: 170, C: OpenB },
  C: { klein: 'BUCEPHALUS', groot: 'NO ONE\nCOULD RIDE HIM', grootte: 104, C: OpenC },
  D: { klein: 'TYRE 332 BC', groot: '7 MONTHS\nINTO THE SEA', grootte: 136, C: OpenD },
  E: { klein: 'GORDIUM 333 BC', groot: 'THE KNOT\nNO ONE UNTIED', grootte: 98, C: OpenE },
  F: { klein: 'PERSEPOLIS', groot: 'HERO OR\nTYRANT?', grootte: 172, C: OpenF },
} as const;

export const OmslagAlexander = ({ hook = 'A' }: { hook?: AlexHook }) => {
  const m = OM[hook];
  return (
    <Kader klein={m.klein} groot={m.groot} grootte={m.grootte}>
      <m.C omslag />
    </Kader>
  );
};

/** Contactblad: elke opening (frame 0) en elke bibliotheekscène (frame 60), één frame per scène, om snel te controleren. */
const ALLE = [
  ...(['A', 'B', 'C', 'D', 'E', 'F'] as const).map((h) => ({ C: OPEN[h].C, f: 0 })),
  ...Object.values(BIB).map((C) => ({ C, f: 60 })),
];
const MOMENTEN = [2, 55, 108];
export const ALEX_CONTACT_DUUR = ALLE.length * MOMENTEN.length;
export const AlexanderContact = () => (
  <AbsoluteFill>
    {ALLE.flatMap((s, i) =>
      MOMENTEN.map((m, k) => (
        <Sequence key={`${i}-${k}`} from={i * MOMENTEN.length + k} durationInFrames={1}>
          <Freeze frame={m}>
            <s.C />
          </Freeze>
        </Sequence>
      )),
    )}
  </AbsoluteFill>
);

/** Strook van 7 momenten over vier scènes die extra aandacht kregen (Alexandria, Soldaten, Knoop, Hyphasis). */
const STRIP = [S_Alexandria, S_Soldaten, S_Knoop, S_Hyphasis, S_Theorie, S_Hefaistion];
const STRIP_M = [0, 17, 35, 52, 70, 87, 104];
export const ALEX_STRIP_DUUR = STRIP.length * STRIP_M.length;
export const AlexanderStrip = () => (
  <AbsoluteFill>
    {STRIP.flatMap((C, i) =>
      STRIP_M.map((m, k) => (
        <Sequence key={`${i}-${k}`} from={i * STRIP_M.length + k} durationInFrames={1}>
          <Freeze frame={m}>
            <C />
          </Freeze>
        </Sequence>
      )),
    )}
  </AbsoluteFill>
);
