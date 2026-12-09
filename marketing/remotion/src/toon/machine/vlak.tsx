import type React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { DIK, veer } from '../SchepenProef';
import { LETTERBREEDTE, ONDERTITEL_ACCENT } from './catalogus';
import { val, zichtbaar } from './hulp';

/** 2D-settings: een gekleurd vlak met getekende items (kaart, stempel, voet, klok, pakket, trein ...), 1080 x 1920. */
const sw = (f: number, per: number, amp: number, ph = 0) => Math.sin((f / per) * Math.PI * 2 + ph) * amp;
export const tekst = (x: number, y: number, t: string, s = 80, kl = '#FFF8E6', hoek = 0) => <text x={x} y={y} textAnchor="middle" fontFamily={DIK} fontSize={s} fill={kl} stroke="#2B1A1C" strokeWidth={s * 0.22} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${hoek} ${x} ${y})`}>{t}</text>;

const Voet = ({ kleur = '#A9C2E4', zwel = 0, schaal = 1 }: { kleur?: string; zwel?: number; schaal?: number }) => (
  <g transform={`scale(${schaal * (1 + zwel * 0.55)})`} stroke="#2B1A1C" strokeWidth={14} strokeLinejoin="round">
    <path d="M-120 200 C-190 60 -150 -150 -60 -200 C40 -250 140 -170 150 -40 C160 100 140 230 40 290 C-40 330 -90 280 -120 200Z" fill={kleur} />
    {[[-110, -250, 44], [-40, -300, 40], [30, -296, 36], [92, -262, 32], [140, -210, 28]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.15} fill={kleur} />)}
    <path d="M-70 40 q40 -30 90 -10 M-60 110 q50 -20 100 0" fill="none" stroke="#6B7FA8" strokeWidth={9} />
  </g>
);

type Item = { type: string; pos?: any; schaal?: any; hoek?: any; kleur?: string; van?: number; tot?: number; pop?: boolean; [k: string]: any };

const Kaart = ({ it, f, n }: { it: Item; f: number; n: number }) => {
  const p = val(it.route ?? 1, f, n), s2 = val(it.zoom ?? 1, f, n), [cx, cy] = val(it.midden ?? [540, 960], f, n) as [number, number];
  const route = 'M250 380 C330 520 280 640 380 760 S520 960 560 1100 S700 1300 790 1470';
  return (
    <g transform={`translate(${540 - cx * s2} ${960 - cy * s2}) scale(${s2})`}>
      <path d="M-40 -40 H560 C500 220 340 300 250 420 C150 520 60 560 -40 580Z" fill="#4FA8C8" stroke="#2B1A1C" strokeWidth={10} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${40 + (i % 4) * 110} ${60 + Math.floor(i / 4) * 120 + Math.sin(f * 0.2 + i) * 6} q20 -16 40 0 t40 0`} stroke="#CFEFF7" strokeWidth={7} fill="none" />)}
      {Array.from({ length: 26 }, (_, i) => { const x = 420 + random(`kx${i}`) * 600, y = 150 + random(`ky${i}`) * 1100; return <ellipse key={i} cx={x} cy={y} rx={22} ry={34} fill={i % 2 ? '#7DA84A' : '#5C9A38'} stroke="#2B1A1C" strokeWidth={5} />; })}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${640 + i * 90} 1540 l60 -150 l60 150Z`} fill="#C9D6DE" stroke="#2B1A1C" strokeWidth={9} />)}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${676 + i * 90} 1470 l24 -60 l24 60Z`} fill="#fff" stroke="#2B1A1C" strokeWidth={5} />)}
      <path d="M860 1540 V1300" stroke="#2B1A1C" strokeWidth={10} />
      <g transform={`translate(860 1300) skewY(${Math.sin(f * 0.3) * 4})`}><rect width={110} height={76} fill="#D8342F" stroke="#2B1A1C" strokeWidth={7} /><path d="M55 14V62M24 38H86" stroke="#fff" strokeWidth={16} /></g>
      <path d={route} fill="none" stroke="#2B1A1C" strokeWidth={40} strokeDasharray={1700} strokeDashoffset={1700 * (1 - p)} />
      <path d={route} fill="none" stroke="#B2693A" strokeWidth={24} strokeDasharray={1700} strokeDashoffset={1700 * (1 - p)} />
      {p > 0.55 && it.label && <g transform="translate(560 1060)">{tekst(0, 0, it.label, 96, ONDERTITEL_ACCENT, -8)}</g>}
      {it.a && tekst(190, 190, it.a, 70, '#fff')}
      {it.b && tekst(880, 1700, it.b, 64, '#fff')}
    </g>
  );
};

