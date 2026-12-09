import { type ReactNode } from 'react';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DIK } from '../SchepenProef';
import { Buiten, Greppel, Kamer, Papier, Ziekenzaal } from './decor';
import { InktKader, Ln, Vl, ACCENT, ez, lerp, ov, rect, serif, klem } from './kern';
import { BURGER, KIND, MAAT, Man, OFFICIER, OMA, PATIENT, SOLDAAT, ZUSTER, type ManPose } from './mensen';
import { Phoxy, PhoxyPose, Portaal, type PhoxyNaam } from './phoxy';
import { Blik, Bord, Brief, Deksel, Doos, Druppel, GrootVoet, Kaartje, Kruis, Laars, Pakket, Sok, Stempel, Ster, Vlam, Wolkje } from './props';
import plan from './loopgraaf-plan.json';

/**
 * "Why Soldiers Rubbed Each Other's Feet" in stijl B (inkt & oud papier), met Phoxy als zwijgende gids.
 * Zelfde stem, zelfde shot-indeling en tijden als de toon-machine-versie (plan: loopgraaf-plan.json, uit 0.machine-proef/toon-loopgraaf/werk/plan.json).
 * Elke shot = een functie (f = frames sinds shotstart) -> { scene, phoxy-houding, camera }.
 */
export const LOOPGRAAF_B_DUUR = plan.duur;
const F = ({ x, y, s = 1, r = 0, fl = false, children }: { x: number; y: number; s?: number; r?: number; fl?: boolean; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${fl ? -s : s} ${s})`}>{children}</g>
);
const m = (b: ManPose, e: ManPose = {}): ManPose => ({ ...b, ...e });
type Shot = { scene: ReactNode; phoxy: PhoxyNaam; cam?: [number, number, number?, number?]; /* z0, z1, fx, fy */ over?: ReactNode };

const Rimpel = ({ x, y, f }: { x: number; y: number; f: number }) => <Ln d={`M${x - 90} ${y} q45 -${12 + Math.sin(f / 5) * 4} 90 0 t90 0`} w={6} c="#5B5A42" op={0.8} />;
const Badge = ({ t, y = 330 }: { t: string; y?: number }) => (
  <g transform={`translate(540 ${y}) rotate(-3)`}>
    <path d={rect(-230, -80, 460, 150, 10)} fill="#F2EBD4" stroke="#2A1D14" strokeWidth={8} />
    <text x={0} y={36} textAnchor="middle" fontFamily={serif} fontSize={96} fill={ACCENT} stroke="#2A1D14" strokeWidth={2} letterSpacing={4}>{t}</text>
  </g>
);

const shots: Record<string, (f: number, n: number) => Shot> = {
  s01: (f) => ({
    phoxy: 'schrik', cam: [1, 1.05, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={lerp(640, 600, f / 68)} y={lerp(850, 930, ez(f, 0, 68))} s={lerp(0.2, 0.3, ez(f, 0, 68))}><Man p={m(OFFICIER, { mond: 'recht', stap: f * 0.5 })} f={f} /></F>
        <F x={470} y={1330} s={0.86}>
          <Man p={m(SOLDAAT, { voet: 'sok', mond: 'oh', ogen: 1.15, brauw: 0.9, zweet: true, armR: [215, -380] })} f={f} />
          <g transform="translate(222 -330) scale(0.7)"><Laars rol={-12} /></g>
        </F>
      </g>
    ),
  }),
  s02: (f) => ({
    phoxy: 'schrik', cam: [1.02, 1.08, 540, 900],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={760} y={1250} s={0.55}><Man p={m(SOLDAAT, { voet: 'sok', mond: 'oh', ogen: 1.2, hoofd: Math.sin(f * 1.4) * 0.05 })} f={f} /></F>
        <F x={420} y={1400} s={1.12}><Man p={m(OFFICIER, { mond: 'brul', brauw: -1, armR: [250, -860 + Math.sin(f / 2) * 20] })} f={f} /></F>
      </g>
    ),
  }),
  s03: (f) => ({
    phoxy: 'ruik', cam: [1, 1.07, 540, 950],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={760} y={1330} s={0.8} r={-4}><Laars rol={-30} /></F>
        <F x={900} y={1360} s={0.8}><Laars rol={25} /></F>
        <g transform="translate(790 1150)"><Wolkje f={f} /></g>
        <F x={400} y={1340} s={0.9}><Man p={m(SOLDAAT, { voet: 'sok', mond: 'lach', ogen: 0.6, brauw: 0.5, stap: Math.sin(f / 10) * 0.6 })} f={f} /></F>
      </g>
    ),
  }),
  s04: (f, n) => {
    const q = ez(f, 4, 96, (t) => t);
    const pad = 'M300 360 Q380 520 330 640 Q290 780 440 860 Q560 940 540 1040 Q520 1130 700 1140 Q780 1150 830 1190';
    return {
      phoxy: 'kijk', cam: [1, 1.1, 540, 800],
      scene: (
        <g>
          <Papier kleur="#E2D3AE" />
          <Vl d="M-100 -100 H460 Q380 300 330 500 Q280 700 140 800 L-100 860Z" f="#D4DCDA" w={8} dx={-12} />
          {[0, 1, 2].map((i) => <Ln key={i} d={`M${40 + i * 90} ${180 + i * 150} q30 -22 60 0 t60 0`} w={6} c="#5B6A70" />)}
          <clipPath id="kp"><rect x={0} y={0} width={1080} height={lerp(300, 1250, q)} /></clipPath>
          <path d={pad} fill="none" stroke={ACCENT} strokeWidth={14} strokeLinecap="round" strokeDasharray="40 22" clipPath="url(#kp)" />
          {[0, 1, 2, 3].map((i) => <Vl key={i} d={`M${780 + i * 70} 1220 L${810 + i * 70} ${1130 - (i % 2) * 50} L${840 + i * 70} 1220Z`} f="#F2EBD4" w={7} dx={-6} />)}
          <text x={60} y={140} fontFamily={serif} fontSize={56} fill="#2A1D14" letterSpacing={4}>NORTH SEA</text>
          <text x={640} y={1310} fontFamily={serif} fontSize={52} fill="#2A1D14" letterSpacing={3}>SWITZERLAND</text>
          <g transform="translate(640 620) scale(0.6)"><Stempel tekst="700 KM" q={ez(f, 30, 44)} /></g>
          <F x={lerp(300, 830, q)} y={lerp(380, 1190, q)} s={0.09}><Man p={m(SOLDAAT, { stap: f * 0.7 })} f={f} /></F>
        </g>
      ),
    };
  },
  s05: (f) => ({
    phoxy: 'huiver', cam: [1, 1.04, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} water={lerp(0.02, 0.62, ez(f, 9, 69))} />
        <F x={380} y={1360} s={0.9}><Man p={m(SOLDAAT, { mond: 'oh', brauw: 0.9, ogen: 1.1, zweet: true })} f={f} /></F>
        <F x={760} y={1200} s={0.55}><Man p={m(MAAT, { mond: 'oh', brauw: 0.9 })} f={f} /></F>
        <Rimpel x={380} y={1345} f={f} />
        <F x={200} y={lerp(1500, 1200, ez(f, 9, 60)) + Math.sin(f / 6) * 6} s={0.6} r={-30}><Laars /></F>
        <F x={880} y={lerp(1380, 1150, ez(f, 9, 60)) + Math.sin(f / 7) * 6} s={0.5} r={25}><Laars /></F>
        {[200, 880].map((x, i) => <g key={i} transform={`translate(${x} ${300 + i * 80})`}><Druppel f={f} off={i * 9} /></g>)}
      </g>
    ),
  }),
  s06: (f) => {
    const dag = f < 20 ? 'DAY 1' : f < 40 ? 'DAY 2' : 'DAY 3';
    return {
      phoxy: 'treur', cam: [1, 1.05, 540, 950],
      scene: (
        <g>
          <Greppel f={f} water={0.5} />
          <F x={540} y={1420} s={1.02}><Man p={m(SOLDAAT, { mond: 'somber', ogen: 0.8, brauw: 0.7, voet: f > 40 ? 'bleek' : 'laars' })} f={f} /></F>
          <Badge t={dag} />
          {f > 33 && [...Array(24)].map((_, i) => <circle key={i} cx={(i * 211 + 40) % 1080} cy={((i * 97 + (f - 33) * (14 + (i % 4) * 4)) % 1500) + 100} r={7 + (i % 3) * 3} fill="#F2EBD4" stroke="#2A1D14" strokeWidth={3} />)}
        </g>
      ),
    };
  },
  s07: (f) => ({
    phoxy: 'bah', cam: [1, 1.04, 540, 1000],
    scene: (
      <g>
        <Papier kleur="#4A3A2C" />
        <F x={540} y={1450} s={1.05}><GrootVoet zwel={ez(f, 0, 34)} wiebel={Math.sin(f / 5) * 3} /></F>
        <g transform="translate(540 560)"><Stempel tekst="TRENCH FOOT" q={ez(f, 34, 42, (t) => t * t)} /></g>
      </g>
    ),
  }),
  s08: (f) => ({
    phoxy: 'huiver', cam: [1, 1.06, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={200} y={lerp(300, 1330, ez(f, 3, 12, (t) => t * t))} s={0.9} r={14}><Sok kleur="#9A9784" /></F>
        <F x={820} y={1350} s={1}><Doos b={280} h={150} /></F>
        <F x={820} y={1200} s={lerp(1, 0.2, ez(f, 15, 90))}><Vlam f={f} s={1.2} /></F>
        <g transform={`translate(830 ${1150})`}><Wolkje f={f} s={1.4} /></g>
        <F x={400 + Math.sin(f * 1.4) * 5} y={1340} s={0.9}><Man p={m(SOLDAAT, { mond: 'oh', ogen: 1.1, zweet: true, armL: [-90, -400], armR: [90, -400], hoofd: Math.sin(f * 1.3) * 0.04 })} f={f} /></F>
      </g>
    ),
  }),
  s09: (f) => ({
    phoxy: 'treur', cam: [1, 1.03, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = klem(i * 0.1 + (f / 76) * 0.45);
          return <F key={i} x={540 + (i % 2 ? 1 : -1) * (30 + t * 230)} y={820 + t * 560} s={0.1 + t * 0.62}><Man p={m(i % 2 ? SOLDAAT : MAAT, { mond: 'somber', stap: f * 0.5 + i, voet: 'laars', ogen: 0.8 })} f={f} /></F>;
        }).reverse()}
      </g>
    ),
  }),
  s10: (f) => ({
    phoxy: 'treur', cam: [1, 1.03, 540, 800],
    scene: (
      <g>
        <Ziekenzaal f={f} />
        <F x={540} y={560} s={1.5}><Kruis /></F>
        <F x={270} y={1210} s={0.55}><Man p={m(PATIENT, { mond: 'somber', ogen: 0.7 })} f={f} /></F>
        <F x={810} y={1210} s={0.55}><Man p={m(PATIENT, { mond: 'somber', ogen: 0.7, huid: '#D49C70' })} f={f} /></F>
        <Vl d={rect(80, 1060, 380, 250, 10)} f="#FFFFFF" dx={-12} /><Vl d={rect(620, 1060, 380, 250, 10)} f="#FFFFFF" dx={-12} />
        <Vl d={rect(80, 1200, 380, 110, 10)} f="#9A9484" w={8} dx={-8} /><Vl d={rect(620, 1200, 380, 110, 10)} f="#9A9484" w={8} dx={-8} />
        <F x={lerp(950, 300, ez(f, 0, 33, (t) => t))} y={1480} s={0.95}><Man p={m(ZUSTER, { mond: 'lach', stap: f * 0.5 })} f={f} /></F>
      </g>
    ),
  }),
  s11: (f) => ({
    phoxy: 'opper', cam: [1, 1.05, 540, 950],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={320} y={620} s={0.85}><Bord f={f} regels={['1. DRY SOCKS', '2. WHALE OIL', '3. FIND A FRIEND']} /></F>
        <F x={760} y={1340} s={0.88}><Man p={m(OFFICIER, { mond: 'recht', armL: [-310, -780], brauw: -0.4 })} f={f} /></F>
      </g>
    ),
  }),
  s12: (f) => {
    const werp = ez(f, 20, 38, (t) => t);
    return {
      phoxy: 'juich', cam: [1, 1.06, 540, 1000],
      scene: (
        <g>
          <Greppel f={f} />
          <F x={540} y={1340} s={0.9}>
            <Man p={m(SOLDAAT, { voet: 'sok', mond: 'grijns', brauw: 0.6, armR: f < 20 ? [200, -760] : [210, -420 + Math.sin(f / 8) * 20] })} f={f} />
            {f < 20 && <g transform="translate(200 -790) scale(0.8)"><Sok kleur="#9A9784" /></g>}
            {f >= 38 && <g transform="translate(212 -400) scale(0.8) rotate(8)"><Sok kleur="#F4EEDA" /></g>}
          </F>
          {f >= 20 && f < 38 && <F x={lerp(740, 160, werp)} y={lerp(560, 400, werp) - Math.sin(werp * Math.PI) * 260} s={0.8} r={f * 24}><Sok kleur="#9A9784" /></F>}
          {f > 44 && <Badge t="2X A DAY" y={330} />}
        </g>
      ),
    };
  },
  s13: (f) => {
    const n = f < 14 ? 1 : f < 25 ? 2 : 3;
    return {
      phoxy: 'droog', cam: [1, 1.1, 620, 950],
      scene: (
        <g>
          <Greppel f={f} />
          <F x={540} y={1340} s={0.95}>
            <Man p={m(SOLDAAT, { voet: 'sok', mond: f > 36 ? 'recht' : 'grijns', ogen: f > 36 ? 0.7 : 1, brauw: f > 36 ? 0.4 : -0.4, armR: [200, -520] })} f={f} />
            {[...Array(n)].map((_, i) => <g key={i} transform={`translate(${200 + (i - 1) * 56} ${-470 + Math.abs(i - 1) * 16}) scale(0.62) rotate(${(i - 1) * 14})`}><Sok kleur="#9A9784" /></g>)}
            {f > 36 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${160 + i * 52} -380)`}><Druppel f={f} off={i * 7} /></g>)}
          </F>
          <Vl d={ov(740, 1330, 40 + ez(f, 40, 72) * 170, 16 + ez(f, 40, 72) * 22)} f="#CFC6AC" w={6} flat op={0.8} />
        </g>
      ),
    };
  },
  s14: (f) => ({
    phoxy: 'kijk', cam: [1, 1.08, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={540} y={1250} s={0.8}><Man p={m(SOLDAAT, { mond: 'oh', ogen: 1.1, brauw: 0.7 })} f={f} /></F>
        <F x={540} y={1470} s={1.3}><Doos b={420} h={220} /></F>
        <F x={540} y={lerp(300, 1240, ez(f, 3, 14, (t) => t * t))} s={1.3}><Blik /></F>
        {f > 17 && <F x={lerp(540, 800, ez(f, 17, 28))} y={lerp(1160, 900, ez(f, 17, 28)) - Math.sin(ez(f, 17, 28) * Math.PI) * 120} s={1.2} r={f * 30}><Deksel /></F>}
      </g>
    ),
  }),
  s15: (f) => ({
    phoxy: 'ruik', cam: [1, 1.07, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <g transform="translate(500 1190)"><Wolkje f={f} groen s={1.6} /></g>
        <F x={800} y={1330} s={0.9} fl><Man p={m(MAAT, f > 55 ? { mond: 'somber', ogen: 0.15, brauw: 0.6 } : { mond: 'recht' })} f={f} /></F>
        <F x={330} y={1340} s={0.9} r={9}><Man p={m(SOLDAAT, { voet: 'bloot', mond: f > 55 ? 'lach' : 'recht', brauw: -0.2, armR: [150, -150 + Math.sin(f / 3) * 24] })} f={f} /></F>
        <g transform="translate(470 1180)"><Ster f={f} off={1} /></g>
      </g>
    ),
  }),
  s16: (f) => ({
    phoxy: 'kijk', cam: [1, 1.05, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={290} y={1340} s={0.82}><Man p={m(SOLDAAT, { mond: 'lach', armR: [330, -330 + Math.sin(f / 3) * 14] })} f={f} /></F>
        <F x={790} y={1340} s={0.82} fl><Man p={m(MAAT, { mond: 'lach', armR: [330, -330 + Math.cos(f / 3) * 14] })} f={f} /></F>
      </g>
    ),
  }),
  s17: (f) => ({
    phoxy: 'lach', cam: [1, 1.05, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={730} y={1390} s={1}><Doos b={360} h={200} /></F>
        <F x={740} y={1190} s={0.72} fl><Man p={m(MAAT, { mond: 'lach', ogen: 0.3, hoofd: Math.sin(f * 0.8) * 0.05 })} f={f} /></F>
        <F x={340} y={1340} s={0.9} r={10}><Man p={m(SOLDAAT, { mond: 'lach', armR: [330, -250 + Math.sin(f / 2.5) * 20] })} f={f} /></F>
        <g transform="translate(560 1130)"><Ster f={f} /></g>
      </g>
    ),
  }),
  s18: (f) => ({
    phoxy: 'droog', cam: [1, 1.1, 540, 900],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={330} y={1360} s={0.95}><Man p={m(SOLDAAT, { voet: 'bloot', mond: 'recht', ogen: 0.55, brauw: 0.1, kijk: 0 })} f={f} /></F>
        <F x={760} y={1360} s={0.95}><Man p={m(MAAT, { voet: 'bloot', mond: 'recht', ogen: 0.55, brauw: 0.1 })} f={f} /></F>
      </g>
    ),
  }),
  s19: (f) => ({
    phoxy: 'juich', cam: [1, 1.04, 540, 1000],
    scene: (
      <g>
        <Buiten f={f} />
        <F x={lerp(220, 360, ez(f, 0, 43))} y={1420} s={0.7}><Man p={m(SOLDAAT, { mond: 'lach', stap: f * 0.55, voet: 'laars' })} f={f} /></F>
        <F x={lerp(560, 700, ez(f, 0, 43))} y={1370} s={0.7}><Man p={m(MAAT, { mond: 'lach', stap: f * 0.55 + 1 })} f={f} /></F>
      </g>
    ),
  }),
  s20: (f) => ({
    phoxy: 'lach', cam: [1, 1.05, 540, 1000],
    scene: (
      <g>
        <Kamer f={f} />
        {[0, 1].map((i) => (
          <g key={i}>
            <F x={i ? 800 : 280} y={1480} s={1}><Doos b={320} h={240} /></F>
            <F x={i ? 800 : 280} y={1250} s={0.82}><Man p={m(OMA(i), { mond: 'lach', armL: [-90, -380 + Math.sin(f / 3 + i) * 24], armR: [90, -380 + Math.cos(f / 3 + i) * 24] })} f={f} /></F>
          </g>
        ))}
        {[0, 1].map((i) => <F key={i} x={i ? 960 : 120} y={1560} s={0.5}><Man p={m(KIND, { mond: 'lach', tuniek: i ? '#4F8FC4' : '#D8584A', armL: [-90, -380 + Math.sin(f / 2 + i) * 20], armR: [90, -380 + Math.cos(f / 2 + i) * 20] })} f={f} /></F>)}
      </g>
    ),
  }),
  s21: (f) => ({
    phoxy: 'opper', cam: [1, 1.04, 540, 1000],
    scene: (
      <g>
        <Kamer f={f} />
        <F x={330} y={1400} s={0.95}><Man p={m(OMA(0), { mond: 'lach', armR: [190, -420] })} f={f} /></F>
        <F x={520} y={1250} s={0.46}><Pakket /></F>
        <F x={780} y={1400} s={0.95} fl><Man p={m(BURGER, { mond: 'lach' })} f={f} /></F>
      </g>
    ),
  }),
  s22: (f) => ({
    phoxy: 'opper', cam: [1, 1.05, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={360} y={1340} s={0.9}>
          <Man p={m(SOLDAAT, { voet: 'sok', mond: f < 13 ? 'oh' : 'lach', armR: [210, -450] })} f={f} />
          <g transform="translate(226 -440) scale(0.8)">{f < 13 ? <Pakket /> : <Sok kleur="#F4EEDA" />}</g>
        </F>
        <F x={780} y={1340} s={0.9} fl><Man p={m(MAAT, { mond: 'lach' })} f={f} /></F>
        {f > 12 && <g transform={`translate(${430 + Math.cos(f / 2) * 80} ${760 + Math.sin(f / 2) * 40})`}><Ster f={f} /></g>}
      </g>
    ),
  }),
  s23: (f) => ({
    phoxy: 'treur', cam: [1.12, 1, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} water={0.3} />
        <F x={540} y={1060} s={0.22}><Man p={m(SOLDAAT, { mond: 'somber', ogen: 0.8 })} f={f} /></F>
        <rect width={1080} height={1920} fill="#B79B72" opacity={0.18} />
      </g>
    ),
  }),
  s24: (f) => ({
    phoxy: 'opper', cam: [1, 1.07, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        {f > 24 && <circle cx={540} cy={850} r={420} fill={ACCENT} opacity={0.14 * ez(f, 24, 34)} />}
        <F x={540} y={1360} s={0.95}>
          <Man p={m(SOLDAAT, { voet: 'sok', mond: f < 24 ? 'oh' : 'lach', brauw: f < 24 ? 0.4 : -0.5, armR: [220, -470] })} f={f} />
          <g transform="translate(236 -470) scale(0.85)">{f < 24 ? <Pakket /> : <Sok kleur="#F4EEDA" />}</g>
        </F>
        {f > 24 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${540 + Math.cos(f / 3 + i * 2.1) * 230} ${820 + Math.sin(f / 3 + i * 2.1) * 120})`}><Ster f={f} off={i} /></g>)}
      </g>
    ),
  }),
  s25: (f) => ({
    phoxy: 'lach', cam: [1, 1.05, 540, 900],
    scene: (
      <g>
        <Papier planken kleur="#C8B48C" />
        <circle cx={540} cy={880} r={520} fill={ACCENT} opacity={0.1} />
        <F x={540} y={880} s={lerp(1, 1.18, ez(f, 0, 57, (t) => t))} r={-4}><Brief regels={['KEEP', 'WARM!']} /></F>
        <F x={850} y={1520} s={1.4} r={14}><Sok kleur="#F4EEDA" /></F>
      </g>
    ),
  }),
  s26: (f) => ({
    phoxy: 'juich', cam: [1, 1.04, 540, 1000],
    scene: (
      <g>
        <Greppel f={f} />
        <F x={540} y={1460} s={1.3}><Doos b={600} h={200} /></F>
        <F x={380} y={1290} s={0.66}><Man p={m(SOLDAAT, { voet: 'sok', mond: 'lach' })} f={f} /></F>
        <F x={700} y={1290} s={0.66} fl><Man p={m(MAAT, { voet: 'sok', mond: 'lach' })} f={f} /></F>
        <g transform={`translate(540 330) scale(${0.75 + 0.2 * ez(f, 0, 10)})`}><Kaartje href={staticFile('toon/first-world-war-4.webp')} tekst="CHAPTER 4: THE TRENCHES" /></g>
      </g>
    ),
  }),
};

const Ondertitel = () => {
  const f = useCurrentFrame();
  const bl = plan.blokken;
  const i = bl.findLastIndex((x) => f >= x.a);
  if (i < 0) return null;
  const b = bl[i];
  const sc = b.a === 0 ? 1 : lerp(0.8, 1, ez(f - b.a, 0, 4));
  return <div style={{ position: 'absolute', left: 60, right: 140, top: 1330, textAlign: 'center', fontFamily: DIK, fontSize: b.t.length > 13 ? 100 : 114, lineHeight: 1, textTransform: 'uppercase', color: b.k ? ACCENT : '#fff', WebkitTextStroke: '20px #2B1A1C', paintOrder: 'stroke fill', transform: `scale(${sc})`, filter: 'drop-shadow(0 8px 0 rgba(43,26,28,.55))' }}>{b.t}</div>;
};

const ShotEl = ({ id, n }: { id: string; n: number }) => {
  const f = useCurrentFrame();
  const s = shots[id](f, n);
  const [z0, z1, fx = 540, fy = 1000] = s.cam ?? [1, 1.04];
  const z = lerp(z0, z1, f / Math.max(1, n));
  return (
    <>
      <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>{s.scene}</g>
      <PhoxyGids naam={s.phoxy} f={f} eerste={id === 's01'} />
    </>
  );
};

/** Phoxy rechtsonder/linksonder in beeld: onder de ondertitel, buiten de camerabeweging. */
const PhoxyGids = ({ naam, f, eerste }: { naam: PhoxyNaam; f: number; eerste: boolean }) => {
  const X = 150, Y = 1750, S = 0.38;
  const r = eerste ? f * 1.5 : 99; // portaalritueel ~1 s (30 frames), daarna staat hij
  const uit = eerste ? ez(f, 4, 18, (t) => t) : 1;
  const sc = lerp(0.05, S, uit), py = lerp(1560, Y, uit) - Math.sin(uit * Math.PI) * 120;
  return (
    <g>
      <Vl d={ov(X, Y + 6, 120, 20)} f="#B7A981" w={6} flat />
      {eerste && <g transform="translate(-80 1240) scale(0.5)"><Portaal f={r} /></g>}
      {(!eerste || f >= 4) && (
        <g transform={`translate(${lerp(190, X, uit)} ${py}) rotate(${eerste ? (1 - uit) * 540 : 0}) scale(${sc / S})`}>
          <PhoxyPose naam={naam} f={f} scale={S} />
        </g>
      )}
    </g>
  );
};

export const LoopgraafB = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#E9DBB8' }}>
      <InktKader f={f}>
        {plan.shots.map((s) => (
          <Sequence key={s.id} from={s.van} durationInFrames={s.dur} name={s.id} layout="none"><ShotEl id={s.id} n={s.dur} /></Sequence>
        ))}
      </InktKader>
      <Ondertitel />
    </AbsoluteFill>
  );
};
export { Phoxy };
