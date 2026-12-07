import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { FeedbackModal } from '@/components/feedback-modal';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useVertaling } from '@/hooks/use-vertaling';
import { useOnboardingStore } from '@/store/onboarding-store';

/**
 * Eenmalig tekstballonnetje op Home na het eerste uitgelezen verhaal (1.5.3, wens van de eigenaar):
 * het wijst naar het spreekwolkje in `KopActies`. Gewoon in de flow en geen `Modal`, zodat het niet
 * botst met het beoordelingsvenster van Play dat op hetzelfde moment kan komen.
 */
export function FeedbackTip() {
  const theme = useTheme();
  const { t } = useVertaling();
  const gezien = useOnboardingStore((s) => s.feedbackTipGezien);
  const sluit = useOnboardingStore((s) => s.sluitFeedbackTip);
  const [open, setOpen] = useState(false);

  return (
    <>
      {gezien ? null : (
        <View style={styles.houder}>
          <View style={[styles.pijl, { borderBottomColor: theme.accent }]} />
          <View style={[styles.ballon, { backgroundColor: theme.accent }]}>
            <Pressable
              onPress={() => {
                sluit();
                setOpen(true);
              }}
              accessibilityRole="button"
              style={styles.tekst}>
              <ThemedText type="small" style={{ color: theme.background }}>
                {t((s) => s.feedback.tip)}
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={sluit}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={t((s) => s.feedback.sluiten)}>
              <Ionicons name="close" size={18} color={theme.background} />
            </Pressable>
          </View>
        </View>
      )}
      <FeedbackModal visible={open} onClose={() => setOpen(false)} beginSoort="idee" />
    </>
  );
}

const PIJL = 8;
/** Midden van het spreekwolkje vanaf de rechterrand van de kop: tandwiel (30), tussenruimte, half wolkje (15). */
const WOLKJE_MIDDEN = 30 + Spacing.two + 15;

const styles = StyleSheet.create({
  // Trekt de `gap` van Home deels terug, zodat de pijl bij de knop aansluit.
  houder: { paddingHorizontal: Spacing.four, marginTop: -Spacing.four, alignItems: 'flex-end' },
  pijl: {
    width: 0,
    height: 0,
    marginRight: WOLKJE_MIDDEN - PIJL,
    borderLeftWidth: PIJL,
    borderRightWidth: PIJL,
    borderBottomWidth: PIJL,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  ballon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    maxWidth: 320,
    padding: Spacing.three,
    borderRadius: Radii.button,
  },
  tekst: { flexShrink: 1 },
});
