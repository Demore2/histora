/**
 * Portrait images per verhaal-id (LAUNCH-PLAN.md B1).
 *
 * These are `require()`d from `assets/images/characters/`, so Metro bundles the bytes into the
 * app. Dat is het hele punt van B1: hiervoor stonden hier `via.placeholder.com`-stubs en in de
 * content-files verlopende `replicate.delivery`-URL's, die in een gepubliceerde build kapot zijn.
 * Een nieuw portret toevoegen = het bestand in `assets/images/characters/<verhaal-id>.webp`
 * zetten en hier een regel bijschrijven; het bestandsnaam-slug is altijd gelijk aan `Verhaal.id`.
 *
 * Relatieve paden (niet `@/assets/...`): assets worden door Metro opgelost, en een relatief pad
 * werkt daar altijd, onafhankelijk van tsconfig-path-resolutie.
 */

import type { ImageSourcePropType } from 'react-native';

const IMAGES = {
  // Oudheid
  'julius-caesar': require('../../assets/images/characters/julius-caesar.webp'),
  'spartacus': require('../../assets/images/characters/spartacus.webp'),
  'rome-rise': require('../../assets/images/characters/rome-rise.webp'),
  'pompeii-disaster': require('../../assets/images/characters/pompeii-disaster.webp'),
  'ashoka-maurya': require('../../assets/images/characters/ashoka-maurya.webp'),
  'alexander-the-great': require('../../assets/images/characters/alexander-the-great.webp'),
  'tutankhamun': require('../../assets/images/characters/tutankhamun.webp'),
  'socrates': require('../../assets/images/characters/socrates.webp'),
  'qin-shi-huang': require('../../assets/images/characters/qin-shi-huang.webp'),
  'hannibal': require('../../assets/images/characters/hannibal.webp'),
  'cleopatra': require('../../assets/images/characters/cleopatra.webp'),
  'nero': require('../../assets/images/characters/nero.webp'),

  // Middeleeuwen
  'joan-of-arc': require('../../assets/images/characters/joan-of-arc.webp'),
  'charlemagne': require('../../assets/images/characters/charlemagne.webp'),
  'richard-the-lionheart': require('../../assets/images/characters/richard-the-lionheart.webp'),
  'genghis-khan': require('../../assets/images/characters/genghis-khan.webp'),
  'william-the-conqueror': require('../../assets/images/characters/william-the-conqueror.webp'),
  'saladin': require('../../assets/images/characters/saladin.webp'),
  'marco-polo': require('../../assets/images/characters/marco-polo.webp'),
  'mansa-musa': require('../../assets/images/characters/mansa-musa.webp'),
  'vlad-the-impaler': require('../../assets/images/characters/vlad-the-impaler.webp'),
  'johannes-gutenberg': require('../../assets/images/characters/johannes-gutenberg.webp'),

  // Vroegmoderne Tijd
  'leonardo-da-vinci': require('../../assets/images/characters/leonardo-da-vinci.webp'),
  'galileo-galilei': require('../../assets/images/characters/galileo-galilei.webp'),
  'catherine-the-great': require('../../assets/images/characters/catherine-the-great.webp'),
  'henry-viii': require('../../assets/images/characters/henry-viii.webp'),
  'christopher-columbus': require('../../assets/images/characters/christopher-columbus.webp'),
  'martin-luther': require('../../assets/images/characters/martin-luther.webp'),
  'hernan-cortes': require('../../assets/images/characters/hernan-cortes.webp'),
  'suleiman-the-magnificent': require('../../assets/images/characters/suleiman-the-magnificent.webp'),
  'elizabeth-i': require('../../assets/images/characters/elizabeth-i.webp'),
  'louis-xiv': require('../../assets/images/characters/louis-xiv.webp'),
  'marie-antoinette': require('../../assets/images/characters/marie-antoinette.webp'),
  'mahatma-gandhi': require('../../assets/images/characters/mahatma-gandhi.webp'),
  'joseph-stalin': require('../../assets/images/characters/joseph-stalin.webp'),
  'albert-einstein': require('../../assets/images/characters/albert-einstein.webp'),
  'adolf-hitler': require('../../assets/images/characters/adolf-hitler.webp'),
  'mao-zedong': require('../../assets/images/characters/mao-zedong.webp'),
  'john-f-kennedy': require('../../assets/images/characters/john-f-kennedy.webp'),
  'neil-armstrong': require('../../assets/images/characters/neil-armstrong.webp'),

  // Industriele Revolutie
  'james-watt': require('../../assets/images/characters/james-watt.webp'),
  'florence-nightingale': require('../../assets/images/characters/florence-nightingale.webp'),
  'thomas-edison': require('../../assets/images/characters/thomas-edison.webp'),
  'napoleon-bonaparte': require('../../assets/images/characters/napoleon-bonaparte.webp'),
  'abraham-lincoln': require('../../assets/images/characters/abraham-lincoln.webp'),
  'queen-victoria': require('../../assets/images/characters/queen-victoria.webp'),
  'charles-darwin': require('../../assets/images/characters/charles-darwin.webp'),
  'nikola-tesla': require('../../assets/images/characters/nikola-tesla.webp'),
  'harriet-tubman': require('../../assets/images/characters/harriet-tubman.webp'),
  'otto-von-bismarck': require('../../assets/images/characters/otto-von-bismarck.webp'),

  // Twintigste Eeuw
  'marie-curie': require('../../assets/images/characters/marie-curie.webp'),
  'winston-churchill': require('../../assets/images/characters/winston-churchill.webp'),
  'martin-luther-king-jr': require('../../assets/images/characters/martin-luther-king-jr.webp'),

  // Hedendaags
  'steve-jobs': require('../../assets/images/characters/steve-jobs.webp'),
  'malala-yousafzai': require('../../assets/images/characters/malala-yousafzai.webp'),
  'nelson-mandela': require('../../assets/images/characters/nelson-mandela.webp'),
  // Events (2026-10-28).
  'fall-of-constantinople': require('../../assets/images/characters/fall-of-constantinople.webp'),
  'black-death': require('../../assets/images/characters/black-death.webp'),
  'fall-of-the-berlin-wall': require('../../assets/images/characters/fall-of-the-berlin-wall.webp'),
  'moon-landing': require('../../assets/images/characters/moon-landing.webp'),
  'elizabeth-ii': require('../../assets/images/characters/elizabeth-ii.webp'),
  'pope-francis': require('../../assets/images/characters/pope-francis.webp'),
  'wangari-maathai': require('../../assets/images/characters/wangari-maathai.webp'),
  'stephen-hawking': require('../../assets/images/characters/stephen-hawking.webp'),
  'angela-merkel': require('../../assets/images/characters/angela-merkel.webp'),
  'tim-berners-lee': require('../../assets/images/characters/tim-berners-lee.webp'),
  'barack-obama': require('../../assets/images/characters/barack-obama.webp'),
  // Events, 2026-11-05
  'storming-of-the-bastille': require('../../assets/images/characters/storming-of-the-bastille.webp'),
  'french-revolution': require('../../assets/images/characters/french-revolution.webp'),
  'the-pyramids': require('../../assets/images/characters/the-pyramids.webp'),
  'rise-of-greece': require('../../assets/images/characters/rise-of-greece.webp'),
  'kalinga-war': require('../../assets/images/characters/kalinga-war.webp'),
  'great-wall-of-china': require('../../assets/images/characters/great-wall-of-china.webp'),
  'charlemagnes-empire': require('../../assets/images/characters/charlemagnes-empire.webp'),
  'battle-of-hastings': require('../../assets/images/characters/battle-of-hastings.webp'),
  'the-crusades': require('../../assets/images/characters/the-crusades.webp'),
  'the-mongol-empire': require('../../assets/images/characters/the-mongol-empire.webp'),
  'malis-golden-age': require('../../assets/images/characters/malis-golden-age.webp'),
  'hundred-years-war': require('../../assets/images/characters/hundred-years-war.webp'),
  'the-printing-press': require('../../assets/images/characters/the-printing-press.webp'),
  'the-renaissance': require('../../assets/images/characters/the-renaissance.webp'),
  'columbus-americas': require('../../assets/images/characters/columbus-americas.webp'),
  'the-reformation': require('../../assets/images/characters/the-reformation.webp'),
  'fall-of-the-aztec-empire': require('../../assets/images/characters/fall-of-the-aztec-empire.webp'),
  'ottoman-golden-age': require('../../assets/images/characters/ottoman-golden-age.webp'),
  'england-breaks-with-rome': require('../../assets/images/characters/england-breaks-with-rome.webp'),
  'scientific-revolution': require('../../assets/images/characters/scientific-revolution.webp'),
  'spanish-armada': require('../../assets/images/characters/spanish-armada.webp'),
  'versailles-sun-king': require('../../assets/images/characters/versailles-sun-king.webp'),
  'rise-of-russia': require('../../assets/images/characters/rise-of-russia.webp'),
  'age-of-steam': require('../../assets/images/characters/age-of-steam.webp'),
  'napoleonic-wars': require('../../assets/images/characters/napoleonic-wars.webp'),
  'theory-of-evolution': require('../../assets/images/characters/theory-of-evolution.webp'),
  'victorian-age': require('../../assets/images/characters/victorian-age.webp'),
  'underground-railroad': require('../../assets/images/characters/underground-railroad.webp'),
  'crimean-war': require('../../assets/images/characters/crimean-war.webp'),
  'american-civil-war': require('../../assets/images/characters/american-civil-war.webp'),
  'german-unification': require('../../assets/images/characters/german-unification.webp'),
  'war-of-the-currents': require('../../assets/images/characters/war-of-the-currents.webp'),
  'horatio-nelson': require('../../assets/images/characters/horatio-nelson.webp'),
  'discovery-of-radioactivity': require('../../assets/images/characters/discovery-of-radioactivity.webp'),
  'rise-of-nazi-germany': require('../../assets/images/characters/rise-of-nazi-germany.webp'),
  'second-world-war': require('../../assets/images/characters/second-world-war.webp'),
  'atomic-bomb': require('../../assets/images/characters/atomic-bomb.webp'),
  'indias-independence': require('../../assets/images/characters/indias-independence.webp'),
  'chinese-revolution': require('../../assets/images/characters/chinese-revolution.webp'),
  'civil-rights-movement': require('../../assets/images/characters/civil-rights-movement.webp'),
  'cuban-missile-crisis': require('../../assets/images/characters/cuban-missile-crisis.webp'),
  robespierre: require('../../assets/images/characters/robespierre.webp'),
  'california-gold-rush': require('../../assets/images/characters/california-gold-rush.webp'),
  'titanic': require('../../assets/images/characters/titanic.webp'),
  'first-world-war': require('../../assets/images/characters/first-world-war.webp'),
  'russian-revolution': require('../../assets/images/characters/russian-revolution.webp'),
  'd-day': require('../../assets/images/characters/d-day.webp'),
  'chernobyl-disaster': require('../../assets/images/characters/chernobyl-disaster.webp'),
  'september-11-attacks': require('../../assets/images/characters/september-11-attacks.webp'),
  'fight-for-the-planet': require('../../assets/images/characters/fight-for-the-planet.webp'),
  'hunt-for-black-holes': require('../../assets/images/characters/hunt-for-black-holes.webp'),
  'birth-of-the-internet': require('../../assets/images/characters/birth-of-the-internet.webp'),
  'computer-in-your-pocket': require('../../assets/images/characters/computer-in-your-pocket.webp'),
  'war-in-afghanistan': require('../../assets/images/characters/war-in-afghanistan.webp'),
  'financial-crisis-2008': require('../../assets/images/characters/financial-crisis-2008.webp'),
  'covid-19-pandemic': require('../../assets/images/characters/covid-19-pandemic.webp'),
  'magna-carta': require('../../assets/images/characters/magna-carta.webp'),
  'arab-spring': require('../../assets/images/characters/arab-spring.webp'),
  'human-genome': require('../../assets/images/characters/human-genome.webp'),
  'end-of-apartheid': require('../../assets/images/characters/end-of-apartheid.webp'),
  'end-of-the-british-empire': require('../../assets/images/characters/end-of-the-british-empire.webp'),
  'babylon-hammurabi': require('../../assets/images/characters/babylon-hammurabi.webp'),
  'trojan-war': require('../../assets/images/characters/trojan-war.webp'),
  'persian-empire': require('../../assets/images/characters/persian-empire.webp'),
  'fall-of-rome': require('../../assets/images/characters/fall-of-rome.webp'),
  'dutch-east-india-company': require('../../assets/images/characters/dutch-east-india-company.webp'),
  'atlantic-slave-trade': require('../../assets/images/characters/atlantic-slave-trade.webp'),
  'hammurabi': require('../../assets/images/characters/hammurabi.webp'),
  'heinrich-schliemann': require('../../assets/images/characters/heinrich-schliemann.webp'),
  'cyrus-the-great': require('../../assets/images/characters/cyrus-the-great.webp'),
  'attila': require('../../assets/images/characters/attila.webp'),
  'jan-pieterszoon-coen': require('../../assets/images/characters/jan-pieterszoon-coen.webp'),
  'olaudah-equiano': require('../../assets/images/characters/olaudah-equiano.webp'),
};

/** De verhaal-id's waarvoor een portret in de bundel zit. */
export type PortretId = keyof typeof IMAGES;

export const CHARACTER_IMAGES: Record<PortretId, ImageSourcePropType> = IMAGES;
