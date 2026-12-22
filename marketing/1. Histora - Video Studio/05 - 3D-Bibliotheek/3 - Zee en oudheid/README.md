# Pakket 3: Zee en oudheid

Twaalf 3D-onderdelen in Three.js-code, in de stijl van ons poppetje (V1.1). Geen hakenkruizen of andere nazisymbolen.

- **Overzicht:** [QA/overzicht.jpg](QA/overzicht.jpg)
- **Alles in beweging:** [QA/zee-en-oudheid-beweging.mp4](QA/zee-en-oudheid-beweging.mp4) (71 s, 1600 × 900, zonder geluid)
- **Controlevel per onderdeel:** `QA/<onderdeel>.jpg` (voor, zij, schuin achter, met poppetje, in water, 12 opeenvolgende beelden)

## Gebruik

```js
import {oorlogsschip, zeewater} from './zee.js'
import {katapult} from './oudheid.js'

const schip = oorlogsschip(scene, {kleur: 0x8f979f, nummer: '42'})
const zee = zeewater(scene)

// elk beeld, met t in seconden
zee.drijf(schip, 0, 5 * t)                      // meedeinen op de golven
zee.schepen([{o: schip, snelheid: .8}])         // schuim, boeggolf en hekgolf
schip.richten(0, 1.2, .15); schip.vuur(0, t - 2)
```

- Elke functie geeft een groep terug. De bewegende delen zijn functies op die groep.
- De voorkant wijst naar +Z. Landobjecten staan met de onderkant op y = 0; bij schepen ligt de waterlijn op y = 0.
- Alles hangt alleen van `t` of een stand (0 tot 1) af, dus elk beeld is los te renderen.
- `vuur(i, t)`: `t` is de tijd sinds het schot; bij een negatieve waarde gebeurt er niets.
- `plek` geeft de plaatsen waar een poppetje past, bijvoorbeeld `schip.plek.voordek`. Hang het poppetje in de groep, dan deint het mee.
- `film.js` bevat van elk onderdeel een werkend voorbeeld, ook hoe handen riemen, wiel, teugels en touwen vasthouden.

## Schaal

Het poppetje is ongeveer **3,75 eenheden** hoog. Neem 1 meter ≈ 2,1 eenheden. Dekken, deuren, relingen en banken zijn op het poppetje gemaakt. De grote schepen zijn verkleind, vooral in de lengte.

Maten in eenheden: lengte × breedte × hoogte boven y = 0.

## Zee (`Code/zee.js`)

