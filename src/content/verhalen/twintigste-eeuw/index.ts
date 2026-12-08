import type { Verhaal } from '@/constants/types';
import { twintigsteEeuw } from './personen';
import { twintigsteEeuwGebeurtenissen } from './gebeurtenissen';
import { twintigsteEeuwEvents } from './gebeurtenissen-nieuw';
import { twintigsteEeuwGegenereerd } from './gegenereerd';

export const verhalen: Verhaal[] = [...twintigsteEeuw, ...twintigsteEeuwGebeurtenissen, ...twintigsteEeuwEvents, ...twintigsteEeuwGegenereerd];
