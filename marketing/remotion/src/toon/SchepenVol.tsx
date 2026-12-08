import { useMemo, type FC } from 'react';
import { AbsoluteFill, Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { kroon, tekenOs, tekenPaard, type Pose } from './poppetje';
import { DIK, KAPITEIN, Ketting, lin, Muur, S1, S2, S3, S4, S5, S6, S7, Stad, TORENS, veer, WACHT, zacht } from './SchepenProef';
import timing from './schepen-timing.json';
import { Bord, DOOS, GEEN_LOGS, Heuvel, hoogte, Loper, LOGS, PAAL, padX, Plons, Pop, Schip, SleeSchip, Toneel, Vorm, Water, Wolkje, type V3 } from './wereld';

/** Volledige toon-short "Ships Over the Hill" (app: The Fall of Constantinople, hoofdstuk 3 en 4). */

const SULTAN: Pose = { hoed: 'tulband', tuniek: '#B8352F', accent: '#8E2433', mantel: '#244E8C', baard: '#5A2E1E', huid: '#F0BD90' };
const KEIZER: Pose = { hoed: 'kroon', tuniek: '#7A2E8E', accent: '#F2BD3F', mantel: '#B8352F', baard: '#8A6244' };
const useDuur = () => useVideoConfig().durationInFrames;

/** Twee weken wachten: drie galeien liggen vast voor de ketting. */
const Wachten = () => {
  const f = useCurrentFrame();
  return (
    <Toneel pos={[0.6 + f * 0.012, 5.6, 11.5]} kijk={[0.2, 2.3, -5]} fov={42} midden={[0, 0, -4]} bereik={24}>
      <Water f={f} />
      {[[-2.9, -6.6, 0.12, 1], [2.9, -6.2, -0.14, 2], [0, -11.5, 0.05, 0]].map(([x, z, r, s], i) => {
        const deint = Math.sin(f * 0.09 + i * 2);
        return (
          <group key={i}>
            <Schip pos={[x, -0.45 + deint * 0.08, z]} rot={[deint * 0.02, r, deint * 0.03]} schaal={0.95} soort={s} />
            <Pop pose={{ ...KAPITEIN, accent: ['#C43A31', '#2F8C82', '#D9822B'][i], tuniek: ['#2F8C82', '#5577B8', '#B8352F'][i], mond: i === 1 ? 'gaap' : 'recht', ogen: i === 1 ? 0 : 0.5, kijk: [Math.sin(f * 0.07 + i), 0.5], brauw: 0.2, hoofd: 0.12 * Math.sin(f * 0.06 + i * 2) }} pos={[x + r * 2, 1.05 + deint * 0.08, z + 1.7]} h={1.9} fijn={1} />
          </group>
        );
      })}
      <Ketting f={f} z={-1.4} />
    </Toneel>
  );
};

/** Een eindeloze lege muur met één slapende wachter; op "Just you" schiet de camera naar hem toe. */
const LegeMuur = () => {
  const f = useCurrentFrame(), n = useDuur();
  const z = zacht(f, n - 25, n - 15, 0, 1);
  const x = 0.6;
  return (
    <Toneel pos={[x + 0.2, lin(z, 0, 1, 6.6, 5.4), lin(z, 0, 1, 3.5, -8.2)]} kijk={[x, lin(z, 0, 1, 4.6, 5.0), -14]} fov={40} midden={[0, 0, -14]} bereik={30}>
      <Water f={f} />
      <Stad />
      <Pop pose={{ ...WACHT, ogen: 0, mond: f % 40 < 20 ? 'oh' : 'recht', hoofd: 0.22 + Math.sin(f * 0.12) * 0.05, kantel: 0.05 }} pos={[x, 3.5, -13.5]} h={2} fijn={2} />
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 14) % 42) / 42;
        return <Bord key={i} naam="zzz" w={128} hp={128} pos={[x + 0.5 + t * 0.6, 5.1 + t * 1.1, -13.3]} h={0.18 + t * 0.3} rol={0.2} f={(c) => { c.font = `110px ${DIK}`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = 16; c.strokeStyle = '#2B1A1C'; c.strokeText('Z', 64, 104); c.fillStyle = '#fff'; c.fillText('Z', 64, 104); }} />;
      })}
    </Toneel>
  );
};

