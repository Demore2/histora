"""Hulpfuncties om een toon-machine video.json te bouwen (uit de Apollo-build, 14 dec). Gebruik: sys.path.insert(0, <deze map>); from bouwhulp import *"""
import json, os

def zinnen_uit(tekst_pad, pauze=None):
    tekst = [l.strip() for l in open(tekst_pad, encoding='utf8') if l.strip()]
    pauze = pauze or {}
    out = []
    for i, t in enumerate(tekst, 1):
        z = {'id': f'z{i}', 'tekst': t}
        if i in pauze: z['pauzeVoor'] = pauze[i]
        out.append(z)
    return out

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
def VOS(wie, i, pos, h=2.4, actie='staan', pose=None, spiegel=False, fasen=None):
    """Phoxy in elke rol (vos: true)."""
    pose = dict(pose or {}); pose['vos'] = True
    if fasen: fasen = [dict(f, pose=dict(f.get('pose') or {}, vos=True)) for f in fasen]
    return P(wie, i, pos, h, actie, pose, spiegel, fasen)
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
def gloed(kl, o=0.6): return {'type': 'gloed', 'kleur': kl, 'o': o}
def sfx(naam, t=None, vol=0.35, woord=None):
    if naam == 'krabbel': vol = round(vol * 0.25, 3)
    d = {'naam': naam, 'vol': vol}
    if woord: d['woord'] = woord
    else: d['t'] = t
    return d

class Bouw:
    def __init__(self): self.shots = []
    def S(self, id, start, muz, setting, camera, cast=None, props=None, overlay=None, sfx_=None, stil=False):
        d = {'id': id}
        if start: d['start'] = {'zin': start[0], 'woord': start[1]}
        if muz: d['muziek'] = muz
        d['setting'] = setting; d['camera'] = camera
        d['cast'] = cast or []
        if props: d['props'] = props
        if overlay: d['overlay'] = overlay
        if sfx_: d['sfx'] = sfx_
        if stil: d['stil'] = True
        self.shots.append(d)
    def schrijf(self, pad, **kop):
        d = dict(kop); d['shots'] = self.shots
        json.dump(d, open(pad, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        print('ok', len(self.shots), 'shots,', len(d['zinnen']), 'zinnen')
