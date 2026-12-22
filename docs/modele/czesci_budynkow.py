# Czesci budynkow (925): komin, narozniki, kalenica, okap, lukarna, portal, schody, waga, brama z ciosow.
# blender -b --factory-startup -P docs/modele/czesci_budynkow.py -- WYJSCIE.glb [PODGLAD.png]
# Wspolrzedne jak w grze: x w prawo, y w gore, z do kamery; siatki nazwane czesc__material, w kolorach wierzcholkow ton kamienia razy cien z zakamarkow (AO).
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix, noise
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; POD = A[1] if len(A) > 1 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
PARTS = {}; R = random.Random(925)
G = lambda x, y, z: Vector((x, -z, y))

def siatka(part, mat):
    k = part + '__' + mat
    if k not in PARTS:
        bm = bmesh.new(); bm.loops.layers.float_color.new('Ton'); PARTS[k] = bm
    return PARTS[k]

def dolacz(part, mat, bm, ton=1.0, faza=.66):
    """dopisuje bryle do czesci; waskie scianki (fazy) sa ciemniejsze, jak spoina"""
    dst = siatka(part, mat); L = dst.loops.layers.float_color['Ton']; vm = {}
    for v in bm.verts: vm[v] = dst.verts.new(v.co)
    for f in bm.faces:
        try: n = dst.faces.new([vm[v] for v in f.verts])
        except ValueError: continue
        t = ton * (faza if f.tag else 1)
        for l in n.loops: l[L] = (t, t, t, 1)
    bm.free()

def kamien(part, mat, x, y, z, w, h, d, ry=0, j=.03, b=.035, ton=None, rx=0, rz=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h)) + Vector([(R.random() - .5) * j for _ in range(3)])
    b = min(b, min(w, h, d) * .22); r = bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=1, affect='EDGES', profile=.5)
    for f in bm.faces: f.tag = False
    for f in r['faces']: f.tag = True
    M = Matrix.Translation(G(x, y, z)) @ Matrix.Rotation(ry, 4, 'Z') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(-rz, 4, 'Y')
    bmesh.ops.transform(bm, matrix=M, verts=bm.verts[:]); dolacz(part, mat, bm, ton if ton else .8 + R.random() * .26)

def obrot(part, mat, prof, n, x=0, y=0, z=0, ton=1.0, k0=0, k1=2 * math.pi, faluj=0):
    """bryla obrotowa z profilu [(promien, wysokosc)]"""
    bm = bmesh.new(); pelne = abs(k1 - k0 - 2 * math.pi) < 1e-6; m = n if pelne else n + 1; rz = []
    for i in range(m):
        a = k0 + (k1 - k0) * i / n; f = 1 + (R.random() - .5) * faluj
        rz.append([bm.verts.new(G(x + math.cos(a) * r * f, y + h, z + math.sin(a) * r * f)) for r, h in prof])
    for i in range(n):
        p, q = rz[i], rz[(i + 1) % m]
        for s in range(len(prof) - 1):
            try: bm.faces.new([p[s], p[s + 1], q[s + 1], q[s]])
            except ValueError: pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); dolacz(part, mat, bm, ton)

