import { ThreeCanvas } from '@remotion/three';
import { createContext, useContext, type ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Avondlicht, Binnenlicht, Camera, Daglicht, Grond, Heuvels, Leger, Lucht, Nachtlicht, Paard, Rivier, Rook, Scherpte, Vuur, Zon } from './Decor';
import { ARMEN_GEKRUIST, Blok, Figuur, omhoog, PAUS, SENATOR, wijs, type Kleding, type V3 } from './Figuur';
import { Afsluiter, MAX_SHORT_FRAMES } from './Afsluiter';
import { Onderschrift, Teller, Vignet, Watermerk, type Deel } from './Hud';
import { hookVolgorde, knippen, startsVoor, type Hook, type HookPlan } from './hooks';
import { Eskadron, Joert, Sabel } from '../lang/BaibarsKit';
import { ATTILA_STEM } from './attila-stem';

/**
 * "What if you were Attila?" — 14 scènes, onder de 58 s (30 nov 2026). Gekozen op de cijfers: Turkije is het grootste
 * volgersland op IG (17,7%), Atatürk liep naar 85K, en Attila is het meest gevraagde open verzoek (10♥). Turken én
 * Hongaren zien hem als "eigen", dus het einde is trots: jongens heten nog steeds Attila.
 * Herkenning: bruine bontmuts met gouden knop, donkere baard, donkerrode kaftan met gouden rand, in elke scène.
 * Feiten: Priscus (ooggetuige 449) en Jordanes (Getica, die Priscus volgt). Geen geweld in beeld.
 */

const ease = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - (1 - x) ** 3 });
const lin = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

type TellerDef = { label: string; waarde: string; pil?: string };
type SceneProps = { children: ReactNode; focus: V3; scherpte?: number; mist?: [string, number, number]; teller?: TellerDef; tekst?: Deel[]; nr: number };

const OpenerCtx = createContext<Hook | null>(null);
/** Stemversie: per scène-index de uitgesproken zin, zodat het onderschrift woord voor woord klopt met de stem. */
const StemCtx = createContext<Record<number, string> | null>(null);

/** Onderschrift voor de stemversie: de gesproken zin, met het accentwoord van het origineel als die er op eindigt. */
const stemOnderschrift = (zin: string, origineel: Deel[] | undefined): Deel[] => {
  const accent = origineel?.find((d) => d.accent)?.t;
  const kaal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+$/, '');
  if (accent && kaal(zin).endsWith(kaal(accent))) {
    const knip = zin.toLowerCase().lastIndexOf(kaal(accent));
    return [{ t: zin.slice(0, knip) }, { t: zin.slice(knip), accent: true }];
  }
  return [{ t: zin }];
};

const Scène = ({ children, focus, scherpte = 3, mist, teller, tekst, nr }: SceneProps) => {
  const { width, height } = useVideoConfig();
  const opener = useContext(OpenerCtx);
  const stem = useContext(StemCtx);
  const eigen = opener && opener !== 'A' && HOOK_OPENER[opener].scène === nr ? HOOK_OPENER[opener] : undefined;
  const t = eigen?.teller ?? teller;
  const basis = eigen?.tekst ?? tekst;
  const d = stem?.[nr] ? stemOnderschrift(stem[nr], basis) : basis;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
        {mist && <fog attach="fog" args={mist} />}
        {children}
        <Scherpte focus={focus} sterkte={scherpte} />
      </ThreeCanvas>
      <Vignet />
      {t && <Teller label={t.label} waarde={t.waarde} pil={t.pil} start={opener ? -12 : 3} />}
      {d && <Onderschrift start={opener ? -15 : 9} delen={d} />}
    </AbsoluteFill>
  );
};

/* ================= kit ================= */

