import type React from 'react';
import { loadFont } from '@remotion/google-fonts/EBGaramond';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from 'remotion';
import { ZonderOver } from '../lang/basis';
import {
  S_Ankara, S_Doodvonnis, S_KlokStil, S_Keert, S_Middellandse, S_Republiek, S_Rib, S_Sakarya, S_Samsun, S_Stemrecht, S_Stil, S_Sultan,
  S_SultanWeg, S_Tegendeel, S_Tekort,
} from '../lang/AtaturkScenes2';
import { Afsluiter, MAX_SHORT_FRAMES } from './Afsluiter';
import { Onderschrift, Teller, Watermerk, type Deel } from './Hud';

/**
 * Atatürk REMAKE (trial reel, 2 dec 2026): een nieuwe versie van de beste reel ooit (IG 87K), zodat Instagram hem niet
 * als "al eerder gedeeld" ziet. Nieuwe hook (het doodvonnis van de Sultan, dan "twee jaar later is er geen Sultan"),
 * een andere volgorde en andere knippen, en 12 van de 15 scènes komen uit de lange video en zaten niet in de oude short.
 * Geen stem; het nummer gaat er in Edits onder (render zonder muziek).
 */

type Klank = { src: string; vol: number; bij?: number; lus?: boolean };
type Scène = { C: React.FC; duur: number; teller?: { label: string; waarde: string; pil?: string }; tekst: Deel[]; klank?: Klank[] };

