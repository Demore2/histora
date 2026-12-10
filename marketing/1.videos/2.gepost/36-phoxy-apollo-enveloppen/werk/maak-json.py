# Maakt werk/video.json voor 36-phoxy-apollo-enveloppen (stem staat in werk/stem.mp3 + stem.json, 1 regel per zin).
import json, os
HIER = os.path.dirname(os.path.abspath(__file__))
tekst = [l.strip() for l in open(os.path.join(HIER, 'tekst.txt'), encoding='utf8') if l.strip()]
PAUZE = {2: 0.3, 8: 0.35, 14: 0.4, 17: 0.5}
zinnen = []
for i, t in enumerate(tekst, 1):
    z = {'id': f'z{i}', 'tekst': t}
    if i in PAUZE: z['pauzeVoor'] = PAUZE[i]
    zinnen.append(z)

def cam(pos, kijk, fov=44): return {'pos': pos, 'kijk': kijk, 'fov': fov}
def C(van, naar=None, stijl=None):
    d = {'van': van}
    if naar: d['naar'] = naar; d['stijl'] = stijl or 'glide'
    elif stijl: d['stijl'] = stijl
    return d
def P(wie, i, pos, h=2.4, actie='staan', pose=None, spiegel=False, fasen=None):
    d = {'wie': wie, 'i': i, 'pos': pos, 'h': h, 'actie': actie}
    if pose: d['pose'] = pose
    if spiegel: d['spiegel'] = True
    if fasen: d['fasen'] = fasen
    return d
def PH(i, pos, h=2.4, actie='staan', **kw):  # Phoxy als astronaut
    pose = dict(kw.pop('pose', {}) or {}); pose['vos'] = True
    if kw.get('fasen'): kw['fasen'] = [dict(f, pose={'vos': True}) for f in kw['fasen']]
    return P('astronaut', i, pos, h, actie, pose, **kw)
def pr(type, pos, h, **kw):
    d = {'type': type, 'pos': pos, 'h': h}; d.update(kw); return d
def tafel(x, z, w=2.4, kl='#A87040'):
    return [pr('doos', [x, 0.44, z], 0, kleur=kl, schaal=[w, 0.12, 1.0]),
            {'type': 'doos', 'pos': [x - w / 2 + 0.15, 0.22, z], 'h': 0, 'kleur': '#8A5A33', 'schaal': [0.12, 0.44, 0.8]},
            {'type': 'doos', 'pos': [x + w / 2 - 0.15, 0.22, z], 'h': 0, 'kleur': '#8A5A33', 'schaal': [0.12, 0.44, 0.8]}]
def badge(tekst, vanOp=None, van=0, top=330, fs=None):
    d = {'type': 'badge', 'tekst': tekst, 'top': top}
    if vanOp: d['vanOp'] = vanOp
    else: d['van'] = van
    if fs: d['fs'] = fs
    return d
def tint(kl, o): return {'type': 'tint', 'kleur': kl, 'o': o}
def sfx(naam, t=None, vol=0.35, woord=None):
    if naam == 'krabbel': vol = round(vol * 0.25, 3)
    d = {'naam': naam, 'vol': vol}
    if woord: d['woord'] = woord
    else: d['t'] = t
    return d

BU = {'type': 'buiten', 'grond': '#7BBF52'}
BUA = {'type': 'buiten', 'grond': '#6A9E4C', 'avond': True}
def KA(kl): return {'type': 'kamer', 'kleur': kl}
ZEE = {'type': 'zee'}
PAD = lambda x=-2.3, z=-8.5, h=8.5: pr('lanceerplatform', [x, 0, z], h)

shots = []
def S(id, start, muz, setting, camera, cast=None, props=None, overlay=None, sfx_=None, stil=False):
    d = {'id': id}
    if start: d['start'] = {'zin': start[0], 'woord': start[1]}
    if muz: d['muziek'] = muz
    d['setting'] = setting; d['camera'] = camera
    d['cast'] = cast or []
    if props: d['props'] = props
    if overlay: d['overlay'] = overlay
    if sfx_: d['sfx'] = sfx_
    if stil: d['stil'] = True
    shots.append(d)

CAMHOOK = C(cam([0.1, 1.5, 7.6], [-0.2, 2.0, -9], 46), cam([0.15, 1.5, 7.0], [-0.1, 2.0, -9], 46))

