import { ThreeCanvas } from '@remotion/three';
import { createContext, useContext, type ReactNode } from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Avondlicht, Bed, Binnenlicht, Bos, Camera, Daglicht, Grond, Heuvels, Koepelkerk, Lucht, Menigte, Nachtlicht, Scherpte, TekstVlak, Zon } from './Decor';
import { Blok, Figuur, omhoog, wijs, type Kleding, type V3 } from './Figuur';
import { Afsluiter, MAX_SHORT_FRAMES } from './Afsluiter';
import { Onderschrift, Teller, Vignet, Watermerk, type Deel } from './Hud';
import { hookVolgorde, knippen, startsVoor, type Hook, type HookPlan } from './hooks';

/**
 * "What if you were Princess Diana?" — 14 scènes, onder de 58 s. Fanverzoek (26♥ onder Baldwin, IG 27 nov).
 * Herkenning: kort blond haar met een zijscheiding en een parelchoker, in elke scène. De kleren wisselen wel (zo is
 * zij herinnerd: trouwjurk, de zwarte jurk van 1994, het witte overhemd in het mijnenveld).
 * Gevoelig: ze stierf in 1997 en haar zoons leven. Het ongeluk komt NIET in beeld en wordt in één zin genoemd; de
 * video eindigt op wat ze naliet (het verbod op landmijnen). Geen spot met het koningshuis.
 */

const ease = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - (1 - x) ** 3 });
const lin = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

type TellerDef = { label: string; waarde: string; pil?: string };
type SceneProps = { children: ReactNode; focus: V3; scherpte?: number; mist?: [string, number, number]; teller?: TellerDef; tekst?: Deel[]; nr: number };

const OpenerCtx = createContext<Hook | null>(null);

