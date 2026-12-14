# Maakt werk/video.json voor 37-phoxy-onderzeeer (stem staat in stem.mp3 + stem.json, 1 regel per zin).
import os, sys
sys.path.insert(0, 'G:/History App/marketing/remotion/scripts/toon')
from bouwhulp import *
HIER = os.path.dirname(os.path.abspath(__file__))
zinnen = zinnen_uit(os.path.join(HIER, 'tekst.txt'), {14: 0.5})
B = Bouw(); S = B.S

SUB = {'type': 'kamer', 'kleur': '#6E7C86', 'vloer': '#4A545C', 'plint': '#3E484F'}
DIEP = {'type': 'kamer', 'kleur': '#1B4F8F', 'vloer': '#173F73', 'plint': '#173F73'}
KAM = {'type': 'kamer', 'kleur': '#E8D8B8'}
ZEE = {'type': 'zee'}
ZEEA = {'type': 'zee', 'avond': True}
ROOD = tint('#FF8070', 0.38)
def sub_props(lamp=True, buis=True, luik=True, torp=True):
    p = []
    if luik: p.append(pr('torpedobuis', [-3.5, 0, -2.9], 3.2))
    if buis: p.append(pr('buizen', [3.5, 1.0, -2.9], 2.6))
    if torp: p.append(pr('torpedo', [0.0, 0.5, -2.9], 1.5))
    if lamp: p.append(pr('noodlamp', [-1.5, 3.4, -2.85], 1.1))
    return p
KAP = lambda i, pos, h=2.5, a='staan', **k: P('sovkapitein', i, pos, h, a, **k)
COM = lambda i, pos, h=2.4, a='staan', **k: P('sovcommissaris', i, pos, h, a, **k)
MAT = lambda i, pos, h=2.3, a='staan', **k: P('sovmatroos', i, pos, h, a, **k)
FOX = lambda pos, h=2.5, a='staan', **k: VOS('sovmatroos', 0, pos, h, a, **k)       # Phoxy als matroos
ARK = lambda pos, h=2.5, a='staan', **k: VOS('sovcommissaris', 5, pos, h, a, **k)   # Phoxy als Arkhipov
CAMHOOK = C(cam([0.1, 1.3, 7.8], [0.0, 1.5, 0], 46), cam([0.15, 1.3, 7.2], [0.0, 1.5, 0], 46))

# --- hook ---
S('s01', None, 'zorg', SUB, CAMHOOK,
  [KAP(0, [-1.9, 0.5], 2.5, 'brul'), COM(0, [1.9, 0.5], 2.4, 'brul', spiegel=True), ARK([0.0, 0.9], 2.5, 'bezorgd', fasen=[{'vanaf': 2.6, 'actie': 'nee'}])],
  sub_props(), [ROOD, badge('2 YES. 1 NO.', van=0, top=330, fs=124)],
  [sfx('t:dreun', 0.0, 0.3), sfx('bel-kort', 0.25, 0.25), sfx('t:metaal', 1.2, 0.25)])
S('s02', ('z1', 8), 'zorg', SUB, C(cam([0.0, 1.5, 6.0], [0.0, 1.6, 0], 42), cam([0.0, 1.5, 5.6], [0.0, 1.6, 0], 42)),
  [KAP(0, [-1.2, 0.5], 2.6, 'brul'), COM(0, [1.3, 0.5], 2.5, 'brul', spiegel=True)],
  [pr('torpedo', [0.0, 0.3, -2.9], 1.4), pr('noodlamp', [0.0, 3.3, -2.85], 1.1)], [ROOD, badge('FIRE!', van=0, top=330, fs=230)],
  [sfx('gil', 0.2, 0.2), sfx('t:metaal', 0.9, 0.3)])
S('s03', ('z1', 12), 'zorg', SUB, C(cam([0.0, 1.4, 5.0], [0.0, 1.5, 0], 42), cam([0.0, 1.4, 4.5], [0.0, 1.5, 0], 42)),
  [ARK([0.0, 0.5], 2.8, 'nee')],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [-1.9, 3.3, -2.85], 1.1)], [ROOD, badge('NO.', van=0, top=330, fs=300)],
  [sfx('t:dreun', 0.0, 0.3), sfx('klap', 0.15, 0.3)])
