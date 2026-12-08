import { type ReactNode } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { lin, S1, S2, S3, S4, S6 } from './SchepenProef';
import { Balken, Droog, InHaven, Kaart, Keizer, KleinLeger, LegeMuur, Ondertitel, Ossen, PaardInZee, PlanShot, Slot, Trommelaar, Val, VierSchepen, Wachten, ZeilOp, type Zin } from './SchepenVol';
import timing from './schepen-v2-timing.json';
import { Heuvel, hoogte, padX, SleeSchip, Toneel } from './wereld';

/** "Ships Over the Hill" v2: actie in beeld 1, stem Dan (ElevenLabs), geluid bij elke beweging, muziek per scène. */
const Z = timing as Zin[];
const fr = (s: number) => Math.round(s * 30);
/** begin (frame) van een woord in zin i, of van de zin zelf */
const T = (i: number, w?: string) => {
  const x = w ? Z[i].woorden.find((q) => q.w.toLowerCase().startsWith(w)) : Z[i].woorden[0];
  if (!x) throw new Error(`woord ${w} niet in zin ${i}`);
  return Math.max(0, fr(x.a) - 1);
};
export const SCHEPEN_V2_DUUR = fr(Z[13].eind) + 36;

/** De stoet van laag opzij: mannen aan de touwen, schip na schip. */
const Stoet = () => {
  const f = useCurrentFrame(), x = padX(-9), y = hoogte(x, -9);
  return (
    <Toneel pos={[x + 13 - f * 0.03, y + 7.5, 7]} kijk={[x - 0.5, y + 1.2, -10]} fov={40} midden={[x, y, -8]} bereik={24}>
      <Heuvel f={f} />
      {[0, 1, 2, 3].map((i) => <SleeSchip key={i} z={-8 - i * 6.5 + f * 0.05} f={f} soort={i + 2} schaal={0.95} trekkers={i < 2 ? 8 : 4} />)}
    </Toneel>
  );
};

const SHOTS: [ReactNode, number][] = [
  [<S2 key="a" />, 0], [<S6 key="b" />, T(0, 'sailing')], [<Sequence key="c" from={-6}><S1 /></Sequence>, T(0, 'and')],
  [<S3 key="d" />, T(1)], [<S4 key="e" />, T(1, 'and')], [<Wachten key="f" />, T(2)], [<LegeMuur key="g" />, T(2, 'so')], [<VierSchepen key="h" />, T(3)], [<PaardInZee key="i" />, T(4)],
  [<PlanShot key="j" />, T(5)], [<Kaart key="k" />, T(5, 'if')], [<Balken key="l" glij={0.72} />, T(6)], [<Stoet key="m" />, T(7)], [<Ossen key="n" />, T(8)], [<Trommelaar key="o" />, T(8, 'drums')],
  [<ZeilOp key="p" />, T(8, 'sails')], [<Droog key="q" />, T(8, 'on')], [<InHaven key="r" />, T(9)], [<KleinLeger key="s" />, T(9, 'and')], [<Val key="t" />, T(10)], [<Keizer key="u" />, T(11)], [<Wachten key="v" />, T(12)], [<Slot key="w" />, T(13)],
];

