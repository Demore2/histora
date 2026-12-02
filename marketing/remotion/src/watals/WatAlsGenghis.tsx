import { ThreeCanvas } from '@remotion/three';
import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Avondlicht, Camera, Daglicht, Duinen, Grond, Heuvels, Lucht, Nachtlicht, Paard, Rivier, Rook, Scherpte, Vuur, Zon } from './Decor';
import { ARMEN_GEKRUIST, Blok, Figuur, omhoog, Rol, wijs, type Kleding, type V3 } from './Figuur';
import { Afsluiter, MAX_SHORT_FRAMES } from './Afsluiter';
import { Onderschrift, Teller, Vignet, Watermerk, type Deel } from './Hud';
import { Eskadron, Joert, Sabel } from '../lang/BaibarsKit';
import { tempoDuur, VariantLaag, VariantProvider, type Variant } from './Variant';

/**
 * "What if you were Genghis Khan?" — 14 scènes, 1730 frames = 57,7 s (2 dec 2026). Twee IG-trials, A en B, die
 * alleen verschillen in de openingszin (scène 0, held te paard recht in de camera) en een detail in beeld.
 * Opbouw na Youps lessen (lessen.md): na de hook meteen de inzet (vader vergiftigd), geen biografieregel; antwoord op de hook midden in de video (hond, schrijver).
 * Herkenning: blauwe deel met gouden rand, crème vilthoed met donkere rand en rode kwast, dunne baard, in elke scène.
 * Feiten: zie feiten.md naast de video (Geheime Geschiedenis van de Mongolen, Juvaini, Zerjal e.a.). Geen geweld in beeld.
 */

/**
 * DE HOOKS — hier wisselen. Tekst, accentwoord en teller van scène 0 per trial. Verder niets aanpassen.
 */
export type GenghisHook = 'A' | 'B';
export const GENGHIS_HOOKS: Record<GenghisHook, { tekst: Deel[]; teller: { label: string; waarde: string; pil: string } }> = {
  A: {
    tekst: [{ t: "You'll build the biggest land empire in history. You're afraid of " }, { t: 'dogs.', accent: true }],
    teller: { label: 'What if you were', waarde: 'Genghis Khan', pil: 'born Temüjin, c. 1162' },
  },
  B: {
    tekst: [{ t: "You can't read or write. You'll rule more land than " }, { t: 'Rome', accent: true }, { t: ' ever did.' }],
    teller: { label: 'What if you were', waarde: 'Genghis Khan', pil: 'born Temüjin, c. 1162' },
  },
};

const ease = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - (1 - x) ** 3 });
const lin = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

type TellerDef = { label: string; waarde: string; pil?: string };
type SceneProps = { children: ReactNode; focus: V3; scherpte?: number; mist?: [string, number, number]; teller?: TellerDef; tekst?: Deel[]; eerste?: boolean };

const Scène = ({ children, focus, scherpte = 3, mist, teller, tekst, eerste = false }: SceneProps) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <VariantLaag>
        <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov: 35, near: 0.3, far: 400 }}>
          {mist && <fog attach="fog" args={mist} />}
          {children}
          <Scherpte focus={focus} sterkte={scherpte} />
        </ThreeCanvas>
      </VariantLaag>
      <Vignet />
      {teller && <Teller label={teller.label} waarde={teller.waarde} pil={teller.pil} start={eerste ? -12 : 3} />}
      {tekst && <Onderschrift start={eerste ? -15 : 9} delen={tekst} />}
    </AbsoluteFill>
  );
};

/* ================= kit ================= */

export const GENGHIS: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#1F5C7A', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', laarzen: '#2A1E16', riem: '#D8A945', cape: '#3A2A1C' };
const GENGHIS_KIND: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#1F5C7A', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#D8A945' };
const YESUGEI: Kleding = { huid: '#B98257', haar: '#1A1210', tuniek: '#5A3A24', rand: '#C9A646', benen: '#3A2A1C', schoenen: '#2A1E16', laarzen: '#2A1E16', riem: '#8A6A3A' };
const HOELUN: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#8A3A3A', rok: '#8A3A3A', rand: '#D8A945', schoenen: '#2A1E16', riem: '#D8A945' };
const KHASAR: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#5A4A30', rand: '#8A6A3A', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#3A2A1C' };
const MONGOOL: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#5A4A30', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#3A2A1C' };
const JEBE: Kleding = { huid: '#B98257', haar: '#1A1210', tuniek: '#7A3A24', rand: '#C9A646', benen: '#3A2A1C', schoenen: '#2A1E16', laarzen: '#2A1E16', riem: '#3A2A1C' };
const BODE: Kleding = { huid: '#C28C60', haar: '#1A1210', tuniek: '#B03A2E', rand: '#D8A945', benen: '#3A2A1C', schoenen: '#2A1E16', riem: '#D8A945' };
const KLEUREN = ['#1F5C7A', '#5A4A30', '#7A3A24', '#3E4A5A'];
const PAARD = { kleur: '#6A4A30', manen: '#1A1210', dek: '#1F5C7A' };

