import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/**
 * Welke korte zijhoofdstukken over personen (`Verhaal.zijhoofdstukken`) je hebt gelezen — en dus welke
 * personen je "ontmoet" hebt (pilot "French Revolution", 2026-12-07).
 *
 * Bewust een eigen, **alleen lokale** store en niet `story-progress-store`: daar is
 * `completedChapters` een getallenlijst die naar de server synchroniseert en op een tiental plekken
 * als "aantal gelezen hoofdstukken" wordt geteld, dus een zijhoofdstuk erin zou "chapter 9 of 8",
 * de percentages en de uitgelezen-controle verstoren. Gevolg: de gelezen zijhoofdstukken
 * synchroniseren nog niet naar een ander toestel (voor de pilot geaccepteerd; zie het handboek).
 * Sleutel: `<verhaal-id>#<zijhoofdstuk-id>`, waarde: het moment van lezen.
 */
type ZijhoofdstukState = {
  gelezen: Record<string, number>;
  markeerGelezen: (verhaalId: string, zijId: number) => void;
  isGelezen: (verhaalId: string, zijId: number) => boolean;
  reset: () => void;
};

export const zijSleutel = (verhaalId: string, zijId: number) => `${verhaalId}#${zijId}`;

export const useZijhoofdstukStore = create<ZijhoofdstukState>()(
  persist(
    (set, get) => ({
      gelezen: {},
      markeerGelezen: (verhaalId, zijId) =>
        set((state) => ({
          gelezen: { ...state.gelezen, [zijSleutel(verhaalId, zijId)]: state.gelezen[zijSleutel(verhaalId, zijId)] ?? Date.now() },
        })),
      isGelezen: (verhaalId, zijId) => zijSleutel(verhaalId, zijId) in get().gelezen,
      reset: () => set({ gelezen: {} }),
    }),
    { name: 'zijhoofdstuk-storage', storage: createJSONStorage(() => AsyncStorage) }
  )
);
