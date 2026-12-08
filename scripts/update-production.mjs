#!/usr/bin/env node
// update-production.mjs: publiceert een EAS Update naar het kanaal `production`, Android en iOS
// APART na elkaar. `--platform all` exporteert ook web, en web breekt op react-native-google-mobile-ads
// (alleen native). Gebruik: npm run update:production -- "<bericht>"  (of via :android / :ios één platform)
import { spawnSync } from 'node:child_process';
import './ota-check.mjs';

const bericht = process.argv.slice(2).join(' ').trim();
if (!bericht) {
  console.error('Gebruik: npm run update:production -- "<bericht>"');
  process.exit(2);
}
for (const platform of ['android', 'ios']) {
  console.log(`\n=== EAS Update: ${platform} ===`);
  const r = spawnSync(
    'npx',
    ['--yes', 'eas-cli@^27.3.0', 'update', '--channel', 'production', '--environment', 'production', '--platform', platform, '--message', JSON.stringify(bericht)],
    { stdio: 'inherit', shell: true },
  );
  if (r.status !== 0) {
    console.error(`\nUpdate voor ${platform} mislukt (exit ${r.status}); ${platform === 'android' ? 'iOS is niet gepubliceerd' : 'Android is al wel gepubliceerd'}.`);
    process.exit(r.status ?? 1);
  }
}