S('s04', ('z2', 0), 'zorg', SUB, C(cam([0.0, 1.4, 8.4], [0.0, 1.3, 0], 44), cam([0.2, 1.4, 7.8], [0.1, 1.3, 0], 44)),
  [ARK([0.0, 0.8], 2.5, 'schouders')], sub_props(torp=False), [ROOD, badge('REPORTEDLY', van=0, top=330, fs=124)],
  [sfx('snuif', 0.2, 0.2), sfx('t:dreun', 0.0, 0.25)])

# --- onderwater ---
S('s05', ('z3', 0), 'zorg', DIEP, C(cam([0.0, 1.4, 8.0], [0.0, 1.2, 0], 44), cam([0.0, 1.4, 6.6], [0.0, 1.2, 0], 44)),
  [], [pr('duikboot', [0.0, 0.4, -1.5], 2.2),
       pr('druppel', [-2.4, 0.2, 1.0], 0.35, anim='stijg', herhaal=6, sterkte=3.5, kleur='#BEE6FF'),
       pr('druppel', [2.6, 0.1, 0.6], 0.3, anim='stijg', herhaal=5, sterkte=3.8, kleur='#BEE6FF')],
  [badge('OCT 1962', van=0, top=330, fs=140), tint('#6FA8E8', 0.25)],
  [sfx('w:zee', 0.0, 0.3), sfx('druppel', 0.4, 0.2), sfx('t:dreun', 0.2, 0.2)])
S('s06', ('z3', 7), 'zorg', SUB, C(cam([0.0, 1.5, 8.2], [0.0, 1.3, 0], 44), cam([0.2, 1.5, 7.6], [0.1, 1.3, 0], 44)),
  [FOX({'van': [-2.4, 1.0], 'naar': [0.6, 1.0]}, 2.5, 'loopt', pose={'mond': 'recht', 'brauw': 0.5})],
  sub_props(torp=False), [ROOD, badge('B-59', van=0, top=330, fs=220)],
  [sfx('t:metaal', 0.2, 0.2), sfx('t:metaal', 0.7, 0.2), sfx('t:metaal', 1.2, 0.2), sfx('t:dreun', 0.0, 0.25)])

# --- de omstandigheden ---
S('s07', ('z4', 0), 'zorg', SUB, C(cam([0.0, 1.4, 7.0], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 6.5], [0.0, 1.4, 0], 44)),
  [FOX([-0.9, 0.7], 2.6, 'schrik')],
  [pr('meter', [1.6, 0.8, 0.0], 1.7, titel='heet'), pr('buizen', [-0.2, 1.0, -2.9], 2.6), pr('damp', [1.7, 2.8, -0.5], 0.7, anim='stijg', herhaal=3, sterkte=1.2)],
  [tint('#FFA040', 0.4), gloed('rgba(255,120,40,.35)', 0.8)], [sfx('w:vuur', 0.0, 0.15), sfx('gas', 0.5, 0.2), sfx('tel', 1.0, 0.15)])
S('s08', ('z4', 2), 'zorg', SUB, C(cam([0.0, 1.4, 6.6], [0.0, 1.5, 0], 44), cam([0.1, 1.4, 6.1], [0.0, 1.5, 0], 44)),
  [FOX([-0.4, 0.6], 2.7, 'walg')],
  [pr('stank', [1.3, 0.2, 0.2], 1.9, anim='stijg', herhaal=3, sterkte=0.9), pr('stank', [-1.7, 0.2, 0.0], 1.6, anim='stijg', herhaal=2, sterkte=0.9), pr('buizen', [0.0, 1.0, -2.9], 2.6)],
  [tint('#B8D080', 0.3)], [sfx('stank', 0.1, 0.35), sfx('snuif', 0.9, 0.25), sfx('gas', 1.4, 0.2)])
S('s09', ('z4', 6), 'zorg', SUB, C(cam([0.0, 1.3, 7.4], [0.0, 1.0, 0], 44), cam([0.1, 1.3, 7.0], [0.0, 1.0, 0], 44)),
  [MAT(0, [-1.6, 0.8], 2.3, 'flauw'), MAT(1, [1.5, 0.7], 2.3, 'flauw', spiegel=True), FOX([0.0, 0.2], 2.4, 'bezorgd')],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [0.0, 3.3, -2.85], 1.1)], [ROOD],
  [sfx('uitglij', 0.2, 0.3), sfx('klap', 0.9, 0.35), sfx('maag', 1.4, 0.2)])
