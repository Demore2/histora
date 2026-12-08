// ota-check.mjs: houdt een OTA naar 1.5.3 tegen zolang de pakketten van 1.5.4 geïnstalleerd zijn.
// Die JS past niet bij de native kant van 1.5.3 en kan de app laten crashen.
import { readFileSync } from 'node:fs';

const json = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const rn = json('node_modules/react-native/package.json').version;
if (json('app.json').expo.version === '1.5.3' && rn !== '0.86.0') {
  console.error(`OTA gestopt: react-native ${rn} hoort bij 1.5.4, de app in de winkel is 1.5.3 (0.86.0). Zie handboek/release-eas-store.md.`);
  process.exit(1);
}