/** 20 april: vier christelijke schepen beuken dwars door de vloot. */
const VierSchepen = () => {
  const f = useCurrentFrame();
  const opzij = [[-3.1, -3, -1], [3.1, -6, 1], [-3.6, -11, -1], [3.7, -13, 1]];
  return (
    <Toneel pos={[1.6 + Math.sin(f * 1.7) * 0.03, 4.4, 13]} kijk={[0, 2.9, -5]} fov={44} midden={[0, 0, -4]} bereik={26}>
      <Water f={f * 2} />
      {[[0, -13], [-1.5, -19.5], [1.6, -22], [0.1, -28]].map(([x, z0], i) => {
        const z = z0 + f * 0.17;
        return (
          <group key={i}>
            <Schip pos={[x, -0.4 + Math.sin(f * 0.3 + i) * 0.14, z]} rot={[Math.sin(f * 0.3 + i + 1) * 0.06, 0, Math.sin(f * 0.2 + i) * 0.04]} schaal={1.15} soort={9} />
            {i === 0 && <Pop pose={{ hoed: 'helm', tuniek: '#2F6FB0', accent: '#2F6FB0', mond: 'lach', ogen: 1, brauw: -0.9, zwaard: true, armR: [150, -400 + Math.sin(f * 0.5) * 24] }} pos={[x, 1.4 + Math.sin(f * 0.3) * 0.14, z + 2.1]} h={2.1} />}
            {[-1, 1].map((k) => <Plons key={k} pos={[x + k * 0.85, 0, z + 3.2]} q={0.12 + ((f * 0.07 + (k + 1) * 0.2) % 0.8)} b={1.4} h={1} />)}
          </group>
        );
      })}
      {opzij.map(([x, z, k], i) => {
        const raak = lin(f, 6 + i * 9, 20 + i * 9, 0, 1);
        return (
          <group key={i}>
            <Schip pos={[x * 0.55 + k * raak * 2.1, -0.45, z]} rot={[0, -k * 0.6 - k * raak * 0.5, -k * Math.sin(raak * Math.PI) * 0.5 - k * raak * 0.1]} schaal={0.85} soort={i} />
            <Plons pos={[x * 0.75, 0, z + 1]} q={(f - 8 - i * 9) / 18} b={2} h={1.7} />
          </group>
        );
      })}
      {[0, 1, 2].map((i) => { const q = (f - 12 - i * 10) / 26, k = i % 2 ? 1 : -1; return q > 0 && q < 1 ? <Pop key={i} pose={{ hoed: i === 1 ? 'kap' : 'muts', tuniek: ['#3E8E7E', '#B8352F', '#5577B8'][i], mond: 'gil', ogen: 1.3, pupil: 8, brauw: 1, armL: [-170, -440], armR: [170, -440] }} pos={[k * (1.9 + q * 1.2), 1.2 + 6 * q - 7.4 * q * q, 1.5 - i]} rol={-k * q * 5} h={1.6} fijn={1} /> : null; })}
    </Toneel>
  );
};

/** De sultan rijdt woedend de zee in. Het paard is het er niet mee eens. */
const PaardInZee = () => {
  const f = useCurrentFrame(), n = useDuur();
  const p = lin(f, 0, n * 0.72, 0, 1);
  const x = -0.95 + p * 1.05, y = lin(p, 0.42, 1, 0.28, -0.62) + Math.abs(Math.sin(f * 0.42)) * 0.24 * (1 - p * 0.8), z = 6.2;
  return (
    <Toneel pos={[0.3, 2.3, 14.2 - zacht(f, n * 0.6, n, 0, 1.2)]} kijk={[0.1, 1.3, 4]} fov={40} midden={[0, 1, 5]} bereik={16}>
      <Heuvel f={f} logs={GEEN_LOGS} />
      <Pop pose={{ ...SULTAN, mond: 'gil', ogen: 1.05, brauw: -1.3, kijk: [0.6, 0], armR: [164, -440 + Math.sin(f * 0.8) * 42], armL: [-40, -210], hoofd: Math.sin(f * 0.9) * 0.05 }} pos={[x - 0.1, y + 1.02, z - 0.12]} h={2.5} fijn={2} />
      <Bord naam="paard" w={900} hp={800} f={tekenPaard} pos={[x, y - 0.06, z]} h={2.5} rol={Math.sin(f * 0.42) * 0.05 * (1 - p)} />
      {[0, 1, 2, 3].map((i) => <Plons key={i} pos={[x - 0.9 + i * 0.6, 0.02, z + 0.35]} q={p > 0.4 ? ((f + i * 6) % 20) / 20 : 0} b={0.9} h={0.62} />)}
    </Toneel>
  );
};