const Klok = ({ f, n, it }: { f: number; n: number; it: Item }) => {
  const h = val(it.wijzer ?? { van: 0, naar: 720 }, f, n);
  return (
    <g stroke="#2B1A1C" strokeWidth={16}>
      <circle r={320} fill="#FFF6DE" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -270 L0 -296`} transform={`rotate(${i * 30})`} strokeWidth={14} />)}
      <path d={`M0 0 L0 -250`} transform={`rotate(${h})`} strokeWidth={18} stroke="#C5352E" />
      <path d={`M0 0 L0 -150`} transform={`rotate(${h / 12})`} strokeWidth={26} />
      <circle r={22} fill="#2B1A1C" />
    </g>
  );
};

const SokVorm = ({ kleur = '#F4EEDA' }: { kleur?: string }) => (
  <g stroke="#2B1A1C" strokeWidth={9}>
    <path d="M-60 -170 L60 -170 L62 -30 Q150 -20 156 50 Q150 130 40 130 Q-80 130 -76 20Z" fill={kleur} />
    <path d="M-60 -170 L60 -170 L60 -120 L-60 -120Z" fill="#B8352F" />
  </g>
);
const LaarsVorm = () => (
  <g stroke="#2B1A1C" strokeWidth={9}>
    <path d="M-70 -170 L70 -170 L76 -20 Q170 -16 176 60 L176 100 L-80 100Z" fill="#6B3F2B" />
    <path d="M-80 70 L176 70 L176 104 L-80 104Z" fill="#2E2018" />
  </g>
);

const Brief = ({ it, f, n }: { it: Item; f: number; n: number }) => (
  <g stroke="#2B1A1C" strokeWidth={14}>
    <rect x={-330} y={-420} width={660} height={840} fill="#FFF6DE" />
    {(it.regels ?? []).map((t: string, i: number) => tekst(0, -200 + i * 140, t, 130, '#3A2A5A'))}
    <path d="M0 250 C-120 130 -80 40 0 100 C80 40 120 130 0 250Z" fill="#D8342F" />
    <path d={`M-250 340 q${Math.min(1, val({ van: 0, naar: 1, t1: 0.8 }, f, n)) * 500} -30 0 0`} fill="none" stroke="#8E7F78" strokeWidth={8} />
  </g>
);

const Pakket = ({ it, f, n }: { it: Item; f: number; n: number }) => {
  const b = val(it.bindt ?? { van: 0, naar: 1, t1: 0.7 }, f, n);
  return (
    <g stroke="#2B1A1C" strokeWidth={12}>
      <rect x={-260} y={-190} width={520} height={380} fill="#B88B5A" />
      <path d={`M0 -190 L0 ${-190 + Math.min(1, b * 1.6) * 380} M-260 0 L${-260 + Math.min(1, b * 1.2) * 520} 0`} stroke="#F2E6C8" strokeWidth={22} />
      {b > 0.55 && <ellipse cx={0} cy={0} rx={50} ry={34} fill="#F2E6C8" />}
      {b > 0.65 && it.label && <g transform={`translate(150 -110) rotate(-6) scale(${1 + Math.max(0, 1 - (b - 0.65) * 8)})`}><rect x={-60} y={-50} width={120} height={100} fill="#FFF3DA" stroke="#C5352E" strokeWidth={10} /><text x={0} y={22} textAnchor="middle" fontFamily={DIK} fontSize={56} fill="#C5352E" stroke="none">{it.label}</text></g>}
    </g>
  );
};

const Trein = ({ t, x0 = -150, snel = 28 }: { t: number; x0?: number; snel?: number }) => (
  <g transform={`translate(${x0 + t * snel} 1160)`} stroke="#2B1A1C" strokeWidth={10}>
    <rect x={0} y={-110} width={230} height={150} fill="#C5352E" /><rect x={20} y={-200} width={80} height={90} fill="#C5352E" /><rect x={110} y={-160} width={110} height={50} fill="#3A3A44" />
    {[0, 1, 2].map((i) => <g key={i}><rect x={250 + i * 250} y={-90} width={230} height={130} fill="#6B4A2B" /><rect x={290 + i * 250} y={-150} width={150} height={60} fill="#B88B5A" /></g>)}
    {Array.from({ length: 3 }, (_, i) => <circle key={i} cx={40 + i * 60} cy={50} r={26} fill="#2B1A1C" />)}
    {[0, 1, 2].map((i) => <circle key={i} cx={-30 - i * 60 - ((t * 3) % 60)} cy={-260 - i * 40} r={30 + i * 14} fill="#F4F7FA" stroke="none" opacity={0.9 - i * 0.2} />)}
  </g>
);

/** Stempel: de tekst past altijd in het blok (lettergrootte schaalt mee, minimaal 70; korter dan dat faalt de validatie). */
export const stempelGrootte = (t: string, max = 158) => Math.max(70, Math.min(max, Math.floor(820 / (Math.max(1, t.length) * LETTERBREEDTE))));
const Stempel = ({ it, f }: { it: Item; f: number }) => (
  <g transform={`rotate(-7) scale(${1 + (1 - Math.min(1, veer(f, 3))) * 1.4})`} opacity={f < 3 ? 0 : 1}>
    <rect x={-470} y={-130} width={940} height={260} rx={30} fill="#FFF3DA" stroke="#2B1A1C" strokeWidth={16} />
    <rect x={-440} y={-104} width={880} height={208} rx={18} fill="none" stroke="#C5352E" strokeWidth={12} />
    <text x={0} y={52} textAnchor="middle" fontFamily={DIK} fontSize={stempelGrootte(it.tekst, it.grootte ?? 158)} fill="#C5352E">{it.tekst}</text>
  </g>
);

const ItemEl = ({ it, f, n }: { it: Item; f: number; n: number }) => {
  if (!zichtbaar(it, f)) return null;
  const [x, y] = (val(it.pos ?? [540, 960], f, n) as [number, number]), sc = val(it.schaal ?? 1, f, n) as number, hk = (val(it.hoek ?? 0, f, n) as number) + (it.wiebel ? sw(f, 14, it.wiebel) : 0);
  const pop = it.pop ? 0.6 + Math.min(1, veer(f - (it.van ?? 0) * 30, 0)) * 0.4 : 1;
  let inh = null as null | React.ReactElement;
  switch (it.type) {
    case 'tekst': inh = tekst(0, 0, it.tekst, it.grootte ?? 150, it.kleur ?? ONDERTITEL_ACCENT); break;
    case 'stempel': inh = <Stempel it={it} f={f - (it.van ?? 0) * 30} />; break;
    case 'voet': { const z = val(it.zwel ?? 0, f, n) as number; inh = <Voet kleur={it.kleur} zwel={z + Math.sin(f * 0.5) * 0.04} schaal={1} />; break; }
    case 'sok': inh = <SokVorm kleur={it.kleur} />; break;
    case 'laars': inh = <LaarsVorm />; break;
    case 'klok': inh = <Klok f={f} n={n} it={it} />; break;
    case 'brief': inh = <Brief it={it} f={f} n={n} />; break;
    case 'pakket': inh = <Pakket it={it} f={f} n={n} />; break;
    case 'trein': inh = <Trein t={f - (it.van ?? 0) * 30} x0={it.x0} snel={it.snelheid} />; break;
    case 'kaart': return <Kaart it={it} f={f} n={n} />;
    case 'grond': return <path d="M-20 1300 C200 1200 400 1240 600 1220 C800 1200 960 1160 1100 1200 L1100 1920 L-20 1920Z" fill={it.kleur ?? '#8CC24A'} stroke="#2B1A1C" strokeWidth={12} />;
  }
  return <g transform={`translate(${x} ${y}) rotate(${hk}) scale(${sc * pop})`}>{inh}</g>;
};

/** 2D-vlak: achtergrond + items. */
export const Vlak = ({ s, f, n }: { s: { achtergrond?: string; planken?: boolean; items?: Item[] }; f: number; n: number }) => (
  <AbsoluteFill style={{ background: val(s.achtergrond ?? '#4A3A2C', f, n) }}>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" strokeLinejoin="round" strokeLinecap="round" style={{ transform: `scale(${1 + f * 0.0007})`, transformOrigin: '50% 50%' }}>
      {s.planken && Array.from({ length: 12 }, (_, i) => <rect key={i} x={0} y={i * 170} width={1080} height={164} fill={i % 2 ? '#8A6642' : '#7A5A3A'} stroke="#2B1A1C" strokeWidth={8} />)}
      {(s.items ?? []).map((it, i) => <ItemEl key={i} it={it} f={f} n={n} />)}
    </svg>
  </AbsoluteFill>
);