def rura(part, mat, pts, r, n=6, ton=1.0):
    """pret albo ogniwo wzdluz lamanej w ukladzie gry"""
    bm = bmesh.new(); P = [G(*p) for p in pts]; zam = (P[0] - P[-1]).length < 1e-6
    if zam: P = P[:-1]
    ring = []
    for i, p in enumerate(P):
        t = ((P[(i + 1) % len(P)] if zam or i < len(P) - 1 else p) - (P[i - 1] if zam or i > 0 else p)).normalized()
        u = t.cross(Vector((.13, .37, .92))).normalized(); w = t.cross(u); rr = r[i] if isinstance(r, list) else r
        ring.append([bm.verts.new(p + (u * math.cos(a) + w * math.sin(a)) * rr) for a in [k * 2 * math.pi / n for k in range(n)]])
    for i in range(len(P) if zam else len(P) - 1):
        a, b = ring[i], ring[(i + 1) % len(P)]
        for k in range(n): bm.faces.new([a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]])
    if not zam:
        bm.faces.new(ring[0]); bm.faces.new(ring[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); dolacz(part, mat, bm, ton)

# --- komin: przekroj .66, wierzch trzonu na y=0, w dol do -3.8
def komin():
    a, g, y = .33, .2, -3.8; i = 0
    while y < -.02:
        h = min(.22 + R.random() * .07, -y)
        for k in range(4):
            L = 2 * a - g; ile = 2 if (i + k) % 2 else 1; s0 = -a + (g if i % 2 else 0)
            for q in range(ile):
                l = L / ile; s = s0 + l * (q + .5) + R.uniform(-.01, .01); o = a - g / 2 + R.random() * .025; c, sn = [(1, 0), (0, 1), (-1, 0), (0, -1)][k]
                x, z = (s * c - o * sn, s * sn + o * c); kamien('komin', 'ciosy', x, y + h / 2, z, (l if k % 2 == 0 else g) - .012, h - .014, (g if k % 2 == 0 else l) - .012)
        y += h; i += 1
    for (w, h, y0) in [(.86, .13, 0), (.98, .1, .13)]:
        for sx in (-1, 1): kamien('komin', 'ciosy', sx * w / 4, y0 + h / 2, 0, w / 2 - .01, h, w, ton=1.02)
    for sx in (-1, 1): obrot('komin', 'glina', [(.075, 0), (.105, 0), (.1, .22), (.125, .25), (.125, .31), (.075, .31), (.07, .02)], 9, sx * .2, .22, 0, .9)
# --- naroznik z ciosow: rog w (0,0), kamienie ida w -x i -z; wierzch na y=0
def naroznik():
    y = 0; i = 0
    while y > -4.6:
        h = .3 + R.random() * .08; dl = .5 + R.random() * .14; kr = .26 + R.random() * .06; w, d = (dl, kr) if i % 2 else (kr, dl)
        kamien('naroznik', 'ciosy', .055 - w / 2, y - h / 2, .055 - d / 2, w, h - .016, d, b=.03); y -= h; i += 1
# --- kalenica: gasiory na 1 pole wzdluz z, od 0 do 1; okap: rzad dachowek na 1 pole wzdluz z, x = w dol polaci
def kalenica():
    for i in range(3):
        L = .4; x0 = i / 3; r = .15 + R.random() * .012; t = .82 + R.random() * .3; bm = bmesh.new(); ring = []
        for e, (zz, rr) in enumerate([(x0, r), (x0 + L, r * .86)]):
            ring.append([bm.verts.new(G(math.cos(a) * rr * 1.12, math.sin(a) * rr - .05 + (0 if e else .018), zz)) for a in [k * math.pi / 6 for k in range(7)]])
            ring.append([bm.verts.new(G(math.cos(a) * (rr - .03) * 1.12, math.sin(a) * (rr - .03) - .05 + (0 if e else .018), zz)) for a in [k * math.pi / 6 for k in range(7)]])
        for k in range(6):
            bm.faces.new([ring[0][k], ring[0][k + 1], ring[2][k + 1], ring[2][k]]); f = bm.faces.new([ring[0][k], ring[0][k + 1], ring[1][k + 1], ring[1][k]]); f.tag = True
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); dolacz('kalenica', 'dach', bm, t)
def okap():
    n = 6
    for i in range(n):
        w = 1 / n; l = .3 + R.random() * .055; kamien('okap', 'dach', .02 + l / 2 - .22, .03 + R.random() * .012, (i + .5) * w, l, .038, w - .012, j=.012, b=.012, rz=R.uniform(-.05, .02))
# --- lukarna: szczytowa, front w plaszczyznie z=0, cofa sie w -z; okno wstawia gra (srodek y=.62)
def lukarna():
    W, H, D, P = .62, 1.02, 2.2, .62
    bm = bmesh.new(); v = [bm.verts.new(G(*p)) for p in [(-W, -.6, 0), (W, -.6, 0), (W, H, 0), (0, H + P, 0), (-W, H, 0), (-W, -.6, -D), (W, -.6, -D), (W, H, -D), (0, H + P, -D), (-W, H, -D)]]
    for q in [(0, 1, 2, 3, 4), (1, 6, 7, 2), (0, 4, 9, 5)]: bm.faces.new([v[k] for k in q])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); dolacz('lukarna', 'tynk', bm)
    for s in (-1, 1):
        kamien('lukarna', 'dab', s * (W - .04), H / 2 - .1, .02, .13, H + .3, .13, j=.01, b=.02); a = math.atan2(P, W); L = math.hypot(W + .2, P + .2)
        kamien('lukarna', 'dab', s * (W + .1) / 2, H + P / 2 + .02, .17, L, .13, .08, rz=-s * a, j=.01, b=.02)
        for i in range(6): kamien('lukarna', 'dach', s * (W + .16) / 2, H + P / 2 + .07, .12 - i * .4, L + .06, .07, .4, rz=-s * a, j=.02, b=.02)
    kamien('lukarna', 'dab', 0, H, .02, W * 2, .12, .13, j=.01, b=.02); kamien('lukarna', 'dab', 0, .16, .04, W * 2, .12, .16, j=.01, b=.02)