export const ATTILA: Kleding = { huid: '#C9925F', haar: '#1A1210', tuniek: '#6E1C1C', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', laarzen: '#2A1E16', riem: '#D8A945', cape: '#5A4030' };
const ATTILA_KIND: Kleding = { huid: '#C9925F', haar: '#1A1210', tuniek: '#6E1C1C', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#D8A945' };
const BLEDA: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#24466E', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', laarzen: '#2A1E16', riem: '#D8A945' };
const HUN: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#5A4A30', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#3A2A1C' };
const HERDER: Kleding = { huid: '#B98257', haar: '#2A1E16', tuniek: '#7A6A4A', benen: '#4A3A2A', schoenen: '#3A2A1C', riem: '#3A2A1C' };
const ROMEIN_GAST: Kleding = { huid: '#DDB08A', haar: '#4A3A2C', tuniek: '#ECE6D8', rand: '#2E4E8A', schoenen: '#5A4030' };
const BODE: Kleding = { huid: '#DDB08A', haar: '#6A4A30', tuniek: '#7A2E4E', rand: '#D8A945', schoenen: '#5A4030', riem: '#D8A945' };
const ILDICO: Kleding = { huid: '#EEC8A8', haar: '#C9A050', tuniek: '#F2ECE0', rok: '#F2ECE0', schoenen: '#8A3A3A', cape: '#A8322B', riem: '#D8A945' };
const HUN_KLEUREN = ['#6E1C1C', '#5A4A30', '#3E4A5A', '#7A5A30'];
const ZWART_PAARD = { kleur: '#2A1E18', manen: '#0E0A08', dek: '#6E1C1C' };

/** Attila's kenmerk (hoofdgroep, bovenkant hoofd op y 0,68): bruine bontmuts met bontrand en gouden knop. */
export const AttilaMuts = ({ goud = false }: { goud?: boolean }) => (
  <>
    <Blok p={[0, 0.74, -0.01]} s={[0.78, 0.16, 0.72]} c={goud ? '#B8912F' : '#4A3020'} rough={1} />
    <Blok p={[0, 0.92, -0.02]} s={[0.6, 0.26, 0.56]} c={goud ? '#C9A646' : '#7A2020'} rough={0.9} />
    <Blok p={[0, 1.08, -0.03]} s={[0.4, 0.14, 0.38]} c={goud ? '#C9A646' : '#7A2020'} rough={0.9} />
    <Blok p={[0, 1.2, -0.03]} s={[0.14, 0.14, 0.14]} c="#E0B04E" metal={0.7} rough={0.3} />
    {[-1, 1].map((k) => <Blok key={k} p={[k * 0.36, 0.5, 0]} s={[0.08, 0.34, 0.3]} c="#4A3020" rough={1} />)}
  </>
);
const AT = { kleding: ATTILA, baard: true, snor: true, hoofdExtra: <AttilaMuts />, levend: true };
const BL = { kleding: BLEDA, baard: true, snor: true, hoofdExtra: <AttilaMuts />, levend: true };

/** Houten troon met bontkleed. */
const Troon = ({ position, rotation, kleed = '#6A4A30' }: { position: V3; rotation?: V3; kleed?: string }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0.5, 0]} s={[1.2, 1.0, 1.0]} c="#5A3B24" />
    <Blok p={[0, 1.6, -0.45]} s={[1.2, 2.2, 0.16]} c="#5A3B24" />
    <Blok p={[0, 2.8, -0.45]} s={[0.5, 0.3, 0.18]} c="#C9A646" metal={0.6} rough={0.35} />
    <Blok p={[0, 1.02, 0.05]} s={[1.1, 0.06, 0.9]} c={kleed} rough={1} />
  </group>
);
/** Hout-en-vilt hal (Attila's houten paleis, Priscus). */
const Hal = ({ kleur = '#7A5A3A' }: { kleur?: string }) => (
  <>
    <Grond kleur="#4A3424" />
    <Blok p={[0, 3.5, -4]} s={[18, 7, 0.3]} c={kleur} rough={1} />
    {[-6, -3, 3, 6].map((x) => <Blok key={x} p={[x, 3.5, -3.4]} s={[0.5, 7, 0.5]} c="#4A3020" />)}
    {[-4.5, 4.5].map((x, i) => <Blok key={x} p={[x, 5.4, -3.82]} s={[1.6, 2.4, 0.04]} c={['#8A2A24', '#24466E'][i]} rough={1} />)}
    <Blok p={[0, 0.02, 0.5]} s={[3, 0.04, 8]} c="#6E1C1C" rough={1} />
  </>
);
/** Kist goud. */
const Goudkist = ({ position, rotation }: { position: V3; rotation?: V3 }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0.3, 0]} s={[1.0, 0.6, 0.66]} c="#5A3B24" />
    <Blok p={[0, 0.66, 0]} s={[0.9, 0.16, 0.56]} c="#F2C232" metal={0.8} rough={0.25} emissive="#7A5A10" />
    {[-0.25, 0, 0.25].map((x) => <Blok key={x} p={[x, 0.78, 0.05 * (x * 10)]} s={[0.2, 0.08, 0.12]} c="#F6D04A" metal={0.85} rough={0.2} emissive="#7A5A10" />)}
  </group>
);
/** Zadel (voor de brandstapel). */
const Zadel = ({ position, rotation }: { position: V3; rotation?: V3 }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0, 0]} s={[0.9, 0.22, 0.6]} c="#5A3420" />
    <Blok p={[0.34, 0.16, 0]} s={[0.16, 0.24, 0.5]} c="#4A2A18" />
    <Blok p={[-0.34, 0.16, 0]} s={[0.16, 0.2, 0.5]} c="#4A2A18" />
  </group>
);
/** Lange feesttafel. */
const Tafel = ({ position, lengte = 6 }: { position: V3; lengte?: number }) => (
  <group position={position}>
    <Blok p={[0, 0.8, 0]} s={[lengte, 0.12, 1.2]} c="#6A4A30" />
    {[-1, 1].map((k) => <Blok key={k} p={[k * (lengte / 2 - 0.3), 0.4, 0]} s={[0.16, 0.8, 1.0]} c="#4A3020" />)}
  </group>
);
const Beker = ({ position, hout = false }: { position: V3; hout?: boolean }) => (
  <Blok p={position} s={[0.14, 0.22, 0.14]} c={hout ? '#8A5A30' : '#D8DCE2'} metal={hout ? 0 : 0.8} rough={hout ? 0.9 : 0.2} />
);
const Bord = ({ position, hout = false }: { position: V3; hout?: boolean }) => (
  <Blok p={position} s={[0.5, 0.04, 0.4]} c={hout ? '#9A6A3A' : '#E4E6EA'} metal={hout ? 0 : 0.8} rough={hout ? 0.9 : 0.2} />
);
/** Stadsmuur met torens die brandt (Aquileia). */
const Stad = ({ z = -22, t = 0 }: { z?: number; t?: number }) => (
  <group position={[0, 0, z]}>
    <Blok p={[0, 2.5, 0]} s={[30, 5, 1.6]} c="#B8A88A" rough={1} />
    {[-12, -6, 0, 6, 12].map((x) => <Blok key={x} p={[x, 4, 0]} s={[2.4, 8, 2.4]} c="#A89878" rough={1} />)}
    {[-9, -2, 4, 10].map((x, i) => <Vuur key={x} position={[x, 5 + (i % 2) * 2, 0.5]} t={t + i} grootte={2.2} />)}
  </group>
);

/* ================= scènes ================= */

