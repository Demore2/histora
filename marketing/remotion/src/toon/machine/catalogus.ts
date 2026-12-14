/**
 * Toon-machine: de catalogus (zuivere data, geen React/three), zodat ook het Node-script hem kan laden en
 * video.json op tikfouten kan controleren voordat er iets gerenderd of betaald wordt.
 * Nieuwe personages/acties/props toevoegen = hier een regel erbij (en voor een prop een tekening in props.tsx).
 */
import type { Pose } from '../poppetje';

export const FPS = 30;
/** Accentkleur van de ondertitels (Histora-oranje, app-accent dark theme). Eén plek voor alle video's. */
export const ONDERTITEL_ACCENT = '#EE7A3E';
/** Geschatte letterbreedte van het dikke lettertype, als fractie van de lettergrootte (voor de pas-controle). */
export const LETTERBREEDTE = 0.6;
export type V3 = [number, number, number];
const sw = (f: number, per: number, amp: number, ph = 0) => Math.sin((f / per) * Math.PI * 2 + ph) * amp;
const knip = (f: number, k = 70, o = 0) => ((f + o) % k < 3 ? 0.05 : 1);

// ---------- personages (uit Loopgraaf, Schepen en Postduif) ----------
const EX = (i: number) => i % 4;
export type PersoonFn = (i: number) => Pose;
export const PERSONAGES: Record<string, PersoonFn> = {
  // Loopgraaf 1915: zachte pet, geen Brodie-helm
  soldaat: () => ({ hoed: 'pet', tuniek: '#8F8A55', accent: '#6E6A3E', huid: '#F2BE90' }),
  // Phoxy (vos met bril en sjaal) als hoofdsoldaat; `vos: true` werkt bij elk personage (cast Phoxy in welke rol dan ook)
  phoxy: () => ({ hoed: 'pet', tuniek: '#8F8A55', accent: '#6E6A3E', vos: true }),
  maat: () => ({ hoed: 'pet', tuniek: '#7F8A52', accent: '#5F6A3A', huid: '#E3AE80', snor: '#4A2C22' }),
  officier: () => ({ hoed: 'pet', tuniek: '#66714A', accent: '#9B2D2D', huid: '#F0BC90', snor: '#5A3A2A', brauw: -1 }),
  extra: (i) => ({ hoed: 'pet', tuniek: ['#8F8A55', '#7E8650', '#948A5C', '#7A8352'][EX(i)], accent: ['#6E6A3E', '#5F6A3A', '#7A5A3A', '#4F5A38'][EX(i)], huid: ['#F2BE90', '#E3AE80', '#D49C70', '#F0C8A0'][EX(i)], snor: i % 2 ? '#4A2C22' : undefined }),
  patient: (i) => ({ hoed: 'bloot', tuniek: ['#8F8A55', '#7E8650', '#948A5C', '#7A8352'][EX(i + 1)], accent: '#6E6A3E', huid: ['#F2BE90', '#E3AE80', '#D49C70', '#F0C8A0'][EX(i + 1)] }),
  zuster: () => ({ hoed: 'zuster', tuniek: '#F4F8FA', accent: '#D8342F', huid: '#F5C6A0' }),
  oma: (i) => ({ hoed: 'grijs', tuniek: i % 2 ? '#5C7FA8' : '#8B5A8C', accent: '#E3A93B', huid: '#F0C8A0' }),
  kind: (i) => ({ hoed: 'muts', tuniek: ['#D8584A', '#4F8FC4', '#E3B04A'][i % 3], accent: ['#3E8E7E', '#C43A31', '#5577B8'][i % 3], huid: ['#F2BE90', '#E3AE80', '#F0C8A0'][i % 3] }),
  // Parijs 1870 (Postduif)
  fransman: () => ({ hoed: 'kepi', tuniek: '#2E4A86', accent: '#C9352E', huid: '#F2BE90', snor: '#4A2C22' }),
  makker: () => ({ hoed: 'platpet', tuniek: '#6B4A8A', accent: '#5A6A4A', huid: '#E3AE80', snor: '#3A2018' }),
  pruis: (i) => ({ hoed: 'pickel', tuniek: ['#27346E', '#2D3B78', '#222E62'][i % 3], accent: '#C9352E', huid: ['#F0BC90', '#E3AE80', '#D49C70'][i % 3], snor: i % 2 ? '#4A2C22' : '#7A5A3A' }),
  burger: (i) => ({ hoed: i % 3 === 2 ? 'baret' : 'cilinder', tuniek: ['#6B4A3A', '#4A5A6A', '#7A4A5A', '#5A6A4A'][i % 4], accent: ['#C9352E', '#2F5A7A', '#E3A93B'][i % 3], huid: ['#F2BE90', '#E3AE80', '#D49C70', '#F0C8A0'][i % 4] }),
  fotograaf: () => ({ hoed: 'baret', tuniek: '#E8E0D0', accent: '#7A2E3A', huid: '#F2BE90', snor: '#3A2A22' }),
  // Egypte ca. 1900 v.Chr. + lab Amsterdam 2014 (Piramide-zand)
  egyptenaar: (i) => ({ hoed: 'kap', tuniek: '#F4EDE0', accent: '#D9A93B', huid: ['#C98F62', '#B87F54', '#D49C70'][i % 3] }),
  werker: (i) => ({ hoed: 'bloot', tuniek: ['#EFE3C8', '#E8DCC0', '#F4EDE0'][i % 3], accent: '#C9A25A', huid: ['#C98F62', '#B87F54', '#D49C70', '#C28858'][i % 4], mond: 'recht' }),
  onderzoeker: (i) => ({ hoed: 'bloot', tuniek: '#F4F8FA', accent: '#2F7FB0', huid: ['#F2BE90', '#E3AE80'][i % 2], snor: i % 2 ? '#4A2C22' : undefined }),
  // Normandië 1944 (D-Day-poppen): Duitse soldaten zonder enig embleem, Britse SAS met zandkleurige baret
  duitser: (i) => ({ hoed: 'stahl', tuniek: ['#6D7468', '#646B60', '#737A6E'][i % 3], accent: '#4A4F48', huid: ['#F0BC90', '#E3AE80', '#F2C6A0'][i % 3], snor: i % 2 ? '#5A4030' : undefined }),
  duitsofficier: () => ({ hoed: 'schirm', tuniek: '#7B8070', accent: '#2E322E', huid: '#F0BC90', snor: '#3A2A22' }),
  sas: (i) => ({ hoed: 'baret', tuniek: '#566244', accent: '#C8B07C', huid: ['#F2BE90', '#E3AE80', '#D49C70'][i % 3], snor: i % 2 ? '#4A2C22' : undefined }),
  // Londen 1858 (Great Stink): parlementsleden met hoge hoed, arts John Snow, ingenieur Bazalgette
  politicus: (i) => ({ hoed: 'cilinder', tuniek: ['#2F2F3A', '#3A3A44', '#2A3140', '#3B2F2F'][i % 4], accent: ['#8E2433', '#B8A050', '#5A6A4A', '#7A5A3A'][i % 4], huid: ['#F2BE90', '#E3AE80', '#F0C8A0', '#D49C70'][i % 4], snor: i % 2 ? '#5A4030' : undefined }),
  arts: () => ({ hoed: 'bloot', tuniek: '#6B4F3A', accent: '#E8E0D0', huid: '#F2BE90' }),
  ingenieur: () => ({ hoed: 'cilinder', tuniek: '#4A5A6A', accent: '#C9A25A', huid: '#E3AE80', snor: '#3A2A22' }),
  // Florida/Houston 1969 (Apollo-enveloppen): astronauten in witte pakken met communicatiekap, gezin, verzekeraar, postbeambte, veilingmeester
  astronaut: (i) => ({ hoed: 'snoopy', tuniek: '#F4F8FA', accent: '#C8A878', huid: ['#F2BE90', '#E3AE80', '#F0C8A0'][i % 3] }),
  vrouw: (i) => ({ hoed: 'bloot', tuniek: ['#C4658A', '#5C8FB8', '#8A6AB0'][i % 3], accent: '#F2E6C8', huid: ['#F2BE90', '#F0C8A0'][i % 2] }),
  verzekeraar: () => ({ hoed: 'bloot', tuniek: '#4A5260', accent: '#8E2433', huid: '#F0BC90', snor: '#3A2A22' }),
  postbeambte: () => ({ hoed: 'platpet', tuniek: '#3F5C8A', accent: '#2F4A78', huid: '#E3AE80', snor: '#4A2C22' }),
  veilingmeester: () => ({ hoed: 'bloot', tuniek: '#6B3A3A', accent: '#E3B13F', huid: '#F2BE90', snor: '#5A4030' }),
  // Constantinopel 1453 (Schepen)
  wacht: () => ({ hoed: 'helm', tuniek: '#7A3E8E', accent: '#C43A31' }),
  kapitein: () => ({ hoed: 'tulband', tuniek: '#2F8C82', accent: '#C43A31', snor: '#2A1A18', huid: '#E9B486' }),
  sultan: () => ({ hoed: 'tulband', tuniek: '#B8352F', accent: '#8E2433', mantel: '#244E8C', baard: '#5A2E1E', huid: '#F0BD90' }),
  keizer: () => ({ hoed: 'kroon', tuniek: '#7A2E8E', accent: '#F2BD3F', mantel: '#B8352F', baard: '#8A6244' }),
  // Sovjet-onderzeeër B-59 (Cubacrisis 1962) + Amerikaanse jagers
  sovmatroos: (i) => ({ hoed: 'platpet', tuniek: ['#2B3F6B', '#33487A', '#26385F'][i % 3], accent: '#C9352E', huid: ['#F0BC90', '#E3AE80', '#D49C70'][i % 3], snor: i % 2 ? '#4A2C22' : undefined }),
  sovkapitein: () => ({ hoed: 'schirm', tuniek: '#2B3F6B', accent: '#D9A93B', huid: '#F0BC90', snor: '#3A2A22', brauw: -1 }),
  sovcommissaris: () => ({ hoed: 'schirm', tuniek: '#3A4A5E', accent: '#C9352E', huid: '#E3AE80', snor: '#4A2C22' }),
  // Titanic 1912: uitkijk met wollen muts, scheepsofficier
  uitkijk: () => ({ hoed: 'muts', tuniek: '#2E3F66', accent: '#27397A', mutsRand: '#1A2658', huid: '#F0BC90' }),
  // mens-variant van de uitkijk (trial 4/5): bruine wollen muts, bruine jas
  uitkijkM: () => ({ hoed: 'muts', tuniek: '#5E4838', accent: '#7A5A3A', mutsRand: '#5A4230', huid: '#F0BC90', snor: '#6A4A32' }),
  zeeofficier: () => ({ hoed: 'schirm', tuniek: '#1F2D4A', accent: '#D9A93B', huid: '#F0BC90', snor: '#4A2C22' }),
  amerikaan: (i) => ({ hoed: 'platpet', tuniek: '#F2F4F6', accent: '#2B3F6B', huid: ['#F2BE90', '#E3AE80', '#D49C70'][i % 3] }),
};

