"""D-Day opening v2 in Blender: Phoxy trouw aan de 2D-mascotte, strozak-pop aan parachute.
Gebruik: blender -b -P bouw_s01_v2.py -- <uit.blend>
"""
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix, Euler, Quaternion

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "s01_v2.blend"
FPS, SECS = 30, 5
NF = FPS * SECS
X0 = -0.38            # Phoxy staat links
CAM_Z, CAM_D = 1.25, 5.5
SD = 0.64             # schaal pop

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, NF
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.resolution_percentage = 100

def hexc(h, a=1.0):
    h = h.lstrip('#')
    r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c ** 2.2
    return (f(r), f(g), f(b), a)

def smooth(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, k): return a + (b - a) * k
def ease_out_back(x, s=1.7):
    x = max(0.0, min(1.0, x)); c = x - 1
    return 1 + (s + 1) * c ** 3 + s * c ** 2
def pulse(t, t0, t1, a=0.15, b=0.2):   # 0 -> 1 -> 0 met zachte randen
    return smooth((t - t0) / a) * (1 - smooth((t - t1) / b))

# ---------- materialen ----------
MATS = {}
def toon(name, color, tones=(0.60, 0.84, 1.0), cut=(0.035, 0.12), rim=0.0, tip=None, split=None, color2=None):
    """3 tonen via Shader to RGB. Warmte (R-B) van de invul kleurt de lichte tonen oranje, schaduw koel.
    tip=(as, drempel, kleur): objectcoordinaat boven drempel -> andere kleur (oor, staart).
    split=(drempel, kx, kleur2): z + kx*|x| < drempel -> kleur2 (room onderkant kop)."""
    key = name
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    N = nt.nodes.new; L = nt.links.new
    out = N('ShaderNodeOutputMaterial'); em = N('ShaderNodeEmission')
    dif = N('ShaderNodeBsdfDiffuse'); dif.inputs['Color'].default_value = (1, 1, 1, 1)
    s2r = N('ShaderNodeShaderToRGB')
    sep = N('ShaderNodeSeparateColor')
    lum = N('ShaderNodeRGBToBW')
    ramp = N('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = (tones[0], tones[0], tones[0], 1)
    ramp.color_ramp.elements.new(cut[0]).color = (tones[1], tones[1], tones[1], 1)
    ramp.color_ramp.elements.new(cut[1]).color = (tones[2], tones[2], tones[2], 1)
    # warmte-masker
    sub = N('ShaderNodeMath'); sub.operation = 'SUBTRACT'
    wr = N('ShaderNodeValToRGB'); wr.color_ramp.interpolation = 'CONSTANT'
    wr.color_ramp.elements[0].position = 0.0; wr.color_ramp.elements[0].color = (0.80, 0.90, 1.12, 1)
    wr.color_ramp.elements[1].position = 0.045; wr.color_ramp.elements[1].color = (1.20, 0.97, 0.78, 1)
    L(dif.outputs[0], s2r.inputs[0]); L(s2r.outputs[0], lum.inputs[0]); L(lum.outputs[0], ramp.inputs[0])
    L(s2r.outputs[0], sep.inputs[0]); L(sep.outputs[0], sub.inputs[0]); L(sep.outputs[2], sub.inputs[1]); L(sub.outputs[0], wr.inputs[0])
    base = N('ShaderNodeRGB'); base.outputs[0].default_value = color
    basecol = base.outputs[0]
    if tip or split:
        tc = N('ShaderNodeTexCoord'); sx = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sx.inputs[0])
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'
        mix.inputs['A'].default_value = color
        if tip:
            ax, thr, c2 = tip
            gt = N('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = thr
            L(sx.outputs[ax], gt.inputs[0]); L(gt.outputs[0], mix.inputs['Factor'])
            mix.inputs['B'].default_value = c2
        else:
            thr, kx, c2 = split
            ab = N('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; L(sx.outputs['X'], ab.inputs[0])
            ma = N('ShaderNodeMath'); ma.operation = 'MULTIPLY_ADD'; ma.inputs[1].default_value = kx; L(ab.outputs[0], ma.inputs[0]); L(sx.outputs['Z'], ma.inputs[2])
            lt = N('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = thr; L(ma.outputs[0], lt.inputs[0])
            L(lt.outputs[0], mix.inputs['Factor']); mix.inputs['B'].default_value = c2
        basecol = mix.outputs[2]
    m1 = N('ShaderNodeMix'); m1.data_type = 'RGBA'; m1.blend_type = 'MULTIPLY'; m1.inputs['Factor'].default_value = 1.0
    L(basecol, m1.inputs['A']); L(ramp.outputs[0], m1.inputs['B'])
    m2 = N('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.blend_type = 'MULTIPLY'; m2.inputs['Factor'].default_value = 1.0
    L(m1.outputs[2], m2.inputs['A']); L(wr.outputs[0], m2.inputs['B'])
    last = m2.outputs[2]
    if rim > 0:
        lw = N('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.30
        rr = N('ShaderNodeValToRGB'); rr.color_ramp.interpolation = 'CONSTANT'
        rr.color_ramp.elements[0].position = 0.0; rr.color_ramp.elements[0].color = (0, 0, 0, 1)
        rr.color_ramp.elements[1].position = 0.80; rr.color_ramp.elements[1].color = (0.22 * rim, 0.38 * rim, 0.75 * rim, 1)
        add = N('ShaderNodeMix'); add.data_type = 'RGBA'; add.blend_type = 'ADD'; add.inputs['Factor'].default_value = 1.0
        L(lw.outputs['Facing'], rr.inputs[0]); L(m2.outputs[2], add.inputs['A']); L(rr.outputs[0], add.inputs['B'])
        last = add.outputs[2]
    L(last, em.inputs['Color']); L(em.outputs[0], out.inputs[0])
    MATS[key] = m
    return m

def flat(name, color, strength=1.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = color; em.inputs['Strength'].default_value = strength
    nt.links.new(em.outputs[0], out.inputs[0]); MATS[name] = m
    return m

INK = flat('inkt', hexc('#2a140c')); INK.use_backface_culling = True
INK_SOFT = flat('inkt-zacht', hexc('#3a1b10')); INK_SOFT.use_backface_culling = True

C = dict(orange=hexc('#E8743B'), cream=hexc('#FFF1DC'), glass=hexc('#4a2a17'), scarf=hexc('#0EA5E9'),
         beret=hexc('#A99D74'), olive=hexc('#53663A'), shoe=hexc('#5a3220'), dark=hexc('#1a0f0a'),
         white=hexc('#F8F8FF'), red=hexc('#7a1a2c'), pink=hexc('#EE8C9C'), straw=hexc('#E3C15A'),
         burlap=hexc('#B09060'), chute1=hexc('#D8D4C0'), chute2=hexc('#A8996A'), ground=hexc('#1f4a42'),
         hill=hexc('#143436'), tuft=hexc('#2b6155'), brown=hexc('#4a2a17'), earin=hexc('#FFE6C8'))
def T(k, **kw):
    return toon(k + str(sorted((a, str(b)) for a, b in kw.items())), C[k], **kw)

def P(x, y, z): return Vector((x + X0, y, z))

# ---------- armatuur ----------
bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
arm = bpy.context.object; arm.name = 'PhoxyRig'; arm.show_in_front = True
ab = arm.data; ab.name = 'PhoxyRig'
for b in list(ab.edit_bones): ab.edit_bones.remove(b)
def bone(name, head, tail, parent=None):
    b = ab.edit_bones.new(name); b.head = P(*head); b.tail = P(*tail)
    if parent: b.parent = ab.edit_bones[parent]
bone('root', (0, 0, 0), (0, 0, 0.3))
bone('body', (0, 0, 0.85), (0, 0, 1.5), 'root')
bone('head', (0, 0, 1.55), (0, 0, 2.9), 'body')
bone('scarf', (0.2, -0.4, 1.5), (0.2, -0.4, 1.0), 'body')
for s, sx in (('L', -1), ('R', 1)):
    bone('ear' + s, (sx * 0.62, 0, 2.85), (sx * 0.8, 0, 3.6), 'head')
    bone('uarm' + s, (sx * 0.58, 0, 1.45), (sx * 0.74, 0, 1.12), 'body')
    bone('farm' + s, (sx * 0.74, 0, 1.12), (sx * 0.78, -0.05, 0.78), 'uarm' + s)
TP = [(-0.35, 0.40, 0.85), (-0.76, 0.38, 0.95), (-0.92, 0.28, 1.35), (-0.95, 0.22, 1.90), (-0.88, 0.18, 2.40), (-0.72, 0.12, 2.85)]
for i in range(5):
    bone('tail%d' % (i + 1), TP[i], TP[i + 1], 'body' if i == 0 else 'tail%d' % i)
bpy.ops.object.mode_set(mode='OBJECT')
bpy.context.view_layer.update()

def bone_parent(o, bname):
    b = arm.data.bones[bname]
    o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bname
    o.matrix_parent_inverse = (arm.matrix_world @ b.matrix_local @ Matrix.Translation((0, b.length, 0))).inverted()

def child_of(o, parent):
    bpy.context.view_layer.update()
    o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()

# ---------- mesh-helpers ----------
def _fin(o, name, mats, scale, rot, shade=True):
    o.name = name; o.scale = scale; o.rotation_euler = rot
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if shade: bpy.ops.object.shade_smooth()
    for m in (mats if isinstance(mats, (list, tuple)) else [mats]): o.data.materials.append(m)
    return o

def outline(o, thick=0.04, ink=None):
    ink = ink or INK
    n = len(o.data.materials); o.data.materials.append(ink)
    m = o.modifiers.new('inkt', 'SOLIDIFY')
    m.thickness = thick; m.offset = 1; m.use_flip_normals = True
    m.use_rim = True; m.material_offset = n; m.material_offset_rim = n

def subsurf(o, lv=2, bevel=None):
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 3; b.limit_method = 'ANGLE'
    s = o.modifiers.new('sub', 'SUBSURF'); s.levels = lv; s.render_levels = lv

def sphere(name, loc, scale, mat, bone=None, rot=(0, 0, 0), ink=True, seg=32, thick=0.03, world=False, parent=None, inkmat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    if ink: outline(o, thick, inkmat)
    if bone: bone_parent(o, bone)
    if parent: child_of(o, parent)
    return o

def cube(name, loc, scale, mat, bone=None, rot=(0, 0, 0), ink=True, thick=0.025, world=False, bevel=0.0, lv=1, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    if bevel: subsurf(o, lv, bevel)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    if parent: child_of(o, parent)
    return o

def cone(name, loc, scale, mat, bone=None, rot=(0, 0, 0), verts=24, r1=1.0, r2=0.0, ink=True, thick=0.03, lv=2, world=False, parent=None):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=1, location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    subsurf(o, lv)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    if parent: child_of(o, parent)
    return o

def torus(name, loc, major, minor, mat, bone=None, rot=(0, 0, 0), scale=(1, 1, 1), thick=0.02, world=False, ink=True, parent=None, mseg=40, nseg=16):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=mseg, minor_segments=nseg,
                                     location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    if parent: child_of(o, parent)
    return o

def tube(name, pts, radii, mats, mat_of, weights=None, nseg=20, ink=True, thick=0.03, scale_xy=None, world=False, bone=None, resample=True):
    """Buis langs pad met straal-profiel, dichte uiteinden, per ring materiaal en botgewichten."""
    bm = bmesh.new(); rings = []
    pv0 = [Vector(p) if world else P(*p) for p in pts]
    if len(pv0) < 26 and resample:
        N = 28; pv = []; rr = []
        m0 = len(pv0)
        for j in range(N):
            u = j / (N - 1) * (m0 - 1); i1 = min(int(u), m0 - 2); f = u - i1
            a_, b_, c_, d_ = pv0[max(i1 - 1, 0)], pv0[i1], pv0[i1 + 1], pv0[min(i1 + 2, m0 - 1)]
            pv.append(0.5 * ((2 * b_) + (-a_ + c_) * f + (2 * a_ - 5 * b_ + 4 * c_ - d_) * f * f + (-a_ + 3 * b_ - 3 * c_ + d_) * f ** 3))
            rr.append(radii[i1] * (1 - f) + radii[i1 + 1] * f)
        radii = rr
    else:
        pv = pv0
    n = len(pv)
    U = lambda i: i / (n - 1)
    for i in range(n):
        d = (pv[min(i + 1, n - 1)] - pv[max(i - 1, 0)]).normalized()
        q = d.to_track_quat('Z', 'Y')
        r = radii[i]
        ring = []
        for k in range(nseg):
            a = k * math.tau / nseg
            lx, ly = r * math.cos(a), r * math.sin(a)
            if scale_xy: lx *= scale_xy[0]; ly *= scale_xy[1]
            ring.append(bm.verts.new(pv[i] + q @ Vector((lx, ly, 0))))
        rings.append(ring)
    c0 = bm.verts.new(pv[0] - (pv[1] - pv[0]).normalized() * radii[0] * 0.6)
    c1 = bm.verts.new(pv[-1] + (pv[-1] - pv[-2]).normalized() * radii[-1] * 0.6)
    faces = []
    for i in range(n - 1):
        for k in range(nseg):
            f = bm.faces.new((rings[i][k], rings[i][(k + 1) % nseg], rings[i + 1][(k + 1) % nseg], rings[i + 1][k]))
            f.material_index = mat_of(U(i)); f.smooth = True
    for k in range(nseg):
        f = bm.faces.new((c0, rings[0][(k + 1) % nseg], rings[0][k])); f.material_index = mat_of(0.0); f.smooth = True
        f = bm.faces.new((c1, rings[-1][k], rings[-1][(k + 1) % nseg])); f.material_index = mat_of(1.0); f.smooth = True
    bm.normal_update()
    me = bpy.data.meshes.new(name); bm.to_mesh(me)
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    for m in mats: me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    if weights:
        vg = {}
        idx = 0
        for i in range(n):
            w = weights(U(i))
            for k in range(nseg):
                for bn, wv in w.items():
                    if bn not in vg: vg[bn] = o.vertex_groups.new(name=bn)
                    vg[bn].add([idx], wv, 'REPLACE')
                idx += 1
        for vi in (idx, idx + 1):
            for bn, wv in weights(0.0 if vi == idx else 1.0).items():
                vg[bn].add([vi], wv, 'REPLACE')
        mod = o.modifiers.new('rig', 'ARMATURE'); mod.object = arm
        o.parent = arm
    if bone: bone_parent(o, bone)
    if ink: outline(o, thick)
    return o

def put_between(a, b, ra, rb):
    pass

# ================= PHOXY =================
OR, CR = T('orange', rim=1), T('cream', rim=1)
OL = T('olive', rim=1)
HC = (0, 0, 2.2)                      # hoofdcentrum
HR = (0.95, 0.80, 0.80)               # hoofd-stralen
def hsurf(x, z):                      # y van de hoofdhuid op (x,z) (voorkant, negatief)
    v = 1 - (x / HR[0]) ** 2 - ((z - HC[2]) / HR[2]) ** 2
    return -HR[1] * math.sqrt(max(v, 0.01))

# lijf
sphere('lijf', (0, 0, 1.02), (0.62, 0.50, 0.60), OL, 'body', seg=40)
torus('riem', (0, 0, 0.86), 0.60, 0.065, T('beret'), 'body', scale=(1.0, 0.82, 1.0), thick=0.02)
cube('gesp', (0, -0.49, 0.86), (0.17, 0.05, 0.14), T('glass'), 'body', bevel=0.02, ink=True, thick=0.015)
for sx in (-1, 1):
    tube('been%d' % sx, [(sx * 0.27, 0, 0.62), (sx * 0.27, 0, 0.42), (sx * 0.27, 0, 0.2)], [0.15, 0.14, 0.13], [CR], lambda u: 0,
         weights=lambda u: {'root': 1.0}, nseg=16, thick=0.025, resample=False)
    sphere('schoen%d' % sx, (sx * 0.27, -0.10, 0.17), (0.24, 0.32, 0.15), T('shoe'), 'root', seg=24, thick=0.025)
    

# hoofd (oranje boven, crème onder) + snuit-masker
HEAD_MAT = T('orange', rim=1, split=(-0.32, 0.20, C['cream']))
sphere('hoofd', HC, HR, HEAD_MAT, 'head', seg=48)
CRM = T('cream', rim=1)
sphere('snuit', (0, -0.60, 1.90), (0.46, 0.31, 0.30), CRM, 'head', seg=32, thick=0.026)
# neus + glimlicht
sphere('neus', (0, -0.865, 2.01), (0.105, 0.075, 0.075), T('dark'), 'head', seg=20, thick=0.012)
sphere('neus-licht', (-0.03, -0.925, 2.045), (0.03, 0.015, 0.02), flat('wit', (1, 1, 1, 1)), 'head', seg=10, ink=False)
# mond: glimlach (altijd) + open mond (schaal geanimeerd)
MZ = 1.86; MY = -0.92
smile_pts = [(-0.28 + 0.56 * i / 12, MY - 0.035 + 0.07 * abs(((i / 12) - 0.5) * 2) ** 2 * -1 * 0 , MZ + 0.11 * (((i / 6.0) - 1) ** 2)) for i in range(13)]
smile_pts = [(x, -0.905 + 0.10 * (x / 0.28) ** 2 , z) for (x, y, z) in smile_pts]
smile = tube('glimlach', smile_pts, [0.012, 0.024, 0.03, 0.033, 0.035, 0.035, 0.035, 0.035, 0.035, 0.033, 0.03, 0.024, 0.012],
             [T('dark')], lambda u: 0, ink=False, nseg=10, bone='head', resample=False)
mouth = sphere('mond', (0, -0.885, MZ + 0.005), (0.2, 0.06, 0.15), T('red'), 'head', seg=24, thick=0.02)
mouth.data.transform(Matrix.Translation((0, 0, -0.14 / 1.0 * 0)))
tong = sphere('tong', (0, -0.905, MZ - 0.09), (0.11, 0.03, 0.05), T('pink'), 'head', seg=16, ink=False)
# bril: dikke ronde ringen die op de snuit rusten + brug + pootjes
GL = T('glass')
ring_c = []
for s, sx in (('L', -1), ('R', 1)):
    ex, ez = sx * 0.41, 2.35
    ey = hsurf(ex, ez) - 0.17
    yaw = math.radians(-sx * 17)
    ring_c.append((sx, ex, ez, ey, yaw))
    torus('glas' + s, (ex, ey, ez), 0.30, 0.048, GL, 'head', rot=(math.radians(90), 0, yaw), thick=0.014, mseg=48, nseg=14)
for sx_, ex, ez, ey, yaw in ring_c:
    s = 'L' if sx_ < 0 else 'R'
    piv = bpy.data.objects.new('oog-piv' + s, None); sc.collection.objects.link(piv)
    piv.location = P(ex, ey + 0.02, ez); piv.rotation_euler = (0, 0, 0)
    bone_parent(piv, 'head')
    piv.location = P(ex, ey + 0.02, ez)
    # oogwit: grote glimmende bol, vult de ring
    sphere('oogwit' + s, (ex, ey + 0.10, ez), (0.255, 0.13, 0.255), T('white', tones=(0.84, 0.93, 1.0)), None, rot=(0, 0, yaw), ink=False, seg=32, parent=piv)
    # pupil: groot, recht vooruit, op dezelfde plek
    sphere('pupil' + s, (ex + math.sin(yaw) * 0.0, ey - 0.055, ez - 0.005), (0.150, 0.07, 0.160), flat('pupil', hexc('#17100f')), None, rot=(0, 0, yaw), ink=False, seg=28, parent=piv)
    sphere('iris' + s, (ex, ey - 0.03, ez - 0.01), (0.105, 0.05, 0.113), flat('iris', hexc('#2b1a12')), None, rot=(0, 0, yaw), ink=False, seg=28, parent=piv)
    sphere('glans' + s, (ex + 0.06, ey - 0.12, ez + 0.075), (0.052, 0.02, 0.052), flat('wit2', (1, 1, 1, 1)), None, rot=(0, 0, yaw), ink=False, seg=14, parent=piv)
    sphere('glans2' + s, (ex - 0.05, ey - 0.115, ez - 0.07), (0.026, 0.015, 0.026), flat('wit2', (1, 1, 1, 1)), None, rot=(0, 0, yaw), ink=False, seg=12, parent=piv)
    exec('PIV_%s = piv' % s)
    # wenkbrauw
    br = sphere('wenkbrauw' + s, (ex * 1.02, hsurf(ex, ez + 0.43) - 0.10, ez + 0.43), (0.17, 0.05, 0.04), T('brown'), None, rot=(0, math.radians(sx_ * -12), 0), ink=False, seg=16)
    bone_parent(br, 'head'); br['bx'], br['by'], br['bz'] = tuple(br.location); exec('BROW_%s = br' % s)
# brug over de neusrug
tube('brug', [(-0.12, hsurf(0.0, 2.3) - 0.07, 2.33), (0.0, hsurf(0.0, 2.3) - 0.105, 2.35), (0.12, hsurf(0.0, 2.3) - 0.07, 2.33)],
     [0.034, 0.036, 0.034], [GL], lambda u: 0, ink=False, nseg=10, bone='head', resample=False)
for sx_, ex, ez, ey, yaw in ring_c:
    s = 'L' if sx_ < 0 else 'R'
    tube('pootje' + s, [(sx_ * 0.73, hsurf(sx_ * 0.73, 2.32) - 0.02, 2.32), (sx_ * 0.90, hsurf(sx_ * 0.90, 2.32) + 0.04, 2.34)],
         [0.03, 0.03], [GL], lambda u: 0, ink=False, nseg=8, bone='head', resample=False)

# oren: zacht puntig, donkere punt, crème binnenkant met donker puntje
for s, sx in (('L', -1), ('R', 1)):
    tilt = math.radians(sx * -18)
    EAR_M = toon('oor' + s, C['orange'], rim=1, tip=('Z', 0.26, C['brown']))
    cone('oor' + s, (sx * 0.64, 0.02, 3.14), (0.54, 0.22, 1.05), EAR_M, 'ear' + s, rot=(0, tilt, 0), verts=24, r1=0.5, r2=0.0, lv=3)
    cone('oorbin' + s, (sx * 0.625, -0.115, 3.08), (0.34, 0.10, 0.74), toon('oorbin', C['earin'], rim=1, tip=('Z', 0.33, hexc('#7a5238'))), 'ear' + s,
         rot=(0, tilt, 0), verts=24, r1=0.5, r2=0.0, lv=3, ink=False)
# baret: netjes tussen de oren
sphere('baret', (0, -0.04, 3.00), (0.58, 0.52, 0.20), T('beret', rim=1), 'head', rot=(math.radians(-8), math.radians(6), 0), seg=32)
sphere('baretknop', (-0.04, -0.03, 3.19), (0.065, 0.065, 0.06), T('beret'), 'head', seg=14, thick=0.02)
# sjaal
torus('sjaal', (0, -0.03, 1.56), 0.50, 0.15, T('scarf', rim=1), 'body', scale=(1.0, 0.92, 1.0), thick=0.028)
sj = cube('sjaalstaart', (0.2, -0.50, 1.18), (0.22, 0.07, 0.50), T('scarf', rim=1), 'scarf', bevel=0.04, lv=2, thick=0.026)
# armen: een buis (mouw olijf -> hand donkerbruin)
SLEEVE = OL; HAND = T('shoe')
def armtube(sx, name):
    sd = 'L' if sx < 0 else 'R'
    pts = [(sx * 0.55, 0, 1.46), (sx * 0.66, 0, 1.30), (sx * 0.74, 0, 1.12), (sx * 0.78, -0.02, 0.92), (sx * 0.81, -0.05, 0.70), (sx * 0.82, -0.06, 0.56)]
    rad = [0.17, 0.165, 0.155, 0.15, 0.15, 0.15]
    def wt(u):
        if u < 0.35: return {'uarm' + sd: 1.0}
        if u < 0.6: f = (u - 0.35) / 0.25; return {'uarm' + sd: 1 - f, 'farm' + sd: f}
        return {'farm' + sd: 1.0}
    tube(name, pts, rad, [SLEEVE], lambda u: 0, weights=wt, nseg=20, thick=0.028)
    h = sphere('hand' + sd, (sx * 0.82, -0.07, 0.46), (0.2, 0.18, 0.2), HAND, 'farm' + sd, seg=24, thick=0.026)
    sphere('duim' + sd, (sx * 0.82 - sx * 0.12, -0.15, 0.52), (0.085, 0.085, 0.11), HAND, 'farm' + sd, seg=14, ink=True, thick=0.02)
armtube(-1, 'armL'); armtube(1, 'armR')
# staart: een buis, dik en pluizig, crème punt
tr_r = [0.14, 0.27, 0.38, 0.44, 0.40, 0.28, 0.12]
tp6 = [(-0.35, 0.40, 0.85), (-0.64, 0.40, 0.88), (-0.84, 0.32, 1.10), (-0.94, 0.25, 1.55), (-0.94, 0.20, 2.05), (-0.86, 0.16, 2.50), (-0.72, 0.12, 2.85)]
def tweights(u):
    s = u * 5.0
    k = int(min(4, math.floor(s))); f = s - k
    return {'tail%d' % (k + 1): 1 - f, 'tail%d' % (min(5, k + 2)): f} if f > 0 else {'tail%d' % (k + 1): 1.0}
tail = tube('staart', tp6, [max(r, 0.02) for r in tr_r], [toon('staart', C['orange'], rim=1), toon('staart-tip', C['cream'], rim=1)], lambda u: 1 if u >= 0.80 else 0,
            weights=tweights, nseg=24, thick=0.04)

# ================= STROZAK-POP + PARACHUTE =================
swing = bpy.data.objects.new('swing', None); sc.collection.objects.link(swing)
BU, ST = T('burlap', rim=1), T('straw')
def pm(o):
    o.parent = swing; return o
tz = -1.75
pm(cube('zak-romp', (0, 0, tz), (0.84, 0.50, 0.68), BU, world=True, bevel=0.12, lv=2))
pm(sphere('zak-hals', (0, 0, tz + 0.40), (0.17, 0.17, 0.12), BU, world=True, seg=16))
pm(sphere('zak-hoofd', (0, 0, tz + 0.76), (0.30, 0.28, 0.32), BU, world=True, seg=32))
for sx in (-1, 1):
    pm(sphere('zak-oog%d' % sx, (sx * 0.11, -0.25, tz + 0.82), (0.075, 0.035, 0.085), T('white'), world=True, ink=True, seg=16, thick=0.012))
    pm(sphere('zak-pupil%d' % sx, (sx * 0.11, -0.285, tz + 0.82), (0.038, 0.02, 0.045), T('dark'), world=True, ink=False, seg=12))
for k in range(5):
    pm(cube('zak-steek%d' % k, (-0.12 + k * 0.06, -0.265, tz + 0.66 + (0.012 if k % 2 else -0.012)), (0.018, 0.012, 0.06), T('dark'), world=True, ink=False))
pm(cube('zak-naad1', (0, -0.505, tz), (0.025, 0.01, 0.64), T('glass'), world=True, ink=False))
pm(cube('zak-naad2', (0, -0.505, tz), (0.80, 0.01, 0.025), T('glass'), world=True, ink=False))
limb_piv = {}
def limb(nm, px, pz, length, w):
    piv = bpy.data.objects.new('piv-' + nm, None); sc.collection.objects.link(piv)
    piv.location = (px, 0, pz); piv.parent = swing
    c = cube('zak-' + nm, (px, 0, pz - length / 2), (w, 0.22, length), BU, world=True, bevel=0.05, lv=2)
    c.parent = piv; c.matrix_parent_inverse = Matrix.Translation((-px, 0, -pz))
    for j in range(4):
        cc = cone('stro-%s%d' % (nm, j), (px + (j - 1.5) * w * 0.28, 0, pz - length - 0.06), (0.04, 0.04, 0.17), ST, world=True, ink=False, verts=6, lv=0)
        cc.parent = piv; cc.matrix_parent_inverse = Matrix.Translation((-px, 0, -pz))
    limb_piv[nm] = piv
limb('armL', -0.60, tz + 0.30, 0.55, 0.15)
limb('armR', 0.60, tz + 0.30, 0.55, 0.15)
limb('beenL', -0.22, tz - 0.33, 0.62, 0.26)
limb('beenR', 0.22, tz - 0.33, 0.62, 0.26)
# koepel
bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=1.0)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-4], context='VERTS')
for v in bm.verts: v.co.x *= 0.95; v.co.y *= 0.95; v.co.z *= 0.62
for f in bm.faces:
    c = f.calc_center_median()
    f.material_index = int(((math.atan2(c.y, c.x) + math.pi) / (2 * math.pi)) * 16) % 2
me = bpy.data.meshes.new('koepel'); bm.to_mesh(me); bm.free()
chute = bpy.data.objects.new('parachute', me); sc.collection.objects.link(chute)
me.materials.append(toon('ch1', C['chute1'], rim=1)); me.materials.append(toon('ch2', C['chute2'], rim=1))
for p in me.polygons: p.use_smooth = True
chute.parent = swing
chute.shape_key_add(name='Basis')
for kn, ph in (('fladder1', 0.0), ('fladder2', 2.1)):
    sk = chute.shape_key_add(name=kn)
    for i, v in enumerate(me.vertices):
        ang = math.atan2(v.co.y, v.co.x); low = max(0.0, 1.0 - v.co.z / 0.45)
        d = low * 0.09 * math.sin(ang * 3 + ph)
        sk.data[i].co = Vector((v.co.x * (1 + 0.04 * low * math.cos(ang * 2 + ph)), v.co.y * (1 - 0.04 * low * math.cos(ang * 2 + ph)), v.co.z + d))
outline(chute, 0.03)
for k in range(8):
    a = k * math.tau / 8 + 0.2
    p1 = Vector((0.95 * math.cos(a), 0.95 * math.sin(a), 0.01))
    sxk = 0.5 if math.cos(a) > 0 else -0.5
    p2 = Vector((sxk * (1 if abs(math.cos(a)) > 0.3 else 0.3), 0, tz + 0.38))
    L = (p2 - p1).length; mid = (p1 + p2) / 2
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.014, radius2=0.014, depth=L, location=mid)
    o = bpy.context.object; o.rotation_euler = (p2 - p1).to_track_quat('Z', 'Y').to_euler(); o.name = 'lijn%d' % k
    o.data.materials.append(T('glass')); o.parent = swing
    o.matrix_parent_inverse = Matrix.Identity(4)

# ================= OMGEVING =================
def mk_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); return m, nt
m, nt = mk_mat('lucht')
out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 3; mr.inputs['From Max'].default_value = 40
cr = nt.nodes.new('ShaderNodeValToRGB')
cr.color_ramp.elements[0].color = hexc('#4a62b8'); cr.color_ramp.elements[1].color = hexc('#0e1236')
e2 = cr.color_ramp.elements.new(0.18); e2.color = hexc('#2b3f93')
nt.links.new(geo.outputs['Position'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value'])
nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 60, 14), rotation=(math.radians(90), 0, 0))
sky = bpy.context.object; sky.name = 'lucht'; sky.scale = (160, 100, 1); sky.data.materials.append(m)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 40, -0.06)); g = bpy.context.object; g.name = 'grond'
g.scale = (400, 200, 1); g.data.materials.append(toon('grond', C['ground'], tones=(0.8, 0.92, 1.0), cut=(0.04, 0.10)))
HILL = toon('heuvel', C['hill'], tones=(0.6, 0.8, 1.0))
for i, (x, y, sz, zz) in enumerate([(-16, 24, (30, 9, 2.8), -1.1), (17, 28, (34, 10, 3.4), -1.3), (0, 36, (55, 10, 4.2), -1.6)]):
    sphere('heuvel%d' % i, (x, y, zz), sz, HILL, ink=False, world=True, seg=32)
# ver bos-silhouet
random.seed(5)
PINE = toon('den', hexc('#0e2829'), tones=(0.8, 0.9, 1.0))
for i in range(16):
    x = random.uniform(-14, 14); y = random.uniform(16, 24); h = random.uniform(2.2, 4.0)
    for j in range(3):
        cone('den', (x, y, h * 0.25 + j * h * 0.22), (h * 0.22 * (1 - j * 0.22),) * 2 + (h * 0.4,), PINE, ink=False, verts=16, lv=0, world=True)
# gras
random.seed(7)
tm = toon('plukje', C['tuft'], tones=(0.55, 0.78, 1.0))
for i in range(80):
    x = random.uniform(-3.6, 3.6); y = random.uniform(-3.0, 6)
    h = random.uniform(0.12, 0.30)
    for j in range(3):
        cone('plukje', (x + j * 0.05 - 0.05, y, h / 2), (0.03, 0.03, h), tm, rot=(0, math.radians((j - 1) * 20), 0), verts=6, lv=0, ink=False, world=True)
# camera-frame helper
def at(u, v, d):
    W = 0.72 * (CAM_D + d); Hh = W * 1920 / 1080
    return Vector(((u - 0.5) * W, d, CAM_Z + (0.5 - v) * Hh)), W
# maan met zachte gloed (radiaal verloop, geen schijven)
mp, W = at(0.20, 0.115, 28)
def disc(name, loc, r, mat, nv=64):
    bpy.ops.mesh.primitive_circle_add(vertices=nv, radius=r, fill_type='NGON', location=loc, rotation=(math.radians(90), 0, 0))
    o = bpy.context.object; o.name = name; o.data.materials.append(mat); return o
disc('maan', mp, 0.075 * W, flat('maan', hexc('#D9DEE8'), 1.0))
for cx, cy, r in ((-0.04, 0.03, 0.2), (0.03, -0.04, 0.12), (-0.07, -0.05, 0.08), (0.05, 0.06, 0.09)):
    disc('krater', mp + Vector((cx * W * 0.7, -0.1, cy * W * 0.7)), r * 0.7 * 0.075 * W, flat('krater', hexc('#B7BECC'), 1.0), 32)
def halo(name, loc, size, color, alpha, power=2.2):
    m, nt = mk_mat(name)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); p = nt.nodes.new('ShaderNodeBsdfTransparent')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = color
    mix = nt.nodes.new('ShaderNodeMixShader')
    tc = nt.nodes.new('ShaderNodeTexCoord'); vm = nt.nodes.new('ShaderNodeVectorMath'); vm.operation = 'DISTANCE'
    vm.inputs[1].default_value = (0.5, 0.5, 0)
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.0; mr.inputs['From Max'].default_value = 0.5
    mr.inputs['To Min'].default_value = alpha; mr.inputs['To Max'].default_value = 0.0; mr.interpolation_type = 'SMOOTHERSTEP'
    nt.links.new(tc.outputs['UV'], vm.inputs[0]); nt.links.new(vm.outputs['Value'], mr.inputs['Value'])
    nt.links.new(mr.outputs[0], mix.inputs[0]); nt.links.new(p.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs[0]); m.surface_render_method = 'BLENDED'
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=(math.radians(90), 0, 0))
    o = bpy.context.object; o.name = name; o.scale = (size, size, 1); o.data.materials.append(m)
    o.visible_shadow = False
    return o
