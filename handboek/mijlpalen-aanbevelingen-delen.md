# Mijlpalen, aanbevelingen, sociaal delen, uitnodigingen

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 812-1075), tekst ongewijzigd.

### Mijlpalen (`src/constants/prestaties.ts`, `use-prestaties.ts`, `achievement-store.ts`)

De "achievements" uit het pushplan. Veertien stuks, over vier tellers: afgeronde hoofdstukken,
uitgelezen verhalen, ontgrendelde personages en de streak.

- **Ze worden afgeleid, niet bijgehouden.** Geen tabel, geen teller, geen vijfde sync-store: een
  mijlpaal is een uitspraak over voortgang die al in drie gesynchroniseerde stores staat. Wat
  `prestatie-store` wél bewaart is uitsluitend **welke al is aangekondigd** — plus
  `geinitialiseerd`. Dat laatste veld is het belangrijkste van de hele feature: zonder die vlag
  krijgt iedereen die deze versie installeert met 50 hoofdstukken achter de rug zes felicitaties
  bij de eerste start. De eerste meting schrijft dus alles stil bij. Om dezelfde reden wordt er
  hoogstens **één per meting** aangekondigd en de rest stil bijgeschreven.
- **`meet()` wacht op de hydratie van alle vier de stores.** Meten vóór AsyncStorage gelezen is
  legt "nul mijlpalen" vast als beginstand, waarna de hydratie er vijftig hoofdstukken naast legt
  en de lezer alsnog zijn hele geschiedenis als meldingen terugkrijgt — precies wat
  `geinitialiseerd` moest voorkomen.
- **Voorgrond wordt een strook, achtergrond wordt een melding.** Een mijlpaal wordt bijna altijd
  bereikt terwijl je naar de app kijkt, en een systeemmelding over iets wat je zojuist zelf deed is
  ruis (zelfde afweging als bij de verwijderde ontgrendelmelding). `PrestatieMelding` in de root
  layout is bewust een strook en geen modal: de zware onderbreking is gereserveerd voor het
  ontgrendelde personage, en deze mag daar niet mee botsen — hij blokkeert niets, wacht op geen
  `onClose` en verdwijnt na 4,5 seconde.
- **De schakelaar staat uit-zetbaar in Instellingen** (`prestatiesAan` →
  `notification_preferences.achievements_enabled`, standaard **aan**, zelfde redenering als
  `streakAan`). Uit betekent: geen aankondiging, maar de mijlpaal wordt wél bijgeschreven en staat
  gewoon op Profiel. Een mijlpaal afzeggen is iets anders dan hem niet verdienen.
- **Een vergrendelde tegel in `PrestatieRaster` verklapt zijn naam wél**, anders dan een
  vergrendelde `CharacterCard`. Daar is de naam de beloning; hier is hij het doel.
- Namen staan per mijlpaal in i18n (`prestatie.namen`, getypeerd als `Record<PrestatieId, string>`
  — een mijlpaal zonder naam is dus een compileerfout), de uitleg wordt per categorie samengesteld.
- Eigen Android-kanaal (`prestatie`) en een eigen analytics-gebeurtenis
  (`ACHIEVEMENT_UNLOCKED`), met `tegelijk` erin: structureel meer dan 1 betekent dat de eerste
  meting ergens te vroeg gebeurt.

#### De serverkant (`achievement-store.ts`, `public.achievements`)

**Óf een mijlpaal behaald is blijft afgeleid; de server bewaart alleen wat je niet kunt
terugrekenen.** Dat zijn drie dingen: wánneér hij verdiend is, hoeveel punten hij opleverde, en
of hij gedeeld is. De catalogus zelf staat nog steeds in `prestaties.ts` — een tweede lijst van
veertien mijlpalen in de database zou betekenen dat je een badge kunt zien die geen naam heeft, of
een melding krijgt voor iets dat op Voortgang niet bestaat.

