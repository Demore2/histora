#!/usr/bin/env node
/**
 * Houdt Jarvis live: draait elk kwartier de scout (geen AI, geen kosten). server.mjs start dit vanzelf mee.
 * Instagram elke ronde; app, concurrenten, YouTube en TikTok 1x per uur (scout.mjs --live). Een tweede kopie doet
 * geen dubbel werk: verse cijfers worden overgeslagen.
 */
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const pad = (p) => fileURLToPath(new URL(p, import.meta.url));
const KWARTIER = 15 * 60_000;

function ronde() {
  try {
    if (Date.now() - fs.statSync(pad('./data/cijfers.json')).mtimeMs < KWARTIER - 30_000) return;
  } catch { /* nog geen cijfers */ }
  spawn(process.execPath, [pad('./scout.mjs'), '--live'], { stdio: 'ignore', windowsHide: true, timeout: 5 * 60_000 })
    .on('error', () => {});
}
ronde();
setInterval(ronde, 60_000);
