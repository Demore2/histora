import { loadFont } from '@remotion/google-fonts/EBGaramond';
import { ThreeCanvas } from '@remotion/three';
import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { Banier, Camera, Daglicht, Duinen, Grond, Leger, Lucht, Paard, Scherpte, Zon, Zuil, Avondlicht } from './Decor';
import { ARMEN_GEKRUIST, CAESAR, Figuur, KHALID, NAPOLEON, omhoog, wijs, Zwaard, type V3 } from './Figuur';
import { SALADIN } from '../lang/SaladinScenes';
import { Baibars, LeeuwVaandel, Sabel } from '../lang/BaibarsKit';
import { Janitsaren, Kavuk, Koepelgebouw, MEHMED, Stadsmuur } from './MehmedKit';
import { OmslagBarsbekScène } from './WatAlsBarsbek';
import { OmslagWillemScène } from './WatAlsWillem';
import { OmslagStalinScène } from './WatAlsStalin';
import { Falanx, LEONIDAS, Spartaan } from '../lang/LeonidasKit';
import { BLAUW as BW_BLAUW, BW as BW_P, GOUD_VLAG as BW_GOUD } from './WatAlsBaldwin';
import { Muur as BW_Muur, Stad as BW_Stad, RIDDER as BW_RIDDER } from '../lang/SaladinScenes';
import { Geweer, MAARSCHALK_P, OSM_SOLDAAT, Kalpak, TurkseVlag } from '../lang/AtaturkKit';
import { OmslagCastroScène } from './WatAlsCastro';
import { OmslagDianaScène } from './WatAlsDiana';
import { OmslagAttilaScène } from './WatAlsAttila';
import { OmslagGenghisScène } from './WatAlsGenghis';
import { OmslagHenryScène } from './WatAlsHenry';

/**
 * Omslagen voor de "What if"-video's: held in close-up in zijn eigen scène, titel groot bovenaan.
 * De titel staat binnen het 3:4-midden (y 240-1680), zodat het Instagram-raster hem niet afsnijdt.
 */

const { fontFamily: SERIF } = loadFont('normal', { weights: ['600', '800'], subsets: ['latin'] });

const Titel = ({ naam, grootte = 190 }: { naam: string; grootte?: number }) => (
  <div style={{ position: 'absolute', top: 268, left: 0, right: 0, textAlign: 'center', padding: '0 50px' }}>
    <div
      style={{
        fontFamily: SERIF,
        fontWeight: 600,
        fontSize: 64,
        letterSpacing: 6,
        color: '#FFF4E0',
        textShadow: '0 4px 18px rgba(0,0,0,0.75), 0 2px 3px rgba(0,0,0,0.8)',
      }}
    >
      WHAT IF YOU WERE
    </div>
    <div
      style={{
        fontFamily: SERIF,
        fontWeight: 800,
        fontSize: grootte,
        lineHeight: 0.95,
        marginTop: 6,
        background: 'linear-gradient(180deg, #FFE7A0 0%, #F2C25A 45%, #C9821E 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        WebkitTextStroke: '3px #4A2A0C',
        filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.65))',
      }}
    >
      {naam}
    </div>
  </div>
);

const Omslag = ({ naam, grootte, focus, children }: { naam: string; grootte?: number; focus: V3; children: ReactNode }) => (
  <AbsoluteFill style={{ background: '#1C1A16' }}>
    <ThreeCanvas width={1080} height={1920} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
      {children}
      <Scherpte focus={focus} sterkte={3.5} />
    </ThreeCanvas>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,14,8,0.55) 0%, rgba(20,14,8,0) 38%, rgba(20,14,8,0) 80%, rgba(20,14,8,0.45) 100%)' }} />
    <Titel naam={naam} grootte={grootte} />
  </AbsoluteFill>
);

export const OmslagKhalid = () => (
  <Omslag naam="KHALID?" focus={[0, 3.2, 0]}>
    <fog attach="fog" args={['#E8A468', 20, 120]} />
    <Lucht boven="#4E3A6A" horizon="#F4A35A" />
    <Zon position={[6, 4, -110]} grootte={16} kleur="#FFD08A" />
    <Camera pos={[1.2, 1.9, 5.0]} kijk={[0, 2.35, 0]} fov={36} />
    <Daglicht zon={[-6, 8, 8]} kleur="#FFC890" kracht={2.2} />
    <Grond kleur="#D9A866" />
    <Duinen kleur="#C9925A" z={-22} />
    <Banier position={[-2.3, 0, -3.2]} kleur="#141210" />
    <Leger rijen={2} kolommen={8} position={[1, 0, -8]} kleur="#E2D6BC" schild="#8A6A44" />
    <Figuur kleding={KHALID} hoofddeksel="tulband" baard position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ armR: { schouder: [-0.55, 0, -0.55], elleboog: [0, -0.2] }, wenk: 0.7 }} inHand={<Zwaard />} />
  </Omslag>
);