/** Getekende landkaart: ketting dicht, dus eromheen. */
const Kaart = () => {
  const f = useCurrentFrame(), n = useDuur();
  const start = n * 0.5;
  const heen = lin(f, 2, n * 0.3, 0, 1), kruis = veer(f, n * 0.3), route = lin(f, start, n - 8, 0, 1);
  const L = 1080;
  // punt op de route (zelfde kromme als het pad hieronder)
  const punt = (t: number) => {
    const seg = t < 0.6 ? [[860, 430], [700, 360], [420, 420], [340, 640]] : [[340, 640], [300, 760], [300, 880], [350, 1000]], u = t < 0.6 ? t / 0.6 : (t - 0.6) / 0.4, v = 1 - u;
    return [0, 1].map((a) => v ** 3 * seg[0][a] + 3 * v * v * u * seg[1][a] + 3 * v * u * u * seg[2][a] + u ** 3 * seg[3][a]);
  };
  const [sx, sy] = f < start ? [lin(heen, 0, 1, 880, 862), lin(heen, 0, 1, 430, 960)] : punt(route);
  const tekst = (x: number, y: number, t: string, s = 52, kl = '#FFF8E6') => <text x={x} y={y} textAnchor="middle" fontFamily={DIK} fontSize={s} fill={kl} stroke="#2B1A1C" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
  return (
    <AbsoluteFill style={{ background: '#2C9DB8', transform: `scale(${1.06 - zacht(f, 0, 12, 0.06, 0) + f * 0.0006})` }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round">
        {Array.from({ length: 44 }, (_, i) => { const x = random(`mx${i}`) * 1040, y = random(`my${i}`) * 1900; return <path key={i} d={`M${x} ${y} q16 -14 32 0 t32 0`} stroke="#8FDCE6" strokeWidth={6} fill="none" />; })}
        <g stroke="#2B1A1C" strokeWidth={12}>
          <path d="M-20 -20 L690 -20 C710 260 800 560 770 850 C600 960 350 910 -20 790Z" fill="#8CC24A" />
          <path d="M-20 1130 C300 1170 560 1110 800 1120 C880 1300 720 1580 420 1680 L-20 1760Z" fill="#F0D69B" />
          <path d="M1110 420 C970 640 960 1040 1110 1260Z" fill="#8CC24A" />
        </g>
        {Array.from({ length: 20 }, (_, i) => { const x = 60 + random(`tx${i}`) * 520, y = 60 + random(`ty${i}`) * 560; return <g key={i} stroke="#2B1A1C" strokeWidth={7}><ellipse cx={x} cy={y} rx={26} ry={42} fill={i % 2 ? '#3B8C4E' : '#5CA23A'} /></g>; })}
        {Array.from({ length: 22 }, (_, i) => { const x = 60 + (i % 6) * 105 + random(`vx${i}`) * 30, y = 1230 + Math.floor(i / 6) * 92; return <g key={i} stroke="#2B1A1C" strokeWidth={7}><rect x={x} y={y} width={56} height={44} fill="#FFF2DC" /><path d={`M${x - 8} ${y} l36 -34 l36 34Z`} fill="#D9603C" /></g>; })}
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={778 + i * 1.5} cy={868 + i * 31} rx={15} ry={22} fill="none" stroke="#2B1A1C" strokeWidth={17} />)}
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={778 + i * 1.5} cy={868 + i * 31} rx={15} ry={22} fill="none" stroke="#B9C6D2" strokeWidth={8} />)}
        <g fill="none" strokeDasharray={L}>
          <path d="M860 430 C700 360 420 420 340 640 C300 760 300 880 350 1000" stroke="#2B1A1C" strokeWidth={40} strokeDashoffset={L * (1 - route * 0.87)} opacity={route > 0 ? 1 : 0} />
          <path d="M860 430 C700 360 420 420 340 640 C300 760 300 880 350 1000" stroke="#FFD044" strokeWidth={22} strokeDashoffset={L * (1 - route * 0.87)} opacity={route > 0 ? 1 : 0} />
        </g>
        {tekst(330, 1215, 'YOUR CITY')}
        {tekst(640, 1040, 'CHAIN', 44)}
        {tekst(250, 560, 'HILL', 60)}
        <g transform={`translate(${sx} ${sy}) scale(1.25) rotate(${Math.sin(f * 0.4) * 5})`} stroke="#2B1A1C" strokeWidth={8}>
          <path d="M-62 10 Q0 30 62 4 Q46 62 0 62 Q-44 62 -62 10Z" fill="#B06A38" />
          <path d="M-6 8 L-6 -92" strokeWidth={14} />
          <path d="M-50 -6 L42 -96 L42 -6Z" fill="#D23B33" />
        </g>
        {f < start && <g transform={`translate(860 960) scale(${kruis})`}><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#2B1A1C" strokeWidth={56} /><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#E5352B" strokeWidth={32} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

/** Balken ploppen de heuvel op, vetpotten erbij; één man glijdt uit. */
const Balken = ({ glij = 0.45 }: { glij?: number }) => {
  const f = useCurrentFrame(), n = useDuur();
  const klaar = lin(f, 0, n * 0.8, 12, 52);
  const logs = LOGS.map((l, i) => { const t = Math.min(1, Math.max(0, klaar - i)); return { ...l, p: [l.p[0], l.p[1] + (1 - t) * 1.6 + (t === 0 ? -50 : 0), l.p[2]] as V3 }; });
  const g = Math.max(0, f - n * glij), gz = -3.4 + g * 0.085, gx = padX(gz);
  const man = (x: number, z: number, p: Pose, sp = false) => <Pop pose={p} pos={[padX(z) + x, hoogte(padX(z) + x, z) + 0.06, z]} h={1.9} spiegel={sp} fijn={1.2} />;
  const boen = Math.sin(f * 0.5) * 26;
  return (
    <Toneel pos={[2.1, 5.2, 9.3 - f * 0.012]} kijk={[0.2, 2.6, -4]} fov={35} midden={[0, 4, -4]} bereik={22}>
      <Heuvel f={f} logs={logs} />
      {man(-1.75, 0.2, { hoed: 'muts', tuniek: '#3E8E7E', mond: 'lach', ogen: 0.9, kijk: [0.6, 0.6], emmer: true, armR: [130, -190], armL: [-96 + boen, -150] })}
      {man(1.9, -2.6, { hoed: 'band', tuniek: '#E2B04A', huid: '#D99A6C', snor: '#2A1A18', mond: 'recht', ogen: 0.8, brauw: -0.6, emmer: true, armR: [130, -190], armL: [-96 - boen, -150] }, true)}
      {man(-1.9, -7, { hoed: 'kap', tuniek: '#B8352F', snor: '#3A2018', mond: 'gil', brauw: -1, armR: [150, -400 + boen], armL: [-110, -160] })}
      {man(1.9, -10, { hoed: 'muts', tuniek: '#5577B8', accent: '#D9822B', mond: 'lach', armL: [-96 + boen, -200], armR: [96 + boen, -200] })}
      <Pop pose={{ hoed: 'muts', tuniek: '#D9822B', accent: '#3E8E7E', mond: g ? 'gil' : 'lach', ogen: g ? 1.35 : 1, pupil: g ? 8 : 16, brauw: g ? 1 : 0, stap: g ? undefined : f * 0.4, armL: g ? [-170, -430] : [-112, -160], armR: g ? [170, -430] : [112, -160] }} pos={[gx, hoogte(gx, gz) + (g ? 0.3 : 0.12), gz]} rol={g ? Math.min(1.25, g * 0.2) + Math.sin(g * 0.6) * 0.08 : 0} h={1.9} fijn={1.4} />
    </Toneel>
  );
};

/** Ossen van voren, schip erachter. */
const Ossen = () => {
  const f = useCurrentFrame();
  const z = -9 + f * 0.025, mx = padX(-3.4);
  const os = (x: number, i: number) => { const oz = z + 5.4, ox = padX(oz) + x; return <Bord naam="os" w={700} hp={700} f={tekenOs} pos={[ox, hoogte(ox, oz) + 0.1 + Math.abs(Math.sin(f * 0.35 + i)) * 0.1, oz]} h={1.75} rol={Math.sin(f * 0.35 + i) * 0.05} />; };
  return (
    <Toneel pos={[mx - 0.5, hoogte(mx, -3.4) + 1.2, 1.6]} kijk={[mx, hoogte(mx, -3.4) + 1.35, -3.4]} fov={46} midden={[0, 5, -6]} bereik={18}>
      <Heuvel f={f} />
      <SleeSchip z={z} f={f} soort={2} schaal={1.1} trekkers={0} />
      {os(-0.75, 0)}
      {os(0.8, 2)}
    </Toneel>
  );
};

const Trommelaar = () => {
  const f = useCurrentFrame();
  const s = Math.sin(f * 0.78), z = -12, x = padX(z), y = hoogte(x, z) + 0.1;
  const p = (k: number): Pose => ({ hoed: 'kap', tuniek: '#B8352F', accent: '#E3A93B', snor: '#3A2018', trom: true, mond: 'lach', ogen: 1, brauw: -0.5, armL: [-120, -330 + k * 40], armR: [120, -330 - k * 40], hoofd: k * 0.08 });
  return (
    <Toneel pos={[x + 0.2, y + 1.6, z + 4.9]} kijk={[x, y + 1.35, z]} fov={40} rol={s * 0.02} midden={[x, y, z]} bereik={14}>
      <Heuvel f={f} />
      <SleeSchip z={z - 6} f={f} soort={0} schaal={1} trekkers={0} />
      <Pop pose={p(s)} pos={[x, y, z]} h={2.6} fijn={2} />
      <Pop pose={p(-s)} pos={[x - 1.25, y + 0.3, z - 1.4]} h={2.4} />
      <Pop pose={p(-s)} pos={[x + 1.35, y + 0.3, z - 1.5]} h={2.4} />
    </Toneel>
  );
};

const ZeilOp = () => {
  const f = useCurrentFrame();
  const z = -8 + f * 0.05, x = padX(z), y = hoogte(x, z), t = zacht(f, 0, 16, 0, 1);
  return (
    <Toneel pos={[x + 2.6, y - 1.9, z + 7.6]} kijk={[x, y + 1.4 + t * 2.6, z]} fov={46} midden={[x, y, z]} bereik={18}>
      <Heuvel f={f} />
      <SleeSchip z={z} f={f} soort={0} schaal={1.2} trekkers={4} />
    </Toneel>
  );
};

/** Droge blik in de camera. */
const Droog = () => {
  const f = useCurrentFrame();
  return (
    <Toneel pos={[0, 4.75, 24.6 - f * 0.012]} kijk={[0, 4.85, 4]} fov={34} midden={[0, 4, 2]}>
      <Heuvel f={f} />
      {[0, 1, 2, 3].map((i) => <SleeSchip key={i} z={-3 - i * 6 + f * 0.05} f={f} soort={i} schaal={0.9} trekkers={2} />)}
      <Muur z={20.2} y={2.75} />
      <Pop pose={{ ...WACHT, ogen: f > 12 && f < 16 ? 0 : 0.62, pupil: 14, mond: 'recht', brauw: 0.1 }} pos={[0, 3.15, 21.3]} h={2.7} fijn={2} />
    </Toneel>
  );
};

/** De vloot dobbert binnen de ketting. */
const InHaven = () => {
  const f = useCurrentFrame();
  return (
    <Toneel pos={[0.2, 6.3, 27 - f * 0.012]} kijk={[0, 2.2, 4]} fov={38} midden={[0, 2, 8]}>
      <Heuvel f={f} />
      {Array.from({ length: 9 }, (_, i) => <Schip key={i} pos={[-4.2 + (i % 3) * 4 + (Math.floor(i / 3) % 2) * 1.2, -0.42 + Math.sin(f * 0.1 + i) * 0.07, 7.2 + Math.floor(i / 3) * 3.9]} rot={[0, 0.25 * Math.sin(i * 2.3), Math.sin(f * 0.1 + i) * 0.04]} schaal={0.72} soort={i} />)}
      <SleeSchip z={-3 + f * 0.05} f={f} soort={1} trekkers={4} />
      <SleeSchip z={-10 + f * 0.05} f={f} soort={2} trekkers={4} />
      <Muur z={20.6} y={2.75} />
      <Pop pose={{ ...WACHT, ogen: 1.35, pupil: 8, mond: 'oh', brauw: 1, zweet: true, hoofd: Math.sin(f * 1.6) * 0.02, armL: [-70, -320], armR: [70, -320] }} pos={[0, 3.75, 22]} h={2.2} fijn={2} />
    </Toneel>
  );
};

/** Te weinig mannen: dezelfde drie rennen heen en weer over de muur. */
const KleinLeger = () => {
  const f = useCurrentFrame(), n = useDuur();
  const rechts = f < n / 2, x = rechts ? lin(f, 0, n / 2, -1.9, 1) : lin(f, n / 2, n, 1, -1.5);
  return (
    <Toneel pos={[0, 5.8, -3.6]} kijk={[0.3, 4.9, -14]} fov={42} midden={[0, 0, -14]} bereik={26}>
      <Water f={f} />
      <Stad />
      {[0, 1, 2].map((i) => <Pop key={i} pose={{ ...WACHT, tuniek: ['#7A3E8E', '#2F6FB0', '#3E8E7E'][i], accent: ['#C43A31', '#2F6FB0', '#E3A93B'][i], mond: 'gil', ogen: 1.2, pupil: 10, brauw: 1, zweet: true, kijk: [0.9, 0], stap: f * 0.75 + i, kantel: 0.12, armL: [-140, -260 + Math.sin(f * 0.75 + i) * 60], armR: [140, -260 - Math.sin(f * 0.75 + i) * 60] }} pos={[x + 0.3 + (i - 1) * 1.15, 3.5 + Math.abs(Math.sin(f * 0.75 + i)) * 0.16, -13.4]} h={2.1} spiegel={!rechts} />)}
    </Toneel>
  );
};

const vlag = (kl: string, teken: 'maan' | 'kruis') => (c: CanvasRenderingContext2D) => {
  const p = new Path2D('M14 20 Q110 -10 200 24 T386 22 L386 216 Q290 246 200 214 T14 216Z');
  c.fillStyle = kl;
  c.fill(p);
  c.fillStyle = '#F2BD3F';
  if (teken === 'kruis') { c.fillRect(184, 54, 30, 130); c.fillRect(134, 104, 130, 30); }
  else { c.fillStyle = '#FFF3DA'; c.beginPath(); c.arc(196, 120, 62, 0, 7); c.fill(); c.fillStyle = kl; c.beginPath(); c.arc(216, 112, 50, 0, 7); c.fill(); }
  c.strokeStyle = '#2B1A1C';
  c.lineWidth = 11;
  c.lineJoin = 'round';
  c.stroke(p);
};
const STOK = PAAL(0.07, 3.4);

/** 29 mei 1453: de vlag gaat neer, de andere omhoog. Geen geweld in beeld. */
const Val = () => {
  const f = useCurrentFrame(), n = useDuur();
  const t = TORENS[4], neer = lin(f, n * 0.2, n * 0.42, 0, 1), op = zacht(f, n * 0.46, n * 0.66, 0, 1);
  return (
    <Toneel avond pos={[t - 4.4 + f * 0.012, 6.2, 3.8 - f * 0.018]} kijk={[t - 2.2, 6.7, -14]} fov={42} midden={[0, 0, -14]} bereik={32} zon={[26, 16, 20]}>
      <Water f={f} />
      <Stad />
      <Vorm geo={STOK} kleur="#7C4A2A" pos={[t, 7.4, -13]} dikte={0.03} />
      {neer < 1 && <Bord naam="vlag-rom" w={400} hp={240} f={vlag('#7A2E8E', 'kruis')} pos={[t - 1.15 - neer * 1.2, 7.7 - neer * neer * 7, -12.8]} h={1.3} rol={neer * 1.4 + Math.sin(f * 0.2) * 0.03} />}
      {op > 0 && <Bord naam="vlag-osm" w={400} hp={240} f={vlag('#D23B33', 'maan')} pos={[t - 1.15, 5.6 + op * 2.1, -12.8]} h={1.3} rol={Math.sin(f * 0.2) * 0.03} />}
      {Array.from({ length: 16 }, (_, i) => { const q = (f * 0.011 + random(`ro${i}`)) % 1, bx = [0.2, -2.2, 7][i % 3]; return <Wolkje key={i} rook pos={[bx + Math.sin(q * 5 + i) * 0.6 + q * 1.6, 4.4 + q * 9, -20 - (i % 4)]} r={(0.5 + q * 1.5) * (1 - q ** 4)} />; })}
      <Schip pos={[-4.2, -0.4, -7.4]} rot={[0, 1, Math.sin(f * 0.1) * 0.04]} schaal={0.7} soort={1} />
    </Toneel>
  );
};

/** De keizer gooit zijn kroon af, rent het stof in en is weg. */
const Keizer = () => {
  const f = useCurrentFrame(), n = useDuur();
  const af = n * 0.3, weg = n * 0.62, los = f >= af, q = Math.max(0, (f - af) / 16);
  const ren = lin(f, af, weg, 0, 1), z = -10 - ren * 3.6, dicht = lin(f, weg - 12, weg + 4, 0, 1);
  const kx = -0.6 * Math.min(1, q), ky = q < 1 ? 1.75 + 2.6 * q - 4.3 * q * q : 0.05;
  return (
    <Toneel avond pos={[0.15, 2.1, -4.6]} kijk={[0, 1.65, -12]} fov={42} midden={[0, 0, -11]} bereik={12} zon={[-14, 16, 14]} mist={[9, 34]}>
      <Vorm geo={DOOS} kleur="#B98A5E" pos={[0, -0.1, -14]} schaal={[40, 0.2, 40]} dikte={0} />
      {[-1, 1].map((k) => <Vorm key={k} geo={DOOS} kleur="#C9A06C" pos={[k * 3.1, 2, -15.5]} schaal={[3, 4.2, 1.6]} dikte={0.02} />)}
      {[[-1.9, 0.5, 0.9], [1.95, 0.45, 0.8], [2.3, 0.3, 0.6], [-2.2, 0.25, 0.5]].map(([x, y, s], i) => <Vorm key={i} geo={DOOS} kleur="#DDBF8A" pos={[x, y * 0.6, -12.6 + i * 0.5]} rot={[0.3, i, 0.2]} schaal={s} dikte={0.04} />)}
      {dicht < 1 && <Pop pose={{ ...KEIZER, hoed: los ? 'bloot' : 'kroon', zwaard: true, mond: los ? 'gil' : 'recht', ogen: 1, brauw: -1, stap: los ? f * 0.8 : undefined, armR: [150, los ? -400 : -330], armL: [-120, los && f < af + 8 ? -430 : -180], kantel: los ? Math.sin(f * 0.8) * 0.05 : 0 }} pos={[0, 0, z]} h={2.7} fijn={2} />}
      {los && <Bord naam="kroon" w={300} hp={200} f={(c) => { c.lineJoin = 'round'; kroon(c, 150, 150); }} pos={[kx, ky, -9.4]} h={0.5} rol={q < 1 ? q * 6 : 0.12} />}
      {Array.from({ length: 34 }, (_, i) => { const g = lin(f, weg - 16 + (i % 8), weg + 4 + (i % 8), 0.25, 1), a = random(`ka${i}`) * 4.6 - 2.3; return <Wolkje key={i} pos={[a + Math.sin(f * 0.05 + i) * 0.12, 0.2 + random(`kb${i}`) * 3.1 * g, -11.4 - (i % 5) * 0.55 + (i % 7) * 0.12]} r={(0.35 + random(`kc${i}`) * 0.6) * g} />; })}
    </Toneel>
  );
};

const Slot = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <S7 />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 215, textAlign: 'center', transform: `scale(${veer(f, 10)})`, fontFamily: DIK, fontSize: 62, color: '#2B1A1C' }}>
        <span style={{ background: '#FFD044', border: '9px solid #2B1A1C', borderRadius: 40, padding: '14px 38px', display: 'inline-block' }}>Comment HISTORY for the app</span>
      </div>
    </AbsoluteFill>
  );
};

