# Retentieplan Histora-app (Youp, 7 dec 2026)

Doel: nieuwe lezers laten terugkomen op dag 1, 7 en 30. Push (dagelijkse herinnering, streakwaarschuwing) bestaat al en staat hier niet in.

## 1. Wat we weten en niet weten
- **Geen enkel retentiecijfer in de repo.** Niet in `marketing/2.stats/` (alleen video-cijfers), niet in het handboek. Geen getal verzonnen.
- Dag 1 en dag 7 worden wel berekend: `beheer_inzichten()` ("retentie": d1_terug/d1_basis, d7_terug/d7_basis) in `supabase/feedback-beheer-migratie-12.sql`, getoond onderaan het Overzicht van het beheerbord. Dat is een dashboard waar ik niet in log: **eigenaar leest d1 en d7 af, apart per platform.**
- **Dag 30 bestaat nergens.** De query heeft alleen d1 en d7. Nodig: d30 toevoegen (zelfde patroon, `+30`), door de eigenaar te draaien (Supabase-migraties draait hij zelf).
- **Vertekening:** lezers die 3 t/m 7 dec op Android 1.5.2 (OTA) installeerden, zaten in de crashlus /kies-naam <-> /intro-pro. Meet cohorten apart: t/m 2 dec, 3-7 dec (uitsluiten), vanaf 1.5.3. Zonder cohortsplitsing zegt een d1 van deze week niets.
- Ook nodig: de intro-trechter (`beheer_intro_trechter`, tabel `intro_stappen`): hoeveel installaties halen hun eerste uitgelezen hoofdstuk? Firebase staat aan in `.env`, maar het handboek zegt dat de app zijn eigen DAU niet kan tonen; Console-cijfers heb ik niet gezien.

## 2. Waar lezers waarschijnlijk afhaken (hypotheses, nog niet gemeten)
1. **Dag 1 na het eerste hoofdstuk:** de herinnering zegt voor iedereen hetzelfde ("Your next chapter is waiting", `i18n/en.ts` notificatie.titel/tekst). Geen reden om juist morgen terug te komen.
2. **Na 2 verhalen op dag 1:** de limiet-tekst zegt "tot morgen", maar niets maakt morgen concreet.
3. **Week 1:** een streak van 3-6 dagen is breekbaar. Een bevriezer kost 300 Dukaten (= ruim 2 uitgelezen verhalen) en gratis lezers krijgen er geen (`handboek/winkel-dukaten.md`).
4. **Week 3-4:** geen vaste reden om terug te komen; `collecties.ts` is leeg (Storylines-rij toont niets).

## 3. Voorstellen, op volgorde
**1. Herinnering met inhoud (aanbevolen eerst).** Tekst noemt het volgende hoofdstuk of verhaal ("Morgen: Caesar bij de Rubicon") in plaats van de vaste zin. Waarom: dag 1 is de grootste val en dit is het goedkoopste. Opnieuw plannen na elk afgerond hoofdstuk (nu hangt het schema alleen aan taal en tijd, `use-dagelijkse-herinnering.ts`). Grootte: klein. **OTA.** Meten: d1 voor/na (cohort vanaf 1.5.3), plus `notification_opened` in Firebase als die data bruikbaar is.

**2. Eerste-week-streakcadeau: 1 gratis bevriezer bij streak dag 3, eenmalig per nieuwe lezer.** Waarom: beschermt de breekbare week 1 waar dag 7 van afhangt. Kost bijna niets, maar breekt de eigenaar-keuze "gratis lezers krijgen er geen" -> **eigenaar beslist.** Grootte: middel (server-RPC + app). **OTA + SQL-migratie (eigenaar draait).** Meten: d7 en aandeel lezers met streak >= 7, voor/na.

**3. Vaste wekelijkse release (een event, 4-5 hoofdstukken) met een vaste dag.** Waarom: de enige echte dag-30-trekker is nieuwe inhoud op een ritme; events en de "New"-kaart bestaan al. Past bij de what-if-shorts (persoon uit de video = event in de app, pas na iOS live). Grootte: groot (schrijfwerk, niet code). **OTA** (inhoud zit in de bundel). Meten: d30 (na bouw van de query) en aandeel lezers van week 2+ die het nieuwe event binnen 48 uur openen.

## 4. Bewust niet
- Geen extra push, geen win-back-push, geen nieuwe meldingskanalen (eigenaar: verder kijken dan push; server-push is volgens het handboek ook nooit bewezen afgeleverd).
- Geen leaderboard of vriendenfunctie (groot, nog geen cijfers dat het nodig is).
- Niets bouwen voordat d1/d7 per cohort bekend zijn; voorstel 1 is de uitzondering omdat het niets kost om te proberen.
- Niets met de gratis limiet van 2 verhalen/dag veranderen zonder conversiecijfers van Denzel.