const e = (n: string) => `toon/eleven/${n}.wav`, t = (n: string) => `toon/sfx-${n}.wav`, w = (n: string) => `watals-sfx/${n}.wav`;
const val = T(10), vn = T(11) - val, kz = T(11), kn = T(12) - kz, kaart = T(5, 'if'), kn2 = T(6) - kaart, glij = T(6) + Math.round((T(7) - T(6)) * 0.72), schrik = T(0, 'and') + 25;
/** [bestand, frame, volume] */
const SFX: [string, number, number][] = [
  // haak: schip dendert, plons, gaap, omkijken, gil
  [e('houtrol'), 0, 0.6], [e('plons'), T(0, 'sailing') + 16, 0.6], [e('draai'), T(0, 'and') + 12, 0.6], [e('gil'), schrik, 0.45], [w('whoosh'), schrik - 2, 0.3],
  // ketting en knal
  [e('meeuw'), T(1) + 4, 0.35], [e('ketting'), T(1, 'and') + 2, 0.45], [e('knal'), T(1, 'and') + 51, 0.65], [e('plons'), T(1, 'and') + 54, 0.4],
  // wachten, snurken, zoom
  [e('gaap'), T(2) + 14, 0.45], [e('meeuw'), T(2) + 52, 0.25], [e('snurk'), T(2, 'so') + 2, 0.5], [w('whoosh'), T(2, 'just') - 4, 0.4],
  // vier schepen
  ...[14, 23, 32, 41].map((d, i): [string, number, number] => [e(i % 2 ? 'plons' : 'crash'), T(3) + d, 0.5]), [e('gil'), T(3) + 24, 0.22],
  // paard
  [e('hoeven'), T(4), 0.45], [e('plons'), T(4) + 42, 0.5], [e('hinnik'), T(4, 'sea') + 8, 0.45], [e('plons'), T(4) + 84, 0.3], [e('snuif'), fr(Z[4].eind) - 5, 0.6],
  // plan en kaart
  [t('plop'), T(5) + 4, 0.4], [e('grinnik'), T(5, 'crazy') + 6, 0.45], [e('kaart'), kaart - 3, 0.5], [e('fout'), kaart + Math.round(kn2 * 0.3), 0.45], [e('krabbel'), kaart + Math.round(kn2 * 0.5), 0.45],
  // balken en vet
  ...Array.from({ length: 14 }, (_, i): [string, number, number] => [t('hout'), T(6) + i * 6, 0.4]), [e('uitglij'), glij, 0.5],
  // stoet
  [e('trek'), T(7) + 2, 0.5], [e('houtrol'), T(7) + 10, 0.4], [e('trek'), T(7) + 42, 0.4], [e('os'), T(8), 0.5], ...[0, 4, 8, 12, 16, 20, 24].map((d): [string, number, number] => [t('trom'), T(8, 'drums') + d, 0.6]), [e('zeil'), T(8, 'sails') + 2, 0.6],
  [w('tik'), T(8, 'on') + 12, 0.5], [w('tik'), T(8, 'on') + 16, 0.4],
  // haven en rennen
  [t('dreun'), T(9), 0.4], [e('meeuw'), T(9) + 22, 0.25], [e('ren'), T(9, 'and'), 0.5], [e('draai'), T(9, 'and') + Math.round((val - T(9, 'and')) / 2), 0.5],
  // val: klok, vlag neer, vlag op
  [e('klok'), val, 0.5], [e('vlag'), val + Math.round(vn * 0.2), 0.45], [e('zeil'), val + Math.round(vn * 0.48), 0.35],
  // keizer: zwaard, kroon af, rennen, weg
  [t('zwaard'), kz + 3, 0.4], [e('draai'), kz + Math.round(kn * 0.3), 0.5], [e('kroon'), kz + Math.round(kn * 0.3) + 15, 0.6], [e('poef'), kz + Math.round(kn * 0.62) - 6, 0.5],
  // ketting en slot
  [e('ketting'), T(12) + 2, 0.4], [e('gaap'), T(12) + 20, 0.4], [e('popop'), T(13) + 2, 0.5], [w('munt'), T(13) + 11, 0.35],
];

/** Muziek wisselt mee: [bestand, van, tot, startFrom, volume]. "On a hill." en "never seen again" krijgen stilte. */
const SLOT_MUZIEK = SCHEPEN_V2_DUUR - fr(51.6 - 46.05);
const MUZIEK: [string, number, number, number, number][] = [
  ['schepen', 0, T(7), 0, 0.27], ['mars', T(7), T(8, 'on') - 1, 7, 0.29], ['schepen', T(9), T(10), fr(28.05), 0.27], ['treur', T(10), T(12) - 4, 11, 0.26], ['schepen', SLOT_MUZIEK, SCHEPEN_V2_DUUR, fr(46.05), 0.27],
];

export const SchepenV2 = () => (
  <AbsoluteFill style={{ background: '#69BDEB' }}>
    {SHOTS.map(([s, a], i) => <Sequence key={i} from={a} durationInFrames={(SHOTS[i + 1]?.[1] ?? SCHEPEN_V2_DUUR) - a}>{s}</Sequence>)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(60,20,10,.28) 100%)' }} />
    <Ondertitel zinnen={Z} />
    <Audio src={staticFile('toon/schepen-v2-stem.wav')} />
    {MUZIEK.map(([n, a, b, s, v], i) => <Sequence key={i} from={a} durationInFrames={b - a}><Audio src={staticFile(`toon/eleven/muziek-${n}.mp3`)} startFrom={s} volume={(f) => v * lin(f, b - a - 5, b - a, 1, 0)} /></Sequence>)}
    {SFX.map(([n, a, v], i) => <Sequence key={i} from={a} durationInFrames={90}><Audio src={staticFile(n)} volume={v} /></Sequence>)}
  </AbsoluteFill>
);
