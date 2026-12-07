import { Blok } from './Figuur';
import { Churchill, Muur, Plek, Vloer, Raam } from './ChurchillKit';
import { SCÈNES_B } from './WatAlsChurchillStem';
import { CHURCHILL_STEM_B } from './churchill-stem-b';
import { StemMotor, stemTotaal, type StemScène } from './StemMotor';
import type { Variant } from './Variant';

/**
 * Churchill B als muziekversie (7 dec 2026, trial-test): geen stem, "Amour plastique" ingebakken, eigen beginscène
 * (oude Churchill alleen, groot, kijkt in de camera, Nobelmedaille in de hand, diepgroene studeerkamer) en lichte
 * grade/zoom zodat IG de body niet als kopie van hook-B-stem ziet. Verhaal, zinnen en tijden zijn die van B.
 */
const OpeningM = () => (
  <Plek cam={[0.2, 2.2, 6.9, 0, 2.15, 6.4]} kijk={[0, 1.95, 0]} hemel="binnen" licht="binnen" zonder scherpte={2.4} mist={[14, 60]}>
    <Vloer kleur="#2A2018" />
    <Muur z={-2.6} kleur="#1F3B38" />
    <Raam p={[-2.2, 3.4, -2.35]} s={[1.4, 2.4]} c="#8FB4C8" />
    <Blok p={[2.4, 3.0, -2.3]} s={[1.8, 2.2, 0.2]} c="#6A2A24" />
    <Blok p={[2.4, 3.0, -2.18]} s={[1.5, 1.9, 0.05]} c="#C9A646" metal={0.5} />
    <Churchill hoed="homburg" jas sigaar position={[0, 0.0, 0]} pose={{ hoofd: [0, 0, 0], mond: 'dicht', armR: { schouder: [-1.1, 0, -0.2], elleboog: [-0.5, 0] }, armL: { schouder: [-0.1, 0, 0.1], elleboog: [0, 0] } }} inHand={<Blok p={[0, 0.02, 0.06]} s={[0.26, 0.26, 0.04]} c="#E8B84A" metal={0.8} rough={0.25} />} />
    <pointLight position={[-1.2, 4.2, 3.2]} intensity={16} distance={12} color="#FFE2B0" />
  </Plek>
);

const SCÈNES_M: StemScène[] = [
  { C: OpeningM, plaat: true, groot: { klein: 'CHURCHILL', tekst: 'FAILED\nTWICE\nTHEN A NOBEL', grootte: 118 }, teller: { label: 'Age', waarde: '18', pil: 'Sandhurst exam, 1893' }, tekst: SCÈNES_B[0].tekst, klank: [{ src: 'inslag', vol: 0.12, bij: 20 }] },
  ...SCÈNES_B.slice(1),
];

export const CHURCHILL_MUZIEK_DUUR = stemTotaal(CHURCHILL_STEM_B, 'CHURCHILL_MUZIEK');
const VARIANT_M: Variant = { kleur: 'koel', zoom: 1.06 };

export const WatAlsChurchillMuziek = ({ vanaf = 14, vol = 0.9 }: { vanaf?: number; vol?: number }) => (
  <StemMotor naam="CHURCHILL_MUZIEK" scenes={SCÈNES_M} timing={CHURCHILL_STEM_B} wav="lokaal/churchill-B-stem.wav" bed="lokaal/amour-plastique.mp3" zonderStem bedVanaf={vanaf} bedVol={vol} plaatTop={1290} plaatTellerY={0} variant={VARIANT_M} />
);
