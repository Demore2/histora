# Toon-machine: een video = `video.json` + één commando

Een nieuwe toon-short kost geen nieuwe scène-code meer. Je schrijft `marketing/1.videos/1.te-posten/<nn>-toon-<id>/werk/video.json` (script + shotlijst) en draait:

```
cd marketing/remotion
npm run toon -- "../1.videos/1.te-posten/<nn>-toon-<id>"          # volledige run
npm run toon -- "../1.videos/1.te-posten/<nn>-toon-<id>" --droog  # alleen controleren + plannen, geen render, geen credits
```

Opties: `--forceer` (alle shots opnieuw renderen), `--zonder-whisper` (ondertitelcontrole overslaan, alleen voor ontwikkelen), `--stem-bron=stem` (whisper op de stemtrack i.p.v. op de eindvideo).

De machine doet: valideren, stem (ElevenLabs Dan, `eleven_v4`, alleen voor zinnen zonder bestand), timing, ondertitels, deelrenders per shot, SFX uit de bank, muziek per stemming, mix, master op -14 LUFS, controles, eindbestanden.

## Wat eruit komt

Bovenin de map: `<naam>.mp4` (master), `ig-upload.mp4`, `yt-upload.mp4` (< 10 MB, ook voor TikTok), `posten.md` (feiten, tekst in beeld, controles; caption/hashtags schrijft Wouter), `overzicht.png` (contactsheet: per shot een beeld met tijd en ondertitel). Al het andere staat in `werk/`: `video.json`, `stem/` (audio + alignment per zin), `stem.wav`, `timing.json`, `plan.json`, `clips/` (gerenderde shots), `mix.wav`, `master.wav`, `ruw.mp4`, `whisper.json`, **`machine.log`** en **`status.json`**.

Exitcodes: `0` klaar · `10` video.json ongeldig of te lang (> 81 s) · `20` stem/ElevenLabs mislukt (nooit automatisch herhaald: kost credits) · `30` render · `40` audio/ffmpeg · `50` controle mislukt (ondertitel ≠ stem, bevroren beeld, duur, luidheid) · `60` er loopt al een run · `1` onverwacht.

## Schema van `video.json` (kort)

```jsonc
{
  "naam": "loopgraaf-machine",            // bestandsnaam van de master (a-z, 0-9, -)
  "titel": "How to survive a trench",
  "stem": { "model": "eleven_v4", "tempo": 1.13, "maxpauze": 0.17, "zinpauze": 0.15,
            "importeer": { "mp3": "...", "json": "..." } },   // optioneel: bestaande stem (1 regel per zin) opknippen i.p.v. betalen
  "accent": "^(boots|trench|...)",        // regex: belangrijke woorden in Histora-oranje (ONDERTITEL_ACCENT) in de witte ondertitel; nergens geel
  "zinnen": [ { "id": "z1", "tekst": "[shocked] You're in a trench ...", "pauzeVoor": 0.55 } ],  // emotietag mag; pauzeVoor = stilte vóór de punchline
  "controle": { "hookObject": "...", "eindSlaatTerug": "..." },   // de machine eist dat dit is ingevuld
  "omslag": { "shot": "s06", "t": 0.8, "regel1": "ARMY OF", "regel2": "STRAW MEN" },   // omslagfoto (IG-raster): <map>/omslag.png; regel1 wit, regel2 Histora-oranje; titel herhaalt de videotitel niet
  "posten": { "app": "...", "feiten": ["..."], "slagingskans": "..." },
  "shots": [ { "id": "s01", "start": { "zin": "z1", "woord": 6 }, "muziek": "komisch",
      "setting": { "type": "greppel", "water": { "van": 0.02, "naar": 0.6 } },
      "camera": { "van": { "pos": [1.4,1.45,4.6], "kijk": [0,1,0], "fov": 42 }, "naar": { ... }, "stijl": "hold|glide|land" },
      "cast": [ { "wie": "soldaat", "i": 0, "pos": [0.1, 0.6], "h": 2.3, "actie": "schrik", "pose": { "voet": "sok" },
                  "fasen": [ { "vanaf": 0.7, "actie": "lach" } ] } ],
      "props": [ { "type": "laars", "pos": [-0.9,0.06,0.6], "h": 0.55, "anim": "stijg", "herhaal": 3 } ],
      "overlay": [ { "type": "tint", "kleur": "#9FB8E8", "o": 0.4 }, { "type": "badge", "tekst": "DAY 1", "vanOp": "z4.3" } ],
      "sfx": [ { "naam": "laars", "t": 0.33, "vol": 0.55 }, { "naam": "popop", "woord": "z1.10" } ] } ]
}
```

