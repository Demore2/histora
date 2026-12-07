import { useMemo } from 'react';

import type { VertaaldVeld } from '@/constants/types';
import { getVertalingen, type Vertalingen } from '@/i18n';
import { useTaalStore } from '@/store/taal-store';

export function useVertaling() {
  const taal = useTaalStore((state) => state.taal);
  const setTaal = useTaalStore((state) => state.setTaal);
  const vertalingen = useMemo(() => getVertalingen(taal), [taal]);

  function t<R>(selector: (v: Vertalingen) => R): R {
    return selector(vertalingen);
  }

  function v(veld: VertaaldVeld): string {
    return veld[taal] ?? veld.en;
  }

  /**
   * `periodeLabel` van een verhaal is een Engelse tekst ("753 BC - 509 BC", "1955 - Present"). Hier
   * naar de taal van de lezer, zodat Nederlands geen "BC" toont.
   */
  function periode(label: string): string {
    if (taal === 'en') return label;
    const eind = { nl: 'v.Chr.', fr: 'av. J.-C.', de: 'v. Chr.' }[taal] ?? 'BC';
    const heden = { nl: 'heden', fr: "aujourd'hui", de: 'heute' }[taal] ?? 'Present';
    return label
      .replace(/AD (\d+)/g, '$1')
      .replace(/(\d+) AD/g, '$1')
      .replace(/(\d+) BC/g, `$1 ${eind}`)
      .replace(/Present/g, heden)
      .replace(/^c\. /, taal === 'nl' ? 'ca. ' : 'c. ');
  }

  return { t, v, taal, setTaal, periode };
}