const PlanShot = () => <S5 plan />;

export { Balken, Droog, InHaven, Kaart, Keizer, KleinLeger, LegeMuur, Ossen, PaardInZee, PlanShot, Slot, Trommelaar, Val, VierSchepen, Wachten, ZeilOp };

// ---------- montage ----------
export type Zin = { begin: number; eind: number; woorden: { w: string; a: number }[] };
const Z = timing as Zin[];
const fr = (s: number) => Math.round(s * 30);
/** begin van een woord in zin i (of van de zin zelf) */
const T = (i: number, w?: string) => {
  if (!w) return fr(Z[i].begin);
  const x = Z[i].woorden.find((q) => q.w.toLowerCase().startsWith(w));
  if (!x) throw new Error(`woord ${w} niet in zin ${i}`);
  return fr(x.a) - 1;
};
const SHOTS: [FC, number][] = [
  [S1, 0], [S2, 52], [S3, T(1)], [S4, T(1, 'and')], [Wachten, T(2)], [LegeMuur, T(2, 'so')], [VierSchepen, T(3)], [PaardInZee, T(4)], [PlanShot, T(5)], [Kaart, T(5, 'if')],
  [Balken, T(6)], [S6, T(7)], [Ossen, T(8)], [Trommelaar, T(8, 'drums')], [ZeilOp, T(8, 'sails')], [Droog, T(8, 'on')], [InHaven, T(9)], [KleinLeger, T(9, 'and')], [Val, T(10)], [Keizer, T(11)], [Slot, T(12)],
];
export const SCHEPEN_VOL_DUUR = fr(Z[12].eind) + 34;
if (SCHEPEN_VOL_DUUR > 58 * 30) throw new Error(`te lang: ${SCHEPEN_VOL_DUUR / 30} s`);

