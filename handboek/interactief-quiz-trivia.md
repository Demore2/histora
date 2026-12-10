# Quizvragen, trivia, interactie genereren

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 1553-1701), tekst ongewijzigd.

### Interactief lezen (`src/lib/interactief.ts`, `use-interactie.ts`, Supabase)

Quiz, peiling en keuzepunt onder een hoofdstuk. **Dit is de enige laag waar leescontent van de
server komt** — de verhalen zelf zitten in de bundel en werken offline, deze niet.

- Vijf tabellen: `story_quizzes` / `story_polls` / `story_choices` (de vragen, alleen leesbaar) en
  `poll_responses` / `user_choices` (de antwoorden, één rij per gebruiker per vraag).
  **`chapter_index` bevat `Chapter.id` en telt vanaf 1**, niet vanaf 0; een check-constraint
  `>= 1` legt dat vast, want de kolomnaam suggereert het tegendeel.
- **De reader doet één aanroep, niet zes**: de RPC `hoofdstuk_interactie(story_id, chapter_index)`
  geeft de vragen, de uitslagen én je eigen antwoord in één `jsonb` terug. Hij is
  `security definer` omdat een uitslag een *aggregaat* is: client-side tellen zou betekenen dat je
  alle rijen van `poll_responses` mag lezen, en dan lees je meteen wie wat gestemd heeft. De
  RLS-policies daarop geven je dus alleen je **eigen** rijen; aantallen komen uitsluitend uit de
  RPC. `anon` heeft nergens toegang — de hele app zit achter `AuthPoort`.
- **De schrijf-policies zijn `auth.uid() = user_id`, niet `auth.role() = 'authenticated'`.** Die
  tweede controleert alleen dát je ingelogd bent, niet wíe je bent: iedereen kon er een rij met
  andermans `user_id` mee invoegen en een peiling volstemmen. Unique constraints op
  `(poll_id, user_id)` en `(choice_id, user_id)` houden dubbel stemmen tegen; de client schrijft
  met `ignoreDuplicates` (`on conflict do nothing`), zodat daar geen update-policy voor nodig is.
- **De vragen zijn verplicht, maar alleen als ze er zijn** (sinds 2026-10-22, wens van de eigenaar:
  "zodat mensen ook echt leren"). "Mark Complete" opent `HoofdstukVragen`, een paneel met quiz →
  peiling → keuzepunt na elkaar, zonder kruisje of skip. Pas na de laatste vraag wordt het hoofdstuk
  afgerond (streak, volgende hoofdstuk, mijlpalen). Vier regels houden dat veilig:
  - **Alleen een geladen, niet-lege interactie opent het paneel** (`handleMarkeerVoltooid` in de
    reader). Nog aan het laden, offline, mislukt of gewoon geen vragen: dan wordt meteen afgerond.
    De verhalen werken offline en de vragen niet; een paneel dat op het netwerk wacht, zou offline
    lezen onmogelijk maken. Getest met vliegtuigmodus.
  - **Elk antwoord telt, ook een fout.** De quiz toont het juiste antwoord met toelichting en gaat
    door. Verplicht antwoorden, niet verplicht goed antwoorden.
  - **Een stem telt op het moment van de tik**, niet pas als de server hem heeft. `stemOpPoll` draait
    een mislukte stem terug; het paneel houdt zijn eigen `beantwoord`-set bij, anders zit je offline
    vast achter een uitgeschakelde knop.
  - **Herlezen geeft geen paneel**: "Mark Complete" bestaat alleen voor een hoofdstuk dat nog niet af
    is. Het paneel heeft `key={verhaal#hoofdstuk}`, omdat de reader via `router.replace` gemonteerd
    blijft.
  Een mislukte fetch geeft nog steeds géén foutmelding: de app kan "netwerk stuk" niet onderscheiden
  van "hier is niets". `InteractieveSectie` (de oude kaarten onder de tekst) is orphaned.
- **Quizantwoorden worden niet bewaard** (er is geen `quiz_responses`-tabel): een quiz is een
  zelftest tijdens het lezen, geen cijfer. De uitslag verschijnt **inline**, niet in een modal —
  die zwaarte is voor het ontgrendelde personage en de onderbreking daarna.
- **Een keuzepunt vertakt het verhaal niet, en de tekst belooft dat ook niet.** Hier stond
  "your choice affects the story"; er is geen tweede versie van hoofdstuk 4. Wat je ná je keuze
  ziet is wél echt: hoe andere lezers besloten. Zelfde afweging als bij de paywall.
- Stemmen zijn **optimistisch** en draaien terug als het schrijven mislukt. Bewust geen offline
  wachtrij zoals bij de voortgangssync — een stem is een losse mededeling, geen groeiende
  toestand.
- Seed-data zit in de database, niet in de repo. Alle 20 verhalen hebben nu interactie; de
  Oudheid-vijf (`julius-caesar`, `spartacus`, `rome-rise`, `pompeii-disaster`, `marie-curie`)
  is met de hand geschreven, de andere vijftien komen uit `generate-interactive-content.mjs`
  (zie hieronder). Unique constraints op `(story_id, chapter_index, question)` en
  `(story_id, choice_point_id)` maken opnieuw seeden idempotent.

