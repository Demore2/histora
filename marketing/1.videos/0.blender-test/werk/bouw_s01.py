"""D-Day opening in Blender: Phoxy (met armatuur), strozak-pop aan parachute, maanlicht, toon + inktlijn.
Gebruik: blender -b -P bouw_s01.py -- <uit.blend>
"""
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix, Euler

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "s01.blend"
FPS, SECS = 30, 5
NF = FPS * SECS
X0 = -0.55  # Phoxy staat links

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

# ---------- materialen ----------
MATS = {}
def toon(name, color, shade=(0.55, 0.6, 0.85), rim=0.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    em = nt.nodes.new('ShaderNodeEmission')
    dif = nt.nodes.new('ShaderNodeBsdfDiffuse'); dif.inputs['Color'].default_value = (1, 1, 1, 1)
    s2r = nt.nodes.new('ShaderNodeShaderToRGB')
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (*shade, 1)
    ramp.color_ramp.elements[1].position = 0.22
    ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    mul = nt.nodes.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'
    mul.inputs['Factor'].default_value = 1.0
    mul.inputs['B'].default_value = color
    nt.links.new(dif.outputs[0], s2r.inputs[0])
    nt.links.new(s2r.outputs[0], ramp.inputs[0])
    nt.links.new(ramp.outputs[0], mul.inputs['A'])
    last = mul.outputs[2]
    if rim > 0:  # koele randlicht (maanlicht van achter)
        lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.35
        rr = nt.nodes.new('ShaderNodeValToRGB'); rr.color_ramp.interpolation = 'CONSTANT'
        rr.color_ramp.elements[0].position = 0.0; rr.color_ramp.elements[0].color = (0, 0, 0, 1)
        rr.color_ramp.elements[1].position = 0.78; rr.color_ramp.elements[1].color = (0.25 * rim, 0.38 * rim, 0.7 * rim, 1)
        add = nt.nodes.new('ShaderNodeMix'); add.data_type = 'RGBA'; add.blend_type = 'ADD'
        add.inputs['Factor'].default_value = 1.0
        nt.links.new(lw.outputs['Facing'], rr.inputs[0])
        nt.links.new(mul.outputs[2], add.inputs['A']); nt.links.new(rr.outputs[0], add.inputs['B'])
        last = add.outputs[2]
    nt.links.new(last, em.inputs['Color'])
    nt.links.new(em.outputs[0], out.inputs[0])
    MATS[name] = m
    return m

def flat(name, color, strength=1.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = color; em.inputs['Strength'].default_value = strength
    nt.links.new(em.outputs[0], out.inputs[0]); MATS[name] = m
    return m

INK = flat('inkt', hexc('#1c0f0a'))
INK.use_backface_culling = True
INK_NIGHT = flat('inkt-nacht', hexc('#0a0f14')); INK_NIGHT.use_backface_culling = True

C = dict(orange=hexc('#E8743B'), cream=hexc('#FFF1DC'), glass=hexc('#3B2314'), scarf=hexc('#0EA5E9'),
         beret=hexc('#A99D74'), olive=hexc('#53663A'), shoe=hexc('#6B3A22'), dark=hexc('#1a0f0a'),
         white=hexc('#F4F6FF'), red=hexc('#6a1626'), pink=hexc('#E88A9A'), straw=hexc('#D9B94C'),
         burlap=hexc('#A88B5C'), chute1=hexc('#CFCBB8'), chute2=hexc('#9B8E62'), ground=hexc('#1b3d38'),
         hill=hexc('#0f2a2b'), tuft=hexc('#245044'))
T = lambda k, **kw: toon(k + str(sorted(kw.items())), C[k], **kw)

def P(x, y, z): return Vector((x + X0, y, z))

# ---------- armatuur ----------
bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
arm = bpy.context.object; arm.name = 'PhoxyRig'; arm.show_in_front = True
ab = arm.data; ab.name = 'PhoxyRig'
for b in list(ab.edit_bones): ab.edit_bones.remove(b)
BONES = {}
def bone(name, head, tail, parent=None):
    b = ab.edit_bones.new(name); b.head = P(*head); b.tail = P(*tail)
    if parent: b.parent = ab.edit_bones[parent]
    BONES[name] = b
bone('root', (0, 0, 0), (0, 0, 0.3))
bone('body', (0, 0, 0.85), (0, 0, 1.5), 'root')
bone('head', (0, 0, 1.65), (0, 0, 2.9), 'body')
for s, sx in (('L', -1), ('R', 1)):
    bone('ear' + s, (sx * 0.6, 0, 2.85), (sx * 0.72, 0, 3.6), 'head')
    bone('eye' + s, (sx * 0.33, -0.6, 2.3), (sx * 0.33, -0.6, 2.35), 'head')
    bone('uarm' + s, (sx * 0.58, 0, 1.45), (sx * 0.72, 0, 1.12), 'body')
    bone('farm' + s, (sx * 0.72, 0, 1.12), (sx * 0.76, -0.05, 0.78), 'uarm' + s)
tp = [(0.35, 0.35, 0.85), (0.75, 0.42, 1.0), (1.05, 0.42, 1.4), (1.15, 0.42, 1.85), (1.05, 0.42, 2.3)]
for i in range(4):
    bone('tail%d' % (i + 1), tp[i], tp[i + 1], 'body' if i == 0 else 'tail%d' % i)
bpy.ops.object.mode_set(mode='OBJECT')
bpy.context.view_layer.update()

def bone_parent(o, bname):
    b = arm.data.bones[bname]
    o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bname
    o.matrix_parent_inverse = (arm.matrix_world @ b.matrix_local @ Matrix.Translation((0, b.length, 0))).inverted()

# ---------- mesh-helpers ----------
def _fin(o, name, mat, scale, rot, smooth=True):
    o.name = name; o.scale = scale; o.rotation_euler = rot
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if smooth: bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    return o

def outline(o, thick=0.028, ink=INK):
    n = len(o.data.materials); o.data.materials.append(ink)
    m = o.modifiers.new('inkt', 'SOLIDIFY')
    m.thickness = thick; m.offset = 1; m.use_flip_normals = True
    m.use_rim = True; m.material_offset = n; m.material_offset_rim = n

def sphere(name, loc, scale, mat, bone=None, rot=(0, 0, 0), ink=True, seg=24, thick=0.028, world=False):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=1, location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    return o

def cube(name, loc, scale, mat, bone=None, rot=(0, 0, 0), ink=True, thick=0.025, world=False, smooth=False):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot, smooth=smooth)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    return o

def cone(name, loc, scale, mat, bone=None, rot=(0, 0, 0), verts=3, ink=True, thick=0.028, r2=0.0, world=False, vrot=0.0):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=1, radius2=r2, depth=1, location=loc if world else P(*loc))
    if vrot: bpy.context.object.data.transform(Matrix.Rotation(vrot, 4, 'Z'))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    return o

