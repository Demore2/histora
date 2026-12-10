#!/usr/bin/env node
/**
 * Genereer scènebeelden per hoofdstuk en schrijf ze als asset naar
 * `assets/images/scenes/<verhaal-id>-<hoofdstuk-id>.webp` (LAUNCH-PLAN.md B2).
 *
 * Usage:
 *   node scripts/generate-scene-images.mjs               # alleen ontbrekende beelden
 *   node scripts/generate-scene-images.mjs --force       # ook bestaande overschrijven
 *   node scripts/generate-scene-images.mjs --only julius-caesar        # heel verhaal
 *   node scripts/generate-scene-images.mjs --only julius-caesar-3      # één hoofdstuk
 *   node scripts/generate-scene-images.mjs --list        # toon status, genereer niets
 *
 * Reads REPLICATE_API_TOKEN from the environment or from .env.local.
 *
 * Zelfde opzet als generate-portrait-images.mjs (download de bytes, geen verlopende URL in de
 * code), met drie verschillen:
 *   - `aspect_ratio: '16:9'` — een scène is een filmische onderbreking in een leestekst, geen
 *     portret. De kaart-verhouding 3:4 geldt alleen voor `verhaal-carousel-kaart.tsx`.
 *   - De sleutel is `<verhaal-id>-<hoofdstuk-id>`, exact de sleutel in
 *     `src/constants/scene-images.ts`.
 *   - Eén gedeelde STIJL-suffix, zodat 32 losse generaties als één serie ogen.
 *
 * Nieuw tijdperk toevoegen: prompts hieronder bijschrijven, script draaien, en de regels
 * toevoegen aan `SCENE_IMAGES` (die map is met opzet expliciet, niet `require.context`, zodat een
 * ontbrekend bestand een build-fout geeft in plaats van een leeg vlak).
 */

import Replicate from 'replicate';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');
const scenesDir = path.join(projectRoot, 'assets/images/scenes');

/** Gedeelde stijl — houdt de serie consistent en houdt tekst uit het beeld. */
const STIJL =
  'Cinematic historical oil painting, museum quality, dramatic natural light, rich earthy palette, painterly brushwork, historically accurate detail, no text, no lettering, no watermark.';

/**
 * Stijl C (2026-12-07, goedgekeurd door de eigenaar, test: store/stijltest-bastille/C_boek.png):
 * geïllustreerd geschiedenisboek. Alleen de ids in `STIJL_C` krijgen hem; de rest houdt `STIJL`,
 * zodat een rerun de bestaande serie nooit in een andere stijl bijvult.
 */
const STIJL_C =
  'Luxury illustrated history book plate, fine ink linework with rich gouache colour, elegant composition, warm paper tones, highly detailed. No text, no lettering, no watermark.';
const STIJL_C_PREFIXEN = ['french-revolution', 'robespierre', 'rome-rise-9', 'rome-rise-10', 'rome-rise-11', 'rome-rise-12', 'the-pyramids', 'rise-of-greece', 'kalinga-war', 'great-wall-of-china', 'charlemagnes-empire', 'battle-of-hastings', 'the-crusades', 'the-mongol-empire', 'malis-golden-age', 'hundred-years-war', 'the-printing-press', 'the-renaissance', 'columbus-americas', 'the-reformation', 'fall-of-the-aztec-empire', 'ottoman-golden-age', 'england-breaks-with-rome', 'scientific-revolution', 'spanish-armada', 'versailles-sun-king', 'rise-of-russia', 'horatio-nelson', 'age-of-steam', 'napoleonic-wars', 'theory-of-evolution', 'victorian-age', 'underground-railroad', 'crimean-war', 'american-civil-war', 'german-unification', 'war-of-the-currents', 'discovery-of-radioactivity', 'rise-of-nazi-germany', 'second-world-war', 'atomic-bomb', 'indias-independence', 'chinese-revolution', 'civil-rights-movement', 'cuban-missile-crisis', 'fight-for-the-planet', 'hunt-for-black-holes', 'birth-of-the-internet', 'computer-in-your-pocket', 'war-in-afghanistan', 'financial-crisis-2008', 'covid-19-pandemic', 'magna-carta', 'arab-spring', 'human-genome', 'end-of-apartheid', 'end-of-the-british-empire', 'babylon-hammurabi', 'trojan-war', 'persian-empire', 'fall-of-rome', 'dutch-east-india-company', 'atlantic-slave-trade', 'hammurabi', 'heinrich-schliemann', 'cyrus-the-great', 'attila', 'jan-pieterszoon-coen', 'olaudah-equiano'];
const stijlVoor = (id) => (STIJL_C_PREFIXEN.some((p) => id === p || id.startsWith(`${p}-`)) ? STIJL_C : STIJL);

/**
 * Prompts per `<verhaal-id>-<hoofdstuk-id>` — alle 19 verhalen, 152 beelden. De Oudheid was de
 * proef (B2, Fase 5); de overige 15 verhalen zijn er in B2b (Fase 6.5) bij gekomen.
 *
 * Twee dingen om vast te houden bij het bijschrijven:
 *   - `STIJL` bevat al "no text, no lettering". Vraag dus nooit om een bord, spandoek of krant
 *     mét opschrift — beschrijf de scène zo dat er geen letters nodig zijn (een leeg bord, een
 *     kaal drinkfonteintje) in plaats van te hopen dat het model zich inhoudt.
 *   - Bij 20e-eeuwse en hedendaagse figuren beschrijft de prompt een **scène**, geen portret, en
 *     noemt hij de persoon niet bij naam. Dat scheelt geweigerde prompts en gelijkenis-misbaksels,
 *     en het beeld staat toch al naast het portret uit `character-images.ts`.
 *   - **Noem dan wél expliciet wie er te zien is.** Omdat de naam ontbreekt vult het model het
 *     standaardgeval in: de eerste versie van `nelson-mandela-6` liet een wit echtpaar de
 *     gevangenis uit lopen. Elke scène met herkenbare mensen zegt nu "Black South African",
 *     "Pashtun", "African American" enzovoort.
 *   - Voeg bij 20e-eeuwse scènes een **kleurwoord** toe. `martin-luther-king-jr-7` kwam de eerste
 *     keer zwart-wit terug — het model leest "1968 + persfoto" als monochroom en dat breekt de
 *     serie.
 */
