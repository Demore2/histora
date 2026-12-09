import { Buis, ez, Ln, ov, Vl, lerp } from './kern';

/**
 * Mensen in stijl B (herbruikbaar). <Man .../> staat met de voeten op (0,0), ~1000 eenheden hoog (schaal via transform).
 * Hoed: pet (soldaat 1915, géén Brodie-helm), bloot, zuster, grijs (oma), muts (kind), cilinder.
 * Armen: hand-doel in eigen coördinaten (x, y; y negatief = omhoog), standaard langs het lijf.
 */
export type ManPose = {
  hoed?: 'pet' | 'bloot' | 'zuster' | 'grijs' | 'muts' | 'cilinder';
  tuniek?: string; accent?: string; huid?: string; snor?: string; broek?: string;
  voet?: 'laars' | 'sok' | 'bloot' | 'bleek';
  mond?: 'recht' | 'oh' | 'lach' | 'grijns' | 'somber' | 'brul';
  ogen?: number; brauw?: number; kijk?: number; zweet?: boolean;
  armL?: [number, number]; armR?: [number, number];
  hoofd?: number; kantel?: number; hoogVoet?: number; stap?: number;
};
export const SOLDAAT: ManPose = { hoed: 'pet', tuniek: '#8F8A55', accent: '#6E6A3E', huid: '#F2BE90', broek: '#6B6544' };
export const MAAT: ManPose = { hoed: 'pet', tuniek: '#7F8A52', accent: '#5F6A3A', huid: '#E3AE80', snor: '#4A2C22', broek: '#6B6544' };
export const OFFICIER: ManPose = { hoed: 'pet', tuniek: '#66714A', accent: '#9B2D2D', huid: '#F0BC90', snor: '#5A3A2A', broek: '#4A4F38', brauw: -1 };
export const ZUSTER: ManPose = { hoed: 'zuster', tuniek: '#F4F8FA', accent: '#D8342F', huid: '#F5C6A0', broek: '#F4F8FA' };
export const PATIENT: ManPose = { hoed: 'bloot', tuniek: '#948A5C', accent: '#6E6A3E', huid: '#E3AE80', broek: '#7A7450' };
export const OMA = (i: number): ManPose => ({ hoed: 'grijs', tuniek: i % 2 ? '#5C7FA8' : '#8B5A8C', accent: '#E3A93B', huid: '#F0C8A0', broek: '#5A4A5A' });
export const KIND: ManPose = { hoed: 'muts', tuniek: '#D8584A', accent: '#3E8E7E', huid: '#F2BE90', broek: '#4A5A6A' };
export const BURGER: ManPose = { hoed: 'cilinder', tuniek: '#6B4A3A', accent: '#C9352E', huid: '#F2BE90', broek: '#3A3A44' };