#### 1.4: één quizvraag per hoofdstuk, in vier talen, met Phoxy

- **Vaste regel voor quizvragen bij (nieuwe) events** (eigenaar, 2026-12-10): minstens de helft zijn
  waarom-, oorzaak- of gevolgvragen ("waarom…", "wat was het gevolg van…"), hooguit ~20% wie-vragen,
  de rest "wat". Geldt voor zowel de hoofdstukvragen (recept "een verhaal toevoegen") als voor nieuwe
  trivia-rondes. De trivia-rondes `<tijdperk>-3.json` (15 per tijdperk, 90 totaal, 2026-12-10) zijn zo
  gemaakt; toegepast pas na akkoord van de eigenaar (`npm run trivia:apply`, eerst `-- --controleer`).
- **Elk hoofdstuk heeft precies één quizvraag (160) en het paneel toont alléén die.** Peilingen en
  keuzepunten staan nog in de database én in de RPC `hoofdstuk_interactie`, omdat app-versies
  t/m 1.3.1 ze verwachten; haal ze daar pas weg als die versies uitgestorven zijn. De reader opent
  het paneel op `heeftVragen()` (quizzen), niet meer op `!isLeeg()` — anders opent een hoofdstuk
  met alleen een peiling een leeg paneel en zit de lezer vast.
- **Vertalingen staan in `story_quizzes.vertalingen` (jsonb)**: `{ nl|fr|de: { question, options,
  explanation } }`, Engels blijft in de gewone kolommen. De opties staan in dezelfde volgorde,
  want `correct_answer` is één index voor alle talen; `leesQuizVertalingen` gooit een taal met een
  afwijkend aantal opties weg. Resolven doe je met `quizInTaal(quiz, taal)`, zoals `v()`.
  Migraties: `supabase/quiz-vertalingen-migratie.sql` (kolom) en `-2.sql` (RPC).
- **De vragen zijn met de hand geschreven** (in een Claude Code-sessie, zonder API-kosten) en
  staan nagelezen in `scripts/seed/quizvragen/<id>.json` + `.md`. `npm run generate:quizvragen`
  kan ze ook via de API genereren; `-- --controleer` toetst de JSON en schrijft de `.md`,
  `-- --apply` zet ze in Supabase en leest dáárvoor van schijf, niet uit een nieuwe generatie. Een
  `correctie` in een vertaling-entry overschrijft ook de Engelse vraag (Edison: Hoover, niet Ford).
- **Phoxy (`phoxy-leraar.tsx`) staat boven de vraag**: wijzend, na het antwoord juichend of
  bemoedigend, met een tekstwolkje uit i18n (`interactief.phoxyGoed`/`phoxyFout`, drie zinnen per
  uitkomst, gekozen bij het antwoord en niet tijdens het renderen). De plaatjes komen uit
  `scripts/prepare-teacher-fox.mjs` (groen scherm → transparant, geschaald op sjaal-tot-benen).

### Explore: trivia met het draaiwiel (sinds 1.4.5 `app/trivia.tsx`, was `(tabs)/explore.tsx`; `lib/trivia.ts`, `trivia-store.ts`, 1.4.1)

Tweede tabblad. Draai het wiel (zes vakken, één per tijdperk, met Phoxy in het hoofddeksel van dat
tijdperk), beantwoord een A/B/C/D-vraag uit dat tijdperk; drie goed op rij geeft een kroonvraag
(moeilijkheid ≥ 2) uit een tijdperk naar keuze, en alle zes kroontjes is gewonnen. Keuzes van de
eigenaar (2026-10-26): **kroontjes en score, geen Dukaten**, en **levens** voor gratis lezers.

- **De vragenbank (`public.trivia_vragen`) is voor de app onleesbaar**: RLS aan, géén policy.
  Alles loopt via `trivia_trek` (vraag zónder antwoord en toelichting) en `trivia_antwoord`
  (controleert, schrijft bij een fout een leven af, geeft dán pas antwoord en toelichting). Een
  select-policy maakt de levens met één REST-aanroep omzeilbaar. Migratie:
  `supabase/trivia-migratie.sql`.
- **Levens staan op de server** (`trivia_levens`), 5 stuks, +1 per 4 uur, lui bijgewerkt bij elke
  aanroep (geen cron). Pro (`user_subscriptions`, zelfde controle als de winkel) speelt onbeperkt.
  De getallen staan alleen in `trivia_instellingen()`.
- **De spelstand is lokaal** (`trivia-store`: kroontjes, reeks, score, beste score) en
  synchroniseert niet: er hangt niets aan. `wisLokaleGebruikersgegevens()` zet hem terug.
- **Het wiel kiest het vak vóór het draaien** en draait er dan naartoe (eerlijk verdeeld, en het
  scherm weet zeker waar hij stopt). De koppen draaien tegen het wiel in en staan dus altijd
  rechtop; een gewonnen tijdperk krijgt een gouden kroontje op zijn vak — dat ís het
  kroonoverzicht, er is geen apart rijtje meer.
