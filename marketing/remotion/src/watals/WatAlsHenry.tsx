import { ThreeCanvas } from '@remotion/three';
import { createContext, useContext, type ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Avondlicht, Bed, Binnenlicht, Camera, Daglicht, Fakkel, Grond, Heuvels, Kathedraal, Lucht, Menigte, Rivier, Scherpte, Tent, TekstVlak, Zon, Zuil, Banier } from './Decor';
import { ARMEN_GEKRUIST, Blok, Figuur, Kroon, omhoog, PAUS, Rol, wijs, type Kleding, type V3 } from './Figuur';
import { Afsluiter, MAX_SHORT_FRAMES, type AfsluiterCta } from './Afsluiter';
import { HENRY_STEM } from './henry-stem';
import { Onderschrift, SERIF, Teller, Vignet, Watermerk, type Deel } from './Hud';

/**
 * "What if you were Henry VIII?" — 14 scènes, 1730 frames = 57,7 s (3 dec 2026). Twee IG-trials, A en B, met een
 * EIGEN eerste scène en eigen tekstplaatsing (eigenaar, 2 dec: IG hield Genghis B tegen omdat de omslagen gelijk waren):
 *   A = de jonge, slanke koning buiten op het toernooiveld, fel daglicht, lage camera, lans; tekst bovenin, schuin serif.
 *   B = de oude, dikke koning binnen bij kaarslicht, zes portretten (het derde licht op), hoge camera; tekst onderin, rechtop.
 * Na de hook is de video gedeeld. Feiten: zie feiten.md naast de video.
 * Herkenning (elke scène): zwart baret met witte veer, brede bonten schouders, roodgouden baard (vanaf scène 3), scharlaken wambuis.
 */

/** DE HOOKS — hier wisselen. */
export type HenryHook = 'A' | 'B' | 'S';
export const HENRY_HOOKS: Record<HenryHook, { tekst: Deel[]; teller: { label: string; waarde: string; pil: string } }> = {
  A: {
    tekst: [{ t: "You're the handsomest king in Europe. Your waist will hit " }, { t: '54 inches.', accent: true }],
    teller: { label: 'What if you were', waarde: 'Henry VIII', pil: 'born 1491' },
  },
  /** S = stemversie van A: dezelfde tekst, andere eerste scène (zonsondergang, schuine hoek, armen over elkaar). */
  S: {
    tekst: [{ t: "You're the handsomest king in Europe. Your waist will hit " }, { t: '54 inches.', accent: true }],
    teller: { label: 'What if you were', waarde: 'Henry VIII', pil: 'born 1491' },
  },
  B: {
    tekst: [{ t: "You'll marry six women. You'll choose to lie beside the " }, { t: 'third.', accent: true }],
    teller: { label: 'What if you were', waarde: 'Henry VIII', pil: 'king, 1509-1547' },
  },
};

const ease = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - (1 - x) ** 3 });

type TellerDef = { label: string; waarde: string; pil?: string };
type SceneProps = { children: ReactNode; focus: V3; scherpte?: number; mist?: [string, number, number]; teller?: TellerDef; tekst?: Deel[]; eerste?: boolean; achter?: string };

/** Stemversie: per scène-index het onderschrift = de uitgesproken zin. */
const NrCtx = createContext<number>(-1);
const TekstCtx = createContext<Deel[][] | null>(null);

const Scène = ({ children, focus, scherpte = 3, mist, teller, tekst, eerste = false, achter }: SceneProps) => {
  const { width, height } = useVideoConfig();
  const nr = useContext(NrCtx);
  const st = useContext(TekstCtx);
  if (st && st[nr]) tekst = st[nr];
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
        {achter && <color attach="background" args={[achter]} />}
        {mist && <fog attach="fog" args={mist} />}
        {children}
        <Scherpte focus={focus} sterkte={scherpte} />
      </ThreeCanvas>
      <Vignet />
      {teller && <Teller label={teller.label} waarde={teller.waarde} pil={teller.pil} start={eerste ? -12 : 3} />}
      {tekst && <Onderschrift start={eerste ? -15 : 9} delen={tekst} />}
    </AbsoluteFill>
  );
};

/* ================= kit ================= */

export const HENRY: Kleding = { huid: '#E8BE98', haar: '#B5541F', tuniek: '#B02A2A', rand: '#E0B04E', benen: '#EFE8D8', schoenen: '#2A211B', riem: '#E0B04E', cape: '#4A2A1A' };

/** Henry's kenmerk (hoofdgroep): zwart baret met gouden band en witte veer. */
export const HenryHoed = () => (
  <>
    <Blok p={[0, 0.78, 0]} s={[0.8, 0.2, 0.76]} c="#1C1A22" rough={1} />
    <Blok p={[0, 0.7, 0]} s={[0.84, 0.05, 0.8]} c="#E0B04E" metal={0.5} rough={0.4} />
    <Blok p={[0.4, 0.92, -0.02]} s={[0.07, 0.4, 0.07]} r={[0, 0, -0.55]} c="#F6F0E4" rough={1} />
    <Blok p={[0.48, 0.86, -0.12]} s={[0.07, 0.34, 0.07]} r={[0.2, 0, -0.7]} c="#EDE6D6" rough={1} />
  </>
);
/** Brede bonten schouders en gouden ketting (body-groep). */
export const HenryBont = () => (
  <>
    <Blok p={[0, 1.66, 0]} s={[0.98, 0.14, 0.52]} c="#7A5A3A" rough={1} />
    <Blok p={[-0.5, 1.58, 0]} s={[0.14, 0.2, 0.5]} c="#7A5A3A" rough={1} />
    <Blok p={[0.5, 1.58, 0]} s={[0.14, 0.2, 0.5]} c="#7A5A3A" rough={1} />
    <Blok p={[0, 1.44, 0.2]} s={[0.46, 0.06, 0.03]} c="#E0B04E" metal={0.7} rough={0.3} />
  </>
);
const HJ = { kleding: HENRY, hoofdExtra: <HenryHoed />, extra: <HenryBont />, levend: true };
const HO = { ...HJ, baard: true };

/** Dikte: de hele figuur breder en dieper (de figuur kent geen "buik"). */
const Dik = ({ children, d = 1.5, position, rotation }: { children: ReactNode; d?: number; position?: V3; rotation?: V3 }) => (
  <group position={position} rotation={rotation} scale={[d, 1, d * 0.95]}>{children}</group>
);

