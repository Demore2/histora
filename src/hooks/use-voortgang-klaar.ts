import { useSyncExternalStore } from 'react';

import { useStoryProgressStore } from '@/store/story-progress-store';
import { useVoortgangStore } from '@/store/voortgang-store';
import { useZijhoofdstukStore } from '@/store/zijhoofdstuk-store';

function abonneer(herteken: () => void): () => void {
  const stops = [
    useStoryProgressStore.persist.onFinishHydration(herteken),
    useVoortgangStore.persist.onFinishHydration(herteken),
    useZijhoofdstukStore.persist.onFinishHydration(herteken),
  ];
  return () => stops.forEach((stop) => stop());
}

const isKlaar = () =>
  useStoryProgressStore.persist.hasHydrated() &&
  useVoortgangStore.persist.hasHydrated() &&
  useZijhoofdstukStore.persist.hasHydrated();

/** Of de voortgangsstores uit AsyncStorage zijn ingelezen (zelfde reden als bij `ReisKaart`: geen verkeerde eerste stand). */
export function useVoortgangKlaar(): boolean {
  return useSyncExternalStore(abonneer, isKlaar, () => false);
}
