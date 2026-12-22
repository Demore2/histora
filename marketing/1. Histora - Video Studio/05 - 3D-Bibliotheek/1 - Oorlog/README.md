# 3D-bibliotheek, pakket 1: Oorlog

Twaalf onderdelen als echte 3D-modellen in Three.js, op schaal van ons poppetje. Alles staat in
[Code/oorlog.js](Code/oorlog.js); het gereedschap eronder staat in [Code/bouwdoos.js](Code/bouwdoos.js).

- Overzicht: [QA/overzicht.jpg](QA/overzicht.jpg) (voor, zij, schuin achter, met poppetje, in beweging)
- Beweging per stap: [QA/beweging.jpg](QA/beweging.jpg)
- Film: [QA/oorlog-overzicht.mp4](QA/oorlog-overzicht.mp4) (52,7 s, zonder geluid)

## Gebruiken in een video

Kopieer `bouwdoos.js` en `oorlog.js` naar de `Code/`-map van de video, naast `lib.js` en `rig.js`.

```js
import {scene,cam,actor} from './lib.js'
import * as O from './oorlog.js'

O.oog.cam = cam                              // een keer: sorteert rook goed van achter naar voor
const t1 = O.tank(scene, {kleur:0x6b6a4a})   // een keer bouwen
const gi = actor(O.kostuum.soldaat(0))
O.zet(gi, t1.plek.commandant)                // poppetje in het luik

// elk beeld, t in seconden:
t1.position.z = t*3;  t1.rij(t*3)            // zelfde afstand: rupsen slippen niet
t1.koepel(.6*Math.sin(t));  t1.loop(.1)
t1.luik(1);  t1.schot(t-2)                   // schot valt op 2,0 s
```

## Afspraken

- **Schaal:** poppetje = 3,75 hoog = 1,75 m, dus **1 m = 2,14 eenheden**.
- **Voorkant +Z, onderkant y = 0.** Handwapens hebben hun oorsprong bij de greep. De spade van het veldkanon steekt 0,26 in de grond.
- Elke functie geeft de groep terug. De beweegfuncties hangen eraan (`groep.rij(...)`).
- **Alles is een functie van tijd of stand**, niets onthoudt het vorige beeld. Je kunt dus elk beeld los renderen.
- `schot(t)`, `vuur(t)`, `toon(t)`: t = seconden sinds het begin. Negatief = nog niet begonnen.
- `q` loopt van 0 tot 1, hoeken zijn in radialen, kleuren zijn getallen zoals `0x5b6040`.
- `groep.plek.x` is een punt om een poppetje of hand aan vast te maken.
- Rook en stof blijven bij het model. Rijdt of draait het model snel na een schot, dan gaat de rook mee.

## Onderdelen

Maat = breedte × hoogte × lengte in eenheden, gemeten aan het model in ruststand, inclusief uitstekende loop, antenne en propeller.

| # | Functie | Voorbeeld | Maat (b × h × l) | Opties |
|---|---|---|---|---|
| 1 | `tank` | M4 Sherman | 5,7 × 8,1 × 14,0 | `kleur`, `ster` (aan), `luik` (open bij de start) |
| 2 | `tankWO1` | Britse Mark IV | 9,1 × 6,4 × 16,9 | `kleur`, `balk` (boomstam op het dak) |
| 3 | `jager` | P-51D Mustang | 24,3 × 8,8 × 21,8 | `kleur`, `neus`, `staart`, `ster`, `strepen` |
| 4 | `bommenwerper` | B-17G | 67,8 × 12,4 × 50,4 | `kleur`, `staart` (kleur), `ster` |
| 5 | `vliegtuigbom` | 500-ponder | 0,87 × 1,00 × 3,90 | `kleur`, `band` |
| 5 | `explosie` | | ongeveer 12 breed bij `maat` 1 | `maat`, `aarde` (kleur), `licht` (lichtflits), `zaad` (andere vorm) |
| 6 | `truck` | GMC 2½ ton | 6,1 × 6,7 × 14,8 | `kleur`, `huif` (aan), `huifKleur`, `ster` |
| 7 | `jeep` | Willys MB | 4,8 × 6,6 × 8,0 | `kleur`, `ster` |
| 8 | `sniper` | Springfield met kijker | 0,28 × 0,75 × 2,67 | `kleur` (hout), `riem` |
| 8 | `vizier(cam)` | beeld door de kijker | vult het scherm | `zoom` (9), `stijl` (`'kruis'` of `'paal'`), `vulling` |
| 9 | `machinegeweer` | Vickers | 4,0 × 2,3 × 4,9 | `kleur`, `hoogte` van de loop, `kist` (munitiekist) |
| 10 | `pistool` | M1911 | 0,12 × 0,51 × 0,65 | `kleur`, `greep` (kleur) |
| 10 | `handgranaat` | Mk 2 | 0,25 × 0,43 × 0,27 | `kleur`, `band` |
| 11 | `patroon` | geweer of pistool | 0,15 × 0,15 × 0,86 | `soort` (`'geweer'`/`'pistool'`), `schaal`, `kleur`, `hulsKleur` |
| 11 | `hulzen` | vallende hulzen | per huls als `patroon` | `aantal`, `tempo` (per s), `soort`, `schaal`, `richting`, `kracht`, `grond` (hoogte), `zaad` |
| 11 | `kogelspoor` | kogel in slow motion | 0,26 × 0,25 × 0,62 | `schaal`, `kleur` |
| 12 | `veldkanon` | QF 18-ponder | 4,3 × 3,8 × 10,9 | `kleur`, `schild` |