const kap = (
  <>
    <Blok p={[0, 0.77, 0.02]} s={[0.76, 0.2, 0.7]} c="#1A1418" rough={1} />
    <Blok p={[0, 0.7, 0.2]} s={[0.76, 0.06, 0.3]} c="#E0B04E" metal={0.5} rough={0.4} />
  </>
);
const vrouw = (jurk: string, haar: string): Kleding => ({ huid: '#EEC9A6', haar, tuniek: jurk, rok: jurk, rand: '#E0B04E', schoenen: '#2A211B', riem: '#E0B04E' });
const CATHARINA = vrouw('#6A3A8A', '#2A1A12');
const ANNE_B = vrouw('#1E1E28', '#1A120E');
const JANE = vrouw('#EDE8F2', '#C9A050');
const CLEVE = vrouw('#2E7A4A', '#6B4A30');
const HOWARD = vrouw('#C85A7A', '#7A4A2A');
const PARR = vrouw('#B03A2E', '#8A5A30');
const KLERK: Kleding = { huid: '#DDB08A', haar: '#8E887E', tuniek: '#2A2A32', schoenen: '#1A1A1E', riem: '#2A2A32' };
const HOF: Kleding = { huid: '#DDB08A', haar: '#4A3A2C', tuniek: '#3E4F7A', rand: '#E0B04E', benen: '#EFE8D8', schoenen: '#2A211B' };
const KIND_E: Kleding = { huid: '#EEC9A6', haar: '#C98F4A', tuniek: '#B02A2A', rand: '#E0B04E', benen: '#EFE8D8', schoenen: '#2A211B', riem: '#E0B04E' };
const ELIZA: Kleding = { huid: '#F0D4B8', haar: '#B5541F', tuniek: '#EDE6D8', rok: '#EDE6D8', rand: '#E0B04E', schoenen: '#2A211B', riem: '#E0B04E' };

const Lans = () => (
  <group rotation={[0, 0, 0.08]}>
    <Blok p={[0, 0.8, 0]} s={[0.07, 2.4, 0.07]} c="#EFE8D8" rough={0.8} />
    {[0.2, 0.7, 1.2, 1.7].map((y, i) => <Blok key={y} p={[0, y, 0]} s={[0.085, 0.2, 0.085]} c={i % 2 ? '#EFE8D8' : '#B02A2A'} rough={0.8} />)}
    <Blok p={[0.26, 1.95, 0]} s={[0.5, 0.22, 0.02]} c="#B02A2A" rough={1} />
  </group>
);

/** Portret van een echtgenote: gouden lijst, hoofd en jurk. `licht` = het derde portret met gouden gloed. */
const Portret = ({ position, jurk, haar, licht = false }: { position: V3; jurk: string; haar: string; licht?: boolean }) => (
  <group position={position}>
    {licht && <Blok p={[0, 0, -0.03]} s={[1.85, 2.4, 0.04]} c="#FFD27A" emissive="#FFB347" />}
    <Blok p={[0, 0, 0]} s={[1.5, 2.0, 0.1]} c="#B8912F" metal={0.7} rough={0.35} />
    <Blok p={[0, 0, 0.06]} s={[1.28, 1.78, 0.04]} c={licht ? '#5A4630' : '#2A1E1A'} />
    <Blok p={[0, -0.5, 0.1]} s={[0.92, 0.72, 0.04]} c={jurk} />
    <Blok p={[0, 0.3, 0.1]} s={[0.46, 0.5, 0.05]} c="#EEC9A6" />
    <Blok p={[0, 0.55, 0.12]} s={[0.52, 0.16, 0.06]} c={haar} />
  </group>
);
const PORTRETTEN: { jurk: string; haar: string }[] = [
  { jurk: '#6A3A8A', haar: '#2A1A12' }, { jurk: '#1E1E28', haar: '#1A120E' }, { jurk: '#EDE8F2', haar: '#C9A050' },
  { jurk: '#2E7A4A', haar: '#6B4A30' }, { jurk: '#C85A7A', haar: '#7A4A2A' }, { jurk: '#B03A2E', haar: '#8A5A30' },
];

/** Zaal met vloer, achterwand, ramen en wandkleden. */
const Zaal = ({ muur = '#CDBFA2', vloer = '#8A6A48', z = -8, ramen = true }: { muur?: string; vloer?: string; z?: number; ramen?: boolean }) => (
  <group>
    <Blok p={[0, -0.05, -4]} s={[34, 0.1, 34]} c={vloer} rough={0.7} />
    <Blok p={[0, 4.5, z]} s={[34, 9, 0.4]} c={muur} rough={0.95} />
    {ramen && [-6.5, 6.5].map((x) => <Blok key={x} p={[x, 4.2, z + 0.25]} s={[1.8, 3.4, 0.1]} c="#BFD8F2" emissive="#6A9AD0" />)}
    {[-3.4, 3.4].map((x) => <Blok key={x} p={[x, 4.0, z + 0.25]} s={[1.5, 3.6, 0.05]} c="#8E1F2A" rough={1} />)}
  </group>
);

/* ================= scènes ================= */

/** Hook-scène A: de jonge, slanke koning op het toernooiveld. Fel daglicht, lage camera. */
const OpeningA = ({ t }: { t: number }) => (
  <>
    <Lucht boven="#1F6CC8" horizon="#A8CCF0" />
    <Zon position={[30, 30, -120]} grootte={7} kleur="#FFF6D0" />
    <Daglicht zon={[-8, 14, 8]} kleur="#FFF4DC" kracht={2.4} />
    <Grond kleur="#5FA83E" />
    <Heuvels kleur="#4E9A3A" z={-70} />
    <Blok p={[0, 0.5, -4]} s={[26, 1.0, 0.14]} c="#F2EDE0" rough={0.8} />
    {[-9, -3, 3, 9].map((x) => <Blok key={x} p={[x, 0.6, -3.95]} s={[0.2, 1.2, 0.2]} c="#B02A2A" rough={0.8} />)}
    <Tent position={[-6, 0, -9]} kleur="#B02A2A" />
    <Tent position={[1, 0, -11]} kleur="#F2EDE0" />
    <Tent position={[8, 0, -9]} kleur="#2F5FA8" />
    <Banier position={[-3.4, 0, -6.5]} kleur="#B02A2A" t={t} />
    <Banier position={[4.2, 0, -6.5]} kleur="#2F5FA8" t={t + 1} />
    <Menigte n={18} z={-7} x0={-10} t={t} juich />
  </>
);
const HenryA = () => (
  <Figuur {...HJ} pose={{ hoofd: [0, 0.05, 0], mond: 'lach', wenk: 0 }} inHand={<Lans />} rotation={[0, -0.12, 0]} />
);

