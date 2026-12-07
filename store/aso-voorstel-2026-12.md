# ASO-voorstel Histora (Google Play + App Store), 7 dec 2026

Status: **alleen een voorstel.** Niets gewijzigd in Play Console of App Store Connect, geen login, geen commit.
Teksten Engels (en-US), de rest Nederlands. Tekentellingen zijn met een script gedaan (zie onderaan).

## 1. Wat ik heb gevonden (en hoe zeker)

Methode: WebSearch plus de openbare Play-zoekpagina (`gl=US&hl=en`) in een eigen Chrome-tabblad (daarna gesloten). Chrome is ingelogd met een NL-account, dus **de volgorde kan afwijken van wat een Amerikaanse gebruiker ziet**. Ik heb alleen Play bekeken, niet de iOS-zoekresultaten (die zijn publiek niet te doorzoeken).

| Zoekterm (Play, US/en) | Histora zichtbaar? | Wie staat er wel |
|---|---|---|
| histora | **Nee.** Play corrigeert naar "historia" ("Search instead for histora"). Geen Histora in de lijst. | Historia-apps, Historo: Learn History, History Master |
| learn history | **Nee** (eerste ~30 resultaten) | Historo, Paladin, History Extra, Eraplay, Chronos, Histopia, TikStory |
| history stories | **Nee** (eerste ~35) | AudaStories, World History Encyclopedia, Chronos: History in Stories, Historo, Paladin, Wonder History, TikStory |
| world history | **Nee** (eerste ~20) | World History Encyclopedia, Age of History, Paladin, Ginkgo |
| history quiz | **Nee** (eerste ~25) | World History Quiz Games, studencity-quizzen, HistoryBytes, Paladin zit er niet in |
| history facts | **Nee** (eerste ~25) | History Extra, Historical Calendar, TikStory, Paladin, Historo |

Zeker: in deze zes zoekopdrachten (NL-account, US-instelling) staat Histora niet in de zichtbare resultaten. Dat klopt met de mail van ASO Scout, maar die bron gebruik ik verder niet.
Niet zeker: of dat ook zo is voor een echte VS-gebruiker (personalisatie, ontbrekende geïnstalleerde-app-signalen); ik zie alleen de eerste lijst, niet "verder scrollen"; en Play kan de lijst per dag wisselen. Het kan ook zijn dat de Play-app nog te weinig installs heeft om te ranken.

**Twee opvallende bevindingen**
1. **Naamverwarring "Histora" op iOS.** Er bestaat al een andere iOS-app "Histora" (App Store id6453458657, "AI-gesprekken met historische figuren"), en Play toont bij "histora" vooral Historia-apps. Op merknaam zoeken helpt dus minder; het merk moet via de woorden in de titel gevonden worden. Controleer in App Store Connect of de naam "Histora: ..." gewoon beschikbaar is (dat is hij al, de app staat erin).
2. **"Learn History" is overvol.** Minstens zeven concurrenten gebruiken precies die titelvorm: Paladin: Learn History, Historo: Learn History, Histopia: Learn History, Histoply: Learn History, Eraplay: Learn History, TikStory - Learn History, plus "Learn History" (iOS). Wij zijn de zoveelste zonder onderscheid.

## 2. Concurrenten (titel en wat ik zeker weet)

Alleen openbaar gevonden. Play-korte-beschrijvingen kon ik niet lezen (de pagina-tekst via Chrome toont ze niet); bij iOS staat de ondertitel in de snippets.

| App | Titel | Ondertitel / korte omschrijving (voor zover gevonden) | Opmerking |
|---|---|---|---|
| Paladin (Smartheads) | Paladin: Learn History | "Uncover the stories of history's greatest personalities in just 5 minutes" (omschrijving) | Play 500K+, 4.5 sterren, 21.9K reviews. Directste concurrent: korte verhalen, quiz, verzamelbare personages |
| Historo (Sapraxis) | Historo: Learn History | iOS: "Lessons, Quizzes & Challenges" | AI-lessen, quizzen, interactieve "Chronicles". Play 3.7 |
| Histopia | Histopia: Learn History | iOS: korte lessen in cursussen | Sinds nov 2025 op Play, 4.2 |
| Histolumo | Learn History: Histolumo | iOS: "Audio Stories & Daily Quizzes" | Verhalen met audio, streaks |
| Histia | Histia: World History Facts | iOS: "Learn history in minutes" | Korte verhalen, dagelijkse feiten, quiz |
| History Days | History Days: Hits & Facts | iOS: "Stories from vault of history" | Dagelijkse inhoud |
| Echoes of History | Echoes of History: Be Smarter | iOS: "Learn History Daily" | Korte audio/tekstlessen |
| Chronos | Chronos: History in Stories (Play) | n.v.t. | Zeer klein; titel gebruikt "Stories" |