// ---------- acties: een naam die per frame een stuk pose teruggeeft ----------
export type ActieOpt = Record<string, any>;
export type Uitkomst = Partial<Pose> & { rol?: number };
export type ActieFn = (f: number, n: number, o: ActieOpt) => Uitkomst;
const ph = (o: ActieOpt) => o.fase ?? 0;
export const ACTIES: Record<string, ActieFn> = {
  /** rustig staan: zacht wiegen en af en toe knipperen */
  staan: (f, _n, o) => ({ mond: o.mond ?? 'recht', ogen: knip(f, 60, ph(o) * 17) * (o.ogen ?? 1), brauw: o.brauw ?? 0, kantel: sw(f, 40, 0.02, ph(o)) }),
  /** moe/bedrukt kijken */
  somber: (f, _n, o) => ({ mond: 'recht', ogen: knip(f, 50, 10 + ph(o) * 9) * 0.7, brauw: 0.6, kantel: sw(f, 40, 0.02, ph(o)) }),
  schrik: (f) => ({ mond: 'oh', ogen: 1.3, brauw: 1, zweet: true, kantel: sw(f, 5, 0.04) }),
  bezorgd: (f, _n, o) => ({ mond: 'oh', ogen: 1, brauw: 0.9, kantel: sw(f, 30, 0.04, ph(o)) }),
  brul: (f) => ({ mond: 'gil', ogen: 1.05, brauw: -1.3, wijs: true, armR: [170, -250 + Math.sin(f * 1.1) * 14], kantel: sw(f, 6, 0.03) }),
  wijs: (f) => ({ mond: 'recht', brauw: -0.7, wijs: true, armR: [170, -250 + Math.sin(f * 0.5) * 10] }),
  lach: (f, _n, o) => ({ mond: 'lach', ogen: 0.9, brauw: -0.4, kantel: sw(f, 40, 0.02, ph(o)) }),
  grijns: (f) => ({ mond: 'grijns', ogen: 1, brauw: 0.6, kantel: sw(f, 12, 0.04) }),
  /** loopt: pas dan `stap` mee, richting via pos {van,naar} */
  loopt: (f, _n, o) => ({ stap: f * 0.5 * (o.snel ?? 1) + ph(o), kantel: sw(f, 16, 0.05, ph(o)), mond: o.mond ?? 'lach', ogen: 1, brauw: o.brauw ?? -0.4 }),
  /** strompelt met bleke voeten */
  strompel: (f, _n, o) => ({ stap: f * 0.3 + ph(o), kantel: sw(f, 20, 0.06, ph(o)), voet: 'bleek', mond: 'recht', ogen: 0.75, brauw: 0.6 }),
  /** rilt van de kou, armen om zich heen */
  rilt: (f) => ({ mond: 'gil', ogen: 0.9, brauw: 0.9, kantel: sw(f, 3, 0.04), zweet: true, armL: [-60, -200], armR: [60, -200] }),
  /** zwaait trots met de rechterarm omhoog (met voorwerp: pose.prop) */
  toon: (f, _n, o) => ({ mond: o.mond ?? 'lach', ogen: 1, brauw: -0.4, armR: [140, -330 + sw(f, o.per ?? 20, o.amp ?? 30)], kantel: sw(f, 40, 0.02) }),
  /** zit op een kist met blote voeten */
  zit: (f) => ({ voet: 'bloot', mond: 'lach', ogen: 0.4, brauw: 0.3, stap: 1.3, kantel: sw(f, 6, 0.05) }),
  /** bukt en wrijft een voet */
  wrijf: (f) => ({ mond: 'lach', ogen: 0.8, kantel: 0.1, kijk: [0.8, 0.3], armL: [235 + Math.sin(f * 0.8) * 25, -300], armR: [275 - Math.sin(f * 0.8) * 25, -335] }),
  /** knijpt zijn neus dicht en walgt */
  walg: (f) => ({ mond: 'gil', ogen: 0, brauw: 1, armR: [30, -440], kantel: sw(f, 5, 0.05) }),
  /** wordt flauw en valt om (rol loopt op in de eerste 0,7 s) */
  flauw: (f) => { const v = Math.min(1, f / 22); const z = v * v * (3 - 2 * v); return { mond: z > 0.3 ? 'oh' : 'recht', ogen: z > 0.4 ? 0 : 1, brauw: 0.6, rol: z * 1.35, stap: f < 6 ? f * 0.5 : undefined }; },
  /** trekt aan een touw (naar links; zet spiegel: true om naar rechts te trekken) */
  trek: (f, _n, o) => ({ stap: f * 0.34 * (o.snel ?? 1) + ph(o), kantel: 0.22 + sw(f, 14, 0.03, ph(o)), armL: [-70, -226], armR: [-128, -240], kijk: [0.9, 0.2], mond: o.mond ?? 'gil', ogen: 0.8, brauw: o.brauw ?? -0.9, zweet: o.zweet ?? false }),
  /** giet water uit een emmer (emmer in de rechterhand, vooruit gestrekt) */
  giet: (f, _n, o) => ({ emmer: true, armR: [190, -250 + sw(f, o.per ?? 16, 12)], mond: 'lach', ogen: 1, brauw: -0.3, kantel: 0.06 + sw(f, 30, 0.02) }),
  /** breit */
  brei: (f, _n, o) => ({ mond: 'lach', ogen: knip(f, 90, ph(o) * 30), brauw: 0.3, prop: 'breien', armR: [60, -140 + sw(f, o.per ?? 10, o.amp ?? 18, ph(o))], kantel: sw(f, 60, 0.03, ph(o)) }),
  /** wijst met de linkerhand omhoog naar een bord */
  naarBord: (f, _n, o) => ({ mond: 'lach', brauw: -0.2, kijk: [-0.7, 0], armL: [-210, -330 - (o.druk ? Math.sin(f * 0.6) * 20 : 0)], kantel: sw(f, 36, 0.02) }),
};

