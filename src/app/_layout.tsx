import { useEffect, useState, useSyncExternalStore } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  router,
  useRootNavigationState,
  useSegments,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AppHeader } from '@/components/app-header';
import { SplashScreen } from '@/components/splash-screen';
import { AchievementUnlockModal } from '@/components/achievement-unlock-modal';
import { PrestatieMelding } from '@/components/prestatie-melding';
import { ShareAchievementModal } from '@/components/share-achievement-modal';
import { useAankopen } from '@/hooks/use-aankopen';
import { useAdvertenties } from '@/hooks/use-advertenties';
import { useDagelijkseHerinnering } from '@/hooks/use-dagelijkse-herinnering';
import { usePrestaties } from '@/hooks/use-prestaties';
import { usePushRegistratie } from '@/hooks/use-push-registratie';
import { useStreakHerinnering } from '@/hooks/use-streak-herinnering';
import { useStreakWidget } from '@/hooks/use-streak-widget';
import { useWinkel } from '@/hooks/use-winkel';
import { Colors } from '@/constants/theme';
import { useEffectieveKleurenSchema, useTheme } from '@/hooks/use-theme';
import { useVoortgangSync } from '@/hooks/use-voortgang-sync';
import { useAnalytics } from '@/hooks/useAnalytics';
import { heeftGebruikersnaam, useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/auth-store';
import { useOnboardingStore } from '@/store/onboarding-store';
import { useSubscriptionStore } from '@/store/subscription-store';

/** De routes die je zonder sessie mag zien. Alles daarbuiten stuurt de poort naar /intro. */
// `intro` hoort erbij (1.4.5): een lezer zonder sessie mag daar zijn, en wie wél een sessie heeft
// wordt er net zo hard weggestuurd als van `login`.
const AUTH_ROUTES = ['login', 'signup', 'intro'];

// Het navigatiethema met de achtergrond van de app. Met de standaardthema's van React Navigation schoof een
// nieuw scherm over wit (licht) of bijna-zwart (donker) in, en dat zag je als een witte flits na het inloggen
// met Apple (TestFlight, 2026-11-04). `card` is de achtergrond achter elk scherm in de Stack.
const NAVIGATIE_LICHT = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: Colors.light.background, card: Colors.light.background },
};
const NAVIGATIE_DONKER = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: Colors.dark.background, card: Colors.dark.background },
};

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  const kleurenSchema = useEffectieveKleurenSchema();

  // Eén plek die de dagelijkse herinnering plant of annuleert (B6). Hij vraagt hier niets aan de
  // gebruiker — dat gebeurt pas na het eerste afgeronde hoofdstuk.
  useDagelijkseHerinnering();

  // De enige `useAuth()` van de app: hij zet de sessie-listener op en houdt de auth-store gelijk
  // met Supabase. De schermen gebruiken de losse `login`/`signup`/`logout` functies.
  const { isLoading, user } = useAuth();

  // De abonnementsrij uit Supabase, opgehaald zodra er een sessie is (Fase 1). Bij uitloggen
  // terug naar de beginstand: bleef de vorige stand staan, dan zou de volgende lezer op dit
  // toestel diens abonnement zien tot de eerste ronde binnen is.
  const loadSubscription = useSubscriptionStore((s) => s.loadSubscription);
  const resetSubscription = useSubscriptionStore((s) => s.reset);

  useEffect(() => {
    if (user?.id) {
      void loadSubscription(user.id);
    } else {
      resetSubscription();
    }
  }, [user?.id, loadSubscription, resetSubscription]);

  // En de winkelkant daarvan: RevenueCat koppelen aan deze lezer, en de server laten bijwerken
  // als Google Play al premium zegt en de rij nog niet. Zonder sleutel of op web doet hij niets.
  useAankopen();

  // AdMob (v1.2): toestemming vragen en de SDK starten, alleen voor een gratis lezer en pas als
  // diens abonnement binnen is — anders krijgt een Pro-lezer het toestemmingsvenster te zien.
  useAdvertenties();

  // Even zo: de enige plek die voortgang met Supabase synchroniseert (deel 3). Hij haalt op bij
  // een nieuwe sessie en probeert het opnieuw zodra het netwerk of de app terugkomt.
  useVoortgangSync();

  // De streak-widget op het homescreen (1.3) direct bijwerken als de streak of de taal verandert,
  // en als de app naar de achtergrond gaat. Zonder widget of buiten Android doet hij niets.
  useStreakWidget();

  // De winkel (1.3): Dukaten inleveren, Pro-bevriezers aanvullen, de stand ophalen en zo nodig een
  // gemiste dag met een bevriezer overbruggen. Bij een sessie en bij elke terugkeer naar de app.
  useWinkel();

  // En de enige plek die Firebase Analytics aanstuurt: hij past de opgeslagen toestemming toe,
  // koppelt de metingen aan de ingelogde gebruiker en meldt elke schermwissel. Losse
  // gebeurtenissen staan in de schermen zelf. Hij moet ná `useAuth()` staan, zodat de sessie al
  // in de store zit wanneer hij het gebruiker-id doorgeeft.
  useAnalytics();

  // De laatste twee bewoners van de root layout, om dezelfde reden als de vier hierboven: er is
  // per taak precies één plek die hem uitvoert.
  //
  // `useStreakHerinnering()` plant de lokale waarschuwing dat je reeks vanavond afloopt — geen
  // server, geen FCM. `usePushRegistratie()` doet de FCM-kant: het toestel registreren, luisteren
  // of het token vernieuwt, en een tik op een melding omzetten in een navigatie. Zonder
  // `google-services.json` doet die tweede niets en klaagt hij niet (zie `lib/push.ts`).
  useStreakHerinnering();
  usePushRegistratie();

  // En de mijlpalen: hij meet de vier tellers en kondigt een nieuwe mijlpaal aan — als strook in
  // de app wanneer je kijkt, als melding wanneer je dat niet doet. Staat ná `usePushRegistratie()`
  // omdat die de Android-kanalen aanmaakt, en `prestatie` is er daar één van.
  usePrestaties();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={kleurenSchema === 'dark' ? NAVIGATIE_DONKER : NAVIGATIE_LICHT}>
        {/* De iconen in de statusbalk volgen het thema van de app, niet dat van het toestel. Zonder
            deze regel kiest Android zelf, en kreeg je witte klok- en batterij-iconen op de beige
            achtergrond (de app staat standaard op licht, ook als de telefoon donker staat). */}
        <StatusBar style={kleurenSchema === 'dark' ? 'light' : 'dark'} />
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
        {/* Zolang de sessie nog niet is gecontroleerd mag er niets van de app te zien zijn: anders
            flitst Home voorbij voordat de poort naar /login stuurt. */}
        {!showSplash && isLoading && <SessieLaadscherm />}
        <AuthPoort />
        {/* Boven de Stack, zodat de strook op elk scherm kan verschijnen. Hij vangt zelf geen
            aanrakingen buiten zijn eigen kader (`pointerEvents="box-none"`). */}
        <PrestatieMelding />
        {/* Het venster achter de strook en achter elke tegel in het raster op Voortgang. Het staat
            hier en niet in het raster, omdat de strook — die hierboven hangt — er ook naartoe
            leidt; twee kopieën zouden op elkaar kunnen stapelen. Het rendert `null` zolang er
            niets is aangetikt. */}
        <AchievementUnlockModal />
        {/* En het deelvenster erachter. Het hangt hier om exact dezelfde reden als de twee
            hierboven: er zijn twee ingangen (de deelknop in het detailvenster, en `usePrestaties()`
            dat het bij een verse mijlpaal zelf opent) en twee kopieën zouden op elkaar kunnen
            stapelen. `prestatie-store` zorgt dat er nooit twee van deze drie tegelijk openstaan. */}
        <ShareAchievementModal />
        <Stack screenOptions={{ header: (props) => <AppHeader {...props} /> }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          {/* De intro voor nieuwe lezers en het Pro-aanbod erna (1.4.5): volledig scherm, eigen kop. */}
          <Stack.Screen name="intro" options={{ headerShown: false }} />
          <Stack.Screen name="intro-pro" options={{ headerShown: false, gestureEnabled: false }} />
          {/* Een gastaccount bewaren (1.5.0). Geen auth-route: de poort laat hem met rust, zodat
              alleen het scherm zelf beslist waarheen na het koppelen. De kop zet het scherm zelf. */}
          <Stack.Screen name="account-bewaren" />
          {/* Het verplichte naamscherm: de poort stuurt er elke lezer heen zonder gebruikersnaam. */}
          <Stack.Screen name="kies-naam" options={{ headerShown: false, gestureEnabled: false }} />
          {/* Instellingen en de avatarkiezer horen bij de Profiel-tab, maar staan als
              stack-scherm *naast* de tabbladen — net als `verhaal/[id]`. Ze konden geen
              `(tabs)/profiel/settings.tsx` worden: dan zou `(tabs)/profiel.tsx` (dat niet
              verwijderd mag worden, zie CLAUDE.md) dezelfde route `/profiel` opeisen.
              De titels zetten de schermen zelf, zodat ze vertaald meebewegen. */}
          <Stack.Screen name="profiel/settings" />
          <Stack.Screen name="profiel/upload-avatar" options={{ presentation: 'modal' }} />
          <Stack.Screen name="profiel/gebruikersnaam" options={{ presentation: 'modal' }} />
          <Stack.Screen name="profiel/wachtwoord" options={{ presentation: 'modal' }} />
          {/* Vrienden uitnodigen. Staat hier en niet onder `(tabs)/profiel/`, om dezelfde reden
              als de twee schermen hierboven: `(tabs)/profiel.tsx` mag niet verwijderd worden en
              zou anders dezelfde route `/profiel` opeisen. */}
          <Stack.Screen name="profiel/invite-friends" />
          {/* De voorwaarden en het privacybeleid, geopend vanuit Instellingen. In de app zelf en
              niet als link naar buiten: ze werken zo offline en hangen niet af van een URL die
              nog niet gepubliceerd is. Play wil dat privacybeleid daarnaast nog steeds op een
              bereikbare URL; dat staat uitgelegd in het privacyscherm zelf. */}
          {/* De winkel (1.3). Een stack-scherm en geen tabblad: je komt er via het Dukaten-knopje
              rechtsboven (`KopActies`). `(tabs)/winkel.tsx` is een omleiding hierheen. */}
          <Stack.Screen name="shop" />
          {/* De trivia tegen Phoxy (1.4.5). Was het tabblad Explore; nu alleen bereikbaar via de
              kaart "Test your history skills!" op Home (en de kroontjes op Profiel). */}
          <Stack.Screen name="trivia" />
          <Stack.Screen name="profiel/terms" />
          <Stack.Screen name="profiel/privacy" />
          {/* Grafsteen: het dev-dashboard is eruit gehaald. Niets linkt hierheen; de route blijft
              bestaan omdat het bestand blijft bestaan (zie CLAUDE.md, "File deletion"). */}
          <Stack.Screen name="profiel/analytics" />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

/**
 * De auth-poort (R8.AUTH deel 2).
 *
 * Rendert niets — hij kijkt alleen of de huidige route bij de sessie past en corrigeert met een
 * `replace`. Bewust een omleiding en geen twee losse navigators: Expo Router is file-based, dus
 * de routeboom staat al vast; een tweede `<Stack>` naast deze zou dezelfde bestanden nog een keer
 * registreren. Zo blijft ook een deeplink naar /verhaal/... afgeschermd.
 */
function AuthPoort() {
  // Leest de store rechtstreeks in plaats van `useAuth()`: die hook zet ook de sessie-listener
  // op en die hoort maar één keer te draaien (hierboven, in RootLayout).
  const user = useAuthStore((state) => state.user);
  const profiel = useAuthStore((state) => state.profiel);
  const isLoading = useAuthStore((state) => state.isLoading);
  const segments = useSegments();
  // Zonder gemonteerde navigator gooit `replace()` "Attempted to navigate before mounting the
  // Root Layout component" — deze key is er pas als de boom staat.
  const navigatieKlaar = useRootNavigationState()?.key !== undefined;
  // De intro (1.4.5): wie hem nog niet zag, komt daar in plaats van op `/login`; wie hem net
  // afrondde, krijgt na het inloggen eenmalig het Pro-aanbod. Beslissen vóór `onboarding-store`
  // gelezen is zou een terugkerende lezer de intro een frame laten zien.
  const onboardingKlaar = useSyncExternalStore(
    useOnboardingStore.persist.onFinishHydration,
    useOnboardingStore.persist.hasHydrated,
    () => false,
  );
  const introGezien = useOnboardingStore((state) => state.gezien);
  const afrondenOpen = useOnboardingStore((state) => state.afrondenOpen);

  useEffect(() => {
    if (isLoading || !navigatieKlaar || !onboardingKlaar) return;

    const opAuthScherm = AUTH_ROUTES.includes(segments[0] ?? '');
    // Een gast (1.5.0, anoniem account) heeft wél een sessie maar mag op de auth-schermen blijven:
    // de intro loopt als gast, en vanuit "inloggen" kan hij overstappen naar een bestaand account.
    const gast = user?.is_anonymous === true;
    // Elke lezer heeft een gebruikersnaam (gast, Apple, Google of e-mail). Een gast midden in de intro
    // vult hem daar in (stap "profiel"), dus die laat de poort met rust.
    const naamOntbreekt =
      !!user && !heeftGebruikersnaam(user, profiel) && (segments[0] as string) !== 'kies-naam' && !(gast && (opAuthScherm || !introGezien));
    if (naamOntbreekt) {
      router.replace('/kies-naam' as never);
    } else if (!user && !opAuthScherm) {
      // Altijd het welkomstscherm, ook na uitloggen (wens van de eigenaar, 2026-10-28): daar kies
      // je zelf "Get started" of "I already have an account", in plaats van op een kaal inlogscherm.
      router.replace('/intro');
    } else if (user && !gast && opAuthScherm) {
      router.replace(afrondenOpen ? '/intro-pro' : '/');
    } else if (gast && !introGezien && segments[0] !== 'intro') {
      // App gesloten midden in de intro: daar verder, niet op een Home zonder naam of eerste verhaal.
      router.replace('/intro');
    } else if (user && afrondenOpen && !opAuthScherm && segments[0] !== 'intro-pro' && segments[0] !== 'account-bewaren' && (segments[0] as string) !== 'kies-naam') {
      // De intro is af maar het Pro-aanbod kwam nooit in beeld (app gesloten tussen account en
      // aanbod). Zonder dit blijft `afrondenOpen` voorgoed staan, en wachten de advertenties erop.
      // Niet vanaf `/kies-naam`: zonder naam stuurt de regel hierboven meteen terug, en die lus liet de
      // app crashen (2026-12-07). Dat scherm gaat na het opslaan zelf naar het aanbod.
      router.replace('/intro-pro');
    }
  }, [user, profiel, isLoading, navigatieKlaar, onboardingKlaar, introGezien, afrondenOpen, segments]);

  return null;
}

/** Effen scherm over de app terwijl `getSession()` uit AsyncStorage leest. */
function SessieLaadscherm() {
  const theme = useTheme();
  return (
    <View style={[StyleSheet.absoluteFill, styles.laadscherm, { backgroundColor: theme.background }]}>
      <ActivityIndicator color={theme.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  laadscherm: {
    alignItems: 'center',
    justifyContent: 'center',
    // Boven de Stack, onder de splash.
    zIndex: 1,
  },
});
