"""Clothes with cloth physics, hair and jewellery for the lamp people. Sizes are in the skeleton's own space (about 1.4 high)."""
import bpy, math, os
import numpy as np
from mathutils import Vector, Euler
import engine as kit, diya as D
from diya import col, clay, MB, S1, TAU
CLOTHS = []
def fabric(name, c, **k): return clay(name, c, rough=.85, noise=.10, bump=.10, scale=45, sss=.0, **k)
def solid(n, body=None):
    """Lets cloth rest on the character's body."""
    o = body or kit.BODY[n]; g = bpy.data.collections.get(n+'_solid') or bpy.data.collections.new(n+'_solid')
    if o.name not in g.objects: g.objects.link(o)
    if not any(m.type == 'COLLISION' for m in o.modifiers): o.modifiers.new('col', 'COLLISION'); o.collision.thickness_outer = .006; o.collision.thickness_inner = .02; o.collision.cloth_friction = 12
def cloth(o, pin, mass=.18, stiff=14, bend=.35, thick=.010, quality=7, damp=1.2):
    vg = o.vertex_groups.new(name='pin'); [vg.add([i], w, 'REPLACE') for i, w in enumerate(pin) if w > 0]; m = o.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = quality; s.mass = mass; s.tension_stiffness = s.compression_stiffness = stiff; s.shear_stiffness = stiff*.4; s.bending_stiffness = bend; s.air_damping = damp; s.tension_damping = s.compression_damping = 6; s.vertex_group_mass = 'pin'; c = m.collision_settings; c.distance_min = .006; c.collision_quality = 3; c.collection = bpy.data.collections.get(o.name.split('_')[0]+'_solid');   # only its own wearer: much faster
    c.use_self_collision = False
    q = o.modifiers.new('thick', 'SOLIDIFY'); q.thickness = thick; q.offset = 1; u = o.modifiers.new('soft', 'SUBSURF'); u.levels = u.render_levels = 1; CLOTHS.append(o)
def skirt(n, color, border, z0=.605, z1=.085, r0=.222, r1=.40, pleats=18, depth=.020, bands=(.055, .115), rep=40, gather=0., **k):
    """Ghagra or dhoti: pleated cloth, held at the waist."""
    arm = kit.ARM[n]; pel = kit.bone(arm, 'pelvis'); NS, NR = 144, 30; mt = fabric(n+'_skirt', color, band=(border, [z1+b for b in bands]), rep=rep, dot=.010); B = MB(); rings = []
    for i in range(NR+1):
        u = i/NR; rr = r0+(r1-r0)*u**.85; ring = []
        for j in range(NS):
            a = TAU*j/NS; fr = max(0, -math.sin(a))**3; p = math.cos(pleats*a)*depth*S1(u, .02, .5)*(1+gather*fr); ring.append(Vector(((rr+p)*math.cos(a), (rr+p)*math.sin(a)*.93, z0+(z1-z0)*u)))
        rings.append(ring)
    B.grid(rings, mt, {pel: 1}, cap=False); o = B.obj(n+'_skirt', arm=arm); cloth(o, [1 if i < NS*2 else (.6 if i < NS*3 else 0) for i in range(NS*(NR+1))], **k)
    # hidden stiff petticoat, so the cloth does not fall in between the legs
    if os.environ.get('PETTI', '1') == '1':
        U = MB(); U.grid([[Vector(((r0-.045+(r1-r0)*.38*(i/8))*math.cos(q), (r0-.045+(r1-r0)*.38*(i/8))*.93*math.sin(q), z0-.10+(z1+.13-z0)*(i/8))) for q in (TAU*j/40 for j in range(32))] for i in range(9)], mt, {pel: 1}, cap=False); uo = U.obj(n+'_petticoat', arm=arm); uo.hide_render = True
        p = max(uo.data.polygons, key=lambda p: p.center.x)
        if p.normal.x < 0: uo.data.flip_normals()       # must look outwards or it sucks the cloth in
        print('P petticoat normal', round(p.normal.x, 2)); solid(n, uo)
    W = MB(); W.grid([[Vector(((r0+.012+.022*math.cos(b))*math.cos(a), (r0+.012+.022*math.cos(b))*math.sin(a)*.93, z0-.012+.030*math.sin(b))) for a in (TAU*j/48 for j in range(48))] for b in (TAU*i/12 for i in range(13))], fabric(n+'_belt', border), {pel: 1}, cap=False); W.obj(n+'_belt', arm=arm); return o
