import type { Verhaal } from '@/constants/types';
import { hedendaags } from './personen';
import { hedendaagsGebeurtenissen } from './gebeurtenissen';
import { hedendaagsEvents } from './gebeurtenissen-nieuw';
import { hedendaagsGegenereerd } from './gegenereerd';

export const verhalen: Verhaal[] = [...hedendaags, ...hedendaagsGebeurtenissen, ...hedendaagsEvents, ...hedendaagsGegenereerd];
