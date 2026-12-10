import type { Verhaal } from '@/constants/types';

import { vertaalbareVelden, vertaalSleutel } from './sleutel';
import abrahamLincolnNl from './nl/abraham-lincoln';
import adolfHitlerNl from './nl/adolf-hitler';
import albertEinsteinNl from './nl/albert-einstein';
import alexanderTheGreatNl from './nl/alexander-the-great';
import ashokaMauryaNl from './nl/ashoka-maurya';
import blackDeathNl from './nl/black-death';
import catherineTheGreatNl from './nl/catherine-the-great';
import charlemagneNl from './nl/charlemagne';
import charlesDarwinNl from './nl/charles-darwin';
import christopherColumbusNl from './nl/christopher-columbus';
import cleopatraNl from './nl/cleopatra';
import elizabethINl from './nl/elizabeth-i';
import fallOfConstantinopleNl from './nl/fall-of-constantinople';
import fallOfTheBerlinWallNl from './nl/fall-of-the-berlin-wall';
import florenceNightingaleNl from './nl/florence-nightingale';
import galileoGalileiNl from './nl/galileo-galilei';
import genghisKhanNl from './nl/genghis-khan';
import hannibalNl from './nl/hannibal';
import harrietTubmanNl from './nl/harriet-tubman';
import henryViiiNl from './nl/henry-viii';
import hernanCortesNl from './nl/hernan-cortes';
import jamesWattNl from './nl/james-watt';
import joanOfArcNl from './nl/joan-of-arc';
import johannesGutenbergNl from './nl/johannes-gutenberg';
import johnFKennedyNl from './nl/john-f-kennedy';
import josephStalinNl from './nl/joseph-stalin';
import juliusCaesarNl from './nl/julius-caesar';
import leonardoDaVinciNl from './nl/leonardo-da-vinci';
import louisXivNl from './nl/louis-xiv';
import mahatmaGandhiNl from './nl/mahatma-gandhi';
import malalaYousafzaiNl from './nl/malala-yousafzai';
import mansaMusaNl from './nl/mansa-musa';
import maoZedongNl from './nl/mao-zedong';
import marcoPoloNl from './nl/marco-polo';
import marieAntoinetteNl from './nl/marie-antoinette';
import marieCurieNl from './nl/marie-curie';
import martinLutherNl from './nl/martin-luther';
import martinLutherKingJrNl from './nl/martin-luther-king-jr';
import moonLandingNl from './nl/moon-landing';
import napoleonBonaparteNl from './nl/napoleon-bonaparte';
import neilArmstrongNl from './nl/neil-armstrong';
import nelsonMandelaNl from './nl/nelson-mandela';
import neroNl from './nl/nero';
import nikolaTeslaNl from './nl/nikola-tesla';
import ottoVonBismarckNl from './nl/otto-von-bismarck';
import pompeiiDisasterNl from './nl/pompeii-disaster';
import qinShiHuangNl from './nl/qin-shi-huang';
import queenVictoriaNl from './nl/queen-victoria';
import richardTheLionheartNl from './nl/richard-the-lionheart';
import romeRiseNl from './nl/rome-rise';
import saladinNl from './nl/saladin';
import socratesNl from './nl/socrates';
import spartacusNl from './nl/spartacus';
import steveJobsNl from './nl/steve-jobs';
import suleimanTheMagnificentNl from './nl/suleiman-the-magnificent';
import thomasEdisonNl from './nl/thomas-edison';
import tutankhamunNl from './nl/tutankhamun';
import vladTheImpalerNl from './nl/vlad-the-impaler';
import williamTheConquerorNl from './nl/william-the-conqueror';
import winstonChurchillNl from './nl/winston-churchill';
import elizabethIiNl from './nl/elizabeth-ii';
import popeFrancisNl from './nl/pope-francis';
import wangariMaathaiNl from './nl/wangari-maathai';
import stephenHawkingNl from './nl/stephen-hawking';
import angelaMerkelNl from './nl/angela-merkel';
import timBernersLeeNl from './nl/tim-berners-lee';
import barackObamaNl from './nl/barack-obama';
import september11AttacksNl from './nl/september-11-attacks';
import chernobylDisasterNl from './nl/chernobyl-disaster';
import dDayNl from './nl/d-day';
import russianRevolutionNl from './nl/russian-revolution';
import firstWorldWarNl from './nl/first-world-war';
import titanicNl from './nl/titanic';
import californiaGoldRushNl from './nl/california-gold-rush';
import stormingOfTheBastilleNl from './nl/storming-of-the-bastille';
import franseRevolutieNl from './nl/french-revolution';
import greatWallOfChinaNl from './nl/great-wall-of-china';
import kalingaWarNl from './nl/kalinga-war';
import riseOfGreeceNl from './nl/rise-of-greece';
import thePyramidsNl from './nl/the-pyramids';
import charlemagnesEmpireNl from './nl/charlemagnes-empire';
import battleOfHastingsNl from './nl/battle-of-hastings';
import theCrusadesNl from './nl/the-crusades';
import theMongolEmpireNl from './nl/the-mongol-empire';
import malisGoldenAgeNl from './nl/malis-golden-age';
import hundredYearsWarNl from './nl/hundred-years-war';
import thePrintingPressNl from './nl/the-printing-press';
import theRenaissanceNl from './nl/the-renaissance';
import columbusAmericasNl from './nl/columbus-americas';
import theReformationNl from './nl/the-reformation';
import fallOfTheAztecEmpireNl from './nl/fall-of-the-aztec-empire';
import ottomanGoldenAgeNl from './nl/ottoman-golden-age';
import englandBreaksWithRomeNl from './nl/england-breaks-with-rome';
import scientificRevolutionNl from './nl/scientific-revolution';
import spanishArmadaNl from './nl/spanish-armada';
import versaillesSunKingNl from './nl/versailles-sun-king';
import riseOfRussiaNl from './nl/rise-of-russia';
import ageOfSteamNl from './nl/age-of-steam';
import napoleonicWarsNl from './nl/napoleonic-wars';
import theoryOfEvolutionNl from './nl/theory-of-evolution';
import victorianAgeNl from './nl/victorian-age';
import undergroundRailroadNl from './nl/underground-railroad';
import crimeanWarNl from './nl/crimean-war';
import americanCivilWarNl from './nl/american-civil-war';
import germanUnificationNl from './nl/german-unification';
import warOfTheCurrentsNl from './nl/war-of-the-currents';
import discoveryOfRadioactivityNl from './nl/discovery-of-radioactivity';
import riseOfNaziGermanyNl from './nl/rise-of-nazi-germany';
import secondWorldWarNl from './nl/second-world-war';
import atomicBombNl from './nl/atomic-bomb';
import indiasIndependenceNl from './nl/indias-independence';
import chineseRevolutionNl from './nl/chinese-revolution';
import civilRightsMovementNl from './nl/civil-rights-movement';
import cubanMissileCrisisNl from './nl/cuban-missile-crisis';
import fightForThePlanetNl from './nl/fight-for-the-planet';
import huntForBlackHolesNl from './nl/hunt-for-black-holes';
import birthOfTheInternetNl from './nl/birth-of-the-internet';
import computerInYourPocketNl from './nl/computer-in-your-pocket';
import warInAfghanistanNl from './nl/war-in-afghanistan';
import financialCrisis2008Nl from './nl/financial-crisis-2008';
import covid19PandemicNl from './nl/covid-19-pandemic';
import magnaCartaNl from './nl/magna-carta';
import arabSpringNl from './nl/arab-spring';
import humanGenomeNl from './nl/human-genome';
import endOfApartheidNl from './nl/end-of-apartheid';
import endOfTheBritishEmpireNl from './nl/end-of-the-british-empire';
import babylonHammurabiNl from './nl/babylon-hammurabi';
import trojanWarNl from './nl/trojan-war';
import persianEmpireNl from './nl/persian-empire';
import fallOfRomeNl from './nl/fall-of-rome';
import dutchEastIndiaCompanyNl from './nl/dutch-east-india-company';
import atlanticSlaveTradeNl from './nl/atlantic-slave-trade';

