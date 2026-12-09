# Blender-test: D-Day opening (s01), 5 s, 1080x1920, 30 fps

Blender 5.3.1, EEVEE, headless (`blender -b -P werk/bouw_s01.py -- werk/s01.blend`, dan `render_s01.py`).

## Bestanden
- `blender-s01.mp4` / `blender-s01.png` (frame 90): de Blender-opening.
- `naast-elkaar.mp4` / `naast-elkaar.png`: links MACHINE (eerste 5 s van `1.te-posten/33-phoxy-dday/phoxy-dday.mp4`, bestand van 21:45), rechts BLENDER. Let op: de machine-versie heeft in die 5 s drie scenes met ondertitel (s01-s03), de Blender-versie is één doorlopend shot. De still is bij 1,0 s (machine = s01).
- `werk/`: `bouw_s01.py` (alles: model, rig, animatie, licht), `render_s01.py`, `s01.blend`, `frames/` (150 PNG), `machine-s01.mp4`, `test/` (proefstills).

## Wat Blender extra deed (en werkte)
- Toon-shading met 2 tinten + inktlijn (solidify-outline, uniform dik), maanlicht als zon met zachte, echte slagschaduw van Phoxy op het gras, koel randlicht.
- Phoxy met echt armatuur (17 botten): arm wijst en volgt de dalende pop, 4-delige staart met golf + kwispelstoot, oren flikkeren, knipperen (3x), hoofd/lijf ademen. Alles vloeiend en automatisch door formules.
- Parachute met 2 shape-keys die wapperen, pop slingert aan de lijnen, armen/benen zwaaien, 36 strohalmpjes dwarrelen weg, sterren, maanhalo, mist, camera die langzaam induikt (echte 3D-diepte/parallax).

## Wat niet (goed) lukte
- Phoxy is niet 1-op-1 de huisstijl: 3D-gezicht leest meer als rode panda (snuit/ogen te groot), flatte facetten bij oren en staart, ogen kijken iets scheel, mond altijd open (geen mondvormen gerigd). Vlakke 2D-ogen/mond van de machine zijn zuiverder.
- Mist is platte, doorschijnende schijven (zichtbare randen), geen echt volume. Echt volumetrische mist kost veel meer rendertijd.
- Armen van de pop zijn knullig. Geen cloth-simulatie gebruikt (shape-keys, zoals gevraagd mocht).
- Geen ondertitels/omslagtekst: die moeten er in de montage nog bij (bv. met de bestaande Remotion-laag over de Blender-frames).

## Tijden (gemeten)
- Gestart 22:04:37, klaar met video + naast-elkaar 22:13:31: **ca. 9 min wandklok totaal**.
  - Eenmalig (Phoxy-model + rig + materialen + omgeving + animatieformules): vrijwel alles van die 9 min. Ik schreef het in één script en deed 3 correctierondes met proefstills (ca. 1 min per ronde). Een mens zou hier dagen over doen; voor een tweede personage/prop geldt dit opnieuw (nieuw model + rig, geen hergebruik van de machine).
  - Per video terugkomend: scene/animatie aanpassen (nieuwe shots, andere poses), renderen, tekst/stem/muziek er bovenop. Een nieuw shot in dit script = nieuwe formules en proefstills, naar schatting 3-8 min per shot als de bouwstenen (Phoxy, pop, grond) staan; een video van 25-35 shots dus ruim 1,5-4 uur bouwwerk, bijna altijd met meerdere proefrondes.
- Render: **205 s voor 150 frames = 1,37 s/frame** (EEVEE, 24 samples, 1080x1920, GTX 1060). De eerste frame van een proces kost +10 s (shader compile). 
- **Gelijktijdigheid:** tijdens deze render draaide ook de D-Day-render van het andere Matje (chrome-headless-shell actief; GPU vooraf 2 %, na afloop 18 %). Blender was dus niet de enige belasting, de tijd is eerder iets te hoog dan te laag. Niet apart gemeten zonder.
- **Extrapolatie 80 s** (2400 frames): 2400 x 1,37 s = ca. **55 min** puur renderen bij dit niveau van detail, ruwweg 40-90 min afhankelijk van de scene (veel personages, schaduwen, mist). Dit shot is relatief licht (1 personage); drukke scenes (tanks, soldaten, rook) gaan richting 2-4 s/frame, dus 1,5-3 uur per video.
- Ter vergelijking: de machine rendert een 80 s video in zijn eigen tijd (zie machine.log in 33-phoxy-dday/werk; niet door mij gemeten).

## Eerlijk oordeel voor dagelijkse shorts
- Blender levert zichtbaar meer: echte schaduwen, diepte, vloeiende rig-animatie en camerabeweging. In een shot als dit is dat het mooiste verschil.
- Maar: de machine ziet er nu nog schoner/merk-trouwer uit (Phoxy exact zoals de 2D-mascotte), is al klaar voor elke scene en rendert snel. Blender vraagt per nieuw personage/prop opnieuw model + rig, en de merk-look Phoxy (platte ogen, mond, ronde bril) moet nog flink worden bijgeslepen.
- Advies: **niet** overstappen voor dagelijkse shorts. Wel nuttig voor 1-2 "hero"-shots per video of voor de lange YouTube-video's (parachute-afdaling, camerabeweging, schaduwrijke openingen), of als de eigenaar wil dat Phoxy een echte 3D-mascotte wordt (dan investeren we een keer in een nette Phoxy-rig en hergebruiken we die). Besluit bij de eigenaar.

---

# v2 (9 dec, na "heel erg lelijk")