/** 1 — het goud uit Constantinopel (opener hook A). */
const S1 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const n = Math.round(lin(f, 8, 95, 0, 2100));
  return (
    <Scène nr={0} focus={[0, 3.0, 0]} scherpte={2.5} mist={['#F0C890', 30, 170]} teller={{ label: 'Tribute', waarde: `${n.toLocaleString('en-US')} lb gold`, pil: 'a year, from Constantinople' }} tekst={[{ t: 'Rome pays you 2,100 pounds of gold a year. Not to fight for them. To ' }, { t: 'leave them alone.', accent: true }]}>
      <Lucht boven="#6E8CC0" horizon="#F6C98A" />
      <Zon position={[-30, 12, -140]} grootte={13} kleur="#FFD890" />
      <Camera pos={[ease(f, 0, 140, 5.4, 3.6), ease(f, 0, 140, 2.6, 2.9), ease(f, 0, 140, 12.5, 10.5)]} kijk={[0, 3.0, 0]} fov={34} />
      <Daglicht zon={[-12, 10, 6]} kleur="#FFD8A0" />
      <Grond kleur="#B8A46A" />
      <Heuvels kleur="#8A7A50" z={-80} />
      <Eskadron rijen={3} kolommen={10} position={[-7, 0, -10]} soort="mongool" kleuren={HUN_KLEUREN} t={t} />
      <Goudkist position={[-2.2, 0, 2.2]} rotation={[0, 0.4, 0]} />
      <Goudkist position={[-1.0, 0, 3.0]} rotation={[0, 0.1, 0]} />
      <Goudkist position={[2.0, 0, 2.6]} rotation={[0, -0.4, 0]} />
      <Figuur kleding={SENATOR} levend position={[-3.4, 0, 1.2]} rotation={[0, 0.9, 0]} pose={{ armR: wijs(0.9), wenk: -0.4 }} />
      <Figuur kleding={ROMEIN_GAST} levend position={[3.3, 0, 1.4]} rotation={[0, -0.9, 0]} pose={{ wenk: -0.4 }} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.25, 0]} {...ZWART_PAARD} t={t} ruiter={<Figuur {...AT} pose={{ hoofd: [0, 0.15, 0], armR: { schouder: [-0.85, 0, -0.55], elleboog: [0, -0.1] }, wenk: 0.5, mond: 'lach' }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 2 — opgroeien te paard. */
const S2 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const x = lin(f, 0, 110, -3, 3);
  return (
    <Scène nr={1} focus={[x, 1.6, 0]} scherpte={2.6} mist={['#E2D8B8', 25, 140]} teller={{ label: 'Born', waarde: 'c. 406', pil: 'a Hun prince' }} tekst={[{ t: 'like every Hun boy, you grow up on ' }, { t: 'horseback', accent: true }]}>
      <Lucht boven="#7FA8D2" horizon="#F2E6C2" />
      <Zon position={[30, 25, -140]} grootte={10} />
      <Camera pos={[x * 0.6 + 1.5, 2.3, 13.5]} kijk={[x, 2.0, 0]} fov={34} />
      <Daglicht zon={[10, 12, 8]} kleur="#FFF0D0" kracht={2} />
      <Grond kleur="#A8A060" />
      <Heuvels kleur="#7A7A48" z={-60} />
      {[-9, -4, 5, 10].map((xx, i) => <Joert key={xx} position={[xx, 0, -8 - (i % 2) * 2]} rotation={[0, i, 0]} rook={i === 2} t={t} />)}
      <Paard position={[x, 0, 0]} rotation={[0, -Math.PI / 2, 0]} kleur="#8A6A44" manen="#3A2A1C" dek="#6E1C1C" t={t} loopt ruiter={<Figuur kleding={ATTILA_KIND} scale={0.62} levend pose={{ mond: 'lach', armR: omhoog() }} />} />
    </Scène>
  );
};

/** 3 — twee koningen. */
const S3 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={2} focus={[0, 1.9, 0]} scherpte={3} mist={['#2A1E16', 12, 50]} teller={{ label: 'Kings', waarde: '2', pil: '434: your uncle Rua dies' }} tekst={[{ t: 'your uncle dies. you share the throne with your brother ' }, { t: 'Bleda', accent: true }]}>
      <Lucht boven="#2A2018" horizon="#4A3626" />
      <Camera pos={[ease(f, 0, 120, 1.0, 0.3), ease(f, 0, 120, 2.6, 2.5), ease(f, 0, 120, 11.0, 9.8)]} kijk={[0, 1.9, -1]} fov={34} />
      <Binnenlicht zon={[-3, 7, 5]} kleur="#FFD8A8" />
      <pointLight position={[0, 3, 2.5]} intensity={5} distance={9} color="#FFC890" />
      <Hal />
      <Troon position={[-1.0, 0, -1.9]} />
      <Troon position={[1.0, 0, -1.9]} />
      <Figuur {...AT} position={[-1.0, 0, -0.9]} rotation={[0, 0.15, 0]} pose={{ ...ARMEN_GEKRUIST, wenk: 0.4 }} />
      <Figuur {...BL} position={[1.0, 0, -0.9]} rotation={[0, -0.15, 0]} pose={{ mond: 'lach', armR: wijs(0.7) }} />
      <Figuur kleding={HUN} levend position={[-3.6, 0, 1.2]} rotation={[0, 0.7, 0]} />
      <Figuur kleding={HUN} levend position={[3.6, 0, 1.2]} rotation={[0, -0.7, 0]} />
    </Scène>
  );
};

/** 4 — één koning (opener hook C). */
const S4 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={3} focus={[-0.6, 1.9, 0]} scherpte={3} mist={['#1E1610', 10, 40]} teller={{ label: 'Kings', waarde: '1', pil: '445' }} tekst={[{ t: 'ten years later, Bleda is dead. the chroniclers blame ' }, { t: 'you', accent: true }]}>
      <Lucht boven="#1E1610" horizon="#3A2A1E" />
      <Camera pos={[ease(f, 0, 120, 1.2, 0.3), ease(f, 0, 120, 2.6, 2.4), ease(f, 0, 120, 10.6, 9.2)]} kijk={[0, 1.8, -1]} fov={34} />
      <Binnenlicht zon={[-3, 7, 5]} kleur="#FFC890" />
      <pointLight position={[-1.3, 3, 2]} intensity={6} distance={8} color="#FFB870" />
      <Hal kleur="#5A4028" />
      <Troon position={[-0.9, 0, -1.9]} />
      <Troon position={[0.9, 0, -1.9]} kleed="#24466E" />
      <group position={[0.9, 1.1, -1.8]}><AttilaMutsLos /></group>
      <Figuur {...AT} position={[-0.9, 0, -0.8]} rotation={[0, 0.35, 0]} pose={{ wenk: 0.7, hoofd: [0.05, 0.35, 0], armR: wijs(0.6) }} />
    </Scène>
  );
};
/** Bleda's muts, los op zijn lege troon. */
const AttilaMutsLos = () => (
  <group position={[0, -0.68, 0]}>
    <Blok p={[0, 0.74, -0.01]} s={[0.78, 0.16, 0.72]} c="#4A3020" rough={1} />
    <Blok p={[0, 0.92, -0.02]} s={[0.6, 0.26, 0.56]} c="#24466E" rough={0.9} />
    <Blok p={[0, 1.08, -0.03]} s={[0.4, 0.14, 0.38]} c="#24466E" rough={0.9} />
    <Blok p={[0, 1.2, -0.03]} s={[0.14, 0.14, 0.14]} c="#E0B04E" metal={0.7} rough={0.3} />
  </group>
);