halo('maangloed', mp + Vector((0, 1.5, 0)), 0.7 * W, (0.5, 0.62, 1.0, 1), 0.32)
halo('maangloed2', mp + Vector((0, 1.6, 0)), 0.38 * W, (0.8, 0.88, 1.0, 1), 0.5)
# sterren (knipperend)
random.seed(3)
stars = []
for i in range(34):
    u = random.uniform(0.03, 0.97); v = random.uniform(0.02, 0.48)
    if abs(u - 0.20) < 0.2 and abs(v - 0.115) < 0.12: continue
    p, W2 = at(u, v, 40)
    s = sphere('ster', p, (random.uniform(0.045, 0.11) * W2 / 40,) * 3, flat('ster', (0.9, 0.93, 1, 1), 1.0), ink=False, world=True, seg=8)
    s.scale = (1, 1, 1)
    stars.append((s, random.uniform(0, 6), random.uniform(0.8, 2.2)))

# vuurvliegjes (warme lichtpuntjes), een ervan geeft het warme invullicht
random.seed(13)
FLY = []
fm = flat('vlieg', (1.0, 0.66, 0.2, 1), 1.6)
for i in range(9):
    d = random.choice((-2.6, -1.9, -1.2, 1.0, 3.0, 6.0, 10.0))   # sommige dichtbij (bokeh), sommige ver
    while True:
        u = random.uniform(0.04, 0.96); v = random.uniform(0.25, 0.9)
        if u > 0.66 or v > 0.74 or u < 0.07 or v < 0.12: break
    p, W3 = at(u, v, d)
    p.y = p.y - 5.0 if False else p.y
    s = sphere('vlieg%d' % i, (0, 0, 0), ((0.024 + 0.007 * (i % 3)) * (1.0 if d > 0 else 1.4),) * 3, fm, ink=False, world=True, seg=20)
    FLY.append((s, Vector(p), random.uniform(0, 6.28), random.uniform(0.5, 1.2)))
    halo('vliegglow%d' % i, (0, 0, 0), 0.22 + 0.03 * (i % 3), (1.0, 0.62, 0.2, 1), 0.55).parent = s