**Patronen zijn op close-upmaat**, ongeveer 4× echt. Gebruik `schaal: .25` als ze naast het poppetje op ware grootte moeten zijn.

## Bewegen

| Functie | Beweging | Plekken (`plek.…`) |
|---|---|---|
| `tank` | `rij(afstand)` · `koepel(hoek)` · `loop(hoek)` omhoog/omlaag · `luik(q)` · `schot(t)` | `commandant`, `monding` |
| `tankWO1` | `rij(afstand)` · `kanon(kant, h, v)` · `schot(kant, t)`, kant 0 = −X, 1 = +X · `kijkluik(q)` · `luik(q)` | `commandant` |
| `jager` | `motor(t)` of `propeller(hoek, waas)` · `kap(q)` · `gestel(q)`, 1 = uit · `vuur(t)` | `piloot`, `stuur` |
| `bommenwerper` | `motor(t)` of `propellers(hoek, waas)` · `luiken(q)` · `bommen(t, tussentijd)` · `gestel(q)` · `rug(h, v)` · `buik(h, v)` | `piloot`, `copiloot` |
| `vliegtuigbom` | `val(t, {h, vz, x, z})` van hoogte h · `valtijd(h)` geeft de seconden tot de grond | |
| `explosie` | `toon(t)`: flits, vuur, aarde, rook; vuur dooft rond 1,5 s, laatste rook weg na 7 s | |
| `truck` | `rij(afstand)` · `stuur(hoek)` · `klep(q)`; `huif` is een groep die je kunt verbergen | `bestuurder`, `passagier`, `laadbak`, `stuurL`, `stuurR` |
| `jeep` | `rij(afstand)` · `stuur(hoek)` · `voorruit(q)`, 1 = plat op de motorkap | `bestuurder`, `passagier`, `stuurL`, `stuurR` |
| `sniper` | `grendel(q)` · `schot(t)`: terugslag, grendelen, huls eruit | `greep`, `voorhand`, `kijker`, `monding`, `uitwerp` |
| `vizier` | `aan(true/false)` · `adem(t, schok)` geeft `[x, y]` in graden om de camera te laten wiegen | |
| `machinegeweer` | `vuur(t, duur)` 8 schoten per s, band loopt mee · `band(n)` · `richt(h, v)` | `greepL`, `greepR`, `schutter` |
| `pistool` | `schot(t)` · `slede(q)` | `greep` |
| `handgranaat` | `pin(q)` · `hendel(t)` springt weg | `greep`, `ring` |
| `patroon` | `los(k)`: kogel komt k eenheden uit de huls | |
| `hulzen` | `toon(t, {van:[x,y,z], n, duur})` | |
| `kogelspoor` | `toon(z, draai)` | |
| `veldkanon` | `richt(h, v)` · `schot(t)`: vuur, rook, terugloop · `sluit(q)`, 1 = open · `rij(afstand)` | `monding`, `richter`, `lader` |

Bom met inslag:

```js
const T0 = bom.valtijd(60)
bom.visible = t < T0;  bom.val(Math.min(t, T0), {h:60})
knal.toon(t - T0)
```

Door de kijker: zet de camera in de scène (`scene.add(cam)`), roep `vizier.aan(true)` aan en maak de
kijkhoek van de camera klein (de film gebruikt 14°; kijkhoek ÷ `vizier.zoom` is de echte vergroting). Zet de scherptediepte uit (`ap: 0`), anders wordt het kruis wazig.

## Hulpjes voor het poppetje

| Functie | Doet |
|---|---|
| `zet(r, plek, {act, u, mood, yaw})` | poppetje op een plek van een voertuig; zitten = `act:'sit', u:.62` |
| `grijp(r, i, doel)` | hand i (0 of 1) naar een plek, bijvoorbeeld het stuur |
| `houd(r, wapen, {x, y, z, rx, ry, rz, hand, twee})` | wapen in de handen; `twee:false` = met één hand |
| `kostuum.soldaat(n)`, `.sluip()`, `.piloot()` | Amerikaanse soldaat (3 varianten), scherpschutter, vlieger |

## Beperkingen

- Ons poppetje heeft een groot hoofd. Daarom zijn de kap van de jager, de cockpit van de bommenwerper en de
  cabine van de jeep ruimer dan echt. In de truckcabine past **één** poppetje.
- Een geweer ligt naast het lichaam, niet tegen de schouder. Het oog zit dus niet achter de kijker.
- Handen zijn bolletjes zonder vingers.
- Rupsen, veren en banden volgen geen hobbels. Laat voertuigen op vlakke grond rijden.
- Het vliegtuig- en truckinterieur is eenvoudig: goed door het raam, niet voor een close-up binnen.
- De eerste keer dat een explosie in beeld komt, rekent de browser eenmalig tot 20 s. Daarna loopt het normaal.

## Zelf controleren

In `Code/`:

```
node dev.cjs 8871                                          # warme browser, laten draaien
curl "localhost:8871/?l=tank:voor,tank:zij&o=../QA/v1/x.jpg&k=2"
curl "localhost:8871/?stop=1"
node render.cjs toon.js ../QA/v1/frames 0 1581              # alle filmbeelden
```

Een aanzicht is `item:voor|zij|achter|met|onder|boven` of `item:bew:<seconden>`. Met dev-servers op 8871
en 8872 maakt `python vellen.py` beide overzichtsvellen opnieuw. `QA/nature.mjs` komt uit de Master Shorts
kit en mag niet gedeeld worden.
