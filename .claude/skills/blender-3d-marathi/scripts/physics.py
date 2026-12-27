"""Falling and bouncing things. Clothes are in outfit.py; water and fire recipes are in examples/physics_tests.py.
Call these before engine.finish(), then bake() after it (outfit.simulate() already bakes everything, so not both)."""
import bpy, engine as kit
def _rb(o, kind, shape, mass, bounce, friction):
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(type=kind); q = o.rigid_body; q.collision_shape = shape; q.mass = mass; q.restitution = bounce; q.friction = friction; q.use_margin = True; q.collision_margin = .002; w = bpy.context.scene.rigidbody_world; w.substeps_per_frame = 20; w.point_cache.frame_start = 1; w.point_cache.frame_end = kit.F(kit.END)+2; return q
def floor(o): """The ground or any fixed thing that others land on."""; return _rb(o, 'PASSIVE', 'MESH', 1, .2, .8)
def fall(o, t=0., mass=1., bounce=.25, shape='CONVEX_HULL'):
    """o stands still (or follows its own keys) until t seconds, then real physics takes over."""
    q = _rb(o, 'ACTIVE', shape, mass, bounce, .6)
    if t > 0: q.kinematic = True; q.keyframe_insert('kinematic', frame=max(1, kit.F(t)-1)); q.kinematic = False; q.keyframe_insert('kinematic', frame=kit.F(t))
    return q
def bouncy(o, air=None, mass=.3):
    """Soft ball, sweet or balloon: closed cloth with air inside (Blender's own SOFT_BODY collapsed in our test)."""
    air = air or 1.05/(max(o.dimensions)/2)**2                               # small balls need more air
    m = o.modifiers.new('air', 'CLOTH'); s = m.settings; s.quality = 8; s.mass = mass; s.tension_stiffness = s.compression_stiffness = 12; s.shear_stiffness = 5; s.bending_stiffness = .5; s.use_pressure = True; s.uniform_pressure_force = air; m.collision_settings.use_self_collision = False; m.collision_settings.distance_min = .012; m.point_cache.frame_end = kit.F(kit.END)+2; return m
def land_on(o):
    """Things that bouncy() objects and clothes should touch."""
    if not any(m.type == 'COLLISION' for m in o.modifiers): o.modifiers.new('col', 'COLLISION')
def bake(): bpy.ops.ptcache.free_bake_all(); bpy.ops.ptcache.bake_all(bake=True); bpy.ops.wm.save_mainfile()
