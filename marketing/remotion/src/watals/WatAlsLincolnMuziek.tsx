import { Heuvels, Menigte } from './Decor';
import { Blok } from './Figuur';
import { Plek } from './ChurchillKit';
import { Lincoln } from './LincolnKit';
import { LINCOLN_STEM_C } from './lincoln-stem-c';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';
import { SCÈNES_C } from './WatAlsLincolnStem';

/**
 * Lincoln C (Gettysburg) als muziekversie (7 dec 2026): geen stem, "Amour plastique" ingebakken. Eigen opening (Lincoln alleen,
 * frontaal, avondlucht, publiek achter hem) en warme grade/zoom, zodat IG hem niet als kopie van de stemtrial van 6 dec ziet.
 */
const OpeningM = () => (
  <Plek cam={[0.35, 2.4, 8.7, 0, 2.4, 7.9]} kijk={[0, 2.55, 0]} hemel="avond" licht="dag" grond="#6A5A3A" scherpte={2.4} mist={[18, 80]}>
    <Heuvels kleur="#5A3A3A" z={-34} />
    <Menigte n={9} z={-6} x0={-4.8} t={0} />
    <Lincoln position={[0, 0, 0]} pose={{ armR: { schouder: [-1.1, 0, -0.15], elleboog: [-0.8, 0] } }} inHand={<Blok p={[0, 0.02, 0.1]} s={[0.3, 0.38, 0.02]} c="#FFFFFF" rough={0.4} />} />
    <pointLight position={[-1, 4, 5]} intensity={18} distance={12} color="#FFE2B8" />
  </Plek>
);

const SCÈNES_M: StemScène[] = [{ ...SCÈNES_C[0], C: OpeningM }, ...SCÈNES_C.slice(1)];

export const LINCOLN_MUZIEK_DUUR = stemTotaal(LINCOLN_STEM_C, 'LINCOLN_MUZIEK');

export const WatAlsLincolnMuziek = () => (
  <StemMotor naam="LINCOLN_MUZIEK" scenes={SCÈNES_M} timing={LINCOLN_STEM_C} wav="lokaal/lincoln-C-stem.wav" bed="lokaal/amour-plastique.mp3" zonderStem bedVanaf={14} bedVol={0.9} plaatTop={1290} plaatTellerY={0} variant={{ kleur: 'warm', zoom: 1.05 }} />
);
