import { haalVerhalenVandaagOp, logVerhaalGeopend } from '@/lib/leeslimiet';
import { useAbonnementStore, verhalenVanVandaag } from '@/store/abonnement-store';
import { wachtOpSessie } from '@/store/auth-store';
import { useStoryProgressStore } from '@/store/story-progress-store';
import { wachtOpHydratie } from '@/store/sync-hulp';

/**
 * De poort van de dagelijkse leeslimiet voor gratis lezers, voorheen een effect in `chapters.tsx`.
 *
 * - `tel: false` (het hoofdstukoverzicht): kijkt alleen of dit verhaal open mag, schrijft niets.
 *   Alleen kijken kost geen van de twee gratis verhalen van de dag.
 * - `tel: true` (de reader, het enige scherm waar echt gelezen wordt): schrijft het verhaal bij als
 *   geopend vandaag. Alle ingangen (verder lezen, deeplink, volgend hoofdstuk) komen in de reader
 *   uit, dus de limiet is niet te omzeilen door het overzicht over te slaan. Idempotent: een al
 *   geteld verhaal telt de rest van de dag niet nog eens (lokaal en op de server).
 *
 * `afgebroken` laat de aanroeper (een effect dat opruimt) de ronde laten stoppen.
 */
export async function controleerLeesToegang(
  verhaalId: string,
  aantalHoofdstukken: number,
  tel: boolean,
  afgebroken: () => boolean
): Promise<'uitgelezen' | 'toegestaan' | 'limiet' | 'afgebroken'> {
  // Eerst wachten tot beide stores uit AsyncStorage gelezen zijn, anders kijken we vlak na een
  // koude start naar lege beginwaarden.
  await Promise.all([wachtOpHydratie(useStoryProgressStore), wachtOpHydratie(useAbonnementStore)]);
  if (afgebroken()) return 'afgebroken';

  // Een verhaal dat je al helemaal uit hebt kost geen plek.
  const gelezen = useStoryProgressStore.getState().getChapterProgress(verhaalId);
  if (aantalHoofdstukken > 0 && gelezen.completedChapters.length >= aantalHoofdstukken) {
    return 'uitgelezen';
  }

  // Wat de server voor vandaag kent erbij leggen, vóór de poort (zie `leeslimiet.ts`).
  // `wachtOpSessie()` en niet `getState().user?.id`: bij een koude start is de sessie er nog niet.
  const userId = await wachtOpSessie();
  if (afgebroken()) return 'afgebroken';
  if (userId) {
    const server = await haalVerhalenVandaagOp(userId);
    if (afgebroken()) return 'afgebroken';
    if (server) {
      useAbonnementStore.getState().voegServerVerhalenSamen(server.dagSleutel, server.verhaalIds);
    }
  }

  const abonnement = useAbonnementStore.getState();
  if (!abonnement.magVerhaalOpenen(verhaalId)) return 'limiet';

  if (tel) {
    const wasAlGeteld = verhalenVanVandaag(abonnement).includes(verhaalId);
    abonnement.registreerVerhaalGeopend(verhaalId);
    // Alleen de eerste keer vandaag een rij schrijven: de tabel is een append-only logboek.
    if (userId && !wasAlGeteld) logVerhaalGeopend(userId, verhaalId);
  }
  return 'toegestaan';
}