Patroon: bijna iedereen zet **"Learn History"** in de titel en **stories / quiz / facts / daily / minutes** in de ondertitel. Ons onderscheid is niet "learn" maar: **echte levens in korte hoofdstukken, een personage verzamelen, een vos als gids**.

## 3. Zoekwoorden (keuze en reden)

Zoekvolumes ken ik niet (geen betaalde tool; Play en Apple publiceren ze niet). Mijn keuze is gebaseerd op: wat de app echt doet, hoe concurrenten zich noemen, en hoe overvol de term is.

| Woord / zin | Gebruik | Waarom |
|---|---|---|
| **history stories** | Titel (Play en iOS) | Beschrijft het product precies; minder gebruikt in titels dan "learn history" (alleen Chronos en AudaStories); Play-zoekopdracht toont veel "stories"-apps die op ons lijken |
| **world history** | iOS-ondertitel / Play-tekst | Brede, veelgebruikte term; wij dekken inderdaad alle tijdperken |
| **history quiz / trivia** | Play-korte beschrijving, iOS-keywords | We hebben een vraag na elk hoofdstuk en het rad; quizapps zijn talrijk, dus niet als titel maar als ondersteunend woord |
| **history facts** | Play-beschrijving, iOS-keyword "facts" | Zoekterm met grote concurrentie van kalender-apps; alleen natuurlijk in de tekst, we zijn geen "fact of the day"-app |
| **biography, ancient, medieval, rome, egypt, kings, war, timeline** | iOS-keywords | Onderwerpwoorden die mensen intypen; gratis te dekken in het keywordveld |
| **learn history** | Alleen nog als zin in de beschrijving | Overvolle titelvorm; Play indexeert de beschrijving toch |
| **histora** | Titel | Merk. Wie ons al kent vindt ons; de merknaam alleen ranken lukt niet door de Historia-verwarring |

Niet gekozen: "learn", "best", "free" (Apple raadt af/telt niet; en "best/#1" mag niet), "AI" (we zijn geen AI-app en de markt wil dat nu juist labelen).

## 4. Teksten

### Google Play (kan direct, zonder build)

**Titel (max 30)**

- Optie A (favoriet): `Histora: History Stories` (24)
- Optie B: `Histora: Read History Stories` (29)

Reden A: zelfde lengte als nu, verlaat de overvolle "Learn History", en zegt wat de app is. Risico: we verliezen de exacte frase "learn history" in de titel; die staat daarna in de beschrijving. Meet 2 weken en draai terug als installs dalen (titelwijziging kost niets).

**Korte beschrijving (max 80)**

1. `Read history one chapter at a time. Finish a story, unlock the figure.` (70) (huidige)
2. `Real stories from every era in short chapters, with a quick quiz after each.` (76)
3. `History stories in short chapters. Read, take the quiz, collect the figures.` (76) **(favoriet)**

Reden 3: zet "history stories" en "quiz" voorop, noemt het verzamelen, en houdt de belofte klein. "Unlock the figure" blijft in de lange tekst en in de feature graphic.

**Volledige beschrijving (max 4000)**