const scenePrompts = {
  // Julius Caesar
  'julius-caesar-1':
    'A young Roman patrician in his late teens studying rhetoric among marble columns in the Roman Forum, older senators debating in the background, morning light, 1st century BC.',
  'julius-caesar-2':
    'Roman legions besieging a Gallic hill fort, timber palisades and earthworks, siege towers, legionaries in formation with red shields, overcast northern European landscape, 52 BC.',
  'julius-caesar-3':
    'A Roman general on horseback pausing at the edge of a narrow shallow river at dawn, his legion waiting silently behind him in the mist, a boundary stone at the water, tense stillness.',
  'julius-caesar-4':
    'Two Roman armies facing each other across a dusty Greek plain, cavalry on the wings, standards and eagles raised, dust and low sun, the battle of Pharsalus 48 BC.',
  'julius-caesar-5':
    'A Roman dictator in purple-bordered toga presiding over scrolls, maps and surveying instruments in a sunlit basilica, astronomers presenting a calendar, clerks at work.',
  'julius-caesar-6':
    'Senators in white togas closing in around a solitary figure in the portico of a Roman theatre, marble statue of Pompey looming, cold March light, the tense moment before violence, no blood.',
  'julius-caesar-7':
    'A huge funeral pyre burning in the Roman Forum at night, an enormous grieving crowd pressing forward, embers rising against temple facades.',
  'julius-caesar-8':
    'A marble portrait bust of a Roman statesman in a hall of Roman statuary, shafts of dusty golden light, the eternal city visible through an archway beyond.',

  // Spartacus
  'spartacus-1':
    'A powerfully built Thracian captive in chains among a column of prisoners marched along a Roman road by legionary guards, mountains behind, cold grey daylight, 1st century BC.',
  'spartacus-2':
    'The sandy training yard of a Roman gladiator school at Capua, barred cells around the perimeter, men drilling with wooden practice swords under an overseer, harsh midday sun.',
  'spartacus-3':
    'Gladiators escaping a barracks at night armed with kitchen knives and roasting spits, torchlight, an overturned gate, the dark cone of Vesuvius on the horizon.',
  'spartacus-4':
    'A ragged army of freed slaves in captured Roman armour overwhelming a Roman marching camp at dawn, collapsed palisade, scattered standards, chaotic energy.',
  'spartacus-5':
    'An immense column of freed slaves, families, carts and livestock marching through the Italian countryside, olive groves and hill towns, long shadows of late afternoon.',
  'spartacus-6':
    'Disciplined Roman legionaries digging an enormous fortified ditch and rampart across a narrow neck of land, engineers and surveyors at work, a bleak winter sky.',
  'spartacus-7':
    'A last desperate battle at the foot of a volcano, a slave army breaking against Roman lines, dust and spears, a fallen standard, dramatic stormy light, no gore.',
  'spartacus-8':
    'Broken iron shackles lying in the dust of an empty Roman road lined with cypress trees at sunset, quiet and elegiac, no figures.',

  // Rome's Rise
  'rome-rise-1':
    'A humble settlement of thatched huts on green hills above the Tiber river, shepherds and farmers, wooden fences and grazing sheep, soft morning haze, 8th century BC Italy.',
  'rome-rise-2':
    'An Etruscan-influenced early Roman king in ceremonial robes leading a procession through a young city of tufa walls and painted temples, bronze fittings, ritual attendants.',
  'rome-rise-3':
    'The Roman Senate assembled in the Curia, hundreds of men in togas, a speaker standing mid-argument, sunlight from high windows falling on the marble floor.',
  'rome-rise-4':
    'Roman and Carthaginian war galleys locked together in a naval battle, oars shattering, boarding bridges dropping, spray and smoke, Mediterranean blue.',
  'rome-rise-5':
    'Roman legions marching past Greek temples and Hellenistic marble colonnades, local citizens watching from the steps, bright Aegean light.',
  'rome-rise-6':
    'Roman soldiers facing fellow Romans across a barricaded forum, overturned market stalls, an anxious crowd retreating, heavy storm light, civil strife.',
  'rome-rise-7':
    'A young Roman leader in a laurel wreath standing beneath a gleaming new marble portico, senators and citizens gathered below, serene ordered grandeur, golden hour.',
  'rome-rise-8':
    'Panoramic vista of imperial Rome at sunrise: forums, temples, tiled roofs and a great aqueduct striding across the campagna beyond, immense scale.',

  // Pompeii Disaster
  'pompeii-disaster-1':
    'A busy street in Pompeii on an ordinary morning, painted shopfronts, a bakery and a fountain, stepping stones across the paved road, Mount Vesuvius green and peaceful behind the rooftops, 79 AD.',
  'pompeii-disaster-2':
    'Townspeople in a Roman forum shading their eyes to look at a strange pine-shaped column of ash rising from the mountain, first flakes of ash on the paving, uneasy bright daylight.',
  'pompeii-disaster-3':
    'A colossal ash column towering over the Bay of Naples at night, lightning crackling inside the plume, pumice raining on darkened rooftops, terrifying scale.',
  'pompeii-disaster-4':
    'A pyroclastic surge of grey ash and gas racing down the flank of Vesuvius toward a Roman city in the dark, glowing at its base, buildings dwarfed beneath it.',
  'pompeii-disaster-5':
    'A city buried under deep grey ash, only rooftops and the tops of columns breaking the surface, absolute silence, pale ashen light, no people.',
  'pompeii-disaster-6':
    'Eighteenth century excavators in tricorn hats and frock coats uncovering a buried Roman colonnade with baskets and shovels, a fresco emerging from the ash, lantern light.',
  'pompeii-disaster-7':
    'Preserved Roman interiors revealed by excavation: vivid red wall frescoes, a counter of embedded amphorae, carbonised loaves of bread, an archaeologist studying them by lamplight.',
  'pompeii-disaster-8':
    'The archaeological site of Pompeii at sunrise, empty paved streets and roofless houses stretching to the horizon, Vesuvius standing over it all, tourists small in the distance.',

  // Ashoka — het vijfde Oudheid-verhaal, en het enige buiten de Grieks-Romeinse wereld. Elke
  // prompt zegt daarom expliciet "South Asian" / "ancient India": zonder dat levert het model een
  // mediterrane scène, dezelfde standaardinvulling als bij `nelson-mandela-6`. Let op hoofdstuk 6:
  // dat gaat over Ashoka's inscripties, maar `STIJL` verbiedt tekst — de prompt vraagt dus om het
  // gepolijste steenoppervlak en het hakwerk, niet om leesbare letters.
  'ashoka-maurya-1':
    'War elephants and massed infantry of an ancient Indian army before the timber ramparts of a great city on the Ganges plain, South Asian soldiers with cane shields and iron spears, dust and monsoon haze, 4th century BC.',
  'ashoka-maurya-2':
    'A young South Asian prince in fine white cotton and gold armbands walking through a cosmopolitan northwest Indian city of scholars and traders, Persian, Greek and Indian merchants among stone courtyards, mountains beyond, 3rd century BC.',
  'ashoka-maurya-3':
    'A vast ancient Indian capital of teak palisades and moats along a wide river, wooden watchtowers, barges and bathing steps, clerks and officials crossing timber bridges, low golden light, Mauryan Pataliputra.',
  'ashoka-maurya-4':
    'The aftermath of a great battle on the eastern Indian coast, a shallow river running through churned ground, abandoned shields and broken chariots, long lines of South Asian captives being led away, ashen light, no blood, terrible stillness.',
  'ashoka-maurya-5':
    'A South Asian emperor in plain undyed robes sitting alone on the steps of a palace terrace at dusk, crown and weapons set aside on the stone beside him, monsoon clouds over the plain, an expression of exhausted remorse.',
  // Derde poging, en de les zit in het verschil. Poging 1 gaf een gecanneleerde Grieks-Romeinse
  // zuil; poging 2 voegde "no domes, no arches, no classical columns" toe en leverde een vierkante
  // pijler mét koepels op de achtergrond. Dit model leest een ontkenning als een onderwerp: elk
  // ding dat je verbiedt noem je, en genoemd worden is genoeg om het op te roepen. Deze versie
  // beschrijft daarom alléén wat er wél staat — "cylindrical", "circular", "round" in plaats van
  // "not square", en een positief ingevulde achtergrond in plaats van een verboden lijst.
  'ashoka-maurya-6':
    'A single tall cylindrical Mauryan stone pillar of ancient India standing alone in an open dusty plain, one unbroken round column of mirror-smooth polished pale sandstone tapering gently towards the top, crowned by a bell-shaped inverted lotus capital carrying four sculpted seated lions back to back. Beside a rutted earth road across flat empty farmland, a few low flat-roofed mud-brick huts with thatched roofs far off, scrub and dust, travellers with oxcarts passing, hard midday sun, 3rd century BC.',
  'ashoka-maurya-7':
    'A great hemispherical brick and stone stupa under construction in ancient India, bamboo scaffolding and a carved stone railing, Buddhist monks in ochre robes and South Asian labourers on the mound, wooded hills, warm afternoon light.',
  'ashoka-maurya-8':
    'A weathered stone pillar standing alone in an overgrown ancient Indian landscape long after the empire has gone, fallen masonry half buried in grass, a herdsman and cattle passing, soft evening light, elegiac mood.',

  // ── Middeleeuwen ────────────────────────────────────────────────────────────────────────────

  // Joan of Arc
  'joan-of-arc-1':
    'A teenage peasant girl in a plain red woollen dress tending sheep beside a small stone village church in the Meuse valley, ploughed fields and bare poplars, cold grey light, France in the 1420s.',
  'joan-of-arc-2':
    'A young peasant girl kneeling stunned in a walled cottage garden as a shaft of golden light falls between the summer trees, herbs and beehives around her, an ordinary garden made luminous.',
  'joan-of-arc-3':
    'A slight figure with cropped hair in mens riding clothes standing alone before a crowded royal court in the great hall of a Loire castle, courtiers whispering, the dauphin on a dais, 1429.',
  'joan-of-arc-4':
    'French soldiers storming an English siege fort outside a walled river city, a plain white banner raised above the assault, ladders and smoke, evening light, the siege of Orleans 1429.',
  'joan-of-arc-5':
    'A young figure in polished armour on a white warhorse leading French men-at-arms along a summer road past a captured Loire town, lances and pennons, dust and bright June light.',
  'joan-of-arc-6':
    'A young prisoner in mens clothing standing alone before a long bench of black-robed clerics in a vaulted stone hall, clerks writing at a side table, high window light, Rouen 1431.',
  'joan-of-arc-7':
    'A crowd gathered around a stone cross in a French market square at dusk, candles and bowed heads, soldiers riding out through the gate beyond the rooftops, sombre and resolute.',
  'joan-of-arc-8':
    'A gilded equestrian statue of a young woman in armour holding a banner above a Paris square at golden hour, pigeons and passers-by small below, grand city facades behind.',

  // Charlemagne
  'charlemagne-1':
    'A Frankish noble hall of carved timber and hanging shields, a small boy watching bearded warriors and counsellors gathered around a long fire-lit table, eighth century northern Europe.',
  'charlemagne-2':
    'Frankish cavalry in mail riding through a dark Saxon forest of ancient oaks past a felled wooden idol, mist between the trunks, cold northern light, late eighth century.',
  'charlemagne-3':
    'A kneeling Frankish king in a blue cloak crowned with a golden circlet by the pope before the altar of old Saint Peters basilica, gold mosaics, candles and a packed congregation, Christmas 800.',
  'charlemagne-4':
    'The octagonal palace chapel of Aachen under construction, marble columns being hoisted by crane, masons and clerics conferring with the king over plans, scaffolding in northern daylight.',
  'charlemagne-5':
    'An ageing bearded king in mail riding at the head of a long column of Frankish troops through an alpine pass, baggage carts and banners strung out behind, harsh mountain light.',
  'charlemagne-6':
    'A Carolingian scriptorium: monks copying manuscripts at slanted desks in a stone hall, quills, gold leaf and inkhorns, shafts of light from high windows, ninth century.',
  'charlemagne-7':
    'Three crowned Frankish brothers seated apart around a table with a divided map between them, wary armed retainers behind each, a cold hall, an empire coming apart, ninth century.',
  'charlemagne-8':
    'An empty stone throne on a gallery above the octagon of Aachen chapel, golden mosaics and a great hanging chandelier, dust motes in a shaft of light, solemn and timeless.',

  // Richard the Lionheart
  'richard-the-lionheart-1':
    'A boy of the Angevin court riding through the vineyards and castles of Aquitaine with the queen and her retinue, troubadours and falconers alongside, warm southern light, 1160s.',
  'richard-the-lionheart-2':
    'A red-haired warrior prince being crowned in a Romanesque abbey church, barons kneeling in homage, banners and drifting incense, London 1189.',
  'richard-the-lionheart-3':
    'A crusader fleet of galleys and round ships beating through a Mediterranean storm past a rocky coast, crosses on the sails, spray and dark cloud, 1191.',
  'richard-the-lionheart-4':
    'A crusader king halted on a dry ridge above the distant walled city of Jerusalem, his knights waiting behind him, the king shielding his face with his surcoat rather than look, heat haze over the hills.',
  'richard-the-lionheart-5':
    'A king in mail directing the siege of a small French castle, a stone-throwing engine and crossbowmen, scaffolds against the curtain wall, low evening light, the Limousin 1199.',
  'richard-the-lionheart-6':
    'A candlelit medieval hall where an armoured king listens to a troubadour with a lute, tapestries, hounds by the fire, knights and ladies along the long table, warm intimate light.',
  'richard-the-lionheart-7':
    'A crowned English king surrounded by hostile barons in a river meadow, tents and tethered horses, parchment and wax seals on a trestle table, grey overcast light, early thirteenth century.',
  'richard-the-lionheart-8':
    'A painted stone effigy of a crowned king lying with hands folded on a tomb in an abbey church, candle flames, worn flagstones and Romanesque arches, quiet reverence.',

  // ── Vroegmoderne tijd ───────────────────────────────────────────────────────────────────────

  // Leonardo da Vinci
  'leonardo-da-vinci-1':
    'A boy sketching a hovering hawk on a scrap of paper on a terraced Tuscan hillside of olive trees and vines, a stone farmhouse and the Arno valley beyond, soft golden morning, 1460s.',
  'leonardo-da-vinci-2':
    'A busy Florentine artists workshop: apprentices grinding pigment, a bronze being chased, panels on easels, a young painter working on an angel, Renaissance light from tall windows.',
  'leonardo-da-vinci-3':
    'A painter on scaffolding working on an enormous fresco of a long supper table across the end wall of a monastery refectory, monks eating below, cool Milanese light, 1490s.',
  // Geen ontleed lichaamsdeel in beeld en lange mouwen: de eerste versie leverde zowel een
  // nogal bloederige arm als een moderne polshorloge op.
  'leonardo-da-vinci-4':
    'A candlelit Renaissance study, sheets of anatomical drawings of muscles and bones pinned across the wall, a human skull and brass dividers on the table, a bearded scholar in a long-sleeved robe drawing by candlelight, deep shadow.',
  'leonardo-da-vinci-5':
    'A workshop loft hung with wood-and-canvas wing models and studies of birds in flight, a bearded inventor adjusting a flapping-wing frame, Tuscan light through an open loft door.',
  'leonardo-da-vinci-6':
    'An ageing bearded master in a Florentine studio beside a small portrait of a seated woman on an easel, a hazy blue landscape within the painting, muted afternoon light.',
  'leonardo-da-vinci-7':
    'An old bearded man in a red robe seated among stacks of notebooks in a French manor room, a young king listening at his side, Loire valley light through mullioned windows, 1519.',
  'leonardo-da-vinci-8':
    'Open Renaissance notebooks covered in mirror writing, machine sketches and studies of swirling water, spread on a dark table under a museum spotlight, leather bindings and aged paper.',

  // Galileo Galilei
  'galileo-galilei-1':
    'A young student watching a great bronze lamp swing slowly on its chain in the vast nave of Pisa cathedral, timing it against his own pulse, marble arches and cool light, 1580s.',
  'galileo-galilei-2':
    'Two spheres of very different size falling side by side from a leaning marble bell tower while scholars in gowns argue on the grass below, bright Tuscan sky, late sixteenth century Pisa.',
  'galileo-galilei-3':
    'A scholar on a Venetian rooftop terrace at night aiming a long wooden tube at a bright moon, a lantern and open notebook on a stool, the lagoon and campaniles beyond, 1609.',
  'galileo-galilei-4':
    'A candlelit study with a brass armillary sphere and a large drawing of the sun at the centre of circling planets, an astronomer comparing it against his own moon sketches, deep shadow.',
  'galileo-galilei-5':
    'A bearded astronomer offering a small telescope to sceptical cardinals in a frescoed Roman palace room, one turning away toward the window, tense diagonal light, early seventeenth century.',
  'galileo-galilei-6':
    'An old scholar kneeling on the stone floor of a Roman convent hall before a semicircle of seated inquisitors in robes, clerks and a candlelit crucifix, cold austere light, 1633.',
  'galileo-galilei-7':
    'An old blind scholar dictating to a young assistant in the garden room of a Tuscan villa, manuscripts and a pendulum model on the table, warm low sunlight, quiet house arrest.',
  'galileo-galilei-8':
    'Two small antique telescopes resting on velvet in a museum vitrine, a vast field of stars faintly reflected in the glass, reverent low light.',

  // Catherine the Great
  'catherine-the-great-1':
    'A serious young girl reading alone in a modest north German court chamber, a tall glazed tile stove beside her, snow falling beyond the leaded windows, plain eighteenth century interior.',
  'catherine-the-great-2':
    'A young grand duchess sitting apart in a vast gilded Russian palace hall while her husband drills toy soldiers on a table, courtiers whispering, cold winter light through tall windows, 1750s.',
  'catherine-the-great-3':
    'A woman in a green guards officers uniform on horseback at the head of cheering Russian soldiers outside a Saint Petersburg palace, drawn swords and standards, dawn light, 1762.',
  'catherine-the-great-4':
    'An empress in court dress presenting a bound legal code to an assembly of nobles and clergy in a neoclassical hall, secretaries at desks below the dais, chandelier light.',
  'catherine-the-great-5':
    'Russian ships of the line at anchor off a Black Sea shore while an empress and her officers study a map spread on a bluff, Crimean cliffs and bright southern light, 1780s.',
  'catherine-the-great-6':
    'A long gallery of the Winter Palace hung with old master paintings, crates of newly arrived art being prised open, an empress inspecting a canvas with her curators, candlelight and gilding.',
  'catherine-the-great-7':
    'Russian serfs harvesting a vast estate field under an overseer on horseback, a distant white manor house and birch line, heavy grey sky, late eighteenth century.',
  'catherine-the-great-8':
    'An empty gilded throne room of the Winter Palace at dusk, a formal state portrait of an empress on the wall, polished parquet and long shadows.',

  // ── Industriele revolutie ───────────────────────────────────────────────────────────────────

  // James Watt
  'james-watt-1':
    'A boy in a Scottish shipwrights workshop watching steam lift the lid of a kettle on the hearth, tools, half-built models and coiled rope on the benches, grey Clyde light, 1740s.',
  'james-watt-2':
    'A cluttered university instrument makers room with a small brass model of an atmospheric steam engine on the bench, a young man in shirtsleeves studying its cylinder, Glasgow winter light.',
  'james-watt-3':
    'A Birmingham manufactory yard at dusk: a great beam engine being assembled with chains and sheer legs, workmen hauling, two partners in coats conferring, forge glow and smoke, 1770s.',
  'james-watt-4':
    'The interior of an early cotton mill: a steam engine driving line shafts and leather belts to long rows of machines, workers among them, dusty light from tall windows.',
  'james-watt-5':
    'An inventors private workshop crowded with glass retorts, ore samples, rolled drawings and a copying press, an ageing man in a wig taking notes by lamplight.',
  'james-watt-6':
    'An elderly engineer honoured before a gathering of gentlemen scientists in a panelled London hall, a working model engine on the table between them, candlelight and dark portraits.',
  'james-watt-7':
    'A panorama of an early industrial valley: mill chimneys, canal barges, coal wagons and terraced housing under a smoky orange sky, nineteenth century Britain.',
  'james-watt-8':
    'A towering polished beam engine preserved in a museum hall, brass and cast iron gleaming, a single visitor dwarfed at its base, cool skylight from above.',

  // Florence Nightingale
  'florence-nightingale-1':
    'A young woman in a wide crinoline dress standing apart at the window of an English country house drawing room, family taking tea behind her, parkland and cedars beyond, 1840s.',
  'florence-nightingale-2':
    'A determined young Englishwoman in plain travelling dress walking a ward of a German charitable hospital beside a deaconess, iron bedsteads and bare boards, pale northern light, 1850.',
  // Eerste versie leverde een lege gewelfde zaal op: het model liet de gewonden simpelweg weg,
  // terwijl juist die het hoofdstuk zijn. Ze staan nu vooraan in de opsomming — maar wel als
  // "resting soldiers under blankets": met "wounded" en "bandages" sloeg het NSFW-filter aan.
  'florence-nightingale-3':
    'A vast dim barrack hospital ward filled with long crowded rows of resting soldiers lying under grey blankets on straw mattresses, a nurse in a long dress and white cap walking between the rows carrying a small oil lamp, high arched windows, sombre night, Crimean War 1854.',
  'florence-nightingale-4':
    'A Victorian desk covered with mortality tables and a large hand-coloured circular diagram of coloured wedges, ink bottle, dividers and a candle, night study.',
  'florence-nightingale-5':
    'A classroom of young probationer nurses in uniform taking notes as a matron teaches beside an anatomical chart and a neatly made hospital bed, London 1860s.',
  'florence-nightingale-6':
    'An invalid Victorian woman propped up in bed in a plain London room, writing at a bed-desk piled with government reports and correspondence, an oil lamp and a sleeping cat.',
  'florence-nightingale-7':
    'A bright Victorian hospital ward: high windows thrown open, well-spaced iron beds, clean linen, nurses at work in sunlight and fresh air, late nineteenth century.',
  'florence-nightingale-8':
    'A single brass oil lamp on a stone sill beside a folded nurses apron and an open statistical chart, warm lamplight against cool dusk, quiet memorial, no figures.',

  // Thomas Edison
  'thomas-edison-1':
    'A boy running a makeshift chemical laboratory in a farmhouse cellar in Ohio, bottles, jars and a wet battery ranged on plank shelves, lamplight and shadow, 1850s.',
  'thomas-edison-2':
    'A young telegraph operator working a brass key at night in a small railway telegraph office, wires, a pot-bellied stove and a spike of message slips, oil lamp glow, 1860s.',
  'thomas-edison-3':
    'A long two-storey wooden laboratory in rural New Jersey lit up at night, inside rows of benches, glassware, dynamos and shirtsleeved assistants at work, 1878.',
  'thomas-edison-4':
    'A darkened laboratory where a single glass bulb with a glowing filament stands on a bench, a dozen shirtsleeved men leaning in to watch, faces lit from below, 1879.',
  'thomas-edison-5':
    'A generating station of belt-driven dynamos where two rival groups of engineers inspect competing switchboards, sparks and drifting steam, gaslit brick interior, 1880s.',
  'thomas-edison-6':
    'A crowded invention workshop with a tinfoil phonograph, an early motion picture camera, storage batteries and stacks of drawings, an inventor demonstrating to seated visitors.',
  'thomas-edison-7':
    'An elderly inventor in a rumpled suit absorbed at a laboratory bench, young assistants working around him, sunlight through dusty high windows, 1920s.',
  'thomas-edison-8':
    'An American city at night seen from above, streets and windows glowing with electric light, dark countryside beyond the last lit street, early twentieth century.',

  // ── Twintigste eeuw ─────────────────────────────────────────────────────────────────────────

  // Marie Curie
  'marie-curie-1':
    'A serious girl reading by candlelight in a modest Warsaw apartment, snow falling in the gaslit street beyond the window, mourning clothes and a framed family photograph, 1870s.',
  'marie-curie-2':
    'A young woman student in a freezing Paris attic room wrapped in her coat, working at a table with books and a single candle, rooftops and chimney pots through the skylight, 1890s.',
  'marie-curie-3':
    'A leaky wooden shed laboratory where a young couple stir a great vat of pitchblende residue, iron stove, glassware, a faint blue glow from vials on a shelf, night.',
  'marie-curie-4':
    'A woman in black walking away down a rain-wet Paris street past a horse-drawn cart, gaslight on the cobbles and dark umbrellas, grief and distance, 1906.',
  'marie-curie-5':
    'A woman in dark academic dress lecturing to a packed amphitheatre of students at the Sorbonne, blackboard and demonstration apparatus behind her, tall windows, 1906.',
  'marie-curie-6':
    'A canvas-topped motor van fitted out as a mobile X-ray unit parked at a field hospital behind the front, two women carrying equipment through the mud, stretchers and grey light, 1916.',
  'marie-curie-7':
    'An ageing scientists laboratory bench: an open notebook, glassware and fogged photographic plates, thin worn hands resting on the pages, cool northern light.',
  'marie-curie-8':
    'A bright institute laboratory where young women in white coats work with electrometers and radium apparatus, a portrait of their founder on the wall, 1930s.',

  // Winston Churchill
  'winston-churchill-1':
    'A small boy arranging long rows of lead soldiers on the floor of a vast English baroque palace room, tall windows, a distant nurse in the doorway, 1880s.',
  'winston-churchill-2':
    'A politician in a frock coat studying naval charts with admirals in an Admiralty room, models of dreadnoughts on a side table and a wall map of a narrow strait, gaslight, 1915.',
  'winston-churchill-3':
    'An underground map room beneath wartime London: officers moving markers across a great wall chart while a stout figure in a boiler suit watches, telephones and low lamplight, 1940.',
  'winston-churchill-4':
    'Three Allied leaders seated in wicker chairs before a colonnaded palace for a photograph, aides and flags ranged behind them, cold Crimean light, 1945.',
  'winston-churchill-5':
    'An elderly statesman speaking from a podium in an American college hall, heavy curtains behind and a wall map of a divided Europe, flashbulbs and press benches, 1946.',
  'winston-churchill-6':
    'An old prime minister at the cabinet table in a panelled Downing Street room, red despatch boxes and cigar smoke, weary post-war London beyond the window, 1951.',
  'winston-churchill-7':
    'A writers study at night: a standing desk stacked with manuscript pages, a whisky glass and a cigar in a heavy ashtray, bookshelves and a green-shaded lamp.',
  'winston-churchill-8':
    'A river funeral procession: a coffin on a launch passing London dockside cranes that dip in salute, grey Thames water, silent crowds on the embankment, 1965.',

  // Martin Luther King Jr.
  'martin-luther-king-jr-1':
    'A hot southern American street in the 1930s: two drinking fountains side by side, one scrubbed and one battered, a Black family walking past shuttered brick storefronts, harsh afternoon light.',
  'martin-luther-king-jr-2':
    'A young Black minister preaching from the pulpit of a red-brick Baptist church in Alabama, a congregation in Sunday hats listening, warm wooden interior and coloured window light, 1954.',
  'martin-luther-king-jr-3':
    'Black residents walking to work along an Alabama roadside at dawn while an empty city bus passes them, winter coats and lunch pails, long cold shadows, 1956.',
  'martin-luther-king-jr-4':
    'Young Black and white students sitting calmly at a segregated lunch counter while a hostile crowd presses in behind them, chrome stools and glass pie cases, tense fluorescent light, 1960.',
  'martin-luther-king-jr-5':
    'An enormous crowd of Black and white Americans in summer clothes filling the length of a reflecting pool between a white marble memorial and a distant obelisk, a speaker small on the memorial steps, green trees and August heat haze, full colour, Washington 1963.',
  'martin-luther-king-jr-6':
    'A young Black laureate receiving a medal in a grand Scandinavian civic hall, dignitaries in evening dress applauding, chandeliers and cold northern light, Oslo 1964.',
  'martin-luther-king-jr-7':
    'Black American sanitation workers in dark coats marching in silent ranks down a rain-wet Memphis street carrying blank white placards, olive-green National Guard jeeps at the corner, warm brown brick and grey-green spring light, full colour, 1968.',
  'martin-luther-king-jr-8':
    'A candlelight vigil of thousands of Black and white Americans filling a night street beneath a motel balcony, a wreath on the railing above, faces warmly lit by small flames, sorrow and resolve, full colour, April 1968.',

  // ── Hedendaags ──────────────────────────────────────────────────────────────────────────────

  // Steve Jobs
  'steve-jobs-1':
    'A boy and his father at a workbench in a suburban Californian garage taking apart a radio, tract houses and orange trees beyond the open door, warm afternoon light, 1960s.',
  'steve-jobs-2':
    'Two young men soldering circuit boards on a workbench in a cluttered suburban garage, a wooden-cased computer, cardboard boxes and a bicycle against the wall, warm lamplight, 1976.',
  'steve-jobs-3':
    'An open-plan Californian office of the early 1980s: young engineers gathered around a beige desktop computer, pinboards and prototypes, a founder gesturing intently, bright daylight.',
  'steve-jobs-4':
    'A founder alone in a large empty new office at dusk, one desk and a lamp, drawings of a black cube computer pinned to the wall, floor-to-ceiling windows over a Silicon Valley evening.',
  'steve-jobs-5':
    'A packed auditorium in 1997 where a lean man in jeans presents a translucent coloured all-in-one computer on a spotlit pedestal, deep blue stage light, cheering crowd.',
  'steve-jobs-6':
    'A darkened conference stage in 2007: a lone figure in a black turtleneck holding up a small glass-fronted phone, an enormous screen glowing behind, rapt audience in silhouette.',
  'steve-jobs-7':
    'A white industrial design studio: aluminium and glass prototypes lined along a long table, foam models and calipers, designers in quiet discussion, soft even daylight.',
  'steve-jobs-8':
    'A glass-walled flagship store at night with flowers, candles and folded notes left on the pavement outside, passers-by pausing, city lights reflected in the glass, 2011.',

  // Malala Yousafzai
  'malala-yousafzai-1':
    'Girls in blue school uniforms and white headscarves walking home along a river road in a green Himalayan valley, apricot orchards and snow peaks beyond, northern Pakistan, warm afternoon light.',
  'malala-yousafzai-2':
    'An empty village classroom with overturned benches and a wiped blackboard, dust hanging in the light from a broken window, armed figures on the road outside, cold morning, Swat 2008.',
  'malala-yousafzai-3':
    'A Pashtun schoolgirl in a headscarf writing in a notebook by lamplight in a small room at night, a shawl around her shoulders, shuttered window and dark Pakistani mountains beyond, curfew quiet.',
  'malala-yousafzai-4':
    'A hospital corridor where an anxious Pakistani family in shalwar kameez waits on plastic chairs outside a curtained room, medical staff passing quickly, fluorescent light and long shadows, 2012, tense and quiet.',
  'malala-yousafzai-5':
    'A young Pashtun woman in a pink headscarf and shawl speaking from a tall wooden podium to a great international assembly hall of delegates, translation booths and ranked flags, cool institutional light, 2013.',
  'malala-yousafzai-6':
    'A Pakistani teenage girl in a headscarf holding a gold medal in a grand Scandinavian hall of pale marble and white flowers, a full audience applauding, Oslo in December.',
  'malala-yousafzai-7':
    'Open-air classrooms in three different lands seen together — girls with slates beneath a tree, in a canvas tent school, in a bare concrete schoolroom — bright optimistic daylight.',
  'malala-yousafzai-8':
    'A young woman in a headscarf walking through an ancient English university quadrangle with books under her arm, honey-coloured stone and leaning bicycles, autumn light, Oxford.',

  // Nelson Mandela
  'nelson-mandela-1':
    'A young Xhosa boy herding cattle across the rolling green hills of the Transkei, round thatched huts and a winding river below, immense South African sky, 1920s.',
  'nelson-mandela-2':
    'A crowded township meeting hall in 1950s Johannesburg, men in suits addressing a packed room, identity passbooks on the table, mine headgear beyond the window, smoky lamplight.',
  'nelson-mandela-3':
    'A clandestine night meeting in a suburban farmhouse: maps and papers spread on a kitchen table under a shaded lamp, men in shirtsleeves, headlights sweeping the curtains, 1963.',
  'nelson-mandela-4':
    'Black South African prisoners in shorts and rough shirts swinging hammers and picks at a face of white limestone in a blinding quarry on a windswept island, uniformed white warders watching from the rim, glare and dust, 1960s.',
  'nelson-mandela-5':
    'A narrow prison cell with a folded blanket on the concrete floor, a small barred window of blue sky, a stack of law books and a candle stub, worn walls.',
  'nelson-mandela-6':
    'An elderly Black South African man in a grey suit walking out through prison gates hand in hand with his Black wife into a vast cheering crowd and press cameras, raised fists, bright Cape summer light, February 1990.',
  'nelson-mandela-7':
    'An immense queue of Black South African voters of every age winding across open veld toward a rural polling station, folding tables and ballot boxes, patient and joyful, April 1994.',
  'nelson-mandela-8':
    'A bronze statue of an elderly Black South African statesman with a raised fist standing on a hilltop above the rolling Eastern Cape hills at sunset, long grass and a wide burning sky.',

  // --- Franse Revolutie (2026-12-07, pilot "boek"): stijl C (zie STIJL_C), alleen deze ids. ---
  // Geen bloed of gore bij de executie en de Terreur: de prompts tonen de menigte, niet het dode.
  'french-revolution-1':
    'Hungry Parisian women and children queueing outside a bakery in a narrow street of 1780s Paris, empty baskets, a pale baker shaking his head in the doorway, while a gilded carriage with powdered nobles passes at the end of the street, early morning light.',
  'french-revolution-2':
    'The Bastille fortress in Paris on 14 July 1789, a massive grey medieval stone fortress with eight round towers joined by high straight walls and a moat with a drawbridge, no spires and no domes, a crowd of Parisians in everyday clothes and soldiers in blue coats attacking with muskets and one cannon, clouds of gunpowder smoke.',
  'french-revolution-3':
    'A great crowd of Parisian market women in aprons and bonnets marching in the rain along a muddy road toward the long palace of Versailles, carrying pikes, kitchen tools and a cannon, national guardsmen following behind, grey October sky, 1789.',
  'french-revolution-4':
    'A heavy dark travelling carriage speeding along a country road at night in June 1791, lantern light on the horses, a village innkeeper in a nightcap staring at the carriage window while villagers hurry out with torches, tense and quiet.',
  'french-revolution-5':
    'Place de la Revolution in Paris on a cold foggy morning of 21 January 1793, wide view across the square: a tall wooden scaffold with a guillotine in the centre, dense rows of soldiers in blue coats and bicorne hats with bayonets around it, a large crowd of Parisians in 1793 clothing with tricorne hats, bicornes and red Phrygian caps, on the far north side two identical grand stone palace buildings with tall rows of columns (the Hotel de la Marine) flanking a street, in the middle of the square an empty stone pedestal where an equestrian statue once stood, cold winter mist over everything, solemn and restrained, nothing graphic, no obelisk, no Eiffel Tower, no London, no modern buildings.',
  'french-revolution-6':
    'A wooden cart rolling slowly through a silent Paris street lined with citizens in red liberty caps and tricolour cockades, the passengers sitting with bowed heads, tricolour flags on the buildings, heavy overcast sky, ominous mood, nothing graphic.',
  'french-revolution-7':
    'The hall of the National Convention in Paris in July 1794, deputies in dark coats on their feet shouting and pointing at a slim man in a powdered wig and pale green coat standing at the speaker tribune, candlelight, a dramatic confrontation.',
  'french-revolution-8':
    'A young general in a dark blue uniform with gold embroidery and a bicorne hat standing in a doorway of a palace hall at Saint-Cloud in November 1799, grenadiers with fixed bayonets behind him, startled deputies in long red robes drawing back.',
  'robespierre':
    'Full figure portrait of Maximilien Robespierre, a slender man in his thirties with powdered hair, a pale sea-green coat, white cravat and spectacles pushed up on his forehead, holding a sheaf of papers, standing in the middle of a plain Paris interior of 1793, figure centred.',
  // --- De Oudheid als events (2026-12-07, blok B): stijl C, periode, plaats en kleding in elke prompt. ---
  'rome-rise-9':
    'Hannibal\'s Carthaginian army with grey war elephants crossing a snowy Alpine pass in autumn 218 BC, North African and Iberian soldiers in bronze helmets, wool tunics, cloaks and round shields, exhausted men and horses on a narrow mountain track, steep snow-covered mountains, cold clear light.',
  'rome-rise-10':
    'A Roman gladiator school at Capua in 73 BC, gladiators in plain tunics armed with kitchen knives and cooking spits breaking out through a wooden gate of a stone courtyard, guards in Roman tunics falling back, terracotta roofs and Italian hills behind, tense escape, nothing graphic.',
  'rome-rise-11':
    'Julius Caesar on horseback in a red military cloak and bronze cuirass at the edge of the small Rubicon river in northern Italy, January 49 BC, a column of Roman legionaries in red tunics, iron helmets and large rectangular shields halting behind him on a muddy bank, cold dawn mist, legion standards with eagles.',
  'rome-rise-12':
    'Augustus as a man of about thirty-five in a white toga with a laurel wreath standing on a marble platform in the Roman Forum in 27 BC, senators in white togas with purple stripes applauding around him, marble temples with columns behind, golden afternoon light.',
  'the-pyramids-1':
    'The Step Pyramid of Djoser at Saqqara in Egypt around 2650 BC, brand new with polished white limestone and six huge stepped tiers, surrounded by a limestone enclosure wall with fluted columns, workers in white linen kilts with shaved heads carrying stone blocks on wooden sledges, desert sand and blue sky.',
  'the-pyramids-2':
    'The Great Pyramid of Khufu at Giza in Egypt around 2560 BC, newly finished with smooth bright white limestone casing and a gleaming capstone, two smaller pyramids beside it, green Nile valley fields in the distance, small figures in white linen kilts, hot clear sky.',
  'the-pyramids-3':
    'Egyptian pyramid builders at Giza around 2560 BC: shaven-headed workers in white linen kilts dragging a huge limestone block on a wooden sledge up a mud-brick ramp, a man pouring water on the sand ahead of the sledge, overseers, baskets of bread and beer jars, the half-built pyramid behind them.',
  'the-pyramids-4':
    'The Great Sphinx and the Giza pyramids at dawn in Egypt around 2500 BC, the Sphinx freshly carved with a painted red face and royal headdress, priests in white linen kilts and leopard-skin capes carrying offerings along a stone causeway toward a pyramid, warm golden light.',
  'the-pyramids-5':
    'A dry dusty Egyptian valley around 2200 BC, a worn Old Kingdom pyramid with cracked casing in the distance, thin villagers in simple linen kilts with empty grain baskets and a few cattle, a cracked dry riverbed, a scribe watching, vultures overhead, faded sad colours.',
  'the-pyramids-6':
    'Howard Carter in November 1922 holding a candle to a small hole in a sealed doorway at the bottom of a freshly cleared stone stairway in the Valley of the Kings in Egypt, gold gleaming inside, Carter in a tweed suit and Egyptian workers in white galabiyas behind him, rocky desert cliffs, golden light.',
  'the-pyramids-7':
    'Alexandria in Egypt around 250 BC under the Ptolemies: the tall white Pharos lighthouse on its harbour island, Greek-style marble colonnades, ships with square sails, Greek and Egyptian merchants in tunics and linen robes on a busy quay, blue Mediterranean.',
  'the-pyramids-8':
    'Cleopatra VII in 31 BC, a young woman in a white linen Greek-style gown with a small gold diadem (a tiny cobra ornament on the brow, no real snakes anywhere), standing at the stern of a golden royal barge on the Nile at dusk, attendants in Egyptian linen, ancient Greek and Egyptian temples with columns and the tall white Pharos lighthouse behind (no minarets, no domes, no medieval or modern buildings), regal and calm.',
  'rise-of-greece-1':
    'The Battle of Marathon in 490 BC: Greek hoplites in bronze helmets with crests, bronze breastplates, round shields and long spears charging at a run across a coastal plain toward a Persian army in patterned trousers, tunics and soft caps with wicker shields, ships on the beach behind, dust, clear morning, nothing graphic.',
  'rise-of-greece-2':
    'The narrow pass of Thermopylae in 480 BC between a steep mountain and the sea: Spartan hoplites in red cloaks, bronze crested helmets and round bronze shields standing shoulder to shoulder in a tight line facing a vast Persian army, spears raised, nothing graphic.',
  'rise-of-greece-3':
    'The naval battle of Salamis in 480 BC: Greek triremes with three rows of oars and bronze rams driving into crowded Persian ships in a narrow strait between rocky islands, King Xerxes seated on a golden throne on a distant hillside watching, clear morning sky, nothing graphic.',
  'rise-of-greece-4':
    'Athens in its golden age around 440 BC: the Parthenon freshly built on the Acropolis with painted marble sculptures, citizens in white himations and chitons in the agora below, Pericles in a crested helmet speaking to them, olive trees, blue sky.',
  'rise-of-greece-5':
    'Athens during the plague of 430 BC: quiet empty streets below the Acropolis, citizens in chitons and himations carrying a covered stretcher, in the distance a Spartan camp with red cloaks and bronze helmets beyond the city walls, smoke from burned fields, solemn grey light, nothing graphic.',
  'rise-of-greece-6':
    'The trial of Socrates in Athens in 399 BC: an elderly bald man with a snub nose and thick beard in a plain himation speaking calmly to hundreds of Athenian jurors seated on wooden benches in an open-air court, a water clock beside him, a young Plato and friends watching, marble colonnades.',
  'rise-of-greece-7':
    'Philip II of Macedon around 338 BC, a bearded king with one eye in a bronze Macedonian helmet and red cloak on a horse, behind him a dense Macedonian phalanx with very long sarissa spears like a forest of pikes, a young Alexander beside him, dry hills of Chaeronea in Boeotia.',
  'rise-of-greece-8':
    'Alexander the Great at Persepolis in 330 BC: a young clean-shaven Macedonian king with wavy hair in a bronze cuirass and purple cloak standing before the grand stairway and tall stone columns of the Persian palace with a winged-bull gate, Macedonian soldiers in bronze helmets and tunics around him, torches and smoke rising, gold dusk light.',
  'kalinga-war-1':
    'The Mauryan court at Pataliputra around 300 BC: Chandragupta Maurya seated on a throne in a wooden palace hall with carved pillars, a thin scholar in a white dhoti beside him, courtiers in dhotis and turbans with jewellery, Indian war elephants waiting outside, warm colours.',
  'kalinga-war-2':
    'The coast of Kalinga in eastern India around 270 BC: a prosperous port with wooden sailing ships loaded with goods, merchants in white dhotis and turbans, sailors, palm trees, a stone-walled town at a river mouth, green hills and the Bay of Bengal.',
  'kalinga-war-3':
    'The Kalinga war around 261 BC: a Mauryan army of war elephants, foot soldiers with bows and spears in dhotis and turbans, charging a defending Kalinga army on a river plain below low hills, dust, red banners, restrained, nothing graphic.',
  'kalinga-war-4':
    'Emperor Ashoka around 255 BC, a middle-aged man in a white dhoti with a simple turban and gold ornaments, standing beside a freshly carved stone pillar with inscribed writing and a lion capital, a Buddhist monk in saffron robes beside him, villagers reading, trees and a well at a roadside, peaceful morning light.',
  'kalinga-war-5':
    'An overgrown ancient Indian stone pillar with weathered inscriptions in a forest in the year 1837, a British scholar in a frock coat with a notebook and Indian assistants in white copying the characters, soft green light, ruins in the background.',
  'great-wall-of-china-1':
    'China in 221 BC, the Qin First Emperor Ying Zheng in a black robe and a flat-topped crown with hanging jade bead strings, seated before a map of seven kingdoms spread on a table, generals in black armour kneeling, bronze weapons and bamboo scrolls, dark red and black palette, bare plain stone walls, no banners, no hanging scrolls, no signs, no writing, no calligraphy, no characters anywhere.',
  'great-wall-of-china-2':
    'Qin dynasty builders around 215 BC building a defensive wall of rammed earth across steep northern hills: workers in rough hemp tunics pounding earth between wooden boards with wooden rammers, soldiers in dark armour supervising, carts, an earthen watchtower, dry brown mountains and the steppe beyond.',
  'great-wall-of-china-3':
    'A long line of conscripts in rough brown hemp tunics and straw hats hauling stones up a mountain slope on ropes in northern China around 210 BC under the eyes of Qin soldiers in black lamellar armour, a woman at the foot of the hill holding a bundle of clothes, grey cold sky, nothing graphic.',
  'great-wall-of-china-4':
    'Han dynasty frontier around 100 BC: a rammed-earth wall and beacon tower in the Gobi desert near Dunhuang, soldiers in red-brown tunics with lamellar armour and halberds on guard, a camel caravan of Silk Road merchants in long robes passing through a gate, sand and blue sky.',
  'great-wall-of-china-5':
    'The Great Wall of China in the Ming dynasty around 1600: a grey brick and stone wall with crenellated battlements and square watchtowers climbing over steep green mountain ridges in autumn, Ming soldiers in red coats and iron helmets with banners on top, a signal fire smoke, misty sunrise.',

  // Middeleeuwen als events (2026-12-07), stijl C
  'charlemagnes-empire-1':
    'Two young Frankish kings in fur-trimmed cloaks and simple crowns standing before a timber royal hall in the 8th century, nobles with long moustaches and round shields gathered around them, rolling green countryside, Carolingian era 768 AD.',
  'charlemagnes-empire-2':
    'Frankish cavalry in mail shirts and simple conical helmets with round shields riding in a long column through a narrow wooded Pyrenean mountain pass in autumn, banners flying, rocky slopes, no castles, 8th century.',
  'charlemagnes-empire-3':
    'A king in a long tunic kneeling before an altar in a vast Roman basilica while a pope in a gold cope places a crown on his head, candlelit mosaics, a crowd of Frankish nobles and Roman clergy watching, Christmas morning, 800 AD.',
  'charlemagnes-empire-4':
    'A bright scriptorium in a Carolingian palace, monks in brown robes copying manuscripts with quill pens at sloped desks, a tall scholar presenting a book to a bearded king in a simple tunic, arched stone windows, 800 AD.',
  'charlemagnes-empire-5':
    'A solemn funeral procession of clergy with crosses and lanterns carrying a body into a round stone palace chapel with a dome and bronze doors in winter snow, mourning nobles, Aachen, January 814.',
  'battle-of-hastings-1':
    'An old pale king lying on a canopied bed in a timber and stone royal hall at Westminster, a tall nobleman in a red cloak kneeling at his side, bishops and nobles standing in the shadows, candles, January 1066, Anglo-Saxon England.',
  'battle-of-hastings-2':
    'A fleet of Viking longships with striped sails and dragon prows landing on an English riverbank under a grey sky, warriors with round shields wading ashore, a green plain and a distant town, September 1066.',
  'battle-of-hastings-3':
    'A Norman invasion camp on a flat English shingle beach, men raising a simple wooden palisade fort with a small wooden tower on an earth mound, 11th century Norman soldiers in knee-length mail hauberks, conical nasal helmets and kite-shaped shields, no plate armour, wooden clinker-built ships with a single square sail drawn up on the shore, a papal banner on a lance, grey autumn morning, 1066.',
  'battle-of-hastings-4':
    'The Battle of Hastings in 1066: on a grassy ridge a dense wall of English housecarls with large round and kite shields and long two-handed axes, Norman horsemen in knee-length mail hauberks and conical nasal helmets with kite shields charging uphill, a dragon banner of Wessex, arrows in the air, dust, 11th century armour only, no plate armour, no gore.',
  'battle-of-hastings-5':
    'A simple early Norman motte-and-bailey castle: a small steep earth mound topped by a square wooden tower and a wooden palisade, English labourers digging a ditch and carrying timber under the watch of Norman soldiers in mail hauberks, a thatched wattle-and-daub village below, misty morning, 1067, no stone walls.',
  'the-crusades-1':
    'A pope in red and gold robes speaking from a raised wooden platform in an open field before a huge crowd of knights, peasants and clergy, many raising their hands, banners and tents, a cathedral town behind, late November 1095.',
  'the-crusades-2':
    'Crusader soldiers in mail with cross-marked surcoats and a wooden siege tower rolled against the stone walls of Jerusalem, a golden domed shrine visible inside the walls, defenders on the ramparts, dust and summer sun, July 1099.',
  'the-crusades-3':
    'A dry rocky hilltop with twin peaks in the Galilee under a blazing sun, exhausted crusader knights in mail resting on the slope, a vast Muslim army of horse archers in turbans surrounding them on the plain, smoke from burning scrub, 1187.',
  'the-crusades-4':
    'A medieval siege of the coastal city of Acre, crusader tents and siege engines in front of high sea walls, ships in the harbour, a tall bearded king in a red surcoat with golden lions directing his men, sun-bleached beach, 1191.',
  'the-crusades-5':
    'The fall of Acre in 1291: Mamluk soldiers with banners and wooden siege engines assaulting the walls of a crusader harbour fortress, small single-masted medieval galleys and round cog ships with one square sail leaving the port, smoke rising from the towers, golden sunset over the Mediterranean.',
  'the-mongol-empire-1':
    'A young boy in a sheepskin coat with a small bow standing before a round white felt yurt (ger) with a domed roof, a smoke hole and a painted wooden door, on a vast windswept grassland, a mother and small children beside a cooking fire, herds of horses, distant mountains, 12th century Mongolia.',
  'the-mongol-empire-2':
    'Mongol horse archers in lamellar armour and fur-trimmed caps riding at full gallop across a green steppe, drawing composite bows, spare horses running alongside, standards with yak-tail tufts, dust and big sky.',
  'the-mongol-empire-3':
    'A great walled Central Asian city with blue-tiled domes and minarets besieged by Mongol cavalry, catapults hurling stones, smoke over the walls, a Mongol commander on a hill watching, 1220.',
  'the-mongol-empire-4':
    'A Mongol army of horse archers in fur-trimmed caps and lamellar armour crossing a frozen river in a snowy Russian landscape, shaggy steppe ponies, a burning wooden stockade town with log walls and small wooden churches in the distance, 13th century, winter 1237.',
  'the-mongol-empire-5':
    'A busy caravan route through a Central Asian oasis town, camels laden with silk bales and spices, merchants in various robes, a Mongol officer inspecting a travel tablet, mud-brick towers and a bazaar, warm afternoon light, 13th century.',
  'malis-golden-age-1':
    'A West African warrior king with a bow and quiver standing on a rocky ridge above the Niger River floodplain at dawn, warriors in cotton tunics with spears and shields gathered behind him, savanna trees and red earth, 13th century.',
  'malis-golden-age-2':
    'A long camel caravan crossing golden Saharan dunes toward a distant oasis, camels loaded with large slabs of rock salt, drivers in indigo-blue robes and turbans walking beside them, hot haze, 14th century.',
  'malis-golden-age-3':
    'A magnificent West African ruler in white and gold robes on a horse at the head of a huge procession crossing the desert, hundreds of attendants carrying gold staves, camels loaded with chests, red banners, distant pyramids of Giza, 1324.',
  'malis-golden-age-4':
    'The mud-brick Great Mosque of Timbuktu with wooden beams projecting from its tall earthen walls, scholars in white robes and turbans reading manuscripts in the courtyard, traders and camels in the sandy street, warm golden light, 14th century.',
  'malis-golden-age-5':
    'A traveller in a turban on a camel arriving at a royal court in a West African capital, a seated king under a large canopy with gold-ornamented guards holding spears, thatched and mud-brick buildings, ceremonial drums, 1352.',
  'hundred-years-war-1':
    'A medieval English king in a crown and a blue-and-gold surcoat with lilies and lions standing before French nobles in a stone hall, a map table and a sealed charter between them, banners of England and France, candlelight, 1337.',
  'hundred-years-war-2':
    'English longbowmen in a line on a rainy field loosing a dense cloud of arrows at charging French knights in plate and mail with bright heraldic surcoats, Genoese crossbowmen falling back in disarray, muddy ground, banners, 1346.',
  'hundred-years-war-3':
    'A muddy field between two woods under a grey autumn sky, exhausted English archers with wooden stakes and longbows in front of a small army, a heavy mass of French knights in plate armour struggling through the churned mud, banners, 1415.',
  'hundred-years-war-4':
    'A young woman in plain white plate armour on horseback with a white standard, riding at the head of French soldiers past the walls of a besieged city on the Loire, townspeople cheering from the gates, English wooden forts in the background, spring 1429.',
  'hundred-years-war-5':
    'French artillery of the 1450s: short bronze bombards and cannon mounted on heavy wooden beds behind earthen ramparts and wooden stakes, firing at a fortified camp, gunners in padded jackets and sallet helmets, gun smoke, banners with fleurs-de-lis, a river, summer afternoon, Castillon 1453, no spoked-wheel field guns.',
  'the-printing-press-1':
    'A medieval monastery scriptorium, a monk in a brown habit copying a large manuscript with a quill at a sloped desk by a window, shelves of chained books, inkwells and parchment, soft light, 15th century.',
  'the-printing-press-2':
    'Inside the cramped 15th century workshop of a goldsmith turned printer in Mainz, a craftsman in a leather apron at a wooden bench carefully holding a small hand type mould and tiny cast metal letters, small wooden type cases with compartments, a simple wooden screw press with a long lever in the background, warm firelight, no modern machinery.',
  'the-printing-press-3':
    'A drawn illustration of a heavy 15th century printed Bible lying open on a wooden lectern in a workshop, two dense columns of black gothic blackletter text with a hand-painted red and blue initial letter and a gilded border, a printer in a leather apron admiring a freshly printed sheet beside it, sheets hung to dry on lines, flat illustrated book plate look, not a photograph.',
  'the-printing-press-4':
    'A busy late 15th century print shop: in the centre a big wooden screw press with a long lever bar and a pressman pulling the lever, compositors picking type from wooden cases, apprentices hanging printed sheets to dry, stacks of paper, arched windows, warm light, 1490.',

  // Vroegmoderne tijd als events (2026-12-07), stijl C
  'the-renaissance-1':
    'A bustling street in 15th century Florence, narrow stone palazzo facades with rusticated stone and arched windows, merchants in long red and green robes and caps counting coins at a banker\'s table in the open, bales of cloth, a church with a striped marble front in the background, warm sunlight, Italian 1430s. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-renaissance-2':
    'The construction of the great octagonal brick dome of Florence cathedral in 1430: workers in tunics and caps on wooden scaffolds high up on the herringbone brick ring, a large wooden hoist with ropes and a wheel lifting stone blocks, the red tile roofs of 15th century Florence far below, blue sky, no cranes of iron. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-renaissance-3':
    'A 15th century Italian scholar in a long dark robe and a soft cap sitting at a desk in a vaulted library in Florence, reading an open manuscript by candlelight, shelves of codex books, a second scholar showing him a scroll, a globe and quills, no printing press, warm gold tones. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-renaissance-4':
    'A painter in a paint-stained smock lying back on a high wooden scaffold painting a huge vaulted chapel ceiling with large biblical fresco figures in warm colours, assistants below mixing plaster and pigments, tall ladders, oil lamps, high arched windows, 1510, no modern tools. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-renaissance-5':
    'Rome in May 1527 during the sack: imperial soldiers in slashed doublets and plumed hats with pikes and arquebuses running through a narrow street between old brick and stone houses, smoke rising from burning roofs, scattered books and paintings on the ground, citizens fleeing, a medieval basilica with a flat timber roof and a bell tower in the background, no domes, no cranes, no scaffolding, no machines, no 19th century weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'columbus-americas-1':
    'A late 15th century Spanish royal audience hall: a king in a dark velvet doublet and a queen in a brocade gown seated on a dais at the Alhambra-style court in 1492, a weathered Genoese sailor in a plain brown cloak showing a hand-drawn parchment sea chart with a sphere globe on a table, courtiers and clerics in red and black watching, Moorish arches, candlelight. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'columbus-americas-2':
    'Three small late 15th century Spanish ships under sail on an open ocean at sunset: a broad round-hulled carrack with three masts and a red cross on its square mainsail, and two slim caravels with triangular lateen sails, painted wooden hulls, a crew in simple shirts and caps on deck with a compass and a lantern, waves, no steam, no iron. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'columbus-americas-3':
    'A Caribbean island beach in 1492: Taíno villagers with brown skin, bare-chested, in cotton skirts and simple gold nose ornaments, welcoming bearded Spanish sailors in plain shirts, tunics and caps who step from a small rowboat carrying a banner with a cross, round thatched huts and palm trees, a canoe dug from a single log, turquoise sea, calm and respectful. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'columbus-americas-4':
    'A tropical Spanish colonial settlement on Hispaniola around 1500: simple thatched and timber houses and a small wooden church around a muddy square, a bearded Spanish governor in a plain dark doublet standing in front of a group of soldiers in simple caps and padded jackets with crossbows and arquebuses, chained prisoners being led away, palm trees, humid light. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'columbus-americas-5':
    'A 16th century harbour scene in Seville: a Spanish merchant ship with square sails unloading barrels, sacks of maize, potatoes and tomatoes, and a caged parrot on a stone quay, dockworkers in caps and tunics, merchants checking ledgers, clerks in dark coats, a stone tower by the river, warm morning light, early 1500s, no steamers. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-reformation-1':
    'Early 16th century German market square before a church: a Dominican friar in a black and white habit standing on a wooden cart and holding up a paper certificate while townspeople in plain wool clothes, caps and aprons listen and some hand over coins into a large iron-bound wooden chest, half-timbered houses, a cathedral in the background, overcast sky, 1517. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-reformation-2':
    'A bare 16th century monk\'s study in Wittenberg: a young tonsured Augustinian monk in a black habit sitting at a wooden desk by a small leaded window, writing with a quill by candlelight, stacked books and papers, a mug, a small wooden crucifix on the wall, an early printing workshop sheet pinned up, thoughtful mood, 1517. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-reformation-3':
    'The Diet of Worms in April 1521: a great vaulted imperial hall with a young emperor in a dark velvet gown and a small crown on a raised throne, princes and bishops in red and fur-trimmed robes on both sides, a monk in a plain black habit standing alone in the middle before a table piled with books, daylight from tall windows, tense mood. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'the-reformation-4':
    'A 16th century Swiss town church interior after reform: plain whitewashed walls, a tall wooden pulpit with a preacher in a black gown and a black flat hat holding an open book, men in plain dark coats and hats sitting on wooden benches listening, women in white caps, a simple wooden communion table, a worker carrying a painted wooden statue out of the door, daylight, Zurich, no microphone, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'the-reformation-5':
    'Mid 16th century Augsburg in 1555: a hall of the imperial diet with princes and envoys in dark fur-trimmed robes and caps seated around a long table signing a parchment treaty with quill pens and wax seals, clerics in red and black among them, a tall tiled stove, daylight through leaded windows, solemn mood. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'fall-of-the-aztec-empire-1':
    'The Aztec capital Tenochtitlan around 1500 seen from a long straight stone causeway: low flat-roofed whitewashed houses, no tiled roofs, a great stepped temple pyramid with two shrines on top painted red and blue, only dugout canoes poled by men on the canals and lake, floating garden plots with flowers, snow-capped volcanoes behind, warm light, no sails, no ships, no European-looking buildings. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'fall-of-the-aztec-empire-2':
    'Spring 1519 Gulf coast of Mexico: two broad round-hulled wooden Spanish carracks with three masts and square sails marked with a red cross anchored offshore, a rowing boat landing bearded Spanish soldiers in steel helmets and breastplates and a few horses on a tropical beach, a young woman in a long white embroidered dress standing beside the commander as interpreter, local people in cotton cloaks watching, palm trees, no longships. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'fall-of-the-aztec-empire-3':
    'November 1519 on a stone causeway entering Tenochtitlan: the Aztec ruler in a feathered headdress of green quetzal plumes and a cotton cloak, carried on a litter by nobles under a feather canopy, meeting bearded Spanish soldiers in steel helmets and a commander on foot, the lake and white temple city beyond, Tlaxcalan allies with feathered shields and obsidian-edged clubs behind the Spaniards, a crowd on canoes. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'fall-of-the-aztec-empire-4':
    'Night of 30 June 1520 on the Tlacopan causeway of Tenochtitlan: Spanish soldiers in steel helmets and breastplates and Tlaxcalan allies fleeing along a narrow stone causeway with a gap where a wooden bridge has been removed, hundreds of Aztec warriors in cotton armour with feathered shields and obsidian clubs attacking from canoes on both sides of the lake, torches, rain, chaos, no gore. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'fall-of-the-aztec-empire-5':
    'Siege of Tenochtitlan in 1521: small Spanish single-masted sailing boats (brigantines) with a square sail and cannon on a lake fighting crowds of dugout canoes full of indigenous warriors with feathered shields, in the background a stepped Aztec temple pyramid with twin shrines burning with grey smoke, flat-roofed white houses, no smooth Egyptian pyramids, no longships. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'ottoman-golden-age-1':
    'Istanbul in the early 1500s seen from the Golden Horn: the great domed church-turned-mosque Hagia Sophia with four slender minarets, wooden ships with lateen sails and galleys with oars in the harbour, red-tiled houses climbing the hills, a palace with domes on the headland, merchants in turbans and long robes on the quay, warm light, no modern buildings. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'ottoman-golden-age-2':
    'Battle of Mohacs, 29 August 1526: on the left Ottoman janissaries in tall white felt caps with matchlock muskets in tight ranks, Ottoman bronze cannon firing and sipahi cavalry in colourful caftans and turbans with plain red banners with a gold crescent and horsetail standards, on the right Hungarian knights in plate armour with red and white striped banners charging, a golden-domed sultan\'s tent on a hill, gun smoke, flat plain, no blue flags, no 19th century weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'ottoman-golden-age-3':
    'A sultan\'s divan council chamber in the Topkapi Palace around 1540: a domed hall with blue and white tiles, viziers in tall white turbans and long silk robes sitting on low cushions along the walls, a scribe with a scroll and reed pen, a small gilded grille window high on the wall from which the sultan listens, a petitioner kneeling, calm light, painted edge to edge as a full-bleed scene with no frame, no border and no margin. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'ottoman-golden-age-4':
    'The interior of the Suleymaniye Mosque in Istanbul in the 1550s: a vast central dome supported by half domes and four giant pillars, hundreds of small arched windows letting golden light into the hall, hanging oil lamps on chains, a carpeted floor with worshippers in long robes and turbans kneeling in rows far below, geometric tilework, no human figures in the front, serene. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'ottoman-golden-age-5':
    'Autumn 1566 Ottoman army camp outside the Hungarian fortress of Szigetvar: a large silk tent with a golden finial and horsetail standards, janissaries in tall white felt hats and sipahi cavalry in caftans around campfires, a wooden fortress and marsh in the distance with gun smoke, an old sultan\'s tent door with guards, grey evening sky, no 19th century weapons. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'england-breaks-with-rome-1':
    'A young tall Tudor king in a red and gold doublet with a feathered flat velvet cap and a short beard, standing in a stone great hall of an English palace beside his queen in a dark gown with a gable hood, a small girl in a green dress, Tudor rose banners and tapestries on the walls, a long oak table, 1520s, warm candlelight. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'england-breaks-with-rome-2':
    'A 1520s English royal court scene: a young dark-haired woman in a French hood and a dark velvet gown with a pearl B-shaped pendant dancing near a seated king in a feathered cap, courtiers in rich doublets and gowns watching along stone walls, a cardinal in red robes and a red hat standing frowning at the side, musicians with lutes, warm candlelight. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'england-breaks-with-rome-3':
    '1534 England: a king in a velvet doublet and fur-trimmed gown seated on a throne in a parliament hall with Gothic windows, lords in scarlet robes and bishops in white and black lining both sides, a clerk reading from a long parchment roll, the new archbishop in a plain black cap, banners with the Tudor rose, daylight, solemn. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'england-breaks-with-rome-4':
    '1536 England: royal commissioners in dark coats on horseback with scrolls arriving at a large ruined-looking stone abbey with a Gothic church and cloister, Benedictine monks in black habits standing at the gate, villagers watching, carts being loaded with candlesticks and lead, grey sky, Tudor period, no modern clothing. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'england-breaks-with-rome-5':
    'January 1547 England: a procession of nobles and officials in black mourning cloaks and caps carrying a coffin draped in black velvet with a gold crown and a carved wooden royal effigy on top through a snowy courtyard of a Tudor palace with red brick towers, a pale boy in white and gold behind it, candle lanterns, grey winter dusk. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'scientific-revolution-1':
    'A 16th century astronomer-priest in a dark robe and cap in a stone tower study at night by a window, a large wooden armillary sphere and an astrolabe on the desk, a hand-drawn chart of planetary circles on parchment, a quill and a candle, a starry sky outside, a thick book open, no telescope, calm mood, 1540s. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'scientific-revolution-2':
    'A bright 16th century anatomy theatre in Padua: a tall circular wooden gallery of standing students in dark gowns and caps looking down at a professor in a black robe showing a dissected human arm on a table with a pointer, a skeleton hanging, anatomy books open, warm candlelight, no photographs. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'scientific-revolution-3':
    'A night scene in Padua in January 1610: a scholar in a dark gown and cap on a rooftop terrace aiming a long thin wooden telescope with a leather-covered tube at a bright full moon and Jupiter, a notebook and quill on a small wooden stand beside him, tiled roofs and a bell tower under a starry sky, candle lantern, no modern optics. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'scientific-revolution-4':
    'June 1633 Rome: an old thin scholar in a plain dark robe kneeling before a long table of cardinals in red robes and red caps in a vaulted stone hall of the Inquisition, a paper held in his hand, a crucifix and a stack of books on the table, a scribe, candlelight, tense solemn mood, no modern details. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'scientific-revolution-5':
    'A late 17th century English scientist in a long curled wig and dark coat in a study with a glass prism on a table splitting a sunbeam into a rainbow on the wall, a reflecting telescope, books and papers with diagrams, an apple on the windowsill, a quill, warm window light, 1680s, no modern equipment. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'spanish-armada-1':
    'An English Elizabethan court scene in the 1580s: a pale red-haired queen in a huge wide pearl-embroidered gown with a high ruff collar and a jewelled headdress seated on a throne in a panelled hall, men in doublets and short cloaks with rapier swords and ruffs standing before her, a map of the world on a table with a globe, warm light, Tudor roses. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'spanish-armada-2':
    'A harbour in Lisbon in May 1588 filled with a huge fleet of large Spanish galleons with towering stern castles, tall square-rigged masts and red-cross banners, sailors loading barrels and cannon balls by rope and net, soldiers in morion helmets and breastplates boarding by gangplank, Tagus river, bright morning sky, no steamships. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'spanish-armada-3':
    'English Channel July 1588: two fleets at sea, the Spanish galleons sailing in a crescent formation with tall painted stern castles and red-cross banners, and nimble lower English galleons with white and green Tudor banners firing cannons from their broadsides, grey waves, white gun smoke, flags, seagulls, no steam, early cannon only. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'spanish-armada-4':
    'Night off Calais 7-8 August 1588: eight burning wooden ships with flames in their rigging drifting with the wind toward a packed anchored fleet of Spanish galleons, panicking sailors cutting anchor cables, red glow on black water, burning masts and sparks, Calais harbour lights on the shore, dramatic night, no steam. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'spanish-armada-5':
    'September 1588 wild coast of western Ireland: a large Spanish galleon with torn sails and a broken mast driven onto black rocks by huge grey waves, a plain red and gold banner at its stern, survivors in steel helmets and cloaks struggling in the surf, local Irish villagers in woollen cloaks on a cliff watching, storm clouds, spray, desolate green cliffs, no tricolour flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'versailles-sun-king-1':
    'January 1649 night: a ten-year-old boy king in a plain travelling cloak and his mother the queen regent in a dark gown and hood, with a few servants, hurrying through the dark stone courtyard of a Paris palace lit only by a few hand-held burning torches toward a plain horse-drawn carriage, thin snow on the ground, a cardinal in red robes following, 17th century, no street lamps, no lanterns on walls, no lamp posts, tense mood. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'versailles-sun-king-2':
    '1661 France: a young king of twenty-two in a rich blue and gold coat with a lace collar and a long curled dark wig standing at the head of a long council table in a gilded room, ministers in black robes and wigs seated along it with papers, a bust of an ancient emperor, a large window with garden light, grave mood, no modern details. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'versailles-sun-king-3':
    'The Hall of Mirrors at Versailles: a very long gallery with a painted vaulted ceiling of gods and heroes, seventeen tall arched windows on one side facing a formal garden and matching arched mirrors on the other side, crystal chandeliers, gilded decorations, courtiers in colourful silk coats, plumed hats and wide gowns strolling on a polished floor, bright light. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'versailles-sun-king-4':
    'A king\'s morning ceremony at Versailles around 1690: a grand state bedchamber with a gilded balustrade and a tall canopied bed with heavy red and gold curtains, an aging king in a nightshirt and long wig seated while noblemen in silk coats hand him garments in strict order, onlookers standing in rows, gilded carved furniture, morning light. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'versailles-sun-king-5':
    'Late 17th century France: a ragged farming family in patched clothes and wooden clogs sitting at a bare wooden table with a small dark loaf in a poor cottage, a tax collector in a black coat and wig standing at the door with a ledger while two soldiers in blue coats with muskets wait outside in the snow, grey winter light, sad mood. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'rise-of-russia-1':
    'Moscow in 1682: a tall boy of ten in a heavy gold-embroidered robe and a fur-trimmed cap seated beside a pale older boy on a double silver throne in a vaulted Kremlin hall with painted walls and icons, bearded boyars in long tall fur hats and long coats standing around, a woman regent behind a screen, candles, rich dark red colours. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'rise-of-russia-2':
    'A tall young Russian tsar in a plain white linen shirt with rolled sleeves and a brown leather apron, bare-headed with short dark hair, no cap, no suspenders, working with an adze on the timber hull frame of a wooden ship in a 1697 Dutch shipyard at Zaandam, Dutch shipwrights in clogs and knitted wool caps beside him, stacked planks, ropes, windmills in the background under a bright sky, no steam. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'rise-of-russia-3':
    '1703-1710 construction of Saint Petersburg on the marshy delta of the Neva: thousands of peasant labourers in simple linen shirts and bast shoes driving wooden piles and digging canals in mud and mist, a wooden fortress with a plain church spire rising on an island, a tall tsar in a green coat pointing with a stick, wooden barracks, grey northern light. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'rise-of-russia-4':
    'June 1762 St Petersburg: a young woman in a green Russian guards officer\'s uniform with a feathered hat riding a white horse at the head of soldiers in green coats and tricorn hats through the streets in the early morning, crowds watching, a palace with baroque facade behind, banners, 18th century, no 19th century. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'rise-of-russia-5':
    '1770s Russia: a vast winter steppe with a rebel army of peasants and Cossacks on horseback in sheepskin coats and tall fur hats carrying a banner, hay forks and old muskets, charging a regular Russian army column in green coats with cannons, snow and smoke, low sun, a burning wooden village behind, no 19th century uniforms. Full-bleed picture filling the whole frame, no white border, no decorative frame, no readable text or lettering.',
  'horatio-nelson':
    'Full figure portrait of Admiral Horatio Nelson in 1805, a slender man in his forties with thin grey-brown hair, a dark blue naval coat with gold epaulettes, white breeches and stars and medals on his chest, the right sleeve pinned empty, a bicorne hat under his arm, standing on the quarterdeck of a wooden sailing ship of the line with masts and rigging behind, figure centred, no modern objects. Full-bleed picture filling the whole frame, no white border, no black bars, no decorative frame, no readable text or lettering.',

  // Industriële revolutie als events (2026-12-08), stijl C
  'age-of-steam-1':
    'An English coal mine in the 1720s: a tall stone engine house with a huge wooden rocking beam sticking out through the top of the wall, a vertical pump rod, a squat round copper boiler in a lean-to, miners in rough wool jackets and brimmed hats with candle lamps, horses pulling wooden wagons of coal, wet green fields and grey smoke, no railways, no iron chimney stacks, no steel, no electric light. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'age-of-steam-2':
    'A cluttered 1760s university instrument maker\'s workshop in Glasgow: a young Scottish man in shirtsleeves, waistcoat and a leather apron bending over a small brass model of a steam engine with a cylinder and a separate small condensing vessel on a wooden bench, brass instruments, lenses, hand tools and drawings around him, grey daylight from a small-paned window, a coal fire, no electric light, no modern machines. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'age-of-steam-3':
    'Inside an early 19th century cotton mill in Lancashire: a long high hall with rows of cast iron spinning machines and thousands of whirling bobbins, women and children in aprons and bare feet working between the moving frames, a stern overseer with a stick, line shafts and leather belts overhead, tall arched windows with hazy light, cotton fluff in the air, 1810, no electric lamps, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'age-of-steam-4':
    'Rainhill, October 1829: the small early steam locomotive Rocket, painted yellow and white, with a single tall thin black chimney at the front, a short round boiler, a small copper firebox at the back and two large wooden-spoked wheels in front, no cab roof, no cowcatcher, no gold dome, pulling one plain open wooden carriage with a few top-hatted passengers along a straight iron track across flat green fields, crowds of men in top hats and women in bonnets and long full-sleeved dresses watching from both sides, white steam, no modern trains, no flags with stars, no electric wires. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'age-of-steam-5':
    'A smoky English industrial river port in the 1840s: a wooden paddle steamer with a tall black funnel and big paddle boxes leaving a quay, rows of brick mill chimneys pouring black smoke behind it, coal barges, dockers in flat caps and rough jackets loading coal sacks, passengers in top hats and bonnets on deck, sooty orange sky, no modern ships, no cranes of steel, no cars. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'napoleonic-wars-1':
    'The Battle of Trafalgar, 21 October 1805: two long lines of wooden ships of the line with three masts and billowing square sails firing broadsides at close range, thick white gun smoke, splintered masts, sailors in blue jackets and white trousers at the gun decks and on the rigging, rolling grey-green sea, dramatic sky, no steamships, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'napoleonic-wars-2':
    'The morning of Austerlitz, 2 December 1805: a short stocky general in a plain grey greatcoat and a black bicorne hat on a hilltop with marshals in plumed hats and gold braid on horses, French infantry in blue coats with white crossbelts and white breeches and black bicorne hats marching below, thick white valley fog with a low red winter sun breaking through, cannons, regimental eagles on poles, no modern uniforms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'napoleonic-wars-3':
    'Spain in 1808: Spanish guerrilla fighters in brown cloaks, red sashes and broad-brimmed round hats with old flintlock muskets firing from rocks on a mountain pass at a column of French infantry in blue coats with white crossbelts and tall cylindrical black shakos with brass plates, no top hats, on a dusty road, overturned wagons, a burning village in the valley, hot dry light, no modern weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'napoleonic-wars-4':
    'The retreat from Moscow, winter 1812: a long straggling column of exhausted French soldiers in ragged blue coats wrapped in blankets, furs and women\'s shawls trudging through deep snow on a Russian road, dead horses and abandoned wagons and cannon in drifts, Cossack riders with long lances on the grey horizon, pale cold light, black crows, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'napoleonic-wars-5':
    'The Battle of Waterloo, 18 June 1815: British infantry in red coats and tall black stovepipe shakos standing in tight squares with bayonets fixed, French armoured cavalry in steel breastplates and plumed helmets charging at them across a muddy ridge in rain and smoke, a farmhouse with a walled yard in the background, cannons, grey sky, no modern uniforms, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'theory-of-evolution-1':
    'The small three-masted wooden survey ship HMS Beagle under sail on a rolling grey-blue ocean in 1832, a young man in a dark frock coat and a top hat with a notebook leaning on the rail beside a stern captain in a naval uniform with a bicorne hat, sailors working the rigging, a rocky South American coast far behind, no steamships, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'theory-of-evolution-2':
    'A shore of the Galapagos Islands in 1835: black volcanic rock, a giant tortoise and marine iguanas on the lava, a young Englishman in a plain brown jacket and wide straw hat holding a small bird in one hand and a geologist\'s hammer in the other, small brown finches and mockingbirds on cactus, the wooden brig Beagle at anchor in the bay behind, bright equatorial light, no modern tourists. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'theory-of-evolution-3':
    'The study of Down House in the 1850s: a bearded middle-aged man in a dark Victorian frock coat reading a letter at a cluttered desk, a brass microscope, glass jars and specimens, a cage with fancy pigeons by the window, stacks of notebooks and letters, a view onto a garden, soft candle and oil lamp light, no electric light, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'theory-of-evolution-4':
    'A London bookshop in November 1859: stacks of identical green cloth-bound books on a counter, eager Victorian gentlemen in top hats and frock coats and a few ladies in bonnets and crinolines crowding to buy copies, a bookseller wrapping one in paper, gas lamps in the window, a foggy street outside with a horse-drawn cab, no electric light, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'theory-of-evolution-5':
    'A crowded Victorian lecture hall at the Oxford University Museum in June 1860: a bishop in black clerical dress with gaiters speaking from a platform, a tall thin scientist with long side-whiskers rising to answer, hundreds of gentlemen in frock coats and ladies in crinoline dresses on the benches, one lady being helped by her neighbours, gothic iron and glass arches, daylight from above, no microphones, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'victorian-age-1':
    'Kensington Palace at dawn on 20 June 1837: a small young woman of eighteen in a plain white nightdress with a shawl and her hair down standing in a simple bedroom while an elderly archbishop in black and an old lord in a dark frock coat kneel before her, early grey light through the window, a four-poster bed, candle, no electric light, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'victorian-age-2':
    'The Crystal Palace at the Great Exhibition of 1851: a vast hall of glass and slim iron columns with tall living elm trees growing inside under the arched roof, crowds in top hats, bonnets and wide crinoline dresses walking between displays of steam machines, looms and sculptures, a fountain of glass, sunlight flooding in, no electric lights, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'victorian-age-3':
    'A narrow courtyard in London in the 1850s: crooked soot-black brick tenements, washing lines, ragged barefoot children, a street pump with women in shawls queueing with buckets, an open gutter running down the cobbles, a boy sweeping a crossing, thick coal smoke, dim grey light, no cars, no electric light, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'victorian-age-4':
    'Ireland during the Great Famine, 1847: a field of blackened potato plants, a gaunt family in patched coats and shawls digging in the dark soil, a line of ragged emigrants with bundles walking down a muddy road past an empty thatched stone cottage, grey wet sky, a distant coast, sombre and respectful, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'victorian-age-5':
    'The great durbar camp of 1877 in Delhi: huge richly decorated tents with golden canopies, Indian princes in jewelled silk robes and turbans, British officers in red coats and white pith helmets, elephants with embroidered cloths and howdahs, rows of soldiers in dress uniform, dust and warm sunlight, no modern flags, no cars. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'underground-railroad-1':
    'A farm on the Eastern Shore of Maryland in the 1840s: enslaved men and women in coarse linen shirts, head scarves and straw hats harvesting wheat with scythes and binding sheaves in a wide field, an overseer on horseback watching, a white plantation house and a barn in the distance, hot hazy light, sombre and respectful, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'underground-railroad-2':
    'A hidden cellar room in a brick house in Philadelphia in the 1850s: a Black abolitionist in a dark coat and a Quaker woman in a plain grey dress and white bonnet giving bread and soup to a family of tired travellers with bundles, candlelight on whitewashed walls, a low arched ceiling, warm and hopeful, no gas light, no electric light. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'underground-railroad-3':
    'A young Black woman in a plain brown dress and a head scarf walking alone through a dark pine forest in the 1840s at night, looking up at the bright North Star between the branches, a creek ahead of her, a small bundle in her hand, moonlight, quiet and determined, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'underground-railroad-4':
    'A short determined Black woman in a head scarf and a plain dark wool dress leading a small group of men, women and a child with bundles across a snowy field at night towards a farmhouse with one lit window, a lantern, bare winter trees, 1850s, no modern objects, no cars. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'underground-railroad-5':
    'A river at night in South Carolina in June 1863: two steam gunboats with tall funnels and paddle wheels, rowboats full of freed people carrying bundles being pulled towards them, Black soldiers in dark blue Union uniforms and kepi caps with rifles in the boats, burning plantation buildings glowing orange on the bank, rice fields, no modern boats. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'crimean-war-1':
    'The allied landing in the Crimea in September 1854: wooden boats full of British infantry in red tunics and shakos and French zouaves in baggy red trousers and fezzes rowing to a flat beach, steam paddle ships and wooden sailing warships on the sea behind, mules and cannons on the sand, pale hills, sunny day, no modern ships. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'crimean-war-2':
    'The Charge of the Light Brigade at Balaclava, 25 October 1854: British light cavalry in dark blue jackets and plumed shakos with drawn sabres galloping down a long valley between hills towards a line of Russian cannons wrapped in smoke, riderless horses and fallen men, dust, grey sky, no modern uniforms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'crimean-war-3':
    'A British army camp in the Crimean winter of 1854-55: thin soldiers in tattered grey greatcoats and blankets standing in deep mud among round canvas bell tents, each bell tent a single round tent with one central pole and a rounded top like a bell, not a tipi, no crossed poles, a starving horse, a supply wagon stuck in the mire, a few men huddled around a small fire, one civilian war correspondent in a dark overcoat taking notes on a pad, cold grey light. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'crimean-war-4':
    'The Barrack Hospital at Scutari in the winter of 1854-55: a long dim ward with rows of wounded men on low beds and straw mattresses, a slim woman in a plain dark dress and a white cap holding a small brass oil lamp walking between the beds, two nurses in grey dresses beside her, soft lamplight in the dark vaulted corridor, no electric light, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'crimean-war-5':
    'Sevastopol in September 1855 after its fall: the ruined harbour town with shattered white stone buildings and smoking roofs, earthworks and broken gabions with abandoned cannons in the foreground, French and British soldiers in red and blue coats looking down at the bay where wooden warships burn, drifting smoke, grey light, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'american-civil-war-1':
    'Fort Sumter in Charleston harbour on 12 April 1861: a low five-sided brick fort on an island under bombardment from shore batteries, shells bursting, white smoke over the water, gunners at the cannon in the batteries, small boats and a distant steamer, early dawn light, no flags, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'american-civil-war-2':
    'The Battle of Antietam in September 1862: Union infantry in dark blue frock coats and kepi caps advancing in a line through a tall cornfield with rifled muskets and bayonets while Confederate soldiers in grey and butternut jackets and slouch hats fire from the far fence, thick smoke, a few regimental flags, a white country church in the distance, no modern uniforms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'american-civil-war-3':
    'A regiment of Black soldiers with dark brown skin in dark blue Union frock coats and kepi caps drilling in formation with rifles on a camp parade ground in 1863, a white officer in a blue coat with a sword leading them, rows of white canvas tents, no flag, proud faces, bright morning light, no modern uniforms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'american-civil-war-4':
    'Gettysburg, 19 November 1863: a tall thin man in a black frock coat and a tall stovepipe hat standing at a plain wooden platform at the soldiers\' cemetery dedication, a large crowd of civilians and soldiers in dark coats and hats listening, rows of new graves and rolling hills in autumn behind, grey sky, no microphones, no cameras, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'american-civil-war-5':
    'The parlour of the McLean house at Appomattox on 9 April 1865: an elderly white-haired Confederate general with a white beard in a clean pale grey uniform with a sword and a red sash sitting at a small table, across from a stocky, dark-haired, short-bearded Union general in a plain dark blue private\'s coat with muddy boots, Union officers in blue standing along the wall watching, a plain wooden room with a window, quiet solemn mood, the Confederate wears grey and the Union officer wears blue, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'german-unification-1':
    'A mid-19th century German border road between two small states: a striped customs barrier pole and a toll house with a toll collector in a uniform coat and cap, merchants with loaded wooden carts and a stagecoach queueing, a milestone, half-timbered houses and a steam railway line with a small locomotive in the distance, 1840s, no modern vehicles, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'german-unification-2':
    'The storming of the Danish earthworks at Düppel in April 1864: Prussian infantry in dark blue tunics wearing black leather Pickelhaube helmets, each with a pointed brass spike on top, no top hats, running up an earthen rampart with bayonets fixed, powder smoke, wooden palisades and a Danish gun position, grey spring sky, a church tower in the distance, no modern uniforms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'german-unification-3':
    'The Battle of Königgrätz, 3 July 1866: lines of Prussian infantry in dark blue tunics and black leather Pickelhaube helmets with a pointed brass spike on top, no top hats, loading and firing rifles from a fog-bound green field at white-coated Austrian infantry on the opposite rise, officers on horseback, drifting smoke, no modern weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'german-unification-4':
    'A line of Prussian field guns made of dark steel on a ridge above Sedan on the morning of 1 September 1870, gunners in dark blue coats and spiked helmets loading, a French town with a fortress and a river in the valley below, French cavalry in light blue and red uniforms charging in the far distance, smoke, bright autumn light, no modern weapons, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'german-unification-5':
    'The Hall of Mirrors at Versailles on 18 January 1871: a long gilded 17th century gallery with tall mirrors and chandeliers with candles, hundreds of German officers in dark blue and white uniforms and spiked helmets raising their helmets and swords, an old white-whiskered man in a dark blue uniform on a low platform, a heavy-set man in a white cuirassier uniform and a long moustache standing near him, regimental banners, no modern flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'war-of-the-currents-1':
    'Menlo Park laboratory in late 1879: a long wooden building with rows of workbenches, a dozen young men in waistcoats and rolled shirtsleeves around a table where a hand-blown glass bulb with a thin glowing filament sits among batteries, brass instruments and coils of wire, oil lamps and gas lamps hanging, a bearded man with dark hair studying the bulb, winter dusk outside the window, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'war-of-the-currents-2':
    'Lower Manhattan in 1882: a cobbled street with horse-drawn carriages and wagons, workers in flat caps digging a trench and laying thick copper cables, a tall brick power station with chimneys at the end of the street, gentlemen in top hats and bowlers looking up at a first glowing electric bulb in a shop window, telegraph poles, no cars, no neon. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'war-of-the-currents-3':
    'A thin tall young man with dark slicked-back hair and a thin moustache in a dark three-piece suit standing in a cluttered 1880s workshop in New York, a large copper-wound induction motor with a rotating coil on the bench, sheets of drawings pinned on the wall, glass tubes, a glowing bulb, gaslight and blue spark light, intense mood, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'war-of-the-currents-4':
    'A New York street in 1889 under a thicket of overhead telegraph and electric wires strung on tall wooden poles, a lineman in a flat cap high on a pole, worried onlookers in bowler hats and shawls on the pavement, horse trams and a wagon, gas lamps and one glowing arc lamp, smoky grey air, no cars, no modern clothes, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  'war-of-the-currents-5':
    'The Court of Honor of the World\'s Columbian Exposition in Chicago in 1893 at dusk: huge white neoclassical palaces with columns and domes around a long pool, thousands of glowing electric bulbs outlining the buildings and reflecting in the water, a gilded statue and fountain, gondolas, crowds in 1890s dress with long skirts, bowlers and straw boaters, no cars, no modern buildings. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering.',
  // Twintigste eeuw als events (blok F, 2026-12-08), stijl C
  'discovery-of-radioactivity-1':
    'A Paris physics laboratory in February 1896: a bearded man in his forties in a dark frock coat and high collar holding up a photographic glass plate against a gas lamp, a small dish of yellowish uranium salt crystals on a wooden bench, black paper, an open drawer, brass instruments and glass jars, warm gaslight, no electric lamps, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'discovery-of-radioactivity-2':
    'A cramped Paris laboratory in 1897: a young woman of thirty in a long dark dress with her hair in a bun reading a brass and quartz electrometer on a crowded wooden bench, a moustached man in a dark suit beside her, wires, small glass plates, notebooks, grey daylight from a small window, no electric lights, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'discovery-of-radioactivity-3':
    'A draughty wooden shed with a glass roof in Paris around 1900: a woman in a long dark dress and a stained apron stirring a huge iron cauldron of boiling ore with a long iron rod, a man in a dark suit working at a table with glass flasks, sacks of brown ore, steam and smoke, cold grey light through a leaking roof, no electric light, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'discovery-of-radioactivity-4':
    'The packed tiered lecture hall of the Sorbonne in November 1906: a woman in a plain black mourning dress with hair in a bun standing behind a lecture desk before hundreds of students in dark suits and a few women in long dresses, a blackboard with sketches, tall arched windows, no microphones, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'discovery-of-radioactivity-5':
    'A formal wood-panelled concert hall in Stockholm in December 1911: a woman in a plain black dress receiving a certificate and a medal from a bearded king in a dark ceremonial uniform with sash, rows of men in tailcoats and ladies in long gowns applauding, flowers, chandeliers lit by gas and early electric bulbs, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'rise-of-nazi-germany-1':
    'A Berlin street in November 1923 during the hyperinflation: a woman in a long dark coat and hat pushing a wheelbarrow stacked with bundles of banknotes past a long queue of people outside a bakery, an old man carrying a basket of paper money, grey sky, brick tenements, 1920s clothes, horse-drawn cart, no flags, no uniforms, no swastikas, no symbols. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'rise-of-nazi-germany-2':
    'A narrow street in old Munich on a cold November morning in 1923: policemen in plain dark overcoats and round peaked caps with rifles standing across the street, plain collars and plain caps with no badges, no insignia, no runes, no lightning bolts, no emblems of any kind, a crowd of men in civilian overcoats and old soft caps scattering and hurrying away, a fallen hat on the cobbles, old gabled houses with blank shopfronts, grey light, 1920s, no flags, no banners, no armbands, no one saluting, no blood. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'rise-of-nazi-germany-3':
    'A long queue of thin unemployed men in worn overcoats and flat caps with a few women and children, waiting in the cold outside a plain unmarked shopfront with blank windows in a Berlin street in 1931, snow on the cobbles, tall grey tenement blocks with blank facades, a boy selling matches, a horse-drawn cart, no signs, no words, no lettering on any building, no flags, no uniforms, no emblems, no placards. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'rise-of-nazi-germany-4':
    'The Reichstag building in Berlin on the night of 27 February 1933 seen from across the square: the great glass dome glowing orange with flames against the black sky, the classical stone facade with a completely plain smooth pediment and plain columns, no decoration, no emblems, no eagle, no wreaths on the facade, no flags on the roof, fire engines with ladders, firemen and a crowd of onlookers in overcoats and hats, smoke, 1930s cars, no banners, no uniforms with insignia, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'rise-of-nazi-germany-5':
    'A quiet street in a German city at dawn after Kristallnacht in November 1938: smashed shop windows with broken glass on the pavement, shuttered shops, the dark burned dome of a synagogue and thin smoke in the background, a few ordinary people in coats looking on in silence, a street sweeper, 1930s clothes, no flags, no swastikas, no uniforms, no symbols, no violence shown, no people harmed, respectful and sombre. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'second-world-war-1':
    'The beach at Dunkirk in late May 1940: long lines of tired British soldiers in khaki battledress and round steel helmets wading out through shallow water towards small civilian boats, fishing boats and grey warships, black smoke on the horizon, dunes behind, overcast sky, no modern equipment, no insignia on aircraft, no flags, no swastikas, no symbols. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'second-world-war-2':
    'London during the Blitz at night in December 1940: St Paul\'s Cathedral and its great dome standing unharmed above burning rooftops and orange fires, searchlight beams sweeping the smoky sky, firefighters and air raid wardens in steel helmets with hoses in the foreground, ruined brick buildings, 1940, no aircraft markings, no flags, no swastikas, no symbols. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'second-world-war-3':
    'Stalingrad in winter 1942: Soviet soldiers in white winter camouflage smocks, padded jackets and fur hats with rifles moving cautiously through a ruined street of broken brick walls and twisted iron girders in deep snow, a burnt-out tank, smoke, grey winter light, no flags, no swastikas, no German insignia, no symbols, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'second-world-war-4':
    'A quiet memorial scene: an empty railway line running through a snowy birch forest in the grey light of dawn, a single weathered wooden freight wagon standing alone on the rusted rails, mist between the trees, soft still light, no people, no camp buildings, no barbed wire, no uniforms, no symbols, no flags, solemn and silent style. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'second-world-war-5':
    'An American aircraft carrier at sea in the Pacific in June 1942: a flight deck with propeller dive bombers lined up, sailors in dungarees, caps and life vests, escorting warships on a bright blue sea, white wake, clear sky, 1940s, no markings on aircraft, no flags, no symbols, no modern jets. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atomic-bomb-1':
    'A snowy pine forest in Sweden at Christmas 1938: a middle-aged woman in a long dark coat and hat walking beside a young man on cross-country skis, both stopping to write on a small scrap of paper, tall dark pines heavy with snow, soft winter light, 1930s clothes, no modern clothing, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atomic-bomb-2':
    'A bare squash court under stadium stands at the University of Chicago, December 1942: scientists in white lab coats, shirts and ties on a wooden balcony above a huge cube-shaped stack of black graphite blocks with rods sticking out, slide rules and simple instruments, dim bare bulbs, 1940s, no computers, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atomic-bomb-3':
    'The New Mexico desert at dawn in July 1945: a tall steel lattice tower with a round metal device and cables on a platform at the top, technicians climbing, scientists in khaki clothes and hats with dark goggles watching from a distant low concrete bunker, cactus and yellow dust, pink sky, 1940s, no mushroom cloud, no modern objects, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atomic-bomb-4':
    'A flattened city of grey rubble stretching to distant hills under a hazy sky after the bombing of Hiroshima in August 1945: only a few shattered concrete buildings still standing, charred posts, a lone survivor in simple clothes carrying a bundle walking along a rubble-lined road, quiet and sombre, no bodies, no corpses, no gore, no flags, no mushroom cloud, no military. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atomic-bomb-5':
    'A quiet peace memorial park in Japan in the 1950s: a simple stone arch under green trees, colourful strings of paper cranes hanging from a frame, a group of schoolchildren in dark uniforms and caps standing in front with an elderly woman in a kimono, soft light, no modern objects, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'indias-independence-1':
    'The grand Victorian Gothic railway station in Bombay around 1910: British officials in white suits and pith helmets, Indian porters in turbans and white cotton clothes carrying luggage, families on the platform, steam locomotive, high arched iron roof, warm light, no cars, no modern clothes, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'indias-independence-2':
    'The Salt March in Gujarat, March 1930: a thin elderly man with round glasses in a simple white dhoti and shawl, holding a long bamboo staff, leading a long column of marchers in white homespun cotton and caps along a dusty road lined with trees, villagers watching from the roadside, warm morning light, no cars, no modern clothes, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'indias-independence-3':
    'Bombay in August 1942: a vast crowd of men and women in white homespun cotton clothes, caps and saris filling an open field to listen to speakers on a plain wooden platform, mounted policemen in khaki at the edges, bare trees and low buildings, hot hazy light, absolutely no flags, no banners, no pennants anywhere, no modern clothes. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'indias-independence-4':
    'The Punjab plain in autumn 1947: a very long line of refugee families with bundles on their heads, bullock carts piled with belongings, children and a few old people walking on a dusty road under a hot hazy sky, simple cotton clothes and turbans, sombre and respectful, no violence, no weapons, no flags, no modern vehicles. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'indias-independence-5':
    'Delhi at midnight, 14 to 15 August 1947: crowds of men and women in white clothes cheering in a street in front of a grand colonnaded government building with plain round pillars lit by hundreds of oil lamps and strings of lights, joyful faces, hands raised, warm glow, no flagpoles, no flags on any building, no minarets, no modern clothes, no modern cars. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'chinese-revolution-1':
    'A Hunan village in 1927: a young man of thirty in a plain long grey gown holding a small notebook, crouching to talk to a group of peasants in straw hats, patched blue cotton jackets and bare feet beside flooded green rice paddies, mud-brick houses with tiled roofs, misty hills, no modern objects, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'chinese-revolution-2':
    'The Long March in 1935: a ragged column of soldiers in worn grey cotton uniforms and cloth caps with cloth shoes, old rifles and pack mules crossing a swaying iron chain suspension bridge over a rushing river deep in a steep misty mountain gorge, thin and exhausted but determined, no flags, no modern equipment, no tanks. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'chinese-revolution-3':
    'Peking on a cold winter day in January 1949: tired soldiers in padded grey-khaki winter coats and fur-flapped caps walking in loose columns beside mule carts and handcarts along a snowy street under the grey brick wall of the old city and a tall plain tiled gate tower, townspeople in padded blue and grey jackets standing quietly watching, bare winter trees, calm and subdued mood, no celebration, no decorations, every wall completely bare, no flags, no pennants, no banners, no portraits, no stars, no emblems. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'chinese-revolution-4':
    'A Chinese village at night in 1958: peasants in blue cotton jackets feeding a clay backyard furnace with pots, pans and scrap iron while orange sparks and smoke rise, a small village of mud-brick houses, bare dry fields in the dark, thin faces lit by the glow, sombre mood, no flags, no portraits, no banners, no modern machines. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'chinese-revolution-5':
    'Beijing in 1966: a crowd of teenagers in plain green caps without badges and with red armbands holding up small plain red books in a huge square, in front of an old imperial gate with plain red walls and a plain golden tiled roof, bright sunshine, thousands of young people, simple green and blue clothes, the gate wall completely blank, no portraits, no flags, no banners, no posters, no characters, no lettering anywhere. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'civil-rights-movement-1':
    'A street in a small Alabama town in the 1950s: Black women in hats and Sunday dresses walking to work along the pavement beside a plain yellow city bus with a completely blank side and no writing, white passengers sitting at the front and Black passengers standing packed at the back, old cars, brick shops with blank windows, utility poles with bare tops, warm sunlight, 1950s clothes, absolutely no flags, no flagpoles, no signs, no words, no letters anywhere, no violence. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'civil-rights-movement-2':
    'A packed church in Montgomery, Alabama at night in December 1955: Black men and women in their Sunday best fill the wooden pews and aisles, a young man in a dark suit speaking from the pulpit, warm lamp light, determined faces, hymn books, 1950s clothes, no flags, no signs with text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'civil-rights-movement-3':
    'A lunch counter in an American diner in February 1960: four neatly dressed young Black college students in coats and ties sitting calmly on stools, a waitress behind the counter, white customers staring, milkshake machines and coffee cups, chrome and checkered floor, 1960 clothes, no violence, no signs with text, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'civil-rights-movement-4':
    'The National Mall in Washington on 28 August 1963: an enormous crowd of Black and white men and women in 1963 summer clothes and hats stretching along a long reflecting pool towards the Lincoln Memorial under a clear sky, blank signs, trees, peaceful and hopeful, no readable text, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'civil-rights-movement-5':
    'Selma, Alabama in March 1965: dignified marchers in coats and hats, men, women and clergy, some carrying small bags, walking in rows across a high steel arched bridge at dawn, a line of state troopers waiting far ahead at the other end, calm and tense mood, 1960s clothes, no violence, no weapons drawn, no flags, no signs with text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cuban-missile-crisis-1':
    'The Bay of Pigs, Cuba, April 1961: armed fighters in olive-green fatigues wading ashore from landing boats on a swampy tropical beach, black smoke rising over the mangroves, a burning boat in the shallows, hot haze, 1960s equipment, no flags, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cuban-missile-crisis-2':
    'A dim room in Washington in October 1962: photo analysts in suits, white shirts and narrow ties leaning over a table covered with large black and white aerial photographs and magnifying lenses, studying images of long trailers and tents in a Cuban field, cigarette smoke, lamps, 1960s clothes, no computers, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cuban-missile-crisis-3':
    'The Atlantic Ocean at dawn in October 1962: a line of American destroyers and an aircraft carrier stretching across a calm grey sea, with a distant Soviet cargo freighter stopped dead in the water on the horizon, low clouds, 1960s warships, no flags, no symbols, no modern ships. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cuban-missile-crisis-4':
    'A Soviet diesel submarine on the surface at night in a tropical sea in October 1962 with crewmen in dark coats on its conning tower, while an American destroyer circles close with a bright searchlight and a patrol aircraft drops flares overhead, calm black water, tense mood, no flags, no symbols, no modern ships. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cuban-missile-crisis-5':
    'A Soviet cargo ship in November 1962 with long missiles covered by canvas tarpaulins lying on its deck, crossing a calm blue sea, an American destroyer sailing close alongside and a navy aircraft flying low overhead, sailors looking at each other across the water, clear sky, 1960s, no flags, no symbols. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  // --- Hedendaags als events (blok G, 2026-12-08) + twee extra twintigste-eeuwse events: stijl C. ---
  'fight-for-the-planet-1':
    'A quiet American farm valley on a spring morning in 1962: orchards in white blossom, a small yellow crop-dusting biplane trailing a pale mist over distant fields, a woman in a cardigan holding binoculars and a notebook standing at a wooden fence and looking at an empty bare branch, no birds anywhere, an eerie silence, 1960s clothes, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fight-for-the-planet-2':
    'A lone scientist in shirtsleeves and glasses beside a small white observation hut on a black volcanic lava slope of Mauna Loa in Hawaii in 1958, glass flasks and a rack of simple instruments on a table, clouds below him and a deep blue tropical sky above, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fight-for-the-planet-3':
    'Antarctica in the 1980s: a researcher in a red parka and fur-trimmed hood launching a white weather balloon from the snow outside a small research hut, wide empty ice plain under a strange pale pink and violet twilight sky, long low sun, instruments on a sledge, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fight-for-the-planet-4':
    'A modern conference hall in Kyoto at night in December 1997: tired delegates in suits around round tables covered with stacks of paper and coffee cups, interpreters in glass booths along the wall, a few people asleep in chairs, warm light, 1990s clothes, no flags, no name plates, no screens with text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fight-for-the-planet-5':
    'A large plenary hall in Paris in December 2015: hundreds of delegates in suits rising to their feet and applauding with raised hands, a long stage with a living green plant wall behind it, bright warm light, joyful and relieved mood, no flags, no screens, no logos. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hunt-for-black-holes-1':
    'A cramped dugout at the German-Russian front in winter 1915: a thin officer in a plain grey field coat and plain cap writing equations on sheets of paper by candlelight at a rough table, an artillery gun flash glimpsed through the dugout entrance, snow outside, quiet concentration, no helmets with spikes, no insignia, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hunt-for-black-holes-2':
    'The deck of an ocean liner crossing the Indian Ocean at sunset in 1930: a young South Asian man in a light suit sitting in a deck chair with a notebook and pencil on his knee, other passengers in white far away, a smoking funnel and calm golden sea, 1930s clothes, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hunt-for-black-holes-3':
    'A mountain observatory control room in 1971: an astronomer in a cardigan beside a chart recorder printing a wavy line on a long paper strip, a dome slit open to a starry sky showing the Milky Way and one bright blue star, charts and star atlases on the desk, warm lamp light, 1970s, no computers with screens. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hunt-for-black-holes-4':
    'Aerial view of two enormous straight kilometre-long concrete-covered tubes forming a giant letter L across a flat dry desert plain with a small low white building at the corner, in the sky above them a faint ripple of light spreading from two swirling dark spheres merging far out in space, clear blue dawn, no people, no logos. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hunt-for-black-holes-5':
    'A black circle surrounded by a glowing fuzzy ring of orange and gold light floating in dark space, like a scientific illustration, below it a ring of white radio telescope dishes spread across a high desert plateau under a star-filled night sky, no people, no text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'birth-of-the-internet-1':
    'A university computer lab in 1969: a young man in short sleeves, thin tie and glasses sitting at a teletype terminal beside a tall grey refrigerator-sized computer cabinet with reels of tape, cables on the floor, fluorescent light, a colleague watching over his shoulder, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'birth-of-the-internet-2':
    'An office at a research firm in 1971: a bearded young man in a checked shirt at a bulky teletype keyboard with a long paper printout trailing to the floor, behind a glass wall a large grey mainframe computer with blinking lamps in the next room, coffee mug, plain bare walls, 1970s look, no monitors, no screens, no posters, no signs, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'birth-of-the-internet-3':
    'A university computer room late at night in November 1988: students in 1980s sweaters and jeans crowded around rows of bulky terminals with green glowing screens, a ringing wall phone, worried faces, empty pizza boxes and coffee cups, a printout on the floor, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'birth-of-the-internet-4':
    'A cluttered office at a European physics laboratory in Switzerland in 1990: a man in a shirt and tie sitting at a dark cubic workstation computer with a large grey monitor, stacks of paper and cables, a window showing snowy Alps, a handwritten diagram of boxes and lines pinned to the wall, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'birth-of-the-internet-5':
    'A half-empty open-plan start-up office in 2001: young employees in casual clothes carrying cardboard boxes out past rows of old CRT monitors, a beanbag chair and a foosball table abandoned in the middle, a plant in a box, sad and quiet mood, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'computer-in-your-pocket-1':
    'A tiny square silicon chip the size of a fingernail held in tweezers beside a coin under a bright bench lamp, a gold-wired circuit board beside it, engineers in white shirts and narrow ties watching, 1971 laboratory bench, close-up, no logos. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'computer-in-your-pocket-2':
    'A man in a 1970s brown suit and wide tie standing on a busy New York street in 1973 holding a huge beige brick-sized telephone to his ear with a long stubby antenna, curious passers-by staring, yellow taxis, plain old brick buildings with blank windows, no flags, no shop signs, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'computer-in-your-pocket-3':
    'A school hall in California in 1975: about twenty hobbyists with long hair and flared trousers crowded around folding tables covered with circuit boards, wires and a small beige box computer with rows of toggle switches, a blackboard behind them, eager faces, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'computer-in-your-pocket-4':
    'A Seattle conference room in 1980 on a rainy day: a young man with big glasses and shaggy hair in a short-sleeved shirt shaking hands with two older men in blue business suits across a table, a beige desktop computer with a monitor and keyboard between them, rain on the window, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'computer-in-your-pocket-5':
    'A busy city street in 2008 where a crowd of ordinary people of all ages stand and walk looking down at slim glass touchscreen phones in their hands, one close-up hand holding a thin black phone with a colourful grid of tiny round pictures on its screen, no logos, no readable text, no brand marks. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'war-in-afghanistan-1':
    'Kabul in November 2001: a ruined hillside street, boys flying paper kites over rubble, men in turbans and long shirts with freshly trimmed beards, a man listening to a small radio, a barber shaving a customer at a roadside stool, bright winter sun, old trucks, snowy mountains behind, joyful but fragile mood, no weapons, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'war-in-afghanistan-2':
    'A makeshift classroom in a large white tent in Afghanistan in 2002: rows of girls in dark dresses and white headscarves sitting on the ground with notebooks, a young woman teacher at a small blackboard, sunlight through the canvas, hopeful faces, no weapons, no flags, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'war-in-afghanistan-3':
    'A dusty mountain road in southern Afghanistan in 2006: a convoy of heavy armoured military trucks driving past a mud-walled village, men in turbans watching silently from a flat rooftop, dry brown hills, hazy heat, tense mood, no weapons pointed, no flags, no insignia, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'war-in-afghanistan-4':
    'A foreign soldier in desert camouflage with helmet and sunglasses sitting on a carpet in front of a mud-walled compound, talking to an elderly village elder in a turban over a cup of tea, a blooming pink and white poppy field and green irrigation canals behind them, a helicopter high in the pale sky, plain bare walls, plain sleeves without patches or rank marks, absolutely no flags anywhere, no insignia. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'war-in-afghanistan-5':
    'The edge of a big airport at dusk in August 2021: families with bags and small children sitting and standing along a long fence, a huge grey cargo plane far away on the runway with its rear ramp lowered, a line of soldiers in desert camouflage keeping guard, dust and golden light, no bodies, no people on the plane, no flags, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'financial-crisis-2008-1':
    'A vast new suburban housing development in 2005: rows of identical pastel houses along curved streets under a sunny sky, a young family with a moving truck in front of one house, a child holding a new key, cranes and half-built frames in the distance, optimistic mood, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'financial-crisis-2008-2':
    'A high conference room in a New York office tower at night on a September weekend in 2008: grim bankers and officials in dark suits sitting around a long table covered with papers and cold coffee cups, jackets off, the lit skyline of Manhattan through the windows, tense and exhausted mood, no logos, no readable text, no screens. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'financial-crisis-2008-3':
    'A New York financial district street on a Monday morning in September 2008: office workers in dark suits carrying cardboard boxes of belongings out through the plain brass revolving doors of a tall grey stone and glass office tower, a crowd of reporters and cameramen with TV cameras on the pavement, grey sky, shocked faces, the stone wall above the doors completely smooth and blank, no letters, no building name, no flagpoles, no flags, no logos, no signs, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'financial-crisis-2008-4':
    'A snowy square in front of an old parliament building in Reykjavik, Iceland, at dusk in January 2009: a crowd of ordinary people in winter coats and woolly hats banging pots, pans and wooden spoons, orange torches and street lamps, steam from breath, determined faces, no flags, no readable text, no banners. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'financial-crisis-2008-5':
    'A young couple sitting at a modest kitchen table in 2010 over a pile of bills and papers with a laptop, worried faces, through the window a street of houses with empty driveways and a plain blank wooden board on a stake in a front lawn, grey afternoon light, no readable text, no lettering. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'covid-19-pandemic-1':
    'A big Chinese city at dawn in January 2020 with misty winter air, seen from above down a wide empty residential avenue lined with bare trees between rows of grey high-rise apartment blocks, a long river bridge in the haze, a few tiny figures in surgical masks, a plain white van, no shops, no shop fronts, no signs, no neon, no characters, no lettering, no flags, quiet and uneasy mood. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'covid-19-pandemic-2':
    'An old Italian town street at dusk in March 2020: the street below completely empty and silent, while on every balcony and window above people lean out clapping and some sing, strings of drying laundry, warm lamp light in windows, closed cafe with stacked chairs, no readable text, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'covid-19-pandemic-3':
    'A hospital intensive care corridor in 2020: two nurses in blue protective gowns, face shields and masks, with deep red marks on their faces, resting for a moment against a wall beside monitors and medical equipment, soft cold light, exhausted but calm, no patients, no bodies, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'covid-19-pandemic-4':
    'A bright sterile laboratory in 2020: researchers in white coats, hair nets and masks pipetting liquid into rows of tiny glass vials on a metal rack, a long conveyor line of small vials behind them, glowing cold light, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'covid-19-pandemic-5':
    'A cosy home office in 2021 in a city apartment: a person in a sweater sitting at a desk in a video call on a laptop, a cat sleeping on the desk, a surgical face mask hanging on a hook by the front door, a plant on the windowsill with a city view and a quiet street below, no logos, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'magna-carta-1':
    'A stern king in a red robe with a gold circlet sits at a long table in a stone castle hall, counting coins from open chests, while grim barons in chainmail stand along the wall with folded arms. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'magna-carta-2':
    'Armed barons on horseback in plain colourful surcoats without any emblem or cross, carrying no flags and no banners, ride through the gate of a medieval walled city under a spring sky, townspeople cheering from the street, with the Thames and a stone bridge in the background, shop fronts completely plain without any sign. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'magna-carta-3':
    'On a green water-meadow beside a wide river, a king in a red robe presses a heavy seal into wax on a large parchment lying on a table, while barons in chainmail and bishops in long robes look on, with tents and pavilions behind them in soft spring light. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'magna-carta-4':
    'A scribe in a plain robe sits at a slanted wooden desk and writes with a quill on a large sheet of parchment by candlelight, with a narrow stone window, ink pots and a rolled stack of other parchments beside him. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'magna-carta-5':
    'An old rolled parchment with a brown wax seal hanging from it lies on a stone table, the parchment surface covered only with faint blurred grey wavy lines and no letters at all, inside a vaulted cathedral library, lit by a narrow window, with a modern glass display case and a magnifying glass beside it. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'arab-spring-1':
    'A young man in a worn jacket stands behind a wooden fruit cart piled with oranges and apples on a dusty street of a small North African town in the morning, a long plain whitewashed mud-brick wall with two dark wooden doors behind him, the wall completely bare and a few onlookers watching from the shade. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'arab-spring-2':
    'A vast crowd of ordinary men and women, young and old, fills a large round city square in Cairo at dusk, with tents, blankets and a few plain blank cardboard signs, minarets and apartment blocks around the square and a warm orange sky. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'arab-spring-3':
    'A city street at night in the Middle East full of protesters, all shop fronts shuttered and plain with no signs and no shop lettering, no flags and no placards, men and women together, a young man holding up a mobile phone to film, torches and street lamps glowing, smoke rising in the distance. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'arab-spring-4':
    'A bombed apartment street in a Syrian city with half-collapsed buildings and grey dust, a woman and two children carrying bundles walking away along a rubble-strewn road at dusk, a lone dog, no vehicles. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'arab-spring-5':
    'A young woman in a headscarf and a young man sit together on a rooftop at dusk in a North African city, looking at a phone screen, with satellite dishes and apartment blocks around them and the sunset over the rooftops. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'human-genome-1':
    'A young scientist in a white lab coat and glasses holds a long glass plate with dark banded lines up to the light in a 1980s laboratory, beside a model of the DNA double helix made of coloured balls and sticks on the bench. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'human-genome-2':
    'A long bright laboratory hall with rows of tall gleaming sequencing machines, technicians in white coats working at benches with racks of tiny tubes, and a trolley stacked with printouts of coloured peaks. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'human-genome-3':
    'A tall confident man in a dark jacket stands in front of rows of identical sequencing machines in a gleaming private laboratory, while through a glass wall behind him a crowd of researchers in a university lab gather around a table of printouts. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'human-genome-4':
    'A researcher in a lab coat stands before a huge wall-sized printout of a long continuous strip of coloured bands that stretches along a laboratory corridor, studying one section closely with a magnifying glass, a computer bench behind. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'human-genome-5':
    'A doctor and a young patient look together at a tablet showing a colourful abstract chart in a bright clinic room, while through a glass door in the background a technician loads a small desk-sized sequencing machine. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-apartheid-1':
    'South Africa in the 1950s, a tense scene on a dusty township street: a stern white policeman in a plain khaki uniform, frowning, seen from behind at an angle, examines a small open booklet he holds in both hands. Facing him a Black man in a worn jacket and hat stands stiffly, tense and unsmiling, arms at his sides, waiting. Behind him a silent line of Black men and women wait with small booklets, serious faces. Nobody touches, nobody smiles, plain uniform without patches or insignia, no weapons.',
  'end-of-apartheid-2':
    'Sharpeville, South Africa, midday in March 1960: a large peaceful crowd of men and women in everyday clothes walking across a flat dusty open ground towards a low police station with a wire fence, a line of armoured police cars parked behind the fence, small houses in the distance, bright sun, no violence, no weapons drawn, no bodies, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-apartheid-3':
    'Soweto in June 1976: hundreds of schoolchildren in school uniforms marching in lines down a wide dirt road between small tin-roofed houses, carrying blank cardboard placards, a few police vehicles far away at the end of the road, a column of smoke rising behind rooftops, young earnest faces, no violence, no weapons drawn, no flags, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-apartheid-4':
    'A cold rainy London street in the 1980s: a long peaceful march of protesters in winter coats, scarves and woolly hats holding up blank placards and candles at dusk, a tall grey stone building in the background, wet pavement reflecting light, determined faces, 1980s clothes, no flags, no readable text, no banners. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-apartheid-5':
    'South Africa on 27 April 1994: a very long queue of men and women in their Sunday best, grandmothers with walking sticks, mothers with babies, snaking across a sunny open grass field towards a simple white tent where ballot boxes stand, calm joy, blue sky, 1990s clothes, no flags, no posters, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-the-british-empire-1':
    'The Kenyan highlands in the 1950s: a fenced village of thatched round huts surrounded by barbed wire with a wooden watchtower, a line of women carrying bundles of firewood on their backs through the gate, British soldiers in khaki shorts standing by the gate, misty green hills, sombre mood, no violence, no weapons pointed, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-the-british-empire-2':
    'The Suez Canal in November 1956: the funnels and masts of sunken ships sticking out of the narrow canal water, small boats and a floating crane, desert banks with palm trees, black smoke rising from a distant harbour town, hazy sky, no flags, no soldiers, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-the-british-empire-3':
    'Accra, Ghana at night in March 1957: a huge joyful crowd of men and women dancing and cheering in an open square in brightly patterned cloth and white clothes, drummers, lamps and strings of lights, palm trees, hands raised, no flags, no banners, no portraits, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-the-british-empire-4':
    'The chamber of the South African parliament in Cape Town in February 1960: rows of white men in dark suits on green leather benches listening, an elderly statesman in a grey suit with a white moustache speaking from a lectern, wood panelling and tall windows, solemn mood, no flags, no portraits, no readable text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'end-of-the-british-empire-5':
    'Victoria Harbour in Hong Kong at midnight in heavy rain in 1997: a dark navy-hulled 1950s steam royal yacht with a white superstructure and a single funnel, lit with strings of lights, slowly leaving a floodlit waterfront, a ceremonial guard in white uniforms standing in rows in the rain on the quay, glittering skyscrapers behind, umbrellas, ferries on dark water, no modern superyacht, no flags, no readable text, no neon signs, no lettering on the hull. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  // --- Oudheid, Vroegmoderne tijd en slavenhandel: zes events (blok H, 2026-12-08), stijl C. ---
  'babylon-hammurabi-1':
    'Ancient Sumer around 2000 BC: a scribe in a plain wool kilt sitting on a mud-brick bench beside a straight irrigation canal and pressing a reed stylus into a small pillow-shaped lump of wet clay in his hand, date palms and green barley fields, in the background a tall stepped ziggurat of mud brick with three separate terraces and a ramp stairway (not a smooth-sided pyramid), warm morning light, no screens, no tablets, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'babylon-hammurabi-2':
    'Mesopotamia around 1760 BC: a bearded king in a fringed wool robe and a rounded brimmed cap walking at the head of a column of spearmen in felt caps and plain wool kilts along a canal bank, donkeys pulling simple two-wheeled wooden carts behind, mud-brick town walls far away, pale dawn sky, no chariots, no iron armour, no horses. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'babylon-hammurabi-3':
    'Babylon around 1750 BC: in a sunlit mud-brick temple courtyard, townspeople and farmers in plain wool robes standing around a tall polished black stone pillar with a carved relief of a king facing a seated god at the top and rows of tiny wedge marks below, a scribe sitting at its foot reading aloud from a clay tablet, calm, no weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'babylon-hammurabi-4':
    'Babylon around 575 BC: a grand processional street with high walls of bright blue glazed brick decorated with rows of golden lions and bulls, leading to a tall twin-towered gate of blue glazed brick with gold animal reliefs, tall date palms and terraced greenery rising behind the walls, a few priests in long robes walking, clear sky, no text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'babylon-hammurabi-5':
    'Babylon at dawn in October 539 BC: the great blue glazed brick gate of the city standing open, a column of Persian soldiers in tall soft felt hats and patterned knee-length tunics walking calmly in without drawing weapons, citizens in long robes watching from the walls and side streets, a mood of quiet surrender, no fighting, no fire, absolutely no flags, no banners, no pennants, no poles with cloth. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'trojan-war-1':
    'The legendary Judgement of Paris on Mount Ida: a young shepherd prince in a simple tunic sitting on a rock on a pine-covered mountainside holding a golden apple, three goddesses in long flowing fully draped robes standing before him, one in a helmet and cloak, one with a crown, one with doves, dappled light, a blue sea far below, fully clothed, elegant and calm. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'trojan-war-2':
    'The legendary meeting of Priam and Achilles: an old king in a plain dark cloak kneeling in a lamp-lit Bronze Age tent and kissing the hand of a tall broad-shouldered Greek warrior in a bronze helmet decorated with rows of boar tusks, a large figure-eight shaped hide shield leaning on the tent pole, oil lamps, rugs, solemn grief, Mycenaean era, no iron, no 5th century hoplite armour, no violence. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'trojan-war-3':
    'The legendary wooden horse of Troy at dawn, close view: a huge crude wooden horse on rough wooden wheels in the foreground being pulled by long ropes by crowds of townspeople in simple tunics through a wide gap in a low rough wall of piled grey boulders, behind it a hillside of flat-roofed mud-brick houses climbing up to a plain mud-brick hall, pink morning sky, an empty beach far below, Bronze Age village, absolutely no towers, no battlements, no crenellations, no flags, no banners, no poles, no marble. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'trojan-war-4':
    'Greece around 750 BC: an old bard with a long grey beard holding a small wooden four-stringed lyre in his hands and singing, sitting beside a hearth fire on an earth floor in a long timber hall with a thatched roof, a circle of men, women and children in simple tunics listening, smoke drifting under dark roof beams, firelight, no windows, no glass, no book, no paper, no chair, no marble, no columns. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'trojan-war-5':
    'The 1870s dig at Hisarlik in western Turkey: workmen in loose trousers, vests and caps and a few in turbans carrying baskets of earth and pushing wooden wheelbarrows up a very deep trench cut into a hill, layers of old stone walls and rubble visible in the trench sides, a man in a dark suit and bowler hat and a woman in a long dress watching from the rim, tents, the sea far away, dusty sunlight, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'persian-empire-1':
    'Southern Iran around 550 BC: a young bearded Persian leader in a long patterned coat and a soft felt cap on a horse on a rocky ridge above a plain, a line of Persian horsemen in tall felt hats and trousers behind him, snow-capped mountains in the distance, golden light, no stirrups, no saddles with high backs. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'persian-empire-2':
    'Sardis around 550 BC: a king in a purple and gold robe with a gold collar standing in a vaulted treasury full of stacked gold bars and open chests of small gold coins, holding up one coin to the light, a bearded adviser in a Greek cloak beside him, warm torchlight on gold, ancient Lydian palace, no text on the coins. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'persian-empire-3':
    'Babylon in 539 BC: workmen in plain tunics carefully placing a clay barrel cylinder covered in tiny wedge marks into a niche of a mud-brick temple wall, a tall Persian king in a long patterned robe and a fluted crown watching, Babylonian priests in long gowns beside him, torchlight, calm ceremonial mood, no weapons. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'persian-empire-4':
    'Behistun cliff in western Iran around 520 BC: a sheer high rock face above a dusty ancient road, a stonecutter hanging from ropes and scaffolding chiselling a large carved relief of a bearded king in a long robe standing in profile with a bow, with a row of small figures roped together in front of him, tiny workers and mules far below, bright sky, no modern equipment. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'persian-empire-5':
    'Persepolis around 500 BC: the grand pale stone double staircase seen from the front, its side walls covered in long rows of relief carvings of delegations in different costumes carrying gifts and leading animals up the steps, at the top a massive stone gateway guarded by two huge stone bulls with bearded human heads and wings, a few guards in long patterned robes holding spears, clear blue sky, mountains behind, freshly built, no columns, no Greek architecture, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fall-of-rome-1':
    'The Danube in winter 376 AD: a huge crowd of Gothic families with ox-drawn wagons, bundles, children and cattle crossing a wide grey river on rafts and boats towards a muddy bank where Roman soldiers in mail shirts with oval shields and ridged helmets stand in lines watching, low grey winter light, mist, hungry and tired mood, 4th century, no plate armour, no medieval castles. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fall-of-rome-2':
    'The Battle of Adrianople 378 AD on a dusty summer plain under a hard sun: late Roman infantry in mail shirts with oval shields and ridged helmets in a tightly packed line, Gothic horsemen with long hair, trousers and cloaks charging down on them through smoke and dust, a ring of wagons on a rise in the background, 4th century, no plate armour, no stirrups, no knights, no gore. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fall-of-rome-3':
    'Rome at dawn in August 410 AD: the open arched gate in the brick city wall, a column of Gothic warriors with long hair, trousers and cloaks walking in, townspeople with bundles and children hurrying away down a paved street between late Roman buildings of brick and marble with terracotta roofs, plain round arches and colonnades, a huge round brick-and-concrete domed temple like the Pantheon behind, a little smoke rising, 5th century, no Renaissance or baroque buildings, no church spires, no bell towers, no flags, no banners, no violence shown, no bodies. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fall-of-rome-4':
    'Northern Italy 452 AD on a grassy riverbank: an elderly pope bareheaded with white hair, in a plain white tunic and a plain cloak, standing with a few unarmed clergy facing a bearded rider on a small shaggy horse who wears a plain round fur cap, surrounded by Hunnic warriors in felt caps, fur-trimmed coats and lamellar armour, tense stillness, soft evening light, 5th century, no bishop mitre, no pointed hats, no stirrups, no medieval knights, no banners, no flags, no pennants on the spears. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'fall-of-rome-5':
    'Ravenna in 476 AD: a boy of about fifteen in a purple cloak standing quietly in an imperial hall with gold mosaics and tall arched windows, handing a golden diadem towards a seated bearded Germanic general in a plain fur-trimmed cloak, courtiers watching in silence, 5th century late Roman style, no violence. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'dutch-east-india-company-1':
    'A dim wood-panelled merchants counting room in the Netherlands in 1602: men in black coats with white collars and broad black hats leaning over a long table with a large hand-drawn map of Southeast Asia, open ledgers, burlap sacks of peppercorns and a small wooden model ship, light from a tall leaded window, no flags, no emblems, no logos. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'dutch-east-india-company-2':
    'Amsterdam around 1620: a crowded open cobbled courtyard surrounded by a simple stone arcade with round arches, red brick and sandstone gabled merchant houses with stepped gables beyond, merchants in black coats, white collars and tall black hats gathering in small groups, bargaining and shaking hands, clerks writing in notebooks, grey sky, 17th century Dutch Golden Age, no awnings, no street lamps, no tables and chairs, no 19th century architecture, no flags, no signs, no text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'dutch-east-india-company-3':
    'The Banda Islands around 1625: a small pentagonal brick fort with low white-plastered walls on a green hillside above a calm turquoise bay, a smoking volcanic cone beyond, nutmeg trees with yellow fruit in the foreground, several Dutch three-masted sailing ships with plain bare masts at anchor on glassy water, peaceful, no people fighting, no flags on the ships or fort, no emblems. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'dutch-east-india-company-4':
    'Table Bay at the Cape of Good Hope around 1700: several large Dutch three-masted sailing ships at anchor in a wide bay beneath the flat-topped Table Mountain, small rowing boats carrying barrels and crates to a small star-shaped brick fort and a walled vegetable garden at the shore, warm afternoon light, no flags, no emblems, no text. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'dutch-east-india-company-5':
    'Amsterdam at dusk in December 1799: a clerk in a long dark coat locking the heavy wooden double doors of a tall brick merchants house with a large iron key, a canal in front reflecting dim lamplight, a few empty barrels against the wall, bare winter trees, melancholy end-of-an-era mood, no flags, no signs, no lettering above the door. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atlantic-slave-trade-1':
    'A 16th century Atlantic island sugar plantation: tall green sugar cane filling fields beside a stone water mill with a large wooden wheel at the foot of a tropical mountain, a few small distant workers cutting cane far away, warm morning light, no close-up of people, dignified and calm, no violence, no chains. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atlantic-slave-trade-2':
    'The coast of West Africa in the 1700s: a whitewashed coastal fort with thick walls and a tower on a rocky headland above a surf-washed beach, palm trees, a few wooden canoes on the sand, one sailing ship far out at sea, hazy golden light, no people in close-up, no violence, no chains, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atlantic-slave-trade-3':
    'A single three-masted wooden sailing ship of the 1700s with full sails crossing a vast grey-blue Atlantic Ocean under an enormous sky of heavy clouds with a golden break of light on the far horizon, seen from a great distance, no people visible, quiet and solemn, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atlantic-slave-trade-4':
    'Saint-Domingue in August 1791 at dusk: hundreds of Black men and women in simple white and blue cotton clothes and headscarves gathered in a mountain clearing around a huge tree, lit by torches, one speaker standing on a rock, tropical hills, a plantation house and cane fields far below in the valley, hopeful and solemn mood, no weapons visible, no violence, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'atlantic-slave-trade-5':
    'A candlelit London room in the 1790s: men in dark coats and women in plain bonnets (Quaker style) sitting around a long table covered with tall rolls of paper, a very long petition scroll unrolled across the wooden floor, a man in the corner writing with a quill, books and a globe, warm candlelight, no text visible on the scrolls, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'hammurabi':
    'Full figure portrait of King Hammurabi of Babylon around 1760 BC, a dignified man in his fifties with a long curled black beard and a rounded brimmed cap, a long fringed wool robe with one shoulder bare of ornaments, holding a rod and ring of authority, standing in front of a plain mud-brick palace wall with a blue sky, figure centred, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'heinrich-schliemann':
    'Full figure portrait of the archaeologist Heinrich Schliemann in 1873, a stocky man of fifty-one with round steel-rimmed glasses, a high forehead and a short grey moustache, a dark frock coat, waistcoat and stiff collar and a round hat in his hand, standing at the edge of a dig at Hisarlik with a trench and tents behind him, figure centred, no flags. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'cyrus-the-great':
    'Full figure portrait of Cyrus the Great of Persia around 540 BC, a dignified bearded man in his fifties in a long patterned purple and gold robe with wide sleeves and a soft tall crown, a hand raised calmly, standing before a plain sun-baked mud-brick palace wall and a stone gateway with carved bulls, a clear blue sky, figure centred, no Greek columns, no pediments, no domes, no crosses, no winged-disc symbols, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'attila':
    'Full figure portrait of Attila king of the Huns around 450 AD, a short broad-chested man in his forties with a sparse grey beard, a plain fur-trimmed coat and leather trousers and soft boots, a gold-trimmed belt, standing in front of a large timber hall on the open plains at dusk, a wooden cup in his hand, figure centred, no medieval plate armour, no helmet with horns. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'jan-pieterszoon-coen':
    'Full figure portrait of Jan Pieterszoon Coen in 1627, a stern man of forty with a pointed beard and a long narrow face, a black doublet and cloak with a wide flat white lace collar and a black broad-brimmed hat, standing on a quay with Dutch sailing ships and a brick fort behind him, figure centred, no flags, no emblems, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
  'olaudah-equiano':
    'Full figure portrait of Olaudah Equiano in 1789, a dignified Black man of about forty-four in a blue frock coat, white waistcoat and white cravat, short natural hair, holding an open book in one hand, standing in a plain London study with a bookshelf and a window, kind and thoughtful eyes, figure centred, no chains, no flags, no modern objects. Full-bleed picture filling the whole frame edge to edge, no white border, no black bars, no decorative frame, no readable text or lettering, no flags, no symbols or emblems.',
};