const Scène = ({ children, focus, scherpte = 3, mist, teller, tekst, nr }: SceneProps) => {
  const { width, height } = useVideoConfig();
  const opener = useContext(OpenerCtx);
  const eigen = opener && opener !== 'A' && HOOK_OPENER[opener].scène === nr ? HOOK_OPENER[opener] : undefined;
  const t = eigen?.teller ?? teller;
  const d = eigen?.tekst ?? tekst;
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

const HUID = '#F0CDB0';
const BLOND = '#E2C07A';
export const D_KLEUTER: Kleding = { huid: HUID, haar: BLOND, tuniek: '#E8A6B4', rok: '#5A7AA8', schoenen: '#6A4A34' };
export const D_KIND: Kleding = { huid: HUID, haar: BLOND, tuniek: '#C8D8EC', rok: '#C8D8EC', schoenen: '#8A3A3A' };
export const D_BLAUW: Kleding = { huid: HUID, haar: BLOND, tuniek: '#2E5AA8', rok: '#2E5AA8', schoenen: '#1E3A6E' };
export const D_TROUW: Kleding = { huid: HUID, haar: BLOND, tuniek: '#F6F1E6', rok: '#F6F1E6', schoenen: '#F6F1E6' };
export const D_ROZE: Kleding = { huid: HUID, haar: BLOND, tuniek: '#D8607A', rok: '#D8607A', schoenen: '#2A1E1E' };
export const D_WIT: Kleding = { huid: HUID, haar: BLOND, tuniek: '#F2F0EA', rok: '#2A2C34', schoenen: '#2A2C34' };
export const D_ZWART: Kleding = { huid: HUID, haar: BLOND, tuniek: '#141216', rok: '#141216', schoenen: '#141216' };
export const D_GRIJS: Kleding = { huid: HUID, haar: BLOND, tuniek: '#8A8E96', rok: '#2A2C34', schoenen: '#2A2C34' };
export const D_MIJN: Kleding = { huid: HUID, haar: BLOND, tuniek: '#F4F2EC', benen: '#C9B890', schoenen: '#6A4A34', borst: '#2E3A5A' };
export const CHARLES: Kleding = { huid: '#EEC8A8', haar: '#7A5A3E', tuniek: '#2A3040', benen: '#2A3040', schoenen: '#151210' };
export const CHARLES_UNIFORM: Kleding = { huid: '#EEC8A8', haar: '#7A5A3E', tuniek: '#1E2A4A', benen: '#1E2A4A', schoenen: '#151210', riem: '#C9A646', rand: '#C9A646' };
const KIND_A: Kleding = { huid: '#E8C0A0', haar: '#6B4A30', tuniek: '#E8C24A', benen: '#4A6A9A', schoenen: '#3A2A1C' };
const KIND_B: Kleding = { huid: '#C98F62', haar: '#2A1E16', tuniek: '#5DA06A', benen: '#4A3A2E', schoenen: '#3A2A1C' };
const KIND_C: Kleding = { huid: '#EEC8A8', haar: '#C9A050', tuniek: '#D86A4A', rok: '#D86A4A', schoenen: '#3A2A1C' };
const WILLIAM: Kleding = { huid: '#F0CDB0', haar: '#D8B46A', tuniek: '#3E6A9A', benen: '#C9B890', schoenen: '#3A2A1C' };
const HARRY: Kleding = { huid: '#F0CDB0', haar: '#C8662E', tuniek: '#C8402A', benen: '#4A6A9A', schoenen: '#3A2A1C' };
const FOTOGRAAF: Kleding = { huid: '#E2B48E', haar: '#3A2A1E', tuniek: '#3A3A40', benen: '#2A2A30', schoenen: '#151210' };
const ARTS: Kleding = { huid: '#E2B48E', haar: '#5A4A3A', tuniek: '#F2F4F6', rok: '#F2F4F6', benen: '#3A4A5A', schoenen: '#151210' };
const PATIËNT: Kleding = { huid: '#E6C0A0', haar: '#4A3A2C', tuniek: '#9AB8D0', benen: '#9AB8D0', schoenen: '#E8E8E8' };
const MOEDER: Kleding = { huid: HUID, haar: '#C9A060', tuniek: '#7A5A8A', rok: '#7A5A8A', schoenen: '#3A2A1C' };
const ONTMIJNER: Kleding = { huid: '#6E4A30', haar: '#151210', tuniek: '#3E5A8A', benen: '#3E5A8A', schoenen: '#151210', borst: '#2E3A5A' };
const ANGOLA_KIND: Kleding = { huid: '#6E4A30', haar: '#151210', tuniek: '#E8C24A', benen: '#4A3A2E', schoenen: '#3A2A1C' };

/** Diana's kenmerk (hoofdgroep, oorsprong = hals): blonde zijscheiding over het voorhoofd en een parelchoker. */
export const DianaHoofd = ({ tiara = false, vizier = false }: { tiara?: boolean; vizier?: boolean }) => (
  <>
    <Blok p={[0.07, 0.66, 0.06]} s={[0.66, 0.12, 0.6]} c={BLOND} rough={0.85} />
    <Blok p={[0.1, 0.6, 0.29]} s={[0.46, 0.1, 0.05]} r={[0, 0, -0.18]} c={BLOND} rough={0.85} />
    {[-1, 1].map((k) => <Blok key={k} p={[k * 0.33, 0.43, -0.02]} s={[0.06, 0.34, 0.5]} c={BLOND} rough={0.85} />)}
    {Array.from({ length: 7 }, (_, i) => {
      const a = -1.2 + (i / 6) * 2.4;
      return <Blok key={i} p={[Math.sin(a) * 0.13, 0.03, Math.cos(a) * 0.13]} s={[0.05, 0.05, 0.05]} c="#FAF6EE" rough={0.2} metal={0.1} />;
    })}
    {tiara && (
      <>
        <Blok p={[0, 0.73, 0.18]} s={[0.5, 0.06, 0.06]} c="#E4E4EA" metal={0.6} rough={0.25} />
        {[-0.16, 0, 0.16].map((x) => <Blok key={x} p={[x, 0.79, 0.18]} s={[0.06, x === 0 ? 0.14 : 0.09, 0.04]} c="#EEEEF4" metal={0.6} rough={0.2} />)}
      </>
    )}
    {vizier && (
      <mesh position={[0, 0.4, 0.33]}>
        <boxGeometry args={[0.66, 0.52, 0.02]} />
        <meshStandardMaterial color="#C8DCEA" transparent opacity={0.28} roughness={0.1} />
      </mesh>
    )}
  </>
);
const DIANA = (kleding: Kleding, opts: { tiara?: boolean; vizier?: boolean } = {}) => ({ kleding, haar: 'kort' as const, levend: true, hoofdExtra: <DianaHoofd {...opts} /> });

/** Lange trouwjurk + sleep (achter de figuur, naar -z). */
const Sleep = ({ lengte = 5 }: { lengte?: number }) => (
  <>
    <Blok p={[0, 0.36, 0]} s={[0.9, 0.72, 0.7]} c="#F6F1E6" rough={0.9} />
    <Blok p={[0, 0.05, -0.35 - lengte / 2]} s={[1.3, 0.08, lengte]} c="#F4EEE2" rough={0.9} />
    <Blok p={[0, 0.9, -0.6 - lengte * 0.3]} s={[1.0, 0.03, lengte * 0.6]} r={[0.25, 0, 0]} c="#FFFFFF" rough={0.6} />
  </>
);

/** Camera met flitser in de hand van een fotograaf. */
const Fototoestel = ({ flits = 0 }: { flits?: number }) => (
  <group rotation={[Math.PI / 2, 0, 0]}>
    <Blok p={[0, 0.05, 0]} s={[0.26, 0.18, 0.16]} c="#1A1A1E" />
    <Blok p={[0, 0.17, 0]} s={[0.12, 0.1, 0.12]} c="#2A2A2E" />
    <Blok p={[0, 0.05, 0.1]} s={[0.14, 0.12, 0.08]} c="#3A3A40" metal={0.5} />
    {flits > 0 && (
      <mesh position={[0, 0.24, 0.06]}>
        <sphereGeometry args={[0.12 * flits, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={8} />
      </mesh>
    )}
  </group>
);
const Fotografen = ({ n = 6, x0 = -4, z = 2, t = 0, ry = Math.PI }: { n?: number; x0?: number; z?: number; t?: number; ry?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const fl = Math.max(0, Math.sin(t * 7 + i * 2.1) - 0.75) * 4;
      return (
        <group key={i}>
          <Figuur kleding={FOTOGRAAF} position={[x0 + i * 1.5, 0, z + (i % 2) * 0.6]} rotation={[0, ry + (i % 3 - 1) * 0.2, 0]} pose={{ armR: wijs(1.5) }} inHand={<Fototoestel flits={fl} />} />
          {fl > 0.1 && <pointLight position={[x0 + i * 1.5, 2.2, z - 0.4]} intensity={6 * fl} distance={6} color="#FFFFFF" />}
        </group>
      );
    })}
  </>
);

const Kamer = ({ kleur = '#E8D8C0', vloer = '#8A6A4A' }: { kleur?: string; vloer?: string }) => (
  <>
    <Grond kleur={vloer} />
    <Blok p={[0, 3, -3]} s={[16, 6, 0.3]} c={kleur} rough={0.95} />
  </>
);

/** Zwart hek met gouden punten (Kensington Palace), langs x. */
const Hek = ({ z = -4, x0 = -10, n = 40 }: { z?: number; x0?: number; n?: number }) => (
  <>
    <Blok p={[x0 + n * 0.25, 2.4, z]} s={[n * 0.5, 0.08, 0.08]} c="#151515" metal={0.4} />
    <Blok p={[x0 + n * 0.25, 0.4, z]} s={[n * 0.5, 0.08, 0.08]} c="#151515" metal={0.4} />
    {Array.from({ length: n }, (_, i) => (
      <group key={i}>
        <Blok p={[x0 + i * 0.5, 1.3, z]} s={[0.06, 2.6, 0.06]} c="#151515" metal={0.4} />
        <Blok p={[x0 + i * 0.5, 2.66, z]} s={[0.1, 0.14, 0.1]} c="#C9A646" metal={0.7} rough={0.3} />
      </group>
    ))}
  </>
);
/** Een zee van boeketten vóór het hek. */
const Bloemen = ({ z0 = -3.6, diep = 3, x0 = -10, breed = 20, n = 260 }: { z0?: number; diep?: number; x0?: number; breed?: number; n?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((i * 37) % 100) / 100 * breed;
      const z = z0 + ((i * 53) % 100) / 100 * diep;
      const k = ['#F2F0EA', '#E8607A', '#F2C24A', '#C83A4A', '#F2A0B0', '#E8E0F0', '#D86A2A'][i % 7];
      return <Blok key={i} p={[x, 0.12 + (i % 3) * 0.06, z]} s={[0.2, 0.14, 0.2]} r={[0, i, 0]} c={k} rough={0.9} />;
    })}
  </>
);
const Kaars = ({ position, t = 0 }: { position: V3; t?: number }) => (
  <group position={position}>
    <Blok p={[0, 0.12, 0]} s={[0.08, 0.24, 0.08]} c="#F4EEDC" />
    <mesh position={[0, 0.3, 0]} scale={[1, 1.4 + Math.sin(t * 13 + position[0] * 5) * 0.2, 1]}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshStandardMaterial color="#FFD27A" emissive="#FFB040" emissiveIntensity={5} />
    </mesh>
  </group>
);