# ================= LICHT + CAMERA + WERELD =================
w = bpy.data.worlds.new('nacht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.35, 0.45, 0.9, 1); bg.inputs[1].default_value = 0.45
sun = bpy.data.lights.new('maanlicht', 'SUN'); sun.energy = 3.4; sun.angle = math.radians(7); sun.color = (0.74, 0.84, 1.0)
so = bpy.data.objects.new('maanlicht', sun); sc.collection.objects.link(so)
so.rotation_euler = Vector((0.75, -0.2, -0.75)).to_track_quat('-Z', 'Y').to_euler()
wl = bpy.data.lights.new('vonk', 'POINT'); wl.energy = 1300; wl.color = (1.0, 0.58, 0.28); wl.shadow_soft_size = 0.35
wo = bpy.data.objects.new('vonk', wl); sc.collection.objects.link(wo)
cam = bpy.data.cameras.new('cam'); cam.lens = 50; cam.sensor_fit = 'HORIZONTAL'; cam.sensor_width = 36
cam.dof.use_dof = True; cam.dof.aperture_fstop = 3.2
focus = bpy.data.objects.new('fokus', None); sc.collection.objects.link(focus); focus.location = P(0, -0.8, 2.2)
cam.dof.focus_object = focus
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
CAMX = -0.05

# ================= ANIMATIE =================
arm.rotation_mode = 'XYZ'
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='POSE')
PB = arm.pose.bones
for n, pb in PB.items(): pb.rotation_mode = 'QUATERNION'
REST = {n: arm.data.bones[n].matrix_local.to_3x3() for n in PB.keys()}
def rotw(name, rx=0.0, ry=0.0, rz=0.0):
    """Draai bot rond wereldassen (radialen): rx = knik (neg = omhoog kijken), ry = kantelen, rz = draaien."""
    Rw = Euler((rx, ry, rz), 'XYZ').to_matrix()
    M = REST[name]
    PB[name].rotation_quaternion = (M.inverted() @ Rw @ M).to_quaternion()