// ---------- D-Day (Phoxy): handelingen die bij de zin passen ----------
const D = {
  /** schouders ophalen: beide armen zijwaarts, handen open */
  schouders: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ mond: 'oh', ogen: 1, brauw: 0.9, hoofd: 0.14 + sw(f, 40, 0.03), armL: [-218, -238 + sw(f, 30, 14, ph(o))], armR: [218, -238 + sw(f, 30, 14, ph(o) + 1)], kantel: sw(f, 36, 0.025) }),
  /** handen op de oren, ogen dicht (knal) */
  oren: (f: number): Uitkomst => ({ mond: 'recht', ogen: 0.3, brauw: 1.2, hoofd: sw(f, 3, 0.05), armL: [-152, -612], armR: [152, -612], kantel: sw(f, 3, 0.04) }),
  /** sluipt gebukt vooruit (richting via spiegel en pos) */
  sluip: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ stap: f * 0.32 + ph(o), kantel: 0.36 + sw(f, 20, 0.03), hoofd: -0.1, mond: 'recht', ogen: 0.9, brauw: 0.5, kijk: [0.9, 0.1], armL: [-70, -130], armR: [96, -118 + sw(f, 20, 10)] }),
  /** salueert (hand aan de baret) */
  groet: (f: number): Uitkomst => ({ mond: 'recht', ogen: 1, brauw: -0.2, armR: [92, -592], kantel: sw(f, 60, 0.012) }),
  /** hand voor het gezicht (facepalm) */
  facepalm: (f: number): Uitkomst => ({ mond: 'recht', ogen: 0.08, brauw: 0.6, armR: [22, -505 + sw(f, 26, 9)], hoofd: 0.1 + sw(f, 20, 0.06), kantel: sw(f, 30, 0.035) }),
  /** hangt aan een parachute (handen aan de lijnen, benen bungelen) */
  hangt: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ stap: Math.sin(f / 14 + ph(o)) * 0.5, kantel: sw(f, 52, 0.05, ph(o)), mond: o.mond ?? 'lach', ogen: 1, brauw: 0.2, kijk: [0, -0.5], armL: [-(o.dx ?? 190), -565], armR: [o.dx ?? 190, -565] }),
  /** vangt iets dat naar beneden valt */
  vang: (f: number): Uitkomst => ({ mond: 'oh', ogen: 1.25, brauw: 0.8, kijk: [0, -0.95], hoofd: -0.08, armL: [-150, -690 + sw(f, 10, 14)], armR: [150, -690 + sw(f, 10, 14, 1)], kantel: sw(f, 16, 0.03) }),
  /** stopt een handvol stro in de zak */
  vul: (f: number): Uitkomst => ({ prop: 'stro', mond: 'lach', ogen: 1, brauw: -0.2, kijk: [0.8, 0.3], armR: [210, -420 + Math.abs(sw(f, 24, 70))], kantel: sw(f, 30, 0.03) }),
  /** wijst met de meetlint-haspel naar de maatlat */
  meet: (f: number): Uitkomst => ({ prop: 'meetlint', mond: 'lach', ogen: 1, brauw: -0.5, kijk: [0.8, 0], armR: [150, -300 + sw(f, 36, 14)], kantel: sw(f, 44, 0.025) }),
  /** kaart omhoog, andere arm wijst naar zee */
  kaartlees: (f: number): Uitkomst => ({ prop: 'kaart', mond: 'recht', ogen: 1, brauw: 0.3, kijk: [-0.6, 0], armR: [84, -215], armL: [-196, -330 + sw(f, 26, 20)], kantel: sw(f, 44, 0.02) }),
  /** kijkt door een verrekijker */
  verrek: (f: number): Uitkomst => ({ prop: 'verrekijker', mond: 'recht', ogen: 1, brauw: 0.2, kijk: [-0.8, 0], armR: [26, -470], armL: [-26, -470], kantel: sw(f, 50, 0.02) }),
  /** houdt een bundel knalstokjes omhoog */
  stokjes: (f: number): Uitkomst => ({ prop: 'stokjes', mond: 'grijns', ogen: 1, brauw: -0.4, kijk: [0.7, 0.1], armR: [150, -235 + sw(f, 18, 12)], kantel: sw(f, 40, 0.025) }),
  /** steekt iets aan met een aansteker (gebukt) */
  vuur: (f: number): Uitkomst => ({ prop: 'aansteker', mond: 'grijns', ogen: 0.8, brauw: 0.3, kijk: [0.8, 0.7], armR: [150, -140], kantel: 0.14 + sw(f, 30, 0.02), hoofd: 0.08 }),
  /** kijkt tevreden op een zakhorloge */
  horloge: (f: number): Uitkomst => ({ prop: 'horloge', mond: 'lach', ogen: 0.7, brauw: -0.4, kijk: [0, 0.9], hoofd: 0.1, armR: [70, -250 + sw(f, 40, 6)], kantel: sw(f, 50, 0.015) }),
  /** drinkt thee (even kijkend in de camera) */
  thee: (f: number): Uitkomst => ({ prop: 'thee', mond: 'lach', ogen: 0.7, brauw: -0.3, armR: [60, -300 + sw(f, 40, 10)], kantel: sw(f, 50, 0.02) }),
  /** toont een grammofoonplaat */
  plaat: (f: number): Uitkomst => ({ prop: 'plaat', mond: 'lach', ogen: 1, brauw: -0.4, armR: [218, -205 + sw(f, 24, 10)], kantel: sw(f, 36, 0.025) }),
  /** pet af, hoofd gebogen (respect) */
  eerbied: (f: number): Uitkomst => ({ hoedAf: true, prop: 'baret', mond: 'recht', ogen: 0.5, brauw: 0.9, hoofd: 0.2, armR: [124, -215], kantel: sw(f, 70, 0.012) }),
  /** zwaait */
  zwaai: (f: number): Uitkomst => ({ mond: 'lach', ogen: 0.9, brauw: -0.3, armL: [-150 + sw(f, 14, 54), -450], kantel: sw(f, 40, 0.02) }),
  /** vinger voor de mond: sst */
  sst: (f: number): Uitkomst => ({ wijs: true, mond: 'grijns', ogen: 1, brauw: -0.5, kijk: [-0.9, 0], armR: [30, -348], kantel: sw(f, 46, 0.02) }),
  /** handen als toeter voor de mond */
  toeter: (f: number): Uitkomst => ({ mond: 'gil', ogen: 1, brauw: -0.8, armL: [-62, -395], armR: [62, -395], kantel: sw(f, 7, 0.03) }),
  /** juicht: armen in een V omhoog (buiten de oren), mond open */
  juich: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ mond: 'gil', ogen: 0.7, brauw: -0.9, armL: [-250, -520 + sw(f, 10, 22, ph(o))], armR: [250, -520 + sw(f, 10, 22, ph(o) + 1.5)], kantel: sw(f, 12, 0.05, ph(o)) }),
  /** opgeheven armen, handpalmen omhoog, hoofd omhoog (ritueel), buiten de oren */
  bidt: (f: number): Uitkomst => ({ mond: 'recht', ogen: 0.8, brauw: -0.2, hoofd: -0.1, armL: [-240, -420 + sw(f, 50, 14)], armR: [240, -420 + sw(f, 50, 14, 1)], kantel: sw(f, 70, 0.012) }),
  /** zwaait breed met de linkerarm, hand onder en naast het oor */
  zwaaiBreed: (f: number): Uitkomst => ({ mond: 'lach', ogen: 0.9, brauw: -0.3, armL: [-230 + sw(f, 14, 40), -400], kantel: sw(f, 40, 0.02) }),
};
Object.assign(ACTIES, D);