# --- 1. hook (frame 0: NO INSURANCE) ---
S('s01', None, 'komisch', BU, CAMHOOK,
  [PH(0, [-0.1, 0.6], 2.5, 'enveloptoon')],
  [PAD()] + tafel(1.6, 1.4, 1.8) + [
   pr('stapel', [1.2, 0.5, 1.4], 0.4),
   pr('envelop', [1.9, 1.9, 1.4], 0.45, anim='val', herhaal=4, sterkte=1.2, titel='getekend')],
  [badge('NO INSURANCE', van=0, top=330, fs=118)],
  [sfx('kaart', 0.05, 0.4), sfx('t:papier', 1.0, 0.35), sfx('w:wind', 0, 0.15)])
S('s02', ('z2', 0), 'komisch', BU, C(cam([0.3, 2.0, 9.2], [0.3, 2.0, 0.5], 42), cam([0.3, 2.0, 9.0], [0.3, 2.0, 0.5], 42)),
  [PH(0, [0.0, 0.5], 2.3, 'teken')],
  [PAD(-3.2, -11, 9)] + tafel(0.5, 0.9, 2.0) + [
   pr('stapel', [-0.7, 0.5, 0.9], 0.4),
   pr('envelop', [0.45, 0.5, 0.45], 0.7, titel='leeg')],
  None, [sfx('krabbel', 0.1, 0.5), sfx('t:papier', 1.3, 0.3)])

# --- 2. de inzet ---
S('s03', ('z3', 0), 'mars', BU, C(cam([0.2, 0.8, 6.5], [-0.5, 3.6, -8], 50), cam([0.0, 1.0, 6.0], [-0.4, 3.8, -8], 50)),
  [PH(0, {'van': [-3.4, 1.0], 'naar': [-0.2, 1.0]}, 2.5, 'loopt'),
   P('astronaut', 1, {'van': [-4.6, 0.7], 'naar': [-1.4, 0.7]}, 2.5, 'loopt'),
   P('astronaut', 2, {'van': [-5.8, 1.1], 'naar': [-2.6, 1.1]}, 2.5, 'loopt')],
  [PAD(-2.0, -8, 9.5)], [badge('JULY 1969', van=0, top=330, fs=130)],
  [sfx('laars', 0.2, 0.3), sfx('laars', 0.65, 0.3), sfx('laars', 1.1, 0.3), sfx('w:wind', 0, 0.15)])
S('s04', ('z3', 6), 'mars', BU, C(cam([0.0, 1.2, 8.0], [0.0, 3.2, -6], 46), cam([0.0, 1.2, 7.4], [0.0, 3.6, -6], 46)),
  [P('astronaut', 1, [-1.7, 0.6], 2.4, 'omhoog'), PH(0, [0.0, 1.0], 2.5, 'omhoog'), P('astronaut', 2, [1.7, 0.6], 2.4, 'omhoog')],
  [pr('raket', [0.3, 0, -7], 9.0), pr('lantaarn', [-4.5, 0, -6], 2.0)], None,
  [sfx('w:wind', 0, 0.2), sfx('t:dreun', 0.4, 0.18)])

# --- 3. verzekeraar zegt nee ---
S('s05', ('z4', 0), 'zorg', KA('#BBA980'), C(cam([0, 1.4, 8.6], [0, 1.3, 0], 44), cam([0.2, 1.4, 8.0], [0.1, 1.3, 0], 44)),
  [P('verzekeraar', 0, [1.0, 0.5], 2.4, 'nee'), PH(0, [-1.0, 0.8], 2.4, 'bezorgd', spiegel=True)],
  [pr('afstempel', [0, 2.35, -2.9], 1.25, titel='DENIED', anim='puls')],
  [badge('REPORTEDLY', vanOp='z4.1', top=330, fs=124)],
  [sfx('klap', 0.15, 0.4), sfx('fout', 1.1, 0.25)])
S('s06', ('z5', 0), 'zorg', KA('#E8C9A0'), C(cam([0.2, 1.5, 8.2], [0.2, 1.1, 0], 44), cam([0.4, 1.5, 7.6], [0.3, 1.1, 0], 44)),
  [P('vrouw', 0, [-0.7, 0.7], 2.4, 'bezorgd'), P('kind', 0, [0.6, 0.9], 1.5, 'somber'), P('kind', 1, [1.35, 0.8], 1.4, 'somber')],
  [pr('raam', [-2.4, 1.2, -2.9], 2.2)] + tafel(0.4, 1.9, 2.0) + [pr('rekening', [0.4, 0.5, 1.9], 0.7)],
  None, [sfx('t:papier', 0.3, 0.3), sfx('snuif', 1.4, 0.2)])