def dollpos(t):
    """Wereldpositie parachute-hub: hoog in beeld, daalt met rem, landt op 3.4 s, stuitert."""
    TL = 3.4
    zland = 1.75 * SD + 0.93 * SD - 1.75 * SD + 1.75 * SD * 0 + 0.0
    zland = (0.93 + 1.75) * SD
    ztop, _ = at(0.0, 0.07, 0.0)[0].z + 0, 0
    ztop = at(0.5, 0.12, 1.0)[0].z - 0.45 * SD
    e = smooth(t / TL)
    descend = 1 - (1 - e) ** 1.7
    z = zland + (ztop - zland) * (1 - descend)
    x0, x1 = 1.22, 1.28
    x = lerp(x0, x1, smooth(t / TL)) + 0.07 * math.sin(t * 1.5)
    if t > TL:
        tt = t - TL
        z = zland + 0.42 * abs(math.sin(tt * 5.2)) * math.exp(-tt * 3.2) * SD / 0.6 * 0.6
        x = x1
    return Vector((x, 0.35, z))

def gaze(t):
    """0 = camera, 1 = pop. Kijkt eerst omhoog (anticipatie), dan camera, dan pop bij landing, dan camera."""
    return (0.0 + 1.0 * pulse(t, 0.55, 1.65, 0.28, 0.22)
            + 1.0 * pulse(t, 3.25, 4.0, 0.14, 0.25) * (1 - pulse(t, 0.55, 1.65, 0.28, 0.22)))

