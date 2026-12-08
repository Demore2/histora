import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ImageSourcePropType } from 'react-native';

export type IoniconNaam = ComponentProps<typeof Ionicons>['name'];

export type TaalCode = 'en' | 'nl' | 'fr' | 'de';

// Een stukje zichtbare tekst per taal. 'en' is verplicht en dient als
// terugval wanneer een taal ontbreekt (bv. content die nog niet vertaald is).
export type VertaaldVeld = { en: string } & Partial<Record<Exclude<TaalCode, 'en'>, string>>;

export type Continent = {
  id: string;
  naam: VertaaldVeld;
  actief: boolean;
};

export type Regio = {
  id: string;
  naam: VertaaldVeld;
  continentId: string;
  iso2: string;
  actief: boolean;
};

export type Tijdperk = {
  id: string;
  nummer: number;
  titel: VertaaldVeld;
  periode: VertaaldVeld;
  korteBeschrijving: VertaaldVeld;
  kleur: string;
  /** Whether this era has enough content to show on Home yet (REFACTOR-PLAN.md R4 / open decision 4). */
  actief: boolean;
};

/**
 * Een blok is één zichtbaar element in een hoofdstuk, gerenderd door `blok-weergave.tsx`.
 *
 * `kop`, `weetje` en `sleutelmoment` zijn toegevoegd in LAUNCH-PLAN.md B3: met alleen `tekst`,
 * `afbeelding` en `citaat` las een hoofdstuk als een muur van identieke alinea's. Een nieuw type
 * toevoegen betekent altijd drie plekken: hier, een tak in `blok-weergave.tsx`, én een case in
 * `scripts/validate-content.mjs` (anders faalt `npm run validate:content` erop) — plus
 * `telWoordenInBlok` in `src/content/leestijd.ts` als het blok leesbare tekst toont.
 */
export type Blok =
  /** Gewone alinea. */
  | { type: 'tekst'; inhoud: VertaaldVeld }
  /**
   * Scènebeeld. `bron` is een gebundeld asset (`SCENE_IMAGES['<verhaal-id>-<hoofdstuk>']`), geen
   * URL — zelfde reden als bij `Verhaal.afbeelding` (LAUNCH-PLAN.md B1/B2).
   */
  | { type: 'afbeelding'; bron: ImageSourcePropType; alt: VertaaldVeld; bijschrift?: VertaaldVeld }
  | { type: 'citaat'; tekst: VertaaldVeld; bron: VertaaldVeld }
  /** Tussenkop; breekt een lange reeks alinea's op. */
  | { type: 'kop'; tekst: VertaaldVeld }
  /** "Wist je dat"-callout in de tijdperkkleur. */
  | { type: 'weetje'; tekst: VertaaldVeld }
  /** Jaartal in de kantlijn met één zin erbij. Negatief = voor Christus. */
  | { type: 'sleutelmoment'; jaar: number; tekst: VertaaldVeld };

export type Chapter = {
  id: number;
  titel: VertaaldVeld;
  /** Scènebeeld voor de hoofdstuktegel — `SCENE_IMAGES['<verhaal-id>-<hoofdstuk>']`. */
  afbeelding?: ImageSourcePropType;
  blokken: Blok[];
};

/**
 * Het kleine kaartje dat opent als je op een ontmoet persoon tikt (Home, "People you have met"):
 * een regel over wie het was, 2 tot 4 korte zinnen over waarvan hij bekend is en waarom dat telt, en
 * eventueel een citaat dat naar een echte bron te herleiden is. Zonder `kaart` valt de app terug op
 * `ondertitel` + `teaser` van het persoonsverhaal.
 */
export type Persoonskaart = {
  rol: VertaaldVeld;
  tekst: VertaaldVeld;
  citaat?: { tekst: VertaaldVeld; bron: VertaaldVeld };
};

