import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Platform, StyleSheet, View } from 'react-native';

import { AnimatedPressable } from '@/components/animated-pressable';
import { PersoonKaart, type PersoonKaartInhoud } from '@/components/persoon-kaart';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { getTijdperk } from '@/constants/tijdperken';
import type { Verhaal } from '@/constants/types';
import { getHomeEvents, isEvent } from '@/content/queries';
import { getVerhaal, verhalen } from '@/content/verhalen';
import { useTheme } from '@/hooks/use-theme';
import { useVertaling } from '@/hooks/use-vertaling';
import { useCharacterUnlockStore } from '@/store/character-unlock-store';
import { useZijhoofdstukStore } from '@/store/zijhoofdstuk-store';

/**
 * De onderdelen van Home in het geschiedenisboek (pilot "French Revolution", 2026-12-07): de grote
 * "Continue your journey"-kaart, "Event of the week", het raster "Great events" en de ronde portretten
 * "People you have met". De trivia-kaart en de streak zijn de bestaande componenten.
 *
 * Tekst op een beeld staat wit op een donkere sluier (zoals `ReisKaart`), dus niet themakleur: die zou
 * in het lichte thema onleesbaar zijn op een donker beeld.
 */
const OP_BEELD = '#FFFFFF';
const OP_BEELD_ZACHT = 'rgba(255, 255, 255, 0.85)';

const openVerhaal = (router: ReturnType<typeof useRouter>, id: string) =>
  router.push({ pathname: '/verhaal/[id]', params: { id } });

function beeldVan(verhaal: Verhaal, hoofdstukIndex = 0): ImageSourcePropType | undefined {
  return verhaal.afbeelding ?? verhaal.chapters[Math.min(hoofdstukIndex, verhaal.chapters.length - 1)]?.afbeelding;
}

/** (1) Grote kaart: titel, "Chapter 3 of 8: ..." en de knop. */
export function DoorgaanKaart({ verhaal, afgerond, begonnen }: { verhaal: Verhaal; afgerond: number; begonnen: boolean }) {
  const theme = useTheme();
  const router = useRouter();
  const { t, v } = useVertaling();
  const totaal = verhaal.chapters.length;
  const volgend = verhaal.chapters[Math.min(afgerond, totaal - 1)];
  // Het scènebeeld van het hoofdstuk waar je verder gaat; zonder scène de omslag.
  const beeld = volgend?.afbeelding ?? beeldVan(verhaal);

  return (
    <AnimatedPressable
      onPress={() => openVerhaal(router, verhaal.id)}
      accessibilityRole="button"
      style={[styles.groot, { backgroundColor: theme.backgroundElement }]}>
      {beeld ? <Image source={beeld} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} /> : null}
      <View style={[StyleSheet.absoluteFill, styles.sluier]} />
      <View style={styles.grootInhoud}>
        <ThemedText type="caption" style={styles.kop}>
          {begonnen ? t((s) => s.boek.doorgaanKop) : t((s) => s.boek.startKop)}
        </ThemedText>
        <ThemedText type="title" style={{ color: OP_BEELD }}>
          {v(verhaal.titel)}
        </ThemedText>
        <ThemedText type="small" style={{ color: OP_BEELD_ZACHT }}>
          {volgend ? t((s) => s.boek.hoofdstukMet)(volgend.id, totaal, v(volgend.titel)) : ''}
        </ThemedText>
        {begonnen ? (
          <View style={styles.balk}>
            <View style={[styles.balkVulling, { width: `${(afgerond / totaal) * 100}%` }]} />
          </View>
        ) : null}
        <View style={[styles.knop, { backgroundColor: theme.accent }]}>
          <ThemedText type="smallBold" style={{ color: OP_BEELD }}>
            {begonnen ? t((s) => s.boek.doorgaanKnop) : t((s) => s.boek.startKnop)}
          </ThemedText>
        </View>
      </View>
    </AnimatedPressable>
  );
}