def torus(name, loc, major, minor, mat, bone=None, rot=(0, 0, 0), scale=(1, 1, 1), thick=0.02, world=False):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=36, minor_segments=12,
                                     location=loc if world else P(*loc))
    o = _fin(bpy.context.object, name, mat, scale, rot)
    outline(o, thick)
    if bone: bone_parent(o, bone)
    return o

def between(name, p1, p2, r1, r2, mat, bone=None, ink=True, thick=0.025, world=False, verts=16):
    a = Vector(p1) if world else P(*p1); b_ = Vector(p2) if world else P(*p2)
    L = (b_ - a).length; mid = (a + b_) / 2
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=L, location=mid)
    o = bpy.context.object
    o.rotation_euler = (b_ - a).to_track_quat('Z', 'Y').to_euler()
    o = _fin(o, name, mat, (1, 1, 1), o.rotation_euler)
    if ink: outline(o, thick)
    if bone: bone_parent(o, bone)
    return o

# ================= PHOXY =================
OR, CR, GL = T('orange', rim=1), T('cream', rim=1), T('glass')
OL = T('olive', rim=1)
# lijf
sphere('lijf', (0, 0, 1.05), (0.62, 0.5, 0.58), OL, 'body')
cube('band', (0, 0, 0.78), (1.1, 0.88, 0.12), T('beret'), 'body', ink=False)
for sx in (-1, 1):
    between('been%d' % sx, (sx * 0.25, 0, 0.62), (sx * 0.25, 0, 0.2), 0.15, 0.15, CR, 'root')
    sphere('schoen%d' % sx, (sx * 0.25, -0.1, 0.13), (0.23, 0.32, 0.14), T('shoe'), 'root')