/**
 * Een kort zijhoofdstuk over een persoon, los van de hoofdlijn van een event (pilot "French Revolution",
 * 2026-12-07). Het staat **niet** in `Verhaal.chapters`: het telt niet mee voor "chapter n of 8", het
 * hoeft niet gelezen om verder te mogen, en het komt niet in `story-progress-store` (dat heeft
 * `completedChapters` als getallenlijst die op de server synchroniseert en overal als aantal gelezen
 * wordt). Gelezen-status staat lokaal in `zijhoofdstuk-store`. `id` is >= 100, zodat het nooit botst met
 * een hoofdstuk-id; hij gaat als `chapterId` mee in de reader-route.
 */
export type Zijhoofdstuk = {
  id: number;
  /** Het zijhoofdstuk staat in de lijst direct na dit hoofdstuk en opent zodra dat hoofdstuk gelezen is. */
  na: number;
  titel: VertaaldVeld;
  /** De persoon: naam (onvertaald), rond portret, en waar bestaand het id van zijn volledige verhaal. */
  persoon: { naam: string; afbeelding?: ImageSourcePropType; verhaalId?: string; kaart?: Persoonskaart };
  blokken: Blok[];
};

export type Verhaal = {
  id: string;
  titel: VertaaldVeld;
  ondertitel: VertaaldVeld;
  teaser: VertaaldVeld;
  jaar: number;
  /**
   * Het jaar waarin het verhaal begint (negatief = v.Chr.): een geboortejaar, of het begin van de
   * gebeurtenis. Bepaalt de plek op de tijdlijn van de reiskaart op Home (`getTijdlijn()`), binnen
   * het tijdperk. **Verplicht**, zodat een nieuw verhaal niet stilletjes buiten de volgorde valt.
   * `jaar` is iets anders: dat is het eindpunt (sterfjaar), en Rome eindigt pas in 27 v.Chr.
   */
  beginJaar: number;
  /**
   * De dag waarop het verhaal aan de app is toegevoegd (`'YYYY-MM-DD'`). Bepaalt de volgorde van
   * "New hot topics" op Home: het nieuwste staat helemaal links (`getNieuwToegevoegd()`).
   * **Verplicht**, net als `beginJaar`: zet hier bij een nieuw verhaal de datum van vandaag.
   */
  toegevoegdOp: string;
  periodeLabel: string;
  /** Whether this story is about a person or an event (REFACTOR-PLAN.md R8). */
  soort: 'persoon' | 'gebeurtenis';
  /**
   * Portrait/cover image source for the figure, used by the era-row card (REFACTOR-PLAN.md R4).
   * Vul dit met `CHARACTER_IMAGES['<verhaal-id>']` — een gebundeld `require()`-asset, geen URL
   * (LAUNCH-PLAN.md B1). `ImageSourcePropType` laat een remote `{ uri }` nog steeds toe, maar
   * dat is bewust niet meer wat de content gebruikt.
   */
  afbeelding?: ImageSourcePropType;
  /** Fallback hex color for the portrait card when afbeelding is absent (REFACTOR-PLAN.md R8). */
  portretKleur: string;
  /** Whether this story is eligible for the Home "uitgelicht" hero slot. */
  uitgelicht?: boolean;
  /** Display order within its tijdperk, e.g. for the ~5 figures shown on Home (REFACTOR-PLAN.md R4). */
  volgorde?: number;
  tijdperkId: string;
  themas: string[];
  leestijdMinuten: number;
  chapters: Chapter[];
  /** Korte zijhoofdstukken over personen (alleen events met het boek-overzicht). */
  zijhoofdstukken?: Zijhoofdstuk[];
  /** Character name for unlock system (REFACTOR-PLAN.md R8b). */
  personage: {
    naam: string;
  };
};

export type Collectie = {
  id: string;
  titel: VertaaldVeld;
  label: VertaaldVeld;
  beschrijving: VertaaldVeld;
  kleur: string;
  icoonNaam: IoniconNaam;
  verhaalIds: string[];
};
