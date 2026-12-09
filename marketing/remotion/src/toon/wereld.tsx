import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { random, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DOEK_H, DOEK_W, teken, type Pose } from './poppetje';

/** Toon-wereld: 3D-decor met cel-shading en inktlijnen (inverted hull), platte getekende poppetjes erin. */

export type V3 = [number, number, number];
export type Plek = { p: V3; r?: V3; s?: V3 | number; k?: string };
export const CamPos = createContext<V3>([0, 0, 0]);
const INKT = '#2B1A1C';

export const doek = (w: number, h: number, f: (c: CanvasRenderingContext2D) => void, herhaal?: [number, number]) => {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  f(el.getContext('2d')!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (herhaal) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...herhaal);
  }
  return t;
};

const maakTrap = () => {
  const t = new THREE.DataTexture(new Uint8Array([120, 120, 190, 255, 255].flatMap((v) => [v, v, v, 255])), 5, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
};
const TRAP = maakTrap();

const inktMat = (dikte: number) => {
  const m = new THREE.MeshBasicMaterial({ color: INKT, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${dikte.toFixed(4)};`);
  };
  m.customProgramCacheKey = () => `inkt${dikte}`;
  return m;
};
const gladde = (g: THREE.BufferGeometry) => {
  const k = g.clone();
  for (const n of Object.keys(k.attributes)) if (n !== 'position') k.deleteAttribute(n);
  const s = mergeVertices(k, 0.001);
  s.computeVertexNormals();
  return s;
};

/** Toon-vorm met inktlijn; geef `plekken` mee voor een hele reeks in één keer. */
export const Vorm = ({ geo, kleur = '#ffffff', map, dikte = 0.04, pos, rot, schaal, plekken, dubbel }: { geo: THREE.BufferGeometry; kleur?: string; map?: THREE.Texture; dikte?: number; pos?: V3; rot?: V3; schaal?: V3 | number; plekken?: Plek[]; dubbel?: boolean }) => {
  const eigen = Boolean(plekken?.[0]?.k);
  const mat = useMemo(() => new THREE.MeshToonMaterial({ color: eigen ? '#ffffff' : kleur, map: map ?? null, gradientMap: TRAP, side: dubbel ? THREE.DoubleSide : THREE.FrontSide }), [eigen, kleur, map, dubbel]);
  const inkt = useMemo(() => inktMat(dikte), [dikte]);
  const rand = useMemo(() => gladde(geo), [geo]);
  const a = useRef<THREE.InstancedMesh>(null);
  const b = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const im = a.current;
    if (!plekken || !im) return;
    const o = new THREE.Object3D();
    plekken.forEach((q, i) => {
      o.position.set(...q.p);
      o.rotation.set(...(q.r ?? [0, 0, 0]));
      if (Array.isArray(q.s)) o.scale.set(...q.s);
      else o.scale.setScalar(q.s ?? 1);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
      b.current?.setMatrixAt(i, o.matrix);
      if (q.k) im.setColorAt(i, new THREE.Color(q.k));
    });
    im.instanceMatrix.needsUpdate = true;
    if (b.current) b.current.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) {
      im.instanceColor.needsUpdate = true;
      mat.needsUpdate = true;
    }
  }, [plekken, mat]);
  if (plekken)
    return (
      <>
        <instancedMesh ref={a} args={[geo, mat, plekken.length]} castShadow receiveShadow frustumCulled={false} />
        {dikte > 0 && <instancedMesh ref={b} args={[rand, inkt, plekken.length]} frustumCulled={false} />}
      </>
    );
  return (
    <group position={pos} rotation={rot} scale={schaal}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      {dikte > 0 && <mesh geometry={rand} material={inkt} />}
    </group>
  );
};

const Cam = ({ pos, kijk, fov, rol = 0 }: { pos: V3; kijk: V3; fov: number; rol?: number }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.set(...pos);
  camera.fov = fov;
  camera.up.set(Math.sin(rol), Math.cos(rol), 0);
  camera.lookAt(...kijk);
  camera.updateProjectionMatrix();
  return null;
};

const Lucht = ({ avond, nacht }: { avond?: boolean; nacht?: boolean }) => {
  const t = useMemo(
    () =>
      doek(2048, 1024, (c) => {
        const g = c.createLinearGradient(0, 0, 0, 1024);
        g.addColorStop(0, nacht ? '#060A1E' : avond ? '#3A2A5E' : '#2E86CF');
        g.addColorStop(0.32, nacht ? '#101C42' : avond ? '#8E4470' : '#69BDEB');
        g.addColorStop(0.43, nacht ? '#1D2E62' : avond ? '#E8734F' : '#B9E4F2');
        g.addColorStop(0.5, nacht ? '#34497E' : avond ? '#FFC06A' : '#FFEBC8');
        g.addColorStop(1, nacht ? '#22305E' : '#FFD49A');
        c.fillStyle = g;
        c.fillRect(0, 0, 2048, 1024);
        if (nacht) for (let i = 0; i < 220; i++) { c.fillStyle = `rgba(255,255,240,${0.35 + random(`na${i}`) * 0.6})`; c.beginPath(); c.arc(random(`nx${i}`) * 2048, random(`ny${i}`) * 420, 1 + random(`nr${i}`) * 2.6, 0, 7); c.fill(); }
        for (let i = 0; i < 34; i++) {
          const x = random(`wx${i}`) * 2048, y = 230 + random(`wy${i}`) * 215, s = 0.35 + random(`ws${i}`) * 0.8;
          for (const [kl, dy] of (nacht ? [['#101A3A', 9], ['#26366A', 0]] : avond ? [['#5E3358', 9], ['#B4586A', 0]] : [['#E9C9B4', 9], ['#FFF9EC', 0]]) as [string, number][]) {
            c.fillStyle = kl;
            for (let j = 0; j < 8; j++) {
              c.beginPath();
              c.ellipse(x + (j - 3.5) * 22 * s, y + dy * s - Math.sin((j / 7) * Math.PI) * 20 * s * (0.6 + random(`wj${i}${j}`)), 25 * s, 19 * s, 0, 0, 7);
              c.fill();
            }
          }
        }
      }),
    [avond, nacht],
  );
  return (
    <mesh>
      <sphereGeometry args={[300, 40, 24]} />
      <meshBasicMaterial map={t} side={THREE.BackSide} fog={false} />
    </mesh>
  );
};

export const Toneel = ({ children, pos, kijk, fov = 40, rol, zon = [-26, 34, 26], midden = [0, 0, 0], bereik = 34, mist = [60, 230], avond, nacht }: { avond?: boolean; nacht?: boolean; children: ReactNode; pos: V3; kijk: V3; fov?: number; rol?: number; zon?: V3; midden?: V3; bereik?: number; mist?: [number, number] }) => {
  const { width, height } = useVideoConfig();
  const [mx, my, mz] = midden;
  const doel = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(mx, my, mz);
    return o;
  }, [mx, my, mz]);
  return (
    <ThreeCanvas width={width} height={height} shadows="soft" flat gl={{ antialias: true }} camera={{ fov, near: 0.2, far: 600 }}>
      <CamPos.Provider value={pos}>
        <Cam pos={pos} kijk={kijk} fov={fov} rol={rol} />
        <fog attach="fog" args={[nacht ? '#17214A' : avond ? '#E88A5A' : '#FBE0BC', ...mist]} />
        <Lucht avond={avond} nacht={nacht} />
        <hemisphereLight args={nacht ? ['#9DB0E4', '#26324E', 1.15] : avond ? ['#E0A0C0', '#7A5060', 1.35] : ['#CFE8FF', '#B79A6A', 1.5]} />
        <primitive object={doel} />
        <directionalLight target={doel} position={[mx + zon[0], my + zon[1], mz + zon[2]]} intensity={nacht ? 1.5 : avond ? 1.9 : 2.5} color={nacht ? '#BFD0FF' : avond ? '#FFB070' : '#FFEBC6'} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0006} shadow-normalBias={0.05}
          shadow-camera-left={-bereik} shadow-camera-right={bereik} shadow-camera-top={bereik} shadow-camera-bottom={-bereik} shadow-camera-far={130} />
        {children}
      </CamPos.Provider>
    </ThreeCanvas>
  );
};

export const naarCam = (c: V3, p: V3) => Math.atan2(c[0] - p[0], c[2] - p[2]);
const BORD = new THREE.PlaneGeometry(DOEK_W / DOEK_H, 1).translate(0, 0.5 - 22 / DOEK_H, 0);

/** Eén poppetje dat elk frame opnieuw wordt getekend. h = hoogte van het hele doek. */
export const Pop = ({ pose, pos, h = 2.4, spiegel, fijn = 1.6, rol = 0 }: { pose: Pose; pos: V3; h?: number; spiegel?: boolean; fijn?: number; rol?: number }) => {
  const cam = useContext(CamPos);
  const { tex, ctx } = useMemo(() => {
    const el = document.createElement('canvas');
    el.width = DOEK_W * fijn;
    el.height = DOEK_H * fijn;
    const t = new THREE.CanvasTexture(el);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { tex: t, ctx: el.getContext('2d')! };
  }, [fijn]);
  teken(ctx, pose, fijn);
  tex.needsUpdate = true;
  return (
    <mesh geometry={BORD} position={pos} rotation={[0, naarCam(cam, pos), rol, 'YXZ']} scale={[spiegel ? -h : h, h, h]} castShadow>
      <meshBasicMaterial map={tex} alphaTest={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};

const bordGeo = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
const bordMid = new THREE.PlaneGeometry(1, 1);
const borden = new Map<string, THREE.MeshBasicMaterial>();
/** Los getekend bord (dier, vlag, kroon), één keer getekend per naam; h = hoogte, voet op pos. */
export const Bord = ({ naam, w, hp, f, pos, h, rol = 0, mid = false }: { naam: string; w: number; hp: number; f: (c: CanvasRenderingContext2D) => void; pos: V3; h: number; rol?: number; mid?: boolean }) => {
  const cam = useContext(CamPos);
  let m = borden.get(naam);
  if (!m) borden.set(naam, (m = new THREE.MeshBasicMaterial({ map: doek(w, hp, f), alphaTest: 0.5, side: THREE.DoubleSide })));
  return <mesh geometry={mid ? bordMid : bordGeo} material={m} position={pos} rotation={[0, naarCam(cam, pos), rol, 'YXZ']} scale={[(h * w) / hp, h, 1]} castShadow />;
};

const FASEN = 6;
const voorraad = new Map<string, THREE.MeshBasicMaterial[]>();
const LOOP: Pose[] = [
  { hoed: 'muts', tuniek: '#3E8E7E', mond: 'gil', ogen: 1.2, brauw: 1 },
  { hoed: 'band', tuniek: '#E2B04A', mond: 'gil', ogen: 1.1, brauw: 0.8, huid: '#D99A6C', snor: '#2A1A18' },
  { hoed: 'kap', tuniek: '#B8352F', accent: '#E3A93B', mond: 'gil', ogen: 1, brauw: -0.8, snor: '#3A2018' },
  { hoed: 'muts', tuniek: '#5577B8', accent: '#D9822B', mond: 'oh', ogen: 1.2, brauw: 0.8, huid: '#E7B07E', zweet: true },
];
const loper = (soort: number, trek: boolean) => {
  const sl = `${soort}${trek}`;
  let m = voorraad.get(sl);
  if (!m) {
    m = Array.from({ length: FASEN }, (_, i) => {
      const s = (i / FASEN) * Math.PI * 2;
      const p: Pose = { ...LOOP[soort], stap: s, kantel: trek ? 0.2 + Math.sin(s * 2) * 0.03 : Math.sin(s) * 0.07, armL: trek ? [-70, -226] : [-170, -440 + Math.sin(s) * 40], armR: trek ? [-128, -240] : [170, -440 - Math.sin(s) * 40], kijk: trek ? [0.9, 0.2] : [0, 0] };
      return new THREE.MeshBasicMaterial({ map: doek(DOEK_W, DOEK_H, (c) => teken(c, p)), alphaTest: 0.5, side: THREE.DoubleSide });
    });
    voorraad.set(sl, m);
  }
  return m;
};
/** Figurant uit de voorraad (6 loopfasen, gedeelde texturen). */
export const Loper = ({ soort, pos, f, h = 1.5, trek = false, spiegel = false }: { soort: number; pos: V3; f: number; h?: number; trek?: boolean; spiegel?: boolean }) => {
  const cam = useContext(CamPos);
  const m = loper(soort % 4, trek)[Math.floor(f / 2 + soort * 1.7) % FASEN];
  return <mesh geometry={BORD} material={m} position={[pos[0], pos[1] + Math.abs(Math.sin(f * 0.5 + soort)) * 0.07, pos[2]]} rotation={[0, naarCam(cam, pos), 0]} scale={[spiegel ? -h : h, h, h]} castShadow />;
};

// ---------- schip ----------
const breedte = (u: number) => 0.98 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.75) + 0.03;
const boord = (u: number) => 1.25 + Math.pow(Math.abs(u), 2.6) * (u > 0 ? 1.0 : 1.35);
const raster = (n: number, m: number, punt: (i: number, j: number) => [V3, [number, number]], om = false) => {
  const g = new THREE.BufferGeometry(), P: number[] = [], U: number[] = [], I: number[] = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const [p, u] = punt(i / n, j / m);
      P.push(...p);
      U.push(...u);
    }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j, b = a + m + 1;
      if (om) I.push(a, b, a + 1, a + 1, b, b + 1);
      else I.push(a, a + 1, b, a + 1, b + 1, b);
    }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
};
const ROMP = raster(28, 14, (i, j) => {
  const u = i * 2 - 1, a = j * Math.PI, kiel = Math.pow(Math.abs(u), 4) * 0.9, c = Math.cos(a);
  return [[-Math.sign(c) * Math.pow(Math.abs(c), 0.6) * breedte(u), boord(u) - Math.sin(a) * (boord(u) - kiel), u * 3.3], [i, 1 - (j <= 0.5 ? j * 2 : 2 - j * 2)]];
});
const RAND = [-1, 1].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 23 }, (_, i) => new THREE.Vector3(k * breedte((i / 22) * 2 - 1), boord((i / 22) * 2 - 1), ((i / 22) * 2 - 1) * 3.3))), 60, 0.085, 8));
// driehoekig latijnzeil dat naar +z bolt
const ZEIL = raster(16, 16, (s, t) => {
  const x = -2.15 + 3.9 * s, y = 1.9 + 4 * s + (-0.15 * s - 4 * s) * t;
  return [[x, y, Math.sin(t * Math.PI) * Math.sin(s * Math.PI * 0.8) * 0.95], [(x + 2.15) / 3.9, (y - 1.75) / 4.15]];
}, true);
export const CIL = new THREE.CylinderGeometry(1, 1, 1, 14);
export const DOOS = new THREE.BoxGeometry(1, 1, 1);
export const BOL = new THREE.IcosahedronGeometry(1, 3);
export const KEGEL = new THREE.ConeGeometry(1, 1, 14);
export const PAAL = (r: number, l: number) => new THREE.CylinderGeometry(r, r, l, 14);
const MAST = PAAL(0.11, 4.9), RA = PAAL(0.085, 6), LOG = PAAL(0.15, 3.5), STAM = PAAL(0.15, 1.2);
// voor- en achtersteven: dekken de naad van de romp af
const STEVEN = [1, -1].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0.55, 0.75, 0.88, 0.96, 1].map((u, i, a) => new THREE.Vector3(0, i === a.length - 1 ? 1.0 : Math.pow(u, 4) * 0.9 - 0.02, k * u * 3.3)).concat(new THREE.Vector3(0, boord(k) + 0.12, k * 3.36))), 30, 0.12, 8));
const BOEG = new THREE.ConeGeometry(0.14, 1.5, 10);

const maakSchipTex = () => ({
  plank: doek(1024, 256, (c) => {
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? '#A8622F' : '#BD7742';
      c.fillRect(0, i * 37, 1024, 37);
      c.fillStyle = '#6E3A1E';
      c.fillRect(0, i * 37, 1024, 4);
    }
    for (let i = 0; i < 90; i++) {
      c.fillStyle = 'rgba(90,45,20,.5)';
      c.fillRect(random(`p${i}`) * 1024, Math.floor(random(`q${i}`) * 7) * 37 + 10 + random(`r${i}`) * 16, 30 + random(`s${i}`) * 60, 3);
    }
    c.fillStyle = '#C5352E';
    c.fillRect(0, 24, 1024, 40);
    c.fillStyle = '#F0BE50';
    c.fillRect(0, 18, 1024, 8);
    c.fillRect(0, 62, 1024, 8);
  }),
  zeil: ['#D23B33', '#2F8C82', '#E08A2C', 'kruis'].map((kl) =>
    doek(512, 512, (c) => {
      if (kl === 'kruis') {
        c.fillStyle = '#FFFBF0';
        c.fillRect(0, 0, 512, 512);
        c.fillStyle = '#D8342F';
        c.fillRect(318, 190, 52, 300);
        c.fillRect(236, 296, 216, 52);
        return;
      }
      c.fillStyle = '#FFF3DA';
      c.fillRect(0, 0, 512, 512);
      c.fillStyle = kl;
      for (let i = 0; i < 6; i++) c.fillRect(i * 102 - 12, 0, 50, 512);
      c.beginPath();
      c.arc(352, 336, 92, 0, 7);
      c.fill();
      c.fillStyle = '#FFF3DA';
      c.beginPath();
      c.arc(352, 336, 66, 0, 7);
      c.fill();
      c.fillStyle = kl;
      c.beginPath();
      c.arc(376, 324, 55, 0, 7);
      c.fill();
      c.strokeStyle = INKT;
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(6, 494);
      c.lineTo(506, 506);
      c.lineTo(506, 4);
      c.closePath();
      c.stroke();
    }),
  ),
});
let schipTex: ReturnType<typeof maakSchipTex> | undefined;

/** Galei, boeg naar +z, kiel op y = 0, lengte 6,6. */
export const Schip = ({ pos, rot = [0, 0, 0], schaal = 1, soort = 0, slee, children }: { pos: V3; rot?: V3; schaal?: number; soort?: number; slee?: boolean; children?: ReactNode }) => {
  const t = (schipTex ??= maakSchipTex());
  const zeil = t.zeil[soort === 9 ? 3 : soort % 3];
  return (
    <group position={pos} rotation={[rot[0], rot[1], rot[2], 'YXZ']} scale={schaal}>
      <Vorm geo={ROMP} map={t.plank} dikte={0.05} dubbel />
      {RAND.map((g, i) => <Vorm key={i} geo={g} kleur="#F0BE50" dikte={0.035} />)}
      <Vorm geo={DOOS} kleur="#D9A066" pos={[0, 1.02, -0.1]} schaal={[1.5, 0.08, 4.6]} dikte={0} />
      <Vorm geo={BOEG} kleur="#F0BE50" pos={[0, 2.35, 3.75]} rot={[1.2, 0, 0]} dikte={0.04} />
      <Vorm geo={DOOS} kleur="#C5352E" pos={[0, 2.2, -2.75]} schaal={[1.05, 0.9, 0.7]} dikte={0.035} />
      <Vorm geo={KEGEL} kleur="#F0BE50" pos={[0, 2.95, -2.75]} schaal={[0.85, 0.6, 0.65]} dikte={0.04} />
      {STEVEN.map((g, i) => <Vorm key={i} geo={g} kleur="#E0A840" dikte={0.04} />)}
      {[1, -1].map((k) => <Vorm key={k} geo={BOL} kleur="#F0BE50" pos={[0, boord(k) + 0.14, k * 3.36]} schaal={0.17} dikte={0.2} />)}
      <Vorm geo={MAST} kleur="#8A5230" pos={[0, 3.2, -0.35]} dikte={0.035} />
      <Vorm geo={RA} kleur="#9C6038" pos={[-0.2, 3.95, -0.17]} rot={[0, 0, -0.773]} dikte={0.035} />
      <mesh geometry={ZEIL} castShadow position={[0, 0, -0.1]}>
        <meshToonMaterial map={zeil} side={THREE.DoubleSide} gradientMap={TRAP} emissive="#ffffff" emissiveMap={zeil} emissiveIntensity={0.28} />
      </mesh>
      {slee && [-0.62, 0.62].map((x) => <Vorm key={x} geo={DOOS} kleur="#7C4A2A" pos={[x, 0.1, 0]} schaal={[0.2, 0.34, 5.2]} dikte={0.04} />)}
      {slee && [-1.4, 1.4].map((z) => <Vorm key={z} geo={DOOS} kleur="#8F5832" pos={[0, 0.3, z]} schaal={[1.9, 0.2, 0.26]} dikte={0.04} />)}
      {children}
    </group>
  );
};

// ---------- water ----------
export const Water = ({ f, y = 0, maat = 240 }: { f: number; y?: number; maat?: number }) => {
  const lagen = useMemo(
    () =>
      [0, 1].map((l) =>
        doek(1024, 1024, (c) => {
          if (!l) {
            c.fillStyle = '#2C9DB8';
            c.fillRect(0, 0, 1024, 1024);
          }
          c.lineCap = 'round';
          for (let i = 0; i < (l ? 46 : 80); i++) {
            const x = 40 + random(`a${l}${i}`) * 850, yy = 20 + random(`b${l}${i}`) * 980, w = 34 + random(`c${l}${i}`) * 80;
            c.strokeStyle = l ? 'rgba(240,255,252,.9)' : i % 2 ? '#43B4C9' : '#2389A8';
            c.lineWidth = l ? 6 : 15;
            c.beginPath();
            c.moveTo(x, yy);
            c.quadraticCurveTo(x + w * 0.25, yy - 13, x + w * 0.5, yy);
            c.quadraticCurveTo(x + w * 0.75, yy + 13, x + w, yy);
            c.stroke();
          }
        }, [maat / 13, maat / 13]),
      ),
    [maat],
  );
  lagen[0].offset.set(f * 0.0007, f * 0.0004);
  lagen[1].offset.set(-f * 0.0016, 0.3 + Math.sin(f * 0.05) * 0.01);
  return (
    <group position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh receiveShadow><planeGeometry args={[maat, maat]} /><meshToonMaterial map={lagen[0]} gradientMap={TRAP} /></mesh>
      <mesh position={[0, 0, 0.03]}><planeGeometry args={[maat, maat]} /><meshBasicMaterial map={lagen[1]} transparent depthWrite={false} /></mesh>
    </group>
  );
};

/** Getekend stofwolkje (bord naar de camera). */
export const Wolkje = ({ pos, r, rook }: { pos: V3; r: number; rook?: boolean }) => {
  const cam = useContext(CamPos);
  return <mesh position={pos} rotation={[0, naarCam(cam, pos), 0]} scale={r} geometry={VIERKANT} material={rook ? (rookMat ??= wolk('#4E3C4C', '#63505F')) : (stof ??= wolk('#D2A970', '#E9CB98'))} />;
};
const wolk = (donker: string, licht: string) =>
  sprite((c) => {
    const bol = [[62, 168, 46], [194, 170, 46], [100, 120, 54], [164, 112, 56], [128, 172, 62], [126, 80, 40]];
    for (const [kl, d, s] of [[donker, 0, 0], [licht, -9, -9]] as [string, number, number][]) {
      c.fillStyle = kl;
      for (const [x, y, r] of bol) { c.beginPath(); c.arc(x + d, y + d, r + s, 0, 7); c.fill(); }
    }
  });
let rookMat: THREE.MeshBasicMaterial | undefined;
const VIERKANT = new THREE.PlaneGeometry(2, 2);
const sprite = (f: (c: CanvasRenderingContext2D) => void) => new THREE.MeshBasicMaterial({ map: doek(256, 256, f), alphaTest: 0.5, side: THREE.DoubleSide });
let stof: THREE.MeshBasicMaterial | undefined;
let kroon: THREE.MeshBasicMaterial | undefined;
/** Getekende waterkroon die opspat en inzakt; q loopt van 0 naar 1. */
export const Plons = ({ pos, q, b = 2.4, h = 2.2 }: { pos: V3; q: number; b?: number; h?: number }) => {
  const cam = useContext(CamPos);
  kroon ??= sprite((c) => {
    const p = new Path2D('M8 250 C20 190 14 120 4 70 C34 100 48 130 58 160 C66 110 60 60 74 16 C96 62 100 110 106 144 C114 90 124 50 140 8 C150 60 152 110 156 146 C168 106 184 70 206 34 C206 90 200 130 204 160 C218 130 232 104 252 84 C242 130 240 190 248 250Z');
    c.fillStyle = '#F4FFFF'; c.fill(p);
    c.save(); c.clip(p); c.translate(0, 66); c.fillStyle = '#7FD3E3'; c.fill(p); c.restore();
    c.strokeStyle = INKT; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(p);
    for (const [x, y, r] of [[34, 34, 9], [108, 22, 8], [176, 26, 10], [236, 40, 7]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#F4FFFF'; c.fill(); c.lineWidth = 5; c.stroke(); }
  });
  if (q <= 0 || q >= 1) return null;
  const y = Math.sin(Math.pow(q, 0.55) * Math.PI) * h;
  return <mesh position={[pos[0], pos[1] + y / 2 - 0.1, pos[2]]} rotation={[0, naarCam(cam, pos), 0]} scale={[(b / 2) * (0.7 + q * 0.5), y / 2, 1]} geometry={VIERKANT} material={kroon} />;
};

// ---------- heuvel ----------
export const padX = (z: number) => 2.7 * Math.sin((z + 4) * 0.15);
const glad = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const hoogte = (x: number, z: number) => {
  const basis = -1.6 + 1.9 * glad(6.5, 3.5, z) + 14.5 * glad(4, -32, z) - 10 * glad(-36, -70, z);
  const d = Math.abs(x - padX(z));
  const bult = (Math.sin(x * 0.21 + z * 0.1) * 1.3 + Math.sin(x * 0.09 - z * 0.17 + 2) * 1.9 + glad(9, 40, d) * 4) * glad(2.4, 11, d) * glad(6, -6, z);
  return basis + bult;
};
const maakBlad = () => {
  const P: number[] = [], C: number[] = [];
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12, h = 0.32 + (i % 3) * 0.1;
    P.push(x - 0.045, 0, z, x + 0.045, 0, z, x * 2.4, h, z * 2.4);
    C.push(0.55, 0.62, 0.5, 0.55, 0.62, 0.5, 1, 1, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  return g;
};

const Gras = () => {
  const m = useMemo(() => {
    const N = 15000;
    const im = new THREE.InstancedMesh(maakBlad(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), N);
    const o = new THREE.Object3D(), k = new THREE.Color(), tint = ['#8CC63E', '#6FB23A', '#A5D34F', '#5CA23A'];
    for (let i = 0; i < N; i++) {
      const z = 3.0 - Math.pow(random(`gz${i}`), 1.3) * 44, kant = random(`gk${i}`) < 0.5 ? -1 : 1;
      const x = padX(z) + kant * (1.9 + Math.pow(random(`gx${i}`), 1.7) * 20);
      o.position.set(x, hoogte(x, z) - 0.03, z);
      o.rotation.set(0, random(`gr${i}`) * 6, 0);
      o.scale.setScalar(0.7 + random(`gs${i}`) * 0.9);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
      im.setColorAt(i, k.set(i % 37 === 0 ? '#FFF6D8' : i % 41 === 0 ? '#F0574B' : tint[i % 4]));
    }
    im.frustumCulled = false;
    return im;
  }, []);
  return <primitive object={m} />;
};

const Grond = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(130, 100, 260, 260).rotateX(-Math.PI / 2).translate(0, 0, -38);
    const p = g.attributes.position, kl = new Float32Array(p.count * 3), k = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), d = Math.abs(x - padX(z));
      p.setY(i, hoogte(x, z));
      const vlek = Math.sin(x * 0.5 + Math.sin(z * 0.4) * 2) + Math.sin(z * 0.6 + x * 0.2);
      k.set(d < 1.85 ? '#C99458' : z > 3.1 ? '#EBCB8D' : vlek > 0.7 ? '#93C94A' : vlek < -0.8 ? '#62A53C' : '#7BB942');
      kl.set([k.r, k.g, k.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(kl, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return <mesh geometry={geo} receiveShadow><meshToonMaterial vertexColors gradientMap={TRAP} /></mesh>;
};

const maakBomen = () => {
  const cip: Plek[] = [], rond: Plek[] = [], stam: Plek[] = [];
  for (let i = 0; i < 95; i++) {
    const z = -random(`bz${i}`) * 44, x = padX(z) + (i % 2 ? -1 : 1) * (4.6 + Math.pow(random(`bx${i}`), 1.4) * 24), y = hoogte(x, z), s = 0.8 + random(`bs${i}`) * 0.6;
    stam.push({ p: [x, y + 0.4, z], s });
    if (i % 3) cip.push({ p: [x, y + 2.3 * s, z], s: [0.58 * s, 2.1 * s, 0.58 * s], k: i % 2 ? '#2F7D4B' : '#3B8C4E' });
    else for (let j = 0; j < 4; j++) rond.push({ p: [x + Math.cos(j * 2.1) * 0.65 * s, y + (1.65 + (j === 3 ? 0.65 : 0)) * s, z + Math.sin(j * 2.1) * 0.65 * s], s: [0.85 * s, 0.75 * s, 0.85 * s], k: j === 3 ? '#86BF45' : '#6DAE40' });
  }
  return { cip, rond, stam };
};
const BOMEN = maakBomen();

export type Huis = { x: number; y: number; z: number; s: number; r: number };
const DAK = new THREE.ConeGeometry(0.86, 0.62, 4).rotateY(Math.PI / 4);
export const Huizen = ({ plek }: { plek: Huis[] }) => {
  const raam = useMemo(
    () =>
      doek(128, 128, (c) => {
        c.fillStyle = '#fff';
        c.fillRect(0, 0, 128, 128);
        c.fillStyle = '#5B3A35';
        for (const x of [24, 80]) {
          c.beginPath();
          c.arc(x + 12, 46, 12, Math.PI, 0);
          c.lineTo(x + 24, 76);
          c.lineTo(x, 76);
          c.fill();
        }
      }),
    [],
  );
  const { muur, dak } = useMemo(
    () => ({
      muur: plek.map((h, i): Plek => ({ p: [h.x, h.y + h.s * 0.5, h.z], r: [0, h.r, 0], s: [h.s, h.s, h.s * 0.9], k: ['#FBE7C2', '#F5D3A4', '#FFF2DC', '#EFC59A'][i % 4] })),
      dak: plek.map((h, i): Plek => ({ p: [h.x, h.y + h.s * 1.28, h.z], r: [0, h.r, 0], s: h.s, k: ['#D9603C', '#C94F35', '#E27848'][i % 3] })),
    }),
    [plek],
  );
  return (
    <>
      <Vorm geo={DOOS} map={raam} plekken={muur} dikte={0.03} />
      <Vorm geo={DAK} plekken={dak} dikte={0.03} />
    </>
  );
};

const GALATA: Huis[] = Array.from({ length: 34 }, (_, i) => {
  const z = 1.5 - random(`hz${i}`) * 15, x = 9 + random(`hx${i}`) * 15;
  return { x, y: hoogte(x, z) - 0.25, z, s: 1.3 + random(`hs${i}`) * 0.6, r: random(`hr${i}`) * 0.7 - 0.35 };
});
export const GEEN_LOGS: Plek[] = [{ p: [0, -60, 0], k: '#B87B45' }];
export const LOGS: Plek[] = Array.from({ length: 66 }, (_, i) => {
  const z = 4.6 - i * 0.68, x = padX(z);
  return { p: [x, hoogte(x, z) + 0.06, z], r: [0, 0.4 * Math.cos((z + 4) * 0.15), Math.PI / 2], k: i % 3 ? '#B87B45' : '#9C6238' };
});

export const Heuvel = ({ f, logs = LOGS }: { f: number; logs?: Plek[] }) => (
  <>
    <Grond />
    <Gras />
    <Vorm geo={STAM} kleur="#7C4A2A" plekken={BOMEN.stam} dikte={0.04} />
    <Vorm geo={BOL} plekken={BOMEN.cip} dikte={0.06} />
    <Vorm geo={BOL} plekken={BOMEN.rond} dikte={0.06} />
    <Water f={f} />
    <Huizen plek={GALATA} />
    <Vorm key={logs.length} geo={LOG} plekken={logs} dikte={0.025} />
    <Vorm geo={CIL} kleur="#E8D2AA" pos={[13, hoogte(13, -8) + 3, -8]} schaal={[1.5, 7, 1.5]} dikte={0.03} />
    <Vorm geo={KEGEL} kleur="#5E7FA8" pos={[13, hoogte(13, -8) + 7.7, -8]} schaal={[1.9, 2.6, 1.9]} dikte={0.03} />
  </>
);

/** Schip dat over het pad glijdt op plek z, met de helling en de bocht mee, plus trekkers ervoor. */
export const SleeSchip = ({ z, f, soort, schaal = 0.72, trekkers = 8, rennen }: { z: number; f: number; soort: number; schaal?: number; trekkers?: number; rennen?: boolean }) => {
  const x = padX(z), y = hoogte(x, z), L = 1.6;
  const helling = Math.atan2(hoogte(padX(z - L), z - L) - hoogte(padX(z + L), z + L), 2 * L);
  const draai = Math.atan2(padX(z + L) - padX(z - L), 2 * L);
  const w = Math.sin(f * 0.55 + soort * 2) * 0.03;
  return (
    <>
      <Schip pos={[x, y + 0.2 + Math.abs(w), z]} rot={[helling + w * 0.5, draai, w]} schaal={schaal} soort={soort} slee />
      {Array.from({ length: trekkers }, (_, i) => {
        const k = i % 2 ? 1 : -1, tz = z + schaal * 3.6 + 0.5 + Math.floor(i / 2) * 0.72, tx = padX(tz) + k * (rennen ? 0.5 + (i % 3) * 0.4 : 0.62);
        return tz < 3.6 ? <Loper key={i} soort={soort * 5 + i} f={f} pos={[tx, hoogte(tx, tz) + 0.12, tz]} h={1.35} trek={!rennen} spiegel={k < 0} /> : null;
      })}
      {[-1, 1].map((k) =>
        [0, 1].map((i) => {
          const t = (f * 0.06 + i * 0.5) % 1, a = z - 1.2 - t * 1.3, b = padX(a) + k * (1.1 + t * 0.6);
          return <Wolkje key={`${k}${i}`} pos={[b, hoogte(b, a) + 0.2 + t * 0.6, a]} r={(0.2 + t * 0.4) * (1 - t * t)} />;
        }),
      )}
    </>
  );
};