/** 5 — het zwaard van Mars. */
const S5 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={4} focus={[0, 2.0, 0]} scherpte={2.8} mist={['#E8C890', 22, 120]} teller={{ label: 'Omen', waarde: 'the Sword of Mars', pil: 'Jordanes' }} tekst={[{ t: 'a herdsman digs up an ancient sword. you say it makes you lord of the ' }, { t: 'world', accent: true }]}>
      <Lucht boven="#7A8CB0" horizon="#F2C890" />
      <Zon position={[-25, 10, -140]} grootte={12} kleur="#FFD08A" />
      <Camera pos={[ease(f, 0, 110, 1.6, 0.6), ease(f, 0, 110, 2.3, 2.3), ease(f, 0, 110, 9.4, 8.4)]} kijk={[0, 1.9, 0]} fov={34} />
      <Avondlicht />
      <Grond kleur="#A89458" />
      <Heuvels kleur="#7A6A44" z={-60} />
      {[-6, 4.5].map((x, i) => <Joert key={x} position={[x, 0, -7 - i]} rotation={[0, i, 0]} t={t} />)}
      <Figuur kleding={HERDER} levend position={[1.0, 0, 0]} rotation={[0, -0.8, 0]} pose={{ armR: wijs(1.2), wenk: -0.3, mond: 'open' }} inHand={<Sabel />} />
      <Figuur {...AT} position={[-0.8, 0, 0.2]} rotation={[0, 0.6, 0]} pose={{ armR: wijs(1.1), mond: 'open', wenk: 0.3 }} />
      <pointLight position={[-0.8, 4, 1]} intensity={lin(f, 20, 60, 0, 6)} distance={5} color="#FFE0A0" />
    </Scène>
  );
};

/** 6 — het rijk van de Hunnen. */
const S6 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const z = lin(f, 0, 115, 0, 8);
  return (
    <Scène nr={5} focus={[0, 2.4, z]} scherpte={2.2} mist={['#E8D0A0', 30, 170]} teller={{ label: 'Your empire', waarde: 'Rhine → Black Sea', pil: 'c. 445' }} tekst={[{ t: 'your riders rule from the Rhine to the Black ' }, { t: 'Sea', accent: true }]}>
      <Lucht boven="#6E8CC0" horizon="#F2D8A8" />
      <Zon position={[0, 15, -150]} grootte={12} />
      <Camera pos={[3.5, 3.2, 12 + z]} kijk={[0, 2.4, z]} fov={36} />
      <Daglicht zon={[10, 14, 10]} kleur="#FFE8C0" kracht={2} />
      <Grond kleur="#A8985A" />
      <Heuvels kleur="#7A7048" z={-70} />
      <Eskadron rijen={4} kolommen={11} position={[-7, 0, -6 + z]} soort="mongool" kleuren={HUN_KLEUREN} t={t} loopt />
      <Paard position={[0, 0, z + 1.5]} rotation={[0, Math.PI, 0]} {...ZWART_PAARD} t={t} loopt ruiter={<Figuur {...AT} pose={{ armR: omhoog(), mond: 'open', wenk: 0.5 }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 7 — het feest, 449: zilver voor de gasten, hout voor jou (Priscus). */
const S7 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={6} focus={[0, 1.6, 0]} scherpte={3} mist={['#2A1E16', 12, 50]} teller={{ label: 'Priscus', waarde: '449', pil: 'a Roman envoy at your feast' }} tekst={[{ t: 'your guests eat from silver. you eat from a ' }, { t: 'wooden plate', accent: true }]}>
      <Lucht boven="#2A2018" horizon="#4A3626" />
      <Camera pos={[ease(f, 0, 115, 1.0, 0.4), ease(f, 0, 115, 2.8, 2.6), ease(f, 0, 115, 10.4, 9.2)]} kijk={[0, 1.5, 0]} fov={34} />
      <Binnenlicht zon={[-3, 7, 5]} kleur="#FFD8A8" />
      <pointLight position={[0, 2.6, 1.8]} intensity={6} distance={8} color="#FFC080" />
      <Hal />
      <Tafel position={[0, 0, 0.6]} lengte={6} />
      <Bord position={[0, 0.88, 0.75]} hout />
      <Beker position={[0.5, 0.97, 0.75]} hout />
      {[-1.6, -1.0, 1.0, 1.6].map((x) => <group key={x}><Bord position={[x, 0.88, 0.75]} /><Beker position={[x + 0.35, 0.97, 0.75]} /></group>)}
      <Figuur {...AT} position={[0, 0, -0.3]} rotation={[0, 0, 0]} pose={{ ...ARMEN_GEKRUIST, wenk: 0.3 }} />
      <Figuur kleding={ROMEIN_GAST} levend position={[-1.5, 0, -0.3]} rotation={[0, 0.3, 0]} pose={{ mond: 'open', armR: wijs(0.8) }} />
      <Figuur kleding={HUN} levend position={[1.5, 0, -0.3]} rotation={[0, -0.3, 0]} pose={{ mond: 'lach', armR: omhoog() }} inHand={<Beker position={[0, 0, 0]} />} />
    </Scène>
  );
};

/** 8 — Honoria's ring, 450. */
const S8 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={7} focus={[0, 1.9, 0]} scherpte={3} mist={['#2A1E16', 12, 50]} teller={{ label: 'Dowry demanded', waarde: 'half the West', pil: 'Honoria, 450' }} tekst={[{ t: "the emperor's sister sends you her ring. you demand her, and half the empire as " }, { t: 'dowry', accent: true }]}>
      <Lucht boven="#2A2018" horizon="#4A3626" />
      <Camera pos={[ease(f, 0, 115, 1.4, 0.5), ease(f, 0, 115, 2.3, 2.2), ease(f, 0, 115, 7.2, 6.2)]} kijk={[0, 2.0, 0]} fov={34} />
      <Binnenlicht zon={[-3, 7, 5]} kleur="#FFD8A8" />
      <pointLight position={[0, 2.8, 2]} intensity={5} distance={8} color="#FFC890" />
      <Hal />
      <Troon position={[-0.6, 0, -1.8]} />
      <Figuur kleding={BODE} levend position={[1.1, 0, 0]} rotation={[0, -0.8, 0]} pose={{ armR: wijs(1.1), wenk: -0.3 }} inHand={<group><Blok p={[0, -0.02, 0.06]} s={[0.12, 0.12, 0.04]} c="#E0B04E" metal={0.8} rough={0.2} /><Blok p={[0, -0.02, 0.09]} s={[0.06, 0.06, 0.04]} c="#C82A3A" metal={0.3} rough={0.15} /></group>} />
      <Figuur {...AT} position={[-0.6, 0, -0.6]} rotation={[0, 0.6, 0]} pose={{ mond: 'lach', wenk: 0.2, armR: wijs(0.9) }} />
    </Scène>
  );
};