S('s07', ('z5', 10), 'zorg', KA('#E8C9A0'), C(cam([-0.4, 1.5, 6.4], [-0.4, 1.4, 0], 44), cam([-0.4, 1.5, 5.9], [-0.4, 1.4, 0], 44)),
  [P('vrouw', 0, [-0.5, 0.6], 2.5, 'schrik')],
  [pr('rekening', [-0.9, 3.2, 0.9], 0.9, anim='val', herhaal=4, sterkte=2.5), pr('rekening', [0.2, 3.6, 1.0], 0.8, anim='val', herhaal=3, sterkte=2.8)],
  None, [sfx('t:papier', 0.1, 0.35), sfx('t:papier', 0.8, 0.3), sfx('gil', 1.3, 0.12)])

# --- 4. de drie astronauten ---
S('s08', ('z6', 0), 'komisch', BU, C(cam([0.0, 1.4, 8.2], [0.0, 2.2, -4], 46), cam([0.0, 1.4, 7.7], [0.0, 2.3, -4], 46)),
  [P('astronaut', 1, [-1.5, 0.7], 2.4, 'staan', fasen=[{'vanaf': 0.5, 'actie': 'zwaai'}, {'vanaf': 1.2, 'actie': 'staan'}, {'vanaf': 2.8, 'actie': 'schouders'}]),
   PH(0, [0.0, 0.7], 2.4, 'staan', fasen=[{'vanaf': 1.2, 'actie': 'zwaai'}, {'vanaf': 1.9, 'actie': 'staan'}, {'vanaf': 2.8, 'actie': 'schouders'}]),
   P('astronaut', 2, [1.5, 0.7], 2.4, 'staan', fasen=[{'vanaf': 1.9, 'actie': 'zwaai'}, {'vanaf': 2.5, 'actie': 'staan'}, {'vanaf': 2.8, 'actie': 'schouders'}])],
  [pr('raket', [0.2, 0, -7.5], 9.5)], None,
  [sfx('popop', 0.5, 0.25), sfx('popop', 1.2, 0.25), sfx('popop', 1.9, 0.25), sfx('giechel', 3.0, 0.15)])

# --- 5. kwarantaine, handtekeningen ---
S('s09', ('z7', 0), 'komisch', KA('#B9D0C0'), C(cam([0, 1.6, 9.6], [0, 1.1, 0], 44), cam([0.2, 1.6, 9.0], [0.1, 1.1, 0], 44)),
  [P('astronaut', 1, [-1.7, 0.6], 2.4, 'teken', pose=None), PH(0, [0, 0.6], 2.5, 'teken', pose=None), P('astronaut', 2, [1.7, 0.6], 2.4, 'teken')],
  [pr('raam', [-3.2, 1.3, -2.9], 2.2), pr('raam', [3.2, 1.3, -2.9], 2.2)] + tafel(0, 1.5, 6.0, '#B8834F') + [
   pr('stapel', [-1.7, 0.5, 1.5], 0.6), pr('stapel', [0, 0.5, 1.5], 0.6), pr('stapel', [1.7, 0.5, 1.5], 0.6)],
  [badge('QUARANTINE', vanOp='z7.2', top=330, fs=126)],
  [sfx('krabbel', 0.1, 0.4), sfx('krabbel', 1.2, 0.35), sfx('t:papier', 2.2, 0.25)])
S('s10', ('z7', 8), 'komisch', KA('#B9D0C0'), C(cam([0.2, 1.2, 6.8], [0.2, 1.1, 0.5], 42), cam([0.2, 1.2, 6.3], [0.2, 1.1, 0.5], 42)),
  [PH(0, [-0.3, 0.5], 2.5, 'teken', pose=None)],
  tafel(0.5, 1.3, 2.4, '#B8834F') + [pr('envelop', [0.9, 0.5, 1.4], 0.6, titel='leeg')],
  None, [sfx('krabbel', 0.1, 0.5), sfx('t:papier', 1.6, 0.3)])