# hoofd
sphere('hoofd', (0, 0, 2.2), (0.9, 0.72, 0.74), OR, 'head', seg=32)
sphere('snuit', (0, -0.36, 1.98), (0.64, 0.46, 0.4), CR, 'head', seg=32, thick=0.022)
for sx in (-1, 1):
    cone('wang%d' % sx, (sx * 0.88, -0.08, 2.0), (0.2, 0.2, 0.32), CR, 'head', rot=(0, sx * math.radians(90), 0), verts=4, thick=0.022)
sphere('neus', (0, -0.8, 2.08), (0.14, 0.1, 0.1), T('dark'), 'head', ink=False)
sphere('mond', (0, -0.74, 1.84), (0.28, 0.1, 0.16), T('red'), 'head', ink=True, thick=0.02)
sphere('tong', (0, -0.82, 1.78), (0.13, 0.04, 0.05), T('pink'), 'head', ink=False)
# bril + ogen
for s, sx in (('L', -1), ('R', 1)):
    torus('glas' + s, (sx * 0.33, -0.66, 2.3), 0.27, 0.055, GL, 'head', rot=(math.radians(90), 0, 0), thick=0.014)
    sphere('oogwit' + s, (sx * 0.33, -0.57, 2.3), (0.26, 0.11, 0.27), T('white'), 'eye' + s, ink=False)
    sphere('pupil' + s, (sx * 0.33, -0.66, 2.29), (0.115, 0.06, 0.12), T('dark'), 'eye' + s, ink=False)
    sphere('glans' + s, (sx * 0.33 - 0.04, -0.7, 2.36), (0.035, 0.02, 0.035), flat('wit', (1, 1, 1, 1)), 'eye' + s, ink=False, seg=12)
    between('pootje' + s, (sx * 0.58, -0.62, 2.32), (sx * 0.86, -0.3, 2.32), 0.03, 0.03, GL, 'head', ink=False, verts=8)
    sphere('wenkbrauw' + s, (sx * 0.33, -0.66, 2.72), (0.15, 0.04, 0.035), T('glass'), 'head', rot=(0, sx * math.radians(-14), 0), ink=False, seg=12)
    # oren
    cone('oor' + s, (sx * 0.62, 0.0, 3.16), (0.5, 0.17, 1.0), OR, 'ear' + s, rot=(0, sx * math.radians(-14), 0), verts=4, vrot=math.radians(45))
    cone('oorbin' + s, (sx * 0.6, -0.1, 3.08), (0.3, 0.1, 0.62), CR, 'ear' + s, rot=(0, sx * math.radians(-14), 0), verts=4, vrot=math.radians(45), ink=False)
    cone('oorpunt' + s, (sx * 0.68, 0.0, 3.54), (0.18, 0.1, 0.3), T('glass'), 'ear' + s, rot=(0, sx * math.radians(-14), 0), verts=4, vrot=math.radians(45), ink=False)
