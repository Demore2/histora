import { Fragment, type ReactNode } from 'react';
import { AbsoluteFill, Img, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { DIK, veer, zacht } from '../SchepenProef';
import { Pop, type V3 } from '../wereld';
import { ACTIES, FPS, ONDERTITEL_ACCENT, PERSONAGES } from './catalogus';
import { val, zichtbaar } from './hulp';
import { Prop3D, type PropSpec } from './props';
import { Scene3D } from './settings';
import { V1Scene } from './v1';
import { Vlak } from './vlak';

/**
 * De toon-machine: één composition die een volledig uitgerekend plan (uit video.json + de echte stemtiming) tekent.
 * Het plan wordt gemaakt door scripts/toon.mjs; deze component bevat geen videospecifieke code.
 */
export type Cam = { pos: V3; kijk: V3; fov?: number };
export type CameraSpec = { van: Cam; naar?: Cam; stijl?: 'hold' | 'glide' | 'land'; landOp?: number };
export type CastSpec = {
  wie: string; i?: number; pos: any; h?: any; spiegel?: boolean; fijn?: number; rol?: any;
  actie?: string | ({ naam: string } & Record<string, any>); pose?: Record<string, any>;
  fasen?: { vanaf: number; actie?: CastSpec['actie']; pose?: Record<string, any> }[];
  van?: number; tot?: number;
};
export type OverlaySpec = { type: string; van?: number; tot?: number; [k: string]: any };
export type ShotSpec = { setting: { type: string; [k: string]: any }; camera?: CameraSpec; cast?: CastSpec[]; props?: (PropSpec & { van?: number; tot?: number })[]; overlay?: OverlaySpec[] };
export type Blok = { t: string; a: number; k: boolean; kaart?: boolean; acc?: string[] };
export type Plan = { duur: number; shots: { id: string; van: number; dur: number; spec: ShotSpec }[]; blokken: Blok[]; ondertitelTop?: number; timing?: any[] };

const klem = (x: number) => Math.min(1, Math.max(0, x));
const ease = (q: number) => q * q * (3 - 2 * q);
const mix3 = (a: V3, b: V3, q: number): V3 => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q];
/** Positie met 2 getallen = [x, z] op de grond (y = 0,06). */
const p3 = (p: number[]): V3 => (p.length === 2 ? [p[0], 0.06, p[1]] : (p as V3));

/** Camera: hold = bijna stil (zachte drift zodat het beeld nooit bevriest), glide = van A naar B, land = snel naar B en dan hold. */
const camera = (c: CameraSpec, f: number, n: number): { pos: V3; kijk: V3; fov: number } => {
  const b = c.naar ?? c.van, stijl = c.stijl ?? (c.naar ? 'glide' : 'hold');
  const q = stijl === 'hold' ? 0 : stijl === 'land' ? ease(klem(f / Math.max(1, n * (c.landOp ?? 0.5)))) : ease(klem(f / Math.max(1, n - 1)));
  const drift: V3 = [Math.sin(f / 37) * 0.03, Math.sin(f / 53) * 0.015, Math.sin(f / 61) * 0.03];
  const pos = mix3(c.van.pos, b.pos, q);
  return { pos: [pos[0] + drift[0], pos[1] + drift[1], pos[2] + drift[2]], kijk: mix3(c.van.kijk, b.kijk, q), fov: (c.van.fov ?? 42) + ((b.fov ?? c.van.fov ?? 42) - (c.van.fov ?? 42)) * q };
};

const Cast = ({ c, f, n }: { c: CastSpec; f: number; n: number }) => {
  if (!zichtbaar(c, f)) return null;
  const maak = PERSONAGES[c.wie];
  if (!maak) throw new Error(`onbekend personage: ${c.wie}`);
  const fasen = c.fasen ? [{ vanaf: 0, actie: c.actie, pose: c.pose }, ...c.fasen].sort((a, b) => a.vanaf - b.vanaf) : [{ vanaf: 0, actie: c.actie, pose: c.pose }];
  const fase = [...fasen].reverse().find((x) => f >= x.vanaf * FPS) ?? fasen[0];
  const lf = f - fase.vanaf * FPS;
  const a = typeof fase.actie === 'string' ? { naam: fase.actie } : fase.actie ?? { naam: 'staan' };
  const fn = ACTIES[a.naam];
  if (!fn) throw new Error(`onbekende actie: ${a.naam}`);
  const { rol: aRol, ...uit } = fn(lf, n, { fase: c.i ?? 0, ...a });
  const pose = { ...maak(c.i ?? 0), ...uit, ...(fase.pose ?? {}) } as any;
  const pos = p3(val(c.pos, f, n));
  return <Pop pose={pose} pos={pos} h={val(c.h ?? 2.3, f, n)} spiegel={c.spiegel} fijn={c.fijn} rol={(val(c.rol ?? 0, f, n) as number) + (aRol ?? 0)} />;
};

