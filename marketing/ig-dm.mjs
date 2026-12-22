// Bediening van de DM-automaat (edge function `ig-dm`). 
//   node marketing/ig-dm.mjs test_lezen
//   node marketing/ig-dm.mjs test_dm <instagramnaam>   (stuurt ÉÉN echte DM)
//   node marketing/ig-dm.mjs droog   (wie zou nu een DM krijgen? verstuurt niets)
import { readFileSync } from 'node:fs';

const env = Object.fromEntries(
  readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .map((r) => r.match(/^([A-Z_0-9]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].trim().replace(/^["']|["']$/g, '')]),
);
const actie = process.argv[2] ?? 'test_lezen';
const r = await fetch(`${env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/ig-dm`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-trial-secret': env.IG_TRIAL_SECRET },
  body: JSON.stringify(actie === 'droog' ? { action: 'ronde', droog: true } : { action: actie, naam: process.argv[3] }),
  signal: AbortSignal.timeout(60_000),
});
console.log(r.status, JSON.stringify(await r.json(), null, 1));