// Vertalingen van de verhaaltekst, één bestand per verhaal per taal, gesleuteld op
// `vertaalSleutel(en)`. Bewust een expliciete lijst (zoals CHARACTER_IMAGES): een verhaal dat
// hier ontbreekt is Engels, en `npm run content:vertaling` laat zien welke dat zijn.
// Werkwijze: `npm run content:vertaling -- --toon <id>` geeft sleutel + Engelse tekst van elk
// onvertaald veld; schrijf `nl/<id>.ts` en voeg hem hieronder toe.
export type Vertaaltabel = Record<string, string>;

const NL: Record<string, Vertaaltabel> = {
  'abraham-lincoln': abrahamLincolnNl,
  'adolf-hitler': adolfHitlerNl,
  'albert-einstein': albertEinsteinNl,
  'alexander-the-great': alexanderTheGreatNl,
  'ashoka-maurya': ashokaMauryaNl,
  'black-death': blackDeathNl,
  'catherine-the-great': catherineTheGreatNl,
  'charlemagne': charlemagneNl,
  'charles-darwin': charlesDarwinNl,
  'christopher-columbus': christopherColumbusNl,
  'cleopatra': cleopatraNl,
  'elizabeth-i': elizabethINl,
  'fall-of-constantinople': fallOfConstantinopleNl,
  'fall-of-the-berlin-wall': fallOfTheBerlinWallNl,
  'florence-nightingale': florenceNightingaleNl,
  'galileo-galilei': galileoGalileiNl,
  'genghis-khan': genghisKhanNl,
  'hannibal': hannibalNl,
  'harriet-tubman': harrietTubmanNl,
  'henry-viii': henryViiiNl,
  'hernan-cortes': hernanCortesNl,
  'james-watt': jamesWattNl,
  'joan-of-arc': joanOfArcNl,
  'johannes-gutenberg': johannesGutenbergNl,
  'john-f-kennedy': johnFKennedyNl,
  'joseph-stalin': josephStalinNl,
  'julius-caesar': juliusCaesarNl,
  'leonardo-da-vinci': leonardoDaVinciNl,
  'louis-xiv': louisXivNl,
  'mahatma-gandhi': mahatmaGandhiNl,
  'malala-yousafzai': malalaYousafzaiNl,
  'mansa-musa': mansaMusaNl,
  'mao-zedong': maoZedongNl,
  'marco-polo': marcoPoloNl,
  'marie-antoinette': marieAntoinetteNl,
  'marie-curie': marieCurieNl,
  'martin-luther': martinLutherNl,
  'martin-luther-king-jr': martinLutherKingJrNl,
  'moon-landing': moonLandingNl,
  'napoleon-bonaparte': napoleonBonaparteNl,
  'neil-armstrong': neilArmstrongNl,
  'nelson-mandela': nelsonMandelaNl,
  'nero': neroNl,
  'nikola-tesla': nikolaTeslaNl,
  'otto-von-bismarck': ottoVonBismarckNl,
  'pompeii-disaster': pompeiiDisasterNl,
  'qin-shi-huang': qinShiHuangNl,
  'queen-victoria': queenVictoriaNl,
  'richard-the-lionheart': richardTheLionheartNl,
  'rome-rise': romeRiseNl,
  'saladin': saladinNl,
  'socrates': socratesNl,
  'spartacus': spartacusNl,
  'steve-jobs': steveJobsNl,
  'suleiman-the-magnificent': suleimanTheMagnificentNl,
  'thomas-edison': thomasEdisonNl,
  'tutankhamun': tutankhamunNl,
  'vlad-the-impaler': vladTheImpalerNl,
  'william-the-conqueror': williamTheConquerorNl,
  'winston-churchill': winstonChurchillNl,
  'elizabeth-ii': elizabethIiNl,
  'pope-francis': popeFrancisNl,
  'wangari-maathai': wangariMaathaiNl,
  'stephen-hawking': stephenHawkingNl,
  'angela-merkel': angelaMerkelNl,
  'tim-berners-lee': timBernersLeeNl,
  'barack-obama': barackObamaNl,
  'september-11-attacks': september11AttacksNl,
  'chernobyl-disaster': chernobylDisasterNl,
  'd-day': dDayNl,
  'russian-revolution': russianRevolutionNl,
  'first-world-war': firstWorldWarNl,
  'titanic': titanicNl,
  'california-gold-rush': californiaGoldRushNl,
  'storming-of-the-bastille': stormingOfTheBastilleNl,
  'french-revolution': franseRevolutieNl,
  'great-wall-of-china': greatWallOfChinaNl,
  'kalinga-war': kalingaWarNl,
  'rise-of-greece': riseOfGreeceNl,
  'the-pyramids': thePyramidsNl,
  'charlemagnes-empire': charlemagnesEmpireNl,
  'battle-of-hastings': battleOfHastingsNl,
  'the-crusades': theCrusadesNl,
  'the-mongol-empire': theMongolEmpireNl,
  'malis-golden-age': malisGoldenAgeNl,
  'hundred-years-war': hundredYearsWarNl,
  'the-printing-press': thePrintingPressNl,
  'the-renaissance': theRenaissanceNl,
  'columbus-americas': columbusAmericasNl,
  'the-reformation': theReformationNl,
  'fall-of-the-aztec-empire': fallOfTheAztecEmpireNl,
  'ottoman-golden-age': ottomanGoldenAgeNl,
  'england-breaks-with-rome': englandBreaksWithRomeNl,
  'scientific-revolution': scientificRevolutionNl,
  'spanish-armada': spanishArmadaNl,
  'versailles-sun-king': versaillesSunKingNl,
  'rise-of-russia': riseOfRussiaNl,
  'age-of-steam': ageOfSteamNl,
  'napoleonic-wars': napoleonicWarsNl,
  'theory-of-evolution': theoryOfEvolutionNl,
  'victorian-age': victorianAgeNl,
  'underground-railroad': undergroundRailroadNl,
  'crimean-war': crimeanWarNl,
  'american-civil-war': americanCivilWarNl,
  'german-unification': germanUnificationNl,
  'war-of-the-currents': warOfTheCurrentsNl,
  'discovery-of-radioactivity': discoveryOfRadioactivityNl,
  'rise-of-nazi-germany': riseOfNaziGermanyNl,
  'second-world-war': secondWorldWarNl,
  'atomic-bomb': atomicBombNl,
  'indias-independence': indiasIndependenceNl,
  'chinese-revolution': chineseRevolutionNl,
  'civil-rights-movement': civilRightsMovementNl,
  'cuban-missile-crisis': cubanMissileCrisisNl,
  'fight-for-the-planet': fightForThePlanetNl,
  'hunt-for-black-holes': huntForBlackHolesNl,
  'birth-of-the-internet': birthOfTheInternetNl,
  'computer-in-your-pocket': computerInYourPocketNl,
  'war-in-afghanistan': warInAfghanistanNl,
  'financial-crisis-2008': financialCrisis2008Nl,
  'covid-19-pandemic': covid19PandemicNl,
  'magna-carta': magnaCartaNl,
  'arab-spring': arabSpringNl,
  'human-genome': humanGenomeNl,
  'end-of-apartheid': endOfApartheidNl,
  'end-of-the-british-empire': endOfTheBritishEmpireNl,
  'babylon-hammurabi': babylonHammurabiNl,
  'trojan-war': trojanWarNl,
  'persian-empire': persianEmpireNl,
  'fall-of-rome': fallOfRomeNl,
  'dutch-east-india-company': dutchEastIndiaCompanyNl,
  'atlantic-slave-trade': atlanticSlaveTradeNl,
};

export const VERTALINGEN = { nl: NL } as const;

// Zet de vertalingen op de VertaaldVelden van de verhalen zelf, één keer bij het laden. Daarna
// lost `v()` ze op zoals elk ander veld; geen scherm hoeft hiervan te weten.
export function pasVertalingenToe(verhalen: Verhaal[]): Verhaal[] {
  for (const verhaal of verhalen) {
    for (const [taal, perVerhaal] of Object.entries(VERTALINGEN)) {
      const tabel = perVerhaal[verhaal.id];
      if (!tabel) continue;
      for (const veld of vertaalbareVelden(verhaal)) {
        if (veld[taal]) continue;
        const vertaling = tabel[vertaalSleutel(veld.en)];
        if (vertaling) veld[taal] = vertaling;
      }
    }
  }
  return verhalen;
}