/** Hook-scène S (stemversie van A): dezelfde jonge koning, maar op een terras bij zonsondergang; ver weg, lage camera, smalle lens, drie kwart gedraaid. */
const OpeningS = ({ t }: { t: number }) => (
  <>
    <Lucht boven="#4A3A7A" horizon="#F4A860" />
    <Zon position={[-35, 8, -120]} grootte={9} kleur="#FFD890" />
    <Avondlicht />
    <hemisphereLight args={['#FFC890', '#4A3A28', 0.5]} />
    <Grond kleur="#6E7A44" />
    <Blok p={[0, 2.6, -8]} s={[40, 5.2, 0.6]} c="#A8503A" rough={0.95} />
    {[-16, -12, -8, -4, 0, 4, 8, 12, 16].map((x) => <Blok key={x} p={[x, 5.5, -8]} s={[1.2, 0.7, 0.7]} c="#A8503A" rough={0.95} />)}
    {[-6, 6].map((x) => <Blok key={x} p={[x, 3.6, -7.6]} s={[0.9, 1.6, 0.1]} c="#FFD890" emissive="#F0A860" />)}
    <Blok p={[0, 0.3, -5.2]} s={[26, 0.6, 0.5]} c="#CDBFA2" rough={0.9} />
    {[-3.4, 3.4].map((x, i) => <Fakkel key={x} position={[x, 0, -4.2]} t={t + i} />)}
    <Banier position={[-8, 0, -6]} kleur="#B02A2A" t={t} />
    <Banier position={[8, 0, -6]} kleur="#2F5FA8" t={t + 1} />
  </>
);
const HenryS = ({ levend = true }: { levend?: boolean }) => (
  <Figuur {...HJ} levend={levend} pose={{ hoofd: [-0.06, -0.12, 0], mond: 'lach', ...ARMEN_GEKRUIST }} rotation={[0, 0.5, 0]} />
);

/** Hook-scène B: de oude, dikke koning binnen bij kaarslicht, zes portretten, het derde licht op. Hoge camera. */
const OpeningB = ({ t }: { t: number }) => (
  <>
    <hemisphereLight args={['#6A4A3A', '#1A0E0A', 0.55]} />
    <Blok p={[0, -0.05, -4]} s={[30, 0.1, 30]} c="#3A2418" rough={0.6} />
    <Blok p={[0, 4.5, -5.2]} s={[30, 9, 0.4]} c="#33202A" rough={0.95} />
    {PORTRETTEN.map((p, i) => (
      <Portret key={i} position={[(i % 3 - 1) * 2.5, i < 3 ? 4.2 : 1.9, -4.9]} jurk={p.jurk} haar={p.haar} licht={i === 2} />
    ))}
    <pointLight position={[2.6, 4.2, -3.6]} intensity={9} distance={7} decay={1.6} color="#FFC060" />
    {[-3.2, 3.2].map((x, i) => <Fakkel key={x} position={[x, 0, 1.4 - i * 0.6]} t={t + i} />)}
    <pointLight position={[0, 3.4, 4]} intensity={5} distance={11} decay={1.5} color="#FFAA55" />
  </>
);
const HenryB = () => (
  <Dik d={1.55} rotation={[0, 0.12, 0]}>
    <Figuur {...HO} pose={{ hoofd: [0.1, 0.0, 0], mond: 'dicht', wenk: 0.3, armR: wijs(0.5) }} inHand={<Rol />} />
  </Dik>
);

/** 1 — de opening. A en B hebben een eigen set, camera, licht, houding, rekwisiet en tekstplaatsing. */
const S1 = ({ hook }: { hook: HenryHook }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const { width, height } = useVideoConfig();
  const h = HENRY_HOOKS[hook];
  if (hook === 'S') {
    return (
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 30, near: 0.3, far: 400 }}>
          <fog attach="fog" args={['#F0B888', 45, 200]} />
          <OpeningS t={t} />
          <Camera pos={[ease(f, 0, 150, 3.8, 2.8), ease(f, 0, 150, 0.8, 1.1), ease(f, 0, 150, 11.6, 10.2)]} kijk={[0, 2.5, 0]} fov={30} />
          <HenryS />
          <Scherpte focus={[0, 2.0, 0]} sterkte={2.2} />
        </ThreeCanvas>
        <Vignet />
        <Teller label={h.teller.label} waarde={h.teller.waarde} pil={h.teller.pil} start={-12} />
        <Onderschrift start={-15} delen={h.tekst} />
      </AbsoluteFill>
    );
  }
  if (hook === 'A') {
    return (
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
          <fog attach="fog" args={['#CFE4FA', 40, 200]} />
          <OpeningA t={t} />
          <Camera pos={[ease(f, 0, 150, 2.4, 1.2), ease(f, 0, 150, 0.7, 1.0), ease(f, 0, 150, 11.2, 9.8)]} kijk={[0, 2.5, 0]} fov={34} />
          <HenryA />
          <Scherpte focus={[0, 2.0, 0]} sterkte={2.4} />
        </ThreeCanvas>
        <Vignet />
        <Teller label={h.teller.label} waarde={h.teller.waarde} pil={h.teller.pil} start={-12} />
        <Onderschrift start={-15} delen={h.tekst} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
        <color attach="background" args={['#120A0C']} />
        <fog attach="fog" args={['#241418', 14, 40]} />
        <OpeningB t={t} />
        <Camera pos={[ease(f, 0, 150, -3.2, -2.0), ease(f, 0, 150, 3.8, 3.4), ease(f, 0, 150, 11.0, 9.8)]} kijk={[0, 1.3, -1]} fov={34} />
        <HenryB />
        <Scherpte focus={[0, 1.6, 0]} sterkte={2.4} />
      </ThreeCanvas>
      <Vignet />
      {/* B: tekst onderin, rechtop, op een donkere plaat; teller onder de tekst (A: tekst boven, schuin, teller linksboven) */}
      <BTekst delen={h.tekst} />
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(1120px)' }}>
        <Teller label={h.teller.label} waarde={h.teller.waarde} pil={h.teller.pil} start={-12} />
      </div>
    </AbsoluteFill>
  );
};

/** Hooktekst B: rechtop, hoofdletters, gouden balk links, onderin. */
const BTekst = ({ delen }: { delen: Deel[] }) => {
  const f = useCurrentFrame() + 15;
  const woorden = delen.flatMap((d) => d.t.split(/(\s+)/).filter(Boolean).map((w) => ({ w, accent: d.accent })));
  let n = 0;
  return (
    <div style={{ position: 'absolute', left: 60, right: 150, top: 1010, padding: '22px 30px 26px', background: 'rgba(14,8,10,0.66)', borderLeft: '10px solid #E0B04E', fontFamily: SERIF, fontWeight: 500, fontSize: 60, lineHeight: 1.12, letterSpacing: 1.5, textTransform: 'uppercase', color: '#FFF4E0', textAlign: 'left' }}>
      {woorden.map(({ w, accent }, i) => {
        if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
        const k = n++;
        const o = interpolate(f, [k * 3, k * 3 + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return <span key={i} style={{ opacity: o, color: accent ? '#F4B860' : undefined }}>{w}</span>;
      })}
    </div>
  );
};

/** 2 — 1509: koning op zeventien, je trouwt de weduwe van je broer. */
const S2 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.9, 0]} scherpte={2.8} achter="#1A1218" mist={['#CDBFA2', 24, 70]} teller={{ label: 'Age', waarde: '17', pil: 'king in 1509' }} tekst={[{ t: "you take the throne at 17 and marry your dead brother's " }, { t: 'widow', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, 1.8, 0.6), 2.3, ease(f, 0, 115, 10.8, 9.4)]} kijk={[0, 2.9, 0]} fov={34} />
      <Binnenlicht />
      <Zaal />
      {[-4.6, 4.6].map((x) => <Zuil key={x} position={[x, 0, -3]} h={7} kleur="#D8CDB8" />)}
      <Banier position={[-7, 0, -6.5]} kleur="#B02A2A" t={f / 30} />
      <Banier position={[7, 0, -6.5]} kleur="#B02A2A" t={f / 30 + 1} />
      <Figuur {...HJ} position={[-0.8, 0, 0]} rotation={[0, 0.3, 0]} pose={{ mond: 'lach', hoofd: [0, 0.2, 0] }} />
      <Figuur kleding={CATHARINA} haar="lang" hoofdExtra={kap} levend position={[1.0, 0, 0.1]} rotation={[0, -0.35, 0]} pose={{ hoofd: [0.05, -0.15, 0] }} />
      <Kroon position={[-0.8, 2.45, 0]} />
    </Scène>
  );
};