// ---------- Apollo-enveloppen (Phoxy): schrijven, stempelen, hameren ----------
const E = {
  /** zet een handtekening met een vulpen (hoofd gebogen, pen schrijft heen en weer) */
  teken: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ prop: 'pen', mond: 'recht', ogen: 0.7, brauw: 0.2, hoofd: 0.12, kijk: [0.5, 0.7], armR: [124 + sw(f, o.per ?? 7, 16), -205 + sw(f, o.per ?? 7, 10, 1)], kantel: 0.06 + sw(f, 40, 0.01) }),
  /** houdt een getekende envelop omhoog */
  enveloptoon: (f: number): Uitkomst => ({ prop: 'envelop', mond: 'lach', ogen: 1, brauw: -0.3, armR: [132, -250 + sw(f, 36, 10)], kantel: sw(f, 40, 0.02) }),
  /** drukt een stempel op papier (op en neer) */
  stempelt: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ prop: 'stempel', mond: 'grijns', ogen: 1, brauw: -0.3, hoofd: 0.08, armR: [140, -250 + Math.abs(sw(f, o.per ?? 36, 70))], kantel: sw(f, 60, 0.012) }),
  /** slaat met een hamer (veiling) */
  hamert: (f: number): Uitkomst => ({ prop: 'hamer', mond: 'gil', ogen: 1, brauw: -0.8, armR: [215, -400 + Math.abs(sw(f, 40, 100))], kantel: sw(f, 30, 0.03) }),
  /** wijst nee met een zwaaiende vinger en fronst */
  nee: (f: number): Uitkomst => ({ wijs: true, mond: 'recht', ogen: 0.9, brauw: -1, hoofd: sw(f, 10, 0.05), armR: [96 + sw(f, 10, 34), -430], kantel: sw(f, 12, 0.03) }),
  /** kijkt omhoog naar iets groots (raket) */
  omhoog: (f: number): Uitkomst => ({ mond: 'oh', ogen: 1.1, brauw: 0.4, kijk: [0, -0.95], hoofd: -0.1, kantel: sw(f, 44, 0.015) }),
};
Object.assign(ACTIES, E);