// ---------- overlays ----------
const Sneeuw = ({ n = 46, snel = 5 }: { n?: number; snel?: number }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={(random(`sx${i}`) * 1080 + Math.sin(f * 0.05 + i) * 40 + 1080) % 1080} cy={(random(`sy${i}`) * 1920 + f * snel * (0.6 + random(`ss${i}`))) % 1920} r={5 + random(`sr${i}`) * 9} fill="#fff" opacity={0.85} />)}
    </svg>
  );
};
const Overlay = ({ o, f, n }: { o: OverlaySpec; f: number; n: number }) => {
  if (!zichtbaar(o, f)) return null;
  if (o.type === 'tint') return <AbsoluteFill style={{ background: o.kleur, mixBlendMode: 'multiply', opacity: val(o.o ?? 0.5, f, n) }} />;
  if (o.type === 'sneeuw') return <Sneeuw n={o.n} snel={o.snel} />;
  if (o.type === 'gloed') return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, ${o.kleur ?? 'rgba(255,214,120,.55)'}, transparent 70%)`, opacity: val(o.o ?? 1, f, n) }} />;
  if (o.type === 'badge') {
    const lf = f - (o.van ?? 0) * FPS;
    return <div style={{ position: 'absolute', left: 0, right: 0, top: o.top ?? 330, textAlign: 'center', fontFamily: DIK, fontSize: o.fs ?? 150, lineHeight: 1, color: ONDERTITEL_ACCENT, WebkitTextStroke: '26px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${0.6 + veer(lf, 0) * 0.4}) rotate(${-3 + Math.sin(f * 0.2) * 1}deg)` }}>{o.tekst}</div>;
  }
  if (o.type === 'kracht') {
    // twee balken: hoeveel trekkracht (geen getallen; w = 0..1 van de volle breedte)
    const lf = f - (o.van ?? 0) * FPS;
    return (
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <text x={540} y={250} textAnchor="middle" fontFamily={DIK} fontSize={78} fill="#fff" stroke="#2B1A1C" strokeWidth={18} paintOrder="stroke fill">{o.titel ?? 'PULL FORCE'}</text>
        {(o.rijen ?? []).map((r: any, i: number) => {
          const q = Math.min(1, Math.max(0, (lf - i * 10) / 14)), e = q * q * (3 - 2 * q), y = 290 + i * 130;
          return (
            <g key={i} opacity={Math.min(1, lf / 5 + 0.2)}>
              <rect x={120} y={y} width={840} height={96} rx={16} fill="#FFF6DE" stroke="#2B1A1C" strokeWidth={10} />
              <rect x={120} y={y} width={Math.max(0, 840 * r.w * e)} height={96} rx={16} fill={r.kleur ?? '#EE7A3E'} stroke="#2B1A1C" strokeWidth={10} />
              <text x={150} y={y + 68} fontFamily={DIK} fontSize={60} fill="#fff" stroke="#2B1A1C" strokeWidth={12} paintOrder="stroke fill">{r.label}</text>
            </g>
          );
        })}
      </svg>
    );
  }
  if (o.type === 'kaartje')
    return (
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', transform: `rotate(-3deg) scale(${0.7 + veer(f, 4) * 0.3})` }}>
        <div style={{ background: '#FFF6DE', border: '10px solid #2B1A1C', padding: 18, width: 560 }}>
          <Img src={staticFile(o.img)} style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} />
          <div style={{ fontFamily: DIK, fontSize: 52, textAlign: 'center', color: '#2B1A1C', marginTop: 10 }}>{o.tekst}</div>
        </div>
      </div>
    );
  throw new Error(`onbekende overlay: ${o.type}`);
};

const ShotEl = ({ s, timing }: { s: ShotSpec; timing?: any[] }) => {
  const f = useCurrentFrame(), n = useVideoConfig().durationInFrames;
  const over: ReactNode = (s.overlay ?? []).map((o, i) => <Overlay key={i} o={o} f={f} n={n} />);
  if (s.setting.type === 'v1')
    return <><V1Scene naam={s.setting.scene} opties={s.setting.opties} timing={timing ?? []} />{over}</>;
  if (s.setting.type === 'vlak')
    return <><Vlak s={s.setting as any} f={f} n={n} />{over}</>;
  const cam = camera(s.camera ?? { van: { pos: [0, 1.3, 5], kijk: [0, 1, 0] } }, f, n);
  return (
    <>
      <Scene3D s={s.setting} cam={cam} f={f} n={n}>
        {(s.cast ?? []).map((c, i) => <Cast key={i} c={c} f={f} n={n} />)}
        {(s.props ?? []).filter((p) => zichtbaar(p, f)).map((p, i) => <Prop3D key={i} p={p} f={f} n={n} sleutel={`p${i}`} />)}
      </Scene3D>
      {over}
    </>
  );
};

