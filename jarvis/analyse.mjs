/**
 * Live-analyse van Jarvis: vaste regels, geen AI, dus gratis bij elke scout-ronde.
 * Geeft regels terug: { soort: 'alarm' | 'goed' | 'info', tekst }.
 */
const nl = (n, d = 0) => Number(n).toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
export const code = (m) => m.permalink?.split('/')[4] ?? m.id;
const uren = (t, nu) => (nu - new Date(t)) / 36e5;
const MIN_VIEWS = 100; // daaronder is kijktijd vooral toeval

/** Voegt naam, lengte, kijktijd-% en groei toe aan elke reel. `verloop` = eerdere metingen [{t, volgers, views}]. */
export function verrijk(media, reels, verloop, nu) {
  // meting van ongeveer een uur terug (maximaal 3 uur, anders zegt "per uur" niets)
  const vorige = verloop.filter((v) => nu - v.t >= 50 * 6e4 && nu - v.t <= 3 * 36e5).at(-1);
  for (const m of media) {
    const r = reels[code(m)] ?? {};
    m.naam = r.naam ?? (m.caption || 'Reel').split('\n')[0];
    m.groep = r.groep ?? null;
    m.kijk_pct = r.lengte && m.views ? Math.round(m.ig_reels_avg_watch_time / r.lengte / 10) : null;
    const oud = vorige?.views[code(m)];
    m.groei_uur = oud != null && m.views != null ? Math.round((m.views - oud) / ((nu - vorige.t) / 36e5)) : null;
  }
}

export function analyseer({ media = [], volgers, verloop = [], fouten = [], nu = Date.now() }) {
  const uit = fouten.map((f) => ({ soort: 'alarm', tekst: `${f}: ophalen lukt niet, je ziet de laatste goede cijfers.` }));
  const zeg = (soort, tekst) => uit.push({ soort, tekst });

  for (const m of media) {
    if (m.views === 0 && uren(m.timestamp, nu) >= 3) zeg('alarm', `"${m.naam}" staat ${nl(uren(m.timestamp, nu))} uur live en heeft 0 views. Kijk in de Instagram-app wat er mis is.`);
  }

  const groep = media.find((m) => m.groep && uren(m.timestamp, nu) < 48)?.groep;
  if (groep) {
    const reeks = media.filter((m) => m.groep === groep && m.kijk_pct != null).sort((a, b) => b.kijk_pct - a.kijk_pct);
    const telt = reeks.filter((m) => m.views >= MIN_VIEWS);
    if (telt.length) zeg('goed', `${groep}: "${telt[0].naam}" leidt met ${telt[0].kijk_pct}% bekeken (${nl(telt[0].views)} views).`);
    if (telt.length > 1) zeg('info', `Daarna: ${telt.slice(1).map((m) => `${m.naam} ${m.kijk_pct}%`).join(', ')}.`);
    const weinig = reeks.filter((m) => m.views < MIN_VIEWS);
    if (weinig.length) zeg('info', `Nog te weinig views voor een oordeel: ${weinig.map((m) => `${m.naam} (${m.views} views, ${m.kijk_pct}%)`).join(', ')}.`);
  }

  // laatste gewone post tegen de andere gewone posten
  const posts = media.filter((m) => !m.groep && m.views != null);
  if (posts.length > 3) {
    const [p, ...rest] = posts;
    const midden = rest.map((m) => m.views).sort((a, b) => a - b)[Math.floor(rest.length / 2)];
    const u = uren(p.timestamp, nu);
    const tekst = `Laatste post "${p.naam}": ${nl(p.views)} views na ${nl(u)} uur${p.kijk_pct != null ? `, ${p.kijk_pct}% bekeken` : ''}. Eerdere posts staan in het midden op ${nl(midden)}, maar liepen langer.`;
    zeg(p.views >= midden ? 'goed' : 'info', tekst);
  }

  const groeier = media.filter((m) => m.groei_uur > 0).sort((a, b) => b.groei_uur - a.groei_uur)[0];
  if (groeier) zeg('goed', `Groeit nu het hardst: "${groeier.naam}", ongeveer ${nl(groeier.groei_uur)} views per uur.`);

  const dag = verloop.filter((v) => nu - v.t >= 18 * 36e5 && v.volgers != null).at(-1);
  if (dag && volgers != null) {
    const v = volgers - dag.volgers;
    zeg(v > 0 ? 'goed' : v < 0 ? 'alarm' : 'info', `Volgers: ${nl(volgers)} (${v > 0 ? '+' : ''}${v} in ${nl((nu - dag.t) / 36e5)} uur).`);
  }
  return uit;
}
