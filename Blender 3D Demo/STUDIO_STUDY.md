# How a 3D studio works, and how we do the same by code (27 Dec 2026)

Base for the next version of the skill. Marks: [S] from a source at the end, [L] tested in `studio_lab/` on the Mac M4 with Blender 5.2.2, [K] common working knowledge, a starting value to be checked by eye.

## 0. The one idea
A studio does not "make an animation". It makes decisions in an order where every wrong choice is caught while it is still cheap. Story is words, then boxes, then grey shapes, then colour, then light. Each stage ends with something to look at and a yes. One person doing everything keeps the same order.

Pixar's order [S]: story and art, modeling, rigging, surfaces, sets and cameras, animation, simulation, lighting, rendering. Blender Studio's guide has two tracks [S]: assets (modeling and sculpting, shading, rigging, animation testing) and shots (assembly, layout, animation, lighting, effects, rendering, coloring). Assets are made once and used in every shot. Lighting may begin when blocking and rough shading exist; effects wait for locked animation [S].

## 1. Settings fixed once per video
| Setting | Choice | Why it is first |
|---|---|---|
| Shape | 9:16 = 1080x1920, 16:9 = 1920x1080 | Staging, lens, set width and caption place all follow from it. Changing it later means a new layout, not a crop |
| Frame rate | 30 | Timing is counted in frames |
| Length, shots | 30 s = 8 to 10 shots | Sets the size of all other work |
| Look | clay / toy / painted / real | Materials, light, amount of detail |
| Engine | EEVEE, Cycles only for special stills | 1.1 s against 11.7 s a frame, same shot, 1080x1920 [L] |
| Colour | AgX, one look for all shots | Shots match each other |
| Scale | real metres | Light, depth of field, cloth and skin depth depend on it |

## 2. The stages

### 2.1 Story, boards, animatic (before Blender)
One idea, one feeling per shot. Boards show staging only. The animatic is the boards at the right length with sound: here the timing is fixed. By code: a shot table (time, who, action, camera, feeling) plus grey-box stills cut to the music.
Check: does it read without sound? Is each shot needed?

### 2.2 Colour script
A row of small colour pictures, one per beat, to see the mood of the whole film [S]. Not a detailed picture. By code: per shot three colours (sky, key light, accent) and light or dark.

### 2.3 Design and references
Front, side, back, expressions. Big shape first: round = kind, square = strong, pointed = danger [K]. Must be known from a black silhouette. 3 main colours plus 1 accent.

### 2.4 Modeling: blockout (Layout and Modeling tabs)
Only simple solids. Proportions are decided here; extra sculpting never saves a bad blockout [S]. Hard things (houses, pots, furniture) are finished in this tab with bevel, mirror, array, solidify, subdivision. No edge in life is perfectly sharp: bevel everything a little, it catches light [K].
By code: primitives, bmesh, curves with thickness, lathe, geometry nodes.

### 2.5 Sculpting (Sculpting tab)
A clay lump pushed with brushes: grab, clay strips, smooth, crease, inflate. Big forms, then middle, then small. Remesh = new even skin; multires = levels of detail on one mesh.
By code: BRUSHES DO NOT WORK without a window: `sculpt.brush_stroke` refuses, `sculpt.mesh_filter` crashes Blender [L]. What works instead [L]:
- soft joining of shapes with SDF grids in geometry nodes: Mesh to SDF Grid, SDF Grid Boolean (union), Fillet 14, Mean, Grid to Mesh. 30 k faces in 0.4 s. This is our clay.
- pushing points along their normal with a pattern written in numpy (feathers, scales, folds, wrinkles).
- voxel remesh, multires subdivide, displace modifier with a texture.
Limit: a pattern can be written, a sculptor's feeling for a face cannot. For real likeness a hand-sculpted or a bought base is better.

### 2.6 Retopology
A light, even, four-sided mesh over the heavy one so that it bends well. Loops run round the eyes and mouth; about 3 loops at elbow and knee; no star points (poles) on joints or on parts of the face that move [S].
By code [L]: voxel remesh first (it cleans the mesh), then `quadriflow_remesh`: 29,490 to about 2,660 faces, all quads, 0.5 s. Without the cleaning it refused and kept the heavy mesh, with only a warning: always check the face count afterwards. Automatic loops are fine for round toys, not for a talking human face: for that, build the face with planned loops or use a ready base mesh.

### 2.7 UV (UV Editing tab)
Cutting the skin and laying it flat so that a picture fits on it. Seams go where nobody looks. Check with a numbered grid: squares equal in size, not stretched.
By code [L]: `uv.smart_project` and `uv.unwrap` work. Things without pictures (pure node materials) need no UV.

### 2.8 Textures and painting (Texture Paint tab)
Pictures per property: base colour, roughness, normal (false small relief), metallic, AO. Baking moves the detail of the heavy mesh into pictures for the light one.
By code [L]: brush painting no; painting by rule yes (colour by height, side, cheek spot, feather edge) into a colour attribute, then bake to 2048 px with Cycles: colour, normal, AO about 6 s together.
Traps [L]: an empty material slot gives a black bake; old stage objects left in the scene throw shadows into the AO (hide them); normal and AO pictures must be Non-Color.