between('brug', (-0.12, -0.7, 2.32), (0.12, -0.7, 2.32), 0.03, 0.03, GL, 'head', ink=False, verts=8)
# baret
sphere('baret', (0, -0.02, 2.88), (0.7, 0.6, 0.24), T('beret', rim=1), 'head', rot=(math.radians(-6), math.radians(7), 0), seg=32)
sphere('baretknop', (-0.04, -0.02, 3.1), (0.07, 0.07, 0.06), T('beret'), 'head', seg=12, thick=0.02)
# sjaal
torus('sjaal', (0, -0.02, 1.6), 0.5, 0.14, T('scarf', rim=1), 'body', scale=(1.0, 0.9, 1.1))
sphere('sjaalstaart', (0.16, -0.46, 1.22), (0.2, 0.07, 0.42), T('scarf', rim=1), 'body', rot=(0, math.radians(-6), 0))
# armen
SH = T('olive', rim=1); HD = T('shoe')
for s, sx in (('L', -1), ('R', 1)):
    between('boven' + s, (sx * 0.58, 0, 1.45), (sx * 0.72, 0, 1.12), 0.16, 0.14, SH, 'uarm' + s)
    between('onder' + s, (sx * 0.72, 0, 1.12), (sx * 0.76, -0.05, 0.84), 0.14, 0.13, SH, 'farm' + s)
    sphere('hand' + s, (sx * 0.76, -0.06, 0.74), (0.19, 0.17, 0.18), HD, 'farm' + s)
    sphere('duim' + s, (sx * 0.76 + (0.06 * sx if sx > 0 else 0.06 * sx), -0.2, 0.84), (0.07, 0.07, 0.1), HD, 'farm' + s, ink=False, seg=12)
# staart
tr = [0.26, 0.32, 0.34, 0.3]
for i in range(4):
    a = Vector(tp[i]); b = Vector(tp[i + 1]); mid = (a + b) / 2
    between('staart%d' % (i + 1), tp[i], tp[i + 1], tr[i] * (0.95 if i else 0.8), tr[i] * 1.05, OR if i < 3 else OR, 'tail%d' % (i + 1), verts=20, thick=0.03)
for i in range(1,4): sphere('staartknoop%d'%i, tp[i], (tr[i]*1.0,)*3, OR, 'tail%d'%i, thick=0.03)
sphere('staartpunt', tp[4], (0.27, 0.27, 0.3), CR, 'tail4', thick=0.03)
sphere('staartpunt-top', (tp[4][0], tp[4][1], tp[4][2] + 0.1), (0.25, 0.25, 0.26), CR, 'tail4', ink=False)

# ================= STROZAK-POP + PARACHUTE =================
swing = bpy.data.objects.new('swing', None); bpy.context.scene.collection.objects.link(swing)
BU, ST = T('burlap', rim=1), T('straw')
def pm(o):  # parent zonder verschuiving (swing staat op de oorsprong bij het bouwen)
    o.parent = swing; return o
hub = 0.0
tz = -1.75  # torso-midden t.o.v. hub
pm(cube('zak-romp', (0, 0, tz), (0.82, 0.46, 0.66), BU, world=True))
pm(cube('zak-hals', (0, 0, tz + 0.4), (0.2, 0.2, 0.2), BU, world=True, ink=False))
pm(sphere('zak-hoofd', (0, 0, tz + 0.72), (0.27, 0.25, 0.3), BU, world=True))
for sx in (-1, 1):
    pm(sphere('zak-oog%d' % sx, (sx * 0.1, -0.2, tz + 0.78), (0.07, 0.04, 0.07), T('white'), world=True, ink=True, seg=12, thick=0.012))
    pm(sphere('zak-pupil%d' % sx, (sx * 0.1, -0.235, tz + 0.78), (0.03, 0.02, 0.03), T('dark'), world=True, ink=False, seg=8))
for k in range(5):
    pm(cube('zak-steek%d' % k, (-0.12 + k * 0.06, -0.235, tz + 0.58 + (0.015 if k % 2 else -0.015)), (0.018, 0.012, 0.06), T('dark'), world=True, ink=False))
# naden
pm(cube('zak-naad1', (0, -0.235, tz), (0.02, 0.01, 0.62), T('glass'), world=True, ink=False))
pm(cube('zak-naad2', (0, -0.235, tz), (0.78, 0.01, 0.02), T('glass'), world=True, ink=False))
# armen + benen met stro-uiteinden, aan eigen draaipunten
limb_piv = {}
def limb(nm, px, pz, length, w, sx_tilt):
    piv = bpy.data.objects.new('piv-' + nm, None); bpy.context.scene.collection.objects.link(piv)
    piv.location = (px, 0, pz); piv.parent = swing
    c = cube('zak-' + nm, (px + sx_tilt * 0.02, 0, pz - length / 2), (w, 0.2, length), BU, world=True)
    c.parent = piv; c.matrix_parent_inverse = piv.matrix_world.inverted() if False else Matrix.Translation((-px, 0, -pz))
    for j in range(4):
        cc = cone('stro-%s%d' % (nm, j), (px + (j - 1.5) * w * 0.28, 0, pz - length - 0.07), (0.035, 0.035, 0.16), ST, world=True, ink=False, verts=4)
        cc.parent = piv; cc.matrix_parent_inverse = Matrix.Translation((-px, 0, -pz))
        cc.rotation_euler = (0, 0, 0)
    limb_piv[nm] = piv