S('s10', ('z5', 0), 'zorg', SUB, C(cam([0.0, 1.4, 7.4], [0.0, 1.3, 0], 44), cam([0.1, 1.4, 6.8], [0.0, 1.3, 0], 44)),
  [FOX([-0.9, 0.7], 2.5, 'bezorgd', fasen=[{'vanaf': 2.4, 'actie': 'schrik'}])],
  [pr('luidspreker', [1.4, 0.9, -0.3], 1.8, anim='puls'), pr('buizen', [0.0, 1.0, -2.9], 2.6)],
  [ROOD, badge('WAR?', vanOp='z5.11', top=330, fs=260)], [sfx('krabbel', 0.2, 0.5), sfx('krabbel', 1.0, 0.5), sfx('t:dreun', 0.0, 0.2), sfx('fout', 2.8, 0.2)])

# --- de dieptebommen ---
S('s11', ('z6', 0), 'zorg', SUB, C(cam([0.0, 1.4, 6.8], [0.0, 1.3, 0], 44), cam([0.4, 1.2, 6.0], [0.0, 1.3, 0], 44), 'land'),
  [MAT(0, [-1.4, 0.8], 2.4, 'schrik'), FOX([0.0, 0.5], 2.6, 'schrik'), MAT(1, [1.5, 0.8], 2.4, 'schrik', spiegel=True)],
  [pr('flits', [-2.2, 2.4, -2.5], 1.6, anim='puls'), pr('flits', [2.4, 1.6, -2.5], 1.3, anim='puls'), pr('buizen', [0.0, 1.0, -2.9], 2.6)],
  [ROOD], [sfx('knal', 0.1, 0.45), sfx('t:metaal', 0.3, 0.35), sfx('knal', 1.2, 0.35), sfx('crash', 1.9, 0.2)])
S('s12', ('z6', 5), 'zorg', ZEE, C(cam([0.0, 2.2, 10.5], [0.0, 1.0, -6], 44), cam([0.0, 2.0, 9.5], [0.0, 1.0, -6], 44)),
  [], [pr('schip', [-3.2, -0.1, -7], 2.6), pr('schip', [3.8, -0.1, -13], 2.2),
       pr('dieptebom', [-0.6, 4.6, -3], 0.8, anim='val', herhaal=3, sterkte=4.2), pr('plons', [0.4, 0, -3.0], 1.4, anim='puls')],
  [badge('DEPTH CHARGES', van=0, top=330, fs=108)], [sfx('w:zee', 0.0, 0.25), sfx('plons', 0.3, 0.4), sfx('plons', 1.1, 0.35), sfx('knal', 1.6, 0.25)])
S('s13', ('z7', 0), 'zorg', ZEE, C(cam([0.0, 1.5, 7.8], [0.0, 1.4, 0], 44), cam([0.1, 1.5, 7.2], [0.0, 1.4, 0], 44)),
  [P('amerikaan', 0, [-1.4, 0.5, 2.2], 2.3, 'lach'), P('amerikaan', 1, [1.5, 0.5, 2.2], 2.3, 'lach', spiegel=True)],
  [pr('doos', [0.0, 0.1, 2.2], 0, kleur='#8A949D', schaal=[5.6, 0.36, 2.4]), pr('dieptebom', [0.0, 0.3, 2.2], 1.7, anim='puls')],
  [badge('PRACTICE', van=0, top=330, fs=170)], [sfx('w:zee', 0.0, 0.2), sfx('giechel', 0.8, 0.12), sfx('t:metaal', 1.4, 0.2)])
S('s14', ('z7', 4), 'zorg', SUB, C(cam([0.0, 1.4, 7.0], [0.0, 1.3, 0], 44), cam([0.1, 1.4, 6.5], [0.0, 1.3, 0], 44)),
  [MAT(0, [-1.6, 0.7], 2.3, 'schrik'), FOX([0.0, 0.9], 2.6, 'bezorgd'), MAT(1, [1.6, 0.7], 2.3, 'schrik', spiegel=True)],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [-1.8, 3.3, -2.85], 1.1)], [ROOD, badge('?', van=0, top=300, fs=420)],
  [sfx('t:dreun', 0.0, 0.25), sfx('snuif', 0.7, 0.2), sfx('knal', 1.6, 0.25)])

# --- de kapitein ---
S('s15', ('z8', 0), 'zorg', SUB, C(cam([0.0, 1.5, 5.4], [0.0, 1.6, 0], 42), cam([0.0, 1.5, 4.9], [0.0, 1.6, 0], 42)),
  [KAP(0, [0.0, 0.5], 2.9, 'somber')],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [1.8, 3.3, -2.85], 1.1)], [ROOD], [sfx('snuif', 0.3, 0.2), sfx('t:dreun', 0.0, 0.25)])
