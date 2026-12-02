import { loadFont } from '@remotion/google-fonts/EBGaramond';
import { AbsoluteFill, Img, staticFile } from 'remotion';

/**
 * Instagram highlight-covers @gethistora. 1080x1920, Instagram snijdt een cirkel (~600 px) uit het midden.
 * Alles wat telt zit binnen straal 290 rond (540, 960). Geen tekst (IG zet de naam eronder).
 * Stijl: zonsondergang-perkament achtergrond, gouden ring, goud/crème icoon. Sluit aan op het grid.
 */
const { fontFamily: SERIF } = loadFont('normal', { weights: ['800'], subsets: ['latin'] });

const GOUD = '#E9B64A';
const GOUD_DIEP = '#B9822A';
const CREME = '#FFF1DC';
const PERKAMENT = '#F7F1E4';
const BRUIN = '#2A1A10';
const ORANJE = '#E4682B';
const CX = 540;
const CY = 960;

const Achter = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #E0703A 0%, #B4481F 38%, #5A2A18 72%, #2A1A10 100%)' }} />
);

const Ring = () => (
  <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
    <defs>
      <linearGradient id="goud" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFE08A" />
        <stop offset="0.5" stopColor={GOUD} />
        <stop offset="1" stopColor={GOUD_DIEP} />
      </linearGradient>
    </defs>
    <circle cx={CX} cy={CY} r={282} fill="rgba(42,26,16,0.35)" />
    <circle cx={CX} cy={CY} r={282} fill="none" stroke="url(#goud)" strokeWidth={14} />
    <circle cx={CX} cy={CY} r={262} fill="none" stroke="rgba(255,224,138,0.45)" strokeWidth={3} />
  </svg>
);

const Basis = ({ children }: { children: React.ReactNode }) => (
  <AbsoluteFill>
    <Achter />
    <Ring />
    {children}
  </AbsoluteFill>
);

// ---- Get the App: vos kijkt over een telefoon met een perkamentrol op het scherm
export const CoverApp = () => (
  <Basis>
    {/* vos, alleen hoofd + sjaal, achter de telefoon */}
    <div
      style={{
        position: 'absolute',
        left: CX - 160,
        top: CY - 250,
        width: 320,
        height: 262,
        backgroundImage: `url(${staticFile('vos/zwaaiend.png')})`,
        backgroundSize: '1024px 1024px',
        backgroundPosition: '-364px -355px',
        transform: 'scale(1)',
      }}
    />
    <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <linearGradient id="goud2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="1" stopColor={GOUD_DIEP} />
        </linearGradient>
      </defs>
      <g transform={`translate(${CX} ${CY + 50}) scale(0.8) translate(${-CX} ${-CY})`}>
      {/* telefoon */}
      <rect x={CX - 105} y={CY - 70} width={210} height={290} rx={34} fill={BRUIN} stroke="url(#goud2)" strokeWidth={10} />
      <rect x={CX - 85} y={CY - 45} width={170} height={240} rx={18} fill={PERKAMENT} />
      <rect x={CX - 28} y={CY - 58} width={56} height={8} rx={4} fill={GOUD_DIEP} />
      {/* perkamentrol op het scherm */}
      <rect x={CX - 62} y={CY + 5} width={124} height={96} fill="#EEDDB8" />
      <rect x={CX - 70} y={CY - 4} width={140} height={22} rx={11} fill={GOUD} />
      <rect x={CX - 70} y={CY + 90} width={140} height={22} rx={11} fill={GOUD} />
      <path d="M-44 36 H44 M-44 56 H30 M-44 76 H40" transform={`translate(${CX} ${CY})`} stroke={ORANJE} strokeWidth={6} strokeLinecap="round" />
      {/* download-pijl */}
      <path d={`M${CX} ${CY + 125} V${CY + 170} M${CX - 20} ${CY + 152} L${CX} ${CY + 175} L${CX + 20} ${CY + 152}`} fill="none" stroke={ORANJE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  </Basis>
);

// ---- Legends: gouden kroon in een lauwerkrans
const Blad = ({ hoek, r, spiegel, i }: { hoek: number; r: number; spiegel: boolean; i: number }) => {
  const rad = (hoek * Math.PI) / 180;
  const rr = r + (i % 2 ? 14 : -14);
  const x = CX + (spiegel ? -1 : 1) * rr * Math.cos(rad);
  const y = CY + rr * Math.sin(rad);
  const kant = i % 2 ? 28 : -28;
  const rot = (spiegel ? -1 : 1) * (hoek + kant);
  return <ellipse cx={x} cy={y} rx={14} ry={36} fill="url(#goud3)" stroke={BRUIN} strokeWidth={3} transform={`rotate(${rot} ${x} ${y})`} />;
};

export const CoverLegends = () => {
  const hoeken = [-75, -56, -37, -18, 1, 20, 39, 58, 77];
  return (
    <Basis>
      <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs>
          <linearGradient id="goud3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE08A" />
            <stop offset="1" stopColor={GOUD_DIEP} />
          </linearGradient>
        </defs>
        {hoeken.map((h, i) => (
          <g key={h}>
            <Blad hoek={h} r={212} spiegel={false} i={i} />
            <Blad hoek={h} r={212} spiegel={true} i={i} />
          </g>
        ))}
        {/* kroon */}
        <g transform={`translate(${CX} ${CY - 10})`}>
          <path d="M-120 70 L-135 -70 L-65 -10 L0 -95 L65 -10 L135 -70 L120 70 Z" fill="url(#goud3)" stroke={BRUIN} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-125} y={70} width={250} height={34} rx={8} fill={GOUD_DIEP} stroke={BRUIN} strokeWidth={8} />
          <circle cx={-135} cy={-76} r={14} fill={CREME} stroke={BRUIN} strokeWidth={6} />
          <circle cx={0} cy={-105} r={16} fill={CREME} stroke={BRUIN} strokeWidth={6} />
          <circle cx={135} cy={-76} r={14} fill={CREME} stroke={BRUIN} strokeWidth={6} />
          <circle cx={0} cy={30} r={17} fill={ORANJE} stroke={BRUIN} strokeWidth={6} />
          <circle cx={-62} cy={42} r={11} fill={CREME} stroke={BRUIN} strokeWidth={5} />
          <circle cx={62} cy={42} r={11} fill={CREME} stroke={BRUIN} strokeWidth={5} />
        </g>
      </svg>
    </Basis>
  );
};

