import type { Verhaal } from '@/constants/types';
import { industrieleRevolutie } from './personen';
import { industrieleRevolutieGebeurtenissen } from './gebeurtenissen';
import { industrieleRevolutieEvents } from './gebeurtenissen-nieuw';
import { industrieleRevolutieGegenereerd } from './gegenereerd';

export const verhalen: Verhaal[] = [...industrieleRevolutie, ...industrieleRevolutieGebeurtenissen, ...industrieleRevolutieEvents, ...industrieleRevolutieGegenereerd];
