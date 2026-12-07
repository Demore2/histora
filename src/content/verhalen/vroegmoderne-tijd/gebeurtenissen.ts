import type { Verhaal } from '@/constants/types';
import { CHARACTER_IMAGES } from '@/constants/character-images';
import { SCENE_IMAGES } from '@/constants/scene-images';

/**
 * Losse events van dit tijdperk (`soort: 'gebeurtenis'`, sinds 2026-10-28). Ze staan niet op de
 * routekaart of de reiskaart maar in de events-sectie op Home (`EventsSectie`), zijn korter dan
 * een biografie (4-5 hoofdstukken) en ontgrendelen geen personage.
 */

export const bestormingBastille: Verhaal = {
  id: 'storming-of-the-bastille',
  beginJaar: 1789,
  toegevoegdOp: '2026-11-05',
  titel: { en: 'The Storming of the Bastille' },
  ondertitel: { en: 'How hungry Parisians went looking for gunpowder and brought down a king' },
  teaser: { en: 'On 14 July 1789 a crowd attacked a medieval prison that held just seven prisoners. It became the day the French Revolution began.' },
  jaar: 1789,
  periodeLabel: '1789',
  soort: 'gebeurtenis',
  afbeelding: CHARACTER_IMAGES['storming-of-the-bastille'],
  portretKleur: '#5B4A3F',
  uitgelicht: false,
  volgorde: 99,
  tijdperkId: 'vroegmoderne-tijd',
  themas: ['revolutie', 'frankrijk', 'parijs', 'vrijheid', 'monarchie'],
  leestijdMinuten: 5,
  // Een event heeft geen personage (2026-10-28); het veld is verplicht en draagt de titel.
  personage: { naam: 'The Storming of the Bastille' },
  chapters: [
    {
      id: 1,
      titel: { en: 'A Kingdom Out of Money' },
      afbeelding: SCENE_IMAGES['storming-of-the-bastille-1'],
      blokken: [
        {
          type: 'afbeelding',
          bron: SCENE_IMAGES['storming-of-the-bastille-1'],
          alt: { en: 'Poor women and children queueing outside a bakery in a narrow street of old Paris, holding empty baskets.' },
          bijschrift: { en: 'Paris, 1789: a loaf of bread could cost more than half of a worker\'s daily wage.' },
        },
        { type: 'tekst', inhoud: { en: 'In 1789 France was the richest and most powerful kingdom in Europe, and it was broke. Decades of wars, including the expensive help it gave the Americans in their war of independence against Britain, had left the crown with enormous debts. Almost half of the government\'s income went on paying interest.' } },
        { type: 'tekst', inhoud: { en: 'At the same time, ordinary people were going hungry. In the summer of 1788 a violent hailstorm destroyed crops across northern France, and the winter that followed was one of the coldest anyone could remember. By the spring of 1789 bread, the food most French families lived on, cost more than it had for decades.' } },
        { type: 'kop', tekst: { en: 'Three Estates' } },
        { type: 'tekst', inhoud: { en: 'French society was divided into three "estates": the clergy, the nobility, and everyone else, the Third Estate, which made up about 97 percent of the population. The first two paid little or no tax. To raise money, King Louis XVI called a meeting of representatives of all three, the Estates-General, for the first time since 1614.' } },
        { type: 'sleutelmoment', jaar: 1789, tekst: { en: 'On 5 May the Estates-General opens at Versailles.' } },
        { type: 'tekst', inhoud: { en: 'The meeting quickly turned into a power struggle. Each estate had one vote, so the clergy and nobility could always outvote the Third Estate. In June its representatives declared that they alone were the true National Assembly of France. When they found their meeting hall locked, they gathered in an indoor tennis court nearby and swore not to separate until France had a constitution.' } },
        { type: 'weetje', tekst: { en: 'The Tennis Court Oath of 20 June 1789 was sworn in a hall for jeu de paume, an early form of tennis played with the palm of the hand. Its name means "game of the palm".' } },
      ],
    },
    {
      id: 2,
      titel: { en: 'Paris Takes Up Arms' },
      afbeelding: SCENE_IMAGES['storming-of-the-bastille-2'],
      blokken: [
        {
          type: 'afbeelding',
          bron: SCENE_IMAGES['storming-of-the-bastille-2'],
          alt: { en: 'A young man standing on a table in a crowded Parisian garden, speaking to an excited crowd wearing green leaves on their hats.' },
          bijschrift: { en: 'Palais-Royal, 12 July 1789: the call to arms.' },
        },
        { type: 'tekst', inhoud: { en: 'Louis XVI did not want to share his power. In early July, thousands of soldiers, many of them foreign regiments in French service, gathered around Paris and Versailles. Then, on 11 July, the king dismissed Jacques Necker, his finance minister and the one member of the government ordinary Parisians trusted.' } },
        { type: 'tekst', inhoud: { en: 'To many in the city it looked like the start of a crackdown: first the minister, then the Assembly, then the troops would march in. The news reached Paris on Sunday 12 July. In the gardens of the Palais-Royal, a young lawyer and journalist, Camille Desmoulins, jumped onto a table and told the crowd to arm themselves.' } },
        { type: 'kop', tekst: { en: 'Muskets, but No Powder' } },
        { type: 'tekst', inhoud: { en: 'For two days Paris was in uproar. Crowds burned the hated customs posts where taxes were collected on food entering the city, and searched everywhere for weapons. On the morning of 14 July, tens of thousands of people marched to the Hôtel des Invalides, a home for old soldiers, and carried off around 30,000 muskets and a number of cannons.' } },
        { type: 'tekst', inhoud: { en: 'But a musket is useless without gunpowder. Only days earlier, the authorities had moved some 250 barrels of it to a safer place: the old fortress of the Bastille, on the eastern edge of the city. So the crowd turned east.' } },
        { type: 'weetje', tekst: { en: 'On 12 July Desmoulins urged people to wear a green leaf as a sign of hope, and they stripped the trees bare. Green was soon dropped, because it was also the colour of the king\'s unpopular brother. Red and blue, the colours of Paris, took its place, and later the royal white was added: the French tricolour.' } },
      ],
    },
    {
      id: 3,
      titel: { en: 'The Fortress' },
      afbeelding: SCENE_IMAGES['storming-of-the-bastille-3'],
      blokken: [
        {
          type: 'afbeelding',
          bron: SCENE_IMAGES['storming-of-the-bastille-3'],
          alt: { en: 'The massive grey towers of the Bastille rising above a moat, with an armed crowd gathering in front and smoke drifting over the walls.' },
          bijschrift: { en: '14 July 1789: eight towers, walls about 24 metres high, and a crowd that would not leave.' },
        },
        { type: 'tekst', inhoud: { en: 'The Bastille had been built in the 1370s to defend Paris against the English. Later kings used it as a state prison, where people could be locked up without trial on a sealed royal order, a lettre de cachet. To Parisians its eight towers and thick walls stood for everything that was arbitrary about royal power.' } },
        { type: 'tekst', inhoud: { en: 'Its governor, Bernard-René de Launay, had a small garrison: around eighty veteran soldiers, joined a week earlier by about thirty Swiss guards. On the morning of 14 July, delegates from the crowd came in to negotiate. De Launay invited them to breakfast and pulled his cannons back from the openings in the walls, but he would not hand over the powder.' } },
        { type: 'kop', tekst: { en: 'The Drawbridge Falls' } },
        { type: 'tekst', inhoud: { en: 'Outside, the crowd grew impatient. In the early afternoon a few men climbed onto the roof of a building next to the outer wall and cut the chains of a drawbridge. It crashed down, and hundreds of people poured into the outer courtyard. The defenders opened fire. Nobody knows for certain who fired first.' } },
        { type: 'sleutelmoment', jaar: 1789, tekst: { en: 'On 14 July, after hours of fighting, the Bastille surrenders.' } },
        { type: 'tekst', inhoud: { en: 'For hours the attackers were shot down in the open courtyard. Then, in the middle of the afternoon, soldiers of the French Guards who had sided with the people arrived with cannons and aimed them at the main gate. De Launay threatened to blow up the powder store, and the whole neighbourhood with it, but his own men refused. At around five o\'clock the fortress surrendered.' } },
        { type: 'tekst', inhoud: { en: 'Around a hundred attackers had been killed, against one defender during the fighting. The anger did not end with the surrender. De Launay was dragged towards the city hall, killed in the street, and his head was carried through Paris on a pike.' } },
      ],
    },
    {
      id: 4,
      titel: { en: 'Seven Prisoners and a Key' },
      afbeelding: SCENE_IMAGES['storming-of-the-bastille-4'],
      blokken: [
        {
          type: 'afbeelding',
          bron: SCENE_IMAGES['storming-of-the-bastille-4'],
          alt: { en: 'Workers with pickaxes tearing down the stone towers of the Bastille while onlookers carry away pieces as souvenirs.' },
          bijschrift: { en: 'Within months, the Bastille had all but disappeared.' },
        },
        { type: 'tekst', inhoud: { en: 'When the crowd burst into the cells, they expected to find dungeons full of victims of royal tyranny. They found seven prisoners: four men accused of forgery, two who were considered mentally ill, and one young nobleman locked up at the request of his own family.' } },
        { type: 'weetje', tekst: { en: 'The Bastille\'s most famous prisoner, the writer known as the Marquis de Sade, was not there. He had been moved out about ten days earlier, after shouting from his window to passers-by that prisoners were being murdered inside.' } },
        { type: 'tekst', inhoud: { en: 'It did not matter. What counted was that the people of Paris had taken the king\'s fortress by force, and the king had not been able to stop them. Louis XVI pulled his troops back from the city and recalled Necker. A few days later he came to Paris himself and pinned the red and blue cockade of the revolution to his hat.' } },
        { type: 'kop', tekst: { en: 'Souvenirs' } },
        { type: 'tekst', inhoud: { en: 'The very next day, a building contractor named Pierre-François Palloy began tearing the Bastille down. He turned it into a business, selling its stones carved into small models of the fortress all over France. The Marquis de Lafayette, hero of the American war, sent the main key of the Bastille to George Washington. It still hangs at Washington\'s home, Mount Vernon.' } },
        { type: 'tekst', inhoud: { en: 'The fall of the Bastille set off a chain of events nobody could control. In August the Assembly abolished the privileges of the nobility and adopted the Declaration of the Rights of Man and of the Citizen. Three years later France became a republic, and in 1793 Louis XVI and Marie Antoinette were executed.' } },
        { type: 'weetje', tekst: { en: 'On 14 July 1789, Louis XVI wrote one word in his diary: "Rien", nothing. It was his hunting diary, and it meant he had caught nothing that day.' } },
        { type: 'tekst', inhoud: { en: 'Today nothing of the fortress is left standing on the Place de la Bastille, except a line of paving stones that marks where its walls once stood. Since 1880, 14 July has been France\'s national holiday.' } },
      ],
    },
  ],
};