/** 3 — 1527: geen overlevende zoon, je vraagt de paus het huwelijk te beëindigen. */
const S3 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.9, 0]} scherpte={2.8} achter="#1A1218" mist={['#CDBFA2', 22, 70]} teller={{ label: 'Year', waarde: '1527', pil: 'Pope Clement VII' }} tekst={[{ t: 'no surviving son after 18 years. you ask the pope to end the ' }, { t: 'marriage', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, -1.2, 0.2), 2.4, ease(f, 0, 115, 10.8, 9.6)]} kijk={[0, 2.9, 0]} fov={34} />
      <Binnenlicht zon={[6, 9, 6]} />
      <Zaal muur="#BFB090" vloer="#6A4A34" />
      <Figuur {...HO} position={[-1.4, 0, 0.2]} rotation={[0, 0.5, 0]} pose={{ armR: wijs(0.9), mond: 'open', wenk: 0.5 }} inHand={<Rol />} scale={1.05} />
      <Figuur kleding={PAUS} hoofdExtra={<Blok p={[0, 0.95, 0]} s={[0.5, 0.55, 0.4]} c="#F4F1EA" />} haar="grijs" levend position={[1.5, 0, 0]} rotation={[0, -0.6, 0]} pose={{ hoofd: [0, 0.2, 0], mond: 'dicht' }} />
    </Scène>
  );
};

/** 4 — 1534: je breekt met Rome. */
const S4 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 2.0, 0]} scherpte={2.6} achter="#1A1A22" mist={['#B8B0A0', 25, 80]} teller={{ label: 'Year', waarde: '1534', pil: 'Act of Supremacy' }} tekst={[{ t: 'the pope says no. you break with Rome and make yourself head of the English ' }, { t: 'church', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, 1.6, 0.4), 2.2, ease(f, 0, 115, 11.5, 9.9)]} kijk={[0, 3.0, -1]} fov={36} />
      <Binnenlicht zon={[0, 10, 6]} kleur="#E8E0F0" />
      <group position={[0, 0, 2]}><Kathedraal lengte={5} /></group>
      <Figuur {...HO} position={[0, 0, 0.8]} rotation={[0, 0, 0]} scale={1.05} pose={{ armR: omhoog(), mond: 'open', wenk: 0.4 }} />
      {[-2.4, -3.8, 2.4, 3.8].map((x, i) => <Figuur key={x} kleding={KLERK} haar="grijs" levend position={[x, 0, 0.2 - (i % 2) * 0.5]} rotation={[0, x > 0 ? -0.5 : 0.5, 0]} pose={{ hoofd: [0.3, 0, 0] }} />)}
    </Scène>
  );
};

/** 5 — 1536: de val in het toernooi (jonge Henry ligt, het paard wacht; geen letsel in beeld). */
const S5 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 0.9, 0]} scherpte={2.8} mist={['#D8E4EE', 25, 120]} teller={{ label: 'Age', waarde: '44', pil: 'jousting accident, Jan 1536' }} tekst={[{ t: 'a joust knocks you out for two hours. the leg wound never ' }, { t: 'heals', accent: true }]}>
      <Lucht boven="#6A94C8" horizon="#E4EEF6" />
      <Zon position={[20, 18, -130]} grootte={10} kleur="#FFF0C8" />
      <Camera pos={[ease(f, 0, 115, 1.8, 0.8), ease(f, 0, 115, 8.2, 7.0), ease(f, 0, 115, 5.6, 4.6)]} kijk={[0, 0, -1.2]} fov={34} />
      <Daglicht zon={[-8, 14, 8]} kleur="#FFF0D8" kracht={1.9} />
      <Grond kleur="#6A9A46" />
      <Heuvels kleur="#5A8A3E" z={-70} />
      <Blok p={[0, 0.5, -3.4]} s={[26, 1.0, 0.14]} c="#F2EDE0" rough={0.8} />
      <Menigte n={16} z={-6} x0={-9} t={t} />
      <Blok p={[1.6, 0.06, 0.8]} s={[2.6, 0.06, 0.07]} r={[0, 0.4, 0]} c="#EFE8D8" />
      <Dik d={1.25} position={[0, 0.3, 1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <Figuur {...HO} pose={{ ogen: 'dicht', mond: 'dicht', hoofd: [0, 0, 0] }} />
      </Dik>
      <Figuur kleding={HOF} levend position={[3.6, 0, -1.2]} rotation={[0, -0.7, 0]} pose={{ hoofd: [0.3, 0, 0], wenk: -0.4 }} />
      <Figuur kleding={HOF} levend position={[-3.8, 0, -1.4]} rotation={[0, 0.7, 0]} pose={{ hoofd: [0.3, 0, 0], wenk: -0.4 }} />
    </Scène>
  );
};

/** 6 — Anne Boleyn: dochter, geen zoon; 1536 terechtgesteld (niets in beeld, de Tower in de schemer). */
const S6 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.8, 0]} scherpte={2.8} mist={['#4A3A48', 16, 80]} teller={{ label: 'Wife no. 2', waarde: 'Anne Boleyn', pil: 'married 1533' }} tekst={[{ t: 'Anne Boleyn gives you a daughter, not a son. in 1536 you have her ' }, { t: 'executed', accent: true }]}>
      <Lucht boven="#3A3A5A" horizon="#D88A6A" />
      <Camera pos={[ease(f, 0, 115, 1.4, 0.3), 2.2, ease(f, 0, 115, 10.6, 9.2)]} kijk={[0, 2.8, 0]} fov={34} />
      <Avondlicht />
      <Grond kleur="#5A5648" />
      <Rivier t={t} breed={5} nacht={false} />
      <Blok p={[0, 5, -16]} s={[9, 10, 7]} c="#CFC8B8" rough={0.9} />
      {[-4.2, 4.2].map((x) => <Blok key={x} p={[x, 6, -14]} s={[2, 12, 2]} c="#BFB8A8" rough={0.9} />)}
      {[-3, -1, 1, 3].map((x) => <Blok key={x} p={[x, 10.3, -12.4]} s={[0.8, 0.6, 0.8]} c="#CFC8B8" rough={0.9} />)}
      <Figuur kleding={ANNE_B} haar="lang" hoofdExtra={kap} levend position={[0.2, 0, 0.4]} rotation={[0, -0.2, 0]} pose={{ hoofd: [0.2, 0, 0], wenk: -0.3 }} />
    </Scène>
  );
};

