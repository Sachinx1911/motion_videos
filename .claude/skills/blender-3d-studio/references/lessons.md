# What failed and why (Blender 5.2.2, Mac M4 16 GB, 27 Dec 2026)

**Picture**
- A dark studio with black background looks cheap. Lift the background a little, always a rim light, one front area light so the inside is seen.
- Haze that starts near the camera makes everything brown. It starts behind the hero (automatic now); `mood(haze=)` changes the strength.
- Bloom threshold under 1 washes the picture out. Keep the default, `grade(bloom=.2...4)`.
- The ground must have a purpose: a field that hides the sea made the fishing village dull; with `beach` and the sun behind it became a film.
- Dark metal in space or in the dark reflects nothing and looks black: give it a light area or a lighter colour.
- Three-point light of the wrong size burns out faces: use `rig3` (sizes itself), not own numbers.

**Camera and words**
- Camera inside a building, heads cut, a title over the hero: now checked or solved by the build. Read the CHECK lines.
- Pictures exactly at a cut were smeared by motion blur: the camera now holds at the last frame. For things that jump to another place, `show` two copies or jump at the cut.
- The first frame matters: anything keyed late stands in its old place at 0 s. Give a key at 0.
- Blender's own text breaks Marathi and Hindi letter groups. Only `text label title counter` (drawn by Chrome).

**Modelling**
- `cut` with a closed loft gives a solid block, not a hollow hull: use an open surface with thickness (see `boat` in place.py).
- Two solids that share a face make black flicker: overlap by 1 mm or more.
- Balls coloured by faces show steps: colour by points with `paint`.
- Brush sculpting does not run without a window, `sculpt.mesh_filter` crashes Blender. `fuse` and `detail` do it.
- Quadriflow refuses unclean meshes with only a warning: voxel remesh first, then count the faces.
- Black bake: an empty first material slot, or old hidden objects that still render.

**Movement and simulation**
- Copies of an animated object share its action: `copy()` makes its own. Smoke puffs need this.
- Walking speed comes from the clip and the leg length: never key the position of a walking person yourself, use `walk`.
- Physics is baked inside `finish()`; it takes seconds for 10 to 20 things and one cloth. Cloth needs a grid of points and `touch` on what it falls on.
- Water and real fire simulation: slow and weak at this size. Moving `sea` material, `flame`, `explosion` look better.

**Computer**
- EEVEE about 1 s a frame at 1080x1920, Cycles about 12 s and 130 s before the first frame. EEVEE is the default.
- Homebrew ffmpeg has no `subtitles` filter: captions are pictures laid over the video. Its `fade` filter needs `0.1`, not `.1`.
- Always render pictures, then join. A stop costs nothing.
- One render at a time. Building and checking small things can run side by side.