def drape(n, path, width, color, border, pinned, **k):
    """A long cloth along a path (point, side direction); pinned = part of the length that stays put."""
    arm = kit.ARM[n]; sp = kit.bone(arm, 'spine3'); NL, NW = 64, 9; P = [Vector(p) for p, _ in path]; Sd = [Vector(s).normalized() for _, s in path]
    def cm(A, u):
        i = min(len(A)-2, int(u)); f = u-i; q = [A[max(0, min(len(A)-1, i+j))] for j in (-1, 0, 1, 2)]; return .5*((2*q[1])+(q[2]-q[0])*f+(2*q[0]-5*q[1]+4*q[2]-q[3])*f*f+(3*q[1]-q[0]-3*q[2]+q[3])*f**3)
    V, pin = [], []
    for i in range(NL+1):
        u = i/NL; p, s = cm(P, u*(len(P)-1)), cm(Sd, u*(len(P)-1)).normalized(); w = width*(1 if not pinned[0] < u < pinned[1] else .82)
        for j in range(NW+1): q = j/NW-.5; V.append(p+s*q*w+Vector((0, -.006 if p.y < 0 else .006, .004))*math.cos(q*18)); pin.append(1 if pinned[0] <= u <= pinned[1] or any(abs(u-x) < .012 for x in pinned[2:]) else 0)
    B = MB(); F = [(i*(NW+1)+j, i*(NW+1)+j+1, (i+1)*(NW+1)+j+1, (i+1)*(NW+1)+j) for i in range(NL) for j in range(NW)]; B.add(V, F, fabric(n+'_drape', color), {sp: 1}); eb = fabric(n+'_drapeb', border); o = B.obj(n+'_drape', arm=arm); o.data.materials.append(eb)
    for k_, p in enumerate(o.data.polygons):
        i, j = k_//NW, k_ % NW
        if j in (0, NW-1) or i < 3 or i >= NL-3: p.material_index = 1
    cloth(o, pin, **k); return o
def hair(n, top, side, back, color, thick=.035, part=True):
    """Hair as a smooth cap; the hairline is given as angles from the front of the face."""
    arm = kit.ARM[n]; hb = kit.bone(arm, 'head'); r = D.HEAD_R; NP, NT = 72, 26; rings = []; cv = []
    for i in range(NT+1):
        ring = []
        for j in range(NP):
            p = TAU*j/NP; up = math.cos(p); t0 = math.radians(side+(top-side)*max(0, up)**1.6 if up > 0 else side+(back-side)*(-up)**1.2); t = t0+(math.radians(179.5)-t0)*(i/NT); d = Vector((math.sin(t)*math.sin(p), -math.cos(t), math.sin(t)*math.cos(p))); g = thick*S1(math.degrees(t-t0), -2, 13)
            if part and up > 0: g -= .016*math.exp(-(d.x/.05)**2)*S1(math.degrees(t-t0), 0, 8)
            g += .004*math.sin(p*36+t*3); k = 1+g/r; ring.append(Vector((d.x*r*1.05*k, -.015+d.y*r*.94*k, D.HEAD_Z+d.z*r*.93*k)))
        rings.append(ring)
    B = MB(); hm = clay(n+'_hair', color, rough=.42, noise=.2, bump=.35, scale=30); B.grid(rings, hm, {hb: 1}, cap=False); return B.obj(n+'_hair', arm=arm)
def braid(n, path, color, ribbon, r0=.062):
    arm = kit.ARM[n]; hb, sp = kit.bone(arm, 'head'), kit.bone(arm, 'spine3'); hm = clay(n+'_hair', color); B = MB(); P = [Vector(p) for p in path]; K = 11
    def at(u): x = u*(len(P)-1); i = min(len(P)-2, int(x)); return P[i].lerp(P[i+1], x-i)
    for i in range(K):
        u = i/(K-1); p = at(u); d = (at(min(1, u+.05))-at(max(0, u-.05))).normalized(); s = d.cross(Vector((0, -1, 0))).normalized(); w = {hb: 1-S1(u, .05, .6), sp: S1(u, .05, .6)}; q = r0*(1-.45*u)
        for sg in (1, -1): B.ell(p+s*sg*q*.42+d*sg*q*.22, (q*.62, q*.72, q*.88), hm, w, rot=(d.to_track_quat('Z', 'Y').to_euler()), seg=14, n=9)
    e = at(1); w = {sp: 1}; rb = fabric(n+'_ribbon', ribbon); B.ell(e+Vector((0, 0, -.030)), (.034, .034, .022), rb, w, seg=14, n=8); B.ell(e+Vector((0, 0, -.085)), (.026, .026, .055), hm, w, seg=14, n=9)
    for sg in (1, -1): B.ell(e+Vector((sg*.045, -.012, -.028)), (.042, .014, .026), rb, w, rot=Euler((0, sg*.5, 0)), seg=14, n=8)
    return B.obj(n+'_braid', arm=arm)
def flowers(n, centre, rad, count, colors, normal):
    """Ring of small flowers (gajra)."""
    arm = kit.ARM[n]; hb = kit.bone(arm, 'head'); nm = Vector(normal).normalized(); u = nm.orthogonal().normalized(); v = nm.cross(u); B = MB(); c = Vector(centre)
    for i in range(count):
        a = TAU*i/count; p = c+(u*math.cos(a)+v*math.sin(a))*rad; m = clay('gaj%s%d' % (n, i % len(colors)), colors[i % len(colors)], rough=.8, bump=0)
        for k in range(5): b = TAU*k/5; B.ell(p+(u*math.cos(b)+v*math.sin(b))*.013+nm*.008, (.014,)*3, m, {hb: 1}, seg=8, n=6)
        B.ell(p+nm*.018, (.009,)*3, clay('gajc', col('ffb703'), bump=0), {hb: 1}, seg=8, n=6)
    return B.obj(n+'_gajra', arm=arm)
