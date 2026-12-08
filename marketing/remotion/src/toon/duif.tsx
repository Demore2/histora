import { useContext, useMemo } from 'react';
import * as THREE from 'three';
import { DIK } from './SchepenProef';
import { lijn, ovaal, vlak } from './poppetje';
import { CamPos, naarCam, type V3 } from './wereld';

/**
 * De duif van "Why Paris Put Pigeons in Balloons": dik, blauwgrijs, een kuifje, een opgetrokken wenkbrauw en een
 * zwaar ooglid. Hij staart vlak naar de camera (de running gag). Zijkant, kijkt naar rechts; `spiegel` draait hem.
 * Eigen ontwerp in dezelfde inktlijn-stijl als de poppetjes.
 */
export type DuifPose = {
  /** vleugelhoek: -0.5 = omlaag, 0 = rustig, 1.3 = hoog omhoog */
  vleugel?: number;
  /** vliegend: twee grote vleugels, pootjes opgetrokken */
  vlucht?: boolean;
  /** 0..1 */
  ogen?: number;
  /** 0 = open, 1 = dicht (zwaar ooglid) */
  lid?: number;
  /** -1 = boos, 0 = vlak, 1 = opgetrokken */
  brauw?: number;
  /** pupilrichting; [0, 0] = recht in de camera */
  kijk?: [number, number];
  /** 0..1 snavel open */
  mond?: number;
  /** kokertje aan de staartveer */
  koker?: boolean;
  /** kartonnen bordje om de nek */
  bordje?: string[];
  zweet?: boolean;
  /** looppas */
  loop?: number;
  /** hoofdkanteling in radialen */
  kop?: number;
  /** 'blauw' (held), 'bruin', 'wit', 'grijs' voor de rest van de zwerm */
  soort?: 'blauw' | 'bruin' | 'wit' | 'grijs';
  /** kuifje weg (zwermduiven) */
  zonderKuif?: boolean;
};

export const DUIF_W = 640;
export const DUIF_H = 560;
const INKT = '#2B1A1C';
const KLEUR = {
  blauw: { lijf: '#8FA3B8', buik: '#C3CFDC', vleugel: '#6F8197', staart: '#A9B7C6' },
  bruin: { lijf: '#A58A78', buik: '#CBB5A2', vleugel: '#7E6554', staart: '#B8A08C' },
  wit: { lijf: '#ECE9E2', buik: '#FBFAF6', vleugel: '#C9C6BC', staart: '#DAD7CE' },
  grijs: { lijf: '#9A9AA6', buik: '#C6C6D0', vleugel: '#74747F', staart: '#ADADB8' },
};

const vleugelVorm = (c: CanvasRenderingContext2D, hoek: number, k: (typeof KLEUR)['blauw'], groot: number, achter: boolean) => {
  c.save();
  c.translate(30, -262);
  c.rotate(hoek);
  c.scale(groot, groot);
  const kl = achter ? k.staart : k.vleugel;
  vlak(c, new Path2D('M14 -14 C-70 -62 -210 -52 -310 48 C-290 76 -200 70 -150 86 C-100 98 -50 80 6 54 C40 36 44 6 14 -14Z'), kl, { lijn: 10, dx: -14, dy: -6 });
  if (!achter) {
    lijn(c, 'M-60 -4 C-120 -4 -180 14 -230 40', 12, '#2E3A48');
    lijn(c, 'M-40 28 C-100 34 -160 50 -200 68', 12, '#2E3A48');
  }
  c.restore();
};

