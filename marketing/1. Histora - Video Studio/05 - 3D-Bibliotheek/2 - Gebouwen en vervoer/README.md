# Pakket 2: gebouwen en vervoer

Bouwstenen in Three.js voor de Histora-video's, op de schaal van de pop. Eerst kijken:
`QA/overzicht.jpg` (alles op één vel), `QA/demo.mp4` (alles beweegt, zonder geluid),
`QA/beweging.jpg` (beeldjes achter elkaar) en `QA/onderdelen/` (voor, zij, achter en met pop).

## In een video gebruiken

1. Kopieer naar de `Code/` van de video: `gebouwen.js`, `vervoer.js` en `bouwdoos-gebouwen.js`.
2. Die gebruiken ook `three.module.js`, `env.js`, `rig.js`, `props.js` en `../QA/nature.mjs`. Een
   videomap die op Kerstbestand 1914 is gebaseerd, heeft die al. `nature.mjs` komt uit de Master
   Shorts-kit en gaat nooit in git.

```js
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'

const huis = G.stadshuis1900(scene, {breedte: 12, verdiepingen: 4, kleur: 0x7f4038})
const auto = Q.auto(scene, {kleur: 0x7a2f35})

// per beeld, t in seconden
huis.deur(t); huis.rook(t + 5); huis.licht(1)
const a = 6 * t
auto.position.z = a; auto.rij(a); auto.stuur(.3 * Math.sin(t))
```

**Afspraken**
- Elke functie is `naam(parent, opties)` en geeft de groep terug. Voorkant naar +Z, onderkant op y=0.
- Maten staan in scène-eenheden; de pop is 3,74 hoog. De standaardmaat zit in `.maat` (`b`, `h`, `d`, en `voor` = z van het voorste punt).
- Kleuren zijn getallen zoals `0xa35c43`. Overal werkt `seed` (andere toevalsdetails); bijna overal `lijn` (dikte van de inktlijn).
- Alles hangt alleen af van wat je meegeeft, dus elk beeld is los te renderen.
- Deuren, bruggen en portieren: 0 = dicht, 1 = open, tenzij anders vermeld.

## Gebouwen (`gebouwen.js`)

Maat = breedte × hoogte × diepte, inclusief dakrand en stoep.

| Functie | Maat | Opties (standaard) | Beweegt |
|---|---|---|---|
| `romeinsHuis` | 17,7 × 7,6 × 19,1 | `kleur, sokkel, dak, deur, luifel, breedte 16, diepte 16, verdiepingen 1, winkel` (aan vanaf breedte 14) | `.deur(q)`, `.licht(k)` |
| `vakwerkhuis` | 11,4 × 24,7 × 13,4 | `kleur, hout, dak, luik, deur, steen, breedte 9.6, diepte 11, verdiepingen 3` | `.deur(q)`, `.licht(k)`, `.rook(t)` |
| `stadshuis1900` | 10,3 × 24,7 × 13,1 | `kleur, lijst, deur, dak, breedte 9.6, diepte 11, verdiepingen 3, erker` (aan vanaf breedte 9) | idem |
| `huisJaren40` | 13,9 × 17,8 × 13 | `kleur, pleister, dak, deur, kozijn, breedte 12, diepte 10.5, verdiepingen 2, tape true` (plakband op de ruiten) | idem |
| `romeinsHuisRuine` | 16,9 × 6,4 × 20 | als het hele huis | niets |
| `vakwerkhuisRuine` | 11,6 × 16,2 × 14,9 | als het hele huis | niets |
| `stadshuis1900Ruine` | 10,4 × 16,6 × 16,7 | als het hele huis | niets |
| `huisJaren40Ruine` | 13 × 13,9 × 17 | als het hele huis | niets |
| `kasteel` | 77,8 × 31,8 × 75,4 met gracht | `kleur, dak, vaandel, hout, gracht true, breedte 46, diepte 40` | `.ophaalbrug(q)` 0 = neer, 1 = op; `.valhek(q)` 0 = dicht, 1 = open; `.vaandels(t)`; `.licht(k)` |
| `bunker` | 24,7 × 8,3 × 12,6 | `kleur, gras, breedte 15, diepte 11, wapen true` | `.deur(q)` (achterkant), `.wapen(opzij, omhoog)` in radialen |
| `fabriek` | 33,2 × 30 × 25,7 | `kleur, lijst, dak, poort, breedte 32, diepte 18, schoorstenen 2` | `.rook(t, {wind, kracht})`, `.deur(q)` (schuifpoort), `.licht(k)` |
| `joert` | 12,7 × 10,1 × 12,5 | `kleur, band, deur, rook true` | `.deur(q)`, `.rook(t)` |