/** Rood waarschuwingsbord voor mijnen (Angola: Portugees). */
const MijnBord = ({ position, rotation }: { position: V3; rotation?: V3 }) => (
  <group position={position} rotation={rotation}>
    <Blok p={[0, 0.5, 0]} s={[0.06, 1.0, 0.06]} c="#6A4A30" />
    <TekstVlak regels={['PERIGO', 'MINAS']} b={0.8} h={0.56} achter="#C8202A" voor="#FFFFFF" position={[0, 1.2, 0.04]} fontPx={90} />
  </group>
);

/** Reuzenrad (pretpark met de jongens). */
const Reuzenrad = ({ position, t = 0 }: { position: V3; t?: number }) => (
  <group position={position}>
    {[-1, 1].map((k) => <Blok key={k} p={[k * 1.4, 3.2, 0]} s={[0.16, 6.6, 0.16]} r={[0, 0, k * 0.22]} c="#D8DCE0" metal={0.4} />)}
    <group position={[0, 6.2, 0]} rotation={[0, 0, t * 0.25]}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <group key={i}>
            <Blok p={[Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0]} s={[1.4, 0.12, 0.12]} r={[0, 0, a + Math.PI / 2]} c="#E8E2D6" />
            <Blok p={[Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0]} s={[2.6, 0.06, 0.06]} r={[0, 0, a]} c="#C8CCD0" />
            <Blok p={[Math.cos(a) * 2.7, Math.sin(a) * 2.7 - 0.4, 0]} r={[0, 0, -t * 0.25]} s={[0.5, 0.45, 0.5]} c={['#D8402A', '#2E6AA8', '#E8C24A'][i % 3]} />
          </group>
        );
      })}
    </group>
  </group>
);

/** Paspop met jurk (veiling). */
const Paspop = ({ position, kleur }: { position: V3; kleur: string }) => (
  <group position={position}>
    <Blok p={[0, 0.4, 0]} s={[0.08, 0.8, 0.08]} c="#3A3A3A" />
    <Blok p={[0, 1.15, 0]} s={[0.8, 0.9, 0.6]} c={kleur} rough={0.7} />
    <Blok p={[0, 1.85, 0]} s={[0.5, 0.55, 0.34]} c={kleur} rough={0.7} />
    <Blok p={[0, 2.22, 0]} s={[0.12, 0.2, 0.12]} c="#E8E2D6" />
  </group>
);

/* ================= scènes ================= */

/** 1 — de kleuterklas, 1980 (opener hook A). */
const S1 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={0} focus={[0, 1.8, 0]} scherpte={3} mist={['#F2E2CC', 18, 80]} teller={{ label: 'Age', waarde: '19', pil: 'kindergarten assistant, London' }} tekst={[{ t: 'At 19 you work in a kindergarten. A year later, the whole world watches you ' }, { t: 'marry a prince.', accent: true }]}>
      <Lucht boven="#E8D8C0" horizon="#F2E6D2" />
      <Camera pos={[ease(f, 0, 140, 1.6, 0.8), ease(f, 0, 140, 2.2, 2.1), ease(f, 0, 140, 8.4, 7.4)]} kijk={[0, 2.15, -0.5]} fov={34} />
      <Binnenlicht zon={[-4, 8, 6]} kleur="#FFE8CC" />
      <Kamer kleur="#F2E0A8" vloer="#B88A5A" />
      <Blok p={[-3.2, 2.6, -2.84]} s={[2.2, 1.6, 0.04]} c="#9AC4E8" />
      {[-4, -2.6, 2.4, 3.6].map((x, i) => <Blok key={x} p={[x, 2.4 + (i % 2) * 0.6, -2.84]} s={[0.8, 0.8, 0.04]} c={['#E8607A', '#5DA06A', '#E8C24A', '#2E6AA8'][i]} />)}
      <Blok p={[1.6, 0.4, -1.2]} s={[1.6, 0.06, 0.9]} c="#E8C24A" />
      {[[1.1, -0.9], [2.1, -1.5]].map(([x, z]) => <Blok key={x} p={[x, 0.2, z]} s={[0.06, 0.4, 0.06]} c="#8A5A34" />)}
      {[[-1.2, 0.4, '#D8402A'], [-1.0, 0.6, '#2E6AA8'], [-1.4, 0.5, '#E8C24A']].map(([x, z, c], i) => <Blok key={i} p={[x as number, 0.12 + i * 0.24, z as number]} s={[0.24, 0.24, 0.24]} c={c as string} />)}
      <Figuur kleding={KIND_A} scale={0.48} levend position={[-1.3, 0, 0.9]} rotation={[0, 0.5, 0]} pose={{ mond: 'lach', armR: omhoog() }} />
      <Figuur kleding={KIND_B} scale={0.46} levend position={[1.2, 0, 0.6]} rotation={[0, -0.4, 0]} pose={{ mond: 'lach' }} />
      <Figuur kleding={KIND_C} scale={0.44} levend position={[1.9, 0, -0.4]} rotation={[0, -0.6, 0]} pose={{ mond: 'open' }} />
      <Figuur {...DIANA(D_KLEUTER)} position={[0, 0, 0]} rotation={[0, 0.15, 0]} pose={{ armR: wijs(0.9), mond: 'lach' }} />
    </Scène>
  );
};