/**
 * De Franse Revolutie (2026-12-07): de pilot van de overstap van personen naar een digitaal
 * geschiedenisboek met gebeurtenissen voorop. Eén event met 8 hoofdstukken en 3 korte zijhoofdstukken
 * over personen (`zijhoofdstukken`, zie `Zijhoofdstuk` in types.ts). De bestaande verhalen over de
 * Bastille, Marie Antoinette en Napoleon blijven staan: voortgang en links hangen eraan.
 * Gegenereerd uit een bronbestand; hierna met de hand onderhouden.
 */
export const franseRevolutie: Verhaal = {
  id: 'french-revolution',
  beginJaar: 1789,
  toegevoegdOp: '2026-12-07',
  titel: { en: 'The French Revolution' },
  ondertitel: { en: 'How hunger and anger turned France upside down in ten years' },
  teaser: { en: 'In 1789 France was one of the richest kingdoms in Europe, yet it was almost bankrupt, and its people were hungry and angry. In this event you follow ten years that toppled a king, created a republic and ended with a general in charge. You learn why the revolution began, how the Bastille fell, why the king was executed and how the Terror turned the revolution on itself. You also see how a young officer named Napoleon turned the chaos into his own power.' },
  jaar: 1799,
  periodeLabel: '1789-1799',
  soort: 'gebeurtenis',
  afbeelding: CHARACTER_IMAGES['french-revolution'],
  portretKleur: '#4A5A78',
  uitgelicht: false,
  volgorde: 98,
  tijdperkId: 'vroegmoderne-tijd',
  themas: ['revolutie', 'frankrijk', 'parijs', 'vrijheid', 'napoleon'],
  leestijdMinuten: 9,
  // Een event heeft geen personage; het veld is verplicht en draagt de titel.
  personage: { naam: 'The French Revolution' },
  chapters: [
    {
      id: 1,
      titel: { en: 'Why the People Were Angry' },
      afbeelding: SCENE_IMAGES['french-revolution-1'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-1'], alt: { en: 'Hungry Parisians queueing outside a bakery while a carriage of nobles passes by.' }, bijschrift: { en: 'Paris, 1789: for many families, bread was the difference between eating and starving.' } },
        { type: 'tekst', inhoud: { en: 'In 1789 France was a land of sharp contrasts. It had around 28 million people, more than any other country in western Europe, and it was home to famous writers, artists and scientists. But it was ruled by an absolute king, and its society was split into three groups, called estates.' } },
        { type: 'tekst', inhoud: { en: 'The First Estate was the clergy and the Second was the nobility. Together they were only a small fraction of the population, yet they owned a great deal of land and paid little or no tax. The Third Estate, everyone else, from lawyers and merchants to farmers and city workers, paid almost all the taxes. Peasants also owed tithes to the Church and dues to their local lord.' } },
        { type: 'kop', tekst: { en: 'Empty Pockets, Empty Stomachs' } },
        { type: 'tekst', inhoud: { en: 'The crown was deep in debt, mostly because of costly wars, including its support for the American colonists. Then the harvest of 1788 failed, and the price of bread shot up. A worker in Paris could end up spending most of his wages on bread alone.' } },
        { type: 'tekst', inhoud: { en: 'New ideas added fuel. Writers of the Enlightenment, such as Voltaire and Rousseau, argued that rulers should answer to the people and that everyone should be equal before the law. More and more people in the Third Estate asked a simple question: why should the family you are born into decide who pays and who rules?' } },
        { type: 'sleutelmoment', jaar: 1789, tekst: { en: 'The king calls the Estates-General, which had not met for 175 years.' } },
        { type: 'weetje', tekst: { en: 'Before the meeting, villages and towns across France wrote lists of complaints, called cahiers de doléances. Thousands of them survive, and they ask for things like fairer taxes, better roads and an end to the nobles\' privileges.' } },
      ],
    },
    {
      id: 2,
      titel: { en: 'The Bastille' },
      afbeelding: SCENE_IMAGES['french-revolution-2'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-2'], alt: { en: 'A crowd of Parisians attacks the Bastille, a grey fortress with eight round towers, amid clouds of gunpowder smoke.' }, bijschrift: { en: 'Paris, 14 July 1789: the people take on the fortress of the king.' } },
        { type: 'tekst', inhoud: { en: 'The Estates-General opened at Versailles on 5 May 1789. Within weeks the Third Estate had declared itself the National Assembly, and on 20 June its members swore the Tennis Court Oath: they would not separate until France had a constitution. The king seemed to give way, but at the same time he moved thousands of soldiers toward Paris.' } },
        { type: 'tekst', inhoud: { en: 'On 11 July he dismissed Jacques Necker, a minister the people trusted. Paris erupted. On 14 July crowds took some 30,000 muskets from the Invalides, but they had almost no gunpowder. They knew where to find it: in the Bastille, an old fortress with eight towers on the eastern edge of the city.' } },
        { type: 'kop', tekst: { en: 'A Prison With Seven Prisoners' } },
        { type: 'tekst', inhoud: { en: 'The Bastille held just seven prisoners that day: four forgers, two men considered insane and one nobleman locked up at his family\'s request. But to the people of Paris it stood for the king\'s power to jail anyone without a trial.' } },
        { type: 'tekst', inhoud: { en: 'After hours of fighting and talks, the governor, Bernard-René de Launay, gave up. About a hundred of the attackers were killed. De Launay was seized by the crowd on his way to the town hall and killed. The fortress that had stood for centuries had fallen in an afternoon.' } },
        { type: 'sleutelmoment', jaar: 1789, tekst: { en: 'On 14 July the Bastille falls.' } },
        { type: 'weetje', tekst: { en: '14 July is still France\'s national day. The Bastille was torn down in the months that followed, and a businessman had some of its stones carved into small models of the fortress and sold as souvenirs.' } },
      ],
    },
    {
      id: 3,
      titel: { en: 'The March on Versailles' },
      afbeelding: SCENE_IMAGES['french-revolution-3'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-3'], alt: { en: 'Thousands of Parisian women in aprons and bonnets march through the rain toward the palace of Versailles.' }, bijschrift: { en: 'October 1789: the market women of Paris march to the king.' } },
        { type: 'tekst', inhoud: { en: 'In August 1789 the Assembly ended the special privileges of the nobles and issued the Declaration of the Rights of Man and of the Citizen, which said that people are born free and equal in rights. But the king would not sign these texts, and in Paris bread was still scarce and expensive.' } },
        { type: 'tekst', inhoud: { en: 'On 5 October thousands of women, many from the market districts, marched some 20 kilometres in the rain from Paris to Versailles to demand bread. In the evening thousands of National Guardsmen, led by the Marquis de Lafayette, followed them.' } },
        { type: 'kop', tekst: { en: 'The King Comes to Paris' } },
        { type: 'tekst', inhoud: { en: 'Early the next morning part of the crowd broke into the palace, and two of the king\'s bodyguards were killed before Lafayette calmed things down. The crowd demanded that the king live in Paris. Around midday on 6 October Louis XVI, Marie Antoinette and their children left Versailles in a long, slow procession, surrounded by the crowd.' } },
        { type: 'tekst', inhoud: { en: 'From that day the royal family lived in the Tuileries Palace in the middle of Paris, watched by the people. The Assembly followed and made its home in the capital too.' } },
        { type: 'sleutelmoment', jaar: 1789, tekst: { en: 'On 6 October the royal family is brought from Versailles to Paris.' } },
        { type: 'weetje', tekst: { en: 'A famous story says a queen answered "Let them eat cake" when told the people had no bread. There is no evidence that Marie Antoinette ever said it. A similar line about a "great princess" appears in a book by Rousseau written when she was still a child in Austria.' } },
      ],
    },
    {
      id: 4,
      titel: { en: 'The King\'s Flight' },
      afbeelding: SCENE_IMAGES['french-revolution-4'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-4'], alt: { en: 'A heavy travelling carriage rushes through the night while a village innkeeper stares at it, lantern in hand.' }, bijschrift: { en: 'June 1791: the royal family tries to escape in the dark.' } },
        { type: 'tekst', inhoud: { en: 'For almost two years Louis XVI accepted, at least on paper, a new role as a constitutional monarch who shared power with the Assembly. But he disliked many of the changes, especially when the Assembly took over Church lands and demanded that priests swear loyalty to the state. In secret, he and Marie Antoinette planned to escape.' } },
        { type: 'tekst', inhoud: { en: 'On the night of 20 June 1791 the royal family slipped out of the Tuileries in disguise and set off east in a large, heavy carriage, toward the border and troops that were still loyal to the king. The carriage was so heavily stocked with food and wine for the road that it moved slowly, and the schedule fell apart.' } },
        { type: 'kop', tekst: { en: 'Recognised on the Road' } },
        { type: 'tekst', inhoud: { en: 'In Sainte-Menehould the postmaster Jean-Baptiste Drouet is said to have recognised the king, whose face was on the new paper money. He rode ahead to the town of Varennes and raised the alarm. There, the royal family was stopped, and a few days later it was brought back to Paris under guard, through crowds that stood in silence.' } },
        { type: 'sleutelmoment', jaar: 1791, tekst: { en: 'On 21 June the royal family is stopped at Varennes.' } },
        { type: 'tekst', inhoud: { en: 'The flight destroyed trust. Before leaving, the king had left behind a letter attacking the Revolution, so people now saw him as its enemy. Many who had wanted to keep a king began to ask whether France needed one at all.' } },
        { type: 'weetje', tekst: { en: 'The family travelled under false names. The king was dressed as a servant, and the governess of the royal children played the part of a rich baroness.' } },
      ],
    },
    {
      id: 5,
      titel: { en: 'The King\'s Execution' },
      afbeelding: SCENE_IMAGES['french-revolution-5'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-5'], alt: { en: 'A vast silent crowd and rows of soldiers surround a scaffold in a large Paris square on a cold winter morning.' }, bijschrift: { en: 'Paris, 21 January 1793: the end of the monarchy.' } },
        { type: 'tekst', inhoud: { en: 'After Varennes, the Assembly kept the king on the throne. But in 1792 France went to war with Austria and Prussia, the war went badly, and many suspected the king of hoping the enemy would win. On 10 August 1792 a crowd stormed the Tuileries and the monarchy fell. A new National Convention met, and in September it declared France a republic.' } },
        { type: 'tekst', inhoud: { en: 'Louis, now called plain citizen Louis Capet, was put on trial before the Convention. Papers found in a hidden iron cabinet in the Tuileries seemed to prove that he had secretly dealt with France\'s enemies.' } },
        { type: 'kop', tekst: { en: 'The Vote' } },
        { type: 'tekst', inhoud: { en: 'On 15 January 1793 the deputies found him guilty. The vote on his sentence was close: a narrow majority chose death. Some deputies wanted to spare him. Others feared that, alive, he would remain a rallying point for royalists in France and abroad.' } },
        { type: 'tekst', inhoud: { en: 'On the morning of 21 January 1793 Louis XVI was driven through the silent streets to the Place de la Révolution, today\'s Place de la Concorde. He was executed by guillotine at the age of 38. The news shocked the monarchies of Europe, and several of them soon joined the war against France.' } },
        { type: 'sleutelmoment', jaar: 1793, tekst: { en: 'On 21 January Louis XVI, once an absolute king, is executed.' } },
        { type: 'weetje', tekst: { en: 'The guillotine is named after Dr Joseph-Ignace Guillotin, who did not invent it. He argued for a quicker, more equal form of execution. The machine was designed by Antoine Louis and built by a harpsichord maker named Tobias Schmidt.' } },
      ],
    },
    {
      id: 6,
      titel: { en: 'The Terror' },
      afbeelding: SCENE_IMAGES['french-revolution-6'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-6'], alt: { en: 'A cart rolls slowly through a silent Paris street lined with citizens in red caps and tricolour flags.' }, bijschrift: { en: 'Paris, 1793-1794: a city living in fear.' } },
        { type: 'tekst', inhoud: { en: 'With the king dead, the young Republic had enemies everywhere. By spring 1793 France was at war with much of Europe, and a rebellion had broken out at home, above all in the region of the Vendée. Food was short, prices were high, and crowds in Paris demanded harsh measures against traitors.' } },
        { type: 'tekst', inhoud: { en: 'The Convention set up a Revolutionary Tribunal and, in 1793, a Committee of Public Safety: a small group of men who steered the war and the government. Maximilien Robespierre joined in July and became its best-known member.' } },
        { type: 'kop', tekst: { en: 'Suspects Everywhere' } },
        { type: 'tekst', inhoud: { en: 'The Law of Suspects of September 1793 allowed the arrest of anyone thought to be an enemy of liberty, even for something said in public. Historians estimate that hundreds of thousands of people were arrested. In October 1793 Marie Antoinette was tried and executed.' } },
        { type: 'tekst', inhoud: { en: 'In June 1794 a new law made trials even quicker and took away the defence lawyers; the only verdicts left were acquittal or death. In the end roughly 17,000 people were officially sentenced to death and executed. Many more died in overcrowded prisons or in the fighting in the Vendée.' } },
        { type: 'sleutelmoment', jaar: 1793, tekst: { en: 'In September the Law of Suspects begins the Terror.' } },
        { type: 'weetje', tekst: { en: 'The Revolution even changed time. In 1793 it introduced a new calendar with months named after the weather and nature, such as Thermidor ("heat") and Brumaire ("mist"), and a week of ten days.' } },
      ],
    },
    {
      id: 7,
      titel: { en: 'The Fall of Robespierre' },
      afbeelding: SCENE_IMAGES['french-revolution-7'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-7'], alt: { en: 'Deputies on their feet in the National Convention shout at a slim man in a powdered wig at the speaker\'s tribune.' }, bijschrift: { en: 'Paris, 27 July 1794: the Convention turns on Robespierre.' } },
        { type: 'tekst', inhoud: { en: 'By the summer of 1794 many deputies were frightened. In the spring Robespierre had sent old comrades, such as Georges Danton, to the guillotine, and nobody felt safe. Meanwhile the army was winning on the borders, so many asked why the Terror still had to continue.' } },
        { type: 'tekst', inhoud: { en: 'On 26 July Robespierre gave a long speech in the Convention, hinting that traitors were sitting among the deputies, but he did not name them. Everyone wondered the same thing: was it me? That night his enemies agreed to strike first.' } },
        { type: 'kop', tekst: { en: '9 Thermidor' } },
        { type: 'tekst', inhoud: { en: 'The next day, 27 July 1794, which the revolutionary calendar called 9 Thermidor, Robespierre tried to speak, but shouts drowned him out. The deputies voted to arrest him, his younger brother and a few close allies. Friends freed them, and they gathered at the town hall, but troops loyal to the Convention arrived that night.' } },
        { type: 'tekst', inhoud: { en: 'Robespierre was wounded in the jaw in the chaos; nobody is sure whether he shot himself or was shot. On 28 July he and about twenty of his allies were guillotined, as the crowd cheered.' } },
        { type: 'sleutelmoment', jaar: 1794, tekst: { en: 'On 28 July Robespierre is executed and the Terror ends.' } },
        { type: 'tekst', inhoud: { en: 'Prison doors opened, and the Committee lost its power. From 1795 France was governed by a Directory of five men. It was weak and unpopular, and it did not solve the country\'s problems.' } },
        { type: 'weetje', tekst: { en: 'Robespierre was known as "the Incorruptible" because he refused money, gifts and luxury. That reputation made him trusted, and later feared.' } },
      ],
    },
    {
      id: 8,
      titel: { en: 'Napoleon Takes Power' },
      afbeelding: SCENE_IMAGES['french-revolution-8'],
      blokken: [
        { type: 'afbeelding', bron: SCENE_IMAGES['french-revolution-8'], alt: { en: 'A young general in a dark blue uniform stands in a palace doorway with soldiers behind him, as startled deputies in long red robes draw back.' }, bijschrift: { en: 'Saint-Cloud, November 1799: soldiers clear the hall.' } },
        { type: 'tekst', inhoud: { en: 'The Directory was unstable. It relied on the army to stay in control, and the war went on. One young general kept winning: Napoleon Bonaparte, an artillery officer from the island of Corsica. He had made his name in 1793 at Toulon, and in 1796 and 1797 he won famous victories in Italy.' } },
        { type: 'tekst', inhoud: { en: 'In 1798 he led an expedition to Egypt. In October 1799 he returned to France, where the Directory was widely disliked. Some politicians, among them Emmanuel Joseph Sieyès, were looking for a strong general to help them change the government.' } },
        { type: 'kop', tekst: { en: '18 Brumaire' } },
        { type: 'tekst', inhoud: { en: 'On 9 November 1799, 18 Brumaire in the revolutionary calendar, the plotters used a rumour of a dangerous plot to move the two councils of parliament out of Paris to Saint-Cloud. The next day the deputies protested angrily when Napoleon appeared, and he was jostled. Soldiers, helped by his brother Lucien, who led one of the councils, cleared the hall.' } },
        { type: 'tekst', inhoud: { en: 'By the end of the night a new government of three consuls was announced, with Napoleon as First Consul. The Revolution\'s promise of equality before the law stayed, but much of the freedom of its first years did not. In 1804 Napoleon crowned himself Emperor.' } },
        { type: 'sleutelmoment', jaar: 1799, tekst: { en: 'On 9-10 November the coup of 18 Brumaire ends the Directory.' } },
        { type: 'weetje', tekst: { en: 'Napoleon was only 30 years old when he took power. Many French people greeted the coup with relief after ten years of upheaval.' } },
      ],
    },
  ],
  zijhoofdstukken: [
    {
      id: 101,
      na: 3,
      titel: { en: 'Marie Antoinette: The Queen People Blamed' },
      persoon: {
      naam: 'Marie Antoinette',
      afbeelding: CHARACTER_IMAGES['marie-antoinette'],
      verhaalId: 'marie-antoinette',
      kaart: {
        rol: { en: 'Queen of France, 1755-1793', nl: 'Koningin van Frankrijk, 1755-1793' },
        tekst: { en: 'An Austrian archduchess who married the future Louis XVI at 14 and became queen of France in 1774. She turned into the symbol of royal luxury while the country went hungry, although most of the debt came from wars. After the monarchy fell she was put on trial and guillotined in October 1793. Her story shows how a rumour can hurt more than a fact.', nl: 'Een Oostenrijkse aartshertogin die op haar veertiende trouwde met de latere Lodewijk XVI en in 1774 koningin van Frankrijk werd. Ze werd het symbool van koninklijke luxe terwijl het land honger leed, al kwam het meeste van de schuld door oorlogen. Na de val van de monarchie werd ze berecht en in oktober 1793 onder de guillotine gebracht. Haar verhaal laat zien hoe een gerucht meer pijn kan doen dan een feit.' },
      },
    },
      blokken: [
        { type: 'tekst', inhoud: { en: 'Marie Antoinette was born in Vienna in 1755, the daughter of the Austrian empress. At 14 she was married to the future Louis XVI to seal an alliance between Austria and France. She arrived in 1770 as a foreigner at a court that did not trust Austria.', nl: 'Marie Antoinette werd in 1755 in Wenen geboren als dochter van de Oostenrijkse keizerin. Op haar veertiende trouwde ze met de latere Lodewijk XVI om een bondgenootschap tussen Oostenrijk en Frankrijk te bezegelen. Ze kwam in 1770 als buitenlandse aan bij een hof dat Oostenrijk niet vertrouwde.' } },
        { type: 'tekst', inhoud: { en: 'She loved fashion, music and parties while France was sinking into debt, and gossip pamphlets accused her of wasting the nation\'s money. Most of the debt came from wars, not from her spending, but she became the face of everything people hated about the court.', nl: 'Ze hield van mode, muziek en feesten terwijl Frankrijk wegzakte in schulden, en roddelpamfletten beschuldigden haar ervan het geld van het land te verspillen. Het grootste deel van de schuld kwam van oorlogen en niet van haar uitgaven, maar ze werd het gezicht van alles wat men aan het hof haatte.' } },
        { type: 'tekst', inhoud: { en: 'The famous line "Let them eat cake" has never been shown to be hers. A very similar remark, about an unnamed princess, appears in Rousseau\'s Confessions, written when Marie Antoinette was still a child in Vienna.', nl: 'De beroemde uitspraak "Laat ze maar cake eten" is nooit als de hare aangetoond. Een bijna gelijke opmerking, over een niet bij naam genoemde prinses, staat in de Bekentenissen van Rousseau, geschreven toen Marie Antoinette nog een kind in Wenen was.' } },
        { type: 'tekst', inhoud: { en: 'At her trial she was accused of many crimes, some of them invented. On the scaffold she reportedly stepped on the executioner\'s foot and said: "Pardon me, sir, I did not do it on purpose." These are said to be her last words.', nl: 'Bij haar proces werd ze van veel misdaden beschuldigd, sommige verzonnen. Op het schavot trapte ze naar verluidt op de voet van de beul en zei: "Pardon, meneer, ik deed het niet met opzet." Dit zouden haar laatste woorden zijn geweest.' } },
        { type: 'tekst', inhoud: { en: 'After the king\'s execution she was tried and, on 16 October 1793, guillotined. She was 37.', nl: 'Na de terechtstelling van de koning werd ze berecht en op 16 oktober 1793 geguillotineerd. Ze was 37.' } },
      ],
    },
    {
      id: 102,
      na: 6,
      titel: { en: 'Robespierre: The Man Who Wanted Virtue' },
      persoon: {
      naam: 'Robespierre',
      afbeelding: CHARACTER_IMAGES['robespierre'],
      kaart: {
        rol: { en: 'Revolutionary leader, 1758-1794', nl: 'Leider van de revolutie, 1758-1794' },
        tekst: { en: 'A lawyer from Arras who was nicknamed "the Incorruptible" because he lived simply. He began as a champion of equal rights and became the best-known voice of the Terror, in which roughly 17,000 people were officially sentenced to death. He fell on 9 Thermidor and was guillotined the next day. Historians still argue whether he defended the Revolution or went too far.', nl: 'Een advocaat uit Arras die "de Onomkoopbare" werd genoemd omdat hij eenvoudig leefde. Hij begon als voorvechter van gelijke rechten en werd de bekendste stem van de Terreur, waarin zo\'n 17.000 mensen officieel ter dood werden veroordeeld. Hij viel op 9 Thermidor en werd de volgende dag geguillotineerd. Historici twisten nog steeds of hij de revolutie verdedigde of te ver ging.' },
        citaat: { tekst: { en: 'Terror is nothing other than justice, prompt, severe, inflexible.', nl: 'De terreur is niets anders dan rechtvaardigheid: snel, streng, onbuigzaam.' }, bron: { en: 'Speech to the National Convention, 5 February 1794 (English translations vary)', nl: 'Toespraak voor de Nationale Conventie, 5 februari 1794 (Engelse vertalingen verschillen)' } },
      },
    },
      blokken: [
        { type: 'tekst', inhoud: { en: 'Maximilien Robespierre was born in Arras in 1758 and became a lawyer. He was slim, neat and an earnest speaker, and he lived simply, which won him the nickname "the Incorruptible".', nl: 'Maximilien Robespierre werd in 1758 in Arras geboren en werd advocaat. Hij was slank, netjes en een ernstig spreker, en hij leefde eenvoudig, wat hem de bijnaam "de Onomkoopbare" opleverde.' } },
        { type: 'tekst', inhoud: { en: 'As a scholarship boy at a Paris school, he was once chosen to read a welcome speech to the young King Louis XVI, who was passing by. Seventeen years later he was one of the voices demanding that the same king must die.', nl: 'Als beurskind op een school in Parijs werd hij ooit gekozen om een welkomstspeech voor te lezen aan de jonge koning Lodewijk XVI, die langskwam. Zeventien jaar later was hij een van de stemmen die eisten dat diezelfde koning moest sterven.' } },
        { type: 'tekst', inhoud: { en: 'Early in the Revolution he argued for equal rights and even for ending the death penalty. Later, as a leader of the Committee of Public Safety, he came to believe that the Republic could only survive if its enemies were destroyed, and he defended the Terror.', nl: 'Vroeg in de Revolutie pleitte hij voor gelijke rechten en zelfs voor afschaffing van de doodstraf. Later, als leider van het Comité van Openbaar Heil, ging hij geloven dat de Republiek alleen kon overleven als haar vijanden werden vernietigd, en verdedigde hij de Terreur.' } },
        { type: 'tekst', inhoud: { en: 'His fall came fast. On 27 July 1794 the Convention turned on him and he was arrested; a bullet shattered his jaw, and whether it was his own or a guard\'s is still disputed. The next day he was guillotined together with about twenty of his allies.', nl: 'Zijn val kwam snel. Op 27 juli 1794 keerde de Conventie zich tegen hem en werd hij gearresteerd; een kogel verbrijzelde zijn kaak, en of die van hemzelf of van een wacht was, is nog steeds omstreden. De volgende dag werd hij samen met ongeveer twintig bondgenoten geguillotineerd.' } },
        { type: 'tekst', inhoud: { en: 'He was guillotined on 28 July 1794, at the age of 36. Historians still disagree about him: a defender of the people, or a man who went too far?', nl: 'Hij werd op 28 juli 1794 geguillotineerd, op 36-jarige leeftijd. Historici zijn het nog steeds oneens over hem: een verdediger van het volk, of een man die te ver ging?' } },
      ],
    },
    {
      id: 103,
      na: 8,
      titel: { en: 'Napoleon: From Corsica to Consul' },
      persoon: {
      naam: 'Napoleon Bonaparte',
      afbeelding: CHARACTER_IMAGES['napoleon-bonaparte'],
      verhaalId: 'napoleon-bonaparte',
      kaart: {
        rol: { en: 'General, First Consul and Emperor, 1769-1821', nl: 'Generaal, eerste consul en keizer, 1769-1821' },
        tekst: { en: 'Born on Corsica, he became a general at 24 and took power in France in 1799, aged 30. He crowned himself emperor in 1804, gave France a law code that still shapes its law, and fought wars across Europe until Waterloo in 1815. He died in exile on Saint Helena. Few people changed the map and the laws of Europe as much as he did.', nl: 'Geboren op Corsica, werd hij op zijn vierentwintigste generaal en greep in 1799, op zijn dertigste, de macht in Frankrijk. Hij kroonde zichzelf in 1804 tot keizer, gaf Frankrijk een wetboek dat het recht nog steeds bepaalt en voerde oorlogen door heel Europa tot Waterloo in 1815. Hij stierf in ballingschap op Sint-Helena. Weinig mensen veranderden de kaart en de wetten van Europa zoveel als hij.' },
      },
    },
      blokken: [
        { type: 'tekst', inhoud: { en: 'Napoleon was born in 1769 on Corsica, into a family of minor nobles, and trained as an artillery officer. The Revolution opened careers to talent, and he rose fast: at 24 he was a general.', nl: 'Napoleon werd in 1769 op Corsica geboren, in een familie van lage adel, en werd opgeleid tot artillerieofficier. De Revolutie opende loopbanen voor talent en hij steeg snel: op zijn 24e was hij generaal.' } },
        { type: 'tekst', inhoud: { en: 'He spoke French with a Corsican accent all his life, and Corsica had only become French a year before he was born. In 1795 he defended the government by firing cannon into a royalist crowd in Paris, and was then given command of an army for the war in Italy.', nl: 'Hij sprak zijn hele leven Frans met een Corsicaans accent, en Corsica was pas een jaar voor zijn geboorte Frans geworden. In 1795 verdedigde hij de regering door met kanonnen op een royalistische menigte in Parijs te schieten, en kreeg daarna het bevel over een leger voor de oorlog in Italië.' } },
        { type: 'tekst', inhoud: { en: 'After taking power in 1799 he reorganised the government, the courts and the schools, and in 1804 he made himself Emperor. His armies conquered much of Europe before he was finally beaten at Waterloo in 1815.', nl: 'Na zijn machtsovername in 1799 reorganiseerde hij het bestuur, de rechtspraak en het onderwijs, en in 1804 maakte hij zichzelf keizer. Zijn legers veroverden een groot deel van Europa voordat hij in 1815 bij Waterloo definitief werd verslagen.' } },
        { type: 'tekst', inhoud: { en: 'His Civil Code of 1804 gave the same laws to every citizen. It is still the base of the legal system in France and in many other countries.', nl: 'Zijn Burgerlijk Wetboek van 1804 gaf alle burgers dezelfde wetten. Het is nog steeds de basis van het rechtsstelsel in Frankrijk en in veel andere landen.' } },
        { type: 'tekst', inhoud: { en: 'He spent his last years in exile on the island of Saint Helena and died there in 1821.', nl: 'Hij bracht zijn laatste jaren door in ballingschap op het eiland Sint-Helena en stierf daar in 1821.' } },
      ],
    },
  ],
};

export const vroegmoderneTijdGebeurtenissen: Verhaal[] = [bestormingBastille, franseRevolutie];