export const OmslagNapoleon = () => (
  <Omslag naam="NAPOLEON?" grootte={150} focus={[0, 2.1, 0]}>
    <fog attach="fog" args={['#D9C29A', 14, 90]} />
    <Lucht boven="#6E8FB8" horizon="#F0D2A0" />
    <Camera pos={[1.2, 1.9, 5.0]} kijk={[0, 2.35, 0]} fov={36} />
    <Daglicht zon={[-6, 10, 8]} kleur="#FFE0B8" kracht={2.2} />
    <Grond kleur="#8E9A62" />
    <Leger tijd="1800" rijen={3} kolommen={9} position={[0, 0, -8]} />
    <Banier position={[-1.9, 0, -2.4]} kleur="#1F3A6E" />
    <Banier position={[2.2, 0, -3.2]} kleur="#B3312B" />
    <Figuur kleding={NAPOLEON} hoofddeksel="steek" position={[0, 0, 0]} rotation={[0, 0.2, 0]} pose={{ ...ARMEN_GEKRUIST, wenk: 0.5 }} />
  </Omslag>
);

export const OmslagCaesar = () => (
  <Omslag naam="CAESAR?" focus={[0, 2.1, 0]}>
    <fog attach="fog" args={['#E8D6B4', 14, 90]} />
    <Lucht boven="#7FAED8" horizon="#F1DDB8" />
    <Camera pos={[1.2, 1.9, 5.0]} kijk={[0, 2.35, 0]} fov={36} />
    <Avondlicht />
    <Daglicht zon={[-6, 10, 8]} kleur="#FFE0B8" kracht={1.8} />
    <Grond kleur="#D8CCB4" />
    {[-3, 3, -5.5, 5.5].map((x, i) => <Zuil key={i} position={[x, 0, -3 - (i > 1 ? 3 : 0)]} h={7} />)}
    <Leger rijen={2} kolommen={8} position={[0, 0, -9]} />
    <Figuur kleding={CAESAR} hoofddeksel="krans" position={[0, 0, 0]} rotation={[0, 0.65, 0]} pose={{ armR: wijs(1.2), wenk: 0.4, hoofd: [0, -0.45, 0] }} />
  </Omslag>
);

export const OmslagSaladin = () => (
  <Omslag naam="SALADIN?" grootte={170} focus={[0, 3.2, 0]}>
    <fog attach="fog" args={['#E8A468', 20, 120]} />
    <Lucht boven="#4E3A6A" horizon="#F4A35A" />
    <Zon position={[-6, 4, -110]} grootte={16} kleur="#FFD08A" />
    <Camera pos={[1.2, 1.9, 5.0]} kijk={[0, 2.35, 0]} fov={36} />
    <Daglicht zon={[-6, 8, 8]} kleur="#FFC890" kracht={2.2} />
    <Grond kleur="#D9A866" />
    <Duinen kleur="#C9925A" z={-22} />
    <Banier position={[-3.6, 0, -6]} kleur="#C99A2E" />
    <Banier position={[2.4, 0, -4.2]} kleur="#ECE6D8" />
    <Leger rijen={2} kolommen={8} position={[1, 0, -8]} kleur="#E2D6BC" schild="#C99A2E" />
    <Figuur kleding={SALADIN} hoofddeksel="tulband" baard position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ armR: { schouder: [-0.55, 0, -0.55], elleboog: [0, -0.2] }, wenk: 0.5 }} inHand={<Zwaard />} />
  </Omslag>
);

export const OmslagBaibars = () => (
  <Omslag naam="BAIBARS?" grootte={170} focus={[0, 3.2, 0]}>
    <fog attach="fog" args={['#E8A468', 20, 120]} />
    <Lucht boven="#4A2A4A" horizon="#F49A4A" />
    <Zon position={[5, 4, -110]} grootte={16} kleur="#FFD08A" />
    <Camera pos={[1.2, 1.9, 5.0]} kijk={[0, 2.35, 0]} fov={36} />
    <Daglicht zon={[6, 8, 8]} kleur="#FFC890" kracht={2.2} />
    <Grond kleur="#C9925A" />
    <Duinen kleur="#B9824A" z={-22} />
    <LeeuwVaandel position={[-2.6, 0, -3.2]} h={4.6} />
    <Leger rijen={2} kolommen={8} position={[1, 0, -8]} kleur="#B3312B" schild="#E0A93A" />
    <Baibars leeftijd="sultan" position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ armR: { schouder: [-0.55, 0, -0.55], elleboog: [0, -0.2] }, wenk: 0.6 }} inHand={<Sabel />} />
  </Omslag>
);