### 2.9 Shading (Shading tab, nodes)
A node is one small machine: something goes in, something comes out; joined with wires. Texture Coordinate, Mapping, Noise, Color Ramp, Principled BSDF, Material Output is the usual chain.
| Material [K] | Roughness | Notes |
|---|---|---|
| Clay, toy skin | .5 to .65 | subsurface weight .1 to .2, scale about 5 % of the head |
| Real skin | .4 to .6 | sources disagree on numbers; Random Walk Skin is a Cycles method [S] |
| Eye | .05 | coat 1, plus modelled white dots |
| Cloth | .8 to .9 | fine bump; Sheen is not supported in EEVEE [S] |
| Wood, bark | .7 to .9 | stretched noise into colour and bump [L] |
| Wet ground | .05 to .2 in puddles | noise chooses wet or dry |
| Metal | .15 to .4 | metallic 1, colour = metal colour |
| Leaf | .35 to .45 | a little subsurface so that light passes through |
Never pure black or pure white as base colour. Uneven roughness is what makes a surface believable. EEVEE does not support Toon, Hair, Sheen, Anisotropic BSDF, Bevel node [S].

### 2.10 Rigging and weights
Bones inside, weights say which point follows which bone. A rig also needs controls: IK (hand stays on the table), FK (free swing), foot roll, face controls. A rig must be flexible but not so full that it slows the animator [S]. Test: extreme poses before any acting; look at shoulders, hips, wrists.
By code [L]: own armature with automatic weights, 0 points without weight on the sparrow; hard parts (eyes, beak, legs) hang on one bone. Rigify, the professional human rig inside Blender, builds 706 bones by script; it must be enabled with `default_set=True, persistent=True`, otherwise it fails.
Face: shape keys, or as in our lamp people separate eye, brow and mouth meshes, which reads better on a toy.

### 2.11 Layout (Layout tab)
Rough people, rough set, real camera. Decides staging, lens and cuts, before acting. 9:16: one or two people, depth instead of width, eyes in the upper third, captions clear. 16:9: groups, side to side movement, empty space beside the person.
Lens [K]: 24 to 35 wide place, 50 normal, 65 to 100 face. Camera moves only for a reason.

### 2.12 Animation (Animation tab: timeline, dope sheet, graph editor)
1 Blocking: only the main poses, held (stepped). Judged here [S]. 2 Splining: the computer fills between; going here too early gives floating movement [S]. 3 Polish: arcs, overlap, weight, blinks.
A feature animator makes about 3 to 6 seconds a week [S, individual accounts], TV 20 to 30. So acting, not modeling, is where quality comes from.
Principles used in the sparrow [L]:
- anticipation: body squeezed to .80 before the jump, 7 frames
- stretch 1.16 going up, squash .80 on landing, 1.07 back, volume kept (x and y = 1/sqrt(z))
- overlap: tail starts 2 to 4 frames after the body and swings out
- fast head turns (4 frames) with a blink in the middle, then hold still
- never two parts starting on the same frame
Graph editor: ease = flat curve ends, falling = curve like a thrown ball, hit = sharp corner.
Sources of movement: hand keys (best acting), clips (we have 43 free ones), physics.

### 2.13 Simulation (physics)
Comes after animation: it answers to the acting [S]. Set, run, store (bake), look, change one value.
| Type | What for | Knowledge |
|---|---|---|
| Rigid body | falling, breaking, stacking | very good, 0.4 s [27 Dec test] |
| Cloth | clothes, flags, scarf, soft balls with pressure | very good; two scarf ends, 96 frames, well under 1 s [L] |
| Fluid (Mantaflow) | water, smoke, fire | slow; needs high resolution; small water weak |
| Soft body | jelly | unstable, use cloth with pressure |
| Particles, geometry nodes simulation | rain, dust, sparks, birds | good |
| XPBD hair and cloth nodes, new in 5.2 | hair, cloth | the developers call it experimental [S], not tested |
Pressure start value from the manual: density x size x 50 [S]. Cloth thickness must not be larger than the gap at rest. Big movements (a jump) throw light cloth into the face: heavier cloth, shorter ends, or lower jump [L].

### 2.14 Environment
Three layers: front (dark or blurred), middle (acting), back (pale, less contrast). Few models, many copies: geometry nodes place leaves, grass, stones [L]. Sky gives the ambient light. Fog separates the layers. Detail only where the camera looks.

### 2.15 Lighting
Light tells where to look and what to feel [S]. Order: sky low, key, fill, rim, then practical lamps.
| Mood [S] | Key : fill |
|---|---|
| happy, bright | 2 : 1 |
| normal person | 4 : 1 |
| night, danger | 8 : 1 or more |
Rim 50 to 120 % of key by most sources; needed when person and background are equally bright. Large light = soft shadow. Warm key, cool fill, or the other way round. Test: look at the picture small and in grey; the face must still be the first thing seen.
Lab values [L]: key 230 W 1.1 m warm, fill 48 W 3 m cool, rim 330 W .8 m, at 3 to 4 m.