/** 7 — Jane Seymour: de zoon, twaalf dagen later dood (het derde portret hangt aan de muur). */
const S7 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.7, 0]} scherpte={2.8} achter="#1A1218" mist={['#5A4034', 14, 50]} teller={{ label: 'Wife no. 3', waarde: 'Jane Seymour', pil: 'son born Oct 1537' }} tekst={[{ t: 'Jane Seymour gives you the son you wanted. twelve days later she is ' }, { t: 'dead', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, 1.4, 0.4), 2.3, ease(f, 0, 115, 10.0, 8.8)]} kijk={[0, 2.7, 0]} fov={34} />
      <Binnenlicht zon={[4, 8, 8]} kleur="#FFD8A0" />
      <Zaal muur="#3A2A30" vloer="#4A3020" ramen={false} />
      <Portret position={[0, 3.6, -7.6]} jurk="#EDE8F2" haar="#C9A050" licht />
      <pointLight position={[0, 4, -5.6]} intensity={8} distance={7} decay={1.6} color="#FFC060" />
      <Fakkel position={[-3.4, 0, -1]} t={t} />
      <Fakkel position={[3.4, 0, -1.4]} t={t + 1} />
      <Blok p={[1.9, 0.5, 0.2]} s={[0.9, 0.4, 1.4]} c="#6B4A2E" />
      <Blok p={[1.9, 0.78, 0.2]} s={[0.7, 0.16, 1.2]} c="#F2EAD8" rough={1} />
      <Figuur {...HO} position={[-0.6, 0, 0.4]} rotation={[0, 0.45, 0]} scale={1.05} pose={{ hoofd: [0.35, 0.2, 0], mond: 'lach', wenk: -0.3 }} />
    </Scène>
  );
};

/** 8 — vrouw 4 en 5 (tuin van het paleis). */
const S8 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.8, 0]} scherpte={2.8} mist={['#D8E4D0', 25, 110]} teller={{ label: 'Wives no. 4 + 5', waarde: '1540-42', pil: 'Cleves, Howard' }} tekst={[{ t: 'wife four lasts six months. wife five, Catherine Howard, is ' }, { t: 'executed', accent: true }]}>
      <Lucht boven="#6A9AD0" horizon="#E8F0E0" />
      <Zon position={[-20, 20, -130]} grootte={10} kleur="#FFF4D0" />
      <Camera pos={[ease(f, 0, 115, 2.0, 0.6), 2.4, ease(f, 0, 115, 11.2, 9.8)]} kijk={[0, 2.8, 0]} fov={34} />
      <Daglicht zon={[-8, 14, 8]} kleur="#FFF4DC" kracht={2.0} />
      <Grond kleur="#6A9A46" />
      <Blok p={[0, 2.5, -9]} s={[34, 5, 0.6]} c="#A8503A" rough={0.95} />
      {[-12, -8, -4, 0, 4, 8, 12].map((x) => <Blok key={x} p={[x, 5.3, -9]} s={[1.2, 0.7, 0.7]} c="#A8503A" rough={0.95} />)}
      {[-4.5, 4.5].map((x) => <Blok key={x} p={[x, 0.8, -4]} s={[2.2, 1.6, 1.0]} c="#3E7A34" rough={1} />)}
      <Figuur {...HO} position={[0, 0, 0.6]} rotation={[0, 0, 0]} scale={1.08} pose={{ mond: 'dicht', wenk: 0.4 }} />
      <Figuur kleding={CLEVE} haar="lang" hoofdExtra={kap} levend position={[-2.3, 0, 0.2]} rotation={[0, 0.55, 0]} pose={{ hoofd: [0, 0.2, 0] }} />
      <Figuur kleding={HOWARD} haar="lang" hoofdExtra={kap} levend position={[2.3, 0, 0.2]} rotation={[0, -0.55, 0]} pose={{ hoofd: [0.15, -0.2, 0], wenk: -0.3 }} />
    </Scène>
  );
};

/** 9 — Catherine Parr overleeft je. */
const S9 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.8, 0]} scherpte={2.8} achter="#1A1218" mist={['#6A5040', 16, 60]} teller={{ label: 'Wife no. 6', waarde: 'Catherine Parr', pil: 'married July 1543' }} tekst={[{ t: 'your sixth wife, Catherine Parr, ' }, { t: 'outlives', accent: true }, { t: ' you' }]}>
      <Camera pos={[ease(f, 0, 115, -1.4, -0.2), 2.3, ease(f, 0, 115, 10.4, 9.2)]} kijk={[0, 2.8, 0]} fov={34} />
      <Binnenlicht zon={[-6, 9, 6]} kleur="#FFD8A0" />
      <Zaal muur="#6A4A3A" vloer="#5A3A28" />
      {[-5, 5].map((x) => <Blok key={x} p={[x, 2.5, -7.4]} s={[2.4, 5, 0.5]} c="#3A2418" />)}
      {[-5, 5].flatMap((x) => [1, 2.4, 3.8].map((y) => <Blok key={`${x}${y}`} p={[x, y, -7.1]} s={[2.2, 0.9, 0.1]} c={y > 2 ? '#8E1F2A' : '#3E4F7A'} />))}
      <Fakkel position={[-3, 0, -2]} t={t} />
      <Figuur {...HO} position={[-1.0, 0, 0.3]} rotation={[0, 0.4, 0]} scale={1.08} pose={{ hoofd: [0.1, 0.2, 0], mond: 'dicht' }} />
      <Figuur kleding={PARR} haar="lang" hoofdExtra={kap} levend position={[1.1, 0, 0.1]} rotation={[0, -0.4, 0]} pose={{ hoofd: [0, -0.15, 0], mond: 'lach' }} inHand={<Rol />} />
    </Scène>
  );
};

