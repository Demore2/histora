import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimatedPressable } from '@/components/animated-pressable';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MAX_LEESBREEDTE, Radii, Spacing, withAlpha } from '@/constants/theme';
import { getTijdperk } from '@/constants/tijdperken';
import type { Verhaal } from '@/constants/types';
import { berekenLeestijdMinuten } from '@/content/leestijd';
import { useStoryProgress } from '@/hooks/use-story-progress';
import { useTheme } from '@/hooks/use-theme';
import { useVertaling } from '@/hooks/use-vertaling';
import { useZijhoofdstukStore } from '@/store/zijhoofdstuk-store';

/**
 * De eventpagina van het geschiedenisboek (pilot "French Revolution", 2026-12-07), in plaats van de
 * routekaart van `chapters.tsx` voor events met `zijhoofdstukken`: groot beeld met titel en jaren, een
 * beschrijving (`teaser`), de genummerde hoofdstukken met een vinkje, de korte zijhoofdstukken
 * ingesprongen met een rond portret, en onderaan "Start chapter 1" / "Continue with chapter N".
 *
 * De poorten (daglimiet, offline) en de vensters blijven in `chapters.tsx`; dit scherm krijgt alleen
 * de tik-handlers. Hoofdstukken gaan open zoals altijd (het vorige moet gelezen zijn); een zijhoofdstuk
 * opent zodra het hoofdstuk ervoor gelezen is en is nooit nodig om verder te mogen.
 */
const OP_BEELD = '#FFFFFF';