/** Genghis' kenmerk (hoofdgroep, bovenkant hoofd op y 0,68): crème vilthoed met brede donkere rand en rode kwast. */
export const GenghisHoed = () => (
  <>
    <Blok p={[0, 0.74, -0.01]} s={[0.92, 0.08, 0.86]} c="#3A2A20" rough={1} />
    <Blok p={[0, 0.88, -0.02]} s={[0.58, 0.22, 0.54]} c="#E2D4B0" rough={1} />
    <Blok p={[0, 1.04, -0.02]} s={[0.4, 0.14, 0.38]} c="#E2D4B0" rough={1} />
    <Blok p={[0, 1.16, -0.02]} s={[0.12, 0.12, 0.12]} c="#B0302A" />
  </>
);
const GH = { kleding: GENGHIS, baard: true, snor: true, hoofdExtra: <GenghisHoed />, levend: true };
const KIND = { kleding: GENGHIS_KIND, scale: 0.62, levend: true };

/** Blokhond. */
const Hond = ({ position, rotation, schaal = 1, kleur = '#8A6A44' }: { position: V3; rotation?: V3; schaal?: number; kleur?: string }) => (
  <group position={position} rotation={rotation} scale={schaal}>
    <Blok p={[0, 0.55, 0]} s={[0.4, 0.4, 0.9]} c={kleur} rough={1} />
    <Blok p={[0, 0.78, 0.6]} s={[0.34, 0.34, 0.4]} c={kleur} rough={1} />
    <Blok p={[0, 0.72, 0.86]} s={[0.2, 0.16, 0.22]} c="#3A2A1C" rough={1} />
    {[-0.12, 0.12].map((x) => <Blok key={x} p={[x, 1.0, 0.54]} s={[0.1, 0.16, 0.08]} c="#4A3220" rough={1} />)}
    {[[-0.14, -0.3], [0.14, -0.3], [-0.14, 0.3], [0.14, 0.3]].map(([x, z], i) => <Blok key={i} p={[x, 0.18, z]} s={[0.1, 0.36, 0.1]} c={kleur} rough={1} />)}
    <Blok p={[0, 0.72, -0.55]} s={[0.08, 0.1, 0.44]} c={kleur} rough={1} r={[0.5, 0, 0]} />
  </group>
);

/** Witte standaard met negen staarten (Geheime Geschiedenis: de "witte negenstaart"). */
const Negenstaart = ({ position, t = 0 }: { position: V3; t?: number }) => (
  <group position={position}>
    <Blok p={[0, 3.2, 0]} s={[0.1, 6.4, 0.1]} c="#5A3A24" />
    <Blok p={[0, 6.45, 0]} s={[0.4, 0.2, 0.2]} c="#D8A945" metal={0.6} rough={0.4} />
    {Array.from({ length: 9 }, (_, i) => (
      <Blok key={i} p={[(i - 4) * 0.22, 5.4 + Math.sin(t * 2 + i) * 0.05, 0.1 * Math.sin(t * 1.6 + i)]} s={[0.12, 1.5, 0.08]} c="#F2EEE4" rough={1} />
    ))}
    <Blok p={[0, 6.05, 0]} s={[2.0, 0.08, 0.08]} c="#5A3A24" />
  </group>
);

/** Ommuurde stad met poort en rode daken (Zhongdu). */
const Zhongdu = ({ z = -20 }: { z?: number }) => (
  <group position={[0, 0, z]}>
    <Blok p={[0, 3, 0]} s={[34, 6, 1.8]} c="#A89878" rough={1} />
    {[-14, -7, 7, 14].map((x) => <Blok key={x} p={[x, 3.8, 0.2]} s={[2.2, 7.6, 2.2]} c="#98886A" rough={1} />)}
    <Blok p={[0, 7.4, 0]} s={[7, 1.4, 3.6]} c="#A8322B" rough={0.8} />
    <Blok p={[0, 8.4, 0]} s={[5.4, 1.0, 3.0]} c="#A8322B" rough={0.8} />
    <Blok p={[0, 4, 0.92]} s={[2.4, 4, 0.12]} c="#2A1E16" />
    {[-14, 14].map((x) => <Blok key={x} p={[x, 8, 0.2]} s={[3, 0.7, 3]} c="#A8322B" rough={0.8} />)}
  </group>
);
/** Woestijnstad met koepels en minaretten (Khwarazm). */
const Koepelstad = ({ z = -22 }: { z?: number }) => (
  <group position={[0, 0, z]}>
    <Blok p={[0, 2, 0]} s={[32, 4, 1.6]} c="#D8C090" rough={1} />
    {[-9, -2, 6].map((x, i) => (
      <group key={x} position={[x, 4, -2]}>
        <Blok p={[0, 1.4, 0]} s={[3.6, 2.8, 3.6]} c="#E2CFA2" rough={1} />
        <Blok p={[0, 3.2, 0]} s={[3.0, 0.8, 3.0]} c="#2E7A8A" rough={0.6} />
        <Blok p={[0, 4.0, 0]} s={[2.0, 0.8, 2.0]} c="#2E7A8A" rough={0.6} />
        <Blok p={[0, 4.7, 0]} s={[0.9, 0.7, 0.9]} c="#2E7A8A" rough={0.6} />
        <Blok p={[3 + (i % 2), 3.6, 0]} s={[0.5, 7.2, 0.5]} c="#D8C090" rough={1} />
      </group>
    ))}
  </group>
);