S('s11', ('z7', 12), 'komisch', KA('#B9D0C0'), C(cam([-0.3, 1.3, 6.5], [-0.3, 1.0, 0.5], 42), cam([0.2, 1.3, 6.0], [0.2, 1.0, 0.5], 42)),
  [PH(0, [-0.4, 0.5], 2.5, 'teken'), P('astronaut', 1, [1.4, 0.6], 2.4, 'teken')],
  tafel(0.4, 1.4, 3.4, '#B8834F') + [pr('stapel', [-0.9, 0.5, 1.4], 1.3, onthul={'van': 1, 'naar': 9, 't0': 0, 't1': 3.2}), pr('stapel', [1.3, 0.5, 1.4], 0.7)],
  None, [sfx('krabbel', 0.1, 0.45), sfx('t:papier', 0.9, 0.3), sfx('t:papier', 1.9, 0.3), sfx('t:papier', 2.9, 0.3)])
S('s12', ('z8', 0), 'komisch', KA('#B9D0C0'), C(cam([0, 1.7, 8.0], [0, 1.9, 0], 46), cam([0, 1.7, 7.4], [0, 1.9, 0], 46)),
  [PH(0, [0.0, 1.5], 1.7, 'schrik')],
  [pr('stapel', [-2.0, 0, -0.2], 2.8), pr('stapel', [0.1, 0, -0.9], 3.6), pr('stapel', [2.1, 0, -0.2], 2.8),
   pr('envelop', [-0.8, 4.6, 0.4], 0.6, anim='val', herhaal=5, sterkte=3.5, titel='getekend'),
   pr('envelop', [1.0, 4.6, 0.4], 0.6, anim='val', herhaal=4, sterkte=3.5, titel='getekend')],
  None, [sfx('t:papier', 0.1, 0.4), sfx('t:papier', 0.5, 0.35), sfx('gil', 0.7, 0.12)])

# --- 6. waarom: handtekening als waarde ---
S('s13', ('z9', 0), 'teder', KA('#B9D0C0'), C(cam([0, 1.4, 7.2], [0, 1.3, 0], 44), cam([0.1, 1.4, 6.8], [0, 1.3, 0], 44)),
  [PH(0, [0.0, 0.6], 2.5, 'schouders')],
  [pr('envelop', [-1.6, 1.4, 0.2], 0.8, anim='zweef', sterkte=0.1, titel='getekend')],
  [badge('WHY?', van=0, top=330, fs=210)], [sfx('popop', 0.05, 0.3), sfx('hmm' if False else 'snuif', 0.6, 0.15)])
S('s14', ('z9', 1), 'teder', BUA, C(cam([0.3, 1.4, 6.8], [0.3, 1.6, 0], 44), cam([0.5, 1.5, 6.3], [0.4, 1.7, 0], 44)),
  [PH(0, [0.5, 0.7], 2.5, 'enveloptoon')],
  [pr('maan', [-3.2, 7.0, -26], 13), pr('ster', [1.9, 1.6, 0.6], 0.4, anim='fonkel', herhaal=5), pr('ster', [-0.7, 1.3, 0.6], 0.3, anim='fonkel', herhaal=4)],
  [tint('#8FA2E6', 0.18)], [sfx('w:glans', 0.3, 0.3), sfx('w:wind', 0, 0.12)])
S('s15', ('z9', 10), 'teder', KA('#7A3E4A'), C(cam([0.0, 1.5, 8.4], [0.0, 1.5, 0], 44), cam([0.2, 1.5, 7.9], [0.1, 1.5, 0], 44)),
  [PH(0, [1.3, 0.9], 2.2, 'toon', spiegel=True)],
  [pr('vitrine', [-0.7, 0, 0.4], 3.4), pr('ster', [-1.7, 2.9, 0.9], 0.3, anim='fonkel', herhaal=4), pr('ster', [0.5, 3.0, 0.9], 0.3, anim='fonkel', herhaal=4)],
  None, [sfx('w:glans', 0.2, 0.3), sfx('w:glans', 1.2, 0.25)])
S('s16', ('z9', 16), 'treur', BUA, C(cam([0.0, 1.3, 7.6], [0.0, 2.1, 0], 46), cam([0.0, 1.5, 7.0], [0.0, 2.4, 0], 46)),
  [PH(0, [0.0, 0.8], 2.5, 'somber', pose={'kijk': [0.3, -0.9]})],
  [pr('maan', [2.4, 6.2, -24], 11)], [tint('#6F7FC8', 0.3)],
  [sfx('w:wind', 0, 0.25), sfx('snuif', 1.0, 0.12)])