const ACCENT = /^(warships|hill|constantinople|chain|just|smash|angry|sea|crazy|around|greased|seventy|oxen|drums|sails|inside|tiny|falls|roman|emperor|never|histora)/i;
const maakBlokken = (zinnen: Zin[]) => zinnen.flatMap((z) => {
  const uit: { t: string; a: number; k: boolean }[] = [];
  let open = false;
  for (const { w, a } of z.woorden) {
    const l = uit[uit.length - 1];
    if (open && l && `${l.t} ${w}`.length <= 14) { l.t += ` ${w}`; l.k ||= ACCENT.test(w); }
    else uit.push({ t: w, a, k: ACCENT.test(w) });
    open = !/[.,!?]$/.test(w);
  }
  return uit;
});
export const Ondertitel = ({ zinnen = Z }: { zinnen?: Zin[] }) => {
  const f = useCurrentFrame();
  const BLOKKEN = useMemo(() => maakBlokken(zinnen), [zinnen]);
  const b = BLOKKEN[Math.max(0, BLOKKEN.findLastIndex((x) => f >= fr(x.a) - 1))];
  const s = b.a === 0 ? 1 : zacht(f - fr(b.a) + 1, 0, 4, 0.8, 1);
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1450, textAlign: 'center', fontFamily: DIK, fontSize: b.t.length > 13 ? 104 : 118, lineHeight: 1, textTransform: 'uppercase', color: b.k ? '#FFD044' : '#fff', WebkitTextStroke: '20px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${s})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>{b.t}</div>
  );
};

