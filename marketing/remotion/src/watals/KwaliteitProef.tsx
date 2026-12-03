import { ThreeCanvas } from '@remotion/three';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { Camera, Daglicht, Grond, Lucht, Paard } from './Decor';
import { Figuur, type Kleding, type V3 } from './Figuur';

/**
 * Kwaliteitsproef (3 dec 2026): zet paarden en baarden in een vaste opstelling zodat je ze van dichtbij kunt controleren
 * zonder een hele video te renderen. Stills: `qa-paard` (zij- en 3/4-aanzicht), `qa-baard` (close-ups met kop gekanteld).
 * Gebruik: npx remotion still src/index.ts qa-paard out/qa/paard.png --frame=<n> --scale=0.5
 */
const K: Kleding = { huid: '#E6B98E', haar: '#6B3A1E', tuniek: '#B02A2A', schoenen: '#2A211B', riem: '#E0B04E' };

const Kader = ({ children, cam, kijk, fov = 34 }: { children: React.ReactNode; cam: V3; kijk: V3; fov?: number }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: true }} camera={{ fov, near: 0.3, far: 400 }}>
        <Lucht boven="#6A94C8" horizon="#E4EEF6" />
        <Daglicht zon={[-8, 14, 8]} />
        <Grond kleur="#6A9A46" />
        <Camera pos={cam} kijk={kijk} fov={fov} />
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

export const QaPaard = ({ hoek = 0 }: { hoek?: number }) => {
  const f = 0;
  void f;
  return (
    <Kader cam={[Math.sin(hoek) * 11, 2.6, Math.cos(hoek) * 11]} kijk={[0, 2.2, 0]}>
      <Paard position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} ruiter={<Figuur kleding={K} baard levend={false} />} />
    </Kader>
  );
};

export const QaBaard = ({ kant = 0, kin = 0, snor = false }: { kant?: number; kin?: number; snor?: boolean }) => (
  <Kader cam={[Math.sin(kant) * 4, 1.9, Math.cos(kant) * 4]} kijk={[0, 1.85, 0]} fov={26}>
    <Figuur kleding={K} baard={!snor} snor={snor} levend={false} pose={{ hoofd: [kin, kin ? 0.3 : 0, 0] }} />
  </Kader>
);
