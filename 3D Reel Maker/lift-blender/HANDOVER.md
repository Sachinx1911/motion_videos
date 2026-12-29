# Lift mirror reel, Blender version
Look: handmade miniature, stop motion on twos (15 pictures a second in a 30 fps file). Same voice, times and music as `../lift-arsa` (Chrome version).
- `src/craft.py` materials, mesh tools, clay puppets. `src/sets.py` lift + lobby, city, dolls' house shaft. `src/textures.py` makes `src/tex`.
- `src/reel.py` all 22 shots, pure function of time. `src/text.html` paper-cut Marathi text. `src/comp.py` joins frames + text + voice + music.
- One picture: `bash bl.sh reel.py stills OUT 60 32 4.6 7.6`
- Frames (skips finished ones, safe to stop and start again): `bash bl.sh reel.py frames OUT 100 64 2 0 1335`
- Video: `python comp.py OUT ../reel.mp4 1080 17`
- Rule: final render only after the user's OK. One GPU job at a time.
- Facts: the slow-lift story has no proof, so the voice says "असं सांगतात". Wheelchair and bigger-space reasons are sourced (Elevator World).