limb('armL', -0.52, tz + 0.3, 0.55, 0.14, -1)
limb('armR', 0.52, tz + 0.3, 0.55, 0.14, 1)
limb('beenL', -0.2, tz - 0.33, 0.6, 0.24, 0)
limb('beenR', 0.2, tz - 0.33, 0.6, 0.24, 0)

# parachute-koepel
bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=1.0)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-4], context='VERTS')
for v in bm.verts: v.co.x *= 0.9; v.co.y *= 0.9; v.co.z *= 0.58
for f in bm.faces:
    c = f.calc_center_median()
    f.material_index = int(((math.atan2(c.y, c.x) + math.pi) / (2 * math.pi)) * 16) % 2
me = bpy.data.meshes.new('koepel'); bm.to_mesh(me); bm.free()
chute = bpy.data.objects.new('parachute', me); bpy.context.scene.collection.objects.link(chute)
me.materials.append(toon('ch1', C['chute1'], rim=1)); me.materials.append(toon('ch2', C['chute2'], rim=1))
for p in me.polygons: p.use_smooth = True
chute.location = (0, 0, 0.0); chute.parent = swing
# scalloped rand + fladder-shape keys
chute.shape_key_add(name='Basis')
for kn, ph in (('fladder1', 0.0), ('fladder2', 2.1)):
    sk = chute.shape_key_add(name=kn)
    for i, v in enumerate(me.vertices):
        ang = math.atan2(v.co.y, v.co.x)
        low = max(0.0, 1.0 - v.co.z / 0.45)
        d = low * 0.09 * math.sin(ang * 3 + ph)
        sk.data[i].co = Vector((v.co.x * (1 + 0.04 * low * math.cos(ang * 2 + ph)), v.co.y * (1 - 0.04 * low * math.cos(ang * 2 + ph)), v.co.z + d))
outline(chute, 0.03)
# lijnen
for k in range(8):
    a = k * math.tau / 8 + 0.2
    p1 = Vector((0.88 * math.cos(a), 0.88 * math.sin(a), 0.01))
    sx = 0.45 if math.cos(a) > 0 else -0.45
    p2 = Vector((sx * (1 if abs(math.cos(a)) > 0.3 else 0.3), 0, tz + 0.35))
    o = between('lijn%d' % k, p1, p2, 0.012, 0.012, T('glass'), world=True, ink=False, verts=6); o.parent = swing

# ================= OMGEVING =================
# lucht
m = bpy.data.materials.new('lucht'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 3; mr.inputs['From Max'].default_value = 44
cr = nt.nodes.new('ShaderNodeValToRGB')
cr.color_ramp.elements[0].color = hexc('#2f469a'); cr.color_ramp.elements[1].color = hexc('#101437')
nt.links.new(geo.outputs['Position'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value'])
nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 60, 14), rotation=(math.radians(90), 0, 0))
sky = bpy.context.object; sky.name = 'lucht'; sky.scale = (140, 100, 1); sky.data.materials.append(m)
# grond + heuvels
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 40, 0)); g = bpy.context.object; g.name = 'grond'
g.scale = (400, 200, 1); g.data.materials.append(toon('grond', C['ground'], shade=(0.5, 0.58, 0.8)))
for i, (x, y, sz, zz) in enumerate([(-14, 22, (30, 9, 2.6), -1.1), (16, 26, (34, 10, 3.2), -1.3), (0, 34, (50, 10, 3.6), -1.6)]):
    h = sphere('heuvel%d' % i, (x, y, zz), sz, toon('heuvel', C['hill'], shade=(0.6, 0.65, 0.85)), ink=False, world=True, seg=32)
