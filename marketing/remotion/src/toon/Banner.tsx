import { AbsoluteFill } from 'remotion';
import { DIK } from './SchepenProef';

/**
 * YouTube-banner, 2560x1440: strak vlak, naam en zin. Telefoon ziet x 507-2053, y 508-931.
 * Bewust zonder vos (eigenaar, 8 dec 2026) en zonder rij figuren achter een muur: dat is de banner van Squire Explains.
 */
export const ToonBanner = () => (
  <AbsoluteFill style={{ background: '#F7E7C6', alignItems: 'center', fontFamily: DIK }}>
    <div style={{ position: 'absolute', top: 576, color: '#EE7A3E', fontSize: 250, lineHeight: 1, letterSpacing: 4, WebkitTextStroke: '30px #2B1A1C', paintOrder: 'stroke fill', filter: 'drop-shadow(0 14px 0 #2B1A1C)' }}>HISTORA</div>
    <div style={{ position: 'absolute', top: 838, color: '#2B1A1C', fontSize: 58, lineHeight: 1 }}>History you actually finish.</div>
  </AbsoluteFill>
);
