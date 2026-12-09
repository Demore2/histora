import { FPS } from './catalogus';

export const sec = (s: number) => Math.round(s * FPS);
const klem = (x: number) => Math.min(1, Math.max(0, x));
const zachtQ = (q: number) => q * q * (3 - 2 * q);
const mix = (a: any, b: any, q: number): any => (Array.isArray(a) ? a.map((x: number, i: number) => x + (b[i] - x) * q) : a + (b - a) * q);

/**
 * Waarde die kan bewegen over de shot: een getal/lijst, of {van, naar, t0?, t1?, ease?} (t in seconden vanaf shotstart).
 * f = frame in de shot, n = lengte van de shot in frames.
 */
export const val = (v: any, f: number, n: number): any => {
  if (v && typeof v === 'object' && !Array.isArray(v) && 'naar' in v) {
    const a = (v.t0 ?? 0) * FPS, b = v.t1 !== undefined ? v.t1 * FPS : n;
    const q = klem((f - a) / Math.max(1, b - a));
    return mix(v.van, v.naar, v.ease === 'zacht' ? zachtQ(q) : q);
  }
  return v;
};
/** Is iets zichtbaar op tijdstip f? (van/tot in seconden) */
export const zichtbaar = (o: { van?: number; tot?: number }, f: number) => f >= (o.van ?? 0) * FPS && (o.tot === undefined || f < o.tot * FPS);