/* ================= scènes ================= */

/** 1 — de opening: held te paard recht in de camera, tekst vanaf frame 0. A = zwaard + hond, B = rol. */
const S1 = ({ hook }: { hook: GenghisHook }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const h = GENGHIS_HOOKS[hook];
  if (hook === 'B') {
    /* B (2 dec, tweede keer): eigen openingsshot. Te voet in avondrood, lage hoek van opzij, open rol naar de kijker; A is dag, te paard, frontaal. */
    return (
      <Scène eerste focus={[0, 2.5, 0]} scherpte={2.5} mist={['#C86A50', 18, 120]} teller={h.teller} tekst={h.tekst}>
        <Lucht boven="#3A2A5A" horizon="#E8784A" />
        <Zon position={[26, 6, -140]} grootte={16} kleur="#FF9A5A" />
        <Camera pos={[ease(f, 0, 150, -2.6, -1.0), ease(f, 0, 150, 1.2, 1.7), ease(f, 0, 150, 8.6, 7.2)]} kijk={[0, 2.3, 0]} fov={36} />
        <Daglicht zon={[14, 6, 8]} kleur="#FFB080" kracht={1.8} />
        <Grond kleur="#8A6A48" />
        <Eskadron rijen={4} kolommen={12} position={[-3, 0, -12]} rotation={[0, 0.3, 0]} soort="mongool" kleuren={KLEUREN} t={t} />
        <Figuur {...GH} position={[0, 0, 0]} rotation={[0, -0.3, 0]} pose={{ armR: wijs(1.25), hoofd: [0.1, -0.1, 0], mond: 'open', wenk: 0.2 }} inHand={<Rol />} />
      </Scène>
    );
  }
  return (
    <Scène eerste focus={[0, 3.0, 0]} scherpte={2.5} mist={['#F0D0A0', 30, 170]} teller={h.teller} tekst={h.tekst}>
      <Lucht boven="#6E8CC0" horizon="#F6D49A" />
      <Zon position={[-30, 12, -140]} grootte={13} kleur="#FFD890" />
      <Camera pos={[ease(f, 0, 150, 1.4, 0.4), ease(f, 0, 150, 2.6, 2.9), ease(f, 0, 150, 12.5, 10.8)]} kijk={[0, 3.0, 0]} fov={34} />
      <Daglicht zon={[-12, 10, 6]} kleur="#FFD8A0" />
      <Grond kleur="#A8A060" />
      <Heuvels kleur="#7A7A48" z={-80} />
      <Eskadron rijen={3} kolommen={11} position={[-8, 0, -10]} soort="mongool" kleuren={KLEUREN} t={t} />
      <Hond position={[-2.2, 0, 4.2]} rotation={[0, 0.5, 0]} schaal={1.3} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.1, 0]} {...PAARD} t={t}
        ruiter={<Figuur {...GH} pose={{ hoofd: [0, 0.05, 0], armR: omhoog(), wenk: 0.4, mond: 'lach' }} />} />
    </Scène>
  );
};

/** 2 — de schrijver (Tata-tonga, 1204): het antwoord op "je kunt niet lezen". */
const S2 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.9, 0]} scherpte={2.8} mist={['#E8D8B0', 22, 130]} teller={{ label: 'Year', waarde: '1204', pil: 'Tata-tonga, a Uyghur scribe' }} tekst={[{ t: "you can't read, so you capture a scribe and make your sons learn to " }, { t: 'write', accent: true }]}>
      <Lucht boven="#7FA8D2" horizon="#F2E6C2" />
      <Zon position={[30, 25, -140]} grootte={10} />
      <Camera pos={[ease(f, 0, 115, 2.0, 0.6), 2.4, ease(f, 0, 115, 10.4, 8.8)]} kijk={[0, 1.9, 0]} fov={34} />
      <Daglicht zon={[10, 12, 8]} kleur="#FFF0D0" kracht={2} />
      <Grond kleur="#A8A060" />
      <Heuvels kleur="#7A7A48" z={-60} />
      <Joert position={[-3.6, 0, -5]} rotation={[0, 0.3, 0]} rook t={t} />
      <Figuur {...GH} position={[-1.3, 0, 0]} rotation={[0, 0.5, 0]} pose={{ wenk: 0.3, armR: wijs(0.8) }} />
      <Figuur kleding={BODE} levend position={[0.9, 0, 0.4]} rotation={[0, -0.6, 0]} pose={{ armR: omhoog() }} inHand={<Rol />} />
      <Figuur {...KIND} scale={0.8} position={[2.3, 0, 1.0]} rotation={[0, -0.5, 0]} />
      <Figuur {...KIND} scale={0.7} position={[3.2, 0, 0.6]} rotation={[0, -0.5, 0]} />
    </Scène>
  );
};