### 2.16 Rendering
EEVEE draws like a game and estimates light: fast; no reflection of things outside the picture; one correct refraction [S]. Cycles follows light rays: real glass, caustics, soft light; slow and noisy, needs denoising (OpenImageDenoise) [S]. The first Cycles frame took 130 s on this Mac because the GPU code is prepared once [L].
Always render pictures, not a video file: a stop costs one frame, not everything. Motion blur shutter .3.

### 2.17 Compositing and colour (Compositing tab)
Render layer, bloom, colour balance, vignette, output. In 5.2 the tree is `scene.compositing_node_group`, sockets instead of properties [L].
Lab: bloom threshold .9 with strength .55 washed the picture out; 1.4 and .22 was right. If the ungraded picture is better, the grade is wrong: always compare both [L].

### 2.18 Edit and sound
Cut on movement, sound 1 to 2 frames early, music under voice.

## 3. The Blender tabs in one line
Layout: place things and camera. Modeling: build shapes. Sculpting: clay. UV Editing: lay the skin flat. Texture Paint: paint on it. Shading: materials by nodes. Animation: movement in time. Rendering: look at the result. Compositing: finish the picture. Geometry Nodes: machines that build and scatter. Scripting: Python, everything above by code; this is where we work.

## 4. What code can and cannot do here
Yes [L]: modeling, soft joining, patterns, remesh, UV, baking, nodes, rigs incl. Rigify, keys, cloth, scatter, light, both engines, grade.
No: brush sculpting and brush painting.
Weak: human likeness, hands holding things, small water, long hair (not tested), lip sync (not built yet).

## 5. How one 30 s vertical reel runs with this method
| Step | Gives | User's yes |
|---|---|---|
| 1 Brief | shape, length, look, story in 5 lines | yes |
| 2 Shot table + colour script | 8 to 10 shots | yes |
| 3 Assets | turntable of each person and the set | yes |
| 4 Grey layout + animatic with music | timing and camera | yes |
| 5 Acting: blocking, then full | preview video | |
| 6 Cloth, effects, light, grade | one full picture per shot | yes |
| 7 Final render, sound, captions, check | mp4 | yes |
Next videos reuse people, sets, materials and lights; only 1, 2, 4, 5 are new. 900 frames at 1.1 to 2.15 s = 17 to 33 min.

## 6. Plan for the skill (waiting for the user's yes)
Grow `blender-3d-marathi`, no second skill: one engine, one place.
| Phase | Adds | Proof |
|---|---|---|
| A Asset workshop | `sculpt.py` (fuse, detail, retopo, UV, bake with checks), `materials.py` (12 materials), sparrow example | sparrow builds from the skill |
| B Light and picture | `light.py` (morning, noon, evening, night, indoor, by ratio), `grade.py`, `project.json` for 9:16 / 16:9 | same scene in 5 moods, both shapes |
| C People and acting | `rig.py` (Rigify person, weight test poses), `anim.py` (blocking mode, squash, overlap, arcs check), mouth shapes for talking | one new person: walk, talk, sit |
| D World and physics | `env.py` (scatter, trees, rain, dust), better cloth and falling, test of the new hair and cloth nodes | street scene with wind |
| E Rules | `references/pipeline.md` from this file, checklist and stop points, captions on the Mac | a 10 s video from one line of brief |
Chimni version 2 can be the first real job after A and B: flame outline, forehead shine, rangoli and mud are exactly A and B work.

## Sources
- https://sciencebehindpixar.org/explore , /pipeline/animation , /pipeline/simulation , /pipeline/lighting (read)
- Blender Studio guide, seen through search summaries only (the site refuses automatic reading): https://studio.blender.org/tools/artist-guide/shot-production/lighting , https://studio.blender.org/tools/pipeline-overview/asset-creation/modeling , https://studio.blender.org/tools/artist-guide/asset-creation/rigging
- Blender manual, same: https://docs.blender.org/manual/en/latest/interface/window_system/workspaces.html , /render/eevee/limitations/limitations.html , /render/eevee/limitations/nodes_support.html , /physics/cloth/settings/physical_properties.html , /render/cycles/render_settings/sampling.html
- Blender 5.2: https://www.blender.org/press/blender-5-2-lts-release/
- Topology: https://topologyguides.com/modeling-for-animation , https://immersion-3d.com/tech/edge-flow-topology-for-animation/
- Animation: http://www.animationtipsandtricks.com/2009/04/what-is-your-workflow-to-polish-shot.html , https://mattsackley.wordpress.com/
- Colour script: https://www.moma.org/audio/playlist/192/2575
- Light ratios: https://skills.lc/RobLe3/cc-blender-skill/roble3-cc-blender-skill-plugin-skills-blender-lighting-skill-md (the 2:1, 4:1, 8:1 table), https://cursa.app/en/page/blender-basics-for-animation-lights-for-readable-animation-and-simple-materials , https://www.pixelsanctuary.com/tutorials/cinematic-lighting-blender
