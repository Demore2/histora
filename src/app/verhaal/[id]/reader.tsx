import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimatedPressable } from '@/components/animated-pressable';
import { BlokWeergave } from '@/components/blok-weergave';
import { CharacterUnlockModal } from '@/components/character-unlock-modal';
import { HoofdstukVragen } from '@/components/hoofdstuk-vragen';
import { LegeStaat } from '@/components/lege-staat';
import { OfflineModal } from '@/components/offline-modal';
import { StoryLimitModal } from '@/components/story-limit-modal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ANALYTICS_EVENTS } from '@/constants/analytics';
import { haptics } from '@/constants/haptics';
import { AD_ONDERBREKING_ENABLED, DAGELIJKSE_VERHAAL_LIMIET } from '@/constants/monetisatie';
import { Motion, staggerVertraging } from '@/constants/motion';
import { MAX_LEESBREEDTE, Radii, Spacing } from '@/constants/theme';
import { getTijdperk } from '@/constants/tijdperken';
import { isEvent } from '@/content/queries';
import { getVerhaal } from '@/content/verhalen';
import { useAbonnement } from '@/hooks/use-abonnement';
import { useHoofdstukInteractie } from '@/hooks/use-interactie';
import { useOnlinePoort } from '@/hooks/use-online-poort';
import { biedHerinneringAan } from '@/hooks/use-dagelijkse-herinnering';
import { toonInterstitial } from '@/lib/advertenties';
import { vraagOmBeoordeling } from '@/lib/beoordeling';
import { controleerLeesToegang } from '@/lib/lees-toegang';
import { heeftVragen } from '@/lib/interactief';
import { useTheme } from '@/hooks/use-theme';
import { useStoryProgress } from '@/hooks/use-story-progress';
import { logStoryEvent } from '@/hooks/useAnalytics';
import { useVertaling } from '@/hooks/use-vertaling';
import { useCharacterUnlockStore } from '@/store/character-unlock-store';
import { usePrestatieStore } from '@/store/prestatie-store';
import { useVoortgangStore } from '@/store/voortgang-store';
import { useZijhoofdstukStore } from '@/store/zijhoofdstuk-store';
import { dukatenSleutel, useWinkelStore } from '@/store/winkel-store';

/**
 * Hoeveel hele seconden er sinds `start` voorbij zijn, of `undefined` als er geen start is.
 *
 * Staat buiten de component omdat `Date.now()` een onzuivere aanroep is: binnen de component zou
 * de lintregel hem als een klok-aflezing tijdens het renderen zien, ook al draait hij alleen in
 * een handler. `undefined` valt in `lib/analytics.ts` vanzelf uit de parameters weg.
 */
function secondenSinds(start: number | null): number | undefined {
  return start === null ? undefined : Math.round((Date.now() - start) / 1000);
}

/** Ruim genoeg voor de sluitanimatie van een `Modal` op iOS. */
const IOS_SLUITTIJD_MS = 800;