// ---- Who's Next?: silhouet met een groot vraagteken
export const CoverVolgende = () => (
  <Basis>
    <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <clipPath id="binnen">
          <circle cx={CX} cy={CY} r={262} />
        </clipPath>
      </defs>
      <g clipPath="url(#binnen)">
        {/* schouders + hoofd */}
        <path d={`M${CX - 250} ${CY + 270} C${CX - 240} ${CY + 120} ${CX - 130} ${CY + 80} ${CX - 60} ${CY + 60} L${CX + 60} ${CY + 60} C${CX + 130} ${CY + 80} ${CX + 240} ${CY + 120} ${CX + 250} ${CY + 270} Z`} fill={BRUIN} />
        <ellipse cx={CX} cy={CY - 50} rx={105} ry={125} fill={BRUIN} />
        <rect x={CX - 38} y={CY + 40} width={76} height={50} fill={BRUIN} />
      </g>
    </svg>
    <div
      style={{
        position: 'absolute',
        left: CX - 150,
        top: CY - 165,
        width: 300,
        height: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: SERIF,
        fontWeight: 800,
        fontSize: 290,
        lineHeight: 1,
        color: GOUD,
        textShadow: '0 4px 0 #B9822A',
      }}
    >
      ?
    </div>
  </Basis>
);

// ---- Voorbeeld: drie cirkels naast elkaar zoals op het profiel
const Cirkel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ width: 300, height: 300, borderRadius: 150, overflow: 'hidden', position: 'relative', boxShadow: '0 0 0 4px #fff, 0 6px 18px rgba(0,0,0,0.2)' }}>
    <div style={{ position: 'absolute', left: -(540 - 150) - 0, top: -(960 - 150), width: 1080, height: 1920, transform: 'translate(0,0)' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0' }}>{children}</div>
    </div>
  </div>
);

export const CoverVoorbeeld = () => (
  <AbsoluteFill style={{ background: '#fff', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
      {[<CoverApp key="a" />, <CoverLegends key="l" />, <CoverVolgende key="v" />].map((c, i) => (
        <div key={i} style={{ width: 300, height: 300, borderRadius: 150, overflow: 'hidden', position: 'relative', border: '3px solid #ddd' }}>
          <div style={{ position: 'absolute', left: 150 - 540 + 0, top: 150 - 960, width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '540px 960px' }}>{c}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
void Cirkel;
void Img;