const w = (n: string) => `watals-sfx/${n}.wav`, t = (n: string) => `toon/sfx-${n}.wav`;
const SFX: [string, number, number][] = [
  [w('whoosh'), 29, 0.35], [w('whoosh'), 50, 0.4], [t('metaal'), T(1, 'and') + 50, 0.4], [w('whoosh'), T(2, 'just') - 4, 0.35],
  ...[8, 17, 26, 35].map((d): [string, number, number] => [t('dreun'), T(3) + d, 0.3]), [w('val'), T(4) + 24, 0.3], [t('plop'), T(5) + 4, 0.5],
  [t('papier'), T(5, 'if') - 3, 0.35], [w('inslag'), T(5, 'if') + 24, 0.3], ...Array.from({ length: 14 }, (_, i): [string, number, number] => [t('hout'), T(6) + i * 5, 0.3]),
  [w('whoosh'), T(7) - 3, 0.35], ...Array.from({ length: 7 }, (_, i): [string, number, number] => [t('trom'), T(8) + i * 8, 0.6]), [t('dreun'), T(9), 0.35],
  [t('dreun'), T(10), 0.45], [t('zwaard'), T(11) + 4, 0.35], [w('whoosh'), T(11, 'never') - 6, 0.3], [w('munt'), T(12) + 4, 0.3],
];