# --- 7. familie mag verkopen ---
S('s17', ('z10', 0), 'teder', KA('#E8C9A0'), C(cam([0.2, 1.5, 7.6], [0.2, 1.2, 0], 44), cam([0.2, 1.5, 7.0], [0.2, 1.2, 0], 44)),
  [P('vrouw', 0, [0.0, 0.7], 2.5, 'enveloptoon'), P('kind', 0, [-1.5, 0.5], 1.5, 'somber'), P('kind', 1, [1.5, 0.5], 1.4, 'somber')],
  [pr('raam', [-2.6, 1.2, -2.9], 2.2), pr('gordijn', [-2.6, 0.6, -2.85], 3.0)],
  None, [sfx('t:papier', 0.4, 0.35), sfx('snuif', 1.8, 0.15)])
S('s18', ('z10', 7), 'komisch', KA('#E8C9A0'), C(cam([0.2, 1.2, 6.8], [0.2, 1.1, 0.5], 42), cam([0.2, 1.2, 6.3], [0.2, 1.1, 0.5], 42)),
  [PH(0, [-0.3, 0.5], 2.5, 'teken')],
  tafel(0.5, 1.3, 2.4) + [pr('envelop', [0.9, 0.5, 1.4], 0.65, titel='getekend'), pr('druppel', [1.1, 1.6, 1.4], 0.22, anim='val', herhaal=4, sterkte=1.0, kleur='#2F6FB0')],
  None, [sfx('krabbel', 0.1, 0.45), sfx('druppel', 1.0, 0.25), sfx('druppel', 2.0, 0.25)])

# --- 8. poststempel ---
S('s19', ('z11', 0), 'komisch', BU, C(cam([0.0, 1.4, 7.4], [0.0, 1.5, 0], 44), cam([0.1, 1.4, 6.9], [0.0, 1.5, 0], 44)),
  [PH(0, [0.0, 0.8], 2.6, 'wijs', pose={'mond': 'grijns'})],
  [pr('ster', [-1.2, 2.5, 0.5], 0.4, anim='fonkel', herhaal=4), pr('ster', [1.3, 2.6, 0.5], 0.4, anim='fonkel', herhaal=4), PAD(-3.5, -10, 8)],
  None, [sfx('w:glans', 0.2, 0.3), sfx('t:papier', 0.8, 0.2)])
S('s20', ('z11', 5), 'komisch', KA('#D8C8A0'), C(cam([0.2, 1.5, 8.2], [0.2, 1.2, 0], 44), cam([0.3, 1.5, 7.7], [0.3, 1.2, 0], 44)),
  [P('postbeambte', 0, [1.0, 0.5], 2.5, {'naam': 'stempelt', 'per': 30}), PH(0, [-1.2, 0.8], 2.4, 'enveloptoon')],
  [pr('raam', [-2.7, 1.3, -2.9], 2.0)] + tafel(0.9, 1.5, 2.6, '#8A5A33') + [pr('stapel', [0.6, 0.5, 1.5], 0.8), pr('stapel', [1.5, 0.5, 1.5], 0.6)],
  None, [sfx('klap', 0.5, 0.4), sfx('klap', 1.5, 0.4), sfx('klap', 2.5, 0.4)])
S('s21', ('z11', 9), 'komisch', KA('#D8C8A0'), C(cam([0.0, 1.2, 5.0], [0.0, 1.0, 0.6], 44), cam([0.0, 1.2, 4.6], [0.0, 1.0, 0.6], 44)),
  [P('postbeambte', 0, [1.3, 0.3], 2.6, {'naam': 'stempelt', 'per': 40})],
  tafel(0, 1.4, 3.0, '#8A5A33') + [
   pr('envelop', [-0.4, 0.5, 1.4], 1.5, titel='getekend', tot=0.9),
   pr('envelop', [-0.4, 0.5, 1.4], 1.5, titel='stempel', van=0.9),
   pr('poststempel', [0.4, 1.2, 1.2], 1.5, van=0.9, anim='puls')],
  None, [sfx('klap', 0.9, 0.55), sfx('t:hout', 0.9, 0.35), sfx('t:papier', 0.1, 0.25)])
