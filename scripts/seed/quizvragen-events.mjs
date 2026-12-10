// Zet de quizvragen van de events (Franse Revolutie + Oudheid + Middeleeuwen + Vroegmoderne tijd) in story_quizzes. Voegt toe en
// verplaatst vier oude Rome-vragen (zie OUD_ROME); niets wordt verwijderd;
// opnieuw draaien verdubbelt niets. story_catalog pas bij livegang (npm run sync:verhaalcatalogus):
// anders raadt de push events aan die nog niet in de live app staan.
import fs from 'node:fs';
import { maakSupabase } from '../interactief-hulp.mjs';

const SETS = {
  'french-revolution': 'french-revolution', 'rome-rise-hoofdstuk-5-8': 'rome-rise', 'the-pyramids': 'the-pyramids',
  'rise-of-greece': 'rise-of-greece', 'kalinga-war': 'kalinga-war', 'great-wall-of-china': 'great-wall-of-china',
  'charlemagnes-empire': 'charlemagnes-empire', 'battle-of-hastings': 'battle-of-hastings', 'the-crusades': 'the-crusades', 'the-mongol-empire': 'the-mongol-empire', 'malis-golden-age': 'malis-golden-age', 'hundred-years-war': 'hundred-years-war', 'the-printing-press': 'the-printing-press',
  'the-renaissance': 'the-renaissance', 'columbus-americas': 'columbus-americas', 'the-reformation': 'the-reformation', 'fall-of-the-aztec-empire': 'fall-of-the-aztec-empire', 'ottoman-golden-age': 'ottoman-golden-age', 'england-breaks-with-rome': 'england-breaks-with-rome', 'scientific-revolution': 'scientific-revolution', 'spanish-armada': 'spanish-armada', 'versailles-sun-king': 'versailles-sun-king', 'rise-of-russia': 'rise-of-russia',
  'age-of-steam': 'age-of-steam', 'napoleonic-wars': 'napoleonic-wars', 'theory-of-evolution': 'theory-of-evolution', 'victorian-age': 'victorian-age', 'underground-railroad': 'underground-railroad', 'crimean-war': 'crimean-war', 'american-civil-war': 'american-civil-war', 'german-unification': 'german-unification', 'war-of-the-currents': 'war-of-the-currents',
  'discovery-of-radioactivity': 'discovery-of-radioactivity', 'rise-of-nazi-germany': 'rise-of-nazi-germany', 'second-world-war': 'second-world-war', 'atomic-bomb': 'atomic-bomb', 'indias-independence': 'indias-independence', 'chinese-revolution': 'chinese-revolution', 'civil-rights-movement': 'civil-rights-movement', 'cuban-missile-crisis': 'cuban-missile-crisis',
  'fight-for-the-planet': 'fight-for-the-planet', 'hunt-for-black-holes': 'hunt-for-black-holes', 'birth-of-the-internet': 'birth-of-the-internet', 'computer-in-your-pocket': 'computer-in-your-pocket', 'war-in-afghanistan': 'war-in-afghanistan', 'financial-crisis-2008': 'financial-crisis-2008', 'covid-19-pandemic': 'covid-19-pandemic', 'end-of-apartheid': 'end-of-apartheid', 'end-of-the-british-empire': 'end-of-the-british-empire',
  'babylon-hammurabi': 'babylon-hammurabi', 'trojan-war': 'trojan-war', 'persian-empire': 'persian-empire', 'fall-of-rome': 'fall-of-rome', 'dutch-east-india-company': 'dutch-east-india-company', 'atlantic-slave-trade': 'atlantic-slave-trade', 'magna-carta': 'magna-carta', 'arab-spring': 'arab-spring', 'human-genome': 'human-genome',
};
const rijen = Object.entries(SETS).flatMap(([bestand, story_id]) =>
  JSON.parse(fs.readFileSync(new URL(`./quizvragen/${bestand}.json`, import.meta.url), 'utf8')).nieuw.map((q) => ({
    story_id, chapter_index: q.chapter_index, question: q.question, options: q.options,
    correct_answer: q.correct_answer, explanation: q.explanation, vertalingen: q.vertalingen,
  }))
);
const gemaakt = maakSupabase();
const client = gemaakt.client ?? gemaakt;
const ids = Object.values(SETS);
const toon = async (kop) => {
  const { data, error } = await client.from('story_quizzes').select('story_id, chapter_index').in('story_id', ids);
  if (error) throw error;
  console.log(kop, ids.map((id) => `${id}: ${data.filter((r) => r.story_id === id).map((r) => r.chapter_index).sort((a, b) => a - b)}`));
};
console.log(rijen.length, 'vragen; fout:', rijen.filter((r) => r.options.length !== 4 || !r.options[r.correct_answer] || Object.values(r.vertalingen).some((v) => v.options.length !== 4)).length);
await toon('voor');
// Resten van de oude, langere Rome-versie: van hoofdstuk 5-8 naar 105-108 (blijven in de trivia).
// Terugdraaien = chapter_index weer min 100.
const OUD_ROME = {
  '81b6c5b8-51e1-4cfb-93dc-18616eb92038': 105, '1650234f-d1ca-420e-af2e-60c271b435c4': 106,
  '9fced899-fb10-412f-912f-bde736ca33f8': 107, '005f7bcc-c592-4c1a-8b78-2da246bef391': 108,
};
if (process.argv.includes('--apply')) {
  for (const [id, chapter_index] of Object.entries(OUD_ROME)) {
    const { error } = await client.from('story_quizzes').update({ chapter_index }).eq('id', id);
    if (error) throw error;
  }
  const { error } = await client.from('story_quizzes').upsert(rijen, { onConflict: 'story_id,chapter_index,question', ignoreDuplicates: true });
  if (error) throw error;
  await toon('na');
}