/** Tekent één duif op een doek van DUIF_W x DUIF_H; voeten op (320, 530). */
export const tekenDuif = (c: CanvasRenderingContext2D, p: DuifPose, fijn = 1) => {
  const k = KLEUR[p.soort ?? 'blauw'];
  c.setTransform(fijn, 0, 0, fijn, 0, 0);
  c.clearRect(0, 0, DUIF_W, DUIF_H);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.translate(DUIF_W / 2 - 20, DUIF_H - 30);
  const vl = p.vleugel ?? 0, vlucht = p.vlucht ?? false;
  const lo = p.loop === undefined ? 0 : Math.sin(p.loop);
  // vliegen: de hele duif zit hoger en de pootjes zijn opgetrokken
  const oy = vlucht ? -70 : 0;
  c.translate(0, oy);

  // achterste vleugel (vlucht)
  if (vlucht) vleugelVorm(c, vl * 0.8 + 0.1, k, 1.1, true);

  // staart: waaier met donkere rand, middenveer langer
  const staart = new Path2D('M-110 -236 L-300 -246 L-322 -196 L-296 -138 L-250 -108 L-120 -160Z');
  vlak(c, staart, k.staart, { lijn: 10, dx: -10 });
  c.save();
  c.clip(staart);
  c.fillStyle = '#4B5666';
  c.fillRect(-340, -270, 62, 200);
  c.restore();
  lijn(c, 'M-300 -246 L-322 -196 L-296 -138', 10);
  lijn(c, 'M-122 -204 L-330 -190', 8, '#6E7C8E');
  lijn(c, 'M-122 -190 L-318 -160', 8, '#6E7C8E');

  // poten
  if (!vlucht) {
    for (const [x, ph] of [[-30, 0], [46, Math.PI]] as [number, number][]) {
      const s = lo * (ph ? -1 : 1), vx = x + s * 24, vy = -(ph ? 0 : 0) - Math.max(0, s) * 22;
      lijn(c, `M${x} -96 L${vx} ${vy - 8}`, 24);
      lijn(c, `M${x} -96 L${vx} ${vy - 8}`, 14, '#D9657A');
      for (const d of [-26, 0, 26]) {
        lijn(c, `M${vx} ${vy - 8} L${vx + 30 + d * 0.3} ${vy + (d ? 2 : 0) + d * 0.25}`, 15);
        lijn(c, `M${vx} ${vy - 8} L${vx + 30 + d * 0.3} ${vy + (d ? 2 : 0) + d * 0.25}`, 8, '#D9657A');
      }
    }
  } else {
    for (const x of [-10, 40]) {
      lijn(c, `M${x} -100 L${x - 36} -78`, 22);
      lijn(c, `M${x} -100 L${x - 36} -78`, 12, '#D9657A');
    }
  }

  // kokertje (ganzenveer) vastgebonden aan de staartveer, niet aan de poot
  if (p.koker) {
    c.save();
    c.translate(-232, -176);
    c.rotate(0.12);
    vlak(c, new Path2D('M-70 -16 L66 -16 Q82 -16 82 0 Q82 16 66 16 L-70 16 Q-86 16 -86 0 Q-86 -16 -70 -16Z'), '#F4EBCB', { lijn: 9, dx: -8, dy: -4 });
    c.fillStyle = '#6E5A3A';
    c.beginPath();
    c.arc(-86, 0, 8, 0, 7);
    c.fill();
    lijn(c, 'M-34 -16 L-34 16', 7, '#8E7F78');
    lijn(c, 'M-14 -16 L-14 16', 7, '#8E7F78');
    lijn(c, 'M6 -16 L6 16', 7, '#8E7F78');
    c.restore();
  }

  // lijf: dik en rond
  const romp = ovaal(0, -190, 196, 128, -0.1);
  vlak(c, romp, k.lijf, { lijn: 11, dx: -26, dy: -14 });
  c.save();
  c.clip(romp);
  c.fillStyle = k.buik;
  c.beginPath();
  c.ellipse(46, -128, 150, 66, -0.06, 0, 7);
  c.fill();
  c.restore();
  // borst en nek: dik naar voren, met het glanzende nekvlekje
  const borst = ovaal(112, -230, 96, 104);
  vlak(c, borst, k.lijf, { lijn: 11, dx: -22, dy: -10 });
  if ((p.soort ?? 'blauw') !== 'wit') {
    c.save();
    c.clip(borst);
    const g = c.createLinearGradient(60, -330, 190, -220);
    g.addColorStop(0, '#3FA58E');
    g.addColorStop(0.5, '#6C7FC0');
    g.addColorStop(1, '#B25AA6');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(112, -276, 84, 44, 0.2, 0, 7);
    c.fill();
    c.restore();
    c.strokeStyle = INKT;
    c.lineWidth = 9;
    c.stroke(borst);
  }

  // bordje om de nek
  if (p.bordje) {
    c.save();
    c.translate(104, -150);
    c.rotate(0.04);
    lijn(c, 'M-34 -104 L0 -6 L34 -108', 7, '#6B4A2B');
    vlak(c, new Path2D('M-124 0 L124 0 L124 116 L-124 116Z'), '#E8CDA0', { lijn: 9, dx: -14 });
    c.font = `62px ${DIK}`;
    c.fillStyle = '#C5352E';
    c.textAlign = 'center';
    p.bordje.forEach((t, i) => c.fillText(t, 0, 50 + i * 54));
    c.restore();
  }

  // voorste vleugel
  vleugelVorm(c, vlucht ? vl : vl - 0.15, k, vlucht ? 1.15 : 1, false);

  // hoofd
  c.save();
  c.translate(196, -326);
  c.rotate(p.kop ?? 0);
  const kopVorm = ovaal(0, 0, 76, 70);
  // kuifje (twee veertjes) en een slordig plukje
  if (!p.zonderKuif) {
    lijn(c, 'M-14 -62 Q-30 -112 -6 -126', 16);
    lijn(c, 'M-14 -62 Q-30 -112 -6 -126', 8, k.lijf);
    lijn(c, 'M12 -66 Q22 -108 44 -108', 14);
    lijn(c, 'M12 -66 Q22 -108 44 -108', 6, k.lijf);
  }
  vlak(c, kopVorm, k.lijf, { lijn: 11, dx: -16, dy: -10 });
  // snavel
  const open = p.mond ?? 0;
  c.save();
  c.translate(66, 18);
  vlak(c, new Path2D(`M0 -16 L${58} 4 Q60 14 0 ${6 + open * 10}Z`), '#C9C2B8', { lijn: 8, dx: -6, dy: -3 });
  if (open > 0.05) vlak(c, new Path2D(`M0 ${8 + open * 10} L52 ${14 + open * 12} Q40 ${34 + open * 18} 0 ${30 + open * 12}Z`), '#C9C2B8', { lijn: 8, dx: -6, dy: -3 });
  vlak(c, ovaal(6, -12, 20, 14), '#F4F1EA', { lijn: 7, dx: -3, dy: -2 });
  c.restore();
  // oog: groot, oranje, zwaar ooglid, wenkbrauw
  const ogen = p.ogen ?? 1, lid = p.lid ?? 0.35, [kx, ky] = p.kijk ?? [0.55, 0];
  const oog = ovaal(30, -10, 34, 38 * ogen);
  c.fillStyle = '#FFFEFA';
  c.fill(oog);
  c.save();
  c.clip(oog);
  c.fillStyle = '#F28A1E';
  c.fill(ovaal(30 + kx * 12, -8 + ky * 10, 21, 23));
  c.fillStyle = INKT;
  c.fill(ovaal(30 + kx * 13, -8 + ky * 10, 11, 12));
  c.fillStyle = '#fff';
  c.fill(ovaal(24 + kx * 12, -16 + ky * 10, 5, 5));
  // ooglid: kop-kleur van boven naar beneden
  c.fillStyle = k.lijf;
  c.fillRect(-10, -60, 100, 20 + 78 * lid * ogen);
  c.restore();
  c.strokeStyle = INKT;
  c.lineWidth = 8;
  c.stroke(oog);
  if (lid > 0.02) lijn(c, `M${-4} ${-48 + 78 * lid * ogen} L64 ${-48 + 78 * lid * ogen}`, 9);
  const b = p.brauw ?? 1;
  lijn(c, `M2 ${-58 + b * 4} Q34 ${-82 - b * 8} 66 ${-62 + b * 12}`, 14, '#3C4654');
  if (p.zweet) for (const [x, y] of [[-44, -52], [-70, -10]]) vlak(c, new Path2D(`M${x} ${y} q-14 24 0 32 q14 -8 0 -32Z`), '#8FD8F5', { lijn: 6, dx: -3 });
  c.restore();
};