/** 3 — op je negende: de hond (Geheime Geschiedenis §66). */
const S3 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.4, 0]} scherpte={2.8} mist={['#E8D8B0', 20, 120]} teller={{ label: 'Age', waarde: '9', pil: 'Secret History' }} tekst={[{ t: "before he left, your father warned your bride's family you're afraid of " }, { t: 'dogs', accent: true }]}>
      <Lucht boven="#7FA8D2" horizon="#F2E0B8" />
      <Zon position={[20, 18, -140]} grootte={10} />
      <Camera pos={[ease(f, 0, 115, 1.4, 0.4), 2.0, ease(f, 0, 115, 9.6, 8.2)]} kijk={[0, 1.4, 0]} fov={34} />
      <Daglicht zon={[8, 12, 8]} kleur="#FFE8C0" kracht={2} />
      <Grond kleur="#A8A060" />
      <Heuvels kleur="#7A7A48" z={-60} />
      <Joert position={[0, 0, -5.5]} schaal={1.2} t={t} />
      <Figuur {...KIND} position={[-0.5, 0, 0.4]} rotation={[0, 0.2, 0]} pose={{ mond: 'open', wenk: 0.3 }} />
      <Hond position={[1.9, 0, 0.8]} rotation={[0, -2.3, 0]} schaal={1.3} />
      <Hond position={[3.0, 0, -0.6]} rotation={[0, -2.0, 0]} schaal={1.1} kleur="#5A4A3A" />
    </Scène>
  );
};

/** 4 — vader vergiftigd door Tataren (§67-68). */
const S4 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.6, 0]} scherpte={3} mist={['#3A2A28', 14, 70]} teller={{ label: 'Age', waarde: '9', pil: 'your father, poisoned by Tatars' }} tekst={[{ t: "you're nine. on the road home, Tatars poison your father. he " }, { t: 'dies.', accent: true }]}>
      <Lucht boven="#3A3A5A" horizon="#D88A5A" />
      <Camera pos={[ease(f, 0, 115, 1.6, 0.6), 2.2, ease(f, 0, 115, 9.2, 8.0)]} kijk={[0, 1.6, 0]} fov={34} />
      <Avondlicht />
      <Grond kleur="#6A5A3A" />
      <Heuvels kleur="#4A4430" z={-50} />
      <Paard position={[-1.8, 0, -0.6]} rotation={[0, Math.PI / 2 + 0.3, 0]} kleur="#4A3220" manen="#1A1210" dek="#5A3A24" />
      <Figuur {...KIND} position={[0.7, 0, 0.8]} rotation={[0, 0.2, 0]} pose={{ wenk: -0.35, hoofd: [0.25, 0, 0] }} />
    </Scène>
  );
};

/** 5 — de clan laat jullie achter. */
const S5 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const x = lin(f, 0, 115, -4, -14);
  return (
    <Scène focus={[0, 1.6, 0]} scherpte={2.8} mist={['#D8D0B0', 20, 110]} teller={{ label: 'Your clan', waarde: 'leaves', pil: 'you, your mother and siblings stay' }} tekst={[{ t: 'your clan abandons your widowed mother. you live on roots, berries and ' }, { t: 'fish', accent: true }]}>
      <Lucht boven="#8A9AB0" horizon="#E8DCC0" />
      <Camera pos={[0.8, 2.3, 9.8]} kijk={[-0.4, 1.6, 0]} fov={34} />
      <Daglicht zon={[6, 12, 8]} kleur="#F2E8D0" kracht={1.5} />
      <Grond kleur="#8A9050" />
      <Rivier t={t} breed={5} nacht={false} />
      <Heuvels kleur="#6A7048" z={-60} />
      <Eskadron rijen={2} kolommen={5} position={[x, 0, -8]} soort="mongool" kleuren={KLEUREN} t={t} loopt />
      <Joert position={[x - 4, 0, -12]} t={t} />
      <Figuur kleding={HOELUN} levend position={[-1.0, 0, 1.0]} rotation={[0, 0.5, 0]} pose={{ wenk: -0.2 }} />
      <Figuur {...KIND} position={[0.5, 0, 1.4]} rotation={[0, -0.2, 0]} />
      <Figuur kleding={{ ...GENGHIS_KIND, tuniek: '#5A4A30' }} scale={0.5} levend position={[1.4, 0, 0.8]} rotation={[0, -0.5, 0]} />
    </Scène>
  );
};

/** 6 — Begter (§76-78). Geen geweld: het resultaat, de moeder. */
const S6 = () => {
  const f = useCurrentFrame();
  return (
    <Scène focus={[0, 1.7, 0]} scherpte={3} mist={['#4A3228', 14, 70]} teller={{ label: 'Half-brother', waarde: 'Begter', pil: 'Secret History' }} tekst={[{ t: 'you and your brother Khasar kill your half-brother Begter over a stolen ' }, { t: 'fish', accent: true }]}>
      <Lucht boven="#3A3A5A" horizon="#C8704A" />
      <Camera pos={[ease(f, 0, 115, 1.4, 0.5), 2.3, ease(f, 0, 115, 9.0, 7.8)]} kijk={[0, 1.7, 0]} fov={34} />
      <Avondlicht />
      <Grond kleur="#6A5A3A" />
      <Heuvels kleur="#4A4430" z={-50} />
      <Joert position={[0, 0, -6]} t={f / 30} />
      <Figuur kleding={HOELUN} levend position={[1.6, 0, 0]} rotation={[0, -0.9, 0]} pose={{ armR: wijs(1.0), mond: 'open', wenk: -0.1 }} />
      <Figuur {...KIND} position={[-1.2, 0, 0.8]} rotation={[0, 0.6, 0]} pose={{ hoofd: [0.3, 0.3, 0], wenk: -0.3 }} />
      <Figuur kleding={{ ...KHASAR }} scale={0.6} levend position={[-2.3, 0, 0.4]} rotation={[0, 0.7, 0]} pose={{ hoofd: [0.3, 0.3, 0], wenk: -0.3 }} />
    </Scène>
  );
};