S('s16', ('z8', 5), 'zorg', SUB, C(cam([0.0, 1.5, 8.0], [0.0, 1.3, 0], 44), cam([0.1, 1.5, 7.4], [0.0, 1.3, 0], 44)),
  [KAP(0, [-1.6, 0.6], 2.6, 'wijs', spiegel=True), MAT(0, [1.7, 0.8], 2.3, 'staan')],
  [pr('torpedo', {'van': [2.2, 0.5, -2.8], 'naar': [-0.3, 0.5, -2.8]}, 1.5), pr('torpedobuis', [-3.5, 0, -2.9], 3.2)],
  [ROOD, badge('REPORTEDLY', van=0, top=330, fs=124)], [sfx('ketting', 0.2, 0.35), sfx('t:metaal', 1.4, 0.3), sfx('t:dreun', 0.0, 0.25)])
S('s17', ('z9', 0), 'zorg', SUB, C(cam([0.0, 1.5, 5.4], [0.0, 1.7, 0], 42), cam([0.0, 1.6, 4.8], [0.0, 1.7, 0], 42)),
  [KAP(0, [0.0, 0.5], 2.9, 'brul')],
  [pr('noodlamp', [-1.4, 3.3, -2.85], 1.1), pr('noodlamp', [1.4, 3.3, -2.85], 1.1), pr('buizen', [0.0, 1.0, -2.9], 2.6)],
  [tint('#FF6A5A', 0.5), gloed('rgba(255,40,30,.35)', 0.8)], [sfx('gil', 0.2, 0.15), sfx('bel-kort', 0.1, 0.3), sfx('t:metaal', 1.6, 0.25)])
S('s18', ('z10', 0), 'zorg', SUB, C(cam([0.8, 1.2, 6.4], [-0.9, 1.0, 0], 44), cam([0.4, 1.2, 5.4], [-1.0, 1.0, 0], 44)),
  [], [pr('torpedo', [0.0, 0.3, 0.0], 2.6)],
  [tint('#FF8070', 0.3), gloed('rgba(255,200,60,.3)', 0.7)], [sfx('t:dreun', 0.1, 0.4), sfx('w:glans', 0.5, 0.2)])

# --- drie officieren ---
S('s19', ('z11', 0), 'mars', SUB, C(cam([0.0, 1.4, 9.2], [0.0, 1.3, 0], 44), cam([0.2, 1.4, 8.6], [0.1, 1.3, 0], 44)),
  [KAP(0, [-1.9, 0.5], 2.4, 'staan'), COM(0, [1.9, 0.5], 2.4, 'staan', spiegel=True), ARK([0.0, 0.9], 2.4, 'staan')],
  sub_props(), [ROOD, badge('3 MUST AGREE', van=0, top=330, fs=118)], [sfx('t:dreun', 0.0, 0.25), sfx('klok-kort', 0.5, 0.2)])
S('s20', ('z12', 0), 'mars', SUB, C(cam([0.0, 1.5, 6.0], [0.0, 1.6, 0], 42), cam([0.0, 1.5, 5.5], [0.0, 1.6, 0], 42)),
  [KAP(0, [-1.2, 0.5], 2.6, 'grijns'), COM(0, [1.3, 0.5], 2.5, 'grijns', spiegel=True)],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [0.0, 3.3, -2.85], 1.1)],
  [ROOD, badge('YES', van=0, top=300, fs=200, ), badge('YES', vanOp='z12.4', top=540, fs=200)],
  [sfx('klap', 0.3, 0.3), sfx('klap', 2.0, 0.3)])
S('s21', ('z13', 0), 'mars', SUB, C(cam([0.0, 1.4, 7.4], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 6.8], [0.0, 1.4, 0], 44)),
  [ARK([0.0, 0.7], 2.7, 'staan')], sub_props(torp=False),
  [ROOD, badge('ARKHIPOV', vanOp='z13.3', top=330, fs=150)], [sfx('t:dreun', 0.0, 0.25), sfx('klok-kort', 0.6, 0.2)])