- **Drie tabellen.** `public.achievements` is de spiegel van `PRESTATIES` (id, categorie, drempel,
  icoon, `reward_points`, plus `naam_en` — uitsluitend voor teksten die de *server* opstelt; de
  app leest die kolom nooit en gebruikt `prestatie.namen` uit i18n). `public.user_achievements`
  is één rij per gebruiker per mijlpaal met `unlocked_at`/`shared`/`shared_at`.
  `public.achievement_progress` houdt "3 van de 7" bij — voor **alle** veertien, ook de behaalde.
  Er is geen delete-policy, dus een rij die bij het ontgrendelen op "9 van de 10" blijft staan
  blijft dat voorgoed, en een sweep zou "nog één hoofdstuk" sturen voor iets dat al binnen is.
  Zo leest de tabel zichzelf: behaald is precies `current_value >= target_value`.
  **Wijkt de tabel af van `prestaties.ts`, dan is `prestaties.ts` leidend** — de app leest zijn
  definities nooit van de server, dus een verschil valt anders nergens op.
- **`achievement_progress` is er voor de server, niet voor de client.** De app rekent dezelfde
  voortgang zelf uit de vier tellers uit, offline en actueler; de tabel bestaat zodat een
  push-sweep "nog één hoofdstuk" kan vragen. Hij wordt dus wel geschreven en nooit teruggelezen.
- **`achievement-store` is de vijfde regel in `SYNC_STORES`** en volgt het bekende contract
  (`heeftOnverzondenWijzigingen` / `syncToSupabase` / `resetSyncStatus` + een `haalOp`). Bij het
  samenvoegen wint de **vroegste** `unlockedAt` — een tweede toestel dat vandaag inlogt mag
  "verdiend op 3 maart" niet naar vandaag verzetten — en is `gedeeld` een OF.
- **Het staat náást `prestatie-store` en niet erin, met opzet.** Die bewaart welke aankondiging je
  op *dit toestel* hebt gezien en synchroniseert daarom nooit (zie `geinitialiseerd`); deze bewaart
  een feit over de *lezer* en synchroniseert daarom altijd. Eén store met twee tegengestelde
  sync-regels behandelt de ene helft van zijn velden altijd verkeerd.
- **De eerste meting registreert wél, maar kondigt niets aan.** Anders heeft wie deze versie
  installeert met vijftig hoofdstukken achter de rug badges zonder datum. Het moment is dan "nu";
  de samenvoeging zet het terug zodra de server een eerdere datum blijkt te kennen.
- **Punten zijn een score, geen munteenheid.** Ze staan in `PRESTATIES.punten` (bundel, dus een
  wijziging is één app-update) en zijn gespiegeld in `reward_points`. Er is niets voor te kopen,
  en dat is de reden dat ze lokaal mogen staan; ging er ooit iets mee te betalen, dan moeten ze
  eerst naar de server.
- **De teller op Voortgang rekent met de afgeleide stand, niet met `achievement-store`.** Die
  loopt achter zolang een verse ontgrendeling nog niet gepusht is, en een puntenteller die na het
  afvinken van een hoofdstuk twee seconden blijft hangen leest als een fout.

#### Het venster en delen (`achievement-unlock-modal.tsx`, `constants/deel.ts`)

- **De aankondiging blijft de strook; het venster is een tik verderop.** `PrestatieMelding`
  schuift nog steeds binnen als er iets behaald is, maar is nu een *ingang*: aantikken opent
  `AchievementUnlockModal` in plaats van de strook alleen weg te halen. Zo bestaat de zwaardere
  viering wél, zonder ooit over de `CharacterUnlockModal` in de reader heen te vallen — dezelfde
  afweging die de strook überhaupt een strook maakte.
- **Het venster hangt één keer in de root layout** en wordt gestuurd door
  `prestatie-store.detailId`, omdat er twee ingangen naartoe leiden (de strook en elke tegel in
  het raster). Twee kopieën zouden op elkaar kunnen stapelen. De tegels riepen hiervoor `meld()`
  aan; dat kon niet blijven, want in een systeemvenster past geen deelknop.