/** 7 — Jebe: de pijl die je paard raakte. */
const S7 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.8, 0]} scherpte={2.8} mist={['#E8D8B0', 22, 130]} teller={{ label: 'Your rule', waarde: 'loyalty > birth', pil: 'Secret History' }} tekst={[{ t: 'the archer who shot your horse becomes your ' }, { t: 'general', accent: true }]}>
      <Lucht boven="#7FA8D2" horizon="#F2E6C2" />
      <Zon position={[-20, 20, -140]} grootte={10} />
      <Camera pos={[ease(f, 0, 115, 2.4, 1.0), 2.4, ease(f, 0, 115, 11.0, 9.6)]} kijk={[0, 1.9, 0]} fov={34} />
      <Daglicht zon={[-8, 12, 8]} kleur="#FFF0D8" kracht={2} />
      <Grond kleur="#A8A060" />
      <Heuvels kleur="#7A7A48" z={-60} />
      <Eskadron rijen={2} kolommen={8} position={[-5, 0, -8]} soort="mongool" kleuren={KLEUREN} t={t} />
      <Paard position={[-0.6, 0, -0.4]} rotation={[0, Math.PI - 0.4, 0]} {...PAARD} t={t} ruiter={<Figuur {...GH} pose={{ wenk: 0.4, mond: 'lach', armR: wijs(0.7) }} />} />
      <Figuur kleding={JEBE} levend position={[2.2, 0, 1.4]} rotation={[0, -0.8, 0]} pose={{ hoofd: [0.3, 0, 0], wenk: -0.3, mond: 'lach' }} />
    </Scène>
  );
};

/** 8 — 1206, Onon. */
const S8 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 2.2, 0]} scherpte={2.4} mist={['#E8D8B0', 25, 140]} teller={{ label: 'Year', waarde: '1206', pil: 'Onon River' }} tekst={[{ t: 'the tribes crown you Genghis Khan. every tribe of the steppe, in one ' }, { t: 'nation', accent: true }]}>
      <Lucht boven="#6E96C8" horizon="#F6E4B8" />
      <Zon position={[0, 20, -150]} grootte={11} />
      <Camera pos={[ease(f, 0, 120, 3.0, 1.0), ease(f, 0, 120, 2.2, 2.6), ease(f, 0, 120, 10.5, 9.0)]} kijk={[0, 2.4, 0]} fov={34} />
      <Daglicht zon={[10, 14, 8]} kleur="#FFE8C0" kracht={2} />
      <Grond kleur="#A0A458" />
      <Rivier t={t} breed={4} nacht={false} />
      <Heuvels kleur="#7A7A48" z={-70} />
      <Negenstaart position={[-3.4, 0, -2.4]} t={t} />
      {[-7, -5.5, 4.4, 6, 7.6, -8.4].map((x, i) => (
        <Figuur key={x} kleding={{ ...MONGOOL, tuniek: KLEUREN[i % 4] }} levend position={[x, 0, 0.4 + (i % 3) * 0.9]} rotation={[0, x > 0 ? -0.4 : 0.4, 0]} pose={{ armR: omhoog(), mond: 'open' }} />
      ))}
      <Figuur {...GH} position={[0.4, 0, 0.4]} rotation={[0, -0.1, 0]} pose={{ armR: omhoog(), mond: 'lach', wenk: 0.3 }} />
    </Scène>
  );
};

