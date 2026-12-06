import { loadFont } from '@remotion/google-fonts/EBGaramond';
import { AbsoluteFill } from 'remotion';
import { BaldwinOpeningA, BaldwinOpeningB, BaldwinOpeningB2 } from './WatAlsBaldwinStem';
import { AtaturkOpeningA, AtaturkOpeningB } from './WatAlsAtaturkStem';
import { ChurchillOpeningA, ChurchillOpeningB, ChurchillOpeningC, ChurchillOpeningD } from './ChurchillKit';
import { LincolnOpeningA, LincolnOpeningB, LincolnOpeningC, LincolnOpeningD } from './LincolnKit';

/**
 * Omslagen voor de stemversies van de IG-trials (3 dec 2026). Anders dan de gewone omslagen ("WHAT IF YOU WERE X?") staat hier de
 * hook zelf op het omslag: een kleine regel bovenaan en de hookwoorden groot in goud, binnen het 3:4-midden (y 240-1680).
 * Elk omslag gebruikt de set van zijn eigen openingsscène, zodat A en B in één oogopslag verschillen.
 */

const { fontFamily: SERIF } = loadFont('normal', { weights: ['600', '800'], subsets: ['latin'] });

const Titel = ({ klein, groot, grootte }: { klein: string; groot: string; grootte: number }) => (
  <div style={{ position: 'absolute', top: 268, left: 0, right: 0, textAlign: 'center', padding: '0 50px' }}>
    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 72, letterSpacing: 8, color: '#FFF4E0', textShadow: '0 4px 18px rgba(0,0,0,0.75), 0 2px 3px rgba(0,0,0,0.8)' }}>{klein}</div>
    <div
      style={{
        fontFamily: SERIF,
        fontWeight: 800,
        fontSize: grootte,
        lineHeight: 0.95,
        marginTop: 8,
        whiteSpace: 'pre-line',
        background: 'linear-gradient(180deg, #FFE7A0 0%, #F2C25A 45%, #C9821E 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        WebkitTextStroke: '3px #4A2A0C',
        filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.65))',
      }}
    >
      {groot}
    </div>
  </div>
);

export const Kader = ({ klein, groot, grootte, children }: { klein: string; groot: string; grootte: number; children: React.ReactNode }) => (
  <AbsoluteFill style={{ background: '#1C1A16' }}>
    {children}
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,14,8,0.55) 0%, rgba(20,14,8,0) 38%, rgba(20,14,8,0) 80%, rgba(20,14,8,0.45) 100%)' }} />
    <Titel klein={klein} groot={groot} grootte={grootte} />
  </AbsoluteFill>
);

export const OmslagBaldwinStemA = () => (
  <Kader klein="AGE 16" groot="VS SALADIN" grootte={168}>
    <BaldwinOpeningA omslag />
  </Kader>
);
export const OmslagBaldwinStemB = () => (
  <Kader klein="AGE 22" groot="BLIND KING" grootte={176}>
    <BaldwinOpeningB omslag />
  </Kader>
);
export const OmslagBaldwinStemB2 = () => (
  <Kader klein="AGE 22" groot="BLIND KING" grootte={176}>
    <BaldwinOpeningB2 omslag />
  </Kader>
);
export const OmslagAtaturkStemA = () => (
  <Kader klein="GALLIPOLI 1915" groot={'I ORDER\nYOU TO DIE'} grootte={150}>
    <AtaturkOpeningA omslag />
  </Kader>
);
export const OmslagAtaturkStemB = () => (
  <Kader klein="1928" groot={'HEAD\nTEACHER'} grootte={170}>
    <AtaturkOpeningB omslag />
  </Kader>
);

export const OmslagChurchillStemA = () => (
  <Kader klein="1945" groot={'VOTED\nOUT'} grootte={190}>
    <ChurchillOpeningA omslag />
  </Kader>
);
export const OmslagChurchillStemB = () => (
  <Kader klein="FAILED TWICE" groot={'THEN A\nNOBEL'} grootte={180}>
    <ChurchillOpeningB omslag />
  </Kader>
);
export const OmslagChurchillStemC = () => (
  <Kader klein="NEW YORK 1931" groot={'PRESCRIBED\nALCOHOL'} grootte={138}>
    <ChurchillOpeningC omslag />
  </Kader>
);
export const OmslagChurchillStemD = () => (
  <Kader klein="CHURCHILL" groot={'HERO OR\nVILLAIN?'} grootte={160}>
    <ChurchillOpeningD omslag />
  </Kader>
);

export const OmslagLincolnStemA = () => (
  <Kader klein="A BOOTH" groot={'SAVED\nHIS SON'} grootte={190}>
    <LincolnOpeningA omslag />
  </Kader>
);
export const OmslagLincolnStemB = () => (
  <Kader klein="PATENT 6,469" groot={'LINCOLN\nINVENTOR'} grootte={170}>
    <LincolnOpeningB omslag />
  </Kader>
);
export const OmslagLincolnStemC = () => (
  <Kader klein="GETTYSBURG 1863" groot={'2 MIN\nvs 2 HOURS'} grootte={150}>
    <LincolnOpeningC omslag />
  </Kader>
);
export const OmslagLincolnStemD = () => (
  <Kader klein="LINCOLN" groot={'HERO OR\nTYRANT?'} grootte={170}>
    <LincolnOpeningD omslag />
  </Kader>
);
