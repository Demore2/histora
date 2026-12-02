import { createContext, useContext, type ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * "Variant" voor trial B (2 dec 2026): IG zag Genghis B als kopie van A omdat de video's op de hook na identiek waren.
 * Een variant maakt de hele render merkbaar anders, zonder het verhaal of de hooktekst te veranderen:
 *   - kleur: 'warm' | 'koel' = kleurcorrectie over het 3D-beeld (HUD en tekst blijven zuiver),
 *   - zoom: 1.05 = 5% ingezoomd op het 3D-beeld (HUD blijft op zijn plek, dus binnen de safe area),
 *   - tempo: 1.03 = elke scène 3% korter (geen versnelde stem nodig: er is geen stem),
 *   - sfxVerschuif: alle geluidjes zoveel frames later, zodat de geluidsspoor niet gelijk loopt met A,
 *   - muziekVanaf: startpunt (s) van het nummer als `muziek` aan staat (trials: muziek gaat er in de IG-app op,
 *     kies daar dan een ander fragment dan bij A, minstens 4 maten verder).
 * Gebruik: geef de what-if een `variant`-prop, wikkel elke ThreeCanvas in <VariantLaag> en schaal DUUR met `tempoDuur`.
 * Zonder variant verandert er niets (A en alle oude video's blijven identiek).
 */
export type Variant = {
  kleur?: 'warm' | 'koel';
  zoom?: number;
  tempo?: number;
  sfxVerschuif?: number;
  muziekVanaf?: number;
};

/** Vaste instellingen voor de tweede trial van een persoon; elk nieuw tweetal kan deze nemen. */
export const VARIANT_B: Variant = { kleur: 'warm', zoom: 1.05, tempo: 1.03, sfxVerschuif: 7, muziekVanaf: 22 };

const FILTERS = {
  warm: 'sepia(0.22) saturate(1.18) hue-rotate(-8deg) brightness(1.04) contrast(1.04)',
  koel: 'saturate(0.92) hue-rotate(14deg) brightness(0.98) contrast(1.05)',
} as const;

export const VariantContext = createContext<Variant | undefined>(undefined);

/** Zet de variant voor alles eronder (de montage). */
export const VariantProvider = ({ variant, children }: { variant?: Variant; children: ReactNode }) => (
  <VariantContext.Provider value={variant}>{children}</VariantContext.Provider>
);

/** Wikkel om de ThreeCanvas van een scène: kleur en zoom alleen op het beeld, niet op de tekst. */
export const VariantLaag = ({ children }: { children: ReactNode }) => {
  const v = useContext(VariantContext);
  if (!v || (!v.kleur && !v.zoom)) return <>{children}</>;
  return (
    <AbsoluteFill style={{ filter: v.kleur ? FILTERS[v.kleur] : undefined, transform: v.zoom ? `scale(${v.zoom})` : undefined, transformOrigin: '50% 50%' }}>
      {children}
    </AbsoluteFill>
  );
};

/** Scènelengtes onder een tempo (1.03 = 3% sneller). Minimaal 40 frames per scène. */
export const tempoDuur = (duur: number[], tempo = 1) => (tempo === 1 ? duur : duur.map((d) => Math.max(40, Math.round(d / tempo))));