export default function ReaderScreen() {
  const { id, chapterId: chapterIdParam, door } = useLocalSearchParams<{ id: string; chapterId: string; door?: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t, v } = useVertaling();
  const characterStore = useCharacterUnlockStore();
  const voortgangStore = useVoortgangStore();
  const { isPremium } = useAbonnement();

  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const [toonVragen, setToonVragen] = useState(false);
  const [vragenSluiten, setVragenSluiten] = useState(false);
  const [limietBereikt, setLimietBereikt] = useState(false);

  /**
   * Wanneer dit hoofdstuk in beeld kwam, voor `time_spent_seconds` bij het afvinken.
   *
   * Een `useRef` met een effect en geen waarde die bij het monteren wordt gezet: "Next Chapter"
   * gaat via `router.replace`, dus het scherm blijft staan en alleen `chapterId` verandert. Zonder
   * dit effect zou hoofdstuk acht de leestijd van hoofdstuk één rapporteren.
   *
   * Het meet schermtijd, niet leestijd — de app weet niet of de telefoon in een broekzak zat. Voor
   * "hoe lang doet iemand over een hoofdstuk" is het bruikbaar zolang je de mediaan leest en niet
   * het gemiddelde.
   *
   * Begint op `null` en wordt door het effect gevuld: `useRef(Date.now())` zou de klok tijdens het
   * renderen aflezen, en dat is precies wat de `react-hooks`-regel "Cannot call impure function
   * during render" tegenhoudt.
   */
  const hoofdstukGestartOp = useRef<number | null>(null);

  /**
   * Krijgt deze lezer de onderbreking na het uitlezen te zien? De reader beslist dat zelf. (Hier
   * hing tot v1.2 het placeholdervenster `AdModal` achter, dat `null` kon renderen en het scherm
   * dan liet wachten op een `onClose` die nooit kwam; de interstitial lost altijd zijn belofte in.)
   */
  const toontOnderbreking = AD_ONDERBREKING_ENABLED && !isPremium;

  // Scrollvoortgang leeft op de UI-thread (LAUNCH-PLAN.md B4). Hier stond een `useState` die op
  // elk scroll-event met `scrollEventThrottle={16}` werd gezet — dat rerenderde het hele
  // hoofdstuk op 60fps terwijl alleen een balkje van 3px hoog hoefde te bewegen.
  const scrollVoortgang = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    const max = event.contentSize.height - event.layoutMeasurement.height;
    scrollVoortgang.set(max > 0 ? Math.min(1, Math.max(0, event.contentOffset.y / max)) : 0);
  });

  const voortgangsbalkStijl = useAnimatedStyle(() => ({
    width: `${scrollVoortgang.get() * 100}%` as `${number}%`,
  }));

  const verhaal = getVerhaal(id);
  const chapterId = chapterIdParam ? parseInt(chapterIdParam, 10) : 1;
  // Een kort zijhoofdstuk over een persoon (pilot "boek"): id >= 100, buiten `chapters`, geen quiz,
  // niet verplicht en niet in de voortgangsstore (zie `Zijhoofdstuk` in types.ts).
  const zij = verhaal?.zijhoofdstukken?.find((z) => z.id === chapterId);
  const zijGelezen = useZijhoofdstukStore((state) => (verhaal ? `${verhaal.id}#${chapterId}` in state.gelezen : false));
  const chapter = verhaal?.chapters.find((ch) => ch.id === chapterId) ?? zij;
  const progress = useStoryProgress(verhaal?.id ?? '', verhaal?.chapters.length ?? 0);
  const alleZijGelezen = useZijhoofdstukStore((state) => state.gelezen);
  // Een nog ongelezen zijhoofdstuk dat na dit (gelezen) hoofdstuk hoort: de lezer krijgt een keuze, geen slot.
  const zijKeuze =
    !zij && verhaal && progress.isChapterCompleted(chapterId)
      ? verhaal.zijhoofdstukken?.find((z) => z.na === chapterId && !(`${verhaal.id}#${z.id}` in alleZijGelezen))
      : undefined;

  // De quiz, peiling en het keuzepunt van dit hoofdstuk (Supabase). Opgehaald zodra het hoofdstuk
  // opengaat, zodat ze er al zijn als de lezer onderaan op "Mark Complete" tikt. Hier en niet in
  // `HoofdstukVragen`: de reader moet bij die tik weten óf er vragen zijn.
  //
  // Gratis lezen kan alleen online (`useOnlinePoort`, sinds 1.2.1) — juist hierom: zonder netwerk
  // laden de vragen niet en sloeg "Mark Complete" ze over. `herstelTeller` laadt ze opnieuw zodra
  // de verbinding terugkomt, anders blijft een offline geopend hoofdstuk op "mislukt" staan.
  const { geblokkeerd: offlineGeblokkeerd, opnieuwProberen, herstelTeller } = useOnlinePoort();
  const { interactie, status: interactieStatus } = useHoofdstukInteractie(
    zij ? '' : (verhaal?.id ?? ''),
    chapterId,
    herstelTeller
  );

  useEffect(() => {
    hoofdstukGestartOp.current = Date.now();
  }, [chapterId, id]);

  // De dagelijkse leeslimiet wordt hier geteld, bij het eerste hoofdstuk dat echt opengaat, en niet
  // meer in het hoofdstukoverzicht. Elke ingang (verder lezen, deeplink, volgend hoofdstuk) komt hier
  // uit. Afhankelijk van het verhaal en niet van het hoofdstuk: "Next Chapter" blijft dezelfde
  // reader en telt dus niet opnieuw (de telling is bovendien idempotent per dag).
  const leesVerhaalId = verhaal?.id;
  const leesTijdperkId = verhaal?.tijdperkId;
  const leesAantal = verhaal?.chapters.length ?? 0;
  useEffect(() => {
    if (!leesVerhaalId) return;
    let afgebroken = false;
    void controleerLeesToegang(leesVerhaalId, leesAantal, true, () => afgebroken).then((uitkomst) => {
      if (uitkomst !== 'limiet') return;
      setLimietBereikt(true);
      logStoryEvent(ANALYTICS_EVENTS.LIMIT_REACHED, {
        story_id: leesVerhaalId,
        era: leesTijdperkId,
        chapter_count: leesAantal,
        daily_limit: DAGELIJKSE_VERHAAL_LIMIET,
      });
    });
    return () => {
      afgebroken = true;
    };
  }, [leesVerhaalId, leesTijdperkId, leesAantal]);

  /**
   * Meldt aan `prestatie-store` dat er een zwaardere onderbreking op het scherm staat.
   *
   * Een verhaal uitlezen levert bijna altijd tegelijk een mijlpaal op — het is één verhaal, acht
   * hoofdstukken én een personage erbij — en sinds die mijlpaal zichzelf mag aankondigen als
   * deelvenster zou dat venster precies over de personageviering heen vallen. De zwaarste
   * onderbreking is in dit project voor het personage (zie `character-unlock-modal.tsx`), dus
   * zolang deze vlag aan staat valt de mijlpaal terug op de strook, die niets blokkeert.
   *
   * De opruiming zet hem hoe dan ook terug op `false`: verlaat de lezer het scherm terwijl er nog
   * een venster openstond, dan zou een blijvende `true` het deelvenster voorgoed onderdrukken.
   */
  useEffect(() => {
    usePrestatieStore.getState().zetOnderbreking(showUnlockModal || showAdModal || vragenSluiten);
    return () => usePrestatieStore.getState().zetOnderbreking(false);
  }, [showUnlockModal, showAdModal, vragenSluiten]);

  const allChaptersRead = progress.completedChapters.length === verhaal?.chapters.length;
  const characterUnlocked = verhaal ? characterStore.isCharacterUnlocked(verhaal.id) : false;
  // Een event (2026-10-28) heeft geen personage: daar is de laatste knop "Finish event", en die
  // verdwijnt zodra het event als uitgelezen staat in plaats van bij een ontgrendeling.
  const event = verhaal ? isEvent(verhaal) : false;
  const eventAfgerond = verhaal ? voortgangStore.completedStories.has(verhaal.id) : false;
  const shouldShowUnlockButton = allChaptersRead && !(event ? eventAfgerond : characterUnlocked);

  // Let op (LAUNCH-PLAN.md B5): hier stond ook een useEffect die het hoofdstuk automatisch
  // afvinkte bij 80% scroll. Samen met de "Mark Complete"-knop waren dat twee mechanismen — de
  // knop veranderde onder je duim in "Next Chapter" voordat je 'm indrukte. De knop is nu de
  // enige trigger; dat is ook de flow die de verificatieprocedure in CLAUDE.md beschrijft.
  // De scrollpositie voedt alleen nog de voortgangsbalk bovenaan (`scrollVoortgang`).

  // Let op (LAUNCH-PLAN.md B4): hier stond een `useEffect` met een `hasAutoUnlockedRef` die het
  // personage automatisch ontgrendelde zodra het laatste hoofdstuk af was. Daardoor verscheen de
  // "Unlock <naam>"-knop in de footer in de praktijk nooit — de modal was er al voordat je 'm kon
  // indrukken. Ontgrendelen is de kernbeloning van de app en hoort een handeling te zijn, dus
  // `handleUnlockCharacter` is nu de enige trigger. `markStoryCompleted` is daarheen verhuisd.

  if (!verhaal) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: t((s) => s.verhaal.nietGevondenTitel) }} />
        <LegeStaat
          titel={t((s) => s.verhaal.nietGevondenTitel)}
          beschrijving={t((s) => s.verhaal.nietGevondenBeschrijving)}
        />
      </ThemedView>
    );
  }

  if (!chapter) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: t((s) => s.hoofdstuk.nietGevondenTitel) }} />
        <LegeStaat
          titel={t((s) => s.hoofdstuk.nietGevondenTitel)}
          beschrijving={t((s) => s.hoofdstuk.nietGevondenBeschrijving)}
        />
      </ThemedView>
    );
  }

  const tijdperk = getTijdperk(verhaal!.tijdperkId);
  const isLastChapter = chapterId === verhaal!.chapters.length;
  const nextChapterUnlocked = progress.isChapterUnlocked(chapterId + 1);

  /**
   * "Mark Complete": heeft dit hoofdstuk vragen, dan eerst die (wens van de eigenaar, 2026-10-22),
   * anders meteen afronden.
   *
   * **Alleen een geladen, niet-lege interactie opent het paneel.** Nog aan het laden, offline,
   * mislukt of gewoon geen vragen: dan wordt er direct afgerond. De vragen komen van de server en
   * de verhalen niet; een paneel dat op het netwerk wacht, zou offline lezen onmogelijk maken.
   * (Sinds 1.2.1 geldt dat offline-pad alleen nog voor Pro: een gratis lezer houdt de
   * `OfflineModal` tegen.)
   *
   * Herlezen geeft geen paneel: deze knop bestaat alleen voor een hoofdstuk dat nog niet af is.
   * Daarna staat er "Next Chapter".
   */
  function handleMarkeerVoltooid() {
    // Vangnet: het offline-venster ligt dan over het scherm. Zonder deze regel rondt een tik die er
    // toch doorheen komt af zónder vragen, en dat is precies het gat dat de poort dicht.
    if (offlineGeblokkeerd) return;
    if (interactieStatus === 'klaar' && heeftVragen(interactie)) {
      setToonVragen(true);
      return;
    }
    handleCompleteChapter();
  }

  function handleVragenKlaar() {
    // iOS: het vragenvenster is nog even bezig met sluiten. Komt er precies dan een tweede `Modal`
    // (mijlpaal, offline), dan kan UIKit die weigeren of een laag laten staan die alle tikken opvangt.
    // Mogelijke oorzaak van het vastlopen op een iPhone (2026-12-06); VERMOEDEN, niet bewezen.
    if (Platform.OS === 'ios') {
      usePrestatieStore.getState().zetOnderbreking(true);
      setVragenSluiten(true);
      setTimeout(() => setVragenSluiten(false), IOS_SLUITTIJD_MS);
    }
    setToonVragen(false);
    handleCompleteChapter();
  }

  function handleCompleteChapter() {
    haptics.succes();

    // De telling gebeurt vóór `completeChapter`, want die zet state en `progress` is binnen deze
    // handler nog de oude waarde. Een `Set` in plaats van "+1": het hoofdstuk kan er al in zitten
    // als de knop op een of andere manier twee keer af gaat.
    const voltooidNa = new Set([...progress.completedChapters, chapterId]).size;
    const totaal = verhaal!.chapters.length;
    const meting = { story_id: verhaal!.id, era: verhaal!.tijdperkId, chapter_count: totaal };

    logStoryEvent(ANALYTICS_EVENTS.CHAPTER_COMPLETED, {
      ...meting,
      chapter_index: chapterId,
      chapters_done: voltooidNa,
      time_spent_seconds: secondenSinds(hoofdstukGestartOp.current),
    });

    // "Uitgelezen" is hier: het laatste hoofdstuk is af. Bewust een andere gebeurtenis dan
    // `char_unlocked` hieronder — tussen die twee zit een knop, en het verschil tussen de
    // aantallen is precies hoeveel lezers die knop niet indrukken.
    if (voltooidNa >= totaal) {
      logStoryEvent(ANALYTICS_EVENTS.STORY_FINISHED, meting);
    }

    progress.completeChapter(chapterId);
    // Dukaten voor de winkel (1.3). De server telt elk hoofdstuk één keer; offline (Pro) blijft de
    // sleutel in de wachtrij staan tot de volgende ronde van `useWinkel`.
    useWinkelStore.getState().verdien([dukatenSleutel.hoofdstuk(verhaal!.id, chapterId)]);
    // Een afgerond hoofdstuk is de enige actie die als "vandaag gelezen" telt (B6). Het openen
    // van een verhaal deed dat eerst ook, waardoor je een streak kon opbouwen zonder te lezen.
    voortgangStore.registreerLeesactiviteit();
    // Nú is het moment om naar notificatie-toestemming te vragen: er is net iets afgerond, dus
    // een herinnering betekent iets. Eén keer per installatie; de functie bewaakt dat zelf.
    biedHerinneringAan();
  }

  /** Zijhoofdstuk uit: lokaal onthouden (de persoon is nu "ontmoet") en terug naar het overzicht. */
  function handleZijKlaar() {
    if (!verhaal || !zij) return;
    haptics.succes();
    useZijhoofdstukStore.getState().markeerGelezen(verhaal.id, zij.id);
    gaDoorNaZij();
  }

  /**
   * Na het zijhoofdstuk: kwam de lezer uit de keuze (`door=1`), dan door naar het volgende hoofdstuk, of
   * bij een zijhoofdstuk na het laatste hoofdstuk terug naar dat hoofdstuk (daar staat "Finish event").
   * Kwam hij uit het overzicht, dan terug naar het overzicht.
   */
  function gaDoorNaZij() {
    if (!verhaal || !zij || door !== '1') {
      handleTerugNaarOverzicht();
      return;
    }
    const volgend = verhaal.chapters.find((c) => c.id === zij.na + 1);
    router.replace({
      pathname: '/verhaal/[id]/reader',
      params: { id: verhaal.id, chapterId: String(volgend ? volgend.id : zij.na) },
    });
  }

  function handleLeesZij(zijId: number) {
    router.replace({ pathname: '/verhaal/[id]/reader', params: { id: verhaal!.id, chapterId: String(zijId), door: '1' } });
  }

  function handleNextChapter() {
    if (!isLastChapter && nextChapterUnlocked) {
      // `replace`, geen `push`: anders staan er na acht hoofdstukken acht readers op de stack en
      // loopt de terugknop ze allemaal langs in plaats van terug te gaan naar het overzicht.
      router.replace({
        pathname: '/verhaal/[id]/reader',
        params: { id: verhaal!.id, chapterId: String(chapterId + 1) },
      });
    }
  }

  function handleTerugNaarOverzicht() {
    // Terug in plaats van een nieuw overzicht bovenop de stack duwen. Nu "Next Chapter" met
    // `replace` werkt, ligt het hoofdstukoverzicht altijd één stap terug — behalve bij een
    // deeplink rechtstreeks naar de reader, en daar vangt `canGoBack()` het op.
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace({ pathname: '/verhaal/[id]/chapters', params: { id: verhaal!.id } });
  }

  /** "Tot morgen": de limiet is bereikt, dus het verhaal verlaten (niet terug naar het overzicht, dat dezelfde melding zou tonen). */
  function handleLimietSluiten() {
    setLimietBereikt(false);
    if (router.canDismiss()) {
      router.dismissAll();
      router.navigate('/');
      return;
    }
    router.replace('/');
  }

  function handleUnlockCharacter() {
    if (verhaal) {
      voortgangStore.markStoryCompleted(verhaal.id);
      characterStore.unlockCharacter(verhaal.id, verhaal.personage.naam);
      useWinkelStore.getState().verdien([dukatenSleutel.verhaal(verhaal.id)]);
      logStoryEvent(ANALYTICS_EVENTS.CHAR_UNLOCKED, {
        story_id: verhaal.id,
        era: verhaal.tijdperkId,
        character_name: verhaal.personage.naam,
        // +1 omdat `unlockCharacter` de state pas na deze render bijwerkt. `getTotalUnlocked()`
        // hier aanroepen zou het aantal van vóór deze ontgrendeling geven.
        total_unlocked: characterStore.getTotalUnlocked() + 1,
      });
      setShowUnlockModal(true);
    }
  }

  /**
   * Het slot van een event: dezelfde boekhouding als `handleUnlockCharacter` (uitgelezen, de
   * Dukaten voor het verhaal), maar zonder personage en dus zonder het venster. De onderbreking en
   * het verlaten volgen daarna precies zoals na dat venster.
   */
  function handleRondEventAf() {
    if (!verhaal) return;
    voortgangStore.markStoryCompleted(verhaal.id);
    useWinkelStore.getState().verdien([dukatenSleutel.verhaal(verhaal.id)]);
    haptics.succes();
    handleCloseUnlockModal();
  }

  function handleCloseUnlockModal() {
    setShowUnlockModal(false);
    // De onderbreking komt ná het ontgrendelen, niet ervoor: het personage is de beloning voor
    // acht hoofdstukken, en daar hoort geen advertentie tussen te staan. Zonder onderbreking (Pro,
    // of de vlag uit) gaat het scherm meteen dicht, precies zoals daarvoor.
    //
    // Sinds v1.2 is dat een echte AdMob-interstitial. Hij wordt vooraf geladen; is er niets geladen
    // (offline, geen vulling, nog geen toestemming), dan geeft `toonInterstitial()` meteen `false`
    // en gaat de lezer door zonder te wachten. `showAdModal` blijft aan zolang hij in beeld is,
    // zodat de mijlpaal er niet als deelvenster onder klaarligt.
    if (toontOnderbreking) {
      setShowAdModal(true);
      // iOS: eerst het personagevenster laten sluiten, anders wordt de advertentie gepresenteerd vanaf
      // een venster dat verdwijnt. Android wacht niet.
      const wacht = Platform.OS === 'ios' ? IOS_SLUITTIJD_MS : 0;
      const venstersDicht = wacht ? new Promise<void>((klaar) => setTimeout(klaar, wacht)) : Promise.resolve();
      void venstersDicht.then(toonInterstitial).finally(() => {
        setShowAdModal(false);
        verlaatVerhaal();
      });
      return;
    }
    verlaatVerhaal();
  }

  function verlaatVerhaal() {
    // Net een verhaal uitgelezen en een personage verdiend: het moment om om een beoordeling te
    // vragen (1.2.1). Ná het personage en ná de interstitial, en de functie wacht zelf tot de lezer
    // op Home staat. Hij bewaakt ook zelf dat het hooguit eens per 120 dagen gebeurt.
    void vraagOmBeoordeling();

    // Alles wat er voor dit verhaal op de stack ligt afpellen in plaats van Home er bovenop te
    // duwen; anders loopt de terugknop na het ontgrendelen weer door de reader heen.
    //
    // `dismissAll()` alleen landt op het tabblad dat het laatst openstond — vaak Profiel of
    // Voortgang — terwijl de knop "Continue to Home" heet. `navigate('/')` daarna wisselt naar de
    // Home-tab zonder een tweede Home op de stack te zetten.
    if (router.canDismiss()) {
      router.dismissAll();
      router.navigate('/');
      return;
    }
    router.replace('/');
  }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/*
        De statusbalk-inset staat hier en niet op een `SafeAreaView`: het scherm heeft
        `headerShown: false`, dus zonder deze padding valt "Back to Chapters" onder de klok en de
        systeem-iconen — zichtbaar in drie van de acht store-screenshots (LAUNCH-PLAN.md, Fase 7).
      */}
      <View
        style={[styles.header, { backgroundColor: theme.background, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerTop}>
          <Pressable
            onPress={handleTerugNaarOverzicht}
            style={[styles.headerButton, { backgroundColor: theme.backgroundElement }]}>
            <Ionicons name="arrow-back" size={16} color={theme.text} />
            <ThemedText type="smallBold">{t((s) => s.hoofdstuk.terugNaarOverzicht)}</ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={[styles.voortgangsbalkTrack, { backgroundColor: theme.backgroundElement }]}>
        <Animated.View
          style={[
            styles.voortgangsbalkVulling,
            { backgroundColor: tijdperk?.kleur ?? theme.accent },
            voortgangsbalkStijl,
          ]}
        />
      </View>

      {/* Geen `scrollEventThrottle`: Reanimated levert de events zelf op de UI-thread aan. */}
      <Animated.ScrollView onScroll={scrollHandler} contentContainerStyle={styles.scrollContent}>
        <Animated.View
          style={styles.scrollHeader}
          entering={FadeInDown.duration(Motion.duration.normaal)}>
          {zij ? (
            <View style={styles.zijKop}>
              <View style={[styles.zijRond, { backgroundColor: verhaal.portretKleur, borderColor: tijdperk?.kleur ?? theme.accent }]}>
                {zij.persoon.afbeelding ? <Image source={zij.persoon.afbeelding} style={styles.zijBeeld} contentFit="cover" /> : null}
              </View>
              <ThemedText type="smallBold" style={{ color: tijdperk?.kleur ?? theme.accent }}>
                {t((s) => s.boek.zijLabel)}
              </ThemedText>
            </View>
          ) : (
            <ThemedText type="small" themeColor="textSecondary">
              {t((s) => s.hoofdstuk.teller)(chapterId, verhaal.chapters.length)}
            </ThemedText>
          )}
          <ThemedText type="display">{v(chapter.titel)}</ThemedText>
        </Animated.View>

        <View style={styles.blokken}>
          {chapter.blokken.map((blok, index) => (
            <Animated.View
              key={index}
              entering={FadeInDown.delay(staggerVertraging(index + 1)).duration(
                Motion.duration.normaal
              )}>
              <BlokWeergave
                blok={blok}
                tijdperkKleur={tijdperk?.kleur ?? theme.inactive}
                // Zonder titel tekent `BlokWeergave` geen deelknop; de reader is de enige
                // aanroeper die er een heeft, en dus de enige plek waar citaten deelbaar zijn.
                verhaalTitel={v(verhaal.titel)}
                verhaalId={verhaal.id}
              />
            </Animated.View>
          ))}
        </View>

        {zij?.persoon.verhaalId ? (
          <AnimatedPressable
            onPress={() => router.push({ pathname: '/verhaal/[id]', params: { id: zij.persoon.verhaalId as string } })}
            style={[styles.zijLink, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText type="smallBold" style={{ flex: 1 }}>
              {t((s) => s.boek.zijVolledig)(zij.persoon.naam)}
            </ThemedText>
            <Ionicons name="arrow-forward" size={16} color={theme.text} />
          </AnimatedPressable>
        ) : null}

        {/* Hier stonden de quiz, de peiling en het keuzepunt als optionele kaarten
            (`InteractieveSectie`). Sinds 2026-10-22 komen ze in een paneel ná "Mark Complete";
            zie `handleMarkeerVoltooid` en `HoofdstukVragen`. */}

        {/* Hier stond de banner. Sinds v1.2 bewust niet meer in de reader: de tekst is het product,
            en een banner onder elk hoofdstuk is acht onderbrekingen per verhaal. De advertentie in
            de reader is de interstitial ná het personage, één keer per verhaal. */}
      </Animated.ScrollView>

      <View
        style={[
          styles.footer,
          { backgroundColor: theme.background, paddingBottom: insets.bottom + Spacing.three },
        ]}>
        {/* `haptisch={false}` waar de knop zelf al een zwaardere haptic afvuurt (voltooien) of de
            modal dat doet (ontgrendelen) — anders voel je twee tikjes achter elkaar. */}
        {zijKeuze ? (
          <View style={styles.keuze}>
            <View style={styles.zijKop}>
              <View style={[styles.zijRond, { backgroundColor: verhaal.portretKleur, borderColor: tijdperk?.kleur ?? theme.accent }]}>
                {zijKeuze.persoon.afbeelding ? <Image source={zijKeuze.persoon.afbeelding} style={styles.zijBeeld} contentFit="cover" /> : null}
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText type="caption" style={{ color: tijdperk?.kleur ?? theme.accent }}>
                  {t((s) => s.boek.zijLabel)}
                </ThemedText>
                <ThemedText type="smallBold">{v(zijKeuze.titel)}</ThemedText>
              </View>
            </View>
            <AnimatedPressable
              onPress={() => handleLeesZij(zijKeuze.id)}
              style={[styles.footerKnop, { backgroundColor: tijdperk?.kleur ?? theme.accent }]}>
              <ThemedText type="smallBold" style={{ color: theme.background }}>
                {t((s) => s.boek.zijLezen)}
              </ThemedText>
              <Ionicons name="book" size={16} color={theme.background} />
            </AnimatedPressable>
            {!isLastChapter ? (
              <AnimatedPressable
                onPress={handleNextChapter}
                style={[styles.footerKnop, { backgroundColor: theme.backgroundElement }]}>
                <ThemedText type="smallBold" numberOfLines={1} style={{ flexShrink: 1 }}>
                  {t((s) => s.boek.zijDoorgaan)(chapterId + 1, v(verhaal.chapters.find((c) => c.id === chapterId + 1)?.titel ?? { en: '' }))}
                </ThemedText>
                <Ionicons name="arrow-forward" size={16} color={theme.text} />
              </AnimatedPressable>
            ) : shouldShowUnlockButton ? (
              <AnimatedPressable
                onPress={event ? handleRondEventAf : handleUnlockCharacter}
                haptisch={false}
                style={[styles.footerKnop, { backgroundColor: theme.backgroundElement }]}>
                <ThemedText type="smallBold">{t((s) => s.boek.zijDoorgaanKlaar)}</ThemedText>
              </AnimatedPressable>
            ) : null}
          </View>
        ) : zij ? (
          <AnimatedPressable
            onPress={zijGelezen ? gaDoorNaZij : handleZijKlaar}
            haptisch={false}
            style={[styles.footerKnop, { backgroundColor: tijdperk?.kleur ?? theme.accent, flex: 1 }]}>
            <ThemedText type="smallBold" style={{ color: theme.background }}>
              {zijGelezen ? t((s) => s.boek.zijTerug) : t((s) => s.hoofdstuk.markeerVoltooid)}
            </ThemedText>
            <Ionicons name="checkmark-circle" size={16} color={theme.background} />
          </AnimatedPressable>
        ) : !progress.isChapterCompleted(chapterId) ? (
          <AnimatedPressable
            onPress={handleMarkeerVoltooid}
            haptisch={false}
            style={[
              styles.footerKnop,
              { backgroundColor: tijdperk?.kleur ?? theme.accent, flex: 1 },
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.background }}>
              {t((s) => s.hoofdstuk.markeerVoltooid)}
            </ThemedText>
            <Ionicons name="checkmark-circle" size={16} color={theme.background} />
          </AnimatedPressable>
        ) : shouldShowUnlockButton ? (
          <AnimatedPressable
            onPress={event ? handleRondEventAf : handleUnlockCharacter}
            haptisch={false}
            style={[
              styles.footerKnop,
              { backgroundColor: tijdperk?.kleur ?? theme.accent, flex: 1 },
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.background }}>
              {event
                ? t((s) => s.hoofdstuk.rondEventAf)
                : t((s) => s.hoofdstuk.ontgrendelPersonage)(verhaal!.personage.naam)}
            </ThemedText>
            <Ionicons name={event ? 'checkmark-circle' : 'star'} size={16} color={theme.background} />
          </AnimatedPressable>
        ) : (
          <AnimatedPressable
            onPress={handleNextChapter}
            disabled={isLastChapter}
            style={[
              styles.footerKnop,
              { backgroundColor: tijdperk?.kleur ?? theme.accent, flex: 1 },
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.background }}>
              {isLastChapter
                ? t((s) => s.hoofdstuk.allesVoltooid)
                : t((s) => s.hoofdstuk.volgende)}
            </ThemedText>
            <Ionicons
              name={isLastChapter ? 'checkmark-circle' : 'arrow-forward'}
              size={16}
              color={theme.background}
            />
          </AnimatedPressable>
        )}
      </View>

      {/* `key` per hoofdstuk: "Next Chapter" gaat via `router.replace`, dus de reader blijft gemonteerd
          en zonder key zou het paneel van hoofdstuk 4 beginnen bij de laatste stap van hoofdstuk 3. */}
      <HoofdstukVragen
        key={`${verhaal.id}#${chapterId}`}
        zichtbaar={toonVragen}
        interactie={interactie}
        accent={tijdperk?.kleur ?? theme.accent}
        verhaalId={verhaal.id}
        chapterId={chapterId}
        onKlaar={handleVragenKlaar}
      />

      {/* Niet over een ander venster heen: twee `Modal`s tegelijk is op Android vaak één onzichtbare.
          Wie midden in de vragen of de viering de verbinding verliest, maakt die gewoon af — de
          vragen staan dan al op het scherm, en de stemmen draaien zelf terug als ze niet aankomen. */}
      <StoryLimitModal visible={limietBereikt} onClose={handleLimietSluiten} />

      <OfflineModal
        visible={offlineGeblokkeerd && !toonVragen && !vragenSluiten && !showUnlockModal && !showAdModal && !limietBereikt}
        onOpnieuw={opnieuwProberen}
        onTerug={handleTerugNaarOverzicht}
      />

      <Modal visible={showUnlockModal} animationType="fade" transparent={true}>
        <CharacterUnlockModal
          personageNaam={verhaal?.personage.naam ?? 'Character'}
          personageImage={verhaal?.afbeelding}
          kleur={tijdperk?.kleur}
          onClose={handleCloseUnlockModal}
        />
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  headerTop: {
    gap: Spacing.two,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.one,
  },
  voortgangsbalkTrack: {
    height: 3,
    width: '100%',
  },
  voortgangsbalkVulling: {
    height: 3,
  },
  scrollContent: {
    padding: Spacing.four,
    gap: Spacing.two,
    paddingBottom: Spacing.six,
    // Zie MAX_LEESBREEDTE: op een breed scherm blijft de kolom leesbaar en houdt de
    // 16:9-scèneafbeelding een hoogte die niet de hele viewport opeet.
    width: '100%',
    maxWidth: MAX_LEESBREEDTE,
    alignSelf: 'center',
  },
  scrollHeader: {
    gap: Spacing.one,
    marginBottom: Spacing.three,
  },
  blokken: {
    gap: Spacing.four,
  },
  keuze: { flex: 1, gap: Spacing.two },
  footer: {
    flexDirection: 'row',
    gap: Spacing.two,
    padding: Spacing.three,
  },
  zijKop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  zijRond: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden', borderWidth: 2 },
  zijBeeld: { width: '100%', height: '100%' },
  zijLink: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, padding: Spacing.three, borderRadius: Radii.card, marginTop: Spacing.three },
  footerKnop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    borderRadius: Radii.button,
  },
});