/** 9 — China, Zhongdu 1215. */
const S9 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 2.4, -1]} scherpte={2.2} mist={['#D8C8A8', 25, 150]} teller={{ label: 'Year', waarde: '1215', pil: 'Zhongdu, today’s Beijing' }} tekst={[{ t: 'you march on China. by 1215 you hold what is now ' }, { t: 'Beijing', accent: true }]}>
      <Lucht boven="#8A96A8" horizon="#E8D8B8" />
      <Camera pos={[ease(f, 0, 115, 3.6, 2.2), 3.0, ease(f, 0, 115, 11.5, 10)]} kijk={[0, 2.6, -3]} fov={36} />
      <Daglicht zon={[-10, 12, 8]} kleur="#F2E8D8" kracht={1.6} />
      <Grond kleur="#9A9060" />
      <Heuvels kleur="#6A6A44" z={-70} />
      <Zhongdu z={-18} />
      <Eskadron rijen={3} kolommen={10} position={[-6.5, 0, -6]} soort="mongool" kleuren={KLEUREN} t={t} />
      <Paard position={[0.6, 0, 0]} rotation={[0, Math.PI - 0.25, 0]} {...PAARD} t={t} ruiter={<Figuur {...GH} pose={{ wenk: 0.6, mond: 'lach', armR: wijs(1.3) }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 10 — Khwarazm, 1219-21. */
const S10 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 2.4, -1]} scherpte={2.2} mist={['#EAD2A0', 25, 140]} teller={{ label: 'Your target', waarde: 'Khwarazm', pil: 'Samarkand, 1220' }} tekst={[{ t: 'the shah kills your merchants. you cross the desert and take his ' }, { t: 'empire', accent: true }]}>
      <Lucht boven="#6A94C8" horizon="#F6DCA8" />
      <Zon position={[25, 14, -140]} grootte={12} kleur="#FFE0A0" />
      <Camera pos={[ease(f, 0, 115, 3.0, 1.6), 2.9, ease(f, 0, 115, 11.5, 10)]} kijk={[0, 2.5, -3]} fov={36} />
      <Daglicht zon={[10, 14, 8]} kleur="#FFE4B0" kracht={2.1} />
      <Grond kleur="#D8B878" />
      <Duinen kleur="#C9A465" z={-30} />
      <Koepelstad z={-20} />
      <Eskadron rijen={3} kolommen={10} position={[-6, 0, -5]} soort="mongool" kleuren={KLEUREN} t={t} />
      <Paard position={[0.4, 0, 0]} rotation={[0, Math.PI - 0.2, 0]} {...PAARD} t={t} ruiter={<Figuur {...GH} pose={{ wenk: 0.5, armR: wijs(1.2) }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 11 — de prijs. Geen geweld in beeld: een lege stad, rook in de verte. */
const S11 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 2.2, 0]} scherpte={2.6} mist={['#6A5A4A', 18, 90]} teller={{ label: 'The cost', waarde: 'millions', pil: "historians' estimates" }} tekst={[{ t: 'whole cities are emptied. historians estimate your wars killed ' }, { t: 'millions', accent: true }]}>
      <Lucht boven="#4A4A5A" horizon="#B8825A" />
      <Camera pos={[ease(f, 0, 115, 2.4, 1.0), 2.6, ease(f, 0, 115, 10.5, 9.2)]} kijk={[0, 2.2, 0]} fov={34} />
      <Avondlicht />
      <Grond kleur="#8A7A5A" />
      <Koepelstad z={-16} />
      {[-6, 1, 8].map((x, i) => <Rook key={x} position={[x, 3 + (i % 2), -26]} t={t + i} />)}
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.15, 0]} {...PAARD} t={t} ruiter={<Figuur {...GH} pose={{ hoofd: [0.05, 0.15, 0], wenk: -0.1 }} />} />
    </Scène>
  );
};

/** 12 — het rijk bij je dood (Hook B-uitbetaling). */
const S12 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const z = lin(f, 0, 105, 0, 8);
  return (
    <Scène focus={[0, 2.4, z]} scherpte={2.2} mist={['#E8D0A0', 30, 170]} teller={{ label: 'Your empire, 1227', waarde: 'Beijing → Caspian', pil: 'Rome peaked at ~5 million km²' }} tekst={[{ t: 'by your death you rule more land than ' }, { t: 'Rome', accent: true }, { t: ' ever did' }]}>
      <Lucht boven="#6E8CC0" horizon="#F2D8A8" />
      <Zon position={[0, 15, -150]} grootte={12} />
      <Camera pos={[3.5, 3.2, 12 + z]} kijk={[0, 2.4, z]} fov={36} />
      <Daglicht zon={[10, 14, 10]} kleur="#FFE8C0" kracht={2} />
      <Grond kleur="#A8985A" />
      <Heuvels kleur="#7A7048" z={-70} />
      <Eskadron rijen={4} kolommen={11} position={[-7, 0, -6 + z]} soort="mongool" kleuren={KLEUREN} t={t} loopt />
      <Paard position={[0, 0, z + 1.5]} rotation={[0, Math.PI, 0]} {...PAARD} t={t} loopt ruiter={<Figuur {...GH} pose={{ armR: omhoog(), mond: 'open', wenk: 0.4 }} inHand={<Sabel />} />} />
    </Scène>
  );
};

/** 13 — 1227, de dood. Onbekend graf. */
const S13 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 1.9, 0]} scherpte={3} mist={['#1E1A28', 12, 60]} teller={{ label: 'Year', waarde: '1227', pil: 'on campaign against the Tangut' }} tekst={[{ t: 'you die on campaign. to this day, no one knows where you are ' }, { t: 'buried', accent: true }]}>
      <Lucht boven="#10121E" horizon="#3A2A38" />
      <Camera pos={[ease(f, 0, 120, 1.4, 0.4), 2.4, ease(f, 0, 120, 9.4, 8.2)]} kijk={[0, 1.9, 0]} fov={34} />
      <Nachtlicht />
      <Grond kleur="#3A3A2A" />
      <Joert position={[0, 0, -5]} schaal={1.1} t={t} />
      {[-5, 4.5].map((x, i) => <Vuur key={x} position={[x, 0, -3 - i]} t={t + i} grootte={0.8} />)}
      <pointLight position={[-3, 1.8, 0]} intensity={4} distance={9} color="#FF9A45" />
      <Figuur {...GH} position={[-0.2, 0, 0]} rotation={[0, 0.2, 0]} pose={{ ...ARMEN_GEKRUIST, hoofd: [0.1, 0.1, 0], wenk: 0.4 }} />
      <Figuur kleding={BODE} levend position={[2.0, 0, 0.5]} rotation={[0, -0.7, 0]} pose={{ hoofd: [0.3, 0, 0] }} />
      <Figuur kleding={MONGOOL} levend position={[-2.4, 0, 0.5]} rotation={[0, 0.7, 0]} pose={{ hoofd: [0.3, 0, 0] }} />
    </Scène>
  );
};