// ---------- Titanic-uitkijk: de bel luiden, alarm roepen ----------
const T = {
  /** trekt aan het belkoord: arm op en neer, mond open */
  bellen: (f: number, _n: number, o: ActieOpt): Uitkomst => ({ mond: 'gil', ogen: 1.15, brauw: 0.9, kijk: [-0.9, 0], armR: [150, -560 + Math.abs(sw(f, o.per ?? 9, 120))], kantel: sw(f, o.per ?? 9, 0.05) }),
  /** hand boven de ogen, tuurt in het donker */
  tuur: (f: number): Uitkomst => ({ mond: 'recht', ogen: 1.1, brauw: 0.5, kijk: [-0.9, 0], armR: [60, -520 + sw(f, 50, 8)], kantel: sw(f, 44, 0.015) }),
  /** staat verstijfd, handen open langs het lijf (leeg) */
  leeg: (f: number): Uitkomst => ({ mond: 'recht', ogen: 1, brauw: 0.6, kijk: [-0.8, 0], armL: [-170, -160 + sw(f, 40, 8)], armR: [170, -160 + sw(f, 40, 8, 1)], kantel: sw(f, 50, 0.015) }),
};
Object.assign(ACTIES, T);

export const PROPS = ['laars', 'sok', 'blik', 'deksel', 'damp', 'druppel', 'ster', 'zon', 'wolk', 'kruis', 'vlam', 'glas', 'raam', 'bord', 'doos', 'paal', 'slede', 'beeld', 'golf', 'plons', 'pyramide', 'schildering', 'bak', 'strozak', 'vliegtuig', 'maan', 'flits', 'luidspreker', 'telefoon', 'tank', 'schip', 'gordijn', 'parlement', 'pomp', 'riool', 'stank', 'roeiboot', 'raamwand', 'maatlat', 'stankwolk', 'brug', 'lantaarn', 'kade', 'raket', 'lanceerplatform', 'uitlaat', 'envelop', 'stapel', 'poststempel', 'afstempel', 'kalender', 'capsule', 'vliegdekschip', 'vitrine', 'rekening', 'torpedo', 'torpedobuis', 'buizen', 'meter', 'noodlamp', 'duikboot', 'dieptebom', 'bel', 'kastje', 'sleutel', 'titanic', 'telegram', 'schuim'] as const;
export const SETTINGS = ['greppel', 'kamer', 'buiten', 'heuvel', 'zee', 'vlak', 'v1', 'woestijn', 'normandie', 'theems', 'berg', 'kraaiennest'] as const;
export const OVERLAYS = ['tint', 'sneeuw', 'badge', 'gloed', 'kaartje', 'kracht'] as const;
export const ITEMS = ['tekst', 'stempel', 'voet', 'sok', 'laars', 'klok', 'brief', 'pakket', 'trein', 'kaart', 'grond'] as const;
export const MUZIEK: Record<string, { bestand: string; vol: number }> = {
  komisch: { bestand: 'muziek-lg-komisch', vol: 0.26 },
  zorg: { bestand: 'muziek-lg-zorg', vol: 0.3 },
  teder: { bestand: 'muziek-lg-teder', vol: 0.3 },
  ballon: { bestand: 'muziek-ballon', vol: 0.27 },
  finale: { bestand: 'muziek-finale', vol: 0.27 },
  parijs: { bestand: 'muziek-parijs', vol: 0.27 },
  schepen: { bestand: 'muziek-schepen', vol: 0.27 },
  mars: { bestand: 'muziek-mars', vol: 0.29 },
  treur: { bestand: 'muziek-treur', vol: 0.26 },
};
