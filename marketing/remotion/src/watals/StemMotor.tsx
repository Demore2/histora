import type React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { ZonderOver } from '../lang/basis';
import { Afsluiter, MAX_SHORT_FRAMES } from './Afsluiter';
import { Onderschrift, SERIF, Teller, Watermerk, type Deel } from './Hud';

/**
 * Gedeelde montage voor de stemversies van de What-ifs (3 dec 2026, model: WatAlsHenryStem). Eén Chatterbox-bestand (ref-dylan,
 * 1,12x), per zin een scène die precies zo lang duurt als de zin, een eigen muziekbed dat zakt zolang de stem praat,
 * en een gesproken CTA onder de afsluiter. Geen muziek uit de IG-bibliotheek.
 * Geen ambience-lussen (wind/menigte/vuur/zee uit watals-sfx.py zijn gefilterde ruis en klonken als 'gggg'): alleen echte SFX-accenten
 * en een doorlopend muziekbed (public/lokaal/stem-bed.mp3 = Caesar m5 + m6, 4 s overgang).
 * Hookscènes mogen een eigen HUD-opmaak hebben: `plaat` = rechtop hoofdletters op een donkere plaat met teller onderin
 * (anders staat het onderschrift schuin onderin en de teller linksboven), zodat A en B ook in de tekstplaatsing verschillen.
 */

export type Zin = { i: number; begin: number; eind: number; zin: string };
type Klank = { src: string; vol: number; bij?: number; lus?: boolean };
export type TellerDef = { label: string; waarde: string | ((f: number) => string); pil?: string };
export type StemScène = {
  C: React.FC;
  teller?: TellerDef;
  tekst: Deel[];
  /** alleen voor de openingsscène: eigen tekstopmaak */
  plaat?: boolean;
  klank?: Klank[];
};

export const STEM_VOOR = 2;
export const STEM_NA = 4;
export const CTA_FR = 63; // henry-cta.wav = 2,09 s
const BED_VOL = 0.4;
const BED_ONDER = 0.19;
const BED_GLIJ = 6;
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);

export const stemDuren = (t: Zin[]): number[] =>
  t.map((z, i) => {
    const v = Math.ceil((z.eind - z.begin) * 30);
    return i === t.length - 1 ? STEM_VOOR + v + 8 + 90 : STEM_VOOR + v + STEM_NA;
  });

export const stemTotaal = (t: Zin[], naam: string) => {
  const totaal = stemDuren(t).reduce((a, b) => a + b, 0);
  if (totaal > MAX_SHORT_FRAMES) throw new Error(`${naam} is ${totaal} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
  return totaal;
};

const HudTeller = ({ teller, start, y = 0 }: { teller?: TellerDef; start: number; y?: number }) => {
  const f = useCurrentFrame();
  if (!teller) return null;
  const w = typeof teller.waarde === 'function' ? teller.waarde(f) : teller.waarde;
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${y}px)` }}>
      <Teller label={teller.label} waarde={w} pil={teller.pil} start={start} />
    </div>
  );
};