/** 10 — de omvang: 54 inch, hulp van mechanische toestellen. */
const S10 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.8, 0]} scherpte={2.8} achter="#1A1218" mist={['#CDBFA2', 22, 70]} teller={{ label: 'Your waist', waarde: '54 in', pil: 'late in life' }} tekst={[{ t: 'you grow so heavy that you need mechanical ' }, { t: 'devices', accent: true }, { t: ' to get around' }]}>
      <Camera pos={[ease(f, 0, 115, 2.4, 1.0), 2.5, ease(f, 0, 115, 11.2, 9.8)]} kijk={[0, 2.9, 0]} fov={34} />
      <Binnenlicht />
      <Zaal />
      {/* hijsraam met stoel aan een touw */}
      {[-2.4, 2.4].map((x) => <Blok key={x} p={[x, 2.4, -3.2]} s={[0.25, 4.8, 0.25]} c="#5A3B24" />)}
      <Blok p={[0, 4.8, -3.2]} s={[5.2, 0.28, 0.28]} c="#5A3B24" />
      <Blok p={[1.4, 3.7, -3.2]} s={[0.05, 2.2, 0.05]} c="#C9B48A" />
      <Blok p={[1.4, 2.5, -3.2]} s={[1.0, 0.12, 0.9]} c="#6B4A2E" />
      <Blok p={[1.4, 3.0, -3.55]} s={[1.0, 1.0, 0.1]} c="#6B4A2E" />
      <Dik d={1.55} position={[-0.7, 0, 0.5]} rotation={[0, 0.3, 0]}>
        <Figuur {...HO} pose={{ mond: 'dicht', wenk: 0.4, hoofd: [0.05, 0, 0] }} />
      </Dik>
      <Figuur kleding={HOF} levend position={[2.3, 0, 1.0]} rotation={[0, -0.6, 0]} pose={{ hoofd: [0.2, 0, 0] }} />
      <Figuur kleding={HOF} levend position={[-3.0, 0, 0.9]} rotation={[0, 0.6, 0]} pose={{ hoofd: [0.2, 0, 0] }} />
      <Fakkel position={[3.6, 0, -1.8]} t={t} />
    </Scène>
  );
};

/** 11 — 1547: je sterft op 55, je laatste wens: naast Jane. */
const S11 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.0, 0]} scherpte={3} achter="#0E0A10" mist={['#1E1A28', 10, 40]} teller={{ label: 'Age', waarde: '55', pil: 'Whitehall, Jan 1547' }} tekst={[{ t: 'you die at 55. your last request: to be buried beside ' }, { t: 'Jane', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, 2.4, 1.2), ease(f, 0, 115, 8.0, 7.0), ease(f, 0, 115, 5.4, 4.6)]} kijk={[0, 0.7, -1.3]} fov={34} />
      <hemisphereLight args={['#4A3A5A', '#150E12', 0.7]} />
      <pointLight position={[0, 3.2, 1.5]} intensity={14} distance={8} decay={1.6} color="#FFA850" />
      <Blok p={[0, -0.05, -3]} s={[24, 0.1, 24]} c="#2A1A14" rough={0.7} />
      <Blok p={[0, 4, -7]} s={[24, 8, 0.4]} c="#2A1A24" />
      <Bed position={[0, 0, 0]} />
      <Dik d={1.5} position={[0, 1.1, 1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <Figuur {...HO} pose={{ ogen: 'dicht', mond: 'dicht', hoofd: [0, 0, 0] }} />
      </Dik>
      {[-2.2, 2.2].map((x, i) => <Fakkel key={x} position={[x, 0, -0.8 + i * 1.2]} t={t + i} licht={i === 0} />)}
      <Figuur kleding={KLERK} haar="grijs" levend position={[2.2, 0, 1.2]} rotation={[0, -0.9, 0]} pose={{ hoofd: [0.4, 0, 0] }} />
      <Figuur kleding={KLERK} haar="grijs" levend position={[-2.4, 0, 1.0]} rotation={[0, 0.9, 0]} pose={{ hoofd: [0.4, 0, 0] }} />
    </Scène>
  );
};

/** 12 — Windsor: de grafkluis naast Jane. */
const S12 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 0.1, 0]} scherpte={2.4} achter="#10101A" mist={['#2A2A38', 14, 50]} teller={{ label: 'Buried', waarde: 'Windsor', pil: "St George's Chapel" }} tekst={[{ t: 'you lie beside Jane. your other five wives are buried ' }, { t: 'elsewhere', accent: true }]}>
      <Camera pos={[ease(f, 0, 115, 1.0, 0.2), ease(f, 0, 115, 11.0, 10.0), ease(f, 0, 115, 9.0, 8.2)]} kijk={[0, 0, 0.6]} fov={34} />
      <hemisphereLight args={['#6A7CB0', '#1A1620', 0.8]} />
      <directionalLight position={[3, 10, 6]} intensity={1.0} color="#FFE2B0" />
      <group position={[0, 0, 3]}><Kathedraal lengte={5} /></group>
      <TekstVlak regels={['HENRY VIII', 'JANE SEYMOUR']} b={3.4} h={2.6} achter="#1E1E24" voor="#E8D8A8" position={[0, 0.03, 0.4]} rotation={[-Math.PI / 2, 0, 0]} fontPx={64} />
      {[[-2.2, 0, -1.2], [2.2, 0, -1.2], [-2.2, 0, 2.0], [2.2, 0, 2.0]].map((p, i) => <Fakkel key={i} position={p as V3} t={t + i} licht={i < 2} />)}
    </Scène>
  );
};

/** 13 — erfenis: Edward sterft op 15, Elizabeth regeert 44 jaar. */
const S13 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.7, 0]} scherpte={2.8} achter="#1A1218" mist={['#CDBFA2', 24, 70]} teller={{ label: 'Your son dies at', waarde: '15', pil: 'Edward VI, 1553' }} tekst={[{ t: 'your only son dies at 15. Anne Boleyn’s daughter, ' }, { t: 'Elizabeth', accent: true }, { t: ', rules for 44 years' }]}>
      <Camera pos={[ease(f, 0, 115, -1.4, -0.2), 2.3, ease(f, 0, 115, 10.6, 9.4)]} kijk={[0, 2.7, 0]} fov={34} />
      <Binnenlicht zon={[6, 9, 6]} kleur="#FFE8C8" />
      <Zaal />
      {[-4.6, 4.6].map((x) => <Zuil key={x} position={[x, 0, -3]} h={7} kleur="#D8CDB8" />)}
      <Figuur kleding={KIND_E} hoofdExtra={<Kroon position={[0, 0.72, 0]} />} scale={0.82} levend position={[-1.0, 0, 0.3]} rotation={[0, 0.35, 0]} pose={{ hoofd: [0.2, 0.1, 0], wenk: -0.4 }} />
      <Figuur kleding={ELIZA} haar="lang" hoofdExtra={<Kroon position={[0, 0.72, 0]} />} levend position={[1.1, 0, 0]} rotation={[0, -0.3, 0]} pose={{ hoofd: [0, -0.1, 0], mond: 'lach', armR: wijs(0.4) }} />
      <Blok p={[1.9, 1.0, -2.2]} s={[1.8, 2.0, 0.5]} c="#8E1F2A" />
    </Scène>
  );
};