def rings(n, bone_a, bone_b, places, rad, colors, thick=.009):
    """Bangles or anklets around a limb."""
    arm = kit.ARM[n]; bs = arm.data.bones; B = MB()
    for s in 'lr':
        a, b = (bs[kit.bone(arm, f'{x}_{s}')].head_local for x in (bone_a, bone_b)); d = (b-a).normalized(); u = d.orthogonal().normalized(); v = d.cross(u)
        for i, t in enumerate(places): c = a.lerp(b, t); m = clay('bang%s%d' % (n, i % len(colors)), colors[i % len(colors)], rough=.25, bump=0, noise=0, coat=.6); B.grid([[c+(u*math.cos(q)+v*math.sin(q))*(rad+thick*math.cos(w))+d*thick*math.sin(w) for q in (TAU*j/28 for j in range(28))] for w in (TAU*k/10 for k in range(11))], m, {kit.bone(arm, f'{bone_a}_{s}'): 1}, cap=False)
    return B.obj(f'{n}_rings_{bone_a}', arm=arm)
def dot(n, z, size, color):
    arm = kit.ARM[n]; B = MB(); B.ell((0, 0, 0), (size[0], .007, size[1]), clay(n+'_dot', color, bump=0, rough=.4), seg=18, n=10); o = B.obj(n+'_tilak'); D.bone_child(o, arm, kit.bone(arm, 'head'), D.surf(0, z)); return o
def earrings(n, color):
    arm = kit.ARM[n]; hb = kit.bone(arm, 'head'); B = MB(); m = clay('gold', color, rough=.22, bump=0, noise=0, coat=.6)
    for sg in (1, -1): p = Vector((sg*(D.HEAD_R*1.0+.045), .015, D.HEAD_Z-.075)); B.ell(p, (.020,)*3, m, {hb: 1}, seg=14, n=9); B.lathe([(.004, -.022), (.030, -.062), (.033, -.070), (.004, -.066)], m, {hb: 1}, p, seg=18)
    return B.obj(n+'_ears', arm=arm)
GOLD = col('e0a526')
def dress_chimni(n='Chimni'):
    solid(n); hc = col('1a0f0a'); hair(n, 50, 74, 118, hc); braid(n, [(.17, .25, .95), (.30, .12, .90), (.285, -.10, .84), (.235, -.215, .75), (.205, -.265, .64)], hc, col('d62839')); flowers(n, (.215, .245, .975), .060, 9, (col('fbf6ea'), col('ff8c1a')), (.6, .8, -.1)); dot(n, .150, (.017, .017), col('c1121f')); earrings(n, GOLD)
    rings(n, 'lowerarm', 'hand', (.58, .70, .82), .050, (col('c1121f'), GOLD, col('1d9a8a'))); rings(n, 'calf', 'foot', (.93,), .062, (GOLD,), .011)
    skirt(n, col('b81d2c'), col('f4b728'), r1=.43, pleats=16, depth=.024, bend=2.2, stiff=20, mass=.15)
    drape(n, [((.175, -.175, .600), (.5, 0, 1)), ((.03, -.232, .690), (.6, 0, 1)), ((-.125, -.175, .820), (.8, -.2, .8)), ((-.165, -.02, .925), (1, 0, -.25)), ((-.165, .165, .800), (1, 0, -.1)), ((-.175, .255, .560), (1, .1, 0)), ((-.185, .330, .300), (1, .1, 0))], .135, col('f2a81d'), col('c1121f'), (.0, .66), mass=.12)
def dress_ajoba(n='Ajoba'):
    solid(n); hair(n, 128, 97, 112, (.80, .78, .74), .030, part=False); dot(n, .150, (.010, .034), col('c1121f'))
    skirt(n, col('f1e8d4'), col('b3261e'), z1=.150, r0=.240, r1=.315, pleats=20, depth=.014, gather=1.6, bands=(.030,), rep=36, bend=2.0, stiff=20)
    drape(n, [((.150, -.275, .655), (1, 0, 0)), ((.152, -.258, .730), (1, 0, 0)), ((.158, -.205, .820), (1, .1, 0)), ((.170, -.01, .935), (1, 0, -.3)), ((.158, .200, .820), (1, 0, 0)), ((.150, .262, .640), (1, 0, 0)), ((.150, .290, .430), (1, 0, 0))], .130, col('b3261e'), GOLD, (.34, .66), mass=.14)
def simulate(first=-19):
    """Let the cloth fall and follow the acting from before the first picture, and keep the result in the file."""
    sc = bpy.context.scene; a, b = sc.frame_start, sc.frame_end; sc.frame_start = first
    for o in CLOTHS: m = o.modifiers['cloth']; m.point_cache.frame_start = first; m.point_cache.frame_end = b+2
    sc.frame_end = b+2; sc.frame_set(first); bpy.ops.ptcache.free_bake_all(); bpy.ops.ptcache.bake_all(bake=True); sc.frame_start, sc.frame_end = a, b