# gras-plukjes
random.seed(7)
tm = toon('plukje', C['tuft'], shade=(0.5, 0.58, 0.8))
for i in range(60):
    x = random.uniform(-3.2, 3.2); y = random.uniform(-3.5, 6)
    if abs(x - X0) < 1.0 and -1.0 < y < 1.0 and False: continue
    h = random.uniform(0.12, 0.28)
    for j in range(3):
        cone('plukje', (x + j * 0.05 - 0.05, y, h / 2), (0.03, 0.03, h), tm, rot=(0, math.radians((j - 1) * 18), 0), verts=3, ink=False, world=True)
# maan (op de achtergrond, in beeld geplaatst)
CAM_Z, CAM_D0 = 2.4, 5.4
def at(u, v, d):
    W = 0.72 * (CAM_D0 + d); Hh = W * 1920 / 1080
    return Vector(((u - 0.5) * W, d, CAM_Z + (0.5 - v) * Hh)), W
mp, W = at(0.28, 0.23, 28)
sphere('maan', mp, (0.14 * W,) * 3, flat('maan', hexc('#C9CED8'), 1.0), ink=False, world=True, seg=48)
for cx, cy, r in ((-0.04, 0.03, 0.2), (0.03, -0.04, 0.12), (-0.07, -0.05, 0.08), (0.05, 0.06, 0.09)):
    sphere('krater', mp + Vector((cx * W, -0.1, cy * W)), (r * 0.7 * 0.14 * W * 1.0,) * 3, flat('krater', hexc('#A5ACB8'), 1.0), ink=False, world=True, seg=24).scale.y = 0.1
def glow(name, color, alpha):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); p = nt.nodes.new('ShaderNodeBsdfPrincipled')
    p.inputs['Base Color'].default_value = (0, 0, 0, 1); p.inputs['Emission Color'].default_value = color
    p.inputs['Emission Strength'].default_value = 1.0; p.inputs['Alpha'].default_value = alpha
    nt.links.new(p.outputs[0], out.inputs[0]); m.surface_render_method = 'BLENDED'
    return m
sphere('maanhalo', mp + Vector((0, 1, 0)), (0.22 * W,) * 3, glow('halo', (0.45, 0.55, 0.95, 1), 0.12), ink=False, world=True, seg=32)
# sterren
random.seed(3)
for i in range(22):
    u = random.uniform(0.02, 0.98); v = random.uniform(0.02, 0.46)
if True:
    pass
stars = []
for i in range(22):
    u = random.uniform(0.03, 0.97); v = random.uniform(0.02, 0.45)
    if abs(u - 0.28) < 0.2 and abs(v - 0.23) < 0.15: continue
    p, W2 = at(u, v, 40)
    s = sphere('ster', p, (random.uniform(0.05, 0.12) * W2 / 40,) * 3, flat('ster', (0.85, 0.9, 1, 1), 1.0), ink=False, world=True, seg=8)
    stars.append(s)

# mist: laaghangende doorschijnende vlekken
mm = glow('mist', (0.45, 0.55, 0.85, 1), 0.2)
_nt = mm.node_tree; _p = [n for n in _nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]
_lw = _nt.nodes.new('ShaderNodeLayerWeight'); _lw.inputs['Blend'].default_value = 0.3
_inv = _nt.nodes.new('ShaderNodeMath'); _inv.operation = 'MULTIPLY_ADD'; _inv.inputs[1].default_value = -1.0; _inv.inputs[2].default_value = 1.0
_mu = _nt.nodes.new('ShaderNodeMath'); _mu.operation = 'MULTIPLY'; _mu.inputs[1].default_value = 0.22
_p.inputs['Alpha'].default_value = 0.055
random.seed(11)
mists = []
for i in range(9):
    x = random.uniform(-4, 4); y = random.uniform(1.5, 9); z = random.uniform(0.15, 0.6)
    s = sphere('mist%d' % i, (x, y, z), (random.uniform(1.4, 2.6), random.uniform(0.8, 1.6), random.uniform(0.18, 0.35)), mm, ink=False, world=True, seg=16)
    s.location.x = x
    s.keyframe_insert('location', frame=1)
    s.location.x = x + random.uniform(0.7, 1.4) * random.choice((-1, 1))
    s.keyframe_insert('location', frame=NF)
    mists.append(s)

