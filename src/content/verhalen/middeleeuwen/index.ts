import type { Verhaal } from '@/constants/types';
import { middeleeuwen } from './personen';
import { middeleeuwenGebeurtenissen } from './gebeurtenissen';
import { middeleeuwenEvents } from './gebeurtenissen-nieuw';
import { middeleeuwenGegenereerd } from './gegenereerd';

export const verhalen: Verhaal[] = [...middeleeuwen, ...middeleeuwenGebeurtenissen, ...middeleeuwenEvents, ...middeleeuwenGegenereerd];