S('s22', ('z14', 0), 'mars', SUB, C(cam([0.0, 1.4, 5.8], [0.0, 1.5, 0], 42), cam([0.0, 1.4, 4.4], [0.0, 1.5, 0], 42), 'land'),
  [ARK([0.0, 0.5], 2.9, 'nee')],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [-1.9, 3.3, -2.85], 1.1)], [tint('#FF8070', 0.3), badge('NO.', van=0, top=330, fs=340)],
  [sfx('klap', 0.1, 0.4), sfx('t:dreun', 0.0, 0.3)])
S('s23', ('z15', 0), 'zorg', SUB, C(cam([0.0, 1.4, 7.4], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 6.9], [0.0, 1.4, 0], 44)),
  [ARK([-1.0, 0.6], 2.5, 'brul'), KAP(0, [1.2, 0.6], 2.5, 'brul', spiegel=True)],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [0.0, 3.3, -2.85], 1.1)], [ROOD], [sfx('gil', 0.1, 0.15), sfx('t:metaal', 0.6, 0.25)])
S('s24', ('z15', 2), 'teder', SUB, C(cam([0.0, 1.4, 6.6], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 6.0], [0.0, 1.4, 0], 44)),
  [ARK([-1.0, 0.6], 2.5, 'staan', pose={'mond': 'lach'}), KAP(0, [1.2, 0.6], 2.5, 'somber', spiegel=True)],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6)], [tint('#FFC0A0', 0.2)], [sfx('snuif', 0.4, 0.25), sfx('t:dreun', 0.0, 0.2)])

# --- auftauchen, Moskou ---
S('s25', ('z16', 0), 'teder', ZEE, C(cam([0.0, 1.3, 9.0], [0.0, 1.0, -4], 44), cam([0.0, 1.5, 8.0], [0.0, 1.1, -4], 44)),
  [], [pr('duikboot', {'van': [0.0, -0.9, -3.5], 'naar': [0.0, -0.1, -3.5]}, 1.9), pr('schip', [-4.2, -0.1, -10], 2.2), pr('plons', [-2.2, 0, -3.0], 0.9, anim='puls')],
  [badge('B-59', van=0, top=330, fs=180)], [sfx('plons', 0.2, 0.35), sfx('w:zee', 0.0, 0.3), sfx('t:metaal', 1.2, 0.2), sfx('meeuw', 2.4, 0.12)])
S('s26', ('z17', 0), 'teder', KAM, C(cam([0.0, 1.5, 7.6], [0.0, 1.4, 0], 44), cam([0.1, 1.5, 7.0], [0.0, 1.4, 0], 44)),
  [], [pr('luidspreker', [-1.4, 0.9, 0.0], 1.8, anim='puls'), pr('kalender', [1.2, 0.0, 0.4], 3.2, kleur='OCTOBER', titel='28')],
  [], [sfx('krabbel', 0.2, 0.5), sfx('kaart', 1.2, 0.3)])

# --- historici ---
S('s27', ('z18', 0), 'zorg', KAM, C(cam([0.0, 1.5, 7.6], [0.0, 1.4, 0], 44), cam([0.1, 1.5, 7.0], [0.0, 1.4, 0], 44)),
  [P('onderzoeker', 0, [-1.5, 0.7], 2.4, 'wijs'), P('onderzoeker', 1, [1.5, 0.7], 2.4, 'schouders', spiegel=True)],
  [pr('bord', [0.0, 1.2, -2.8], 2.0, titel='B-59?', kleur='#2F4A3C')], [badge('DISPUTED', van=0, top=330, fs=150)],
  [sfx('klap', 0.4, 0.25), sfx('giechel', 1.8, 0.1)])
S('s28', ('z19', 0), 'zorg', SUB, C(cam([0.0, 1.4, 7.6], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 7.0], [0.0, 1.4, 0], 44)),
  [KAP(0, [-1.5, 0.6], 2.5, 'brul', fasen=[{'vanaf': 2.0, 'actie': 'somber'}]), FOX([1.3, 0.7], 2.5, 'schouders', spiegel=True)],
  [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [0.0, 3.3, -2.85], 1.1)], [ROOD, badge('ONE WITNESS', van=0, top=330, fs=124)],
  [sfx('gil', 0.2, 0.15), sfx('snuif', 2.2, 0.2)])
S('s29', ('z20', 0), 'zorg', SUB, C(cam([0.8, 1.2, 6.8], [-0.9, 1.0, 0], 44), cam([0.4, 1.2, 5.8], [-1.0, 1.0, 0], 44)),
  [], [pr('torpedo', [0.0, 0.3, 0.0], 2.6)], [tint('#FF8070', 0.3), gloed('rgba(255,200,60,.25)', 0.7)], [sfx('t:dreun', 0.1, 0.4), sfx('w:glans', 0.6, 0.2)])
