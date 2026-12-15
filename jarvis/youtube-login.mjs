#!/usr/bin/env node
/**
 * Eenmalig: koppelt YouTube aan Jarvis met leesrecht (kanaal + Analytics).
 *
 *   node jarvis/youtube-login.mjs [pad/naar/client_secret.json]
 *
 * Nodig: een OAuth-client van het type "Desktop app" in Google Cloud, gedownload als JSON. Zonder pad
 * pakt het script de nieuwste client_secret*.json uit Downloads. De browser opent de Google-login; kies
 * daar het Histora-kanaal. De sleutels gaan rechtstreeks naar .env.local en komen niet in beeld.
 * Intrekken: https://myaccount.google.com/permissions
 */
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ENV = fileURLToPath(new URL('../.env.local', import.meta.url));
const REDIRECT = 'http://127.0.0.1:53683';

function zoekClient() {
  const map = path.join(os.homedir(), 'Downloads');
  return fs.readdirSync(map).filter((f) => /^client_secret.*\.json$/i.test(f)).map((f) => path.join(map, f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
}
const bestand = process.argv[2] ?? zoekClient();
if (!bestand) { console.error('Geen client_secret*.json gevonden in Downloads.'); process.exit(1); }
const client = JSON.parse(fs.readFileSync(bestand, 'utf8')).installed;
if (!client) { console.error(`${path.basename(bestand)} is geen client van het type "Desktop app".`); process.exit(1); }

function bewaar(waarden) {
  let tekst = fs.readFileSync(ENV, 'utf8');
  for (const [naam, waarde] of Object.entries(waarden)) {
    const regel = `${naam}=${waarde}`;
    const bestaand = new RegExp(`^${naam}=[^\\r\\n]*`, 'm');
    tekst = bestaand.test(tekst) ? tekst.replace(bestaand, () => regel) : `${tekst.replace(/\s*$/, '')}\n${regel}\n`;
  }
  fs.writeFileSync(ENV, tekst);
}

const state = randomBytes(16).toString('hex');
const loginUrl = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
  client_id: client.client_id, redirect_uri: REDIRECT, response_type: 'code', state,
  scope: 'https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly',
  access_type: 'offline', prompt: 'consent', // anders geen refresh-token bij een tweede keer
})}`;

const server = http.createServer(async (req, res) => {
  const q = new URL(req.url, REDIRECT).searchParams;
  if (q.get('state') !== state) { res.writeHead(404).end(); return; }
  const zeg = (status, tekst) => res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', Connection: 'close' }).end(tekst);
  try {
    if (q.get('error')) throw new Error(q.get('error'));
    const r = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({
        code: q.get('code'), client_id: client.client_id, client_secret: client.client_secret,
        redirect_uri: REDIRECT, grant_type: 'authorization_code',
      }),
    });
    const j = await r.json();
    if (!j.refresh_token) throw new Error(j.error_description ?? j.error ?? 'geen refresh-token gekregen');
    bewaar({ YT_CLIENT_ID: client.client_id, YT_CLIENT_SECRET: client.client_secret, YT_REFRESH_TOKEN: j.refresh_token });
    zeg(200, 'Gelukt. YouTube is gekoppeld aan Jarvis; je kunt dit tabblad sluiten.');
    console.log('Gelukt: sleutels staan in .env.local.');
  } catch (e) {
    zeg(500, `Mislukt: ${e.message}`);
    console.error(`Mislukt: ${e.message}`);
    process.exitCode = 1;
  }
  server.close();
  clearTimeout(klok);
});
const klok = setTimeout(() => { console.error('Geen login binnen 9 minuten, gestopt.'); process.exit(1); }, 9 * 60_000);
server.listen(53683, '127.0.0.1', () => {
  console.log('De browser opent de Google-login. Kies het Histora-kanaal.');
  execFile('rundll32', ['url.dll,FileProtocolHandler', loginUrl]);
});