/** 2 — Park House, Sandringham: je ouders gaan uit elkaar. */
const S2 = () => {
  const f = useCurrentFrame();
  const mx = lin(f, 0, 110, -2.6, -4.2);
  return (
    <Scène nr={1} focus={[0, 1.0, 0]} scherpte={3} mist={['#D8DCD8', 18, 100]} teller={{ label: 'Born', waarde: '1961', pil: 'Park House, Sandringham' }} tekst={[{ t: "you grow up next to the Queen's estate. your parents split when you're " }, { t: 'six', accent: true }]}>
      <Lucht boven="#8AA4C0" horizon="#E2E2D8" />
      <Camera pos={[ease(f, 0, 110, 1.6, 0.9), ease(f, 0, 110, 1.6, 1.5), ease(f, 0, 110, 6.8, 6.0)]} kijk={[-0.4, 1.2, -1]} fov={34} />
      <Daglicht zon={[-8, 10, 8]} kleur="#EEF0F0" kracht={1.5} />
      <Grond kleur="#6E8A4A" />
      <group position={[1.5, 0, -10]}>
        <Blok p={[0, 3.2, 0]} s={[10, 6.4, 4]} c="#C8B49A" rough={1} />
        <Blok p={[0, 6.8, 0]} s={[10.4, 0.8, 4.4]} c="#5A5A62" rough={1} />
        {[-3.5, -1.2, 1.2, 3.5].map((x) => [1.6, 4.4].map((y) => <Blok key={`${x}${y}`} p={[x, y, 2.02]} s={[1.0, 1.3, 0.04]} c="#3A4A5A" />))}
      </group>
      <Bos n={18} straal={24} vrij={12} />
      <Blok p={[mx + 0.3, 0.3, -2.4]} s={[0.5, 0.4, 0.2]} c="#6A3A2A" />
      <Figuur kleding={MOEDER} levend position={[mx, 0, -2.6]} rotation={[0, -1.3, 0]} />
      <Figuur {...DIANA(D_KIND)} scale={0.55} position={[0, 0, 0]} rotation={[0, -0.2, 0]} pose={{ wenk: -0.6, hoofd: [0.1, -0.3, 0] }} />
    </Scène>
  );
};

/** 3 — het aanzoek, februari 1981 (opener hook C). */
const S3 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={2} focus={[0, 1.9, 0]} scherpte={3.2} mist={['#3A2A20', 10, 40]} teller={{ label: 'Engaged', waarde: '1981', pil: 'by her own count: 13 meetings' }} tekst={[{ t: "he proposes. by your own count, you've met him " }, { t: '13 times', accent: true }]}>
      <Lucht boven="#2A2018" horizon="#4A3626" />
      <Camera pos={[ease(f, 0, 120, 1.0, 0.4), ease(f, 0, 120, 2.2, 2.1), ease(f, 0, 120, 6.8, 6.0)]} kijk={[0, 1.9, 0]} fov={34} />
      <Binnenlicht zon={[-3, 7, 5]} kleur="#FFDDB0" />
      <pointLight position={[0.2, 2.4, 1.8]} intensity={5} distance={8} color="#FFD0A0" />
      <Kamer kleur="#7A2E3A" vloer="#3A2A20" />
      <Blok p={[-2.4, 2.6, -2.84]} s={[1.6, 2.4, 0.04]} c="#8AA4C8" />
      <Blok p={[-2.4, 2.6, -2.82]} s={[0.06, 2.4, 0.04]} c="#F2ECE0" />
      <Blok p={[2.8, 3.0, -2.84]} s={[1.4, 1.8, 0.06]} c="#C9A646" metal={0.5} rough={0.4} />
      <Blok p={[2.8, 3.0, -2.8]} s={[1.2, 1.6, 0.04]} c="#5A4A3A" />
      <Figuur kleding={CHARLES} levend position={[0.85, 0, -0.3]} rotation={[0, -0.7, 0]} pose={{ armR: wijs(1.0), mond: 'open' }} />
      <Figuur {...DIANA(D_BLAUW)} position={[-0.7, 0, 0]} rotation={[0, 0.6, 0]} pose={{ armR: wijs(1.0), mond: 'lach', wenk: -0.2 }} inHand={<group><Blok p={[0, -0.02, 0.06]} s={[0.1, 0.1, 0.06]} c="#1E3A9A" metal={0.3} rough={0.15} /><Blok p={[0, -0.02, 0.03]} s={[0.12, 0.12, 0.02]} c="#E8E8F0" metal={0.7} rough={0.2} /></group>} />
    </Scène>
  );
};

/** 4 — de bruiloft, St Paul's, 29 juli 1981. */
const S4 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const n = Math.round(lin(f, 6, 90, 0, 750));
  return (
    <Scène nr={3} focus={[0, 2.4, 0]} scherpte={2.6} mist={['#E8DCC8', 25, 140]} teller={{ label: 'Watching on TV', waarde: `${n} million`, pil: "St Paul's, 29 July 1981" }} tekst={[{ t: '750 million people watch you walk down the ' }, { t: 'aisle', accent: true }]}>
      <Lucht boven="#7AA4D4" horizon="#F2E6D0" />
      <Zon position={[-30, 30, -140]} grootte={10} />
      <Camera pos={[ease(f, 0, 120, 3.4, 2.2), ease(f, 0, 120, 2.6, 2.8), ease(f, 0, 120, 9.6, 8.4)]} kijk={[0, 2.4, -1]} fov={34} />
      <Daglicht zon={[-8, 14, 10]} kleur="#FFF0D8" kracht={2} />
      <Grond kleur="#C8BCA8" />
      <Koepelkerk position={[0, 0, -26]} h={14} kleur="#E8E2D4" koepel="#8A9298" />
      {[-5, -3, 3, 5].map((x) => <Blok key={x} p={[x, 5, -18]} s={[1.0, 10, 1.0]} c="#E8E2D4" rough={1} />)}
      <Blok p={[0, 10.4, -18]} s={[12, 0.8, 1.4]} c="#E8E2D4" rough={1} />
      {Array.from({ length: 5 }, (_, i) => <Blok key={i} p={[0, 0.1 + i * 0.2, -10 - i * 0.8]} s={[14, 0.2, 0.8]} c="#DCD4C4" rough={1} />)}
      <Menigte n={10} z={-4} x0={-14} t={t} juich />
      <Menigte n={10} z={-4} x0={4} t={t + 1} juich />
      <Figuur kleding={CHARLES_UNIFORM} levend position={[1.0, 0, -0.8]} rotation={[0, -0.25, 0]} pose={{ mond: 'lach' }} />
      <group position={[-0.3, 0, -0.4]} rotation={[0, 0.25, 0]}>
        <Sleep lengte={5} />
        <Figuur {...DIANA(D_TROUW, { tiara: true })} position={[0, 0, 0]} pose={{ armR: omhoog(), mond: 'lach' }} />
      </group>
    </Scène>
  );
};