- **`constants/deel.ts` is een intent, net als `haptics.ts` en `dialoog.ts`**: hij gooit nooit en
  geeft `'gedeeld' | 'gekopieerd' | 'afgebroken' | 'niet-mogelijk'` terug. Op web is `Share` uit
  react-native niet te vertrouwen, dus daar is het `navigator.share` → klembord → niets. **Alleen
  `gedeeld` en `gekopieerd` zetten de `shared`-vlag** — een weggeklikt deelvenster is geen delen.
- **`user_achievements` heeft een update-policy nodig en niet alleen insert.** Zonder die policy
  raakt de upsert van een bestaande rij nul rijen zonder foutmelding, en kan de `shared`-vlag dus
  nooit gezet worden. Delete-policies zijn er bewust op geen van de drie: verwijderen loopt via de
  `delete-account` edge function en de cascade.

### Aanbevelingen (`src/content/aanbeveling.ts`, `recommendation-store.ts`, `public.story_recommendations`)

Welk verhaal we deze lezer voorstellen, en waarom. **De keuze wordt afgeleid, de uitkomst wordt
bewaard** — zelfde scheiding als bij de mijlpalen.

- **`content/aanbeveling.ts` is de logica en is zuiver**: `detectFavoriteEra(voortgang)` →
  `suggestUnreadStory(voortgang, tijdperkId)` → `bepaalAanbeveling(voortgang)`, met een
  `Leesvoortgang`-type dat de vorm van `story-progress-store.progress` overtypt in plaats van hem
  te importeren (anders is het een importlus, en dan is de logica niet met verzonnen voortgang te
  beproeven).
- **De volgorde is regel voor regel dezelfde als die van `push_kandidaten`** (de CTE's
  `voorkeur_tijdperk` en `aanbeveling`): meest gelezen tijdperk, gelijkspel op tijdperk-id, dan
  ongeopende verhalen op `volgorde` en id. Wie 's avonds een melding over Ashoka krijgt en de app
  opent moet daar niet ineens Joan of Arc aangeraden zien. **Wijzigt de ene kant, wijzig de andere
  mee.** Nevengevolg dat je moet kennen: voor een verse lezer is dat globaal-alfabetisch en dus
  `james-watt`, niet het eerste tijdperk. Dat is wat de push vandaag óók kiest; wil je het
  chronologisch, verander dan beide kanten (de server heeft daarvoor het tijdperknummer in
  `story_catalog` nodig, dat staat er nog niet in).
- **Voorkeur is een voorkeur, geen filter.** Is het favoriete tijdperk uitgelezen, dan wijkt de
  suggestie uit naar de rest (reden `next_up`) in plaats van leeg te blijven.
- **Voorkeur telt verhalen, geen hoofdstukken.** Acht hoofdstukken van één Romeins verhaal wegen
  minder dan één hoofdstuk van elk van drie middeleeuwse: breedte zegt meer over smaak dan diepte,
  want diepte volgt vooral uit waar je toevallig begon.
- **`recommendation-store` is de zesde regel in `SYNC_STORES`** en volgt het bekende contract
  (`heeftOnverzondenWijzigingen` / `syncToSupabase` / `resetSyncStatus` + `haalAanbevelingenOp`).
  Bij het samenvoegen wint de **vroegste** `aangemaaktOp` én de reden die bij dat moment hoorde.
  De publieke kant is `recommend()` / `genereerAanbeveling()` / `loadRecommendations()` /
  `getNext()`.
- **`getNext()` slaat over in plaats van te verwijderen.** Een aanbeveling voor een verhaal waar
  inmiddels een hoofdstuk van af is dooft vanzelf uit; er is bewust geen delete-policy op de tabel
  (zoals overal in dit project), dus opruimen kan niet en hoeft niet.
- **`reason` is een slug en heeft géén check-constraint.** De app toont hem in vier talen, dus de
  zin hoort in i18n; en een constraint zou betekenen dat een appversie met een nieuwe reden bij
  elke sync stukloopt op een vergeten migratie. `leesServerAanbevelingen` filtert onbekende
  redenen er in plaats daarvan bij het lezen uit, net als `leesServerPrestaties` met onbekende
  `achievement_id`s. Er is om dezelfde reden geen foreign key naar `story_catalog`: die tabel is
  afgeleid en met de hand gesynchroniseerd.