export function GebeurtenisOverzicht({
  verhaal,
  onTerug,
  onHoofdstuk,
  onZij,
}: {
  verhaal: Verhaal;
  onTerug: () => void;
  onHoofdstuk: (id: number) => void;
  onZij: (id: number) => void;
}) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t, v, periode } = useVertaling();
  const progress = useStoryProgress(verhaal.id, verhaal.chapters.length);
  const zijGelezen = useZijhoofdstukStore((s) => s.gelezen);
  const kleur = getTijdperk(verhaal.tijdperkId)?.kleur ?? theme.accent;

  const volgendId = verhaal.chapters.find((c) => progress.isChapterUnlocked(c.id) && !progress.isChapterCompleted(c.id))?.id;
  const knop =
    volgendId === undefined
      ? t((s) => s.hoofdstuk.routeKlaar)
      : progress.completedChapters.length === 0
        ? t((s) => s.boek.startHoofdstuk)(volgendId)
        : t((s) => s.boek.verderHoofdstuk)(volgendId);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          {verhaal.afbeelding ? <Image source={verhaal.afbeelding} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
          <View style={[StyleSheet.absoluteFill, styles.sluier]} />
          <AnimatedPressable
            onPress={onTerug}
            accessibilityRole="button"
            accessibilityLabel={t((s) => s.tabs.ontdek)}
            hitSlop={8}
            style={[styles.terug, { top: insets.top + Spacing.two, backgroundColor: withAlpha(theme.background, 0.85) }]}>
            <Ionicons name="chevron-back" size={18} color={theme.text} />
            <ThemedText type="smallBold">{t((s) => s.tabs.ontdek)}</ThemedText>
          </AnimatedPressable>
          <View style={styles.heroTekst}>
            <ThemedText type="display" style={{ color: OP_BEELD }}>
              {v(verhaal.titel)}
            </ThemedText>
            <ThemedText type="smallBold" style={{ color: OP_BEELD }}>
              {periode(verhaal.periodeLabel)}
            </ThemedText>
          </View>
        </View>

        <View style={styles.inhoud}>
          <ThemedText>{v(verhaal.teaser)}</ThemedText>

          <ThemedText type="subtitle">{t((s) => s.boek.hoofdstukkenKop)}</ThemedText>

          <View style={styles.lijst}>
            {verhaal.chapters.map((chapter) => {
              const open = progress.isChapterUnlocked(chapter.id);
              const gelezen = progress.isChapterCompleted(chapter.id);
              const zijn = (verhaal.zijhoofdstukken ?? []).filter((z) => z.na === chapter.id);
              return (
                <View key={chapter.id} style={styles.lijst}>
                  <AnimatedPressable
                    onPress={open ? () => onHoofdstuk(chapter.id) : undefined}
                    disabled={!open}
                    accessibilityRole="button"
                    style={[styles.rij, { backgroundColor: theme.backgroundElement, opacity: open ? 1 : 0.55 }]}>
                    <View style={[styles.nummer, { backgroundColor: gelezen ? kleur : 'transparent', borderColor: gelezen ? kleur : theme.inactive }]}>
                      {gelezen ? (
                        <Ionicons name="checkmark" size={18} color={OP_BEELD} />
                      ) : open ? (
                        <ThemedText type="smallBold">{chapter.id}</ThemedText>
                      ) : (
                        <Ionicons name="lock-closed" size={14} color={theme.textSecondary} />
                      )}
                    </View>
                    <View style={styles.rijTekst}>
                      <ThemedText type="bodyBold">{v(chapter.titel)}</ThemedText>
                      <ThemedText type="caption" themeColor="textSecondary">
                        {t((s) => s.hoofdstuk.halteOnder)(chapter.id, berekenLeestijdMinuten(chapter.blokken, v))}
                      </ThemedText>
                    </View>
                  </AnimatedPressable>

                  {zijn.map((zij) => {
                    const zijOpen = progress.isChapterCompleted(zij.na);
                    const zijKlaar = `${verhaal.id}#${zij.id}` in zijGelezen;
                    return (
                      <AnimatedPressable
                        key={zij.id}
                        onPress={zijOpen ? () => onZij(zij.id) : undefined}
                        disabled={!zijOpen}
                        accessibilityRole="button"
                        style={[
                          styles.rij,
                          styles.zij,
                          { backgroundColor: theme.backgroundElement, borderColor: withAlpha(kleur, 0.4), opacity: zijOpen ? 1 : 0.55 },
                        ]}>
                        <View style={[styles.rond, { backgroundColor: verhaal.portretKleur, borderColor: kleur }]}>
                          {zij.persoon.afbeelding ? <Image source={zij.persoon.afbeelding} style={styles.rondBeeld} contentFit="cover" /> : null}
                        </View>
                        <View style={styles.rijTekst}>
                          <ThemedText type="caption" style={{ color: kleur }}>
                            {t((s) => s.boek.zijLabel)}
                          </ThemedText>
                          <ThemedText type="bodyBold">{v(zij.titel)}</ThemedText>
                          {!zijOpen ? (
                            <ThemedText type="caption" themeColor="textSecondary">
                              {t((s) => s.boek.zijOpenNa)(zij.na)}
                            </ThemedText>
                          ) : null}
                        </View>
                        {zijKlaar ? <Ionicons name="checkmark-circle" size={22} color={kleur} /> : null}
                      </AnimatedPressable>
                    );
                  })}
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.voet, { backgroundColor: theme.background, paddingBottom: insets.bottom + Spacing.three }]}>
        {volgendId === undefined ? (
          <View style={[styles.cta, { backgroundColor: theme.backgroundElement }]}>
            <Ionicons name="trophy" size={18} color={kleur} />
            <ThemedText type="smallBold">{knop}</ThemedText>
          </View>
        ) : (
          <AnimatedPressable onPress={() => onHoofdstuk(volgendId)} accessibilityRole="button" style={[styles.cta, { backgroundColor: kleur }]}>
            <ThemedText type="smallBold" style={{ color: OP_BEELD }}>
              {knop}
            </ThemedText>
            <Ionicons name="arrow-forward" size={18} color={OP_BEELD} />
          </AnimatedPressable>
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingBottom: Spacing.four },
  hero: { width: '100%', aspectRatio: 16 / 11, justifyContent: 'flex-end' },
  sluier: { backgroundColor: 'rgba(0, 0, 0, 0.4)' },
  terug: {
    position: 'absolute',
    left: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.one,
    paddingLeft: Spacing.two,
    paddingRight: Spacing.three,
    borderRadius: 999,
  },
  heroTekst: { padding: Spacing.four, gap: Spacing.one },
  inhoud: {
    padding: Spacing.four,
    gap: Spacing.three,
    width: '100%',
    maxWidth: MAX_LEESBREEDTE,
    alignSelf: 'center',
  },
  lijst: { gap: Spacing.two },
  rij: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, padding: Spacing.three, borderRadius: Radii.card },
  rijTekst: { flex: 1, gap: 2 },
  nummer: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  zij: { marginLeft: Spacing.five, borderWidth: 1, paddingVertical: Spacing.two },
  rond: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden', borderWidth: 2 },
  rondBeeld: { width: '100%', height: '100%' },
  voet: { paddingHorizontal: Spacing.four, paddingTop: Spacing.two },
  cta: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
    borderRadius: Radii.button,
  },
});