/** 5 — de fotografen. */
const S5 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={4} focus={[0, 1.9, 0]} scherpte={2.8} mist={['#D8D4CC', 18, 90]} teller={{ label: 'Photographers', waarde: 'everywhere', pil: 'the 1980s' }} tekst={[{ t: 'you become the most photographed woman on ' }, { t: 'earth', accent: true }]}>
      <Lucht boven="#9AAAC0" horizon="#E2DED6" />
      <Camera pos={[ease(f, 0, 110, -0.6, 0.1), ease(f, 0, 110, 2.3, 2.3), ease(f, 0, 110, 8.6, 7.6)]} kijk={[0, 2.15, 0]} fov={34} />
      <Daglicht zon={[6, 10, 8]} kleur="#F0F0EC" kracht={1.5} />
      <Grond kleur="#9A9690" />
      <group position={[0, 0, -8]}>
        {[-6, -1.8, 2.4, 6.6].map((x, i) => <Blok key={x} p={[x, 4, 0]} s={[4.4, 8, 3]} c={['#C8B8A0', '#B8A890', '#D2C2AA', '#BCAE98'][i]} rough={1} />)}
      </group>
      <Fotografen n={1} x0={-1.0} z={3.4} t={t} ry={Math.PI - 0.25} />
      <Fotografen n={1} x0={1.05} z={3.2} t={t + 1} ry={Math.PI + 0.25} />
      <Fotografen n={2} x0={-2.6} z={-1.5} t={t + 2} ry={0.5} />
      <Figuur {...DIANA(D_ROZE)} position={[0, 0, 0]} rotation={[0, 0.1, 0]} pose={{ mond: 'lach', hoofd: [0.15, 0, 0] }} />
    </Scène>
  );
};

/** 6 — met William en Harry in het pretpark. */
const S6 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={5} focus={[0, 1.4, 0]} scherpte={2.6} mist={['#E8E0D0', 20, 110]} teller={{ label: 'Sons', waarde: '2', pil: 'William 1982 · Harry 1984' }} tekst={[{ t: 'you take your boys on theme-park rides, like any ' }, { t: 'mum', accent: true }]}>
      <Lucht boven="#6E9ED2" horizon="#F2E6CC" />
      <Zon position={[25, 25, -140]} grootte={10} />
      <Camera pos={[ease(f, 0, 115, 1.8, 1.0), ease(f, 0, 115, 1.8, 1.9), ease(f, 0, 115, 7.4, 6.6)]} kijk={[0, 1.6, -1]} fov={34} />
      <Daglicht zon={[8, 12, 10]} kleur="#FFF0D8" kracht={2} />
      <Grond kleur="#7A9A4E" />
      <Reuzenrad position={[-3.5, 0, -11]} t={t} />
      {[3, 5.5].map((x, i) => <Blok key={x} p={[x, 1.4, -8 - i]} s={[2, 2.8, 2]} c={['#E8C24A', '#D8402A'][i]} />)}
      <Menigte n={8} z={-6} x0={1} t={t} />
      <Figuur kleding={WILLIAM} scale={0.6} levend position={[-0.9, 0, 0.4]} rotation={[0, 0.4, 0]} pose={{ mond: 'lach', armR: omhoog() }} />
      <Figuur kleding={HARRY} scale={0.52} levend position={[0.95, 0, 0.5]} rotation={[0, -0.4, 0]} pose={{ mond: 'lach' }} />
      <Figuur {...DIANA(D_GRIJS)} position={[0, 0, -0.3]} rotation={[0, 0.1, 0]} pose={{ mond: 'lach', armL: { schouder: [-0.5, 0, 0.3], elleboog: [0, 0] }, armR: { schouder: [-0.5, 0, -0.3], elleboog: [0, 0] } }} />
    </Scène>
  );
};

/** 7 — Middlesex Hospital, april 1987: de hand zonder handschoen (opener hook B). */
const S7 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={6} focus={[0.1, 1.5, 0]} scherpte={3} mist={['#E6ECEE', 14, 60]} teller={{ label: 'Year', waarde: '1987', pil: 'Middlesex Hospital, London' }} tekst={[{ t: "people think AIDS spreads by touch. you shake a patient's hand, " }, { t: 'no gloves', accent: true }]}>
      <Lucht boven="#E6ECEE" horizon="#F2F4F4" />
      <Camera pos={[ease(f, 0, 115, 0.5, 0.1), ease(f, 0, 115, 2.2, 2.1), ease(f, 0, 115, 7.4, 6.6)]} kijk={[0.05, 2.1, 0]} fov={34} />
      <Binnenlicht zon={[-2, 8, 6]} kleur="#F4F8FF" />
      <Kamer kleur="#E8EEF0" vloer="#C8CCC8" />
      <Bed position={[1.5, 0, -0.6]} rotation={[0, Math.PI / 2, 0]} />
      <Bed position={[-3.4, 0, -1.6]} rotation={[0, Math.PI / 2, 0]} />
      <Blok p={[2.6, 1.6, -2.84]} s={[1.2, 1.4, 0.04]} c="#9AC4E8" />
      <Figuur kleding={ARTS} levend position={[-1.9, 0, -1.8]} rotation={[0, 0.5, 0]} pose={{ mond: 'dicht' }} />
      <Figuur kleding={PATIËNT} levend position={[0.7, 0.15, 0]} rotation={[0, -0.75, 0]} pose={{ armL: wijs(1.15), mond: 'lach' }} />
      <Figuur {...DIANA(D_WIT)} position={[-0.6, 0, 0.05]} rotation={[0, 0.75, 0]} pose={{ armR: wijs(1.15), mond: 'lach' }} />
    </Scène>
  );
};

/** 8 — juni 1994: de zwarte jurk. */
const S8 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={7} focus={[0, 1.9, 0]} scherpte={2.8} mist={['#1A1820', 10, 50]} teller={{ label: 'June', waarde: '1994', pil: "the 'revenge dress'" }} tekst={[{ t: 'the night he admits his affair on TV, you step out in ' }, { t: 'black', accent: true }]}>
      <Lucht boven="#141420" horizon="#2A2838" />
      <Camera pos={[ease(f, 0, 115, 1.2, 0.5), ease(f, 0, 115, 2.2, 2.2), ease(f, 0, 115, 8.2, 7.2)]} kijk={[0, 2.2, 0]} fov={34} />
      <Nachtlicht />
      <pointLight position={[0, 3, 2]} intensity={6} distance={9} color="#FFE0B8" />
      <Grond kleur="#3A3A3E" />
      <group position={[0, 0, -5]}>
        <Blok p={[0, 3, 0]} s={[12, 6, 2]} c="#D8D0C0" rough={1} />
        <Blok p={[0, 1.4, 1.02]} s={[2, 2.8, 0.04]} c="#FFE2A8" emissive="#FFC070" />
      </group>
      <Fotografen n={3} x0={-4.4} z={1.4} t={t} ry={Math.PI - 0.6} />
      <Fotografen n={2} x0={2.8} z={1.6} t={t + 1.3} ry={Math.PI + 0.6} />
      <Figuur {...DIANA(D_ZWART)} position={[0, 0, 0]} rotation={[0, 0.1, 0]} pose={{ mond: 'lach' }} />
    </Scène>
  );
};