/** 9 — de Catalaunische Velden, 451. */
const S9 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={8} focus={[0, 2.6, 0]} scherpte={2.2} mist={['#D8C8A8', 25, 150]} teller={{ label: 'Catalaunian Plains', waarde: '451', pil: 'Gaul' }} tekst={[{ t: 'Rome and the Goths join forces just to stop ' }, { t: 'you', accent: true }]}>
      <Lucht boven="#8A96A8" horizon="#E8D8B8" />
      <Camera pos={[ease(f, 0, 115, 4.0, 2.6), ease(f, 0, 115, 3.0, 3.2), ease(f, 0, 115, 11.5, 10)]} kijk={[0, 2.6, -2]} fov={36} />
      <Daglicht zon={[-10, 12, 8]} kleur="#F2E8D8" kracht={1.6} />
      <Grond kleur="#8A8A50" />
      <Heuvels kleur="#6A6A44" z={-70} />
      <Leger rijen={4} kolommen={12} position={[-7, 0, -18]} t={t} />
      <Leger rijen={3} kolommen={8} position={[4, 0, -16]} kleur="#3E5A3A" schild="#3E5A3A" t={t + 1} />
      <Eskadron rijen={3} kolommen={10} position={[-6.5, 0, -4]} soort="mongool" kleuren={HUN_KLEUREN} t={t} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.15, 0]} {...ZWART_PAARD} t={t} ruiter={<Figuur {...AT} pose={{ wenk: 0.8, mond: 'open', armR: wijs(1.4) }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 10 — de brandstapel van zadels (Jordanes). */
const S10 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={9} focus={[0, 1.6, 0]} scherpte={3} mist={['#141420', 10, 50]} teller={{ label: 'Plan B', waarde: 'a pyre of saddles', pil: 'Jordanes' }} tekst={[{ t: "if they storm your camp, you'll burn on a pyre of saddles. they don't " }, { t: 'dare', accent: true }]}>
      <Lucht boven="#10121E" horizon="#2A2030" />
      <Camera pos={[ease(f, 0, 110, 1.4, 0.6), ease(f, 0, 110, 2.6, 2.4), ease(f, 0, 110, 9.6, 8.4)]} kijk={[0, 1.6, -0.5]} fov={34} />
      <Nachtlicht />
      <Grond kleur="#3A3424" />
      {Array.from({ length: 18 }, (_, i) => <Zadel key={i} position={[-1.8 + (i % 6) * 0.7 + ((Math.floor(i / 6) % 2) * 0.35), 0.15 + Math.floor(i / 6) * 0.3, -1.6 + ((i * 7) % 3) * 0.3]} rotation={[0, i * 0.7, 0]} />)}
      {[-6, -3, 4, 7].map((x, i) => <Vuur key={x} position={[x, 0, -6 - (i % 2) * 2]} t={t + i} grootte={0.8} />)}
      <pointLight position={[-4, 1.6, -4]} intensity={4} distance={10} color="#FF9A45" />
      <Figuur {...AT} position={[0.7, 0, 0.6]} rotation={[0, -0.3, 0]} pose={{ ...ARMEN_GEKRUIST, wenk: 0.8 }} />
    </Scène>
  );
};

/** 11 — Aquileia brandt, 452. */
const S11 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={10} focus={[0, 3, 0]} scherpte={2.2} mist={['#3A2420', 20, 120]} teller={{ label: 'Italy', waarde: '452', pil: 'Aquileia' }} tekst={[{ t: 'you burn Aquileia. legend says its refugees go on to found ' }, { t: 'Venice', accent: true }]}>
      <Lucht boven="#2A1E28" horizon="#C8643A" />
      <Camera pos={[ease(f, 0, 110, 3.6, 2.4), ease(f, 0, 110, 2.8, 3.0), ease(f, 0, 110, 11, 9.6)]} kijk={[0, 3, -3]} fov={36} />
      <Avondlicht />
      <pointLight position={[0, 6, -18]} intensity={30} distance={40} color="#FF8A3A" />
      <Grond kleur="#5A4A34" />
      <Stad t={t} />
      <Eskadron rijen={2} kolommen={8} position={[-5, 0, -7]} soort="mongool" kleuren={HUN_KLEUREN} t={t} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.3, 0]} {...ZWART_PAARD} t={t} ruiter={<Figuur {...AT} pose={{ wenk: 0.6 }} />} />
    </Scène>
  );
};