/** 14 — het slot: de lijn die nog bestaat (Zerjal e.a. 2003). */
const S14 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène focus={[0, 3.0, 0]} scherpte={2.2} mist={['#E8B888', 30, 160]} teller={{ label: 'Men alive today', waarde: '~16 million', pil: 'Y-chromosome study, 2003' }} tekst={[{ t: 'a genetic line that may trace to your family is carried by about 1 in 200 ' }, { t: 'men', accent: true }]}>
      <Lucht boven="#4E6AA0" horizon="#F2B47A" onder="#3A2A1C" />
      <Zon position={[0, 10, -150]} grootte={18} kleur="#FFC888" />
      <Camera pos={[ease(f, 0, 210, 3.0, 1.6), ease(f, 0, 210, 2.8, 3.0), ease(f, 0, 210, 12.5, 10.8)]} kijk={[0, 3.0, 0]} fov={36} />
      <Avondlicht />
      <hemisphereLight args={['#FFD8B0', '#3A2A20', 0.6]} />
      <Grond kleur="#8A8048" />
      <Heuvels kleur="#6A6A3A" z={-50} />
      <Eskadron rijen={4} kolommen={12} position={[-8, 0, -8]} soort="mongool" kleuren={KLEUREN} t={t} />
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.25, 0]} {...PAARD} t={t} ruiter={<Figuur {...GH} pose={{ armR: omhoog(), mond: 'lach', wenk: 0.3 }} inHand={<Sabel />} />} />
      <pointLight position={[0, 4, 3]} intensity={3 + Math.sin(t) * 0.2} distance={10} color="#FFD8A0" />
    </Scène>
  );
};

/** Omslag per hook: A = te paard met het zwaard en de hond, B = met de rol (hij kon niet lezen). Held kijkt in de camera. */
export const OmslagGenghisScène = ({ hook = 'A' }: { hook?: GenghisHook }) => hook === 'B' ? (
  /* B (2 dec, IG hield B tegen: omslag leek te veel op A): avondrood, te voet, houdt een open rol naar de kijker die hij niet kan lezen. */
  <>
    <fog attach="fog" args={['#C86A50', 18, 120]} />
    <Lucht boven="#3A2A5A" horizon="#E8784A" />
    <Zon position={[26, 6, -140]} grootte={16} kleur="#FF9A5A" />
    <Camera pos={[-1.4, 1.9, 5.8]} kijk={[0.1, 2.2, 0]} fov={40} />
    <Daglicht zon={[14, 6, 8]} kleur="#FFB080" kracht={1.8} />
    <Grond kleur="#8A6A48" />
    <Eskadron rijen={4} kolommen={14} position={[-2, 0, -14]} rotation={[0, 0.3, 0]} soort="mongool" kleuren={KLEUREN} />
    <Figuur {...GH} levend={false} position={[0, 0, 0]} rotation={[0, -0.25, 0]}
      pose={{ armR: wijs(1.25), hoofd: [0.1, -0.15, 0], mond: 'open', wenk: 0.2 }} inHand={<Rol />} />
  </>
) : (
  <>
    <fog attach="fog" args={['#F0D0A0', 30, 170]} />
    <Lucht boven="#6E8CC0" horizon="#F6D49A" />
    <Zon position={[-20, 14, -140]} grootte={14} kleur="#FFD890" />
    <Camera pos={[0.6, 3.0, 8.6]} kijk={[0, 3.0, 0]} fov={36} />
    <Daglicht zon={[-12, 10, 8]} kleur="#FFD8A0" />
    <Grond kleur="#A8A060" />
    <Eskadron rijen={3} kolommen={10} position={[-7, 0, -9]} soort="mongool" kleuren={KLEUREN} />
    <Hond position={[-2.0, 0, 4.6]} rotation={[0, 0.6, 0]} schaal={1.5} />
    <Paard position={[0, 0, 0]} rotation={[0, Math.PI - 0.08, 0]} {...PAARD}
      ruiter={<Figuur {...GH} levend={false} pose={{ armR: omhoog(), wenk: 0.4, mond: 'lach' }} />} />
  </>
);

/* ================= montage ================= */