/** (2) Event of the week: kleine kaart met beeld, titel en één regel. */
export function WeekEventKaart({ verhaal }: { verhaal: Verhaal }) {
  const theme = useTheme();
  const router = useRouter();
  const { t, v } = useVertaling();
  const kleur = getTijdperk(verhaal.tijdperkId)?.kleur ?? theme.accent;
  const beeld = beeldVan(verhaal);

  return (
    <AnimatedPressable
      onPress={() => openVerhaal(router, verhaal.id)}
      accessibilityRole="button"
      style={[styles.klein, { backgroundColor: theme.backgroundElement }]}>
      <View style={[styles.kleinBeeld, { backgroundColor: verhaal.portretKleur }]}>
        {beeld ? <Image source={beeld} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
      </View>
      <View style={styles.kleinTekst}>
        <ThemedText type="caption" style={{ color: kleur }}>
          {t((s) => s.boek.weekKop)}
        </ThemedText>
        <ThemedText type="bodyBold" numberOfLines={1}>
          {v(verhaal.titel)}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
          {v(verhaal.ondertitel)}
        </ThemedText>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
    </AnimatedPressable>
  );
}

/** (4) Great events: raster van twee kolommen met beeld, titel en tijdperk, plus "All". */
export function GroteEventsRaster({ aantal = 4 }: { aantal?: number }) {
  const router = useRouter();
  const theme = useTheme();
  const { t, v } = useVertaling();
  const events = getHomeEvents().slice(0, aantal);
  if (events.length === 0) return null;

  return (
    <View style={styles.sectie}>
      <View style={styles.sectieKop}>
        <ThemedText type="title">{t((s) => s.boek.groteEventsKop)}</ThemedText>
        <AnimatedPressable onPress={() => router.push('/explore')} hitSlop={8} accessibilityRole="button">
          <ThemedText type="link" themeColor="accent">
            {t((s) => s.boek.alle)}
          </ThemedText>
        </AnimatedPressable>
      </View>
      <View style={styles.raster}>
        {events.map((verhaal) => {
          const beeld = beeldVan(verhaal);
          const tijdperk = getTijdperk(verhaal.tijdperkId);
          return (
            <AnimatedPressable
              key={verhaal.id}
              onPress={() => openVerhaal(router, verhaal.id)}
              accessibilityRole="button"
              style={[styles.rasterVak, { backgroundColor: theme.backgroundElement }]}>
              <View style={[styles.rasterBeeld, { backgroundColor: verhaal.portretKleur }]}>
                {beeld ? <Image source={beeld} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
              </View>
              <View style={styles.rasterTekst}>
                <ThemedText type="smallBold" numberOfLines={2}>
                  {v(verhaal.titel)}
                </ThemedText>
                <ThemedText type="caption" themeColor="textSecondary" numberOfLines={1}>
                  {tijdperk ? v(tijdperk.titel) : ''}
                </ThemedText>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>
    </View>
  );
}

type Persoon = { sleutel: string; op: number; kaart: PersoonKaartInhoud };

/** Ruim genoeg voor de sluitanimatie van een `Modal` op iOS (zie `PersoonKaart`). */
const IOS_SLUITTIJD_MS = 800;

/**
 * (5) People you have met: ronde portretten, vier naast elkaar. Ontmoet = het personage ontgrendeld
 * (verhaal uitgelezen) óf het korte zijhoofdstuk over die persoon gelezen. Een persoon staat één keer.
 * Tikken opent het kleine kaartje (`PersoonKaart`), niet meteen het hele verhaal.
 */
export function OntmoetPersonen({ max = 8 }: { max?: number }) {
  const router = useRouter();
  const theme = useTheme();
  const { t } = useVertaling();
  const ontgrendeld = useCharacterUnlockStore((s) => s.unlockedCharacters);
  const zijGelezen = useZijhoofdstukStore((s) => s.gelezen);
  const [open, setOpen] = useState<PersoonKaartInhoud | null>(null);

  const lijst = new Map<string, Persoon>();
  for (const rij of ontgrendeld) {
    const verhaal = getVerhaal(rij.verhaalId);
    if (!verhaal || isEvent(verhaal)) continue;
    lijst.set(verhaal.id, {
      sleutel: verhaal.id,
      op: rij.unlockedAt,
      // Zonder eigen kaartje: de ondertitel en de teaser van het verhaal.
      kaart: {
        naam: verhaal.personage.naam,
        afbeelding: verhaal.afbeelding,
        kleur: verhaal.portretKleur,
        rol: verhaal.ondertitel,
        tekst: verhaal.teaser,
        verhaalId: verhaal.id,
      },
    });
  }
  for (const event of verhalen) {
    for (const zij of event.zijhoofdstukken ?? []) {
      const op = zijGelezen[`${event.id}#${zij.id}`];
      if (op === undefined) continue;
      const sleutel = zij.persoon.verhaalId ?? `${event.id}#${zij.id}`;
      const eigen = zij.persoon.kaart;
      const bestaand = lijst.get(sleutel);
      if (bestaand) {
        // Al ontmoet via het uitgelezen verhaal: een eigen kaartje gaat voor de teaser.
        if (eigen) bestaand.kaart = { ...bestaand.kaart, rol: eigen.rol, tekst: eigen.tekst, citaat: eigen.citaat };
        continue;
      }
      const volledig = zij.persoon.verhaalId ? getVerhaal(zij.persoon.verhaalId) : undefined;
      lijst.set(sleutel, {
        sleutel,
        op,
        kaart: {
          naam: zij.persoon.naam,
          afbeelding: zij.persoon.afbeelding,
          kleur: event.portretKleur,
          rol: eigen?.rol ?? volledig?.ondertitel ?? zij.titel,
          tekst: eigen?.tekst ?? volledig?.teaser ?? event.ondertitel,
          citaat: eigen?.citaat,
          verhaalId: zij.persoon.verhaalId,
        },
      });
    }
  }
  const personen = [...lijst.values()].sort((a, b) => b.op - a.op).slice(0, max);

  // Eerst sluiten, dan navigeren; op iOS wachten tot de sluitanimatie klaar is.
  function openVolledig(verhaalId: string) {
    setOpen(null);
    if (Platform.OS === 'ios') setTimeout(() => openVerhaal(router, verhaalId), IOS_SLUITTIJD_MS);
    else openVerhaal(router, verhaalId);
  }

  return (
    <View style={styles.sectie}>
      <View style={styles.sectieKop}>
        <ThemedText type="title">{t((s) => s.boek.personenKop)}</ThemedText>
      </View>
      {personen.length === 0 ? (
        <ThemedText themeColor="textSecondary" style={styles.leeg}>
          {t((s) => s.boek.personenLeeg)}
        </ThemedText>
      ) : (
        <View style={styles.personen}>
          {personen.map((p) => (
            <AnimatedPressable
              key={p.sleutel}
              onPress={() => setOpen(p.kaart)}
              accessibilityRole="button"
              accessibilityLabel={p.kaart.naam}
              style={styles.persoon}>
              <View style={[styles.rond, { backgroundColor: p.kaart.kleur, borderColor: theme.accent }]}>
                {p.kaart.afbeelding ? <Image source={p.kaart.afbeelding} style={styles.rondBeeld} contentFit="cover" /> : null}
              </View>
              <ThemedText type="caption" numberOfLines={2} style={styles.persoonNaam}>
                {p.kaart.naam}
              </ThemedText>
            </AnimatedPressable>
          ))}
        </View>
      )}
      <PersoonKaart inhoud={open} onSluit={() => setOpen(null)} onOpenVerhaal={openVolledig} />
    </View>
  );
}

const styles = StyleSheet.create({
  groot: { marginHorizontal: Spacing.four, minHeight: 260, borderRadius: Radii.card, overflow: 'hidden' },
  sluier: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  grootInhoud: { flex: 1, justifyContent: 'flex-end', padding: Spacing.four, gap: Spacing.two },
  kop: { color: OP_BEELD, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 1 },
  balk: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255, 255, 255, 0.3)', overflow: 'hidden' },
  balkVulling: { height: '100%', borderRadius: 3, backgroundColor: OP_BEELD },
  knop: { alignSelf: 'flex-start', paddingHorizontal: Spacing.four, paddingVertical: Spacing.two, borderRadius: Radii.button, marginTop: Spacing.one },
  klein: {
    marginHorizontal: Spacing.four,
    borderRadius: Radii.card,
    padding: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  kleinBeeld: { width: 96, height: 72, borderRadius: Radii.button, overflow: 'hidden' },
  kleinTekst: { flex: 1, gap: 2 },
  sectie: { gap: Spacing.three },
  sectieKop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.four },
  raster: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.four, gap: Spacing.three },
  // Twee kolommen: elk vak is net iets minder dan de helft, de `gap` doet de rest.
  rasterVak: { width: '47.5%', flexGrow: 1, borderRadius: Radii.card, overflow: 'hidden' },
  rasterBeeld: { width: '100%', aspectRatio: 16 / 10 },
  rasterTekst: { padding: Spacing.two, gap: 2 },
  leeg: { paddingHorizontal: Spacing.four },
  personen: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.three, rowGap: Spacing.three },
  persoon: { width: '25%', alignItems: 'center', gap: Spacing.one, paddingHorizontal: Spacing.one },
  rond: { width: 64, height: 64, borderRadius: 32, overflow: 'hidden', borderWidth: 2 },
  rondBeeld: { width: '100%', height: '100%' },
  persoonNaam: { textAlign: 'center' },
});