/** 12 — paus Leo komt je tegemoet, 452. */
const S12 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={11} focus={[0, 2.2, 0]} scherpte={2.6} mist={['#E8D8B8', 25, 140]} teller={{ label: 'Rome', waarde: 'spared', pil: 'Pope Leo I, 452' }} tekst={[{ t: 'the Pope rides out to meet you. you turn ' }, { t: 'back', accent: true }]}>
      <Lucht boven="#7AA4D4" horizon="#F2E6C8" />
      <Zon position={[-25, 18, -140]} grootte={11} />
      <Camera pos={[ease(f, 0, 110, 1.0, 0.2), ease(f, 0, 110, 2.8, 2.8), ease(f, 0, 110, 12.6, 11.4)]} kijk={[0, 2.0, 0]} fov={34} />
      <Daglicht zon={[-8, 12, 8]} kleur="#FFF0D8" kracht={2} />
      <Grond kleur="#8A9A54" />
      <Rivier t={t} breed={5} nacht={false} />
      <Heuvels kleur="#6A7A48" z={-60} />
      <Figuur kleding={PAUS} levend position={[-1.1, 0, 1.2]} rotation={[0, 0.7, 0]} pose={{ armR: omhoog(), wenk: -0.2 }} />
      <Figuur kleding={SENATOR} levend position={[-2.1, 0, 0.2]} rotation={[0, 0.7, 0]} />
      <Eskadron rijen={2} kolommen={6} position={[2, 0, -6]} soort="mongool" kleuren={HUN_KLEUREN} t={t} />
      <Paard position={[1.3, 0, -0.2]} rotation={[0, Math.PI - 1.1, 0]} {...ZWART_PAARD} t={t} ruiter={<Figuur {...AT} pose={{ wenk: 0.2, hoofd: [0, 0.2, 0] }} />} />
    </Scène>
  );
};

/** 13 — de huwelijksnacht, 453 (opener hook B). Geen dood in beeld: het feest, de beker. */
const S13 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={12} focus={[0, 1.9, 0]} scherpte={3} mist={['#1E1410', 10, 40]} teller={{ label: 'Age', waarde: '~47', pil: 'spring 453' }} tekst={[{ t: "you marry a young bride, Ildico. by morning you're dead, from a " }, { t: 'nosebleed', accent: true }]}>
      <Lucht boven="#1E1410" horizon="#3A2418" />
      <Camera pos={[ease(f, 0, 115, 1.2, 0.4), ease(f, 0, 115, 2.3, 2.2), ease(f, 0, 115, 7.0, 6.0)]} kijk={[0, 2.0, 0]} fov={34} />
      <Binnenlicht zon={[-3, 6, 5]} kleur="#FFC890" />
      <pointLight position={[0, 2.6, 2]} intensity={6} distance={8} color="#FFB060" />
      <Hal kleur="#5A3A28" />
      {[-3, 3].map((x, i) => <Vuur key={x} position={[x, 0, -2.4]} t={t + i} grootte={0.6} />)}
      <Figuur kleding={ILDICO} levend position={[0.75, 0, 0]} rotation={[0, -0.5, 0]} pose={{ mond: 'lach', wenk: -0.1 }} />
      <Figuur {...AT} position={[-0.7, 0, 0]} rotation={[0, 0.5, 0]} pose={{ armR: omhoog(), mond: 'lach' }} inHand={<Beker position={[0, 0, 0.06]} hout />} />
    </Scène>
  );
};

/** 14 — het slot: een gouden ruiter, en jongens die nog steeds Attila heten. */
const S14 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={13} focus={[0, 3.0, 0]} scherpte={2.2} mist={['#E8B888', 30, 160]} teller={{ label: 'Still named after you', waarde: 'Attila', pil: 'boys in Hungary & Turkey' }} tekst={[{ t: '1,500 years later, parents in Hungary and Turkey still name their sons ' }, { t: 'Attila', accent: true }]}>
      <Lucht boven="#4E6AA0" horizon="#F2B47A" onder="#3A2A1C" />
      <Zon position={[0, 10, -150]} grootte={18} kleur="#FFC888" />
      <Camera pos={[ease(f, 0, 210, 3.0, 1.6), ease(f, 0, 210, 2.8, 3.0), ease(f, 0, 210, 12.5, 10.8)]} kijk={[0, 3.0, 0]} fov={36} />
      <Avondlicht />
      <hemisphereLight args={['#FFD8B0', '#3A2A20', 0.6]} />
      <Grond kleur="#8A8048" />
      <Heuvels kleur="#6A6A3A" z={-50} />
      <Eskadron rijen={4} kolommen={12} position={[-8, 0, -8]} soort="mongool" kleuren={HUN_KLEUREN} t={t} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.25, 0]} {...ZWART_PAARD} t={t} ruiter={<Figuur {...AT} pose={{ armR: omhoog(), mond: 'lach', wenk: 0.3 }} inHand={<Sabel />} />} />
      <pointLight position={[0, 4, 3]} intensity={3 + Math.sin(t) * 0.2} distance={10} color="#FFD8A0" />
    </Scène>
  );
};