Nieuwe bestanden (v1 blijft staan): `blender-s01-v2.mp4` (5 s, 1080x1920, 30 fps), `blender-s01-v2.png` (frame 66: gezicht naar camera, grijns, wijzend), `naast-elkaar-v2.mp4/.png` (MACHINE links, BLENDER v2 rechts; de still is machine bij 1,0 s tegen Blender bij 2,2 s).
Code: `werk/bouw_s01_v2.py` (bouw), `werk/still_v2.py` en `werk/run_v2.sh` (proefstills), `werk/render_v2.py` (volledige render), `werk/s01_v2.blend`, `werk/frames_v2/` (150 PNG), `werk/test2/` (proefstills).

## Wat er verbeterd is (per punt)
1. **Phoxy trouw aan de 2D-mascotte**: ronde kop met oranje boven en een crème onderkant (wangen + klein snuit-masker), kleine zwarte neus met glimlichtje, grote ronde ogen recht vooruit (pupillen symmetrisch, 2 glimlichtjes), dikke donkerbruine ronde bril die voor de snuit rust (brug + pootjes), zachte puntige oren met crème binnenkant en donkere punt, baret tussen de oren, blauwe sjaal #0EA5E9 met hangend eind, olijf jas met riem, dikke staart met crème punt. Alles smooth/subdivision, geen facetten; staart en armen zijn enkele meshes met botgewichten (geen knikken).
2. **Stijl**: toon-shader met 3 tonen (Shader to RGB + ColorRamp), waarbij de warme invul de lichte tonen oranje kleurt en schaduw koel blauw; inktlijn via inverted hull (dikker, bruin-zwart). Kleuren gemeten op de render: oranje 222/112/58 (doel #E8743B = 232/116/59).
3. **Mist-schijven weg.** Vervangen door: zachte maangloed (radiaal verloop, geen schijf), 34 knipperende sterren, 9 vuurvliegjes met warme gloed (sommige dichtbij en onscherp), en een warm "vonk"-licht (alleen op de personages, via light linking) tegenover het koele maanlicht. Echt volumetrische nevel **niet** gedaan: te duur in rendertijd en niet getest; dus ook niet in de video.
4. **Compositie**: Phoxy groot links (ogen op ca. 1/3 hoogte), pop + parachute volledig in beeld, daalt van boven naar rechts naast Phoxy. Camera: langzame push-in, kleine handheld-wiebel, scherptediepte (f/3.2, focus op Phoxy's gezicht).
5. **Animatie**: anticipatie (hurkje + hoofd even omlaag) voor het opkijken, overshoot, Phoxy kijkt eerst naar de dalende pop (oren spitsen, mond "oh"), draait terug naar camera, grijnst, knipoogt (rechteroog) en wijst met de arm precies naar de pop (arm volgt de pop). Staart kwispelt sneller als hij blij is, oren flikkeren, sjaal zwaait mee, blinken 3x, mond praat tijdens het wijzen. Pop landt met een kleine stuiter + squash, 30 strohalmpjes spatten weg (met bewegingsonscherpte), parachute valt naast de pop in elkaar en de lijnen verdwijnen. Squash & stretch op Phoxy (hurk voor de sprong, rekt, kleine sprong van vreugde bij de landing).

## Tijden v2 (gemeten)
- **Bouwtijd v2**: gestart 22:19, video + naast-elkaar klaar 22:45: ca. **26 min wandklok**, waarvan ca. 6 min de eindrender. De rest: 1 script schrijven (ca. 600 regels) en ca. 12 proefrondes (stills op 50% en 100%, ingezoomd op het gezicht). Fouten die ik pas in de stills zag: wenkbrauwen die hun positie kwijtraakten (bruine vlekken bij de voeten), bril die half achter de snuit verdween, oogwit dat buiten de ring stak, staart die door de camera werd afgesneden, schaduw-/lichtplek op de grond. Een mens zou dagen nodig hebben.
- **Rendertijd**: 150 frames in **374,7 s = 2,5 s/frame** (EEVEE, 40 samples, 1080x1920, scherptediepte + bewegingsonscherpte aan, GTX 1060; er draaide mogelijk ook een andere render). Proefstills: 0,6 tot 3 s per frame.
- **Extrapolatie 80 s** (2400 frames): 2400 x 2,5 s = **ca. 100 min** puur renderen, bij een scene met een personage + pop. Drukkere scenes (meer personages, rook, tanks) 3-5 s/frame, dus 2-3,5 uur. Met 24 samples kan het rond de 60-70 min.

## Eerlijk oordeel v2
- **Veel mooier dan v1** (geen rode panda meer, geen facetten, geen mistschijven): echte diepte, warm/koud licht, camera-beweging en een kleine verhaalboog in 5 s. De animatie met karakter (opkijken, knipoog, wijzen, landing) is de grootste winst en is met de machine niet te evenaren.
- **Nog niet 1-op-1 dezelfde vos**: de oren zijn smaller en kleiner dan in 2D, de oogwitten zijn groot, de mond is een eenvoudige glimlach/open vorm, de sjaal is vlak. Herkenbaar als Phoxy (bril, crème masker, sjaal, baret), maar iemand die de 2D-versie kent ziet een "3D-broertje". Dit is wat ik met primitieven en een paar uur kon.
- **De pop is nog het zwakste deel** (blokkerig, stijf, lage detaillering) en de grond is kaal. "Pixar-niveau" is dit niet; het is wel duidelijk "gelikt toon". Echt topniveau vraagt gemodelleerde gezichten met mondvormen, een echte cloth-sim voor parachute/sjaal en meer set-dressing: dagen werk per personage.
- **Advies blijft**: niet overstappen voor dagelijkse shorts (100 min render + bouw per video). Wel inzetten voor 1-2 hero-shots per lange video, of een keer investeren in een nette 3D-Phoxy-rig (nu staat die er, `bouw_s01_v2.py`) die hergebruikt wordt. Besluit bij de eigenaar.