S('s22', ('z11', 13), 'komisch', BU, C(cam([0.0, 1.5, 8.2], [0.0, 2.0, -2], 46), cam([0.0, 1.5, 7.6], [0.0, 2.0, -2], 46)),
  [PH(0, [1.5, 0.8], 2.4, 'wijs', spiegel=True)],
  [pr('kalender', [-0.5, 0.0, 0.6], 3.4, kleur='JULY', titel='16'), PAD(-4.5, -9, 8)],
  None, [sfx('kaart', 0.2, 0.4), sfx('w:glans', 0.9, 0.25)])
S('s23', ('z12', 0), 'komisch', BUA, C(cam([0.0, 1.5, 8.0], [0.0, 2.2, -2], 46), cam([0.0, 1.5, 7.5], [0.0, 2.2, -2], 46)),
  [PH(0, [1.5, 0.8], 2.4, 'wijs', spiegel=True)],
  [pr('kalender', [-0.5, 0.0, 0.6], 3.4, kleur='JULY', titel='20'), pr('maan', [2.8, 6.0, -22], 11)],
  [tint('#B79AE0', 0.16)], [sfx('kaart', 0.2, 0.4), sfx('w:wind', 0, 0.15)])
S('s24', ('z13', 0), 'teder', KA('#7A3E4A'), C(cam([0.0, 1.5, 8.2], [0.0, 1.5, 0], 44), cam([0.1, 1.5, 7.7], [0.0, 1.5, 0], 44)),
  [PH(0, [1.3, 0.9], 2.3, 'toon', spiegel=True)],
  [pr('vitrine', [-0.7, 0, 0.4], 3.4), pr('ster', [-1.7, 2.9, 0.9], 0.3, anim='fonkel', herhaal=4), pr('ster', [0.5, 3.0, 0.9], 0.3, anim='fonkel', herhaal=4)],
  None, [sfx('w:glans', 0.2, 0.3), sfx('w:glans', 1.3, 0.25)])

# --- 9. spanning: de raket gaat, het gezin kijkt ---
S('s25', ('z14', 0), 'zorg', BUA, C(cam([0.0, 1.3, 6.4], [0.0, 1.5, 0], 44), cam([0.0, 1.3, 5.6], [0.0, 1.5, 0], 44)),
  [PH(0, [0.0, 0.6], 2.6, 'bezorgd')], [], [tint('#8FA2E6', 0.2)],
  [sfx('w:wind', 0, 0.25), sfx('snuif', 0.9, 0.12)])
S('s26', ('z14', 4), 'mars', BU, C(cam([0.0, 0.5, 9.0], [0.0, 3.0, 0], 50), cam([0.0, 0.8, 9.0], [0.0, 9.0, 0], 50)),
  [],
  [pr('doos', [0, 0.1, -3.0], 0, kleur='#9A9EA6', schaal=[3.6, 0.3, 2.4]),
   pr('raket', {'van': [0, 0.3, -3.0], 'naar': [0, 16, -3.0], 't0': 0.3, 'ease': 'zacht'}, 9.0),
   pr('uitlaat', {'van': [0, -3.2, -2.9], 'naar': [0, 12.8, -2.9], 't0': 0.3, 'ease': 'zacht'}, 3.4, anim='puls')],
  [{'type': 'gloed', 'kleur': 'rgba(255,170,80,.35)', 'o': 0.6}],
  [sfx('t:dreun', 0.1, 0.4), sfx('w:vuur', 0.3, 0.3), sfx('w:whoosh', 1.6, 0.2)])
S('s27', ('z14', 12), 'zorg', KA('#E8C9A0'), C(cam([0.0, 1.5, 7.4], [0.0, 1.5, 0], 44), cam([0.1, 1.5, 6.9], [0.0, 1.5, 0], 44)),
  [P('vrouw', 0, [-0.8, 0.7], 2.4, 'omhoog'), P('kind', 0, [0.7, 0.8], 1.5, 'omhoog'), P('kind', 1, [1.4, 0.7], 1.4, 'omhoog')],
  [pr('raam', [0.0, 1.0, -2.9], 3.2), pr('raket', {'van': [0.0, 1.3, -2.7], 'naar': [0.0, 2.7, -2.7]}, 1.0)] + tafel(0.4, 1.9, 1.8) + [pr('stapel', [0.4, 0.5, 1.9], 0.5)],
  [tint('#E8A070', 0.18)], [sfx('w:whoosh', 0.2, 0.2), sfx('snuif', 1.8, 0.12), sfx('t:dreun', 0.2, 0.15)])