const SCÈNES: ((p: { hook: GenghisHook }) => ReactNode)[] = [
  (p) => <S1 {...p} />, () => <S4 />, () => <S5 />, () => <S6 />, () => <S3 />, () => <S7 />, () => <S2 />,
  () => <S8 />, () => <S9 />, () => <S10 />, () => <S11 />, () => <S12 />, () => <S13 />, () => <S14 />,
];
const DUUR_BASIS = [145, 115, 115, 115, 115, 115, 115, 120, 115, 115, 115, 105, 120, 205];
export const GENGHIS_DUUR = DUUR_BASIS.reduce((a, b) => a + b, 0);
/** Totale lengte onder een variant (tempo), voor `durationInFrames` in Root. */
export const genghisDuur = (variant?: Variant) => tempoDuur(DUUR_BASIS, variant?.tempo).reduce((a, b) => a + b, 0);
if (GENGHIS_DUUR > MAX_SHORT_FRAMES) throw new Error(`GENGHIS_DUUR is ${GENGHIS_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const startsVan = (d: number[]) => d.map((_, i) => d.slice(0, i).reduce((a, b) => a + b, 0));

type Klank = { s: number; bij?: number; src: string; vol: number; lus?: boolean };
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);
const KLANKEN: Klank[] = [
  { s: 0, src: 'wind', vol: 0.08, lus: true },
  { s: 0, bij: 10, src: 'munt', vol: 0.12 },
  { s: 1, src: 'wind', vol: 0.07, lus: true },
  { s: 2, src: 'wind', vol: 0.06, lus: true },
  { s: 2, bij: 60, src: 'tik', vol: 0.14 },
  { s: 3, src: 'wind', vol: 0.06, lus: true },
  { s: 3, bij: 40, src: 'val', vol: 0.14 },
  { s: 4, src: 'rivier', vol: 0.06, lus: true },
  { s: 5, src: 'vuur', vol: 0.04, lus: true },
  { s: 5, bij: 70, src: 'val', vol: 0.12 },
  { s: 6, src: 'wind', vol: 0.06, lus: true },
  { s: 6, bij: 50, src: 'tik', vol: 0.14 },
  { s: 7, src: 'menigte', vol: 0.1, lus: true },
  { s: 7, bij: 10, src: 'inslag', vol: 0.2 },
  { s: 8, src: 'menigte', vol: 0.08, lus: true },
  { s: 9, src: 'wind', vol: 0.07, lus: true },
  { s: 9, bij: 8, src: 'inslag', vol: 0.18 },
  { s: 10, src: 'wind', vol: 0.06, lus: true },
  { s: 10, bij: 50, src: 'val', vol: 0.14 },
  { s: 11, src: 'menigte', vol: 0.08, lus: true },
  { s: 12, src: 'vuur', vol: 0.06, lus: true },
  { s: 12, bij: 70, src: 'val', vol: 0.14 },
  { s: 13, src: 'wind', vol: 0.06, lus: true },
  { s: 13, bij: 6, src: 'glans', vol: 0.14 },
];

export const WatAlsGenghis = ({ muziek = false, muziekVanaf = 14, hook = 'A', variant }: { muziek?: boolean; muziekVanaf?: number; hook?: GenghisHook; variant?: Variant }) => {
  const DUUR = tempoDuur(DUUR_BASIS, variant?.tempo);
  const STARTS = startsVan(DUUR);
  const TOTAAL = DUUR.reduce((a, b) => a + b, 0);
  if (TOTAAL > MAX_SHORT_FRAMES) throw new Error(`Genghis variant is ${TOTAAL} frames, max ${MAX_SHORT_FRAMES}`);
  const AFSLUITER_VANAF = TOTAAL - 90;
  const SV = variant?.sfxVerschuif ?? 0;
  const vanaf = variant?.muziekVanaf ?? muziekVanaf;
  return (
  <VariantProvider variant={variant}>
  <AbsoluteFill style={{ background: '#000' }}>
    {SCÈNES.map((C, i) => (
      <Sequence key={i} from={STARTS[i]} durationInFrames={DUUR[i]}>{C({ hook })}</Sequence>
    ))}
    <Sequence from={AFSLUITER_VANAF}>
      <Afsluiter />
      <Sequence from={SV}><Audio src={sfx('afsluiter')} volume={0.22} /></Sequence>
    </Sequence>
    <Watermerk />
    {STARTS.filter((s) => s > 0).map((st, i) => (
      <Sequence key={`w${i}`} from={st - 12 + SV} durationInFrames={24}>
        <Audio src={sfx('whoosh')} volume={0.1} />
      </Sequence>
    ))}
    {KLANKEN.map((k, i) => {
      const van = STARTS[k.s] + Math.min(k.bij ?? 0, Math.max(0, DUUR[k.s] - 20)) + (k.lus ? 0 : SV);
      const lengte = k.lus ? DUUR[k.s] : Math.max(10, Math.min(60, DUUR[k.s] - (k.bij ?? 0)));
      return (
        <Sequence key={`k${i}`} from={van} durationInFrames={lengte}>
          <Audio src={sfx(k.src)} loop={k.lus} volume={(fr) => (k.lus ? interpolate(fr, [0, 8, lengte - 8, lengte], [0, k.vol, k.vol, 0], { extrapolateRight: 'clamp' }) : k.vol)} />
        </Sequence>
      );
    })}
    {muziek && (
      <Audio src={staticFile('lokaal/amour-plastique.mp3')} startFrom={Math.round(vanaf * 30)} volume={(fr) => interpolate(fr, [0, 10, TOTAAL - 45, TOTAAL], [0, 0.9, 0.9, 0], { extrapolateRight: 'clamp' })} />
    )}
  </AbsoluteFill>
  </VariantProvider>
  );
};
