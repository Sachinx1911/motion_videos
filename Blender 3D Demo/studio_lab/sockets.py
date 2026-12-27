import bpy
g=bpy.data.node_groups.new('g','GeometryNodeTree'); c=bpy.data.node_groups.new('c','CompositorNodeTree')
def show(t,n):
    try: x=t.nodes.new(n)
    except Exception as e: print('@@',n,'NO'); return
    print('@@',n,'IN',[(s.name,s.type,getattr(s,'default_value',None) if s.type in('MENU','VALUE','INT') else '') for s in x.inputs],'OUT',[s.name for s in x.outputs],'PROPS',[p.identifier for p in x.bl_rna.properties if p.identifier not in bpy.types.Node.bl_rna.properties])
for n in ('MeshToSDFGrid','SDFGridBoolean','SDFGridFillet','SDFGridMean','SDFGridOffset','GridToMesh','XPBDSolver','ObjectInfo','DistributePointsOnFaces','InstanceOnPoints'): show(g,'GeometryNode'+n)
for n in ('Glare','ColorBalance','EllipseMask','Blur','RLayers','Exposure','Lensdist','MixRGB'): show(c,'CompositorNode'+n)
show(c,'ShaderNodeMix'); print('@@', [n for n in dir(bpy.types) if n.startswith('CompositorNode')][:200])