S('s28', ('z15', 0), 'zorg', KA('#E8C9A0'), C(cam([0.0, 1.3, 6.4], [0.0, 1.0, 0.4], 42), cam([0.1, 1.3, 5.8], [0.0, 1.0, 0.4], 42)),
  [P('vrouw', 0, [-0.9, 0.6], 2.4, 'somber', spiegel=True)],
  tafel(0.6, 1.3, 2.0) + [pr('stapel', [0.6, 0.5, 1.3], 0.9), pr('rekening', [1.2, 0.5, 1.3], 0.5)],
  None, [sfx('snuif', 0.3, 0.15), sfx('t:papier', 1.0, 0.25)])

# --- 10. wending: veilig thuis ---
S('s29', ('z16', 0), 'teder', ZEE, C(cam([0.0, 1.3, 6.5], [0.0, 3.0, -6], 48), cam([0.0, 1.3, 6.0], [0.0, 2.4, -6], 48)),
  [], [pr('capsule', {'van': [0, 3.4, -6], 'naar': [0, 0.6, -6], 'ease': 'zacht'}, 5.0)],
  [badge('8 DAYS', van=0, top=330, fs=170)], [sfx('w:wind', 0, 0.25), sfx('zeil', 0.3, 0.3), sfx('meeuw', 1.5, 0.15)])
S('s30', ('z16', 7), 'teder', ZEE, C(cam([0.0, 1.1, 7.2], [0.0, 1.3, -3], 46), cam([0.2, 1.1, 6.6], [0.1, 1.3, -3], 46)),
  [PH(0, [0.0, 0.2, 2.4], 1.6, 'juich'), P('astronaut', 1, [-1.2, 0.2, 2.4], 1.5, 'juich'), P('astronaut', 2, [1.2, 0.2, 2.4], 1.5, 'juich')],
  [pr('doos', [0, 0.1, 2.4], 0, kleur='#EE7A3E', schaal=[4.6, 0.22, 1.5]), pr('capsule', [1.8, -0.35, -3.2], 2.6, titel='water', anim='zweef', sterkte=0.08),
   pr('vliegdekschip', [-5.5, -0.5, -26], 5.2), pr('plons', [1.8, 0, -3.0], 0.9, anim='puls')],
  None, [sfx('plons', 0.1, 0.4), sfx('w:zee', 0, 0.3), sfx('meeuw', 1.4, 0.2), sfx('w:menigte', 2.0, 0.15)])
S('s31', ('z17', 0), 'stil', KA('#E8C9A0'), C(cam([0.0, 1.4, 6.8], [0.0, 1.1, 0], 44), cam([0.1, 1.4, 6.3], [0.0, 1.1, 0], 44)),
  [P('vrouw', 0, [-0.5, 0.7], 2.4, 'lach'), PH(0, [0.7, 0.7], 2.5, 'lach'), P('kind', 0, [-1.5, 0.5], 1.4, 'juich'), P('kind', 1, [1.7, 0.5], 1.4, 'juich')],
  tafel(-2.9, -1.2, 1.2) + [pr('stapel', [-2.9, 0.5, -1.2], 0.5)],
  [tint('#FFE6B0', 0.12)], [sfx('giechel', 0.7, 0.2), sfx('popop', 1.3, 0.2)])

# --- 11. veiling ---
S('s32', ('z18', 0), 'komisch', KA('#7A3E4A'), C(cam([0.0, 1.5, 8.4], [0.0, 1.4, 0], 44), cam([0.2, 1.5, 7.9], [0.1, 1.4, 0], 44)),
  [P('veilingmeester', 0, [0.7, 0.6], 2.4, 'hamert'), P('burger', 0, [-2.3, 1.0], 2.2, 'toon', spiegel=True)],
  [pr('vitrine', [-1.0, 0, 0.3], 3.2), pr('doos', [0.7, 0.45, 1.4], 0, kleur='#8A5A33', schaal=[1.4, 0.9, 0.7])],
  None, [sfx('t:hout', 0.6, 0.45), sfx('t:hout', 1.5, 0.45), sfx('w:menigte', 0, 0.12)])