/** 9 — het BBC-interview, november 1995. */
const S9 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={8} focus={[0, 1.9, 0]} scherpte={3.4} mist={['#2A2420', 8, 30]} teller={{ label: 'Watching', waarde: '23 million', pil: 'BBC, November 1995' }} tekst={[{ t: 'on TV you say: "there were three of us in this marriage, so it was a bit ' }, { t: 'crowded"', accent: true }]}>
      <Lucht boven="#2A2420" horizon="#3A3028" />
      <Camera pos={[ease(f, 0, 115, 0.9, 0.4), ease(f, 0, 115, 2.3, 2.25), ease(f, 0, 115, 6.6, 5.8)]} kijk={[0, 2.35, 0]} fov={34} />
      <Binnenlicht zon={[-3, 6, 5]} kleur="#F2E4D0" />
      <pointLight position={[-1.6, 2.6, 1.8]} intensity={4} distance={7} color="#F4E8D8" />
      <Kamer kleur="#5A4A40" vloer="#2A2220" />
      <Blok p={[1.6, 1.4, -2.84]} s={[1.0, 1.8, 0.04]} c="#8A7A6A" />
      <group position={[1.6, 0, 1.2]} rotation={[0, -0.6, 0]}>
        {[-0.3, 0.3].map((x) => <Blok key={x} p={[x, 0.7, 0]} s={[0.05, 1.4, 0.05]} r={[0, 0, x * 0.4]} c="#2A2A2A" />)}
        <Blok p={[0, 1.5, 0]} s={[0.4, 0.4, 0.7]} c="#1A1A1E" />
        <Blok p={[0, 1.5, -0.42]} s={[0.24, 0.24, 0.2]} c="#2A2A30" metal={0.4} />
      </group>
      <Figuur {...DIANA(D_BLAUW)} position={[-0.2, 0, 0]} rotation={[0, 0.3, 0]} pose={{ wenk: -0.4, hoofd: [0.12, 0, 0] }} />
    </Scène>
  );
};

/** 10 — de veiling, juni 1997: 79 jurken voor het goede doel. */
const S10 = () => {
  const f = useCurrentFrame();
  const m = lin(f, 6, 90, 0, 3.25).toFixed(2);
  return (
    <Scène nr={9} focus={[0, 1.8, 0]} scherpte={3} mist={['#E8D8C0', 14, 70]} teller={{ label: 'For charity', waarde: `$${m}M`, pil: '79 dresses, Christie’s 1997' }} tekst={[{ t: 'after the divorce, you auction your dresses. the millions go to ' }, { t: 'charity', accent: true }]}>
      <Lucht boven="#E8D8C0" horizon="#F2E6D2" />
      <Camera pos={[ease(f, 0, 110, 1.6, 0.8), ease(f, 0, 110, 2.1, 2.0), ease(f, 0, 110, 7.6, 6.8)]} kijk={[0, 1.8, -1]} fov={34} />
      <Binnenlicht zon={[-4, 8, 6]} kleur="#FFE8CC" />
      <Kamer kleur="#C8B89A" vloer="#6A4A34" />
      {['#2E5AA8', '#D8607A', '#141216', '#F6F1E6', '#8A2A3A', '#E8C24A', '#3E7A5A'].map((k, i) => <Paspop key={i} position={[-4.2 + i * 1.4, 0, -2.0 - (i % 2) * 0.4]} kleur={k} />)}
      <Figuur {...DIANA(D_GRIJS)} position={[0.4, 0, 0.4]} rotation={[0, -0.3, 0]} pose={{ armR: wijs(0.8), mond: 'lach' }} />
    </Scène>
  );
};

/** 11 — het mijnenveld, Angola, januari 1997. */
const S11 = () => {
  const f = useCurrentFrame();
  const z = lin(f, 0, 110, 0.6, -0.6);
  return (
    <Scène nr={10} focus={[0, 1.8, z]} scherpte={2.6} mist={['#E8C8A0', 20, 110]} teller={{ label: 'Angola', waarde: '1997', pil: 'a minefield, Huambo' }} tekst={[{ t: 'you walk through a minefield, so the world finally ' }, { t: 'looks', accent: true }]}>
      <Lucht boven="#7AA4D4" horizon="#F2DCB8" />
      <Zon position={[20, 30, -140]} grootte={11} kleur="#FFF0C8" />
      <Camera pos={[ease(f, 0, 110, 2.0, 1.2), ease(f, 0, 110, 2.0, 1.9), ease(f, 0, 110, 7.4, 6.2)]} kijk={[0, 1.6, z - 1]} fov={34} />
      <Daglicht zon={[10, 14, 8]} kleur="#FFE8C0" kracht={2.2} />
      <Grond kleur="#B0643A" />
      <Heuvels kleur="#8A6A4A" z={-50} />
      {Array.from({ length: 14 }, (_, i) => <Blok key={i} p={[i % 2 ? 0.9 : -0.9, 0.25, 2 - Math.floor(i / 2) * 1.6]} s={[0.05, 0.5, 0.05]} c={i % 4 < 2 ? '#C8202A' : '#F2F0EA'} />)}
      <MijnBord position={[-2.4, 0, -1.6]} rotation={[0, 0.4, 0]} />
      <MijnBord position={[2.8, 0, -4]} rotation={[0, -0.5, 0]} />
      {[-6, 5, 8].map((x, i) => <Blok key={x} p={[x, 0.6, -8 - i * 2]} s={[1.4, 1.2, 1.4]} c="#5A7A3A" />)}
      <Figuur kleding={ONTMIJNER} levend position={[1.8, 0, -1.4]} rotation={[0, -0.5, 0]} pose={{ armR: wijs(1.0) }} />
      <Figuur {...DIANA(D_MIJN, { vizier: true })} position={[0, 0, z]} rotation={[0, 0.15, 0]} pose={{ wenk: 0.2 }} />
    </Scène>
  );
};