const SCÈNES: Scène[] = [
  { C: S_Sultan, duur: 100, teller: { label: '1920', waarde: 'death sentence', pil: 'for Atatürk' }, tekst: [{ t: 'The Sultan sentences you to ' }, { t: 'death', accent: true }], klank: [{ src: 'inslag', vol: 0.26, bij: 2 }] },
  { C: S_SultanWeg, duur: 110, teller: { label: 'November 1922', waarde: 'no Sultan' }, tekst: [{ t: 'Two years later, there is no ' }, { t: 'Sultan', accent: true }], klank: [{ src: 'wind', vol: 0.1, lus: true }] },
  { C: S_Samsun, duur: 115, teller: { label: 'May 1919', waarde: 'Samsun' }, tekst: [{ t: 'he sends you away to break up the ' }, { t: 'army', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Tegendeel, duur: 110, teller: { label: 'Your orders', waarde: 'ignored' }, tekst: [{ t: 'you build a new one ' }, { t: 'instead', accent: true }], klank: [{ src: 'glans', vol: 0.14, bij: 30 }] },
  { C: S_Ankara, duur: 115, teller: { label: 'April 1920', waarde: 'Ankara', pil: 'your own parliament' }, tekst: [{ t: 'you open your own parliament in a dusty ' }, { t: 'town', accent: true }], klank: [{ src: 'menigte', vol: 0.06, lus: true }] },
  { C: S_Doodvonnis, duur: 105, teller: { label: 'Istanbul', waarde: 'sentenced' }, tekst: [{ t: 'the Sultan answers with your death ' }, { t: 'sentence', accent: true }], klank: [{ src: 'inslag', vol: 0.22, bij: 14 }] },
  { C: S_Tekort, duur: 110, teller: { label: 'Your army', waarde: 'no boots', pil: 'no guns, no food' }, tekst: [{ t: 'your army is short of ' }, { t: 'everything', accent: true }], klank: [{ src: 'wind', vol: 0.14, lus: true }] },
  { C: S_Rib, duur: 110, teller: { label: 'August 1921', waarde: 'broken rib' }, tekst: [{ t: 'you fall from your horse and break a ' }, { t: 'rib', accent: true }], klank: [{ src: 'inslag', vol: 0.2, bij: 20 }] },
  { C: S_Sakarya, duur: 115, teller: { label: 'Sakarya', waarde: '22 days', pil: 'August - September 1921' }, tekst: [{ t: 'you command anyway, 22 days and ' }, { t: 'nights', accent: true }], klank: [{ src: 'wind', vol: 0.1, lus: true }, { src: 'inslag', vol: 0.18, bij: 40 }] },
  { C: S_Keert, duur: 100, teller: { label: 'September 1921', waarde: 'retreat' }, tekst: [{ t: 'the Greek army turns ' }, { t: 'back', accent: true }], klank: [{ src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Middellandse, duur: 115, teller: { label: 'August 1922', waarde: 'attack' }, tekst: [{ t: '"Armies, your first goal is the ' }, { t: 'Mediterranean', accent: true }, { t: '!"' }], klank: [{ src: 'inslag', vol: 0.26, bij: 6 }, { src: 'wind', vol: 0.08, lus: true }] },
  { C: S_Republiek, duur: 110, teller: { label: '29 October 1923', waarde: 'Republic' }, tekst: [{ t: 'you proclaim the Republic of ' }, { t: 'Turkey', accent: true }], klank: [{ src: 'menigte', vol: 0.08, lus: true }, { src: 'glans', vol: 0.16, bij: 30 }] },
  { C: S_Stemrecht, duur: 110, teller: { label: '1934', waarde: 'women vote', pil: 'before France and Italy' }, tekst: [{ t: 'women vote before France or ' }, { t: 'Italy', accent: true }], klank: [{ src: 'glans', vol: 0.14, bij: 25 }] },
  { C: S_KlokStil, duur: 100, teller: { label: '10 November 1938', waarde: '09:05' }, tekst: [{ t: 'legend says your clock is stopped at that ' }, { t: 'minute', accent: true }], klank: [{ src: 'tik', vol: 0.16, bij: 10 }, { src: 'tik', vol: 0.16, bij: 40 }] },
  { C: S_Stil, duur: 185, teller: { label: 'Every 10 November', waarde: '09:05' }, tekst: [{ t: 'and the whole country still stops ' }, { t: 'for you', accent: true }], klank: [{ src: 'wind', vol: 0.12, lus: true }] },
];

const STARTS = SCÈNES.map((_, i) => SCÈNES.slice(0, i).reduce((x, s) => x + s.duur, 0));
export const ATATURK_REMAKE_DUUR = SCÈNES.reduce((a, s) => a + s.duur, 0);
export const ATATURK_REMAKE_STARTS = STARTS;
if (ATATURK_REMAKE_DUUR > MAX_SHORT_FRAMES) throw new Error(`ATATURK_REMAKE_DUUR is ${ATATURK_REMAKE_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const AFSLUITER_VANAF = ATATURK_REMAKE_DUUR - 90;
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);

export const WatAlsAtaturkRemake = ({ muziek = false, muziekVanaf = 40 }: { muziek?: boolean; muziekVanaf?: number }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    {SCÈNES.map((s, i) => (
      <Sequence key={i} from={STARTS[i]} durationInFrames={s.duur}>
        <ZonderOver.Provider value>
          <s.C />
        </ZonderOver.Provider>
        {s.teller && <Teller label={s.teller.label} waarde={s.teller.waarde} pil={s.teller.pil} start={i === 0 ? 0 : 3} />}
        <Onderschrift start={i === 0 ? 0 : 9} delen={s.tekst} top={1330} />
        {s.klank?.map((k, j) =>
          k.lus ? (
            <Audio key={j} src={sfx(k.src)} loop volume={(fr) => interpolate(fr, [0, 8, s.duur - 8, s.duur], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' })} />
          ) : (
            <Sequence key={j} from={k.bij ?? 0} durationInFrames={60}>
              <Audio src={sfx(k.src)} volume={k.vol} />
            </Sequence>
          ),
        )}
      </Sequence>
    ))}
    {STARTS.slice(1).map((st, i) => (
      <Sequence key={`w${i}`} from={Math.max(0, st - 8)} durationInFrames={20}>
        <Audio src={sfx('whoosh')} volume={0.1} />
      </Sequence>
    ))}
    <Watermerk />
    {muziek && (
      <Audio
        src={staticFile('lokaal/amour-plastique.mp3')}
        startFrom={Math.round(muziekVanaf * 30)}
        volume={(fr) => interpolate(fr, [0, 10, ATATURK_REMAKE_DUUR - 45, ATATURK_REMAKE_DUUR], [0, 0.9, 0.9, 0], { extrapolateRight: 'clamp' })}
      />
    )}
    <Sequence from={AFSLUITER_VANAF}>
      <Afsluiter />
      <Audio src={sfx('afsluiter')} volume={0.22} />
    </Sequence>
  </AbsoluteFill>
);

const { fontFamily: SERIF } = loadFont('normal', { weights: ['600', '800'], subsets: ['latin'] });

/** Nieuwe omslag: Atatürk 's nachts in zijn werkkamer, rood stempel "SENTENCED TO DEATH", daaronder ATATÜRK. Anders dan de oude (maarschalk + vlag). */
export const OmslagAtaturkRemake = () => (
  <AbsoluteFill style={{ background: '#1C1A16' }}>
    <ZonderOver.Provider value>
      <S_Doodvonnis />
    </ZonderOver.Provider>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,10,6,0.6) 0%, rgba(20,10,6,0) 30%, rgba(20,10,6,0) 60%, rgba(20,10,6,0.75) 88%)' }} />
    <div style={{ position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', padding: '0 60px' }}>
      <div
        style={{
          display: 'inline-block',
          fontFamily: SERIF,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1,
          letterSpacing: 4,
          color: '#E8322A',
          border: '8px solid #E8322A',
          borderRadius: 14,
          padding: '14px 30px 8px',
          transform: 'rotate(-4deg)',
          background: 'rgba(20,8,6,0.35)',
          textShadow: '0 4px 14px rgba(0,0,0,0.6)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
        }}
      >
        SENTENCED
        <br />
        TO DEATH
      </div>
    </div>
    <div style={{ position: 'absolute', top: 1330, left: 0, right: 0, textAlign: 'center', padding: '0 60px' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 56, letterSpacing: 5, color: '#FFF4E0', textShadow: '0 4px 18px rgba(0,0,0,0.8)' }}>
        BY THE SULTAN, 1920
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 0.95,
          marginTop: 10,
          background: 'linear-gradient(180deg, #FFE7A0 0%, #F2C25A 45%, #C9821E 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextStroke: '3px #4A2A0C',
          filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.65))',
        }}
      >
        ATATÜRK
      </div>
    </div>
  </AbsoluteFill>
);