def stab(x): return x

def anim_frame(f):
    t = (f - 1) / FPS
    s = math.sin
    hub = dollpos(t)
    g = max(0.0, min(1.0, gaze(t)))
    # richting naar de pop
    hx, hz = P(0, 0, 2.3).x, 2.3
    dx = hub.x - hx; dz = (hub.z - 0.9 * SD) - hz
    yaw_t = math.atan2(dx, 3.3); pit_t = math.atan2(dz, 3.3)
    # anticipatie vlak voor omhoogkijken: even terug/omlaag (0.30-0.50 s), overshoot erna
    ant = pulse(t, 0.28, 0.50, 0.08, 0.10)
    ov = ease_out_back(smooth((t - 0.5) / 0.35), 2.0) if t < 1.9 else 1.0
    # tweede draai terug naar de camera met overshoot
    head_g = g
    yaw = yaw_t * 0.42 * head_g
    pit = -pit_t * 0.5 * head_g + math.radians(5) * ant
    rotw('head', rx=pit + math.radians(2.0 * s(t * 2.1)), ry=math.radians(-4 * head_g + 2.5 * s(t * 1.6)) , rz=yaw)
    rotw('body', rx=math.radians(-1.5) * head_g, ry=math.radians(1.2 * s(t * 1.7)), rz=yaw * 0.25)
    # squash & stretch: kleine hurk voor het opkijken, grote hurk voor de sprong bij landing
    crouch = 0.05 * pulse(t, 0.22, 0.45, 0.08, 0.1) + 0.11 * pulse(t, 3.2, 3.42, 0.10, 0.04)
    stretch = 0.06 * pulse(t, 0.5, 0.75, 0.05, 0.15) + 0.08 * pulse(t, 3.42, 3.62, 0.05, 0.12)
    sy = 1 - crouch + stretch + 0.012 * s(math.tau * t / 1.3)
    sxz = 1 / math.sqrt(sy)
    PB['root'].scale = (sxz, sy, sxz)
    hop = 0.42 * pulse(t, 3.45, 3.95, 0.05, 0.18) * (1 if t < 3.62 else 1)
    hopz = 0.26 * max(0.0, s(max(0.0, min(1.0, (t - 3.42) / 0.55)) * math.pi)) ** 0.85
    PB['root'].location = (0, hopz, 0)
    # wijzende arm (scherm-rechts): omhoog-rechts naar de pop, met anticipatie (even terug/omlaag) en overshoot
    lift = ease_out_back(smooth((t - 2.05) / 0.45), 2.2) * (1 - smooth((t - 4.65) / 0.3))
    back = 0.10 * pulse(t, 1.85, 2.05, 0.08, 0.08)
    shx = P(0.74, 0, 1.40).x
    pdx = hub.x - shx; pdz = (hub.z - 1.15 * SD) - 1.40
    target = -math.atan2(pdx, -pdz)
    ptpt = -pit_t * 0.0
    wave = math.radians(5) * s(math.tau * t * 1.3) * smooth((t - 2.4) / 0.4)
    rotw('uarmR', ry=target * lift + wave + back, rz=0)
    rotw('farmR', ry=math.radians(-16) * lift + math.radians(-6) * s(math.tau * t * 1.3 + 1) * lift)
    rotw('uarmL', ry=math.radians(5 + 3 * s(math.tau * t / 1.3 + 2)) + math.radians(12) * pulse(t, 3.45, 3.7, 0.05, 0.2))
    rotw('farmL', ry=math.radians(2 * s(math.tau * t / 1.3 + 3)))
    # staart: kwispel (sneller wanneer blij), golf door de ketting
    happy = 0.45 + 0.55 * max(pulse(t, 1.3, 2.6, 0.3, 0.4), pulse(t, 3.4, 5.1, 0.1, 0.2))
    for i in range(5):
        a = (5 + 3.5 * i) * (0.6 + 1.1 * happy)
        rotw('tail%d' % (i + 1), ry=math.radians(a * s(math.tau * t * (0.8 + 1.4 * happy) - i * 0.8) + (2 if i == 0 else 0)),
             rx=math.radians(2.5 * s(math.tau * t * 0.7 - i * 0.6)))
    # oren: spitsen bij het opkijken, kort wiebelen later
    perk = 22 * pulse(t, 0.45, 1.5, 0.12, 0.3)
    flick = lambda t0: math.exp(-((t - t0) / 0.07) ** 2)
    rotw('earR', ry=math.radians(-perk * 0.6 - 24 * flick(2.9) + 2.5 * s(t * 2.3)), rx=math.radians(-8 * perk / 22))
    rotw('earL', ry=math.radians(perk * 0.6 + 26 * flick(3.6) + 2.5 * s(t * 2.0 + 1)), rx=math.radians(-8 * perk / 22))
    rotw('scarf', ry=math.radians(7 * s(t * 2.4) + 9 * pulse(t, 3.45, 3.8, 0.05, 0.25)))
    for n in PB.keys():
        PB[n].keyframe_insert('rotation_quaternion', frame=f)
    PB['root'].keyframe_insert('location', frame=f); PB['root'].keyframe_insert('scale', frame=f)
    return t, g, hub

