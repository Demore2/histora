/**
 * YouTube en TikTok voor de scout. Alleen lezen.
 *
 *   YouTube -> officiele API met een eigen login (jarvis/youtube-login.mjs zet de YT_*-sleutels in .env.local).
 *              Views zijn live; kijktijd en de retentiegrafiek lopen bij YouTube zelf 2-3 dagen achter.
 *   TikTok  -> openbare cijfers van ons eigen profiel, zonder login (profielpagina + yt-dlp).
 *              Kijktijd staat alleen in TikTok Studio en zit hier dus niet bij.
 */
import { execFile } from 'node:child_process';

const AANTAL = 15;
const RETENTIE_AANTAL = 6; // een aparte aanvraag per video
const TIKTOK = 'https://www.tiktok.com/@gethistora';

async function haal(url, opties = {}) {
  const r = await fetch(url, { ...opties, signal: AbortSignal.timeout(30_000) });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`${new URL(url).hostname} ${r.status}: ${j?.error_description ?? j?.error?.message ?? 'geen uitleg'}`.slice(0, 200));
  return j;
}

/** ISO 8601-duur (PT1M15S) naar seconden. */
const seconden = (d) => {
  const [, u = 0, m = 0, s = 0] = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(d ?? '') ?? [];
  return u * 3600 + m * 60 + +s;
};

export const youtubeGekoppeld = (env) => Boolean(env.YT_CLIENT_ID && env.YT_CLIENT_SECRET && env.YT_REFRESH_TOKEN);

export async function haalYoutube(env) {
  const { access_token } = await haal('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.YT_CLIENT_ID, client_secret: env.YT_CLIENT_SECRET,
      refresh_token: env.YT_REFRESH_TOKEN, grant_type: 'refresh_token',
    }),
  });
  const headers = { Authorization: `Bearer ${access_token}` };
  const data = (pad, q) => haal(`https://www.googleapis.com/youtube/v3/${pad}?${new URLSearchParams(q)}`, { headers });
  const rapport = async (q) => {
    const j = await haal(`https://youtubeanalytics.googleapis.com/v2/reports?${new URLSearchParams({
      ids: 'channel==MINE', startDate: '2026-10-01', endDate: new Date().toISOString().slice(0, 10), ...q,
    })}`, { headers });
    const namen = j.columnHeaders.map((k) => k.name);
    return (j.rows ?? []).map((rij) => Object.fromEntries(rij.map((w, i) => [namen[i], w])));
  };

  const kanaal = (await data('channels', { part: 'snippet,statistics,contentDetails', mine: 'true' })).items?.[0];
  if (!kanaal) throw new Error('Dit Google-account heeft geen YouTube-kanaal: log opnieuw in en kies het Histora-kanaal');

  const lijst = await data('playlistItems', { part: 'contentDetails', playlistId: kanaal.contentDetails.relatedPlaylists.uploads, maxResults: 50 });
  const ids = (lijst.items ?? []).map((i) => i.contentDetails.videoId).join(',');
  const items = ids ? (await data('videos', { part: 'snippet,statistics,contentDetails,status', id: ids })).items : [];
  const videos = items
    .filter((v) => v.status.privacyStatus === 'public') // geplande video's staan op prive
    .sort((a, b) => b.snippet.publishedAt.localeCompare(a.snippet.publishedAt))
    .slice(0, AANTAL)
    .map((v) => ({
      id: v.id, titel: v.snippet.title, gepost: v.snippet.publishedAt, lengte: seconden(v.contentDetails.duration),
      views: +(v.statistics.viewCount ?? 0), likes: +(v.statistics.likeCount ?? 0), reacties: +(v.statistics.commentCount ?? 0),
      link: `https://www.youtube.com/watch?v=${v.id}`,
    }));

  const uit = { kanaal: { naam: kanaal.snippet.title, abonnees: +kanaal.statistics.subscriberCount, views: +kanaal.statistics.viewCount }, videos };
  if (!videos.length) return uit;
  // valt Analytics uit, dan blijven de gewone cijfers staan
  try {
    const rijen = await rapport({
      metrics: 'views,averageViewDuration,averageViewPercentage,shares,subscribersGained',
      dimensions: 'video', filters: `video==${videos.map((v) => v.id).join(',')}`, sort: '-views', maxResults: AANTAL,
    });
    for (const r of rijen.filter((x) => x.averageViewDuration > 0)) { // 0 = YouTube heeft de video nog niet verwerkt
      Object.assign(videos.find((v) => v.id === r.video) ?? {}, {
        kijktijd: r.averageViewDuration, kijk_pct: r.averageViewPercentage, shares: r.shares, abonnees: r.subscribersGained,
      });
    }
    for (const v of videos.filter((x) => x.kijktijd != null).slice(0, RETENTIE_AANTAL)) {
      const punten = await rapport({
        metrics: 'audienceWatchRatio', dimensions: 'elapsedVideoTimeRatio', filters: `video==${v.id}`,
      });
      if (!punten.length) continue;
      v.retentie = punten.map((p) => Math.round(p.audienceWatchRatio * 100));
      const na3 = punten.find((p) => p.elapsedVideoTimeRatio * v.lengte >= 3);
      v.na_3s = na3 ? Math.round(na3.audienceWatchRatio * 100) : null;
    }
  } catch (e) {
    uit.analytics_fout = e.message;
  }
  return uit;
}

export async function haalTiktok() {
  const uit = await new Promise((ok, fout) => {
    execFile('python', ['-m', 'yt_dlp', '--flat-playlist', '--playlist-end', String(AANTAL), '--no-update', '-J', TIKTOK],
      { windowsHide: true, timeout: 90_000, maxBuffer: 50e6, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } },
      (e, stdout, stderr) => (e ? fout(new Error((stderr.match(/ERROR:.*/)?.[0] ?? e.message).slice(0, 200))) : ok(stdout)));
  });
  const videos = (JSON.parse(uit).entries ?? []).map((v) => ({
    id: v.id, titel: v.title, gepost: new Date(v.timestamp * 1000).toISOString(), lengte: v.duration,
    views: v.view_count, likes: v.like_count, reacties: v.comment_count, shares: v.repost_count, saves: v.save_count, link: v.url,
  })).sort((a, b) => b.gepost.localeCompare(a.gepost));
  if (!videos.length) throw new Error('TikTok gaf geen video\'s terug');

  // volgers staan alleen op de profielpagina; lukt dat niet, dan zijn de video's er nog
  let volgers = null;
  try {
    const r = await fetch(TIKTOK, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }, signal: AbortSignal.timeout(30_000) });
    volgers = +(await r.text()).match(/"followerCount":(\d+)/)?.[1] || null;
  } catch { /* zie boven */ }
  return { volgers, videos };
}