- ⚠️ **Sinds 1.4.2 staat `RecommendedStoryCard` niet meer op Home** (vervangen door de reiskaart, zie
  "Home: de reis van Rome tot vandaag") en is hij **orphaned**. Daarmee roept niets in de app
  `genereerAanbeveling()` nog aan: `story_recommendations` groeit niet meer, en `push_kandidaten`
  valt terug op zijn eigen afleiding (op smaak, niet op de tijdlijn). Pas dat aan zodra de push live
  gaat, anders noemt de melding een ander verhaal dan de reiskaart. Wat hieronder over de kaart
  staat, beschrijft de toestand tot 1.4.1.
- **`RecommendedStoryCard` op Home was de enige aanroeper**, en meet opnieuw zodra `progress`
  wijzigt — een afgerond hoofdstuk levert dus meteen een verse suggestie. De kaart staat direct
  onder de hero: de hero is de redactionele keuze (`uitgelicht`), dit is de keuze op maat. Hij
  navigeert zelf (zoals `VerhaalCarouselKaart`) en krijgt geen props, want er is precies één
  bestemming en die volgt uit het verhaal dat hij toont.
- **De kaart wacht op de hydratie van beide stores voordat hij íets toont.** Zonder dat leest de
  lege staat ("je hebt elk verhaal geopend") een paar frames lang als waarheid en klapt de kaart
  daarna om — en erger: `genereerAanbeveling()` zou dan meten alsof je nooit iets las en dat
  vervolgens synchroniseren. De laadtoestand is bewust een vorm en geen "laden…"-tekst. De
  serverronde heeft géén eigen laadtoestand: die vult alleen aan wat er al staat.
- **`useShallow` in de selector is geen optimalisatie maar een noodzaak.** `getNext()` bouwt elke
  aanroep een nieuw object; een selector die telkens een nieuwe referentie teruggeeft laat
  `useSyncExternalStore` eindeloos hertekenen.
- **De push komt van de server, niet van de kaart.** `push_kandidaten` kiest sinds de migratie
  `push_kandidaten_gebruikt_story_recommendations` éérst een ongeopend verhaal uit
  `story_recommendations` (nieuwste eerst) en valt daarna pas terug op zijn eigen afleiding — dus
  melding en kaart noemen hetzelfde verhaal. **Roep `send-push` niet aan vanuit de app**: die
  weigert een lezerstoken met 403 `alleen_service_role` (zonder die controle kan elke ingelogde
  lezer een melding naar een willekeurige `userId` sturen), en een melding over een aanbeveling
  die op dat moment op het scherm staat is dezelfde ruis als de geschrapte ontgrendelmelding.
- **`RECOMMENDATION_GENERATED` wordt alleen gelogd bij een échte nieuwe aanbeveling.** De kaart
  meet bij elke voortgangswijziging en elke montage opnieuw; zonder die controle telt de
  gebeurtenis hertekeningen. Samen met `notification_opened` en `story_read` vormt hij de
  trechter voorgesteld → aangetikt → geopend.
- De teksten staan onder `aanbeveling` in i18n, met `reden` getypeerd tegen `AanbevelingReden`
  (een reden zonder tekst is een compileerfout, net als bij `prestatie.namen`). Alle drie zijn
  functies met dezelfde handtekening, ook al gebruiken er twee de tijdperknaam niet — dan hoeft
  de kaart niet te weten welke reden een parameter kent.

### Sociaal delen (`constants/deel.ts`, `deel-opties.tsx`, `share-*`, `referral-store.ts`)

Drie dingen zijn deelbaar — een mijlpaal, een fragment uit een hoofdstuk, en een uitnodiging — en
ze lopen allemaal door dezelfde twee lagen: `constants/deel.ts` voor het *hoe*, en
`components/deel-opties.tsx` voor de drie knoppen.