/** 14 — het slot (de Afsluiter ligt over de laatste 3 s). */
const S14 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 2.0, 0]} scherpte={2.4} achter="#1A1218" mist={['#E8B888', 24, 80]} teller={{ label: 'Your reign', waarde: '37 years', pil: '1509-1547' }} tekst={[{ t: 'you rule for 37 years. the world remembers the six ' }, { t: 'wives', accent: true }]}>
      <Camera pos={[ease(f, 0, 210, 2.2, 0.8), ease(f, 0, 210, 2.2, 2.6), ease(f, 0, 210, 10.8, 9.6)]} kijk={[0, 3.0, 0]} fov={34} />
      <Avondlicht />
      <hemisphereLight args={['#FFD8B0', '#3A2A20', 0.6]} />
      <Zaal muur="#6A4A3A" vloer="#5A3A28" />
      {PORTRETTEN.map((p, i) => <Portret key={i} position={[(i - 2.5) * 1.9, 4.6, -7.5]} jurk={p.jurk} haar={p.haar} licht={i === 2} />)}
      <Dik d={1.5} position={[0, 0, 0.4]}>
        <Figuur {...HO} pose={{ armL: { schouder: [0, 0, 0.55], elleboog: [0.9, 0.0] }, armR: { schouder: [0, 0, -0.55], elleboog: [-0.9, 0.0] }, mond: 'dicht', wenk: 0.3 }} />
      </Dik>
      <pointLight position={[0, 4, 3]} intensity={3 + Math.sin(t) * 0.2} distance={10} color="#FFD8A0" />
    </Scène>
  );
};

/** Omslag per hook: dezelfde sets als de eerste scène, maar nader en met de held in beeld onder de titel. */
export const OmslagHenryScène = ({ hook = 'A' }: { hook?: HenryHook }) => hook === 'S' ? (
  <>
    <fog attach="fog" args={['#F0B888', 45, 200]} />
    <OpeningS t={0.4} />
    {/* andere kant dan omslag A: camera links, ver weg, smalle lens (geen vervorming) */}
    <Camera pos={[-3.0, 1.0, 10.2]} kijk={[0, 2.7, 0]} fov={30} />
    <group rotation={[0, -1, 0]}><HenryS levend={false} /></group>
  </>
) : hook === 'A' ? (
  <>
    <fog attach="fog" args={['#CFE4FA', 40, 200]} />
    <OpeningA t={0.4} />
    <Camera pos={[1.6, 0.8, 8.6]} kijk={[0, 2.9, 0]} fov={36} />
    <group><Figuur {...HJ} levend={false} pose={{ hoofd: [0, 0.05, 0], mond: 'lach' }} inHand={<Lans />} rotation={[0, -0.12, 0]} /></group>
  </>
) : (
  <>
    <color attach="background" args={['#120A0C']} />
    <fog attach="fog" args={['#241418', 14, 40]} />
    <OpeningB t={0.4} />
    {/* 3 dec: lager en verder weg met smallere lens; van boven + groothoek maakte hem gedrongen ("misvormd") */}
    <Camera pos={[-2.2, 1.9, 13.5]} kijk={[0, 2.6, 0]} fov={30} />
    <Dik d={1.55} rotation={[0, 0.12, 0]}>
      <Figuur {...HO} levend={false} pose={{ hoofd: [0.1, 0, 0], mond: 'dicht', wenk: 0.3, armR: wijs(0.5) }} inHand={<Rol />} />
    </Dik>
  </>
);

/* ================= montage ================= */