- **Vragen: `scripts/seed/trivia/<tijdperk>.json` plus vervolgrondes `<tijdperk>-2.json`, `-3`, …**,
  met de hand geschreven en met een `bron` per vraag, in vier talen (nu 45 per tijdperk). Een nieuwe
  ronde komt in een nieuw bestand; controleer vooraf op dubbelingen met de eerdere bestanden én met
  de hoofdstukvragen. `npm run trivia:apply -- --controleer` toetst (4 opties, antwoordindex,
  vertalingen, verdeling over niveaus en A/B/C/D), zonder vlag wordt er ge-upsert op
  `(tijdperk_id, question)`. Een vraag haal je weg met `actief: false`, nooit door hem te
  schrappen.
- **De hoofdstukvragen tellen automatisch mee** (`supabase/trivia-migratie-2.sql`): `trivia_trek`
  trekt uit `trivia_vragen` ∪ `story_quizzes` (via `story_catalog.tijdperk_id`), alleen vragen met
  precies 4 opties en zonder "chapter" in de tekst, als moeilijkheid 2. Een nieuw verhaal vult de
  trivia dus vanzelf aan zodra zijn quizvragen en zijn `story_catalog`-rij er staan.
  `trivia_antwoord` zoekt in beide tabellen.
- **Kroonmeter, in beide standen**: goed vult hem, fout laat hem staan, een kroonvraag (goed of
  fout) zet hem op nul. Solo 3, duel 2 (`KROON_REEKS` / `DUEL_KROON_REEKS`), doel 6 kroontjes.
- **"vs Robot"** (`lib/robot.ts`, `robot-beurt.tsx`): `speelRobotBeurt` is zuiver (sinds 2026-12-10: 75% goed, 65%
  op een kroonvraag, plus 3 procentpunt per gewonnen kroontje van de robot, plafond 88% / 80%; was vast 60/50), rekent de hele beurt in één keer uit en `RobotBeurt` onthult de stappen.
  Een fout van de speler geeft de beurt aan de robot. Geen levens voor de robot, wél voor jou.
- **`KroontjesBlok` op Progress** (boven "By Era") toont `kroonTotaal` per tijdperk — alle ooit
  gewonnen kroontjes, niet die van het lopende spel.
- Beelden: `scripts/prepare-era-heads.mjs` (koppen) en `prepare-teacher-fox.mjs` (leraar), allebei
  op `scripts/groen-scherm.mjs` (groen scherm → transparant).

#### Interactie genereren (`scripts/audit-interactive-content.mjs`, `generate-interactive-content.mjs`)

```bash
npm run audit:interactief                    # wie heeft wel/geen interactie (--json, --check)
npm run generate:interactief -- --only <id>  # schrijven; ook de "template" voor een nieuw verhaal
npm run generate:interactief -- --apply      # na het nalezen: naar Supabase
```

- **Beide scripts hebben `SUPABASE_SERVICE_ROLE_KEY` nodig, en dat is geen luiheid.** De drie
  tabellen hebben precies één policy: `select` voor `authenticated`. Een select met de
  publishable key (rol `anon`) geeft daardoor **nul rijen en geen foutmelding** — een audit die
  dat gelooft meldt dat álle verhalen leeg zijn, ook de vijf die dat niet zijn. `eisLeesbareTelling()`
  in `scripts/interactief-hulp.mjs` weigert daarom conclusies te trekken uit een blinde telling,
  en `--apply` weigert helemaal. De sleutel hoort in `.env.local` en **nooit** achter een
  `EXPO_PUBLIC_`-voorvoegsel: dan bakt babel hem in de app-bundel.
- **Genereren en toepassen zijn twee stappen.** Een quiz heeft een juist antwoord — een
  historische bewering die de app als waar toont. Het script controleert wat een machine kan
  controleren (bestaat het hoofdstuknummer in dít verhaal, valt het antwoord binnen de opties,
  zijn de vragen uniek, passen de aantallen binnen de check-constraints) en legt de rest in
  `scripts/seed/interactief/<id>.json` + `seed.sql` neer om na te lezen. Zonder `--apply` raakt
  het de database niet aan.
- De prompt krijgt de **echte hoofdstuktekst** uit de bundel mee, niet alleen de titel, en de
  geldige hoofdstuknummers. Daar staat ook in dat een keuzepunt niets vertakt — anders schrijft
  het model "your choice changes the story", precies wat hierboven bewust is weggehaald.
- Structured outputs (`output_config.format`) accepteert **geen `minItems` groter dan 1**; de
  aantallen (2-3 quizzen, 4 opties, …) staan daarom in de prompt en worden door de validatie in
  het script afgedwongen, niet door het schema.
- Er is géén admin-knop in de app die dit aanroept, en die moet er ook niet komen: de
  Anthropic-sleutel zou dan in de bundel zitten en de insert zou hoe dan ook op RLS stuklopen.
  Zie `scripts/seed/interactief/README.md`.
