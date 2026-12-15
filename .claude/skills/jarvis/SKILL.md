---
name: jarvis
description: Histora's numbers on demand, in the chat. Use when the owner says "Jarvis", "hoe staan we ervoor", "hoe doen de video's het", "morning brief", or asks about or wants to update the task list, or when a video needs its 24-hour or 7-day measurement. Runs the scout script (no AI) and answers with the numbers and 3 actions. There is no dashboard any more.
---

# Cijfers ophalen (voorheen Jarvis)

**15 dec 2026, besluit eigenaar:** dashboard, server, spraak, praatvak en het dagelijkse AI-advies zijn uit. Start
`jarvis/server.mjs` en `jarvis/live.mjs` niet en bouw geen nieuw scherm. App en geld staan in Histora Beheer (`docs/beheer/`);
videocijfers geeft Dave in de chat. Ongebruikt blijven staan (verwijderen is geblokkeerd): `index.html`, `server.mjs`,
`live.mjs`, `server-start.vbs`.

## "Hoe staan we ervoor?"

1. Draai `node jarvis/scout.mjs` (~30-60 s, gratis). Elke bron die faalt staat in de log; oude cijfers blijven dan staan met status `fout`.
2. Lees `jarvis/data/cijfers.json` (groot: lees gericht) en vergelijk met `jarvis/data/geschiedenis/JJJJ-MM-DD.json`.
   Er is alleen een meting op dagen dat het script gedraaid heeft.
3. Antwoord in de chat, in het Nederlands: kort de stand en hooguit 3 acties, elk met het cijfer en de teamleider.
   Volgorde: (1) wat stuk is of installs/omzet blokkeert, (2) wat beter loopt dan verwacht, (3) een langzaam lek.
4. Werk `jarvis/taken.json` bij (status open | bezig | klaar | wacht).

## Meting per video: 24 uur en 7 dagen

Er draait niets meer vanzelf. Draai de scout zo dicht mogelijk bij het meetmoment en zet de cijfers, met het echte
tijdstip, in het dossier van de video (`marketing/1. Histora - Video Studio/`, tabel "Evaluatie per platform"), niet
terwijl Codex in dat dossier werkt. Onbekend blijft onbekend.

`jarvis/reels.json` = naam, lengte en groep per reel. **Na elke post een regel toevoegen** (Wouter), anders geen kijktijd-%.

## Bronnen
- App: edge function `beheer-dashboard` (header `x-trial-secret` = `IG_TRIAL_SECRET` uit `.env.local`).
- Instagram + concurrenten: `ig-trial-post` `{action:'stats'}`; handles in `jarvis/concurrenten.json`
  (5 groot, 5 klein; Youp houdt hem bij). Concurrenten via business_discovery, gratis, geen Apify.
- YouTube + TikTok: `jarvis/kanalen.mjs`. YouTube = eigen login (`node jarvis/youtube-login.mjs`, sleutels `YT_*` in
  `.env.local`), kijktijd en retentie lopen 2-3 dagen achter. TikTok = openbare cijfers via yt-dlp, geen kijktijd.