- **`deel.ts` is een intent, net als `haptics.ts` en `dialoog.ts`** en gooit nooit. Naast `deel()`
  (het deelvenster van het toestel) staan er nu `kopieer()`, `deelViaWhatsApp()`, `deelAlsLink()`
  en `deelBerichtMetLink()`. `DeelResultaat` blijft de vier uitkomsten
  (`gedeeld`/`gekopieerd`/`afgebroken`/`niet-mogelijk`), en **alleen `gedeeld` en `gekopieerd`
  markeren iets** — een weggeklikt deelvenster is geen delen.
- **WhatsApp gaat via `Linking.openURL` en bewust níét via `canOpenURL`.** Package visibility op
  Android 11+ raakt `canOpenURL` (dat zonder een `<queries>`-blok altijd `false` geeft en de knop
  op elk modern toestel doodlegt), niet `startActivity`. Twee trappen: `whatsapp://send?text=` →
  `https://wa.me/?text=`. Op web valt de eerste trap weg.
- **`expo-clipboard` is nieuw en native**: na het pullen hiervan is een JS-reload niet genoeg, de
  dev client moet opnieuw gebouwd worden. `Clipboard` uit react-native core bestaat in 0.86 nog,
  maar logt bij elke aanraking een deprecatiewaarschuwing en verdwijnt; `expo-clipboard` heeft
  bovendien een echte webimplementatie, zodat de browserpreview hetzelfde doet als het toestel.
- **`APP_DEEL_LINK` in `constants/app-info.ts` is een placeholder** (`histora.app.link`) en
  wordt door `deelBerichtMetLink()` achter élk bericht geplakt — één plek, dus nergens te vergeten.
  **Firebase Dynamic Links is hier géén vervolgstap**: Google heeft die dienst op 25 augustus 2025
  uitgezet. Wat er wél overblijft staat bij de constante: de Play-listing met een
  `referrer`-parameter (Install Referrer API, geen eigen infrastructuur nodig) of een App Link naar
  een eigen domein met `assetlinks.json`.
- **De berichtteksten staan in i18n onder `deel`**, als functies en niet als sjablonen met
  plakhaakjes — elke taal kiest zijn eigen woordvolgorde. De app-link zit er niet in.

#### De drie vensters over één mijlpaal

Er liggen nu drie lagen over een behaalde mijlpaal, en ze beantwoorden elk een andere vraag:

| | Wat het beantwoordt | Wanneer |
|---|---|---|
| `PrestatieMelding` (strook) | "er is iets gebeurd" | zodra hij binnenkomt |
| `AchievementUnlockModal` | "wat is dit, en wanneer verdiende ik het" | een tik verderop |
| `ShareAchievementModal` | "hoe deel ik het" | automatisch, of via de deelknop |

- **`use-prestaties.ts` opent het deelvenster nu zelf** bij een nieuwe mijlpaal op de voorgrond —
  behalve wanneer `prestatie-store.onderbrekingBezet` aan staat. Die vlag wordt door de reader
  gezet zolang `CharacterUnlockModal` of `AdModal` in beeld is, en bestaat om precies één reden:
  een verhaal uitlezen levert bijna altijd tegelijk een mijlpaal op (één verhaal, acht
  hoofdstukken, één personage), en de zwaarste onderbreking is in dit project gereserveerd voor
  het ontgrendelde personage. In dat geval valt de aankondiging terug op de strook, die niets
  blokkeert. **Haal die vlag niet weg** — zonder haar valt een deelvenster over de
  personageviering heen.
- **Alle drie hangen één keer in de root layout** en worden gestuurd door `prestatie-store`
  (`teVieren` / `detailId` / `deelId`). `toonDelen` en `toonDetail` wissen elkaar, dus er staan er
  nooit twee tegelijk open. Geen van de drie staat in `partialize` — een bewaarde mijlpaal zou
  dagen later opnieuw over het scherm schuiven.