const HUID_BLEEK = '#C9D6E4';
export const Man = ({ p, f = 0 }: { p: ManPose; f?: number }) => {
  const huid = p.huid ?? '#F2BE90', tun = p.tuniek ?? '#8F8A55', acc = p.accent ?? '#6E6A3E', br = p.broek ?? '#5F5A3C';
  const open = p.ogen ?? 1, kijk = p.kijk ?? 0, brauw = p.brauw ?? 0;
  const knip = f % 75 < 3 ? 0.1 : open;
  const aL = p.armL ?? [-165, -330], aR = p.armR ?? [165, -330];
  const arm = (k: number, h: [number, number]) => {
    const sx = k * 112, sy = -640, mx = (sx + h[0]) / 2 + k * 26, my = (sy + h[1]) / 2 + 16;
    return (
      <g>
        <Buis d={`M${sx} ${sy} Q${mx} ${my} ${h[0]} ${h[1]}`} w={48} c={tun} o={8} />
        <Vl d={ov(h[0], h[1], 32, 31)} f={huid} w={8} dx={-6} dy={-3} flat />
      </g>
    );
  };
  const voetKleur = p.voet === 'sok' ? '#E9E2C8' : p.voet === 'bloot' ? huid : p.voet === 'bleek' ? HUID_BLEEK : '#3A2418';
  const stap = p.stap ?? 0, lift = p.hoogVoet ?? 0;
  const benen = [-1, 1].map((k) => {
    const lf = k === 1 ? Math.max(0, Math.sin(stap)) * 40 + lift : Math.max(0, -Math.sin(stap)) * 40;
    return (
      <g key={k}>
        <Buis d={`M${k * 44} -290 L${k * 48 + Math.sin(stap) * k * 14} ${-60 - lf}`} w={52} c={br} o={8} />
        <Vl d={ov(k * 58 + Math.sin(stap) * k * 14, -34 - lf, 66, p.voet === 'sok' || p.voet === 'bloot' || p.voet === 'bleek' ? 30 : 36)} f={voetKleur} w={9} dx={-6} dy={-4} />
      </g>
    );
  });
  const hoedEl = () => {
    switch (p.hoed ?? 'bloot') {
      case 'pet':
        return (
          <g>
            <Vl d="M-146 -840 Q-150 -980 0 -986 Q150 -980 146 -840 Q0 -872 -146 -840Z" f={tun} dx={-16} />
            <Vl d="M-160 -836 Q0 -866 160 -836 L150 -806 Q0 -832 -150 -806Z" f={acc} w={8} dx={-8} />
            <Vl d={ov(0, -932, 22, 18)} f="#D9B84A" w={6} dx={-4} flat />
          </g>
        );
      case 'zuster':
        return (
          <g>
            <Vl d="M-146 -830 Q-160 -960 0 -970 Q160 -960 146 -830 Q0 -870 -146 -830Z" f="#FFFFFF" dx={-16} />
            <Vl d="M-22 -928 h44 v-14 h14 v-44 h-14 v-14 h-44 v14 h-14 v44 h14Z" f="#D8342F" w={0} flat ph />
          </g>
        );
      case 'grijs':
        return (
          <g>
            <Vl d={ov(0, -930, 158, 120)} f="#D9D6D0" dx={-16} />
            <Vl d={ov(0, -1030, 54, 48)} f="#D9D6D0" dx={-10} />
          </g>
        );
      case 'muts':
        return (
          <g>
            <Vl d="M-146 -846 Q-150 -970 0 -980 Q150 -970 146 -846 Q0 -880 -146 -846Z" f={acc} dx={-14} />
            <Vl d={ov(0, -986, 36, 36)} f="#F4EEDA" w={8} dx={-6} flat />
          </g>
        );
      case 'cilinder':
        return (
          <g>
            <Vl d="M-100 -870 L-90 -1090 L90 -1090 L100 -870Z" f="#26242C" dx={-14} />
            <Vl d={ov(0, -868, 170, 24)} f="#1C1B22" dx={-8} />
          </g>
        );
      default:
        return (
          <g>
            <Vl d="M-146 -836 Q-150 -940 0 -948 Q150 -940 146 -836 Q100 -880 0 -872 Q-100 -880 -146 -836Z" f="#5A3A2A" dx={-14} />
          </g>
        );
    }
  };
  const m = p.mond ?? 'recht';
  const mond =
    m === 'lach' || m === 'grijns' ? <Vl d="M-52 -724 Q0 -690 52 -724 Q40 -664 0 -662 Q-40 -664 -52 -724Z" f="#6B1B26" w={8} flat />
    : m === 'oh' ? <Vl d={ov(0, -704, 26, 36)} f="#6B1B26" w={8} flat />
    : m === 'brul' ? <Vl d="M-60 -732 Q0 -750 60 -732 Q74 -650 0 -640 Q-74 -650 -60 -732Z" f="#6B1B26" w={9} flat />
    : m === 'somber' ? <Ln d="M-36 -696 Q0 -720 36 -696" w={9} />
    : <Ln d="M-34 -704 L34 -704" w={9} />;
  return (
    <g>
      {benen}
      {arm(-1, aL)}
      <Vl d="M-122 -650 L-132 -296 Q0 -250 132 -296 L122 -650 Q0 -690 -122 -650Z" f={tun} dx={-18} />
      <Ln d="M-130 -330 Q0 -296 130 -330" w={14} c={acc} />
      <Vl d="M-18 -660 L0 -610 L18 -660Z" f={huid} w={5} flat />
      <g transform={`rotate(${((p.hoofd ?? 0) * 180) / Math.PI} 0 -640)`}>
        <Vl d={ov(-148, -770, 20, 32)} f={huid} w={7} dx={-4} flat />
        <Vl d={ov(148, -770, 20, 32)} f={huid} w={7} dx={-4} flat />
        <Vl d={ov(0, -770, 144, 134)} f={huid} dx={-20} dy={-10} />
        {hoedEl()}
        {[-1, 1].map((k) => (
          <g key={k} transform={`translate(${kijk * 9} 0)`}>
            {knip < 0.2 ? <Ln d={`M${k * 78 - 26} -768 L${k * 78 + 26} -768`} w={9} /> : (
              <g>
                <Vl d={ov(k * 62, -770, 34, 38 * Math.min(1.25, knip))} f="#FFFEFA" w={7} flat />
                <Vl d={ov(k * 62 + kijk * 14, -768, 15, 20)} f="#2B1A1C" w={0} flat />
              </g>
            )}
            <Ln d={`M${k * 28} ${-826 - brauw * 10 - (open > 1 ? 10 : 0)} L${k * 98} ${-834 + brauw * 6 - (open > 1 ? 12 : 0)}`} w={11} />
            <Vl d={ov(k * 92, -716, 28, 18)} f="#E58A78" w={0} flat op={0.55} ph={false} />
          </g>
        ))}
        {p.zweet && <Vl d="M118 -850 q-14 28 0 34 q14 -8 0 -34Z" f="#BFE3FA" ph w={6} flat />}
        <Vl d={ov(0, -746, 18, 14)} f={huid} w={7} dx={-4} flat />
        {p.snor && <Vl d="M-64 -724 Q-30 -748 0 -730 Q30 -748 64 -724 Q30 -704 0 -716 Q-30 -704 -64 -724Z" f={p.snor} w={6} dx={-4} flat />}
        {mond}
      </g>
      {arm(1, aR)}
    </g>
  );
};
export { ez, lerp };