const SCÈNES: ((p: { hook: HenryHook }) => ReactNode)[] = [
  (p) => <S1 {...p} />, () => <S2 />, () => <S3 />, () => <S4 />, () => <S5 />, () => <S6 />, () => <S7 />,
  () => <S8 />, () => <S9 />, () => <S10 />, () => <S11 />, () => <S12 />, () => <S13 />, () => <S14 />,
];
const DUUR = [145, 115, 115, 115, 115, 115, 115, 120, 115, 115, 115, 105, 120, 205];
export const HENRY_DUUR = DUUR.reduce((a, b) => a + b, 0);
if (HENRY_DUUR > MAX_SHORT_FRAMES) throw new Error(`HENRY_DUUR is ${HENRY_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const STARTS = DUUR.map((_, i) => DUUR.slice(0, i).reduce((a, b) => a + b, 0));
const AFSLUITER_VANAF = HENRY_DUUR - 90;

type Klank = { s: number; bij?: number; src: string; vol: number; lus?: boolean };
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);
const KLANKEN: Klank[] = [
  { s: 0, src: 'wind', vol: 0.06, lus: true },
  { s: 0, bij: 10, src: 'munt', vol: 0.12 },
  { s: 1, src: 'menigte', vol: 0.07, lus: true },
  { s: 1, bij: 40, src: 'glans', vol: 0.12 },
  { s: 2, src: 'vuur', vol: 0.04, lus: true },
  { s: 2, bij: 60, src: 'tik', vol: 0.14 },
  { s: 3, src: 'menigte', vol: 0.06, lus: true },
  { s: 3, bij: 20, src: 'inslag', vol: 0.18 },
  { s: 4, src: 'menigte', vol: 0.07, lus: true },
  { s: 4, bij: 30, src: 'val', vol: 0.16 },
  { s: 5, src: 'rivier', vol: 0.06, lus: true },
  { s: 5, bij: 80, src: 'inslag', vol: 0.16 },
  { s: 6, src: 'vuur', vol: 0.05, lus: true },
  { s: 6, bij: 70, src: 'val', vol: 0.12 },
  { s: 7, src: 'wind', vol: 0.05, lus: true },
  { s: 7, bij: 70, src: 'val', vol: 0.12 },
  { s: 8, src: 'vuur', vol: 0.05, lus: true },
  { s: 8, bij: 50, src: 'tik', vol: 0.12 },
  { s: 9, src: 'menigte', vol: 0.05, lus: true },
  { s: 9, bij: 10, src: 'inslag', vol: 0.18 },
  { s: 10, src: 'vuur', vol: 0.06, lus: true },
  { s: 10, bij: 60, src: 'val', vol: 0.14 },
  { s: 11, src: 'wind', vol: 0.05, lus: true },
  { s: 11, bij: 30, src: 'glans', vol: 0.12 },
  { s: 12, src: 'menigte', vol: 0.05, lus: true },
  { s: 13, src: 'wind', vol: 0.05, lus: true },
  { s: 13, bij: 6, src: 'glans', vol: 0.14 },
];

export const WatAlsHenry = ({ muziek = false, muziekVanaf = 14, hook = 'A', cta = 'standaard' }: { muziek?: boolean; muziekVanaf?: number; hook?: HenryHook; cta?: AfsluiterCta }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    {SCÈNES.map((C, i) => (
      <Sequence key={i} from={STARTS[i]} durationInFrames={DUUR[i]}>{C({ hook })}</Sequence>
    ))}
    <Sequence from={AFSLUITER_VANAF}>
      <Afsluiter cta={cta} />
      <Audio src={sfx('afsluiter')} volume={0.22} />
    </Sequence>
    <Watermerk />
    {STARTS.filter((s) => s > 0).map((st, i) => (
      <Sequence key={`w${i}`} from={st - 12} durationInFrames={24}>
        <Audio src={sfx('whoosh')} volume={0.1} />
      </Sequence>
    ))}
    {KLANKEN.map((k, i) => {
      const van = STARTS[k.s] + Math.min(k.bij ?? 0, Math.max(0, DUUR[k.s] - 20));
      const lengte = k.lus ? DUUR[k.s] : Math.max(10, Math.min(60, DUUR[k.s] - (k.bij ?? 0)));
      return (
        <Sequence key={`k${i}`} from={van} durationInFrames={lengte}>
          <Audio src={sfx(k.src)} loop={k.lus} volume={(fr) => (k.lus ? interpolate(fr, [0, 8, lengte - 8, lengte], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' }) : k.vol)} />
        </Sequence>
      );
    })}
    {muziek && (
      <Audio src={staticFile('lokaal/amour-plastique.mp3')} startFrom={Math.round(muziekVanaf * 30)} volume={(fr) => interpolate(fr, [0, 10, HENRY_DUUR - 45, HENRY_DUUR], [0, 0.9, 0.9, 0], { extrapolateRight: 'clamp' })} />
    )}
  </AbsoluteFill>
);


/* ================= stemversie van hook A (3 dec 2026): Chatterbox-stem + eigen muziekbed, geen IG-bibliotheeknummer ================= */

const STEM_TEKST: Deel[][] = [
  [{ t: "You're the handsomest king in Europe. Your waist will hit " }, { t: '54 inches.', accent: true }],
  [{ t: "You take the throne at 17 and marry your brother's " }, { t: 'widow', accent: true }],
  [{ t: 'No son after 18 years. You ask the pope to end the ' }, { t: 'marriage', accent: true }],
  [{ t: 'The pope says no. You break with Rome and head the English ' }, { t: 'church', accent: true }],
  [{ t: 'A joust knocks you out for two hours. The leg never ' }, { t: 'heals', accent: true }],
  [{ t: 'Anne Boleyn gives you a daughter. In 1536 you have her ' }, { t: 'executed', accent: true }],
  [{ t: 'Jane Seymour gives you a son. Twelve days later she is ' }, { t: 'dead', accent: true }],
  [{ t: 'Wife four lasts six months. Wife five is ' }, { t: 'executed', accent: true }],
  [{ t: 'Your sixth wife, Catherine Parr, ' }, { t: 'outlives', accent: true }, { t: ' you' }],
  [{ t: 'You grow so heavy you need mechanical ' }, { t: 'devices', accent: true }, { t: ' to move' }],
  [{ t: 'You die at 55, asking to be buried beside ' }, { t: 'Jane', accent: true }],
  [{ t: 'You lie beside Jane. Your other five wives lie ' }, { t: 'elsewhere', accent: true }],
  [{ t: 'Your son dies at 15. Anne Boleyn’s daughter ' }, { t: 'Elizabeth', accent: true }, { t: ' rules for 44 years' }],
  [{ t: 'You rule for 37 years. The world remembers the six ' }, { t: 'wives', accent: true }],
];
const STEM_VOOR = 2;
const STEM_VOOR_OPENER = 2;
const STEM_NA = 4;
const stemDuurBerekend = (): number[] => DUUR.map((d, i) => {
  const z = HENRY_STEM[i];
  const v = Math.ceil((z.eind - z.begin) * 30);
  const voor = i === 0 ? STEM_VOOR_OPENER : STEM_VOOR;
  return i === DUUR.length - 1 ? voor + v + 8 + 90 : voor + v + STEM_NA;
});
const STEM_DUUR = stemDuurBerekend();
export const HENRY_STEM_DUUR = STEM_DUUR.reduce((a, b) => a + b, 0);
if (HENRY_STEM_DUUR > MAX_SHORT_FRAMES) throw new Error(`HENRY_STEM_DUUR is ${HENRY_STEM_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const CTA_FR = 63; // henry-cta.wav = 2,09 s
const BED_VOL = 0.22;
const BED_ONDER = 0.09;
const BED_GLIJ = 6;

export const WatAlsHenryStem = ({ bed = 'lokaal/caesar-muziek/m7.mp3', cta = 'dm' }: { bed?: string; cta?: AfsluiterCta }) => {
  const starts = STEM_DUUR.map((_, i) => STEM_DUUR.slice(0, i).reduce((a, b) => a + b, 0));
  const totaal = HENRY_STEM_DUUR;
  const spreekt = HENRY_STEM.map((z, i) => {
    const van = starts[i] + (i === 0 ? STEM_VOOR_OPENER : STEM_VOOR);
    return [van, van + Math.ceil((z.eind - z.begin) * 30)] as const;
  });
  // afsluiter-zin: de stem zegt de CTA zodra de dm-afsluiter in beeld komt
  const ctaVan = totaal - 90 + 6;
  spreekt.push([ctaVan, ctaVan + CTA_FR] as const);
  const niveau = (fr: number) => {
    let d = Infinity;
    for (const [a, b] of spreekt) d = Math.min(d, fr < a ? a - fr : fr > b ? fr - b : 0);
    const v = interpolate(d, [0, BED_GLIJ], [BED_ONDER, BED_VOL], { extrapolateRight: 'clamp' });
    return v * interpolate(fr, [0, 12, totaal - 40, totaal], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  };
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <TekstCtx.Provider value={STEM_TEKST}>
        {SCÈNES.map((C, i) => (
          <Sequence key={i} from={starts[i]} durationInFrames={STEM_DUUR[i]}><NrCtx.Provider value={i}>{C({ hook: 'S' })}</NrCtx.Provider></Sequence>
        ))}
      </TekstCtx.Provider>
      {HENRY_STEM.map((z, i) => {
        const lengte = Math.ceil((z.eind - z.begin) * 30) + 4;
        return (
          <Sequence key={`s${i}`} from={starts[i] + (i === 0 ? STEM_VOOR_OPENER : STEM_VOOR)} durationInFrames={lengte}>
            <Audio src={staticFile('lokaal/henry-stem.wav')} startFrom={Math.round(z.begin * 30)} endAt={Math.round(z.begin * 30) + lengte} volume={1} />
          </Sequence>
        );
      })}
      <Audio src={staticFile(bed)} volume={niveau} />
      <Sequence from={totaal - 90 + 6} durationInFrames={CTA_FR + 4}>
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
      {KLANKEN.map((k, i) => {
        const van = starts[k.s] + Math.min(k.bij ?? 0, Math.max(0, STEM_DUUR[k.s] - 20));
        const lengte = k.lus ? STEM_DUUR[k.s] : Math.max(10, Math.min(60, STEM_DUUR[k.s] - (k.bij ?? 0)));
        return (
          <Sequence key={`k${i}`} from={van} durationInFrames={lengte}>
            <Audio src={sfx(k.src)} loop={k.lus} volume={(fr) => (k.lus ? interpolate(fr, [0, 8, lengte - 8, lengte], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' }) : k.vol)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
