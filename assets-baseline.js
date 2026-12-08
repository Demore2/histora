/**
 * Asset selection voor EAS Update: een OTA stuurt alleen de assets mee die NIET in de native build
 * zitten (limiet: 1000 bestanden per update, zie handboek/release-eas-store.md).
 *
 * `assets-in-build.json` = de md5's die de build van `versie` op Android én iOS insluit, uit een
 * volledige export. Niet uit een mapscan: een bestand dat wel in assets/ staat maar nergens gebruikt
 * wordt, zit niet in de build. `app.config.js` zet alles wat niet op de lijst staat in
 * `updates.assetPatternsToBeBundled`. Hoort de lijst niet bij `expo.version`, dan gaat alles mee.
 *
 * Schrijven: `npm run baseline:assets`, één keer per versie, na het ophogen en vóór de build.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const BESTAND = path.join(__dirname, 'assets-in-build.json');
// De fonts erbij, zodat een nieuwe iconenset via een OTA ook meegaat.
const MAPPEN = ['assets', 'src', 'node_modules/@expo/vector-icons/build/vendor', 'node_modules/@expo-google-fonts'];
const GEEN_ASSET = /\.([cm]?[jt]sx?|json|map|md|html|css)$/;

function bestandenIn(map) {
  if (!fs.existsSync(path.join(__dirname, map))) return [];
  return fs.readdirSync(path.join(__dirname, map), { withFileTypes: true }).flatMap((e) => {
    const p = `${map}/${e.name}`;
    if (e.isDirectory()) return bestandenIn(p);
    return GEEN_ASSET.test(e.name) ? [] : [p];
  });
}

const md5 = (p) => crypto.createHash('md5').update(fs.readFileSync(path.join(__dirname, p))).digest('hex');
const lees = () => JSON.parse(fs.readFileSync(BESTAND, 'utf8'));

/** Patronen voor `updates.assetPatternsToBeBundled`, of `null` (= alle assets meesturen). */
function updatePatronen(versie) {
  const basis = lees();
  if (basis.versie !== versie) return null;
  const inBuild = new Set(basis.md5);
  // Exacte paden, geen globs: die werken op Windows niet (picomatch leest `\` als escape).
  const nieuw = MAPPEN.flatMap(bestandenIn).filter((p) => !inBuild.has(md5(p)));
  // Een lege lijst betekent voor Expo "alles meesturen", dus een patroon dat niets raakt.
  return nieuw.length ? nieuw : ['__geen-nieuwe-assets__'];
}

module.exports = { updatePatronen };

if (require.main === module) {
  const { version: versie } = require('./app.json').expo;
  // Opnieuw schrijven na de build zou nieuwe plaatjes als "zit al in de app" aanmerken.
  if (versie === '1.5.3' || lees().versie === versie) {
    console.error(`Geen lijst geschreven: ${versie} is al gebouwd of heeft al een lijst. Hoog eerst expo.version op.`);
    process.exit(1);
  }
  const uit = fs.mkdtempSync(path.join(os.tmpdir(), 'histora-assets-'));
  const r = spawnSync(`npx expo export --platform android --platform ios --output-dir "${uit}"`, { cwd: __dirname, stdio: 'inherit', shell: true });
  if (r.status !== 0) process.exit(1);
  const { android, ios } = JSON.parse(fs.readFileSync(path.join(uit, 'metadata.json'), 'utf8')).fileMetadata;
  const hashes = (platform) => platform.assets.map((a) => a.path.split(/[\\/]/).pop());
  const opIos = new Set(hashes(ios));
  const lijst = hashes(android).filter((h) => opIos.has(h)).sort();
  fs.writeFileSync(BESTAND, JSON.stringify({ versie, md5: lijst }, null, 1) + '\n');
  console.log(`assets-in-build.json: versie ${versie}, ${lijst.length} assets`);
}
