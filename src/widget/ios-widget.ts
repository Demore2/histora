import { Platform } from 'react-native';

import { getVertalingen } from '@/i18n';
import { useTaalStore } from '@/store/taal-store';
import { useVoortgangStore } from '@/store/voortgang-store';
import { wachtOpHydratie } from '@/store/sync-hulp';
import { useWinkelStore } from '@/store/winkel-store';
import { bepaalStreakStand, FASE_KLEUR, type WeekDag } from '@/widget/streak-fase';

/**
 * De iOS-kant van de streak-widget (1.5.5): de app schrijft, de WidgetKit-extensie in
 * `targets/widget/` leest. Zelfde rol als `vernieuw-widget.ts` voor Android, en wordt vanuit
 * `vernieuwStreakWidget()` aangeroepen, dus op precies dezelfde momenten (streak, taal, bevriezers,
 * app naar de achtergrond).
 *
 * **De Swift-kant rekent niets uit.** iOS laat een widget niet zelf draaien op het moment dat de
 * fase van de vos verandert (12:00, 18:00, 22:00, middernacht), maar wél een tijdlijn met
 * vooraf geplande ingangen. Daarom rekent `bepaalStreakStand` hier de stand voor elk van die
 * momenten in de komende 48 uur uit en schrijft de hele lijst weg; de extensie speelt hem af.
 * Eén bron van waarheid voor de fases, de kleuren en de zinnen (`FASE_KLEUR`, `widget.zinnen`).
 *
 * Alleen op iOS en nooit gooien: lui `require` achter een `Platform`-controle, in de vorm van
 * `vernieuw-widget.ts`. De native module zit pas vanaf de eerste build mét de extensie in de app;
 * in een oudere build is de aanroep een stille no-op.
 */
export const IOS_APP_GROUP = 'group.com.chronicles.historyapp';
/** De sleutel in de gedeelde UserDefaults, en de `kind` van de widget in Swift. Wijzig ze samen. */
const SLEUTEL = 'streakWidget';
const WIDGET_KIND = 'StreakWidget';

/** Uren waarop een fase begint of de dag omslaat (zie `streak-fase.ts`). */
const OMSLAGUREN = [0, 12, 18, 22];
const VOORUIT_UUR = 48;

type Opslag = {
  set: (sleutel: string, waarde: string) => void;
};
type Module = typeof import('@bacons/apple-targets');

let geladen: { opslag: Opslag; module: Module } | null | undefined;

function laad() {
  if (geladen !== undefined) return geladen;
  if (Platform.OS !== 'ios') return (geladen = null);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const module = require('@bacons/apple-targets') as Module;
    geladen = { opslag: new module.ExtensionStorage(IOS_APP_GROUP), module };
  } catch (fout) {
    if (__DEV__) console.warn('[widget] iOS niet beschikbaar:', fout);
    geladen = null;
  }
  return geladen;
}

/** Nu, plus elk omslagmoment in de komende 48 uur. */
function momenten(nu: Date): Date[] {
  const lijst = [nu];
  for (let uur = 0; uur <= VOORUIT_UUR; uur += 1) {
    const t = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate(), nu.getHours() + uur, 0, 0, 0);
    if (t.getTime() > nu.getTime() && OMSLAGUREN.includes(t.getHours())) lijst.push(t);
  }
  return lijst;
}

const WEEKCODE: Record<string, number> = { gelezen: 1, bevroren: 2 };
const weekCode = (dag: WeekDag): number => (dag ? WEEKCODE[dag] : 0);

let bezig = false;

/**
 * Schrijft de tijdlijn naar de gedeelde opslag en vraagt WidgetKit hem opnieuw te lezen. Wacht op
 * de hydratie van de stores: dit draait vlak na het opstarten, en een vroege schrijfbeurt zou de
 * beginwaarde (streak 0, slapende vos) over de echte stand heen zetten.
 */
export function schrijfIosWidget(): void {
  const l = laad();
  if (!l || bezig) return;
  bezig = true;
  void (async () => {
    try {
      await Promise.all([
        wachtOpHydratie(useVoortgangStore),
        wachtOpHydratie(useTaalStore),
        wachtOpHydratie(useWinkelStore),
      ]);
      const { streakDagen, laatsteActiviteitDatum } = useVoortgangStore.getState();
      const { bevriezers, bevrorenDagen } = useWinkelStore.getState();
      const s = getVertalingen(useTaalStore.getState().taal).widget;

      const ingangen = momenten(new Date()).map((moment) => {
        const stand = bepaalStreakStand(streakDagen, laatsteActiviteitDatum, moment, {
          bevriezers,
          bevrorenDagen,
        });
        return {
          t: moment.getTime(),
          fase: stand.fase,
          dagen: stand.dagen,
          dagenTekst: s.dagen(stand.dagen),
          zin: s.zinnen[stand.fase],
          week: stand.week.map(weekCode),
          vandaag: stand.vandaagIndex,
          van: FASE_KLEUR[stand.fase].van,
          naar: FASE_KLEUR[stand.fase].naar,
        };
      });

      l.opslag.set(SLEUTEL, JSON.stringify({ v: 1, weekdagen: [...s.weekdagen], ingangen }));
      l.module.ExtensionStorage.reloadWidget(WIDGET_KIND);
    } catch (fout) {
      if (__DEV__) console.warn('[widget] iOS schrijven mislukt:', fout);
    } finally {
      bezig = false;
    }
  })();
}
