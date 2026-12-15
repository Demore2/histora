import { useRouter } from 'expo-router';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdBanner } from '@/components/ad-banner';
import { CollectieKaart } from '@/components/collectie-kaart';
import { FeedbackTip } from '@/components/feedback-tip';
import { HorizontaleRij } from '@/components/horizontale-rij';
import { KopActies } from '@/components/kop-acties';
import { LegeStaat } from '@/components/lege-staat';
import { OppakKaart } from '@/components/oppak-kaart';
import { DoorgaanKaart, GroteEventsRaster, OntmoetPersonen, WeekEventKaart } from '@/components/home-boek';
import { SectieKop } from '@/components/sectie-kop';
import { StreakKaart } from '@/components/streak-kaart';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TriviaKaart } from '@/components/trivia-kaart';
import { CardDimensions, Spacing } from '@/constants/theme';
import { collecties } from '@/content/collecties';
import { bepaalDoorgaan, bepaalEventVanDeWeek, bepaalOppakken } from '@/content/queries';
import { verhalen as allVerhalen } from '@/content/verhalen';
import { useVandaag } from '@/hooks/use-vandaag';
import { useVertaling } from '@/hooks/use-vertaling';
import { useVoortgangKlaar } from '@/hooks/use-voortgang-klaar';
import { useStoryProgressStore } from '@/store/story-progress-store';
import { useVoortgangStore } from '@/store/voortgang-store';

const SHOW_STORYLINES = false;

export default function OntdekScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t } = useVertaling();
  const completedStories = useVoortgangStore((state) => state.completedStories);

  const voortgang = useStoryProgressStore((state) => state.progress);
  // Boek-Home (pilot "French Revolution", 2026-12-07): de grote kaart is het verhaal of event waar je
  // het laatst mee bezig was, of anders het event om mee te beginnen (`bepaalDoorgaan`). De oppak-tegel
  // (1.4.4) blijft voor een half gelezen persoonsverhaal dat niet op de grote kaart staat.
  const klaar = useVoortgangKlaar();
  const vandaag = useVandaag();
  const doorgaan = klaar ? bepaalDoorgaan(voortgang, completedStories) : null;
  const doorgaanId = doorgaan?.verhaal.id ?? null;
  const oppakken = klaar ? bepaalOppakken(voortgang, completedStories, doorgaanId) : null;
  const weekEvent = klaar ? bepaalEventVanDeWeek(vandaag, completedStories, doorgaanId) : null;

  if (allVerhalen.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: ONDERRUIMTE(insets.bottom) }]} showsVerticalScrollIndicator={false}>
            <View style={styles.headerRow}>
              <ThemedText type="display" numberOfLines={1} adjustsFontSizeToFit style={styles.kopTitel}>{t((s) => s.tabs.ontdek)}</ThemedText>
              <View style={styles.kopRechts}>
                <KopActies />
              </View>
            </View>
            <LegeStaat
              icoonNaam="book-outline"
              titel={t((s) => s.ontdek.geenVerhalenTitel)}
              beschrijving={t((s) => s.ontdek.geenVerhalenTekst)}
            />
          </ScrollView>
        </SafeAreaView>
      </ThemedView>
    );
  }


  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: ONDERRUIMTE(insets.bottom) }]} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <ThemedText type="display" numberOfLines={1} adjustsFontSizeToFit style={styles.kopTitel}>{t((s) => s.tabs.ontdek)}</ThemedText>
            <View style={styles.kopRechts}>
              {/* Saldo, feedback en instellingen: op elk hoofdscherm rechtsboven (1.3). */}
              <KopActies />
            </View>
          </View>

          {completedStories.size > 0 ? <FeedbackTip /> : null}

          {/* De streak bovenaan (1.4.5, wens van de eigenaar): de vos, het getal en de week. Stond op
              Progress, dat tabblad is opgeheven. Vervangt ook het vlammetje dat hier in de kop stond. */}
          <StreakKaart />

          {/* (1) De grote kaart "Continue your journey". Sinds de pilot staat hier niet meer `ReisKaart`
              (de chronologische reis van Rome af); die en `EventsSectie` zijn orphaned. */}
          {doorgaan ? <DoorgaanKaart verhaal={doorgaan.verhaal} afgerond={doorgaan.afgerond} begonnen={doorgaan.begonnen} /> : null}

          {oppakken ? <OppakKaart verhaal={oppakken.verhaal} afgerond={oppakken.afgerond} /> : null}

          {/* (2) Event of the week */}
          {weekEvent ? <WeekEventKaart verhaal={weekEvent} /> : null}

          {/* De enige banner op Home (v1.2). Sinds 15 dec 2026 direct onder "Event of the week" en boven de
              trivia-kaart, ook zonder weekEvent: onder het hele raster grote events kwam bijna niemand, dus
              0 vertoningen bij 15 gevulde verzoeken. Rendert niets voor Pro of zolang er geen echte
              advertentie geladen is, dan sluit de `gap` gewoon aan. */}
          <AdBanner />

          {/* (3) De enige ingang naar de trivia tegen Phoxy (1.4.5). */}
          <TriviaKaart />

          {/* (4) Great events */}
          <GroteEventsRaster />

          {/* De kaart "New story" staat sinds 1.4.5 op Explore, en nog maar één (wens van de eigenaar). */}

          {/* (5) People you have met */}
          <OntmoetPersonen />

          {SHOW_STORYLINES && (
            <View style={styles.sectie}>
              <SectieKop titel={t((s) => s.ontdek.verhaallijnen)} />
              <HorizontaleRij
                data={collecties}
                keyExtractor={(collectie) => collectie.id}
                itemBreedte={CardDimensions.portraitWidth}
                contentContainerStyle={styles.rij}
                renderItem={({ item }) => (
                  <CollectieKaart
                    collectie={item}
                    onPress={() => router.push({ pathname: '/collectie/[id]', params: { id: item.id } })}
                  />
                )}
              />
            </View>
          )}

          {/* De tijdperktegels stonden hier tot 1.4.4; ze staan nu op Explore. */}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

// iOS: de tabbalk ligt in de flow en houdt de veilige zone al vrij, dus 80 extra liet onderaan Home een
// groot leeg vlak. Android blijft zoals het was.
const ONDERRUIMTE = (inset: number) => (Platform.OS === 'ios' ? Spacing.four : inset + 80);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.six,
    gap: Spacing.five,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  kopTitel: {
    flexShrink: 1,
  },
  kopRechts: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  sectie: {
    gap: Spacing.three,
  },
  rij: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
});
