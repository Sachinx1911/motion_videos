# Pose helpers: rotate bones about world axes, in degrees. Rig faces -Y, her left side is +X.
import bpy, math
from mathutils import Matrix, Vector
def turn(rig, bone, axis, deg):
    pb = rig.pose.bones[bone]; pb.rotation_mode = 'QUATERNION'; h = pb.head.copy()
    ax = {'X': Vector((1, 0, 0)), 'Y': Vector((0, 1, 0)), 'Z': Vector((0, 0, 1))}[axis] if isinstance(axis, str) else Vector(axis)
    pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg), 4, ax) @ Matrix.Translation(-h) @ pb.matrix; bpy.context.view_layer.update()
def reset(rig):
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
def stand(rig, arms=34, breath=0.):
    """relaxed standing pose"""
    reset(rig)
    for s, g in (('L', 1), ('R', -1)):
        turn(rig, 'clavicle.'+s, 'Y', g*(4-breath)); turn(rig, 'upperarm01.'+s, 'Y', g*arms); turn(rig, 'lowerarm01.'+s, 'X', 14); turn(rig, 'lowerarm01.'+s, 'Y', g*6)
        turn(rig, 'upperleg01.'+s, 'Y', g*5.5); turn(rig, 'foot.'+s, 'Y', -g*5.5)
        for f in range(2, 6): turn(rig, f'finger{f}-1.{s}', 'Y', g*14); turn(rig, f'finger{f}-2.{s}', 'Y', g*18)
    turn(rig, 'spine02', 'X', -breath*.6)
def key(rig, f):
    for pb in rig.pose.bones: pb.keyframe_insert('rotation_quaternion', frame=f); pb.keyframe_insert('location', frame=f)
def face(name, v, f=None):
    for o in ('Skin', 'Lash_l', 'Lash_r'):
        k = bpy.data.objects[o].data.shape_keys
        if name in k.key_blocks:
            k.key_blocks[name].value = v
            if f is not None: k.key_blocks[name].keyframe_insert('value', frame=f)
def glow(v, f=None):
    s = bpy.data.materials['eye'].node_tree.nodes['GLOW'].outputs[0]; s.default_value = v
    if f is not None: s.keyframe_insert('default_value', frame=f)