| Functie | Opties | Maat | Bewegende delen |
|---|---|---|---|
| `oorlogsschip` | `kleur, dek, nummer` | 74 × 12 × 32 (lengte ca. 0,3 van echt) | `richten(i, draai, hoogte)`, `vuur(i, t)` voor 4 koepels (0-3, `null` = alle), `torpedobuizen`, `afweer(draai, hoogte)`, `radar(t)`, `rook(t)`, `schroeven(t)`, `lichten(0-1)` |
| `onderzeeer` | `kleur, onder` | 54 × 9 × 13 (lengte ca. 0,4) | `duik(0-1)`, `boven(0-1)`, `periscoop(hoogte 0-1, draai)`, `richten`, `vuur(t)`, `luik(0-1)`, `roer`, `schroeven(t)`, `lichten` |
| `torpedo` | `kleur, kop, bellen` | 14,7 × 2 × 2 (ongeveer echt) | `schroef(t)`, `spoor(t, {lengte, oppervlak})`: bellen die opstijgen |
| `landingsboot` | `kleur, nummer` | 23 × 8,6 × 6,4 (ongeveer echt) | `klep(0-1)`, `mitrailleur(i, draai, hoogte)`, `stuur`, `schroef(t)`, `lichten` |
| `stoomschip` | `kleur, schoorsteen, wit, rookkleur` | 132 × 17 × 48 (lengte ca. 0,23) | `rook(t)`, `lichten(0-1)` voor alle ramen, `schroeven(t)`, `roer` |
| `sloep` | `kleur, bies, paren` (1-3 paar riemen) | 16,6 × 4,4 (19 met riemen) × 3 | `roei(t, {kracht, tempo, links, rechts})`, `handvat(roeier)`: twee punten voor de handen, `roer` |
| `zeilschip` | `kleur, romp, zeil, vlag` | 93 × 30 (over de ra's) × 66 (romp ca. 0,6) | `zeilen(bolling 0-1, t)`, `luiken(0-1)`, `kanonnen(0-1)`, `vuur(t, zij, tussenpoos)`, `stuurwiel`, `lichten` |
| `galei` | `kleur, zeil, romp` | 52 × 17 (over de riemen) × 26 (lengte ca. 0,55) | `roei(t, {tempo, links, rechts})`, `zeil(bolling 0-1, t)`, `stuur` |
| `zeewater` | `maat, seg, amp, deep, shal, lucht, schuim, ruw` | 420 × 420 | `drijf(schip, x, z, draai)`, `schepen([{o, snelheid}])`, `h(x, z)` = golfhoogte |

Goed om te weten:

- Open boten (sloep, landingsboot) lopen niet vol: `schepen` haalt het water binnen de romp weg.
- Strand: `zee.U.ks.value.set(z0, helling, 1)` geeft schuim langs de kustlijn. Zet de golven dan lager met `zee.U.am.value = .085`.
- Avond: pas de waterkleuren aan via `zee.U.cD`, `cS` en `cK` (zie `stoomschip` in `film.js`).

## Oudheid (`Code/oudheid.js`)

| Functie | Opties | Maat | Bewegende delen |
|---|---|---|---|
| `katapult` | `kleur, steen, kracht` | 12 × 7,3 × 8,1 | `span(0-1)`, `gooi(t)`: worp met slinger en vliegende steen; `vlucht` = duur, `inslag` = landingspunt; `rijd(afstand)` |
| `belegeringstoren` | `kleur, huidkleur, vaan` | 14,6 × 12 × 31 | `brug(0-1)`, `val(t)`: brug valt en veert na, `rijd(afstand)`, `vaan(t)`; `muurhoogte` = 17,9 |
| `stormram` | `kleur, huidkleur` | 19 × 11,4 × 11,3 | `zwaai(t)`: slag van 2,4 s met klap en stof, `slinger(hoek)`, `greep(duwer)`: twee handpunten, `balkZ()`, `doel` = z van de klap, `rijd(afstand)` |
| `strijdwagen` | `kleur, paarden, manen, tuig` (`paarden` en `manen`: twee kleuren) | 10,5 × 7 × 4,3 | `rijd(afstand, {amp})`: wielen, galop en stof samen, `teugels(a, b)`, `handen()`: twee handpunten; `kar` = groep voor de menner |

De paarden komen uit `props.js`, met eigen vacht, manen en tuig.

## Bestanden in `Code/`

- `zee.js`, `oudheid.js`: de onderdelen. `bouw.js`: materialen, vormen, rook, mondingsvuur en water.
- `film.js`: de twaalf scènes. `lab.js`: stilstaande controlebeelden. `reeks.sh`, `rij.sh`, `dichtbij.sh`: meerdere controles tegelijk. `meet.js`, `hoef.js`: maten en hoefcontrole.
- Gekopieerd uit Hannibal: `rig, motion, props, lib, env, costumes, three.module, render`. In twee kopieën is iets aangepast: `lib.js` en `env.js` kunnen nu ook liggend beeld maken (`liggend.js`). Zonder die import blijft het 1080 × 1920.

```
node render.cjs film.js <uitmap> 0 2130          # hele film
node render.cjs film.js <uitmap> 0 150 1 galei   # één scène
node render.cjs lab.js  <uitmap> 0 5 1 galei:stand
```

## Waar het bewust afwijkt van echt

- Oorlogsschip: vier koepels in plaats van vijf, want het schip is ingekort.
- Galei: twee rijen van 15 riemen per kant. De roeiers zitten benedendeks en zijn niet gemaakt.
- Strijdwagen: de wielen zijn groter dan bij gevonden Romeinse wagens, anders verdwijnen ze naast het poppetje.
- Niet gevonden en dus geschat: masthoogtes, precieze maten van het katapultframe en de constructie van de valbrug.

## Bronnen voor vorm en maat

- Oorlogsschip: [Fletcher-klasse](https://en.wikipedia.org/wiki/Fletcher-class_destroyer), [destroyerhistory.org](https://destroyerhistory.org/fletcherclass)
- Onderzeeër: [Type VII](https://en.wikipedia.org/wiki/Type_VII_submarine)
- Landingsboot: [LCVP](https://en.wikipedia.org/wiki/LCVP_(United_States))
- Stoomschip: [Titanic](https://en.wikipedia.org/wiki/Titanic)
- Zeilschip: [Seventy-four](https://en.wikipedia.org/wiki/Seventy-four_(ship)), [HMS Bellona](https://www.rmg.co.uk/stories/maritime-history/bellona-third-rate-74)
- Galei: [Romeinse vloot](https://www.roman-britain.co.uk/military/the-structure-and-soldiers-of-the-roman-army/the-roman-navy), [Liburna](https://en.wikipedia.org/wiki/Liburna)
- Katapult: [Onager](https://en.wikipedia.org/wiki/Onager_(weapon))
- Toren en ram: [Helepolis](https://en.wikipedia.org/wiki/Helepolis), Vitruvius boek X, 13-16
- Strijdwagen: [gevonden biga](https://www.thehistoryblog.com/archives/45557)
