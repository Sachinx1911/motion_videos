"""Small physics tests. blender -b --factory-startup -P phys.py -- <cloth|rigid|soft|water|fire> <outdir> <sim|render>"""
import bpy, sys, os, math, time, random
from mathutils import Vector
K, OUT, WHAT = sys.argv[sys.argv.index('--')+1:][:3]; D = os.path.join(os.path.abspath(OUT), K); os.makedirs(D, exist_ok=True); NF = 75; t0 = time.time()
if WHAT == 'render' and K in ('water', 'fire'): bpy.ops.wm.open_mainfile(filepath=os.path.join(D, K+'.blend')); sc = bpy.context.scene
else:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.frame_start, sc.frame_end = 1, NF; sc.render.fps = 30; ops = bpy.ops; R = random.Random(2)
    def mat(n, c, r=.5, e=0, tr=0):
        m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Transmission Weight'].default_value = tr
        if e: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = e
        return m
    def put(m, smooth=True):
        o = bpy.context.object; o.data.materials.append(m)
        if smooth: ops.object.shade_smooth()
        return o
    def lathe(name, prof, m, seg=40, loc=(0, 0, 0)):
        v = [(r*math.cos(math.tau*j/seg), r*math.sin(math.tau*j/seg), z) for r, z in prof for j in range(seg)]; f = [(i*seg+j, i*seg+(j+1) % seg, (i+1)*seg+(j+1) % seg, (i+1)*seg+j) for i in range(len(prof)-1) for j in range(seg)]; me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(m); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); o.location = loc; [setattr(p, 'use_smooth', True) for p in me.polygons]; return o
    ops.mesh.primitive_plane_add(size=30); floor = put(mat('floor', (.30, .15, .08), .7), False)
    clay = mat('clay', (.62, .20, .08), .45); gold = mat('gold', (.95, .55, .06), .4); teal = mat('teal', (.03, .33, .30), .55); red = mat('red', (.62, .03, .04), .7)
    if K == 'cloth':                                                            # skirt pinned at the waist on a dancer that spins, plus a flag in the wind
        body = lathe('body', [(.02, 0), (.20, .02), (.26, .30), (.24, .60), (.16, .95), (.17, 1.15), (.10, 1.3)], teal); ops.mesh.primitive_uv_sphere_add(radius=.26, location=(0, 0, 1.52)); h = put(clay); h.parent = body
        n = 26; prof = [(.19+.42*(i/n), .92-.62*(i/n)) for i in range(n+1)]; sk = lathe('skirt', prof, red, 96); vg = sk.vertex_groups.new(name='pin'); vg.add(list(range(96*2)), 1, 'REPLACE'); sk.parent = body
        for f, a in ((1, 0), (12, 0), (40, 7.5), (58, 7.5), (75, 6.4)): body.rotation_euler.z = a; body.keyframe_insert('rotation_euler', frame=f)
        c = sk.modifiers.new('c', 'CLOTH'); s = c.settings; s.quality = 7; s.mass = .25; s.tension_stiffness = 18; s.compression_stiffness = 18; s.bending_stiffness = .4; s.vertex_group_mass = 'pin'; c.collision_settings.use_self_collision = False; body.modifiers.new('col', 'COLLISION').settings if False else body.modifiers.new('col', 'COLLISION'); sm = sk.modifiers.new('sol', 'SOLIDIFY'); sm.thickness = .012; sk.modifiers.new('ss', 'SUBSURF').levels = 1
    if K == 'rigid':                                                            # pot tower hit by a ball
        pot = [(.02, 0), (.16, .02), (.23, .13), (.21, .24), (.12, .31), (.15, .37), (.13, .37), (.10, .31), (.19, .23), (.21, .13), (.14, .035), (.02, .02)]; ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = floor; floor.select_set(True); ops.rigidbody.object_add(type='PASSIVE'); floor.rigid_body.friction = .8
        def rb(o, m, shape='CONVEX_HULL', b=.25): ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True); ops.rigidbody.object_add(type='ACTIVE'); q = o.rigid_body; q.mass = m; q.collision_shape = shape; q.restitution = b; q.friction = .6; q.use_margin = True; q.collision_margin = .002; return q
        for r_, xs in enumerate(((-.75, -.25, .25, .75), (-.5, 0, .5), (-.25, .25), (0,))):
            for x in xs: rb(lathe('pot', pot, (clay, gold, teal, red)[(r_+int(x*4)) % 4], 28, (x, 0, .004+.374*r_)), 1.)
        ops.mesh.primitive_uv_sphere_add(radius=.24, location=(-.5, -4.2, .9)); b = put(mat('ball', (.9, .85, .75), .3)); q = rb(b, 9, 'SPHERE', .4); q.kinematic = True
        for f, l in ((1, (-.5, -4.2, 1.0)), (14, (-.35, -2.0, .80))): b.location = l; b.keyframe_insert('location', frame=f)
        q.keyframe_insert('kinematic', frame=13); q.kinematic = False; q.keyframe_insert('kinematic', frame=14); sc.rigidbody_world.substeps_per_frame = 20; sc.rigidbody_world.point_cache.frame_end = NF
    if K == 'soft':                                                             # jelly sweets falling on steps
        for i, (x, z, m) in enumerate(((-.5, 1.6, gold), (.45, 2.3, red), (-.05, 3.2, teal))):
            ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=.34, location=(x, 0, z)); o = put(m); c = o.modifiers.new('s', 'CLOTH'); s = c.settings; s.quality = 8; s.mass = .3; s.tension_stiffness = s.compression_stiffness = 12; s.shear_stiffness = 5; s.bending_stiffness = .5; s.use_pressure = True; s.uniform_pressure_force = 9; c.collision_settings.use_self_collision = False; c.collision_settings.distance_min = .012   # closed cloth with air inside: bounces like jelly
        ops.mesh.primitive_uv_sphere_add(radius=.42, location=(-.1, .02, .12)); put(clay).modifiers.new('c', 'COLLISION'); floor.modifiers.new('c', 'COLLISION')
    if K in ('water', 'fire'):
        ops.mesh.primitive_cube_add(size=1, location=(0, 0, .9 if K == 'water' else 1.25)); dom = bpy.context.object; dom.name = 'domain'; dom.scale = (1.7, 1.7, 1.8) if K == 'water' else (1.3, 1.3, 2.5); ops.object.transform_apply(location=False, rotation=False); m = dom.modifiers.new('f', 'FLUID'); m.fluid_type = 'DOMAIN'; d = m.domain_settings; d.domain_type = 'LIQUID' if K == 'water' else 'GAS'; d.resolution_max = 64; d.cache_frame_start, d.cache_frame_end = 1, NF; d.cache_directory = os.path.join(D, 'cache'); d.cache_type = 'ALL'
        if K == 'water':
            d.use_mesh = True; d.mesh_scale = 2; d.mesh_smoothen_pos = 3; w = mat('water', (.55, .80, .88), .03, 0, .85); dom.data.materials.append(w)
            ops.mesh.primitive_cube_add(size=1, location=(0, 0, .22)); p = bpy.context.object; p.scale = (1.68, 1.68, .42); p.name = 'pool'; p.hide_render = True; f = p.modifiers.new('f', 'FLUID'); f.fluid_type = 'FLOW'; f.flow_settings.flow_type = 'LIQUID'; f.flow_settings.flow_behavior = 'GEOMETRY'
            ops.mesh.primitive_uv_sphere_add(radius=.26, location=(0, 0, 1.45)); b = put(clay); f = b.modifiers.new('f', 'FLUID'); f.fluid_type = 'EFFECTOR'; f.effector_settings.effector_type = 'COLLISION'
            for fr, z in ((1, 1.55), (6, 1.50), (14, .72), (24, .10), (75, .10)): b.location.z = z; b.keyframe_insert('location', frame=fr)
        else:
            d.use_adaptive_domain = False; d.vorticity = .25; d.burning_rate = .9; d.flame_smoke = .5; d.flame_vorticity = .6; d.use_dissolve_smoke = True; d.dissolve_speed = 30
            ops.mesh.primitive_uv_sphere_add(radius=.17, location=(0, 0, .30)); e = bpy.context.object; e.name = 'src'; e.hide_render = True; f = e.modifiers.new('f', 'FLUID'); f.fluid_type = 'FLOW'; fs = f.flow_settings; fs.flow_type = 'FIRE'; fs.flow_behavior = 'INFLOW'; fs.fuel_amount = 1.; lathe('bowl', [(.10, 0), (.22, .04), (.36, .17), (.34, .17), (.20, .08), (.02, .07)], clay)
            vm = bpy.data.materials.new('fire'); vm.use_nodes = True; nt = vm.node_tree; nt.nodes.clear(); v = nt.nodes.new('ShaderNodeVolumePrincipled'); o_ = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(v.outputs[0], o_.inputs['Volume']); v.inputs['Density'].default_value = 3; v.inputs['Color'].default_value = (.12, .11, .12, 1); fl = nt.nodes.new('ShaderNodeAttribute'); fl.attribute_name = 'flame'; cr = nt.nodes.new('ShaderNodeValToRGB'); el = cr.color_ramp.elements; el[0].color = (.7, .05, 0, 1); el[1].color = (1, .72, .18, 1); mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 26; L = nt.links.new; L(fl.outputs['Fac'], cr.inputs[0]); L(cr.outputs[0], v.inputs['Emission Color']); L(fl.outputs['Fac'], mu.inputs[0]); L(mu.outputs[0], v.inputs['Emission Strength']); dom.data.materials.append(vm)
            l = bpy.data.lights.new('f', 'POINT'); l.color = (1, .45, .12); l.energy = 45; lo = bpy.data.objects.new('f', l); sc.collection.objects.link(lo); lo.location = (0, -.3, .9)
        bpy.context.view_layer.objects.active = dom; dom.select_set(True)
    dk = K == 'fire'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background'] if 'Background' in w.node_tree.nodes else next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.03, .05, .12, 1) if dk else (.45, .62, .85, 1); bg.inputs[1].default_value = .5 if dk else .7
    for loc, e, s in (((-2.5, -3, 4), 40 if dk else 260, 1.5), ((3, 1.5, 3), 40 if dk else 160, 1.5)): l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = s; l.color = (1, .9, .78); o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector((0, 0, .8))-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cam.location, tgt = ((0, -5.2, 1.9), (0, 0, .95)) if K != 'water' else ((0, -4.3, 2.7), (0, 0, .55)); cam.rotation_euler = (Vector(tgt)-cam.location).to_track_quat('-Z', 'Y').to_euler(); cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 30; cd.lens = 50 if K != 'rigid' else 40
    r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y = 432, 768; sc.eevee.taa_render_samples = 16; sc.eevee.use_raytracing = K == 'water'; r.image_settings.file_format = 'JPEG'; r.filepath = os.path.join(D, 'f_'); r.use_motion_blur = False
    if WHAT == 'sim': bpy.ops.wm.save_as_mainfile(filepath=os.path.join(D, K+'.blend')); t1 = time.time(); print('P', K, 'bake', bpy.ops.fluid.bake_all(), round(time.time()-t1, 1), 's'); bpy.ops.wm.save_mainfile(); sys.exit()
    t1 = time.time(); [sc.frame_set(f) for f in range(1, NF+1)]; print('P', K, 'sim', round(time.time()-t1, 1), 's')
t1 = time.time(); bpy.ops.render.render(animation=True); print('P', K, 'render', round(time.time()-t1, 1), 's')