# --- portal lukowy wokol drzwi 1.65 x 2.4: osciez z ciosow i klince; plaszczyzna z=0
def portal():
    r, w, y = .84, .36, 0; ys = 2.4 - .84
    for s in (-1, 1):
        y = 0; i = 0
        while y < ys - .05:
            h = min(.34 + R.random() * .08, ys - y); l = w + (.14 if i % 2 else 0); kamien('portal', 'ciosy', s * (r + l / 2), y + h / 2, .06, l, h - .016, .34); y += h; i += 1
    n = 9
    for i in range(n):
        a = math.pi * (i + .5) / n; k = .16 if i == n // 2 else (.06 if i % 2 else 0); ro = w + k; rr = r + ro / 2
        kamien('portal', 'ciosy', math.cos(a) * rr, ys + math.sin(a) * rr, .06 + (.05 if k > .1 else 0), math.pi * rr / n - .012, ro, .34 + (.08 if k > .1 else 0), rz=a - math.pi / 2)
# --- schody: trzy stopnie, szerokosc 2, zejscie w +z
def schody():
    for i in range(3):
        W = 1.7 + i * .28; n = 3; x = -W / 2; cz = [R.uniform(.8, 1.2) for _ in range(n)]; s = sum(cz)
        for c in cz:
            l = W * c / s; kamien('schody', 'ciosy', x + l / 2, .43 - i * .15, .12 + i * .3, l - .012, .16, .42, b=.03, j=.035); x += l
# --- brama z ciosow: swiatlo 6 x 3.6, dwa pylony i luk ostry; plaszczyzna z=0, dol y=0
def brama():
    for s in (-1, 1):
        y = 0; i = 0
        while y < 4.6:
            h = min(.42 + R.random() * .12, 4.6 - y); k = .62 if i % 2 else .5
            for (xo, k) in ([(-.31, .62), (.31, .62)] if i % 2 else [(-.4, .36), (0, .42), (.4, .36)]): kamien('brama', 'ciosy', s * 3.62 + xo, y + h / 2, 0, k - .012, h - .016, 1.12 + (.08 if i % 2 else 0), b=.045, j=.04)
            y += h; i += 1
        for (w, h, y0) in [(1.6, .24, 4.6), (1.86, .2, 4.84)]: kamien('brama', 'ciosy', s * 3.62, y0 + h / 2, 0, w, h, w, ton=1)
        obrot('brama', 'ciosy', [(.46, 0), (.4, .25), (.2, .4), (.34, .62), (.3, .86), (.02, 1.5)], 8, s * 3.62, 5.04, 0, .95)
        n = 8; r = 5.1; cx = -s * 2.08; a0 = 0; a1 = math.acos(2.08 / r)
        for i in range(n):
            a = a0 + (a1 - a0) * (i + .5) / n; rr = r + .3; kamien('brama', 'ciosy', cx + s * math.cos(a) * rr, .2 + math.sin(a) * rr, 0, .6, r * (a1 - a0) / n - .01, .9 + (.12 if i % 2 else 0), rz=s * a, b=.04)
    kamien('brama', 'ciosy', 0, 5.12, .02, .7, 1.05, 1.14, ton=1.08)