export const SchepenVol = () => (
  <AbsoluteFill style={{ background: '#69BDEB' }}>
    {SHOTS.map(([S, a], i) => <Sequence key={i} from={a} durationInFrames={(SHOTS[i + 1]?.[1] ?? SCHEPEN_VOL_DUUR) - a}><S /></Sequence>)}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(60,20,10,.28) 100%)' }} />
    <Ondertitel />
    <Audio src={staticFile('toon/schepen-vol-stem.wav')} />
    <Audio src={staticFile('lokaal/stem-bed2.mp3')} loop volume={(f) => 0.2 * interpolate(f, [0, 8, SCHEPEN_VOL_DUUR - 24, SCHEPEN_VOL_DUUR], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
    {SFX.map(([n, a, v], i) => <Sequence key={i} from={a} durationInFrames={45}><Audio src={staticFile(n)} volume={v} /></Sequence>)}
  </AbsoluteFill>
);
export const SchepenOmslag = () => (
  <AbsoluteFill>
    <Sequence from={-44}><S1 /></Sequence>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 265, textAlign: 'center', fontFamily: DIK, fontSize: 138, lineHeight: 0.98, color: '#FFD044', WebkitTextStroke: '24px #2B1A1C', paintOrder: 'stroke fill' }}>70 SHIPS<br /><span style={{ color: '#fff', fontSize: 104 }}>ON A HILL?!</span></div>
  </AbsoluteFill>
);