export const OmslagMehmed = () => (
  <Omslag naam="MEHMED?" grootte={170} focus={[0, 2.6, 0]}>
    <fog attach="fog" args={['#E8A468', 20, 140]} />
    <Lucht boven="#4E3A6A" horizon="#F4A35A" />
    <Zon position={[-8, 5, -120]} grootte={16} kleur="#FFD08A" />
    <Camera pos={[1.2, 2.1, 5.4]} kijk={[0, 2.6, 0]} fov={36} />
    <Daglicht zon={[-6, 8, 8]} kleur="#FFC890" kracht={2.2} />
    <Grond kleur="#B39A6A" />
    <Stadsmuur position={[-4, 0, -30]} lengte={70} h={6} torens={8} kleur="#C9B392" />
    <Koepelgebouw position={[-6, 0, -48]} schaal={1.1} />
    <Banier position={[-2.4, 0, -3.2]} kleur="#9E1F25" />
    <Janitsaren rijen={2} kolommen={8} position={[1, 0, -8]} />
    <Figuur kleding={MEHMED} baard hoofdExtra={<Kavuk />} position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ armR: { schouder: [-0.55, 0, -0.55], elleboog: [0, -0.2] }, wenk: 0.6 }} inHand={<Zwaard />} />
  </Omslag>
);

/** Barsbek in de opbouw van what.if.atlas (2026-11-24): held ten voeten uit te paard, midden in zijn scène, in plaats van een close-up van het hoofd. */
export const OmslagBarsbek = () => (
  <Omslag naam="BARSBEK?" grootte={170} focus={[0, 2.6, 0]}>
    <OmslagBarsbekScène />
  </Omslag>
);

export const OmslagWillem = () => (
  <Omslag naam="WILLIAM OF ORANGE?" grootte={128} focus={[0, 2.6, 0]}>
    <OmslagWillemScène />
  </Omslag>
);

export const OmslagStalin = () => (
  <Omslag naam="STALIN?" grootte={190} focus={[0, 3.4, 0]}>
    <OmslagStalinScène />
  </Omslag>
);

export const OmslagLeonidas = () => (
  <Omslag naam="LEONIDAS?" grootte={160} focus={[0, 2.4, 0]}>
    <fog attach="fog" args={['#C8845A', 20, 120]} />
    <Lucht boven="#4A2E4A" horizon="#F08A4A" />
    <Zon position={[5, 4, -110]} grootte={16} kleur="#FFC07A" />
    <Camera pos={[1.1, 1.9, 5.0]} kijk={[0, 2.3, 0]} fov={36} />
    <Avondlicht />
    <Daglicht zon={[6, 8, 8]} kleur="#FFC890" kracht={1.9} />
    <Grond kleur="#B8A27A" />
    <Falanx rijen={2} kolommen={9} position={[0.6, 0, -6]} />
    <Spartaan koning kleding={LEONIDAS} schild="voor" position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ wenk: 0.7 }} />
  </Omslag>
);

/** Atatürk: de maarschalk met kalpak voor de vlag en zijn soldaten, in de avondzon. */
export const OmslagAtaturk = () => (
  <Omslag naam="ATATÜRK?" grootte={160} focus={[0, 2.4, 0]}>
    <fog attach="fog" args={['#C8845A', 20, 120]} />
    <Lucht boven="#4A2E4A" horizon="#F08A4A" />
    <Zon position={[5, 4, -110]} grootte={16} kleur="#FFC07A" />
    <Camera pos={[1.1, 1.9, 5.0]} kijk={[0, 2.3, 0]} fov={36} />
    <Avondlicht />
    <Daglicht zon={[6, 8, 8]} kleur="#FFC890" kracht={1.9} />
    <Grond kleur="#B8A27A" />
    <TurkseVlag position={[-1.6, 0, -2.4]} h={5.2} />
    {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x, i) => <Figuur key={i} kleding={OSM_SOLDAAT} hoofdExtra={<Kalpak kleur="#4A4440" />} position={[x + 0.6, 0, -6]} inHand={<Geweer />} />)}
    <Figuur {...MAARSCHALK_P} levend={false} position={[0, 0, 0]} rotation={[0, 0.3, 0]} pose={{ wenk: 0.5 }} />
  </Omslag>
);