# --- waga: srodek trzonu w 0, posadzka y=0; trzon siega w przepasc
def waga():
    T = 2.6; y = -7
    while y < T - .35:
        h = .5; r = .9 - (y + 7) / (T + 7) * .26; n = 8; f = R.random()
        for i in range(n):
            a = (i + f) * 2 * math.pi / n; kamien('waga', 'ciosy', math.cos(a) * (r - .17), y + h / 2, math.sin(a) * (r - .17), .34, h - .02, 2 * math.pi * r / n - .02, ry=-a, b=.04)
        y += h
    for yy, r in [(-3.4, .88), (-.7, .82), (T - .3, .78)]:
        obrot('waga', 'braz', [(r - .1, -.16), (r, -.16), (r + .05, -.1), (r - .02, -.04), (r - .02, .04), (r + .05, .1), (r, .16), (r - .1, .16)], 16, 0, yy, 0)
        for i in range(8): obrot('waga', 'braz', [(0, .05), (.05, .035), (.06, 0)], 6, math.cos(i * .785) * (r), yy + .15, math.sin(i * .785) * r, 1.15)
    obrot('waga', 'braz', [(.62, 0), (.66, .1), (.5, .2), (.36, .34), (.3, .7), (.4, .82), (.42, .95), (.26, 1.1), (.14, 1.3), (.2, 1.42), (.14, 1.56), (.02, 2.1)], 14, 0, T - .1, 0)
    k = .07; ram = [(t * 2.9, T + .55 + t * 2.9 * k + .24 * math.cos(abs(t) * math.pi) * (1 if abs(t) < .5 else .6) - .05, 0) for t in [i / 12 - 1 for i in range(25)]]
    rura('waga', 'braz', ram, [.09 + .1 * (1 - abs(i / 12 - 1)) + (.03 if i % 6 == 0 else 0) for i in range(25)], 8)
    for s in (-1, 1):
        X = s * 2.9; Y = T + .3 + s * 2.9 * k; obrot('waga', 'braz', [(0, .3), (.14, .25), (.2, .1), (.2, -.08), (.12, -.22), (0, -.26)], 10, X, Y, 0, 1.1)
        rura('waga', 'braz', [(X + s * .1, Y + .1, 0), (X + s * .36, Y + .22, 0), (X + s * .5, Y + .46, 0), (X + s * .38, Y + .66, 0), (X + s * .22, Y + .56, 0)], [.09, .08, .07, .05, .03], 6)
        for i in range(3):
            a = i * 2.094 + .5; p0 = Vector((X, Y - .22, 0)); p1 = Vector((X + math.cos(a) * 1.05, Y - 2.3, math.sin(a) * 1.05)); n = 13; d = (p1 - p0) / n; bok = d.cross(Vector((0, 1, .2))).normalized(); b2 = d.cross(bok).normalized()
            for q in range(n):
                c = p0 + d * (q + .5); u = bok if q % 2 else b2; rura('waga', 'zelazo', [tuple(c + d * .62 * math.cos(t) + u * .05 * math.sin(t)) for t in [w * 2 * math.pi / 7 for w in range(8)]], .018, 4)
        obrot('waga', 'braz', [(0, -.42), (.3, -.4), (.72, -.27), (1, -.04), (1.1, .08), (1.17, .1), (1.16, .16), (1.06, .15), (.9, -.02), (.6, -.16), (0, -.2)], 20, X, Y - 2.4, 0)
        for i in range(26):
            a = R.random() * 6.283; r = math.sqrt(R.random()) * .82; kamien('waga', 'zar', X + math.cos(a) * r, Y - 2.42 + (1 - r) * .34 + R.random() * .06, math.sin(a) * r, .24 + R.random() * .16, .2, .22 + R.random() * .12, ry=R.random() * 3, j=.09, b=.05, ton=.45 + R.random() * .7)

for f in (komin, naroznik, kalenica, okap, lukarna, portal, schody, brama, waga): f()
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.device = 'CPU'
if sc.world is None: sc.world = bpy.data.worlds.new('s')
sc.world.light_settings.distance = .6
MAT = bpy.data.materials.new('m'); OB = {}
for k, bm in PARTS.items():
    me = bpy.data.meshes.new(k); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(k, me); sc.collection.objects.link(o); me.materials.append(MAT); OB[k] = o
    me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
bpy.context.view_layer.update()
for part in sorted({k.split('__')[0] for k in OB}):
    for k, o in OB.items(): o.hide_render = k.split('__')[0] != part
    for k, o in OB.items():
        if k.split('__')[0] != part: continue
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; o.data.color_attributes.active_color = o.data.color_attributes['Col']
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); C = o.data.color_attributes['Col'].data; T = o.data.color_attributes['Ton'].data
        for i in range(len(C)):
            v = (.3 + .7 * C[i].color[0]) * T[i].color[0]; C[i].color = (v, v, v, 1)
        o.data.color_attributes.remove(o.data.color_attributes['Ton'])
for o in OB.values(): o.hide_render = False
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_texcoords=False, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True)
print('TROJKATY', {k: sum(len(p.vertices) - 2 for p in o.data.polygons) for k, o in OB.items()})
if POD:
    nt = MAT; nt.use_nodes = True; t = nt.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); a = t.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; t.links.new(a.outputs[0], b.inputs[0])
    X = {'komin': 0, 'naroznik': 2, 'kalenica': 3.4, 'okap': 4.8, 'lukarna': 6.8, 'portal': 9.6, 'schody': 12.6, 'brama': 18.6, 'waga': 28}
    Y0 = {'komin': 3.8, 'naroznik': 4.6}
    for k, o in OB.items(): p = k.split('__')[0]; o.location = G(X[p], Y0.get(p, 0), 0)
    s = bpy.data.lights.new('s', 'SUN'); s.energy = 3; so = bpy.data.objects.new('s', s); so.rotation_euler = (.8, .2, .6); sc.collection.objects.link(so)
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 34; co = bpy.data.objects.new('c', c); co.location = G(15.5, 14, 16); co.rotation_euler = (math.radians(50), 0, 0); sc.collection.objects.link(co); sc.camera = co
    sc.world.use_nodes = True; sc.cycles.samples = 24; sc.render.resolution_x = 2000; sc.render.resolution_y = 760; sc.render.filepath = POD; bpy.ops.render.render(write_still=True)