function loadTokenFromEnvFile() {
  if (process.env.REPLICATE_API_TOKEN) return process.env.REPLICATE_API_TOKEN;
  const envPath = path.join(projectRoot, '.env.local');
  if (!fs.existsSync(envPath)) return undefined;
  const match = fs.readFileSync(envPath, 'utf8').match(/^REPLICATE_API_TOKEN=(.+)$/m);
  return match ? match[1].trim() : undefined;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Replicate throttlet het aanmaken van predictions hard (6/min, burst 1) zolang het saldo onder
 * $5 staat, dus een platte loop 429't gegarandeerd. Zelfde aanpak als generate-portrait-images.mjs.
 */
async function withRetry(fn, attempts = 6) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const retryAfter = Number(err?.response?.headers?.get?.('retry-after'));
      const isThrottle = err?.response?.status === 429 || /429|throttled/i.test(err?.message ?? '');
      if (!isThrottle || attempt >= attempts) throw err;
      const waitMs = (Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 10 * attempt) * 1000;
      process.stdout.write(`throttled, waiting ${waitMs / 1000}s... `);
      await sleep(waitMs);
    }
  }
}

async function downloadTo(url, destination) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`download failed (${response.status}) for ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(destination, bytes);
  return bytes.length;
}

// Een portret (id zonder hoofdstuknummer, nu alleen `robespierre`) hoort in characters/, niet scenes/.
const PORTRET_IDS = new Set(['robespierre', 'horatio-nelson', 'hammurabi', 'heinrich-schliemann', 'cyrus-the-great', 'attila', 'jan-pieterszoon-coen', 'olaudah-equiano']);
const assetPath = (sceneId) =>
  PORTRET_IDS.has(sceneId)
    ? path.join(projectRoot, 'assets/images/characters', `${sceneId}.webp`)
    : path.join(scenesDir, `${sceneId}.webp`);

function parseArgs(argv) {
  const onlyIndex = argv.indexOf('--only');
  return {
    force: argv.includes('--force'),
    list: argv.includes('--list'),
    only:
      onlyIndex === -1
        ? undefined
        : (argv[onlyIndex + 1] ?? '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
  };
}

/** `--only julius-caesar` pakt het hele verhaal, `--only julius-caesar-3` één hoofdstuk. */
function matchesOnly(sceneId, only) {
  if (!only) return true;
  return only.some((prefix) => sceneId === prefix || sceneId.startsWith(`${prefix}-`));
}

async function main() {
  const { force, list, only } = parseArgs(process.argv.slice(2));

  const alleIds = Object.keys(scenePrompts);
  const ids = alleIds.filter((id) => matchesOnly(id, only));
  if (only) {
    for (const prefix of only) {
      if (!alleIds.some((id) => id === prefix || id.startsWith(`${prefix}-`))) {
        console.warn(`! geen prompt bekend voor "${prefix}" — overgeslagen`);
      }
    }
  }

  if (list) {
    let aanwezig = 0;
    for (const id of alleIds) {
      const bestaat = fs.existsSync(assetPath(id));
      if (bestaat) aanwezig++;
      console.log(`${bestaat ? 'aanwezig ' : 'ONTBREEKT'}  ${id}.webp`);
    }
    console.log(`\n${aanwezig}/${alleIds.length} scènebeelden aanwezig.`);
    return;
  }

  const todo = ids.filter((id) => force || !fs.existsSync(assetPath(id)));
  if (todo.length === 0) {
    console.log('Alle scènebeelden staan al in assets/images/scenes/ — niets te doen (--force overschrijft).');
    return;
  }

  const auth = loadTokenFromEnvFile();
  if (!auth) {
    console.error('REPLICATE_API_TOKEN not set (env or .env.local).');
    process.exit(1);
  }

  fs.mkdirSync(scenesDir, { recursive: true });
  const replicate = new Replicate({ auth });

  console.log(`Genereren van ${todo.length} scènebeeld(en)...\n`);

  const mislukt = [];
  for (const [index, sceneId] of todo.entries()) {
    process.stdout.write(`  [${index + 1}/${todo.length}] ${sceneId}... `);

    try {
      const output = await withRetry(() =>
        replicate.run('black-forest-labs/flux-1.1-pro', {
          input: {
            prompt: `${scenePrompts[sceneId]} ${stijlVoor(sceneId)}`,
            aspect_ratio: '16:9',
            output_format: 'webp',
            output_quality: 90,
            safety_tolerance: 2,
          },
        })
      );

      const url = typeof output === 'string' ? output : (output?.url?.() ?? output?.[0]);
      const size = await downloadTo(String(url), assetPath(sceneId));
      console.log(`opgeslagen (${Math.round(size / 1024)} KB)`);
    } catch (err) {
      // Eén geweigerde of mislukte prompt mag een run van 32 niet afbreken; aan het eind volgt
      // een overzicht en kun je die ene met --only opnieuw draaien.
      console.log(`MISLUKT — ${err.message}`);
      mislukt.push(sceneId);
    }

    if (index < todo.length - 1) await sleep(12000); // blijf onder de 6/min prediction-limiet
  }

  console.log(`\nGeschreven naar ${scenesDir}`);
  if (mislukt.length > 0) {
    console.log(`Mislukt (${mislukt.length}): ${mislukt.join(', ')}`);
    console.log(`Opnieuw proberen: node scripts/generate-scene-images.mjs --only ${mislukt.join(',')}`);
  }
  console.log('Controleer daarna dat elke sleutel een regel heeft in src/constants/scene-images.ts,');
  console.log('en draai: npx tsc --noEmit && npm run validate:content');
}

main().catch((err) => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