# oog-draaipunten, wenkbrauwen, mond (objecten)
def anim_face(f, t, g, hub):
    # blik: ogen kijken mee (pop) met een tikje extra
    hx, hz = P(0, 0, 2.3).x, 2.3
    dx = hub.x - hx; dz = (hub.z - 0.9 * SD) - hz
    for s_, piv in (('L', PIV_L), ('R', PIV_R)):
        ey = -math.atan2(dz, 3.3) * 0.32 * g
        ez = math.atan2(dx, 3.3) * 0.26 * g
        piv.rotation_euler = (ey, 0, ez + (math.radians(-17) if s_ == 'L' else math.radians(17)))
        piv.keyframe_insert('rotation_euler', frame=f)
    # blinken + knipoog (rechteroog = scherm-rechts) bij 2.3 s
    def blink(tb, d=0.12):
        return max(0.0, 1 - abs(t - tb) / d)
    bl = max(blink(1.9), blink(3.05), blink(4.25))
    wink = pulse(t, 2.25, 2.62, 0.06, 0.08)
    for s_, piv in (('L', PIV_L), ('R', PIV_R)):
        k = 1 - 0.92 * bl - (0.9 * wink if s_ == 'R' else 0)
        piv.scale = (1, 1, max(0.07, k))
        piv.keyframe_insert('scale', frame=f)
    # wenkbrauwen: omhoog bij verrassing, schuin bij grijns
    up = 0.10 * pulse(t, 0.45, 1.4, 0.1, 0.2) + 0.08 * pulse(t, 3.35, 3.7, 0.05, 0.2)
    for s_, br in (('L', BROW_L), ('R', BROW_R)):
        br.location = (br['bx'], br['by'], br['bz'] + up + (0.04 * wink if s_ == 'R' else 0))
        br.rotation_euler.y = math.radians((-12 if s_ == 'L' else 12) + (6 if s_ == 'R' else -6) * pulse(t, 1.7, 3.2, 0.2, 0.3))
        br.keyframe_insert('location', frame=f); br.keyframe_insert('rotation_euler', frame=f)
    # mond: dicht glimlachen; open bij "oh" (0.7-1.4), grijns (1.8+), praten (2.05-3.2)
    talk = pulse(t, 2.05, 3.25, 0.1, 0.1)
    flap = 0.5 + 0.5 * math.sin(t * 22) * math.sin(t * 9.1 + 1) if talk > 0.01 else 0.0
    oh = 0.8 * pulse(t, 0.65, 1.45, 0.1, 0.15)
    grin = 0.45 * pulse(t, 1.7, 2.1, 0.1, 0.1) + 0.55 * pulse(t, 3.35, 3.9, 0.05, 0.15) + 0.35 * smooth((t - 4.2) / 0.3)
    open_ = max(oh, 0.25 + 0.55 * flap * 1.0 if talk > 0.5 else 0.0, grin * 0.9)
    open_ = max(oh, talk * (0.25 + 0.6 * flap), grin)
    mouth.scale = (1 + 0.15 * open_ - 0.2 * oh, 1, max(0.02, open_))
    mouth.keyframe_insert('scale', frame=f)
    tong.scale = (1, 1, max(0.02, open_)); tong.location = (tong.location.x, tong.location.y, MZ - 0.02 - 0.09 * open_)
    tong.keyframe_insert('scale', frame=f); tong.keyframe_insert('location', frame=f)