- De deelknop in `AchievementUnlockModal` roept niet meer rechtstreeks `deel()` aan maar
  `toonDelen(id)`; het markeren van `shared` in `achievement-store` gebeurt nu in het deelvenster.

#### Citaten delen (`share-quote-button.tsx`)

Een klein deel-icoontje onder elke `tekst`- en elk `citaat`-blok. **Alleen die twee**: een kop, een
weetje of een sleutelmoment leest los van zijn hoofdstuk als een fragment zonder houvast. Het is
bewust een icoon en geen knop met tekst — vijftien blokken maal een knop met "Share this quote"
maakt van een leesscherm een werkbalk.

`BlokWeergave` heeft er twee optionele props voor gekregen (`verhaalTitel`, `verhaalId`), en de
knop verschijnt **alleen als `verhaalTitel` er is** — zonder titel valt het bericht niet te bouwen.
De reader is de enige aanroeper die hem meegeeft.

#### Uitnodigingen (`referral-store.ts`, `types/referral.ts`, `public.referrals`)

- **Dit synchroniseert naar Supabase, niet naar Firestore.** Firestore zit niet in dit project, en
  Firebase staat sinds de MVP volledig uit achter `EXPO_PUBLIC_FIREBASE_ENABLED`. Een tweede
  backend voor één tabel zou twee sessies en twee autorisatiemodellen betekenen. `referral-store`
  is dus de **zevende regel in `SYNC_STORES`** en volgt hetzelfde contract als de andere zes.
- **De code is de eerste acht tekens van het gebruiker-id, in hoofdletters, zonder streepjes**
  (`codeVoor()`). `referral_code` is `unique`, zodat een botsing een fout is en niet twee lezers
  die elkaars vrienden krijgen.
- **`generateReferralCode()` is geen zuivere getter**: hij schrijft bij de eerste aanroep de rij
  aan. Roep hem aan vanuit een effect of een handler, nooit tijdens het renderen.
- **De andere kant bestaat nog niet: een vriend die de code invoert.** Dat kán niet client-side —
  RLS geeft een lezer alleen zijn eigen rij, dus hij kan geen vreemde rij op `referral_code`
  opzoeken (en zou dat ook niet moeten kunnen). Dat wordt een `security definer` RPC, in de trant
  van `hoofdstuk_interactie`. Het scherm zegt dat ook met zoveel woorden
  (`referral.nogNietActief`) in plaats van een teller op nul te laten staan zonder uitleg.
- **De beloningen worden in `abonnement-store` verzilverd**, niet hier: daar woont de vraag "mag
  deze lezer dit verhaal openen". Twee nieuwe velden daar — `bonusVerhalen` (extra *nieuwe*
  verhalen, bewust **niet** aan een dag gebonden, afgeboekt in `registreerVerhaalGeopend` op het
  moment dat de bonus écht een deur opent) en `proTot` (epoch-ms; een tijdelijke Pro-periode
  verloopt door het verstrijken van tijd, dus er wordt niets opgeruimd).
  `isProActief(state, nu)` neemt het peilmoment als parameter zodat een selector niet tijdens het
  renderen de klok afleest; `useAbonnement()` levert het aan met een `useState` + AppState-listener,
  precies zoals `useStreak()`.
- **Het scherm is `src/app/profiel/invite-friends.tsx`, niet `(tabs)/profiel/invite-friends.tsx`.**
  Zelfde reden als bij `profiel/settings` en `profiel/upload-avatar`: `(tabs)/profiel.tsx` mag niet
  worden verwijderd en zou anders dezelfde route `/profiel` opeisen. De ingang is een regel in de
  Account-sectie van Instellingen.
- `public.referrals` heeft RLS met `auth.uid() = user_id` op select/insert/update en **geen
  delete-policy** — verwijderen loopt via de `delete-account` edge function en de cascade op
  `auth.users`. `wisLokaleGebruikersgegevens()` wist de rij ook lokaal, om dezelfde reden als bij
  de personages: anders tilt de samenvoeging bij de volgende login de gegevens van de verwijderde
  lezer naar het nieuwe account.
