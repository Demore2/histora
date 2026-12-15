---
name: jarvis
description: Histora's local command center. Use when the owner says "Jarvis", "hoe staan we ervoor", "morning brief", "doe maar Jarvis", or asks to update the Jarvis dashboard or task list. Runs the scout script (no AI), writes the advisor's 3 actions, rebuilds the dashboard.
---

# Jarvis (eigenaar, 11 dec 2026)

Lokaal dashboard in `jarvis/` (niet in `docs/`, dat is publiek). Openen: `jarvis/Jarvis.cmd` (scout + server +
Chrome op http://localhost:7777; de eigenaar heeft die als bladwijzer). Het tekstvak/de microfoon stuurt vragen via `jarvis/server.mjs` naar
`claude -p` (sonnet, alleen lezen + jarvis/ bewerken + scout draaien; antwoord = JSON {tekst NL, spraak EN}). Data staat in `jarvis/data/` (gitignored: omzet en stats).

## Live (15 dec 2026)
- `server.mjs` start `live.mjs`: elk kwartier `scout.mjs --live`. Instagram elke ronde, app, concurrenten, YouTube en TikTok 1x per uur.
- `analyse.mjs` = de live-analyse op het scherm: vaste regels, geen AI. Resultaat staat in `cijfers.json` onder `analyse`;
  metingen van 7 dagen in `data/verloop.json` (groei per uur, volgers).
- `reels.json` = naam, lengte en groep per reel. **Na elke post een regel toevoegen** (Wouter), anders geen kijktijd-% en geen trialvergelijking.
- De pagina kijkt elke 30 s of er iets nieuws is. Het AI-advies start vanzelf 1x per dag zodra de pagina openstaat; daarna alleen via "Nieuw advies".

## "Jarvis, hoe staan we ervoor?"

1. Zeg in één regel: "Goedemorgen, pak een koffie, ik haal alles op." Draai `node jarvis/scout.mjs`
   (scout = script, geen AI; ~30-60 s).
2. Lees `jarvis/data/cijfers.json` en, als die er is, het advies van gisteren (`jarvis/data/advies.json`)
   plus `jarvis/data/geschiedenis/` voor de vergelijking met vorige dagen.
3. **Advisor**: schrijf `jarvis/data/advies.json`:
   ```json
   { "datum": "JJJJ-MM-DD", "samenvatting": "1-2 zinnen, Nederlands (tekst op het scherm)",
     "spraak": "Engels, butler-toon (\"sir\"), getallen uitgeschreven: wordt voorgelezen door de Britse browserstem",
     "acties": [ { "actie": "...", "waarom": "cijfer dat het onderbouwt", "wie": "Matje (Content)" } ],
     "gisteren": [ { "actie": "actie van gisteren", "gedaan": true } ] }
   ```
   Precies 3 acties, in deze volgorde van belang: (1) iets dat stuk is of omzet/installs blokkeert,
   (2) wat beter loopt dan verwacht en meer ruimte verdient, (3) een langzaam lek. Elke actie noemt
   het cijfer waarop hij rust en de teamleider die hem doet. Check van gisteren: was elke actie
   gedaan (taken.json, git log, posts)?
4. Werk `jarvis/taken.json` bij (status open | bezig | klaar | wacht; nieuwe taken uit de chat erbij).
5. `node jarvis/scout.mjs --bouw` en zeg de eigenaar: ververs het dashboard. In de chat alleen de 3
   acties in het kort.

## Bronnen
- App: edge function `beheer-dashboard` (header `x-trial-secret` = `IG_TRIAL_SECRET` uit `.env.local`).
- Instagram + concurrenten: `ig-trial-post` `{action:'stats'}`; handles in `jarvis/concurrenten.json`
  (5 groot, 5 klein; Youp houdt hem bij). Concurrenten via business_discovery, gratis, geen Apify.
- YouTube + TikTok: `jarvis/kanalen.mjs`, 1x per uur. YouTube = eigen login (`node jarvis/youtube-login.mjs`, sleutels `YT_*` in
  `.env.local`), kijktijd en retentie lopen 2-3 dagen achter. TikTok = openbare cijfers via yt-dlp, geen kijktijd.

## Kosten
Scout, dashboard en spraak (browserstem) kosten niets. Ook de live-analyse is gratis. Alleen stap 2-4 hierboven is een Claude-run (vanzelf hooguit 1x per dag).