export const OmslagBaldwin = () => (
  <Omslag naam="THE LEPER KING?" grootte={118} focus={[0, 2.4, 0]}>
    <fog attach="fog" args={['#C8845A', 20, 140]} />
    <Lucht boven="#4A2E4A" horizon="#F08A4A" />
    <Zon position={[-6, 6, -120]} grootte={16} kleur="#FFC07A" />
    <Camera pos={[1.0, 2.0, 5.2]} kijk={[0, 2.3, 0]} fov={36} />
    <Avondlicht />
    <Daglicht zon={[6, 8, 8]} kleur="#FFC890" kracht={1.9} />
    <Grond kleur="#C8AC7A" />
    <group position={[0, 0, -24]}>
      <BW_Muur vlag={BW_BLAUW} />
      <BW_Stad z={-6} koepels={false} />
    </group>
    {[-3, -1.8, 1.8, 3].map((x, i) => <Figuur key={i} kleding={BW_RIDDER} hoofddeksel="helm" position={[x, 0, -5]} />)}
    <Banier position={[-2.4, 0, -3]} kleur={BW_BLAUW} />
    <Banier position={[2.6, 0, -3.4]} kleur={BW_GOUD} />
    <Figuur {...BW_P(0, false, true)} levend={false} position={[0, 0, 0]} rotation={[0, 0.25, 0]} pose={{ armR: { schouder: [-2.6, 0, 0.4], elleboog: [0, -0.3] } }} />
  </Omslag>
);

/** Castro, drie omslagen voor de drie trial reels (27 nov): A = de toespraak, B = op de tank Havana in, C = de sigaar. */
export const OmslagCastroA = () => (
  <Omslag naam="CASTRO?" focus={[0, 3.4, 0]}>
    <OmslagCastroScène hook="A" />
  </Omslag>
);
export const OmslagCastroB = () => (
  <Omslag naam="CASTRO?" focus={[0.1, 3.8, 0]}>
    <OmslagCastroScène hook="B" />
  </Omslag>
);
export const OmslagCastroC = () => (
  <Omslag naam="CASTRO?" focus={[0, 2.2, 0.3]}>
    <OmslagCastroScène hook="C" />
  </Omslag>
);

/** Diana, drie omslagen voor de trial reels (28 nov): A = de bruiloft, B = de handdruk, C = het aanzoek. */
export const OmslagDianaA = () => (
  <Omslag naam="DIANA?" focus={[0, 2.3, 0]}>
    <OmslagDianaScène hook="A" />
  </Omslag>
);
export const OmslagDianaB = () => (
  <Omslag naam="DIANA?" focus={[0, 2.0, 0]}>
    <OmslagDianaScène hook="B" />
  </Omslag>
);
export const OmslagDianaC = () => (
  <Omslag naam="DIANA?" focus={[0, 2.0, 0]}>
    <OmslagDianaScène hook="C" />
  </Omslag>
);

/** Attila, drie omslagen voor de trial reels (30 nov): A = te paard met het goud, B = de huwelijksbeker, C = de twee tronen. */
export const OmslagAttilaA = () => (
  <Omslag naam="ATTILA?" focus={[0, 3.0, 0]}>
    <OmslagAttilaScène hook="A" />
  </Omslag>
);
export const OmslagAttilaB = () => (
  <Omslag naam="ATTILA?" focus={[0, 2.0, 0]}>
    <OmslagAttilaScène hook="B" />
  </Omslag>
);
export const OmslagAttilaC = () => (
  <Omslag naam="ATTILA?" focus={[0, 2.0, 0]}>
    <OmslagAttilaScène hook="C" />
  </Omslag>
);

/** Genghis, twee omslagen voor de trial reels (3 dec): A = zwaard en hond, B = de rol (kon niet lezen). */
export const OmslagGenghisA = () => (
  <Omslag naam="GENGHIS?" grootte={170} focus={[0, 3.0, 0]}>
    <OmslagGenghisScène hook="A" />
  </Omslag>
);
export const OmslagGenghisB = () => (
  <Omslag naam="GENGHIS?" grootte={170} focus={[0, 1.75, 0]}>
    <OmslagGenghisScène hook="B" />
  </Omslag>
);


/** Henry VIII, twee omslagen voor de trial reels (3 dec): A = jonge koning op het toernooiveld, B = oude koning bij kaarslicht met de zes portretten. */
export const OmslagHenryA = () => (
  <Omslag naam="HENRY VIII?" grootte={150} focus={[0, 2.2, 0]}>
    <OmslagHenryScène hook="A" />
  </Omslag>
);
export const OmslagHenryS = () => (
  <Omslag naam="HENRY VIII?" grootte={150} focus={[0, 2.2, 0]}>
    <OmslagHenryScène hook="S" />
  </Omslag>
);
export const OmslagHenryB = () => (
  <Omslag naam="HENRY VIII?" grootte={150} focus={[0, 1.7, 0]}>
    <OmslagHenryScène hook="B" />
  </Omslag>
);
