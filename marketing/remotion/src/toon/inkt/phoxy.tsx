import { Easing } from 'remotion';
import { BLAUW, Buis, ez, INKT, Ln, ORANJE, ov, POOT, ROOM, Vl, lerp } from './kern';

/**
 * Phoxy, de tijdreizende gids (stijl B). Zwijgend: hij reageert alleen met houding en gezicht.
 * <Phoxy pose={...} /> staat met zijn voeten op (0,0), hoogte ~712 eenheden (schaal met transform).
 * <PhoxyPose naam="schrik" f={frame} /> geeft kant-en-klare reacties; <Portaal f={...}/> is het openingsritueel.
 */
export type VosPose = { ogen?: number; kijk?: [number, number]; knijp?: number; oor?: number; staart?: number; groen?: number; sjaal?: number; hoofd?: number; mond?: 'recht' | 'bah' | 'gil' | 'mies'; zwaai?: number };
export const Phoxy = ({ pose: p }: { pose: VosPose }) => {
  
  const vacht = ORANJE, room = ROOM, poot = POOT;
  const [kx, ky] = p.kijk ?? [0, 0], open = p.ogen ?? 1, kn = p.knijp ?? 0, oor = p.oor ?? 0, g = p.groen ?? 0, zw = p.zwaai ?? 0;
  const sq = open < 0.2;
  const ledemaat = (d: string, w = 35) => <Buis d={d} w={w} c={vacht} ph o={9} />;
  const hx = lerp(-206 + zw * 14, -16, kn), hy = lerp(-372 - Math.abs(zw) * 6, -402, kn);
  const ex = lerp(-168, -176, kn), ey = lerp(-258, -352, kn);
  const linkerArm = (
    <g>
      {ledemaat(`M-72 -280 Q${ex} ${ey} ${hx} ${hy + (kn > 0.5 ? 6 : 20)}`)}
      <Vl d={ov(hx, hy, 36, 35)} f={poot} ph w={9} dx={-8} dy={-4} />
      {[[-24, -32], [0, -42], [24, -32]].map(([x, y], i) => <Vl key={i} d={ov(hx + x * (kn > 0.5 ? 0.6 : 1), hy + y * (kn > 0.5 ? 0.5 : 1), 14, 16)} f={poot} ph w={8} dx={-3} dy={-2} />)}
    </g>
  );
  const kop = 'M0 -606 C96 -606 150 -546 152 -460 L188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410 L-188 -424 L-152 -460 C-150 -546 -96 -606 0 -606Z';
  const mond =
    p.mond === 'mies' ? <Ln d="M-40 -346 Q-14 -366 0 -350 Q14 -366 40 -346" w={11} c={poot} ph /> : p.mond === 'bah' ? (
      <g>
        <Vl d="M-44 -388 Q0 -360 44 -388 Q38 -318 0 -314 Q-38 -318 -44 -388Z" f="#6B1B26" ph w={9} flat />
        <Vl d={ov(0, -334, 26, 20)} f="#EE7F7B" ph w={0} flat />
      </g>
    ) : p.mond === 'gil' ? (
      <Vl d="M-52 -394 Q0 -416 52 -394 Q66 -322 0 -314 Q-66 -322 -52 -394Z" f="#6B1B26" ph w={9} flat />
    ) : (
      <g>
        <Vl d="M-46 -390 Q0 -376 46 -390 Q40 -334 0 -332 Q-40 -334 -46 -390Z" f="#6B1B26" ph w={9} flat />
        <Vl d={ov(0, -332, 30, 18)} f="#EE7F7B" ph w={0} flat />
      </g>
    );
  return (
    <g>
      {/* staart */}
      <g transform={`rotate(${p.staart ?? 0} 60 -100)`}>
        <Vl d="M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z" f={vacht} ph />
        <Vl d="M206 -318 C226 -274 256 -236 254 -176 L250 -226 L226 -196 L200 -226 L172 -200 L168 -226 C170 -226 168 -270 206 -318Z" f={room} ph w={0} flat />
        <Ln d="M60 -100 C150 -40 250 -70 254 -176 C256 -236 226 -274 206 -318 C168 -270 170 -226 160 -190 C150 -158 110 -150 70 -164Z" w={10} />
      </g>
      {[-1, 1].map((k) => (
        <g key={k}>
          {ledemaat(`M${k * 44} -110 L${k * 46} -34`, 40)}
          <Vl d={ov(k * 52, -18, 42, 23)} f={poot} ph w={9} dx={-8} />
        </g>
      ))}
      {ledemaat('M70 -280 Q128 -230 116 -172')}
      <Vl d={ov(115, -160, 31, 29)} f={poot} ph w={9} dx={-8} dy={-4} />
      <Vl d="M-64 -342 Q-118 -200 -106 -84 Q0 -54 106 -84 Q118 -200 64 -342Z" f={vacht} ph />
      <Vl d={ov(-4, -186, 62, 92)} f={room} ph w={0} flat />
      {kn <= 0.5 && linkerArm}
      {/* hoofd */}
      <g transform={`rotate(${((p.hoofd ?? 0) * 180) / Math.PI} 0 -340)`}>
        {[-1, 1].map((k) => (
          <g key={k} transform={`rotate(${k * oor} ${k * 90} -540)`}>
            <Vl d={`M${k * 34} -580 C${k * 60} -660 ${k * 100} -712 ${k * 138} -712 C${k * 166} -670 ${k * 166} -590 ${k * 142} -500Z`} f={vacht} ph dx={-14} />
            <Vl d={`M${k * 78} -580 C${k * 92} -624 ${k * 112} -650 ${k * 128} -656 C${k * 140} -620 ${k * 138} -580 ${k * 126} -536Z`} f={room} ph w={7} dx={-6} />
            <Vl d={`M${k * 118} -690 C${k * 140} -716 ${k * 164} -690 ${k * 166} -640 L${k * 140} -650 C${k * 130} -668 ${k * 124} -680 ${k * 118} -690Z`} f={poot} ph w={0} flat />
          </g>
        ))}
        <Vl d={kop} f={vacht} ph dx={-20} dy={-12} />
        <Vl d="M-188 -424 C-130 -440 -70 -420 0 -440 C70 -420 130 -440 188 -424 L162 -410 L168 -380 L136 -376 C108 -326 60 -308 0 -308 C-60 -308 -108 -326 -136 -376 L-168 -380 L-162 -410Z" f={room} ph w={0} flat />
        <Ln d={kop} w={10} />
        <Vl d="M-30 -596 Q-22 -640 8 -646 Q4 -624 14 -616 Q30 -634 50 -628 Q38 -612 40 -594 Q4 -612 -30 -596Z" f={vacht} ph w={8} dx={-6} />
        {g > 0.05 && [-1, 1].map((k) => <Vl key={k} d={ov(k * 100, -398, 34, 22)} f="#8CCB3E" w={0} flat op={Math.min(0.9, g)} />)}
        {/* ogen en bril */}
        <g transform={`translate(${kx * 6} ${ky * 4})`}>
          {[-1, 1].map((k) => (
            <g key={k}>
              {sq ? (
                <Ln d={`M${k * 96} -498 L${k * 40} -468 L${k * 96} -440`} w={13} c={POOT} ph />
              ) : (
                <g>
                  <Vl d={ov(k * 62, -472, 35, 40 * Math.min(1.2, open))} f="#FFFEFA" ph w={7} flat />
                  <g>
                    <Vl d={ov(k * 62 + kx * 14, -470 + ky * 14, 20, 23)} f={INKT} ph w={0} flat />
                    <Vl d={ov(k * 62 + kx * 14 - 7, -479 + ky * 14, 7, 8)} f="#FFFFFF" ph w={0} flat />
                  </g>
                </g>
              )}
              <Ln d={ov(k * 62, -470, 54, 54)} w={13} c={poot} ph />
              <Ln d={`M${k * 116} -474 L${k * 150} -480`} w={13} c={poot} ph />
              <Ln d={sq ? `M${k * 30} -552 Q${k * 60} -540 ${k * 92} -566` : `M${k * 36} -548 Q${k * 62} -562 ${k * 88} -546`} w={13} c={poot} ph />
            </g>
          ))}
          <Ln d="M-10 -478 Q0 -486 10 -478" w={13} c={poot} ph />
        </g>
        {mond}
        <Ln d="M0 -410 L0 -386" w={8} />
        <Vl d={ov(0, -420, 24, 18)} f="#3A2320" ph w={8} dx={0} dy={0} flat />
        <Vl d={ov(-6, -427, 7, 4)} f="#B89A92" ph w={0} flat />
      </g>
      {/* sjaal */}
      <g transform={`rotate(${p.sjaal ?? 0} 60 -300)`}>
        <Vl d="M30 -300 L90 -300 L96 -172 Q66 -162 36 -172Z" f={BLAUW} ph dx={-12} />
      </g>
      <Vl d="M-104 -326 Q0 -286 104 -326 Q126 -300 106 -272 Q0 -232 -106 -272 Q-126 -300 -104 -326Z" f={BLAUW} ph dx={-18} />
      <Ln d="M-84 -296 Q-40 -276 10 -276" w={6} c="#0B6FA3" ph />
      {kn > 0.5 && linkerArm}
    </g>
  );
};