```
Histora turns history into something you actually finish.

Every famous person and every turning point is one true story, told in short chapters. Read one on the bus, one before bed. A chapter takes a few minutes.

HISTORY STORIES FROM EVERY ERA

Follow world history in order, from the ancient world to today. Your journey card always shows where you are and what comes next. Every era has its own route to explore:

Antiquity
Middle Ages
Early Modern Period
Industrial Revolution
20th Century
Contemporary Era

New stories are added regularly, and they show up with a "New" label so you never miss one.

HOW IT READS

Every story is a path of chapters. Each chapter opens with an illustrated scene, and the next one unlocks when you finish, so you never have to remember where you left off. A fox in glasses walks the route with you.

A HISTORY QUIZ AFTER EVERY CHAPTER

After every chapter, the fox asks you one quick question about what you just read. Right or wrong, you see the answer and a short explanation, so the facts stick.

SPIN THE WHEEL

Spin the wheel, land on an era and answer a history question. Take turns with the fox: every two right answers earn a crown question, and the first to win a crown for every era wins the duel.

COLLECT THE PEOPLE

Finish a story and its figure joins your character collection. A card for every story, filled in one at a time.

KEEP YOUR STREAK

Read a chapter a day to build your streak, and add the streak widget to your home screen. Earn Ducats by reading and spend them on streak freezes for busy days.

BUILT TO STAY OUT OF THE WAY

No ads inside a chapter. The free version shows banners outside the reader and one short ad after you finish a story. Pro removes them.
Start reading straight away, no account needed. Save your progress whenever you like, so it follows you to a new phone.
One reminder a day, at a time you pick, and you can switch it off.

The stories are in English. The app itself is available in several languages. Light and dark themes.

FREE AND PRO

Histora is free to download and read online: two new stories a day, and every story you have started stays open. Histora Pro removes the daily limit and all ads, gives you unlimited trivia lives and lets you read offline. It is a monthly or yearly subscription through Google Play, with a 7-day free trial for new subscribers, and you can cancel any time in the Play Store.
```

Wat er veranderd is t.o.v. `store/listing.md`: kop "History stories from every era" en "A history quiz after every chapter" (natuurlijke zoekwoorden), "world history" erin, "founding of Rome" weg (geen naamgeving nodig), taalregel zonder "Dutch". "No ads inside a chapter" is de bestaande, ware formulering (de gratis versie heeft elders wel advertenties en dat staat er ook).
Lengte volledige beschrijving: 2396 van 4000, geen gedachtestreepjes. De taalregel is bewust neutraal ("several languages"); de vragen bestaan ook in andere app-talen, maar zonder die talen te noemen.

### App Store (kan pas bij de volgende versie na 1.5.3, 1.5.3 is ingediend)

| Veld | Tekst | Tekens |
|---|---|---|
| Name (30) | `Histora: History Stories` | 24 |
| Subtitle (30) | `Real history in short chapters` | 30 |
| Keywords (100) | `biography,ancient,world,rome,egypt,medieval,trivia,quiz,facts,figures,timeline,war,kings,streak` | 95 |

Keywords: titel (histora, history, stories) en ondertitel (real, short, chapters) zijn niet herhaald; categorieën (Books, Education) ook niet. Verdwenen uit de oude lijst: stories, reading, daily (reading en stories zitten al in titel/categorie of tellen weinig). Nieuw: figures, timeline, streak. "world" blijft hier omdat de ondertitel het niet meer bevat.
Als iOS de beschrijving ook moet aanpassen: gebruik dezelfde kopjes als in de Play-tekst, maar zonder Pro/advertentie-claims die niet voor iOS gelden (zie `store/app-store.md`; sinds 1.5.2 zijn er ook advertenties op iOS, dus die tekst loopt achter).

## 5. Wat ik aanraad

1. **Nu op Play:** titel A en korte beschrijving 3, plus de nieuwe volledige tekst. Geen build nodig.
2. **iOS pas bij de eerste versie na 1.5.3:** titel, ondertitel, keywords uit sectie 4.
3. **Meten** (Play Console, Store listing statistics, "Store listing acquisitions" per zoekterm; Metricool niet nodig): na 14 dagen vergelijken we installs uit "Play Store search" met de 14 dagen ervoor. Eén wijziging tegelijk is eerlijker; de titel is de grootste. Kleine volumes, dus een verschil van enkele installs is ruis.
4. Daarnaast, zonder tekst: screenshots 1 en 2 bepalen conversie, niet zoekpositie.

## 6. Onzeker

- Ranking in de VS voor echte gebruikers (zie sectie 1), en of Histora überhaupt een positie heeft.
- Alle zoekvolumes: onbekend. De zoekwoordkeuze is redenering, geen meting.
- Of de nieuwe titel "History Stories" echt meer installs geeft dan "Learn History": onbekend, dus A/B-denken, terugdraaien kan.
- Korte Play-beschrijvingen van concurrenten niet gelezen; alleen iOS-ondertitels.
- Een zin in de beschrijving moet met de app kloppen (taal van de vragen, advertenties op iOS).
- iOS-beschrijving in `app-store.md` loopt achter (zegt "no ads in this version", "no Pro"); dat staat los van dit voorstel maar moet bij de volgende iOS-versie ook recht.

## Script (tekentellingen)

Gedraaid met Node: `s.length` per tekst.