/** Hooktekst als plaat: rechtop, hoofdletters, gouden balk links. */
const Plaat = ({ delen, top }: { delen: Deel[]; top: number }) => {
  const f = useCurrentFrame() + 15;
  const woorden = delen.flatMap((d) => d.t.split(/(\s+)/).filter(Boolean).map((w) => ({ w, accent: d.accent })));
  let n = 0;
  return (
    <div style={{ position: 'absolute', left: 60, right: 150, top, padding: '22px 30px 26px', background: 'rgba(14,10,8,0.66)', borderLeft: '10px solid #E0B04E', fontFamily: SERIF, fontWeight: 500, fontSize: 58, lineHeight: 1.12, letterSpacing: 1.5, textTransform: 'uppercase', color: '#FFF4E0', textAlign: 'left' }}>
      {woorden.map(({ w, accent }, i) => {
        if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
        const k = n++;
        const o = interpolate(f, [k * 3, k * 3 + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return <span key={i} style={{ opacity: o, color: accent ? '#F4B860' : undefined }}>{w}</span>;
      })}
    </div>
  );
};

export const StemMotor = ({ scenes, timing, wav, bed, naam, cta = 'dm', tekstTop = 1330, plaatTop = 1010, plaatTellerY = 1120, bedVol = BED_VOL, bedOnder = BED_ONDER }: {
  scenes: StemScène[];
  timing: Zin[];
  wav: string;
  bed: string;
  naam: string;
  cta?: 'dm' | 'standaard';
  tekstTop?: number;
  plaatTop?: number;
  plaatTellerY?: number;
  bedVol?: number;
  bedOnder?: number;
}) => {
  const duren = stemDuren(timing);
  const totaal = stemTotaal(timing, naam);
  const starts = duren.map((_, i) => duren.slice(0, i).reduce((a, b) => a + b, 0));
  const spreekt = timing.map((z, i) => [starts[i] + STEM_VOOR, starts[i] + STEM_VOOR + Math.ceil((z.eind - z.begin) * 30)] as const);
  const ctaVan = totaal - 90 + 6;
  const alles = [...spreekt, [ctaVan, ctaVan + CTA_FR] as const];
  const niveau = (fr: number) => {
    let d = Infinity;
    for (const [a, b] of alles) d = Math.min(d, fr < a ? a - fr : fr > b ? fr - b : 0);
    const v = interpolate(d, [0, BED_GLIJ], [bedOnder, bedVol], { extrapolateRight: 'clamp' });
    return v * interpolate(fr, [0, 12, totaal - 40, totaal], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  };
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {scenes.map((s, i) => {
        const eerste = i === 0;
        return (
          <Sequence key={i} from={starts[i]} durationInFrames={duren[i]}>
            <ZonderOver.Provider value>
              <s.C />
            </ZonderOver.Provider>
            {eerste && s.plaat ? (
              <>
                <Plaat delen={s.tekst} top={plaatTop} />
                <HudTeller teller={s.teller} start={-12} y={plaatTellerY} />
              </>
            ) : (
              <>
                <HudTeller teller={s.teller} start={eerste ? -12 : 3} />
                <Onderschrift start={eerste ? -15 : 9} delen={s.tekst} top={tekstTop} />
              </>
            )}
            {s.klank?.filter((k) => !k.lus).map((k, j) => {
              const van = Math.min(k.bij ?? 0, Math.max(0, duren[i] - 20));
              const lengte = k.lus ? duren[i] : Math.max(10, Math.min(60, duren[i] - van));
              return (
                <Sequence key={j} from={k.lus ? 0 : van} durationInFrames={lengte}>
                  <Audio src={sfx(k.src)} loop={k.lus} volume={(fr) => (k.lus ? interpolate(fr, [0, 8, lengte - 8, lengte], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' }) : k.vol)} />
                </Sequence>
              );
            })}
          </Sequence>
        );
      })}
      {timing.map((z, i) => {
        const lengte = Math.ceil((z.eind - z.begin) * 30) + 4;
        return (
          <Sequence key={`s${i}`} from={starts[i] + STEM_VOOR} durationInFrames={lengte}>
            <Audio src={staticFile(wav)} startFrom={Math.round(z.begin * 30)} endAt={Math.round(z.begin * 30) + lengte} volume={1} />
          </Sequence>
        );
      })}
      <Audio src={staticFile(bed)} volume={niveau} />
      <Sequence from={ctaVan} durationInFrames={CTA_FR + 4}>
        <Audio src={staticFile('lokaal/henry-cta.wav')} volume={1} />
      </Sequence>
      <Sequence from={totaal - 90}>
        <Afsluiter cta={cta} />
        <Audio src={sfx('afsluiter')} volume={0.22} />
      </Sequence>
      <Watermerk />
      {starts.filter((s) => s > 0).map((st, i) => (
        <Sequence key={`w${i}`} from={st - 12} durationInFrames={24}>
          <Audio src={sfx('whoosh')} volume={0.1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