/** Ondertitels binnen de veilige zone van IG en YouTube Shorts; blokken komen uit de echte woordtiming van de stem. */
const Ondertitel = ({ blokken, top }: { blokken: Blok[]; top: number }) => {
  const f = useCurrentFrame();
  const i = blokken.findLastIndex((x) => f >= x.a);
  if (i < 0) return null;
  const b = blokken[i];
  const sc = b.a === 0 ? 1 : zacht(f - b.a, 0, 4, 0.8, 1);
  if (b.kaart) { // versie zonder stem: hele korte zin, max 2 regels, wit met oranje accentwoorden
    const fs = [112, 100, 90, 80, 72, 66, 60].find((x) => Math.ceil(b.t.length / Math.floor(880 / (0.64 * x))) <= 2) ?? 56;
    const acc = new Set((b.acc ?? []).map((x) => x.toLowerCase()));
    return <div style={{ position: 'absolute', left: 60, right: 140, top, textAlign: 'center', fontFamily: DIK, fontSize: fs, lineHeight: 1.02, textTransform: 'uppercase', color: '#fff', WebkitTextStroke: `${Math.round(fs * 0.18)}px #2B1A1C`, paintOrder: 'stroke fill', transform: `scale(${sc})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>
      {b.t.split(' ').map((w, j) => <span key={j} style={{ color: acc.has(w.toLowerCase().replace(/[^a-z0-9:']/g, '')) ? ONDERTITEL_ACCENT : '#fff' }}>{w}{' '}</span>)}
    </div>;
  }
  return <div style={{ position: 'absolute', left: 60, right: 140, top, textAlign: 'center', fontFamily: DIK, fontSize: b.t.length > 13 ? 100 : 114, lineHeight: 1, textTransform: 'uppercase', color: b.k ? ONDERTITEL_ACCENT : '#fff', WebkitTextStroke: '20px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${sc})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>{b.t}</div>;
};

export const ToonMachine = ({ plan }: { plan: Plan }) => (
  <AbsoluteFill style={{ background: '#69BDEB' }}>
    {plan.shots.map((s) => <Fragment key={s.id}><Sequence from={s.van} durationInFrames={s.dur} name={s.id}><ShotEl s={s.spec} timing={plan.timing} /></Sequence></Fragment>)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(40,25,10,.3) 100%)' }} />
    <Ondertitel blokken={plan.blokken} top={plan.ondertitelTop ?? 1330} />
  </AbsoluteFill>
);

/** Omslagfoto (IG/TikTok-raster): één shot op een gekozen moment, zonder ondertitel en badges, met 2 regels titel bovenaan binnen het middelste 3:4-vlak (y 240-1680). */
export type OmslagProps = { spec: ShotSpec; n: number; regel1: string; regel2: string; top?: number; fs?: number; timing?: any[] };
export const ToonOmslag = ({ spec, n, regel1, regel2, top = 300, fs = 168, timing }: OmslagProps) => {
  const kaal: ShotSpec = { ...spec, overlay: (spec.overlay ?? []).filter((o) => o.type !== 'badge' && o.type !== 'kracht'), props: (spec.props ?? []).filter((p) => p.type !== 'ster') };
  const stijl = (kleur: string) => ({ fontFamily: DIK, fontSize: fs, lineHeight: 0.98, textAlign: 'center' as const, textTransform: 'uppercase' as const, color: kleur, WebkitTextStroke: '30px #2B1A1C', paintOrder: 'stroke fill' as const, filter: 'drop-shadow(0 10px 0 rgba(43,26,28,.6))' });
  return (
    <AbsoluteFill style={{ background: '#69BDEB' }}>
      <Sequence from={0} durationInFrames={n}><ShotEl s={kaal} timing={timing} /></Sequence>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(40,25,10,.3) 100%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,12,8,.38) 0%, rgba(20,12,8,0) 36%)' }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top }}>
        <div style={stijl('#FFF6DE')}>{regel1}</div>
        <div style={stijl(ONDERTITEL_ACCENT)}>{regel2}</div>
      </div>
    </AbsoluteFill>
  );
};

export const LEGE_PLAN: Plan = { duur: 30, shots: [{ id: 's0', van: 0, dur: 30, spec: { setting: { type: 'greppel' }, camera: { van: { pos: [0.5, 1.3, 4], kijk: [0, 1, 0] } }, cast: [{ wie: 'soldaat', pos: [0, 0.3] }] } }], blokken: [{ t: 'HELLO', a: 0, k: false }] };