* **Tijd**: de eerste shot start op 0; alle andere starten op een woord van een zin (`"start": {"zin":"z4","woord":10}`) of op `{"t": seconden}`. Een shot duurt tot de volgende begint. In shots zijn tijden in **seconden vanaf de shotstart**; `vanOp` / `vanafOp` / `totOp` met `"z4.13"` (of `"z4.13+0.2"`) koppelt aan een woord uit de echte stem. `sfx.woord` idem.
* **Bewegende waarden**: elk getal of elke lijst (pos, h, rol, water, tint-`o`, zwel, schaal, route ...) mag `{ "van": a, "naar": b, "t0": s, "t1": s, "ease": "zacht" }` zijn.
* **Positie** met twee getallen `[x, z]` = op de grond (y 0,06). Camera `hold` drift zacht (beeld bevriest nooit), `glide` van A naar B over de hele shot, `land` snel naar B en dan hold.
* **Elke shot heeft sfx** (of `"stil": true`). Geluiden uit `public/toon/eleven/<naam>` (zonder voorvoegsel), `t:<naam>` = `public/toon/sfx-<naam>.wav`, `w:<naam>` = `public/watals-sfx/<naam>.wav`. Muziekstemming: `komisch zorg teder ballon finale parijs schepen mars treur` of `stil`; een shot zonder `muziek` erft de vorige.
* **Verplicht**: laatste zin is exact `Comment HISTORY, and I'll send you the full story.`

## De bibliotheek (waar je uit kiest)

| Wat | Waar | Namen |
|---|---|---|
| Personages | `machine/catalogus.ts` `PERSONAGES` | soldaat maat officier extra patient zuster oma kind (Loopgraaf) · fransman makker pruis burger fotograaf (Postduif) · wacht kapitein sultan keizer (Schepen) |
| Acties | `catalogus.ts` `ACTIES` | staan somber schrik bezorgd brul wijs lach grijns loopt strompel rilt toon zit wrijf walg flauw brei naarBord (+ losse `pose`-velden: mond, ogen, brauw, kijk, voet, prop, armL, armR ...) |
| Settings 3D | `machine/settings.tsx` | greppel (water), kamer, buiten, heuvel, zee (+ schip) |
| Settings 2D | `machine/vlak.tsx` | `vlak` met items: tekst stempel voet sok laars klok brief pakket trein kaart grond |
| Props | `machine/props.tsx` | laars sok blik deksel damp druppel ster zon wolk kruis vlam glas raam bord doos paal; `anim`: stijg val zweef cirkel fonkel puls draai |
| Overlays | `machine/Machine.tsx` | tint sneeuw badge gloed kaartje |

**Uitbreiden**: een nieuw personage/actie = één regel in `catalogus.ts`; een nieuwe prop = een tekenfunctie in `props.tsx` + naam in `PROPS`; een nieuwe setting = een component in `settings.tsx` + naam in `SETTINGS`. De machine (`scripts/toon.mjs`, `Machine.tsx`) blijft gelijk. Het script laadt `catalogus.ts` zelf, dus een tikfout in video.json faalt vóór er iets betaald of gerenderd wordt. Wijzig je de bibliotheek, dan verandert de motor-hash en worden alle shots opnieuw gerenderd; wijzig je één shot of één zin, dan alleen de geraakte shots.

## Scriptregels (eigenaar, 11 dec; vanaf het eerstvolgende script)

Elk script wordt vóór de stem tegen deze twee lijstjes gelegd; Matje zet in `posten.md` per punt de zin die het waarmaakt.

**Illusion of Novelty** (Kallaway): het onderwerp hoeft niet spannend te zijn, het moet *nieuw voelen*.
1. **Nieuwe onthulling**: iets wat de kijker nog niet gehoord heeft, in de eerste zin.
2. **Contrast**: zet het tegen wat de kijker denkt te weten ("not on the workers, on the sand").
3. **Urgentie**: een klok of inzet (wat ging er mis als ze het niet deden, hoe lang nog, wie wint).
4. **Echte bron**: één concreet bewijs (graf, studie, jaartal), zonder exacte getallen die we niet kunnen staven.