def anim_doll(f, t, hub):
    swing.location = hub
    amp = 1.0 if t < 3.4 else math.exp(-(t - 3.4) * 4)
    swing.rotation_euler = (math.radians(3 * math.sin(t * 1.9 + 1)) * amp, math.radians(6 * math.sin(t * 1.5)) * amp, math.radians(4 * math.sin(t * 1.1)) * amp)
    sq = 0.16 * pulse(t, 3.36, 3.44, 0.04, 0.12) - 0.06 * pulse(t, 3.5, 3.7, 0.05, 0.15)
    swing.scale = (SD * (1 + sq * 0.6), SD * (1 + sq * 0.6), SD * (1 - sq))
    swing.keyframe_insert('location', frame=f); swing.keyframe_insert('rotation_euler', frame=f); swing.keyframe_insert('scale', frame=f)
    air = 1.0 if t < 3.4 else 0.0
    for nm, ph in (('armL', 0.0), ('armR', 1.2), ('beenL', 2.4), ('beenR', 3.6)):
        sw = (10 * math.sin(t * 2.6 + ph) + (14 if nm == 'armR' else -14 if nm == 'armL' else 0)) * amp
        limb_piv[nm].rotation_euler = (0, math.radians(sw), 0)
        limb_piv[nm].keyframe_insert('rotation_euler', frame=f)
    kb = chute.data.shape_keys.key_blocks
    kb['fladder1'].value = (0.5 + 0.5 * math.sin(t * 5.2)) * (air or 0.4)
    kb['fladder2'].value = (0.5 + 0.5 * math.sin(t * 4.1 + 2)) * (air or 0.4)
    kb['fladder1'].keyframe_insert('value', frame=f); kb['fladder2'].keyframe_insert('value', frame=f)
    # parachute valt na de landing zacht in elkaar
    col = smooth((t - 3.5) / 0.7)
    chute.scale = (1 + 0.25 * col, 1 + 0.25 * col, 1 - 0.7 * col)
    chute.location = (-0.5 * col, 1.9 * col, -2.55 * col)
    chute.rotation_euler = (math.radians(10) * col, math.radians(-14) * col, 0)
    chute.keyframe_insert('scale', frame=f); chute.keyframe_insert('location', frame=f); chute.keyframe_insert('rotation_euler', frame=f)
    for k in range(8):
        ln = bpy.data.objects['lijn%d' % k]; v = 1 - smooth((t - 3.4) / 0.2)
        ln.scale = (v, v, v); ln.keyframe_insert('scale', frame=f)