export const Portaal = ({ f }: { f: number }) => {
  const open = ez(f, 0, 9, Easing.out(Easing.back(1.6))), dicht = 1 - ez(f, 32, 50, Easing.in(Easing.cubic));
  const s = Math.max(0, open * dicht);
  if (s <= 0.01) return null;
  const rot = f * 9 + (f > 32 ? (f - 32) * 14 : 0);
  const sterren = [...Array(8)].map((_, i) => {
    const a = (i / 8) * Math.PI * 2 + f * 0.09, r = 330 + Math.sin(f / 4 + i) * 24;
    return [540 + Math.cos(a) * r * s, 640 + Math.sin(a) * r * s * 1.05, 18 + 10 * Math.sin(f / 3 + i * 2)];
  });
  const spiraal = (off: number) => {
    let d = '';
    for (let t = 0; t < 7.5; t += 0.2) { const a = t + off, r = 14 + t * 30; d += `${t === 0 ? 'M' : 'L'}${Math.cos(a) * r} ${Math.sin(a) * r * 1.05}`; }
    return d;
  };
  return (
    <g>
      <g transform={`translate(540 640) scale(${s})`}>
        <Vl d={ov(0, 0, 290, 305)} f="#38BDF8" ph w={11} dx={-16} />
        <Vl d={ov(0, 0, 232, 244)} f={ORANJE} ph w={9} dx={-12} />
        <Vl d={ov(0, 0, 178, 190)} f={BLAUW} ph w={9} dx={-10} />
        <Vl d={ov(0, 0, 126, 136)} f="#21124A" w={8} flat />
        <g transform={`rotate(${rot})`}>
          <Ln d={spiraal(0)} w={13} c={ROOM} ph />
          <Ln d={spiraal(Math.PI)} w={13} c={ORANJE} ph />
        </g>
        <Vl d={ov(0, 0, 36 + 10 * Math.sin(f / 3), 38 + 10 * Math.sin(f / 3))} f={ROOM} ph w={0} flat />
      </g>
      {sterren.map(([x, y, r], i) => (
        <Vl key={i} d={`M${x} ${y - r * 1.8} L${x + r * 0.45} ${y - r * 0.45} L${x + r * 1.8} ${y} L${x + r * 0.45} ${y + r * 0.45} L${x} ${y + r * 1.8} L${x - r * 0.45} ${y + r * 0.45} L${x - r * 1.8} ${y} L${x - r * 0.45} ${y - r * 0.45}Z`} f={i % 2 ? ROOM : ORANJE} ph w={6} dx={-3} flat />
      ))}
    </g>
  );
};