/** 12 — 31 augustus 1997: kaarsen bij het hek, geen ongeluk in beeld. */
const S12 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <Scène nr={11} focus={[0, 0.8, -3]} scherpte={2.4} mist={['#141420', 8, 40]} teller={{ label: 'Age', waarde: '36', pil: '31 August 1997' }} tekst={[{ t: 'a car crash in Paris. you die at ' }, { t: '36', accent: true }]}>
      <Lucht boven="#0E1020" horizon="#1E2030" />
      <Camera pos={[ease(f, 0, 110, 1.0, 0.4), ease(f, 0, 110, 1.2, 1.1), ease(f, 0, 110, 4.4, 3.6)]} kijk={[0, 0.8, -3.5]} fov={34} />
      <Nachtlicht />
      <Grond kleur="#2A2A2E" />
      <Hek z={-4.2} />
      <Bloemen z0={-4} diep={1.6} n={120} />
      {Array.from({ length: 16 }, (_, i) => <Kaars key={i} position={[-3.4 + i * 0.45, 0.2, -2.2 - (i % 3) * 0.3]} t={t} />)}
      <pointLight position={[0, 0.8, -1.8]} intensity={4} distance={6} color="#FFB060" />
    </Scène>
  );
};

/** 13 — de bloemenzee bij Kensington Palace. */
const S13 = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const n = Math.round(lin(f, 6, 90, 0, 1000000) / 1000) * 1000;
  return (
    <Scène nr={12} focus={[0, 1.0, -2]} scherpte={2.2} mist={['#D8D4CC', 18, 100]} teller={{ label: 'Bouquets', waarde: n.toLocaleString('en-US'), pil: 'Kensington Palace, September 1997' }} tekst={[{ t: 'outside your home, people leave about a million ' }, { t: 'bouquets', accent: true }]}>
      <Lucht boven="#9AAAC0" horizon="#E6E2D8" />
      <Camera pos={[ease(f, 0, 115, 3.4, 2.4), ease(f, 0, 115, 2.6, 2.4), ease(f, 0, 115, 6.8, 6.0)]} kijk={[0, 0.8, -3]} fov={34} />
      <Daglicht zon={[-6, 10, 8]} kleur="#F2F0EA" kracht={1.5} />
      <Grond kleur="#6E8A4A" />
      <group position={[0, 0, -16]}>
        <Blok p={[0, 4, 0]} s={[22, 8, 4]} c="#B86A4A" rough={1} />
        {[-8, -4, 0, 4, 8].map((x) => <Blok key={x} p={[x, 4, 2.02]} s={[1.2, 2.2, 0.04]} c="#3A4A5A" />)}
      </group>
      <Hek z={-4.2} x0={-12} n={50} />
      <Bloemen z0={-4} diep={4} x0={-12} breed={24} n={900} />
      <Menigte n={5} z={-1.6} x0={-9.5} t={t} />
    </Scène>
  );
};

/** 14 — het slot: het verbod op landmijnen. */
const S14 = () => {
  const f = useCurrentFrame();
  return (
    <Scène nr={13} focus={[0, 1.8, -1]} scherpte={2.2} mist={['#E8B888', 30, 160]} teller={{ label: 'Landmines banned', waarde: '122 countries', pil: 'December 1997' }} tekst={[{ t: 'months later, 122 countries ban landmines. you never became queen. you became the ' }, { t: "people's princess", accent: true }]}>
      <Lucht boven="#4E6AA0" horizon="#F2B47A" onder="#3A2A1C" />
      <Zon position={[0, 8, -150]} grootte={18} kleur="#FFC888" />
      <Camera pos={[ease(f, 0, 210, 3.2, 2.0), ease(f, 0, 210, 2.0, 2.3), ease(f, 0, 210, 9.0, 7.6)]} kijk={[0, 1.8, -1]} fov={36} />
      <Avondlicht />
      <hemisphereLight args={['#FFD8B0', '#3A2A20', 0.6]} />
      <Grond kleur="#7A8A3E" />
      <Heuvels kleur="#6A6A3A" z={-50} />
      <group position={[-2.6, 0, -1.6]} rotation={[0, 0, 1.45]}>
        <MijnBord position={[0, 0, 0]} />
      </group>
      <Figuur kleding={ANGOLA_KIND} scale={0.5} levend position={[-1.0, 0, 0.3]} rotation={[0, 0.4, 0]} pose={{ mond: 'lach' }} />
      <Figuur kleding={{ ...ANGOLA_KIND, tuniek: '#3E8A6A' }} scale={0.46} levend position={[1.1, 0, 0.2]} rotation={[0, -0.4, 0]} pose={{ mond: 'lach', armR: omhoog() }} />
      <Figuur {...DIANA(D_MIJN)} position={[0, 0, -0.6]} rotation={[0, 0.1, 0]} pose={{ mond: 'lach' }} />
    </Scène>
  );
};

/** Omslagen per hook: A = de bruiloft, B = de handdruk, C = het aanzoek met de ring. */
export const OmslagDianaScène = ({ hook = 'A' }: { hook?: Hook }) => {
  if (hook === 'B')
    return (
      <>
        <fog attach="fog" args={['#E6ECEE', 14, 60]} />
        <Lucht boven="#E6ECEE" horizon="#F2F4F4" />
        <Camera pos={[0.1, 2.1, 5.4]} kijk={[0.05, 1.95, 0]} fov={36} />
        <Binnenlicht zon={[-2, 8, 6]} kleur="#F4F8FF" />
        <pointLight position={[0, 2.6, 2]} intensity={4} distance={7} color="#FFF4E8" />
        <Kamer kleur="#E8EEF0" vloer="#C8CCC8" />
        <Bed position={[1.5, 0, -0.6]} rotation={[0, Math.PI / 2, 0]} />
        <Figuur kleding={PATIËNT} position={[0.7, 0.15, 0]} rotation={[0, -0.75, 0]} pose={{ armL: wijs(1.15), mond: 'lach' }} />
        <Figuur {...DIANA(D_WIT)} levend={false} position={[-0.6, 0, 0.05]} rotation={[0, 0.75, 0]} pose={{ armR: wijs(1.15), mond: 'lach' }} />
      </>
    );
  if (hook === 'C')
    return (
      <>
        <fog attach="fog" args={['#3A2A20', 10, 40]} />
        <Lucht boven="#2A2018" horizon="#4A3626" />
        <Camera pos={[0.2, 2.1, 4.6]} kijk={[-0.3, 2.05, 0]} fov={36} />
        <Binnenlicht zon={[-3, 7, 5]} kleur="#FFDDB0" />
        <pointLight position={[0, 2.6, 2]} intensity={6} distance={8} color="#FFD0A0" />
        <Kamer kleur="#7A2E3A" vloer="#3A2A20" />
        <Figuur kleding={CHARLES} position={[0.9, 0, -0.6]} rotation={[0, -0.7, 0]} />
        <Figuur {...DIANA(D_BLAUW)} levend={false} position={[-0.4, 0, 0]} rotation={[0, 0.3, 0]} pose={{ armR: { schouder: [-1.7, 0, -0.2], elleboog: [0, -0.4] }, mond: 'lach' }} inHand={<group><Blok p={[0, -0.02, 0.06]} s={[0.12, 0.12, 0.07]} c="#1E3A9A" metal={0.3} rough={0.15} /><Blok p={[0, -0.02, 0.03]} s={[0.14, 0.14, 0.02]} c="#E8E8F0" metal={0.7} rough={0.2} /></group>} />
      </>
    );
  return (
    <>
      <fog attach="fog" args={['#E8DCC8', 25, 140]} />
      <Lucht boven="#6E9ED2" horizon="#F2E6D0" />
      <Zon position={[-20, 20, -140]} grootte={12} />
      <Camera pos={[0.6, 2.3, 6.0]} kijk={[0, 2.25, 0]} fov={36} />
      <Daglicht zon={[-6, 12, 10]} kleur="#FFF0D8" kracht={2.2} />
      <Grond kleur="#C8BCA8" />
      <Koepelkerk position={[0, 0, -26]} h={14} kleur="#E8E2D4" koepel="#8A9298" />
      <Menigte n={10} z={-5} x0={-14} juich />
      <Menigte n={10} z={-5} x0={4} t={1} juich />
      <Sleep lengte={5} />
      <Figuur {...DIANA(D_TROUW, { tiara: true })} levend={false} position={[0, 0, 0]} rotation={[0, 0.2, 0]} pose={{ armR: omhoog(), mond: 'lach' }} />
    </>
  );
};

