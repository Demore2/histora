import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/LilitaOne';

const fam = loadFont().fontFamily;
/** vergelijk.png: de 4 stills naast elkaar met grote letters A/B/C/D (stills staan in public/stijltest/). */
export const PhoxyVergelijk = () => (
  <AbsoluteFill style={{ background: '#1B1B22', flexDirection: 'row', gap: 20, padding: 20 }}>
    {(['A', 'B', 'C', 'D'] as const).map((l) => (
      <div key={l} style={{ position: 'relative', flex: 1, borderRadius: 14, overflow: 'hidden' }}>
        <Img src={staticFile(`stijltest/stijl-${l}.png`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 18, bottom: 18, width: 150, height: 150, borderRadius: 75, background: '#EE7A3E', border: '8px solid #fff', color: '#fff', fontFamily: fam, fontSize: 112, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{l}</div>
      </div>
    ))}
  </AbsoluteFill>
);
