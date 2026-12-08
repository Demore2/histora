import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import type { ImageSourcePropType } from 'react-native';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AnimatedPressable } from '@/components/animated-pressable';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, withAlpha } from '@/constants/theme';
import type { VertaaldVeld } from '@/constants/types';
import { useTheme } from '@/hooks/use-theme';
import { useVertaling } from '@/hooks/use-vertaling';

/** Wat het kaartje toont; `Home` zet het samen uit `Zijhoofdstuk.persoon.kaart` of uit het persoonsverhaal. */
export type PersoonKaartInhoud = {
  naam: string;
  afbeelding?: ImageSourcePropType;
  kleur: string;
  rol: VertaaldVeld;
  tekst: VertaaldVeld;
  citaat?: { tekst: VertaaldVeld; bron: VertaaldVeld };
  /** Het volledige verhaal, als dat bestaat. */
  verhaalId?: string;
};

/**
 * Het kleine kaartje bij een persoon uit "People you have met" (boek-pilot, 2026-12-07): portret, naam,
 * wie het was, waarvan bekend, eventueel een citaat, en een knop naar het volledige verhaal.
 *
 * Het is de enige `Modal` op Home. De knop sluit het kaartje eerst (`onSluit`) en geeft de navigatie
 * dan door aan `onOpenVerhaal`, die op iOS wacht tot de sluitanimatie klaar is: een scherm openen
 * terwijl een `Modal` nog sluit, laat UIKit een laag achter die alle tikken opvangt.
 */
export function PersoonKaart({
  inhoud,
  onSluit,
  onOpenVerhaal,
}: {
  inhoud: PersoonKaartInhoud | null;
  onSluit: () => void;
  onOpenVerhaal: (verhaalId: string) => void;
}) {
  const theme = useTheme();
  const { t, v } = useVertaling();

  return (
    <Modal visible={inhoud !== null} transparent animationType="fade" onRequestClose={onSluit}>
      <Pressable style={[styles.overlay, { backgroundColor: withAlpha('#000000', 0.7) }]} onPress={onSluit}>
        {inhoud ? (
          // Een tik op het kaartje zelf mag het niet sluiten.
          <Pressable style={[styles.venster, { backgroundColor: theme.background }]} onPress={() => {}}>
            <View style={[styles.rond, { backgroundColor: inhoud.kleur, borderColor: theme.accent }]}>
              {inhoud.afbeelding ? <Image source={inhoud.afbeelding} style={styles.beeld} contentFit="cover" /> : null}
            </View>
            <View style={styles.tekstBlok}>
              <ThemedText type="title" style={styles.midden}>
                {inhoud.naam}
              </ThemedText>
              <ThemedText type="smallBold" themeColor="accent" style={styles.midden}>
                {v(inhoud.rol)}
              </ThemedText>
              <ThemedText type="small" style={styles.midden}>
                {v(inhoud.tekst)}
              </ThemedText>
              {inhoud.citaat ? (
                <View style={[styles.citaat, { borderLeftColor: theme.accent }]}>
                  <ThemedText type="small" style={styles.cursief}>
                    {`“${v(inhoud.citaat.tekst)}”`}
                  </ThemedText>
                  <ThemedText type="caption" themeColor="textSecondary">
                    {v(inhoud.citaat.bron)}
                  </ThemedText>
                </View>
              ) : null}
            </View>
            {inhoud.verhaalId ? (
              <AnimatedPressable
                onPress={() => onOpenVerhaal(inhoud.verhaalId as string)}
                accessibilityRole="button"
                style={[styles.knop, { backgroundColor: theme.accent }]}>
                <ThemedText type="smallBold" style={{ color: theme.background }}>
                  {t((s) => s.boek.zijVolledig)(inhoud.naam)}
                </ThemedText>
                <Ionicons name="arrow-forward" size={16} color={theme.background} />
              </AnimatedPressable>
            ) : null}
            <Pressable onPress={onSluit} accessibilityRole="button" style={styles.sluit}>
              <ThemedText type="link" themeColor="textSecondary">
                {t((s) => s.boek.kaartSluiten)}
              </ThemedText>
            </Pressable>
          </Pressable>
        ) : null}
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.four },
  venster: { width: '100%', maxWidth: 380, alignItems: 'center', gap: Spacing.three, padding: Spacing.four, borderRadius: Radii.card },
  rond: { width: 96, height: 96, borderRadius: 48, overflow: 'hidden', borderWidth: 3 },
  beeld: { width: '100%', height: '100%' },
  tekstBlok: { alignItems: 'center', gap: Spacing.two },
  midden: { textAlign: 'center' },
  cursief: { fontStyle: 'italic', textAlign: 'left' },
  citaat: { alignSelf: 'stretch', borderLeftWidth: 3, paddingLeft: Spacing.three, gap: 2, marginTop: Spacing.one },
  knop: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
    borderRadius: Radii.button,
  },
  sluit: { paddingVertical: Spacing.one },
});