/* ================= montage ================= */

const SCÈNES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
const DUUR = [140, 110, 120, 120, 110, 115, 115, 115, 115, 110, 110, 110, 115, 210];
/** Trial-reel-hooks: A = kleuterklas → wereldbruiloft (contrast), B = de hand zonder handschoen (top), C = 13 ontmoetingen (verkeerde verwachting). */
export const DIANA_HOOKS: HookPlan = { B: 6, C: 2 };
const HOOK_OPENER: Record<'B' | 'C', { scène: number; tekst: Deel[]; teller?: TellerDef }> = {
  B: { scène: 6, tekst: [{ t: 'Everyone is afraid to touch an AIDS patient. You take his hand. ' }, { t: 'No gloves.', accent: true }], teller: { label: 'Year', waarde: '1987', pil: 'Middlesex Hospital, London' } },
  C: { scène: 2, tekst: [{ t: "You're 19. You've met him 13 times. Now he wants you to be the next " }, { t: 'queen.', accent: true }], teller: { label: 'Age', waarde: '19', pil: 'February 1981' } },
};
export const DIANA_DUUR = DUUR.reduce((a, b) => a + b, 0);
if (DIANA_DUUR > MAX_SHORT_FRAMES) throw new Error(`DIANA_DUUR is ${DIANA_DUUR} frames, max ${MAX_SHORT_FRAMES} (58 s)`);
const AFSLUITER_VANAF = DIANA_DUUR - 90;

type Klank = { s: number; bij?: number; src: string; vol: number; lus?: boolean };
const sfx = (n: string) => staticFile(`watals-sfx/${n}.wav`);
const KLANKEN: Klank[] = [
  { s: 0, bij: 6, src: 'glans', vol: 0.12 },
  { s: 1, src: 'wind', vol: 0.05, lus: true },
  { s: 2, src: 'vuur', vol: 0.03, lus: true },
  { s: 2, bij: 50, src: 'munt', vol: 0.14 },
  { s: 3, src: 'menigte', vol: 0.14, lus: true },
  { s: 3, bij: 8, src: 'glans', vol: 0.14 },
  { s: 4, src: 'menigte', vol: 0.06, lus: true },
  { s: 4, bij: 30, src: 'tik', vol: 0.16 },
  { s: 4, bij: 60, src: 'tik', vol: 0.14 },
  { s: 5, src: 'menigte', vol: 0.06, lus: true },
  { s: 6, bij: 60, src: 'glans', vol: 0.12 },
  { s: 7, src: 'menigte', vol: 0.05, lus: true },
  { s: 7, bij: 20, src: 'tik', vol: 0.16 },
  { s: 8, bij: 70, src: 'val', vol: 0.12 },
  { s: 9, bij: 70, src: 'tik', vol: 0.18 },
  { s: 10, src: 'wind', vol: 0.1, lus: true },
  { s: 11, src: 'vuur', vol: 0.04, lus: true },
  { s: 11, bij: 40, src: 'val', vol: 0.14 },
  { s: 12, src: 'wind', vol: 0.06, lus: true },
  { s: 13, src: 'wind', vol: 0.06, lus: true },
  { s: 13, bij: 6, src: 'glans', vol: 0.12 },
];

export const WatAlsDiana = ({ muziek = true, muziekVanaf = 14, hook = 'A' }: { muziek?: boolean; muziekVanaf?: number; hook?: Hook }) => {
  const VOLGORDE = hookVolgorde(SCÈNES.length, DIANA_HOOKS, hook);
  const STARTS = startsVoor(DUUR, VOLGORDE);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {SCÈNES.map((C, i) => (
        <Sequence key={i} from={STARTS[i]} durationInFrames={DUUR[i]}>
          <OpenerCtx.Provider value={i === VOLGORDE[0] ? hook : null}>
            <C />
          </OpenerCtx.Provider>
        </Sequence>
      ))}
      <Sequence from={AFSLUITER_VANAF}>
        <Afsluiter />
        <Audio src={sfx('afsluiter')} volume={0.22} />
      </Sequence>
      <Watermerk />
      {knippen(STARTS).map((st, i) => (
        <Sequence key={`w${i}`} from={st - 12} durationInFrames={24}>
          <Audio src={sfx('whoosh')} volume={0.1} />
        </Sequence>
      ))}
      {KLANKEN.map((k, i) => {
        const van = STARTS[k.s] + (k.bij ?? 0);
        const lengte = k.lus ? DUUR[k.s] : Math.min(60, DUUR[k.s] - (k.bij ?? 0));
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
          volume={(fr) => interpolate(fr, [0, 10, DIANA_DUUR - 45, DIANA_DUUR], [0, 0.9, 0.9, 0], { extrapolateRight: 'clamp' })}
        />
      )}
    </AbsoluteFill>
  );
};