/** Omslagen per hook: A = te paard met het goud, B = de huwelijksbeker, C = de twee tronen. Held kijkt in de camera. */
export const OmslagAttilaScène = ({ hook = 'A' }: { hook?: Hook }) => {
  if (hook === 'B')
    return (
      <>
        <fog attach="fog" args={['#1E1410', 10, 40]} />
        <Lucht boven="#1E1410" horizon="#3A2418" />
        <Camera pos={[0.2, 2.15, 5.2]} kijk={[0, 2.05, 0]} fov={36} />
        <Binnenlicht zon={[-3, 6, 5]} kleur="#FFC890" />
        <pointLight position={[0, 2.6, 2.4]} intensity={7} distance={8} color="#FFB060" />
        <Hal kleur="#5A3A28" />
        <Vuur position={[-2.6, 0, -2.4]} t={1} grootte={0.6} />
        <Figuur kleding={ILDICO} position={[1.0, 0, -0.6]} rotation={[0, -0.5, 0]} pose={{ mond: 'lach' }} />
        <Figuur {...AT} levend={false} position={[-0.3, 0, 0]} rotation={[0, 0.15, 0]} pose={{ armR: omhoog(), mond: 'lach' }} inHand={<Beker position={[0, 0, 0.06]} hout />} />
      </>
    );
  if (hook === 'C')
    return (
      <>
        <fog attach="fog" args={['#1E1610', 10, 40]} />
        <Lucht boven="#1E1610" horizon="#3A2A1E" />
        <Camera pos={[0.2, 2.2, 6.2]} kijk={[0, 2.0, 0]} fov={36} />
        <Binnenlicht zon={[-3, 7, 5]} kleur="#FFC890" />
        <pointLight position={[0, 3, 2.4]} intensity={6} distance={8} color="#FFB870" />
        <Hal kleur="#5A4028" />
        <Troon position={[-1.3, 0, -1.6]} />
        <Troon position={[1.3, 0, -1.6]} kleed="#24466E" />
        <group position={[1.3, 1.1, -1.5]}><AttilaMutsLos /></group>
        <Figuur {...AT} levend={false} position={[-0.8, 0, -0.4]} rotation={[0, 0.1, 0]} pose={{ ...ARMEN_GEKRUIST, wenk: 0.7 }} />
      </>
    );
  return (
    <>
      <fog attach="fog" args={['#F0C890', 30, 170]} />
      <Lucht boven="#6E8CC0" horizon="#F6C98A" />
      <Zon position={[-20, 14, -140]} grootte={14} kleur="#FFD890" />
      <Camera pos={[0.8, 3.0, 8.6]} kijk={[0, 3.0, 0]} fov={36} />
      <Daglicht zon={[-12, 10, 8]} kleur="#FFD8A0" />
      <Grond kleur="#B8A46A" />
      <Eskadron rijen={3} kolommen={10} position={[-7, 0, -9]} soort="mongool" kleuren={HUN_KLEUREN} />
      <Goudkist position={[-1.8, 0, 2.0]} rotation={[0, 0.4, 0]} />
      <Goudkist position={[1.8, 0, 2.2]} rotation={[0, -0.4, 0]} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.1, 0]} {...ZWART_PAARD} ruiter={<Figuur {...AT} levend={false} pose={{ armR: omhoog(), mond: 'lach', wenk: 0.5 }} inHand={<Sabel />} />} />
    </>
  );
};

/* ================= montage ================= */

const SCÈNES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
const DUUR = [150, 105, 115, 120, 115, 105, 115, 120, 105, 115, 115, 105, 120, 210];
/** Trial-reel-hooks: A = het goud (verkeerde verwachting), B = de huwelijksnacht (schok), C = broer Bleda (open lus). */
export const ATTILA_HOOKS: HookPlan = { B: 12, C: 3 };
const HOOK_OPENER: Record<'B' | 'C', { scène: number; tekst: Deel[]; teller?: TellerDef }> = {
  B: { scène: 12, tekst: [{ t: "You're the most feared man in Europe. You die on your wedding night. From a " }, { t: 'nosebleed.', accent: true }], teller: { label: 'Year', waarde: '453', pil: 'Attila the Hun' } },
  C: { scène: 3, tekst: [{ t: 'You share a throne with your brother. Ten years later, you rule ' }, { t: 'alone.', accent: true }], teller: { label: 'Kings', waarde: '2 → 1', pil: 'Attila the Hun, 445' } },
};
export const ATTILA_DUUR = DUUR.reduce((a, b) => a + b, 0);
if (ATTILA_DUUR > MAX_SHORT_FRAMES) throw new Error(`ATTILA_DUUR is ${ATTILA_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const AFSLUITER_VANAF = ATTILA_DUUR - 90;

type Klank = { s: number; bij?: number; src: string; vol: number; lus?: boolean };
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);
const KLANKEN: Klank[] = [
  { s: 0, src: 'wind', vol: 0.08, lus: true },
  { s: 0, bij: 10, src: 'munt', vol: 0.16 },
  { s: 0, bij: 40, src: 'munt', vol: 0.12 },
  { s: 1, src: 'wind', vol: 0.08, lus: true },
  { s: 2, src: 'vuur', vol: 0.04, lus: true },
  { s: 3, src: 'vuur', vol: 0.03, lus: true },
  { s: 3, bij: 40, src: 'val', vol: 0.14 },
  { s: 4, bij: 30, src: 'glans', vol: 0.16 },
  { s: 5, src: 'menigte', vol: 0.08, lus: true },
  { s: 5, bij: 6, src: 'inslag', vol: 0.18 },
  { s: 6, src: 'menigte', vol: 0.05, lus: true },
  { s: 6, bij: 60, src: 'tik', vol: 0.16 },
  { s: 7, bij: 40, src: 'glans', vol: 0.14 },
  { s: 8, src: 'menigte', vol: 0.1, lus: true },
  { s: 8, bij: 10, src: 'inslag', vol: 0.22 },
  { s: 9, src: 'vuur', vol: 0.06, lus: true },
  { s: 10, src: 'vuur', vol: 0.08, lus: true },
  { s: 11, src: 'rivier', vol: 0.06, lus: true },
  { s: 12, src: 'vuur', vol: 0.04, lus: true },
  { s: 12, bij: 75, src: 'val', vol: 0.16 },
  { s: 13, src: 'wind', vol: 0.06, lus: true },
  { s: 13, bij: 6, src: 'glans', vol: 0.14 },
];

/* ---------- stemversie (30 nov 2026): Chatterbox-stem i.p.v. muziek, test via Metricool ---------- */

const STEM_VOOR = 4;      // frames stilte voor de zin in een gewone scène
const STEM_VOOR_OPENER = 2; // de opener begint meteen: de hook moet in de eerste seconde vallen
const STEM_NA = 6;        // frames lucht na de zin voor de knip
/** Valt weg in de stemversie (anders > 58 s): opgroeien te paard, Rijn-tot-Zwarte-Zee, de brandstapel van zadels. */
const STEM_WEG = [1, 5, 9];
const stemVolgorde = (hook: Hook) => hookVolgorde(SCÈNES.length, ATTILA_HOOKS, hook).filter((i) => !STEM_WEG.includes(i));
/** Scèneduur volgt de zin; de laatste scène houdt de afsluiter (90 frames) erachter. */
const stemDuur = (hook: Hook): number[] => {
  const opener = stemVolgorde(hook)[0];
  return DUUR.map((d, i) => {
    if (STEM_WEG.includes(i)) return 0;
    const z = ATTILA_STEM.find((s) => s.i === i);
    if (!z) return d;
    const v = Math.ceil((z.eind - z.begin) * 30);
    const voor = i === opener ? STEM_VOOR_OPENER : STEM_VOOR;
    return i === SCÈNES.length - 1 ? voor + v + 20 + 90 : voor + v + STEM_NA;
  });
};
export const attilaStemDuur = (hook: Hook) => {
  const n = stemDuur(hook).reduce((a, b) => a + b, 0);
  if (n > MAX_SHORT_FRAMES) throw new Error(`Attila stemversie is ${n} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
  return n;
};

