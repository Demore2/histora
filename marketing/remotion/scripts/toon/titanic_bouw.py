"""Titanic-uitkijk set (14 dec 2026): bouwt werk/video.json voor één variant.
Gebruik (vanuit de videomap-werk): python titanic_bouw.py <held: phoxy|mens> <opening: A|B|C> <map>
 - held  : hoofdpersoon (Phoxy-vos of mens) in elke uitkijk-shot
 - opening: A (geen verrekijker) | B (de sleutel) | C (ijsberg vlakbij)
 - STIJL : kleurpalet/sfeer per held (nacht-blauw voor Phoxy, warm koper-schemer voor mens)
 - omslag: per opening eigen beeld + tekst
De romp (z3..z13, shots s05..) is gedeeld; alleen de hook-shots (s01..s04) hangen van de opening af."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bouwhulp import *
from titanic_tekst import zinnen

held, opening, MAP = sys.argv[1], sys.argv[2], sys.argv[3]
SUF = sys.argv[4] if len(sys.argv) > 4 else ''
LIED = len(sys.argv) > 5 and sys.argv[5] == 'lied'   # versie zonder stem met het lied Amour plastique   # bv. -v2 (naam van de master)
WERK = os.path.join(MAP, 'werk')
PHOXY = held == 'phoxy'

STIJL = {
 'phoxy': dict(avond=False, nacht=True, tint=tint('#7A93D8', 0.36), kamer=dict(type='kamer', kleur='#2A3550', vloer='#1B2338', plint='#141B2C'), hout='#6B4A2B', donker='#4A3320'),
 'mens':  dict(avond=False, nacht=True, tint=tint('#E8A862', 0.50), kamer=dict(type='kamer', kleur='#6B4A38', vloer='#3B2A22', plint='#2A1D17'), hout='#7A5236', donker='#52382A'),
}[held]

def NEST(ijs=None, **kw):
    d = {'type': 'kraaiennest', 'diepte': 8, 'hout': STIJL['hout'], 'donker': STIJL['donker'], 'avond': STIJL['avond'], 'nacht': STIJL['nacht']}
    if ijs: d['ijs'] = ijs
    d.update(kw); return d
def ZEE(**kw):
    d = {'type': 'zee', 'avond': STIJL['avond'], 'nacht': STIJL['nacht']}; d.update(kw); return d
def ijs(pos, h=7, **kw):
    d = {'pos': pos, 'h': h}; d.update(kw); return d
def HERO(pos, h=2.5, actie='staan', **k):
    """Hoofdpersoon (uitkijk Frederick Fleet): Phoxy of mens."""
    return VOS('uitkijk', 0, pos, h, actie, **k) if PHOXY else P('uitkijkM', 0, pos, h, actie, **k)
OFF = lambda i, pos, h=2.5, a='staan', **k: P('zeeofficier', i, pos, h, a, **k)
JUD = lambda i, pos, h=2.5, a='staan', **k: P('politicus', i, pos, h, a, **k)
T = STIJL['tint']
IJSK = {'kleur': '#B7CFE6', 'schaduw': '#6F8FB5'} if PHOXY else {'kleur': '#E9D7C4', 'schaduw': '#A58A7E'}   # ijsberg per stijl

zin = zinnen(opening)
B = Bouw(); S = B.S
# ===================== HOOK (hangt af van de opening) =====================
if opening == 'A':
    # z1 "You're the lookout on the Titanic, and you have no binoculars." (0-3.7)  z2 datum + naam (3.8-8.7)
    S('s01', None, 'zorg', NEST(ijs=ijs([-1.4, 0, -15], 12, **IJSK)),
      C(cam([1.5, 1.8, 5.6], [-0.2, 1.2, 0], 44), cam([1.3, 1.8, 5.2], [-0.2, 1.2, 0], 44)),
      [HERO([0.2, 0.3], 2.5, 'leeg')], [pr('bel', [-1.45, 1.1, 0.3], 1.25)], [T, badge('NO BINOCULARS', van=0, top=330, fs=112)],
      [sfx('w:wind', 0.0, 0.3), sfx('bel-kort', 0.4, 0.2)])
    S('s02', ('z1', 6), 'zorg', NEST(), C(cam([0.9, 1.9, 3.3], [0.0, 1.55, 0], 40), cam([0.6, 1.9, 3.0], [0.0, 1.55, 0], 40)),
      [HERO([0.1, 0.4], 2.6, 'schouders')], [], [T, badge('EMPTY HANDS', van=0, top=330, fs=104)],
      [sfx('snuif', 0.3, 0.25), sfx('t:dreun', 0.0, 0.2)])
elif opening == 'B':
    # z1 "One small key never sailed with the Titanic."  z2 "That night ... bare eyes."
    S('s01', None, 'zorg', ZEE(avond=True, nacht=False), C(cam([0.0, 1.2, 6.0], [0.0, 1.4, 0], 42), cam([0.0, 1.3, 5.2], [0.0, 1.4, 0], 42)),
      [OFF(0, [-1.7, 0.6], 2.4, 'zwaai')], [pr('doos', [0, -0.16, 0.6], 0, kleur='#7A6A58', schaal=[9, 0.4, 3.4]), pr('titanic', [0.5, -0.5, -13], 4.0, anim='drijf', sterkte=0.012), pr('sleutel', [0.6, 2.3, 1.0], 1.5, anim='zweef', sterkte=0.12, rol=0.3)],
      [tint('#FFB87A', 0.25), badge('ONE KEY', van=0, top=330, fs=150)], [sfx('w:zee', 0.0, 0.3), sfx('ketting', 0.3, 0.2)])
    S('s02', ('z1', 5), 'zorg', ZEE(avond=True, nacht=False), C(cam([0.4, 1.4, 3.6], [0.0, 1.4, 0], 40), cam([0.2, 1.4, 3.2], [0.0, 1.4, 0], 40)),
      [], [pr('sleutel', [0.0, 0.9, 0.6], 2.2, anim='zweef', sterkte=0.06, rol=0.15), pr('doos', [0, -0.16, 0.6], 0, kleur='#7A6A58', schaal=[9, 0.4, 3.4])],
      [tint('#FFB87A', 0.25)], [sfx('metaal', 0.2, 0.2) if False else sfx('t:metaal', 0.2, 0.2)])
else:  # C
    # z1 "An iceberg is dead ahead, and you're the lookout. Ring the bell!"  z2 "Why so late? Rewind. ..."
    S('s01', None, 'zorg', NEST(ijs=ijs({'van': [-2.1, 0, -9.0], 'naar': [-1.7, 0, -5.0]}, 11, **IJSK)),
      C(cam([1.6, 1.8, 5.2], [-0.3, 1.0, 0], 44), cam([1.4, 1.8, 4.8], [-0.3, 1.0, 0], 44)),
      [HERO([0.4, 0.3], 2.5, 'bellen', fasen=[])], [pr('bel', [-1.1, 1.4, 0.3], 1.25, anim='zweef', sterkte=0.05)], [tint('#FF8070', 0.3), badge('ICEBERG!', van=0, top=150, fs=150)],
      [sfx('bel', 0.0, 0.4), sfx('bel', 0.5, 0.4), sfx('bel', 1.0, 0.4)])
    S('s02', ('z1', 9), 'zorg', NEST(ijs=ijs({'van': [2.4, 0, -6.0], 'naar': [2.0, 0, -4.0]}, 10, **IJSK)), C(cam([0.4, 1.9, 4.6], [0.5, 1.7, 0], 42), cam([0.3, 1.9, 4.2], [0.5, 1.7, 0], 42)),
      [HERO([0.15, 0.4], 2.6, 'toeter')], [], [tint('#FF8070', 0.3)], [sfx('gil', 0.3, 0.25), sfx('bel', 0.0, 0.3)])

# z2: Fleet noemen; de datum staat alleen in beeld (badge) / Titanic bij nacht, dan onder het nest kijken (A, B, C gedeeld)
S('s03', ('z2', {'A': 0, 'B': 0, 'C': 3}[opening]), 'zorg', ZEE(), C(cam([0.0, 1.0, 7.5], [0.0, 1.8, 0], 44), cam([0.0, 1.1, 6.6], [0.0, 1.8, 0], 44)),
  [], [pr('titanic', [0, 0, -9], 3.3, anim='drijf', sterkte=0.01)], [T, badge('APRIL 14, 1912', van=0, top=330, fs=100)],
  [sfx('w:zee', 0.0, 0.3), sfx('t:dreun', 0.1, 0.2)])
S('s04', ('z2', {'A': 3, 'B': 6, 'C': 7}[opening]), 'zorg', NEST(), C(cam([1.0, -3.0, 7.0], [0.0, 4.0, 0], 46), cam([0.9, -2.0, 6.0], [0.0, 3.0, 0], 46)),
  [HERO([0.0, 0.2], 2.5, 'tuur')], [], [T],
  [sfx('w:wind', 0.0, 0.3), sfx('touw', 0.6, 0.2)])

# ===================== ROMP (gedeeld) =====================
# z3 No moon, no wind, a sea as flat as glass.
S('s05', ('z3', 0), 'zorg', ZEE(), C(cam([0.0, 0.5, 6.0], [0.0, 3.5, -10], 46), cam([0.0, 0.6, 6.0], [0.0, 2.6, -10], 46)),
  [], [], [T, badge('NO MOON', van=0, top=330, fs=140), badge('NO WIND', vanOp='z3.2', top=330, fs=140)],
  [sfx('w:wind', 0.0, 0.25), sfx('t:dreun', 0.0, 0.15)])
S('s06', ('z3', 4), 'zorg', ZEE(), C(cam([0.0, 0.25, 5.0], [0.0, 0.3, -10], 46), cam([0.0, 0.3, 4.6], [0.0, 0.3, -10], 46)),
  [], [], [T, badge('FLAT SEA', van=0, top=330, fs=140)],
  [sfx('w:zee', 0.0, 0.35)])
# z4 waves breaking on an iceberg show white foam. Tonight, nothing.
S('s07', ('z4', 0), 'zorg', ZEE(ijs=ijs([-0.4, 0, -6], 2.6, **IJSK)), C(cam([1.8, 0.9, 6.5], [-0.2, 1.4, 0], 44), cam([1.6, 1.0, 6.0], [-0.2, 1.4, 0], 44)),
  [], [pr('schuim', [-2.0, 0.0, -4.2], 1.5, anim='zweef', sterkte=0.06), pr('schuim', [0.0, 0.0, -4.0], 1.4, anim='zweef', sterkte=0.05), pr('schuim', [1.7, 0.0, -4.2], 1.5, anim='zweef', sterkte=0.06)],
  [T], [sfx('w:zee', 0.0, 0.35), sfx('plons', 0.5, 0.2), sfx('plons', 1.4, 0.2)])
S('s08', ('z4', 6 if LIED else 9), 'zorg', NEST(), C(cam([1.5, 1.9, 5.0], [-0.4, 1.3, 0], 44), cam([1.3, 1.9, 4.6], [-0.4, 1.3, 0], 44)),
  [HERO([0.2, 0.3], 2.5, 'tuur')], [], [T, badge('NOTHING.', van=0, top=330, fs=150)],
  [sfx('w:wind', 0.0, 0.2), sfx('snuif', 0.4, 0.2)])
# z5 radio warnings; ship keeps its speed
S('s09', ('z5', 0), 'zorg', STIJL['kamer'], C(cam([0.0, 1.8, 8.2], [0.0, 1.5, 0], 42), cam([0.0, 1.8, 7.4], [0.0, 1.5, 0], 42)),
  [OFF(0, [1.0, 0.0], 2.5, 'bezorgd')] , tafel(-0.4, 0.3, 2.6, STIJL['hout']) + [pr('telegram', [-0.4, 0.5, 0.3], 1.5, onthul={'van': 0, 'naar': 3, 't0': 0.4, 't1': 2.2}, titel='ICE WARNING', lijnen=['ICEBERGS SEEN', 'ICE AHEAD', 'BE CAREFUL'])],
  [T], [sfx('w:tik', 0.2, 0.3), sfx('w:tik', 0.5, 0.3), sfx('w:tik', 0.8, 0.3), sfx('w:tik', 1.3, 0.3), sfx('t:dreun', 0.0, 0.15)])
S('s10', ('z5', 8), 'zorg', ZEE(), C(cam([-3.0, 0.8, 7.0], [1.5, 1.7, 0], 44), cam([3.0, 0.8, 7.0], [-1.5, 1.7, 0], 44)),
  [], [pr('titanic', [-2.0, 0, -8], 3.0, anim='drijf', sterkte=0.03)], [T, badge('FULL SPEED', van=0.1, top=330, fs=120)],
  [sfx('w:whoosh', 0.0, 0.3), sfx('t:dreun', 0.0, 0.25), sfx('w:zee', 0.2, 0.25)])
# z6 twenty to midnight, dark shape rises, ring the bell, "Iceberg, right ahead!"
S('s11', ('z6', 0), 'zorg', NEST(ijs=ijs([-1.2, 0, -48], 11, **IJSK)), C(cam([1.5, 1.8, 5.4], [-0.3, 1.3, 0], 44), cam([1.4, 1.8, 5.0], [-0.3, 1.3, 0], 44)),
  [HERO([0.2, 0.3], 2.5, 'tuur')], [], [T, badge('11:40 PM', van=0, top=330, fs=140)],
  [sfx('w:wind', 0.0, 0.25), sfx('klok-kort', 0.5, 0.2)])
S('s12', ('z6', 5), 'zorg', NEST(ijs=ijs({'van': [-1.2, 0, -48], 'naar': [-2.0, 0, -9], 't0': 0.0, 't1': 1.4}, 11, **IJSK)), C(cam([1.4, 1.7, 3.2], [-1.0, 1.0, -4], 46), cam([1.2, 1.7, 3.2], [-1.2, 1.0, -4], 46)),
  [HERO([0.7, 0.3], 2.5, 'schrik')], [], [T],
  [sfx('t:dreun', 0.0, 0.35), sfx('w:whoosh', 0.2, 0.2)])
S('s13', ('z6', 8), 'zorg', NEST(ijs=ijs([-2.0, 0, -8], 11, **IJSK)), C(cam([1.6, 1.9, 4.2], [-0.5, 1.5, 0], 44), cam([1.4, 1.9, 3.8], [-0.5, 1.5, 0], 44)),
  [HERO([0.4, 0.3], 2.5, 'bellen')], [pr('bel', [-1.25, 1.35, 0.3], 1.25, anim='zweef', sterkte=0.06)], [tint('#FF8070', 0.2), T],
  [sfx('bel', 0.0, 0.4), sfx('bel', 0.55, 0.4), sfx('bel', 1.1, 0.4)])
S('s14', ('z6', 14), 'zorg', NEST(ijs=ijs([-2.0, 0, -6], 11, **IJSK)), C(cam([1.0, 1.8, 3.4], [-0.3, 1.8, 0], 44), cam([0.8, 1.8, 3.0], [-0.3, 1.9, 0], 44)),
  [HERO([0.3, 0.4], 2.6, 'toeter')], [], [tint('#FF8070', 0.25), T, badge('ICEBERG!', van=0.1, top=330, fs=150)],
  [sfx('gil', 0.1, 0.3), sfx('bel', 0.0, 0.3)])
# z7 about half a minute later, the hull scrapes along the ice.
S('s15', ('z7', 0), 'zorg', ZEE(ijs=ijs({'van': [-7.0, 0, -3.5], 'naar': [-3.6, 0, -3.5], 't0': 0, 't1': 1.4}, 2.4, **IJSK)), C(cam([3.0, 1.0, 7.5], [-1.0, 1.4, 0], 44), cam([2.6, 1.0, 7.0], [-1.0, 1.4, 0], 44)),
  [], [pr('titanic', [2.5, 0, -7], 3.0, anim='drijf', sterkte=-0.02)], [T, badge('30 SECONDS', van=0.1, top=330, fs=120)],
  [sfx('w:zee', 0.0, 0.3), sfx('t:dreun', 0.2, 0.25)])
S('s16', ('z7', 5), 'zorg', ZEE(ijs=ijs([-2.4, 0, -3.5], 2.4, **IJSK)), C(cam([0.8, 0.8, 6.0], [-0.5, 1.5, 0], 44), cam([0.7, 0.9, 5.8], [-0.5, 1.5, 0], 44)),
  [], [pr('titanic', [1.2, 0, -7.0], 3.0, anim='drijf', sterkte=-0.012), pr('flits', [-0.9, 0.7, -2.8], 1.3, anim='puls')], [T, tint('#FFFFFF', 0.0)],
  [sfx('crash', 0.05, 0.45), sfx('ketting', 0.3, 0.3), sfx('t:dreun', 0.0, 0.4)])
# z8 So why were your hands empty?
S('s17', ('z8', 0), 'zorg', NEST(), C(cam([0.9, 1.8, 3.4], [0.0, 1.55, 0], 40), cam([0.6, 1.8, 3.0], [0.0, 1.55, 0], 40)),
  [HERO([0.1, 0.4], 2.6, 'leeg')], [], [T, badge('WHY?', van=0, top=330, fs=200)],
  [sfx('w:wind', 0.0, 0.2), sfx('snuif', 0.4, 0.2)])
# z9 The story goes: binoculars locked in a cabinet; key went with Officer David Blair, dropped from the crew just before sailing.
S('s18', ('z9', 0), 'treur', STIJL['kamer'], C(cam([0.0, 1.5, 5.6], [0.0, 1.5, 0], 40), cam([0.0, 1.5, 4.0], [0.0, 1.5, 0], 40)),
  [], [pr('kastje', [0.0, 0.1, -2.0], 3.4, kleur=STIJL['hout'])], [T, badge('THE STORY GOES', van=0, top=330, fs=96)],
  [sfx('kaart', 0.2, 0.25), sfx('t:metaal', 1.3, 0.3), sfx('t:dreun', 0.0, 0.2)])
S('s19', ('z9', 10), 'treur', ZEE(avond=True, nacht=False), C(cam([0.0, 1.6, 6.0], [0.0, 1.6, 0], 42), cam([0.3, 1.6, 5.2], [0.3, 1.6, 0], 42)),
  [OFF(0, [0.4, 0.7], 2.6, 'zwaai')], [pr('doos', [0, -0.16, 0.6], 0, kleur='#7A6A58', schaal=[9, 0.4, 3.4]), pr('titanic', [0.0, -0.4, -14], 4.4), pr('sleutel', [1.6, 1.9, 0.9], 0.8, anim='zweef', sterkte=0.06, rol=0.3)],
  [tint('#FFB87A', 0.28)], [sfx('w:zee', 0.0, 0.3), sfx('ketting', 0.5, 0.2), sfx('klok-kort', 1.8, 0.2)])
S('s20', ('z9', 18), 'treur', ZEE(avond=True, nacht=False), C(cam([0.5, 1.5, 6.4], [0.5, 1.6, 0], 42), cam([0.5, 1.5, 5.6], [0.5, 1.6, 0], 42)),
  [OFF(0, [0.0, 0.7], 2.6, 'schouders')], [pr('doos', [0, -0.16, 0.6], 0, kleur='#7A6A58', schaal=[9, 0.4, 3.4]), pr('titanic', [1.2, -0.4, -14], 4.4, anim='drijf', sterkte=0.04)],
  [tint('#FFB87A', 0.28)], [sfx('w:zee', 0.0, 0.3), sfx('w:whoosh', 0.2, 0.2), sfx('snuif', 0.5, 0.2)])
# z10 Afterwards, a senator asks how much sooner you'd have seen it with binoculars. z11 Your answer: "Enough to get out of the way."
S('s21', ('z10', 0), 'treur', STIJL['kamer'], C(cam([0.9, 1.8, 8.6], [0.9, 1.5, 0], 42), cam([0.9, 1.8, 7.8], [0.9, 1.5, 0], 42)),
  [HERO([-0.1, 1.0], 2.6, 'staan', spiegel=True), JUD(0, [1.5, -0.2], 2.4, 'wijs'), JUD(1, [2.5, -0.2], 2.4, 'bezorgd')], tafel(1.9, 0.3, 3.0, STIJL['hout']), [T, badge('US SENATE, 1912', van=0.1, top=330, fs=96)],
  [sfx('plank', 0.3, 0.3), sfx('t:dreun', 0.0, 0.15)])
S('s22', ('z10', 6), 'treur', NEST(ijs=ijs([-1.0, 0, -24], 11, **IJSK)), C(cam([1.2, 1.8, 4.2], [-0.4, 1.5, 0], 44), cam([1.0, 1.8, 3.8], [-0.4, 1.5, 0], 44)),
  [HERO([0.3, 0.3], 2.5, 'verrek')], [], [T, badge('HOW MUCH SOONER?', van=0.2, top=330, fs=100)],
  [sfx('w:wind', 0.0, 0.2), sfx('snuif', 0.3, 0.2), sfx('t:metaal', 1.0, 0.2)])
S('s22b', ('z11', 0), 'treur', NEST(ijs=ijs([-1.4, 0, -14], 11, **IJSK)), C(cam([0.9, 1.7, 5.6], [0.0, 1.3, 0], 42), cam([0.7, 1.7, 5.1], [0.0, 1.3, 0], 42)),
  [HERO([0.1, 0.4], 2.6, 'staan', pose={'mond': 'recht', 'brauw': 0.4})], [], [T, badge('"ENOUGH TO GET', vanOp='z11.2', top=240, fs=104), badge('OUT OF THE WAY."', vanOp='z11.5', top=350, fs=104)],
  [sfx('klok-kort', 0.5, 0.3), sfx('t:dreun', 0.0, 0.2)])
# z11 But were they really in that cabinet? Would they have saved her? Nobody can prove it.
S('s23', ('z12', 0), 'zorg', STIJL['kamer'], C(cam([0.0, 1.5, 4.4], [0.0, 1.5, 0], 40), cam([0.0, 1.5, 5.6], [0.0, 1.5, 0], 40)),
  [], [pr('kastje', [0.0, 0.1, -2.0], 3.4, kleur=STIJL['hout'])], [T, badge('REALLY?', van=0, top=330, fs=150)],
  [sfx('klap', 0.0, 0.25), sfx('t:dreun', 0.1, 0.2)])
S('s24', ('z12', 7), 'zorg', ZEE(ijs=ijs([-2.8, 0, -3.5], 2.4, **IJSK)), C(cam([0.8, 0.8, 7.0], [-0.6, 1.5, 0], 44), cam([0.8, 0.9, 6.0], [-0.6, 1.5, 0], 44)),
  [], [pr('titanic', [1.8, 0, -7.0], 3.0, anim='drijf', sterkte=-0.012)], [T], [sfx('w:zee', 0.0, 0.3), sfx('t:dreun', 0.0, 0.2)])
S('s25', ('z12', 12), 'zorg', NEST(), C(cam([0.9, 1.8, 3.4], [0.0, 1.55, 0], 40), cam([0.7, 1.8, 3.1], [0.0, 1.55, 0], 40)),
  [HERO([0.1, 0.4], 2.6, 'schouders')], [], [T], [sfx('snuif', 0.2, 0.25), sfx('w:wind', 0.0, 0.2)])
# z12 One small key, or just a very dark night? Tell me below.
S('s26', ('z13', 0), 'zorg', STIJL['kamer'], C(cam([0.0, 1.3, 5.0], [0.0, 1.3, 0], 40), cam([0.0, 1.3, 4.2], [0.0, 1.3, 0], 40)),
  [], [pr('sleutel', [0.0, 0.8, 0.0], 1.1, anim='zweef', sterkte=0.05, rol=0.2), pr('ster', [-0.8, 1.6, 0.2], 0.22, anim='fonkel', herhaal=3)], [T],
  [sfx('t:metaal', 0.3, 0.3), sfx('klok-kort', 0.0, 0.2)])
S('s27', ('z13', 3), 'zorg', NEST(), C(cam([1.4, 1.2, 6.5], [-0.2, 2.2, 0], 46), cam([1.2, 1.4, 6.0], [-0.2, 2.2, 0], 46)),
  [HERO([0.2, 0.3], 2.5, 'tuur')], [], [T, tint('#3A4A8A', 0.2)], [sfx('w:wind', 0.0, 0.3), sfx('t:dreun', 0.0, 0.2)])
S('s28', ('z13', 9), 'zorg', NEST(ijs=ijs([-1.4, 0, -14], 11, **IJSK)), C(cam([1.5, 1.8, 5.6], [-0.2, 1.2, 0], 44), cam([1.3, 1.8, 5.2], [-0.2, 1.2, 0], 44)),
  [HERO([0.2, 0.3], 2.5, 'wijs')], [], [T], [sfx('w:wind', 0.0, 0.25), sfx('popop', 0.5, 0.2)])
# z13 CTA: zelfde camera/nest/ijsberg als s01, nu met verrekijker
S('s29', ('z14', 0), 'zorg', NEST(ijs=ijs([-1.4, 0, -15], 12, **IJSK)), C(cam([1.3, 1.8, 5.2], [-0.2, 1.2, 0], 44), cam([1.5, 1.8, 5.6], [-0.2, 1.2, 0], 44)),
  [HERO([0.2, 0.3], 2.5, 'verrek')], [pr('bel', [-1.45, 1.1, 0.3], 1.25)], [T],
  [sfx('w:wind', 0.0, 0.25), sfx('bel-kort', 0.5, 0.25)])

KADE = pr('doos', [0, -0.16, 0.6], 0, kleur='#7A6A58', schaal=[12, 0.4, 5.0])
COVERSPEC = {   # eigen coverbeeld per held+opening: held op logische ondergrond, herkenbare Titanic erachter; titel boven, buiten muts en gezicht
 'phoxyA': {'setting': ZEE(), 'camera': C(cam([0.0, 1.5, 8.2], [0.0, 2.3, 0], 44)),
       'cast': [HERO([-0.6, 0.6], 3.0, 'leeg')], 'props': [KADE, pr('titanic', [0.9, 0.0, -9.5], 4.6)], 'overlay': [T]},
 'phoxyB': {'setting': ZEE(avond=True, nacht=False), 'camera': C(cam([0.0, 1.5, 8.2], [0.0, 2.3, 0], 44)),
       'cast': [HERO([-0.95, 0.6], 3.0, 'leeg')],
       'props': [KADE, pr('titanic', [0.9, 0.0, -9.5], 4.6), pr('sleutel', [0.85, 0.6, 1.0], 0.7, rol=0.2)], 'overlay': [tint('#FFB87A', 0.25)]},
 'phoxyC': {'setting': NEST(ijs=ijs([-1.2, 0, -9], 12, **IJSK)), 'camera': C(cam([0.8, 1.9, 6.8], [0.0, 2.1, 0], 46)),
       'cast': [HERO([0.45, 0.4], 3.0, 'bellen')], 'props': [pr('bel', [-1.0, 1.3, 0.3], 1.4)], 'overlay': [tint('#FF8070', 0.22), T]},
 'phoxyAlied': {'setting': NEST(ijs=ijs([2.6, 0, -11], 12, **IJSK)), 'camera': C(cam([-0.3, 1.0, 6.2], [0.0, 2.6, 0], 46)),
       'cast': [HERO([0.0, 0.4], 3.2, 'leeg')], 'props': [], 'overlay': [tint('#7A93D8', 0.15), T]},
 'mensAlied': {'setting': NEST(ijs=ijs([-1.0, 0, -8], 13, **IJSK)), 'camera': C(cam([1.2, 1.7, 6.4], [0.0, 2.3, 0], 46)),
       'cast': [HERO([0.5, 0.4], 3.0, 'bellen')], 'props': [pr('bel', [-0.9, 1.3, 0.3], 1.4)], 'overlay': [tint('#FF8070', 0.2), T]},
 'mensA': {'setting': NEST(ijs=ijs([-3.0, 0, -9], 11, **IJSK)), 'camera': C(cam([0.4, 2.1, 4.6], [0.0, 2.0, 0], 42)),
       'cast': [HERO([0.0, 0.4], 3.4, 'leeg')], 'props': [], 'overlay': [T]},
 'mensB': {'setting': ZEE(avond=True, nacht=False), 'camera': C(cam([0.0, 1.5, 8.2], [0.0, 2.3, 0], 44)),
       'cast': [OFF(0, [-0.9, 0.6], 3.0, 'staan')],
       'props': [KADE, pr('titanic', [1.2, 0.0, -9.5], 4.6), pr('sleutel', [0.85, 0.6, 1.0], 0.7, rol=0.2)], 'overlay': [tint('#E8A862', 0.3)]},
}

# ---- vaste geluidsniveaus voor de hele Titanic-set (eigenaar 14 dec, v3) ----
# zee: continue ruis weg; wind: zacht en kort (max 0.08); gegil: 0.12 (was 0.30). Klok/bel/stem/muziek ongewijzigd.
ZEE_WEG = 'w:zee'; WIND_MAX = 0.08; GIL_WEG = True   # gil-cue weg (v4)
STEM_DEMP = [{'van': 'z6.14', 'tot': 'z6.16', 'db': -4, 'fade': 0.06}] + ([{'van': 'z1.9', 'tot': 'z1.11', 'db': -4, 'fade': 0.06}] if opening == 'C' else [])   # C: ook "Ring the bell" zachter   # de uitgeroepen regel "Iceberg, right ahead!" 4 dB zachter (v4)
def mix_pas(shots):
    for sh in shots:
        nieuw = []
        for c in sh.get('sfx', []):
            if c['naam'] == ZEE_WEG: continue
            if c['naam'] == 'w:wind': c = dict(c, vol=min(c['vol'], WIND_MAX))
            if c['naam'] == 'gil' and GIL_WEG: continue
            nieuw.append(c)
        if not nieuw: nieuw = [{'naam': 'druppel', 't': 0.6, 'vol': 0.12}]   # shot had alleen zee: een zacht druppelgeluid
        sh['sfx'] = nieuw
mix_pas(B.shots)

# ---- versie zonder stem (lied): hele korte tekstkaarten, losse badges weg, alleen bel + een paar zachte effecten ----
KAARTEN = [  # (tekst, seconden, accentwoorden)
 ("You're the lookout on the Titanic,", 2.5, ['titanic']),
 ("and you have no binoculars.", 2.0, ['no', 'binoculars.']),
 ("You're Frederick Fleet, high above the deck.", 2.5, ['frederick', 'fleet,']),
 ("April 14, 1912. No moon, a sea like glass.", 3.0, ['1912.']),
 ("Waves would foam white on ice. Tonight, nothing.", 3.0, ['nothing.']),
 ("Ice warnings all day. Speed unchanged.", 2.5, ['warnings']),
 ("11:40 PM. A dark shape rises.", 2.5, ['11:40', 'pm.']),
 ("You ring the bell three times.", 2.5, ['bell']),
 ("Iceberg, right ahead!", 1.5, ['iceberg,']),
 ("Half a minute later, the hull scrapes ice.", 3.0, ['scrapes']),
 ("So why were your hands empty?", 2.5, ['empty']),
 ("The story goes: binoculars locked in a cabinet.", 3.0, ['story', 'goes:']),
 ("The key went with Officer Blair,", 2.5, ['key']),
 ("dropped from the crew before sailing.", 2.5, ['dropped']),
 ("Later, a senator asks how much sooner.", 2.5, ['sooner.']),
 ('Fleet: "Enough to get out of the way."', 3.5, ['enough', 'way."']),
 ("Would binoculars have saved her?", 2.0, ['binoculars']),
 ("Nobody can prove it.", 2.0, ['prove']),
 ("One small key, or just a dark night?", 3.0, ['key,']),
 ("Tell me below.", 1.5, ['below.']),
 ("Comment HISTORY, and I'll send you the full story.", 3.5, ['history,']),
]
# oude zin-ankers (z1..z14) -> kaartnummers (1-gebaseerd, bereik) in de nieuwe tijdlijn
ANKER_KAARTEN = {'z1': (1, 2), 'z2': (3, 3), 'z3': (4, 4), 'z4': (5, 5), 'z5': (6, 6), 'z6': (7, 9), 'z7': (10, 10), 'z8': (11, 11),
                 'z9': (12, 14), 'z10': (15, 15), 'z11': (16, 16), 'z12': (17, 18), 'z13': (19, 20), 'z14': (21, 21)}
def lied_tijden():
    t = 0.0; start = []
    for _, d, _ in KAARTEN: start.append(t); t += d
    return start, t
def lied_pas(shots):
    keep_vol = {'bel': 0.20, 'bel-kort': 0.14, 'klok-kort': 0.12, 'ketting': 0.10, 'plank': 0.12, 'kaart': 0.10, 'crash': 0.16, 'touw': 0.08}
    for sh in shots:
        sh['overlay'] = [o for o in sh.get('overlay', []) if o.get('type') != 'badge']
        sh['sfx'] = [dict(c, vol=keep_vol[c['naam']]) for c in sh.get('sfx', []) if c['naam'] in keep_vol]
        sh['stil'] = not sh['sfx']
        sh.pop('muziek', None)
if LIED:
    lied_pas(B.shots)
    _st, _eind = lied_tijden()
    for z in zin:
        a, b = ANKER_KAARTEN[z['id']]
        z['van'] = round(_st[a - 1], 2); z['tot'] = round(_st[b] if b < len(_st) else _eind, 2)
        z.pop('pauzeVoor', None)

OMSLAG = {
 'A': ('s02', 1.0, "TITANIC'S LOOKOUT", 'NO BINOCULARS'),
 'B': ('s02', 1.0, "TITANIC'S KEY", 'STAYED BEHIND'),
 'C': ('s01', 1.0, 'TITANIC', 'ICEBERG RIGHT AHEAD'),
}[opening]
if not PHOXY:
    OMSLAG = {'A': ('s02', 1.0, "TITANIC'S LOOKOUT", 'ONLY HAD HIS EYES'), 'B': ('s02', 1.0, 'HE LEFT TITANIC', 'WITH THE KEY?')}[opening]
if LIED: OMSLAG = ('s02', 1.0, 'TITANIC LOOKOUT', 'EMPTY HANDS' if PHOXY else 'RANG THE BELL')
TITEL = {'A': 'The Titanic Lookout Who Had No Binoculars', 'B': 'The Key That Never Sailed With the Titanic', 'C': 'The Lookout Who Saw the Iceberg Too Late'}[opening]
B.schrijf(os.path.join(WERK, 'video.json'),
  naam=f"titanic-uitkijk-{held}-{opening.lower()}{SUF}", titel=TITEL,
  stem={'model': 'eleven_v4', 'tempo': 1.1, 'maxpauze': 0.17, 'zinpauze': 0.15},
  accent='^(binoculars|iceberg|key|lookout|titanic|cabinet|history|sooner|dark|empty|bell|midnight|ice|investigators|dropped|prove|senator|enough|sooner)$',
  zinnen=zin,
  omslag=dict({'shot': OMSLAG[0], 't': OMSLAG[1], 'regel1': OMSLAG[2], 'regel2': OMSLAG[3]}, **({'spec': COVERSPEC[held + opening + ('lied' if LIED else '')]} if held + opening + ('lied' if LIED else '') in COVERSPEC else {}), **({'fs': (92 if opening == 'C' else ((86 if opening == 'A' else 100) if not PHOXY else (92 if LIED else 118))), 'top': (230 if opening == 'C' else 330)} if held + opening + ('lied' if LIED else '') in COVERSPEC else {})),
  staart=(1.5 if LIED else 1.0), stemDemp=STEM_DEMP,
  **({'lied': {'pad': 'lokaal/amour-plastique.mp3', 'vanaf': 14, 'vol': 0.9, 'fadeUit': 1.4}, 'ondertitelTop': 300,
      'kaarten': [{'t': k[0], 'van': round(v0, 2), 'acc': k[2]} for k, v0 in zip(KAARTEN, lied_tijden()[0])]} if LIED else {}),
  controle={'hookObject': {'A': 'Phoxy in de uitkijkton, open lege handen, ijsberg in de verte, tekst NO BINOCULARS in frame 0 (s01)', 'B': 'Grote koperen sleutel voor het vertrekkende schip, tekst ONE KEY (s01)', 'C': 'ijsberg dichtbij, Phoxy luidt de bel, rode tint (s01)'}[opening],
            'eindSlaatTerug': 's29 (CTA): zelfde nest, camera en ijsberg als s01, maar nu houdt Phoxy zelf een verrekijker voor zijn ogen'},
  posten={'app': 'The Sinking of the Titanic (event, twintigste eeuw): hoofdstuk 2 noemt de uitkijken Fleet en Lee, de verrekijker en de sleutel.', 'feiten': [], 'slagingskans': 'zie posten.md'})