S('s33', ('z18', 9), 'komisch', KA('#7A3E4A'), C(cam([0.0, 1.5, 6.6], [0.0, 1.6, 0], 44), cam([0.1, 1.5, 6.1], [0.0, 1.6, 0], 44)),
  [P('veilingmeester', 0, [0.0, 0.6], 2.5, 'hamert')],
  [pr('afstempel', [0.0, 2.3, -2.9], 1.3, titel='SOLD', anim='puls', kleur='#2E8C5A'), pr('doos', [0.0, 0.45, 1.3], 0, kleur='#8A5A33', schaal=[1.6, 0.9, 0.7]),
   pr('ster', [-1.6, 3.4, 0.8], 0.3, anim='fonkel', herhaal=4), pr('ster', [1.6, 3.4, 0.8], 0.3, anim='fonkel', herhaal=4)],
  None, [sfx('t:hout', 0.5, 0.5), sfx('w:munt', 0.8, 0.3), sfx('w:munt', 1.6, 0.25)])

# --- 12. debatvraag, loop, CTA ---
S('s34', ('z19', 0), 'komisch', BU, C(cam([0.0, 1.4, 7.2], [0.0, 1.5, 0], 44), cam([0.1, 1.4, 6.7], [0.0, 1.5, 0], 44)),
  [PH(0, [0.0, 0.8], 2.6, 'enveloptoon')], [PAD(-3.8, -10, 8)], None, [sfx('popop', 0.2, 0.3), sfx('w:glans', 0.7, 0.2)])
S('s35', ('z19', 3), 'komisch', BU, C(cam([0.0, 1.5, 8.0], [0.0, 2.6, -3], 46), cam([0.0, 1.5, 7.4], [0.0, 2.6, -3], 46)),
  [PH(0, [0.9, 0.9], 2.5, 'schouders')], [PAD(-2.3, -8.5, 8.5)],
  None, [sfx('popop', 0.2, 0.25), sfx('w:wind', 0, 0.15), sfx('giechel', 2.2, 0.12)])
S('s36', ('z20', 0), 'finale', BU, CAMHOOK,
  [PH(0, [0.55, 0.5], 2.5, 'teken')],
  [PAD()] + tafel(0.95, 0.9, 2.0) + [pr('stapel', [0.15, 0.5, 0.9], 0.4), pr('envelop', [0.9, 0.5, 0.45], 0.75, titel='leeg')],
  None, [sfx('krabbel', 0.1, 0.4), sfx('t:papier', 0.9, 0.3), sfx('w:wind', 0, 0.12)])

for sh in shots:
    if 'sfx' in sh:
        sh['sfx'] = [c for c in sh['sfx'] if c['naam'] not in ('w:glans', 'w:munt')]
        if not sh['sfx']: del sh['sfx']; sh['stil'] = True

d = {
  'naam': 'phoxy-apollo-enveloppen',
  'titel': 'Why the Apollo 11 Crew Signed Hundreds of Envelopes',
  'stem': {'model': 'eleven_v4', 'tempo': 1.10, 'maxpauze': 0.17, 'zinpauze': 0.15, 'importeer': {'mp3': 'stem.mp3', 'json': 'stem.json'}},
  'accent': '^(insurance|insurers|envelopes?|signed?|sign|moon|ink|postmarked|quarantine|hundreds|reportedly|funeral|history|rocket|families|bills|odd|clever|collector\'s|serious|never|home|safely|worth|piece)$',
  'omslag': {'shot': 's02', 't': 1.0, 'regel1': 'NO INSURANCE', 'regel2': 'SIGN HERE', 'fs': 124},
  'zinnen': zinnen,
  'staart': 1.0,
  'controle': {
    'hookObject': 'Phoxy in astronautenpak houdt een getekende envelop omhoog; enveloppen vallen op een tafel voor de Saturn V op het lanceerplatform; tekst NO INSURANCE in frame 0 (shot s01)',
    'eindSlaatTerug': 's36 (CTA): zelfde camera, tafel, raket en vallende enveloppen als s01, maar nu zet Phoxy zelf de handtekening',
  },
  'posten': {'app': 'The Moon Landing (event, twintigste eeuw) en Neil Armstrong; de enveloppen staan nog niet in de app (Sven voegt een alinea toe).', 'feiten': [], 'slagingskans': 'zie posten.md'},
  'shots': shots,
}
json.dump(d, open(os.path.join(HIER, 'video.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('ok', len(shots), 'shots', len(zinnen), 'zinnen')
