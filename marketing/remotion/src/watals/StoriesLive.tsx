import { loadFont } from '@remotion/google-fonts/EBGaramond';
import { AbsoluteFill, Img, staticFile } from 'remotion';

/**
 * Instagram-stories: Histora live op iPhone en Android. 1080x1920.
 * IG-safe-area: 250 px boven en onder vrij. De link-sticker komt in de gestippelde zone (y 1330-1620).
 * Badges zijn de officiele artwork (Apple SVG, Google PNG), onaangetast.
 */
const { fontFamily: SERIF } = loadFont('normal', { weights: ['600', '800'], subsets: ['latin'] });

const INK = '#211F1A';
const MUTED = '#6B6355';
const ORANJE = '#C9541C';

const Achter = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 30%, #FBF6EA 0%, #F7F1E4 55%, #EEE4D0 100%)' }} />
);

const Merk = () => (
  <div style={{ position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22 }}>
    <Img src={staticFile('app-icon.png')} style={{ width: 96, height: 96, borderRadius: 22, boxShadow: '0 6px 18px rgba(33,31,26,0.25)' }} />
    <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 80, color: INK, letterSpacing: 2 }}>Histora</div>
  </div>
);

const Pijl = () => (
  <svg width="70" height="90" viewBox="0 0 70 90" style={{ display: 'block', margin: '0 auto' }}>
    <path d="M35 6 V70 M12 48 L35 74 L58 48" fill="none" stroke={ORANJE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StoryAankondiging = () => (
  <AbsoluteFill>
    <Achter />
    <Merk />
    <div style={{ position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center', padding: '0 70px' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 70, letterSpacing: 8, color: ORANJE }}>NOW ON</div>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 150, lineHeight: 0.95, color: INK, marginTop: 10 }}>iPhone<br />&amp; Android</div>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 52, color: MUTED, marginTop: 36 }}>History you actually finish.</div>
    </div>
    <Img src={staticFile('vos/zwaaiend.png')} style={{ position: 'absolute', bottom: 250, left: '50%', transform: 'translateX(-50%)', height: 640 }} />
  </AbsoluteFill>
);

const Winkel = ({ titel, badge, breed }: { titel: string; badge: string; breed: number }) => (
  <AbsoluteFill>
    <Achter />
    <Merk />
    <div style={{ position: 'absolute', top: 500, left: 0, right: 0, textAlign: 'center' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 60, letterSpacing: 8, color: ORANJE }}>DOWNLOAD FOR</div>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 190, lineHeight: 1, color: INK, marginTop: 8 }}>{titel}</div>
    </div>
    {/* Sticker-zone: hier plakt de eigenaar de link-sticker (y 1330-1620). Geen eigen badge-pijl nodig buiten de pijl. */}
    <div style={{ position: 'absolute', top: 1200, left: 0, right: 0 }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 46, color: MUTED, textAlign: 'center', marginBottom: 6 }}>Tap the link below</div>
      <Pijl />
    </div>
    <div style={{ position: 'absolute', top: 880, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <Img src={badge} style={{ width: breed }} />
    </div>
  </AbsoluteFill>
);

export const StoryIphone = () => <Winkel titel="iPhone" badge={staticFile('badges/app-store-black.svg')} breed={640} />;
export const StoryAndroid = () => <Winkel titel="Android" badge={staticFile('badges/google-play.png')} breed={760} />;