def anim_env(f, t):
    for s, ph, sp in stars:
        k = 0.65 + 0.35 * math.sin(t * sp * 2 + ph)
        s.scale = (k, k, k); s.keyframe_insert('scale', frame=f)
    for i, (o, p0, ph, sp) in enumerate(FLY):
        q = p0 + Vector((0.35 * math.sin(t * sp + ph), 0.2 * math.sin(t * 0.7 * sp + ph * 2), 0.28 * math.sin(t * 0.9 * sp + ph * 1.7) + 0.08 * t))
        o.location = q; o.keyframe_insert('location', frame=f)
        o.scale = (1, 1, 1) if False else (1, 1, 1)
        if i == 0:
            wo.location = Vector((0.9, -2.6, 2.3)) + Vector((0.25 * math.sin(t * 0.9), 0, 0.2 * math.sin(t * 1.3)))
            wo.keyframe_insert('location', frame=f)

for f in range(1, NF + 1):
    t, g, hub = anim_frame(f)
    anim_face(f, t, g, hub)
    anim_doll(f, t, hub)
    anim_env(f, t)
    # camera: langzame push-in, handheld-wiebel, kijkt licht mee
    k = smooth(t / 5.0) * 0.6 + 0.4 * (t / 5.0)
    wob = lambda a, b, c: a * math.sin(t * b + c)
    cx = CAMX + 0.10 * k + 0.012 * (math.sin(t * 2.3) + 0.6 * math.sin(t * 5.1 + 1))
    cy = -CAM_D + 0.40 * k + 0.008 * math.sin(t * 1.7)
    cz = CAM_Z - 0.05 * k + 0.014 * (math.sin(t * 1.9 + 2) + 0.5 * math.sin(t * 4.3))
    co.location = (cx, cy, cz)
    co.rotation_euler = (math.radians(90) + math.radians(0.35 * math.sin(t * 1.4)), math.radians(0.5 * math.sin(t * 1.1 + 1)), math.radians(0.3 * math.sin(t * 1.7)))
    co.keyframe_insert('location', frame=f); co.keyframe_insert('rotation_euler', frame=f)
bpy.ops.object.mode_set(mode='OBJECT')

# lineaire interpolatie voor handheld/vlinder; rest bezier (soepel)
# stro-deeltjes: dwarrelen tijdens de afdaling + knal bij de landing
random.seed(21)
sm = toon('stro-deeltje', C['straw'], tones=(0.75, 0.9, 1.0))
def strobit(i, t0, start, vel, grav, dur):
    o = cube('stro%d' % i, start, (0.2, 0.026, 0.026), sm, ink=False, world=True)
    f0 = int(t0 * FPS) + 1; f1 = min(NF, int((t0 + dur) * FPS) + 1)
    rot0 = Vector((random.uniform(0, 3), random.uniform(0, 3), random.uniform(0, 3)))
    spin = Vector((random.uniform(-5, 5), random.uniform(-5, 5), random.uniform(-9, 9)))
    o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=max(1, f0 - 1))
    o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=f0)
    for f in range(f0, f1 + 1):
        tt = (f - f0) / FPS
        p = start + vel * tt + Vector((0, 0, -0.5 * grav * tt * tt))
        if p.z < 0.03: p.z = 0.03
        o.location = p; o.keyframe_insert('location', frame=f)
        o.rotation_euler = rot0 + spin * tt; o.keyframe_insert('rotation_euler', frame=f)
    o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=min(NF, f1 + 1))
n = 0
for i in range(26):
    t0 = random.uniform(0.3, 3.2); hp = dollpos(t0)
    strobit(n, t0, hp + Vector((random.uniform(-0.3, 0.3), random.uniform(-0.1, 0.1), -SD * random.uniform(1.5, 2.6))),
            Vector((random.uniform(-0.3, 0.3), 0, -random.uniform(0.2, 0.5))), 0.1, random.uniform(0.9, 1.5)); n += 1
land = dollpos(3.5)
for i in range(30):   # knal van stro bij de landing
    ang = random.uniform(0, math.tau); sp = random.uniform(0.8, 2.4)
    strobit(n, 3.42, Vector((land.x + random.uniform(-0.2, 0.2), 0.3, 0.3)), Vector((math.cos(ang) * sp * 0.7, math.sin(ang) * sp * 0.2, random.uniform(1.8, 3.2))), 5.5, random.uniform(0.7, 1.2)); n += 1

# ================= RENDER-INSTELLINGEN =================
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try: sc.render.engine = eng; break
    except TypeError: continue
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
sc.eevee.taa_render_samples = 48
for attr, val in (('use_shadows', True), ('use_raytracing', False), ('shadow_ray_count', 2), ('shadow_step_count', 8)):
    try: setattr(sc.eevee, attr, val)
    except Exception: pass
for attr, val in (('use_motion_blur', True), ('motion_blur_shutter', 0.35)):
    for obj in (sc.render, sc.eevee):
        try: setattr(obj, attr, val); print('MB', attr, 'ok', type(obj).__name__)
        except Exception: pass
envp = ('grond', 'heuvel', 'lucht', 'den', 'plukje', 'maan', 'krater', 'ster', 'vlieg', 'halo', 'maangloed', 'vg')
rc = bpy.data.collections.new('vonk-ontvangers'); sc.collection.children.link(rc)
for o in list(bpy.data.objects):
    if o.type in ('MESH',) and not o.name.startswith(envp):
        rc.objects.link(o)
try:
    wl_obj = bpy.data.objects['vonk']; wl_obj.light_linking.receiver_collection = rc; print('LL ok')
except Exception as e: print('LL fail', e)
sc.render.image_settings.file_format = 'PNG'
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print('OPGESLAGEN', OUT, 'engine', sc.render.engine)
