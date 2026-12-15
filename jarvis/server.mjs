#!/usr/bin/env node
/**
 * Jarvis-server: toont het dashboard op http://localhost:7777 en geeft vragen uit het tekstvak door
 * aan Claude Code (headless, `claude -p`). Valt binnen het abonnement: geen API-sleutel, geen kosten.
 * Alleen bereikbaar vanaf deze pc (127.0.0.1).
 *
 *   node jarvis/server.mjs          (Jarvis.cmd start hem)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HIER, '..');
const POORT = 7777;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png' };

const SYSTEEM = `Je bent JARVIS, de command center-assistent van Histora (de eigenaar spreekt je ook aan als Dave, de CEO).
Volg de skill "jarvis" (.claude/skills/jarvis/SKILL.md). Werkmap = de repo; Jarvis staat in jarvis/.
- Vraagt de eigenaar hoe we ervoor staan, een morning brief of verse cijfers: draai "node jarvis/scout.mjs", schrijf jarvis/data/advies.json volgens de skill en draai daarna "node jarvis/scout.mjs --bouw".
- Nieuwe taak of status: werk jarvis/taken.json bij en draai "node jarvis/scout.mjs --bouw".
- Andere vragen: beantwoord ze kort uit jarvis/data/cijfers.json, jarvis/taken.json, handboek/ en marketing/. Niets posten, niets deployen, geen app-code wijzigen: dat gaat via Dave in Claude Code.
Tijden in cijfers.json zijn UTC; Nederland = UTC+1.
Antwoord ALLEEN met één JSON-object, zonder codeblok. Beide velden zijn VERPLICHT. Geen markdown, geen tabellen, geen opsommingstekens: gewone zinnen.
{"tekst": "antwoord in het Nederlands, max 4 korte zinnen, voor op het scherm", "spraak": "hetzelfde in het Engels, Britse butler-toon (sir), getallen uitgeschreven, max 3 zinnen"}`;

const TOOLS = ['Read', 'Grep', 'Glob', 'Bash(node jarvis/scout.mjs:*)', 'Edit(jarvis/**)', 'Write(jarvis/**)'];

function vraagClaude(tekst, geschiedenis) {
  const context = (geschiedenis || []).slice(-6).map((g) => `${g.wie === 'jij' ? 'Eigenaar' : 'Jarvis'}: ${g.tekst}`).join('\n');
  const prompt = `${context ? `Eerder in dit gesprek:\n${context}\n\n` : ''}Eigenaar: ${tekst}`;
  return new Promise((resolve) => {
    const p = spawn('claude', ['-p', prompt, '--output-format', 'json', '--model', 'sonnet',
      '--append-system-prompt', SYSTEEM, '--allowedTools', ...TOOLS], { cwd: ROOT, windowsHide: true });
    let uit = '', fout = '';
    const klok = setTimeout(() => p.kill(), 6 * 60_000);
    p.stdout.on('data', (d) => (uit += d));
    p.stderr.on('data', (d) => (fout += d));
    p.on('error', (e) => resolve({ tekst: `Claude Code start niet: ${e.message}`, spraak: 'I am afraid Claude Code did not start, sir.' }));
    p.on('close', () => {
      clearTimeout(klok);
      let resultaat = '';
      try { resultaat = JSON.parse(uit).result ?? ''; } catch { resultaat = uit; }
      const m = String(resultaat).match(/\{[\s\S]*\}/);
      try {
        const j = JSON.parse(m ? m[0] : resultaat);
        resolve({ tekst: String(j.tekst ?? ''), spraak: String(j.spraak ?? '') });
      } catch {
        resolve({ tekst: String(resultaat || fout.slice(-300) || 'Geen antwoord.').trim(), spraak: '' });
      }
    });
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${POORT}`);
  if (req.method === 'POST' && url.pathname === '/vraag') {
    // alleen het eigen dashboard: een andere website in Chrome mag Jarvis geen opdrachten geven
    if (req.headers.origin !== `http://localhost:${POORT}`) { res.writeHead(403); return res.end('{}'); }
    let body = '';
    for await (const d of req) body += d;
    let j = {};
    try { j = JSON.parse(body); } catch { /* leeg */ }
    if (!j.tekst?.trim()) { res.writeHead(400); return res.end('{}'); }
    console.log(`[${new Date().toTimeString().slice(0, 8)}] vraag: ${j.tekst.slice(0, 80)}`);
    const antwoord = await vraagClaude(j.tekst.trim().slice(0, 2000), j.geschiedenis);
    res.writeHead(200, { 'Content-Type': TYPES['.json'] });
    return res.end(JSON.stringify(antwoord));
  }
  // statische bestanden, alleen binnen jarvis/
  const pad = path.normalize(path.join(HIER, url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname)));
  if (!pad.startsWith(HIER) || !fs.existsSync(pad) || fs.statSync(pad).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(pad)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(pad).pipe(res);
}).on('error', (e) => {
  // draait al (autostart bij inloggen): dan is deze tweede kopie niet nodig
  if (e.code === 'EADDRINUSE') { console.log('Jarvis draait al op deze pc.'); process.exit(0); }
  throw e;
}).listen(POORT, '127.0.0.1', () => {
  console.log(`Jarvis draait op http://localhost:${POORT}`);
  import('./live.mjs'); // elk kwartier verse cijfers
});
