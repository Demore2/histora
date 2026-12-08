import type { Verhaal } from '@/constants/types';
import { oudheidPersonen } from './personen';
import { oudheidGebeurtennissen } from './gebeurtenissen';
import { oudheidEvents } from './gebeurtenissen-nieuw';
import { oudheidGegenereerd } from './gegenereerd';

export const verhalen: Verhaal[] = [
  ...oudheidPersonen,
  ...oudheidGebeurtennissen,
  ...oudheidEvents,
  ...oudheidGegenereerd,
];
