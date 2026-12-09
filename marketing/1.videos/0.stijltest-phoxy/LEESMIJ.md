# Stijltest Phoxy (10 dec) - scene: tijdportaal, Theems 1858, Great Stink

Alleen stills (animatie volgt voor de gekozen stijl). Code: `marketing/remotion/src/toon/PhoxyStijl.tsx` (compositions `phoxy-stijl-A..D`, 225 frames, animatie zit al in de code), `PhoxyVergelijk.tsx`.

- A  Toon: dikke inktlijn + schaduwkant zoals de poppetjes, platte kleur. Extra bouwtijd per video: ~0 (alleen Phoxy-acties erbij).
- B  Inkt & oud papier: sepia + arcering, alleen Phoxy-oranje/blauw in kleur, korrel en trillende inktlijn. Extra: ~30-45 min per video (props/decors in sepia-arcering), render ~2x trager.
- C  Papier-knipsel: uitgeknipte vormen met wit papierrandje, slagschaduw, 12 fps-schokjes. Extra: ~1-1,5 u per video (lagen/parallax), render ~2-3x trager.
- D  Houtsnede/stempel: 4 kleuren (inkt, crème, oranje, blauw), arcering, drukrand verschoven, stipjes. Extra: ~45-60 min per video (kleur per prop kiezen), render ~2x trager.

Eerlijk: de bestaande 3D-machine (Machine.tsx) kan alleen A; B/C/D vragen een 2D-vectormotor (die zit nu in dit ene bestand) en dus eenmalig omzetting van de machine-bibliotheek (personages, settings, props) naar die motor.