S('s30', ('z20', 9), 'zorg', ZEE, C(cam([0.0, 1.5, 7.6], [0.0, 1.4, 0], 44), cam([0.1, 1.5, 7.0], [0.0, 1.4, 0], 44)),
  [P('amerikaan', 0, [-1.2, 0.5, 2.2], 2.3, {'naam': 'thee'}), P('amerikaan', 1, [1.3, 0.5, 2.2], 2.3, {'naam': 'thee'}, spiegel=True)],
  [pr('doos', [0.0, 0.1, 2.2], 0, kleur='#8A949D', schaal=[5.6, 0.36, 2.4]), pr('schip', [-1.0, -0.1, -9], 2.4)],
  [], [sfx('w:zee', 0.0, 0.25), sfx('meeuw', 0.8, 0.15), sfx('giechel', 1.6, 0.1)])

# --- debatvraag en CTA ---
S('s31', ('z21', 0), 'zorg', ZEEA, C(cam([0.0, 1.0, 7.6], [0.0, 2.0, 0], 46), cam([0.1, 1.2, 7.0], [0.0, 2.0, 0], 46)),
  [FOX([0.0, 0.6, 2.2], 2.6, 'wijs')], [pr('doos', [0.0, 0.1, 2.2], 0, kleur='#8A949D', schaal=[4.6, 0.36, 2.0]), pr('maan', [2.8, 6.0, -22], 11)],
  [badge('SAVED THE WORLD?', van=0, top=330, fs=92, ), tint('#B79AE0', 0.15)], [sfx('w:wind', 0.0, 0.2), sfx('w:zee', 0.0, 0.2)])
S('s32', ('z21', 7), 'zorg', SUB, C(cam([0.0, 1.4, 7.0], [0.0, 1.4, 0], 44), cam([0.1, 1.4, 6.5], [0.0, 1.4, 0], 44)),
  [ARK([0.0, 0.7], 2.6, 'schouders')], [pr('buizen', [0.0, 1.0, -2.9], 2.6), pr('noodlamp', [-1.9, 3.3, -2.85], 1.1)],
  [ROOD, badge('FACTS?', van=0, top=330, fs=240)], [sfx('snuif', 0.3, 0.2), sfx('t:dreun', 0.0, 0.2)])
S('s33', ('z22', 0), 'finale', SUB, CAMHOOK,
  [KAP(0, [-1.9, 0.5], 2.5, 'staan'), COM(0, [1.9, 0.5], 2.4, 'staan', spiegel=True), ARK([0.0, 0.9], 2.5, 'toon')],
  sub_props(), [tint('#FFC8B8', 0.2)], [sfx('t:dreun', 0.0, 0.25), sfx('popop', 0.5, 0.2)])

B.schrijf(os.path.join(HIER, 'video.json'),
  naam='phoxy-onderzeeer', titel='The Officer Who Said No on a Nuclear Submarine',
  stem={'model': 'eleven_v4', 'tempo': 1.13, 'maxpauze': 0.17, 'zinpauze': 0.15, 'importeer': {'mp3': 'stem.mp3', 'json': 'stem.json'}},
  accent="^(nuclear|torpedo|fire|no|yes|arkhipov|b-59|reportedly|hiroshima|three|world|facts|below|history|nobody|submarine|savitsky|sink|dispute|disputes|argue|moscow|missiles)$",
  omslag={'shot': 's03', 't': 0.9, 'regel1': '2 SAY FIRE', 'regel2': '1 SAYS NO', 'fs': 150},
  zinnen=zinnen, staart=1.0,
  controle={'hookObject': 'Atoomtorpedo (gele kernkop met stralingsteken) in de rode noodverlichting van B-59; twee officieren wijzen/brullen, Phoxy als derde officier zwaait nee; tekst "2 YES. 1 NO." in frame 0 (shot s01)',
            'eindSlaatTerug': 's33 (CTA): zelfde camera, torpedo, luik en drie officieren als s01, nu rustig; Phoxy steekt zijn hand op'},
  posten={'app': 'event cuban-missile-crisis (hoofdstuk 3, "Eyeball to Eyeball": B-59, Savitsky, Arkhipov)', 'feiten': [], 'slagingskans': 'zie posten.md'})