- `.deurMidden` is het punt op de drempel waar de pop doorheen loopt. In de bunker geeft `.schietgat` de plek van het gat.
- `.licht(0..1)` laat ramen gloeien. Een deel van de kamers blijft met opzet donker; een andere `seed` geeft andere kamers.
- **Straat:** `G.straat(scene, [[G.stadshuis1900, {breedte: 8}], [G.huisJaren40Ruine, {}]])` zet gevels op één lijn.
  `.huizen` geeft de losse huizen, `.licht(k)` doet ze allemaal. Met `{tussen: 3}` kies je zelf de ruimte; te klein laat dakranden door elkaar lopen.

## Vervoer (`vervoer.js`)

`.rij(afstand)` draait de wielen voor de **totale** afgelegde afstand. Zet zelf `position.z` op dezelfde waarde.

| Functie | Maat | Opties (standaard) | Beweegt |
|---|---|---|---|
| `auto` | 6,2 × 5,8 × 10,6 | `kleur, spatbord, velg, bekleding, kenteken 'H 1927'` | `.rij(a)`, `.stuur(±.55)`, `.portier(q, kant)`, `.lampen(k)` |
| `stoomtrein` | 6,4 × 9,9 × 56,4 met 1 wagon | `kleur, wiel, wagonkleur, wagons 1, spoor 0` (lengte rails), `rook, nummer '1887'` | `.rijd(a)` draait én verplaatst, `.rij(a)` draait alleen, `.stoom(t, {snelheid, sissen, kracht})`, `.licht(k)`, `.lampen(k)` |
| `locomotief`, `tender`, `wagon`, `rails` | losse delen van de trein | `wagon`: `kleur, boven, dak, bekleding, ramen 6`; `rails`: `lengte 60, ballast, hout` | `wagon.deur(q, welke)` |
| `paardEnWagen` | 4,9 × 7 × 15,6 | `kleur, wiel, paardkleur, lading 'hooi'` (of `'vaten'`, `'huif'`, `null`) | `.rij(a)` (wielen en benen), `.stuur(±.6)` |
| `koets` | 5,9 × 8,3 × 18 | `kleur, sier, wiel, gordijn, paardkleur, paarden 2` | `.rij(a)`, `.stuur(±.5)`, `.portier(q, kant)`, `.licht(k)` |
| `paard` | los paard | `kleur, maat 1.72, tuig true` | `.stap(afstand, kracht)` |

**De pop laten zitten.** Elk voertuig heeft `.zit`, een lijst met zitplaatsen (bij de trein in `trein.wagons[0].zit`):

```js
const p = auto.zit[0]
auto.add(pop.root)
put(pop, p.x, p.z, p.yaw ?? 0, 1, 'sit', .9, p.y)
```

In de koets is `zit[0]` de koetsier. Passagiers hangen aan `koets.kast` in plaats van aan `koets`, anders
schommelen ze niet mee. De machinist en stoker staan op `trein.loc.staan[0]` en `[1]`.

## Waar je op moet letten

- **Brede hoeden passen niet.** Deuren zijn ongeveer 2,6 breed; de bolhoed is 2,7 en de breedste hoed 3,2. Laat
  de pop de hoed afnemen, of gebruik een kostuum zonder hoed (`K.mother`).
- Binnen is het eenvoudig: door een open deur ziet het er goed uit, maar een scène ín een huis heeft een eigen decor nodig.
- Het stadshuis heeft blinde zijmuren, omdat het in een rij hoort. Filmen van opzij: zet er een huis naast.
- Kasteel, lange trein en straten zijn zwaar. De rendertijd in een volledige video is nog niet gemeten.

## Opnieuw renderen (vanuit `Code/`)

```bash
bash qa.sh ../QA/test vel.jpg 4 640 "auto:voor,auto:zij,koets:pop,kasteel:brug@0.5"  # onderdeel:aanzicht[@tijd]
bash film.sh <tijdelijke map> ../QA/demo.mp4                                        # hele demofilm, ruim 5 minuten
python overzicht.py <map met de :held-beelden> ../QA/demo.mp4                       # overzicht.jpg en beweging.jpg
```

Aanzichten: `voor, zij, achter, pop, nacht, boven, schuin, held`; per onderdeel meer in `qa-poses.js`.
Gebruik geen `@0`; laat de tijd dan weg.

`env.js` en `lib.js` zijn kopieën uit Kerstbestand 1914 met één aanpassing elk: ze werken ook in een ander beeldformaat dan 9:16.
De originelen zijn niet veranderd. `rig.js`, `motion.js`, `props.js`, `costumes.js` en `render.cjs` zijn ongewijzigd gekopieerd.