/** Eén duif als bord in de 3D-wereld, elk frame opnieuw getekend. h = hoogte van het hele doek. */
export const Duif = ({ pose, pos, h = 1.0, spiegel, fijn = 1.5, rol = 0 }: { pose: DuifPose; pos: V3; h?: number; spiegel?: boolean; fijn?: number; rol?: number }) => {
  const cam = useContext(CamPos);
  const { tex, ctx, geo } = useMemo(() => {
    const el = document.createElement('canvas');
    el.width = DUIF_W * fijn;
    el.height = DUIF_H * fijn;
    const t = new THREE.CanvasTexture(el);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { tex: t, ctx: el.getContext('2d')!, geo: new THREE.PlaneGeometry(DUIF_W / DUIF_H, 1).translate(0, 0.5 - 30 / DUIF_H, 0) };
  }, [fijn]);
  tekenDuif(ctx, pose, fijn);
  tex.needsUpdate = true;
  return (
    <mesh geometry={geo} position={pos} rotation={[0, naarCam(cam, pos), rol, 'YXZ']} scale={[spiegel ? -h : h, h, h]} castShadow>
      <meshBasicMaterial map={tex} alphaTest={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};

const voorraad = new Map<string, THREE.MeshBasicMaterial[]>();
/** Zwermduif uit de voorraad: een paar vaste poses met gedeelde texturen (goedkoop voor tientallen duiven). */
export const ZwermDuif = ({ pos, h = 0.7, spiegel, soort = 'blauw', fase = 0, f }: { pos: V3; h?: number; spiegel?: boolean; soort?: 'blauw' | 'bruin' | 'wit' | 'grijs'; fase?: number; f: number }) => {
  const cam = useContext(CamPos);
  const geo = useMemo(() => new THREE.PlaneGeometry(DUIF_W / DUIF_H, 1).translate(0, 0.5 - 30 / DUIF_H, 0), []);
  let m = voorraad.get(soort);
  if (!m) {
    const poses: DuifPose[] = [
      { soort, kijk: [0.6, 0], lid: 0.2, brauw: 0.5 },
      { soort, kijk: [0.6, 0.6], lid: 0.1, brauw: 0.2, mond: 0.4, kop: 0.18 },
      { soort, kijk: [0, 0], lid: 0.5, brauw: 1, kop: -0.1 },
      { soort, kijk: [-0.6, 0.2], lid: 0, brauw: 0, vleugel: 0.2 },
    ];
    m = poses.map((p) => {
      const el = document.createElement('canvas');
      el.width = DUIF_W;
      el.height = DUIF_H;
      tekenDuif(el.getContext('2d')!, { ...p, zonderKuif: soort !== 'blauw' }, 1);
      const t = new THREE.CanvasTexture(el);
      t.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide });
    });
    voorraad.set(soort, m);
  }
  const i = Math.floor(f / 24 + fase * 7.3) % 4;
  const hop = Math.max(0, Math.sin((f + fase * 40) * 0.17)) > 0.97 ? 0.04 : 0;
  return <mesh geometry={geo} material={m[i]} position={[pos[0], pos[1] + hop, pos[2]]} rotation={[0, naarCam(cam, pos), 0]} scale={[spiegel ? -h : h, h, h]} castShadow />;
};
