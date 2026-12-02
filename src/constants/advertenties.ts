import { Platform } from 'react-native';

/**
 * De AdMob-instellingen, op één plek (v1.2).
 *
 * **Wat hier staat is niet geheim.** Een app-ID en een ad unit-ID zitten hoe dan ook in de bundel
 * en het manifest; AdMob beschermt ze niet met geheimhouding maar met de koppeling aan dit pakket.
 *
 * **Zolang een eenheid `null` is, toont een productiebuild op die plek niets.** In `__DEV__` wordt
 * dan Google's test-eenheid gebruikt, zodat je de plaatsing kunt bekijken zonder een echte
 * vertoning te veroorzaken. Echte advertenties aantikken op je eigen toestel is een klassieke
 * reden voor AdMob om een account te blokkeren — daarom nooit een echte eenheid in `__DEV__`.
 *
 * Het **app-ID** staat niet hier maar in `app.json` (plugin `react-native-google-mobile-ads`),
 * want het moet in het manifest staan vóórdat er één regel JS draait: `ca-app-pub-5960565412463172~2661644668`
 * (account Demore, sinds 2026-10-22). Het iOS-app-ID (`~1209743414`) staat er ook, sinds 1.5.2.
 *
 * **Het app-ID staat twee keer in `app.json`, en beide moeten gelijk blijven**: in het plugin-blok
 * (`androidAppId`, voor het manifest) én als top-level-sleutel `react-native-google-mobile-ads`
 * (`android_app_id`; `ios_app_id` ernaast voor de symmetrie). Die tweede is een omweg om een bug in 17.2.0 heen: zonder die sleutel zet
 * `android/app-json.gradle` een variabele met een tikfout (`googleAdsJson`), en dan faalt
 * `build.gradle` op "Cannot get property 'googleMobileAdsJson'". Expo meldt bij elk commando dat het
 * die extra sleutel negeert. Dat klopt, want hij is alleen voor Gradle bedoeld.
 */
type Eenheden = { banner: string | null; interstitial: string | null; beloond: string | null };

const ANDROID: Eenheden = {
  banner: 'ca-app-pub-5960565412463172/4405971174', // banner-main
  interstitial: 'ca-app-pub-5960565412463172/3587713526', // interstitial-story-end
  // "Watch an ad for +1 life" op Explore (1.4.3). Op `null` zetten haalt de knop uit een
  // productiebuild; in `__DEV__` draait hij altijd op Google's test-eenheid.
  beloond: 'ca-app-pub-5960565412463172/3973568784', // rewarded-trivia-life
};

/** iOS-eenheden (aangemaakt 2026-12-02, sinds 1.5.2). */
const IOS: Eenheden = {
  banner: 'ca-app-pub-5960565412463172/3109982599', // banner-main-ios
  interstitial: 'ca-app-pub-5960565412463172/4485362186', // interstitial-story-end-ios
  beloond: 'ca-app-pub-5960565412463172/5822494582', // rewarded-trivia-life-ios
};

export const ADMOB_EENHEDEN: Eenheden = Platform.OS === 'ios' ? IOS : ANDROID;

/**
 * De vaste banner op Home en op het tijdperk-scherm. Bewust **niet** in de reader: daar is de
 * tekst het product, en een banner onder elk hoofdstuk zou acht keer per verhaal dezelfde
 * onderbreking zijn. Keuze van de eigenaar, 2026-10-22.
 */
export const ADS_ENABLED = true;

/**
 * Waar de banner (`AdBanner`) staat, sinds 1.4.3: Home, de routekaart van een tijdperk, Profiel
 * (onder de personagecollectie) en de Winkel (onderaan). **Niet in de reader** (zie hierboven) en
 * **niet op Explore**: daar zitten snelle spelknoppen, en een banner naast knoppen waar je snel op
 * tikt levert per ongeluk geklikte advertenties op — dat is precies het ongeldige verkeer waar
 * AdMob accounts voor schorst. Explore heeft in plaats daarvan de beloonde advertentie (+1 leven),
 * en die kiest de lezer zelf.
 */