export type PhoxyNaam = 'staan' | 'schrik' | 'ruik' | 'kijk' | 'huiver' | 'bah' | 'treur' | 'juich' | 'droog' | 'lach' | 'opper';
/** Kant-en-klare reacties; f = frames sinds de start van de shot (voor ademen, trillen, knipperen). */
export const PhoxyPose = ({ naam, f, scale = 1 }: { naam: PhoxyNaam; f: number; scale?: number }) => {
  const adem = Math.sin(f / 9) * 0.02, knip = f % 70 < 3 ? 0.1 : 1;
  const basis: VosPose = { ogen: knip, staart: Math.sin(f / 9) * 8, sjaal: Math.sin(f / 10) * 4, hoofd: adem };
  const per: Record<PhoxyNaam, VosPose> = {
    staan: { kijk: [0.6, 0], mond: 'recht' },
    schrik: { ogen: 1.25, oor: -30, mond: 'gil', kijk: [0.7, 0], hoofd: -0.04 + Math.sin(f * 0.9) * 0.02 },
    ruik: { knijp: 1, groen: 0.7, oor: 30, mond: 'mies', ogen: 0.1 },
    kijk: { kijk: [0.9, -0.3], ogen: 1.15, oor: 8, mond: 'recht' },
    huiver: { ogen: 0.7, oor: 24, mond: 'mies', hoofd: Math.sin(f * 1.3) * 0.045, sjaal: 12, staart: Math.sin(f * 1.3) * 12 },
    bah: { mond: 'bah', ogen: 0.15, groen: 0.6, oor: 26, hoofd: -0.05 },
    treur: { mond: 'mies', ogen: 0.8, oor: 36, kijk: [0.3, 0.5], hoofd: 0.06 },
    juich: { mond: 'gil', ogen: 1.1, oor: -10, zwaai: Math.sin(f / 3) , staart: Math.sin(f / 3) * 18, sjaal: Math.sin(f / 3) * 18, hoofd: Math.sin(f / 6) * 0.05 },
    droog: { ogen: 0.55, mond: 'recht', kijk: [0.8, 0], oor: 0 },
    lach: { mond: 'gil', ogen: 0.2, hoofd: Math.sin(f * 0.8) * 0.05, zwaai: 0.4 },
    opper: { ogen: 1.15, mond: 'recht', kijk: [0.5, -0.2], oor: -6, zwaai: Math.sin(f / 5) },
  };
  return <g transform={`scale(${scale})`}><Phoxy pose={{ ...basis, ...per[naam] }} /></g>;
};