/** Muziekbed onder de stemversie (2 dec 2026: eigenaar vond de stem zonder muziek "dood"): laag, en nog lager zolang de stem spreekt. */
const BED_VOL = 0.22;   // tussen de zinnen
const BED_ONDER = 0.09; // onder de stem
const BED_GLIJ = 6;     // frames om tussen de twee te glijden

export const WatAlsAttila = ({ muziek = true, muziekVanaf = 14, hook = 'A', stem = false, bed }: { muziek?: boolean; muziekVanaf?: number; hook?: Hook; stem?: boolean; bed?: string }) => {
  const VOLGORDE = stem ? stemVolgorde(hook) : hookVolgorde(SCÈNES.length, ATTILA_HOOKS, hook);
  const duur = stem ? stemDuur(hook) : DUUR;
  const STARTS = startsVoor(duur, VOLGORDE);
  const totaal = duur.reduce((a, b) => a + b, 0);
  const afsluiterVanaf = totaal - 90;
  const zinnen = stem ? Object.fromEntries(ATTILA_STEM.map((z) => [z.i, z.zin])) : null;
  const zichtbaar = (i: number) => STARTS[i] !== undefined && duur[i] > 0;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <StemCtx.Provider value={zinnen}>
        {SCÈNES.map((C, i) => zichtbaar(i) && (
          <Sequence key={i} from={STARTS[i]} durationInFrames={duur[i]}>
            <OpenerCtx.Provider value={i === VOLGORDE[0] ? hook : null}>
              <C />
            </OpenerCtx.Provider>
          </Sequence>
        ))}
      </StemCtx.Provider>
      {stem &&
        ATTILA_STEM.filter((z) => zichtbaar(z.i)).map((z) => {
          const voor = z.i === VOLGORDE[0] ? STEM_VOOR_OPENER : STEM_VOOR;
          const lengte = Math.ceil((z.eind - z.begin) * 30) + 4;
          return (
            <Sequence key={`s${z.i}`} from={STARTS[z.i] + voor} durationInFrames={lengte}>
              <Audio src={staticFile('lokaal/attila-stem.wav')} startFrom={Math.round(z.begin * 30)} endAt={Math.round(z.begin * 30) + lengte} volume={1} />
            </Sequence>
          );
        })}
      {stem && bed && (() => {
        const spreekt = ATTILA_STEM.filter((z) => zichtbaar(z.i)).map((z) => {
          const van = STARTS[z.i] + (z.i === VOLGORDE[0] ? STEM_VOOR_OPENER : STEM_VOOR);
          return [van, van + Math.ceil((z.eind - z.begin) * 30)] as const;
        });
        const niveau = (fr: number) => {
          let d = Infinity; // afstand tot de dichtstbijzijnde zin, 0 = er wordt gesproken
          for (const [a, b] of spreekt) d = Math.min(d, fr < a ? a - fr : fr > b ? fr - b : 0);
          const v = interpolate(d, [0, BED_GLIJ], [BED_ONDER, BED_VOL], { extrapolateRight: 'clamp' });
          return v * interpolate(fr, [0, 12, totaal - 40, totaal], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        };
        return <Audio src={staticFile(bed)} volume={niveau} />;
      })()}
      <Sequence from={stem ? afsluiterVanaf : AFSLUITER_VANAF}>
        <Afsluiter />
        <Audio src={sfx('afsluiter')} volume={0.22} />
      </Sequence>
      <Watermerk />
      {knippen(STARTS.filter((s, i) => s !== undefined && zichtbaar(i))).map((st, i) => (
        <Sequence key={`w${i}`} from={st - 12} durationInFrames={24}>
          <Audio src={sfx('whoosh')} volume={0.1} />
        </Sequence>
      ))}
      {KLANKEN.filter((k) => zichtbaar(k.s)).map((k, i) => {
        const van = STARTS[k.s] + Math.min(k.bij ?? 0, Math.max(0, duur[k.s] - 20));
        const lengte = k.lus ? duur[k.s] : Math.max(10, Math.min(60, duur[k.s] - (k.bij ?? 0)));
        return (
          <Sequence key={`k${i}`} from={van} durationInFrames={lengte}>
            <Audio src={sfx(k.src)} loop={k.lus} volume={(fr) => (k.lus ? interpolate(fr, [0, 8, lengte - 8, lengte], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' }) : k.vol)} />
          </Sequence>
        );
      })}
      {muziek && (
        <Audio
          src={staticFile('lokaal/amour-plastique.mp3')}
          startFrom={Math.round(muziekVanaf * 30)}
          volume={(fr) => interpolate(fr, [0, 10, ATTILA_DUUR - 45, ATTILA_DUUR], [0, 0.9, 0.9, 0], { extrapolateRight: 'clamp' })}
        />
      )}
    </AbsoluteFill>
  );
};