# ================= LICHT + CAMERA + WERELD =================
w = bpy.data.worlds.new('nacht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.35, 0.45, 0.85, 1); bg.inputs[1].default_value = 0.35
sun = bpy.data.lights.new('maanlicht', 'SUN'); sun.energy = 3.2; sun.angle = math.radians(9); sun.color = (0.78, 0.86, 1.0)
so = bpy.data.objects.new('maanlicht', sun); sc.collection.objects.link(so)
so.rotation_euler = Vector((0.6, 0.15, -0.78)).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.cameras.new('cam'); cam.lens = 50; cam.sensor_fit = 'HORIZONTAL'; cam.sensor_width = 36
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (0, -CAM_D0, CAM_Z); co.rotation_euler = (math.radians(90), 0, 0)
co.keyframe_insert('location', frame=1)
co.location = (0.12, -CAM_D0 + 0.55, CAM_Z - 0.04); co.keyframe_insert('location', frame=NF)

# ================= ANIMATIE =================
def smooth(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def key_pose(pb, prop, frame):
    pb.keyframe_insert(prop, frame=frame)

arm.rotation_mode = 'XYZ'
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='POSE')
PB = arm.pose.bones
Y = Vector((0, 1, 0))
def local_axis(name):
    m = arm.data.bones[name].matrix_local.to_3x3()
    return (m.inverted() @ Y).normalized()
LAX = {n: local_axis(n) for n in PB.keys()}
for n, pb in PB.items(): pb.rotation_mode = 'AXIS_ANGLE'
def rot(name, ang): PB[name].rotation_axis_angle = (ang, *LAX[name])

def dummy_hub(t):  # wereldpositie van de parachute-hub
    e = smooth(t / 4.6); e = 1 - (1 - e) ** 2.2
    return Vector((1.25 + 0.05 * math.sin(t * 1.3), 0.2, 4.6 + 4.6 * (1 - e)))

for f in range(1, NF + 1, 2):
    t = (f - 1) / FPS
    s = math.sin
    # lijf bob (root verplaatst langs lokale Y = wereld Z)
    PB['root'].location = (0, 0.035 * s(math.tau * t / 1.3) + 0.03 * smooth((t - 0.3) / 0.3) * 0, 0)
    rot('head', math.radians(3 * s(math.tau * t / 2.2) - 1.5 * smooth((t - 0.4) / 0.4)))
    rot('body', math.radians(1.2 * s(math.tau * t / 1.3 + 1)))
    # rechterarm wijst naar de pop
    hubz = dummy_hub(t).z
    target = -(140 - 40 * smooth((9 - hubz) / 4.6))  # graden, negatief = naar rechts/omhoog
    lift = smooth((t - 0.25) / 0.55)
    wave = 6 * s(math.tau * t * 1.4) * smooth((t - 0.8) / 0.4)
    rot('uarmR', math.radians(target) * lift + math.radians(wave))
    rot('farmR', math.radians(-12) * lift + math.radians(-8 * s(math.tau * t * 1.4 + 1) * lift))
    rot('uarmL', math.radians(4 + 4 * s(math.tau * t / 1.3 + 2)))
    rot('farmL', math.radians(3 * s(math.tau * t / 1.3 + 3)))
    # staart: golf door de ketting, extra kwispel rond 0.6-2s
    burst = 1 + 1.6 * smooth((t - 0.5) / 0.3) * (1 - smooth((t - 2.2) / 0.8))
    for i in range(4):
        a = (7 + 3 * i) * burst
        rot('tail%d' % (i + 1), math.radians(a * s(math.tau * t / 0.9 * (1 if burst > 1.4 else 0.6) - i * 0.7) + (4 if i == 0 else 0)))
    # oren: flikker
    ear = lambda t0, w=0.28: math.exp(-((t - t0) / (w / 2.5)) ** 2)
    rot('earR', math.radians(-22 * ear(1.5) + 2 * s(math.tau * t / 1.9)))
    rot('earL', math.radians(24 * ear(3.2) + 2 * s(math.tau * t / 1.7 + 1)))
    for n in PB.keys():
        key_pose(PB[n], 'rotation_axis_angle', f)
    key_pose(PB['root'], 'location', f)
# knipperen
for tb in (1.1, 2.7, 4.2):
    fb = int(tb * FPS) + 1
    for e in ('eyeL', 'eyeR'):
        for df, v in ((-2, 1.0), (0, 0.08), (2, 1.0)):
            PB[e].scale = (1, v, 1) if False else (1, 1, v)
            # lokale as: bone wijst +Z -> lokale Y is wereld-Z, dus schalen op Y
            PB[e].scale = (1, v, 1)
            PB[e].keyframe_insert('scale', frame=fb + df)
bpy.ops.object.mode_set(mode='OBJECT')

# pop + parachute: afdaling, slingeren, fladder, ledematen
for f in range(1, NF + 1, 2):
    t = (f - 1) / FPS
    swing.location = dummy_hub(t)
    swing.rotation_euler = (math.radians(3 * math.sin(t * 1.9 + 1)), math.radians(6 * math.sin(t * 1.5)), math.radians(4 * math.sin(t * 1.1)))
    swing.keyframe_insert('location', frame=f); swing.keyframe_insert('rotation_euler', frame=f)
    for nm, ph in (('armL', 0.0), ('armR', 1.2), ('beenL', 2.4), ('beenR', 3.6)):
        limb_piv[nm].rotation_euler = (0, math.radians(10 * math.sin(t * 2.6 + ph) + (14 if 'arm' in nm and nm[-1] == 'R' else -14 if 'arm' in nm else 0)), 0)
        limb_piv[nm].keyframe_insert('rotation_euler', frame=f)
    chute.data.shape_keys.key_blocks['fladder1'].value = 0.5 + 0.5 * math.sin(t * 5.2)
    chute.data.shape_keys.key_blocks['fladder2'].value = 0.5 + 0.5 * math.sin(t * 4.1 + 2)
    chute.data.shape_keys.key_blocks['fladder1'].keyframe_insert('value', frame=f)
    chute.data.shape_keys.key_blocks['fladder2'].keyframe_insert('value', frame=f)

# stro-deeltjes
random.seed(21)
sm = toon('stro-deeltje', C['straw'], shade=(0.7, 0.7, 0.8))
for i in range(36):
    t0 = random.uniform(0.35, 4.3); dur = random.uniform(1.0, 1.7)
    hp = dummy_hub(t0)
    start = hp + Vector((random.uniform(-0.55, 0.55), random.uniform(-0.1, 0.2), -1.75 + random.uniform(-0.9, 0.3)))
    o = cube('stro%d' % i, start, (0.2, 0.025, 0.025), sm, ink=False, world=True)
    drift = Vector((random.uniform(-0.6, 0.6), random.uniform(-0.2, 0.2), -random.uniform(1.0, 1.8)))
    f0, f1 = int(t0 * FPS) + 1, min(NF, int((t0 + dur) * FPS) + 1)
    o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=max(1, f0 - 1))
    o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=f0)
    o.location = start; o.rotation_euler = (0, 0, random.uniform(0, 3)); o.keyframe_insert('location', frame=f0); o.keyframe_insert('rotation_euler', frame=f0)
    o.location = start + drift; o.rotation_euler = (random.uniform(-2, 2), random.uniform(-2, 2), random.uniform(2, 8))
    o.keyframe_insert('location', frame=f1); o.keyframe_insert('rotation_euler', frame=f1)
    o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=min(NF, f1 + 1))

# ================= RENDER-INSTELLINGEN =================
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try: sc.render.engine = eng; break
    except TypeError: continue
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
try: sc.eevee.taa_render_samples = 24
except Exception: pass
for attr, val in (('use_shadows', True), ('use_raytracing', False), ('use_gtao', False)):
    try: setattr(sc.eevee, attr, val)
    except Exception: pass
sc.render.image_settings.file_format = 'PNG'
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print('OPGESLAGEN', OUT, 'engine', sc.render.engine)