**Open/sluit-lussen** (seo.bros-reel): elke zin beantwoordt de vraag van de vorige zin én opent een nieuwe "wacht, wat?". Nooit twee zinnen achter elkaar zonder open vraag; het antwoord op de hook pas na de laatste lus.

## Controles die de run laten falen of waarschuwen

* **Fout (exit 10/50)**: > 81 s; laatste zin ≠ CTA; onbekende naam; shot zonder geluid; ondertitel ≠ stem; `freezedetect n=0.001:d=0.2` vindt bevroren beeld; luidheid niet -14 ± 1,5 LUFS of piek > -1 dBFS.
* **Ondertitel = stem**: ondertitelblokken komen uit de woordtiming van de ElevenLabs-alignment (nooit uit de scripttekst gegokt). Daarna luistert whisper (`small.en`) naar de **eindvideo** en `scripts/toon/whisper_check.py` legt woord voor woord naast `timing.json` (getallen als één token): max 3 afwijkende woorden én max 5 %, tijdverschil mediaan <= 0,35 s en nergens > 0,9 s.
* **Waarschuwing (staat in `posten.md` en het log)**: woorden/s buiten 3,3-3,8; framewissels/min buiten 24-29; geen `pauzeVoor >= 0,4`; `controle` leeg; een shot > 2,4 s met te weinig geluid. Wat de machine niet kan beoordelen: of de hook "een vreemde daad met een object" is, of het eind teruggrijpt op het begin, en of beeld en grap kloppen. Dat blijft oordeel van Matje/de eigenaar; `controle.*` dwingt alleen af dat het bewust is opgeschreven.

## Onbewaakt draaien (Taakplanner)

`scripts/toon-nacht.ps1` zoekt in `marketing/1.videos/1.te-posten/*-toon-*/` elke map met een `werk/video.json` zonder `<naam>.mp4`, draait de machine, en schrijft `marketing/1.videos/machine-nacht.log`. Exitcode = hoogste exitcode van de runs. Inplannen (eenmalig, in PowerShell):

```
schtasks /Create /TN "Histora toon-machine" /SC DAILY /ST 02:30 /TR "powershell -NoProfile -ExecutionPolicy Bypass -File \"G:\History App\marketing\remotion\scripts\toon-nacht.ps1\"" /F
```

Een headless Claude die eerst de `video.json` schrijft: `claude -p "Lees marketing/lessen.md en marketing/remotion/src/toon/README.md. Schrijf video.json voor <opdracht> in <map>/werk/ en draai: npm run toon -- <map> (in marketing/remotion). Rapporteer exitcode en werk/machine.log." --allowedTools "Read,Write,Edit,Bash"`. Controleer 's ochtends `werk/status.json` (`exitcode`, `fout`, `waarschuwingen`) en `overzicht.png`.

Een tweede run terwijl de eerste loopt stopt met exit 60 (`status.json` heeft `bezig: true`; na 3 uur wordt het slot genegeerd). Een mislukte ElevenLabs-aanroep wordt nooit automatisch herhaald. Oude clips in `werk/clips/` blijven staan (verwijderen is niet nodig; ze zijn klein).

## Wat (nog) niet kan

* Geen nieuwe 3D-modellen of poppetjesontwerpen: alleen wat in de bibliotheek staat; echt nieuwe decors/props zijn een klein stuk code erbij.
* Zinnen met een wisseling van acteur midden in een shot (twee soldaten die van rol wisselen) moeten als twee shots.
* De machine plant of post niets en uploadt niet (stap 2: YouTube-uploader).
* De proef (`marketing/1.videos/2.gepost/archief/machine-proef/toon-loopgraaf/`, mag weg) is gebouwd uit de bibliotheek, niet pixel-identiek aan 25-toon-loopgraaf.

## Omslagfoto

`omslag` in video.json (shot, t = seconde in de shot, regel1, regel2) geeft na een run `omslag.png` (1080x1920, titel binnen het middelste 3:4-vlak, geen ondertitel/badges/sterren). Los: `node scripts/toon-omslag.mjs <map> [--shot= --t= --r1= --r2= --fs= --top= --uit=]` (alleen een still, leest werk/plan.json).
