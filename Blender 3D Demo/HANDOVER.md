# Blender 3D Demo: "Tuljabhavanichi Lek" (27 Dec 2026)
Account not decided. Nothing committed.
- User saw v1 (stills + camera move, 17.75 s) and REJECTED the method: wants real 3D animation, characters moving. Do not go back to moving a camera over stills.
- Story: chain snatched at the fair > Ambika's eyes glow > she blocks the lane > goddess shadow > Aaji's blessing > gold title.
- Ready: images/ (2 characters, 5 shots, all 0 credits), title.py (3D title, 3m17s for 96 frames), sound.py, assemble.py (brightened after v1, not re-run), shot.py.
- Flow project "Tuljabhavanichi Lek demo". Flow aspect is now a dropdown: flow-mcp cannot pick it. Set 9:16 by hand in Flow, then leave aspect_ratio out. Agent batch fails for the same reason. If "tile menu did not open", the image is made: use flow_download by title.
- Two extra images are in Flow, not downloaded (thief on bike with Ambika flying, door burst). Third is in flow-mcp-out/TuljabhavaniLek_extra/scene-04.png.
- DECISION (user, 27 Dec 2026): everything in Blender. Design our own 3D characters, build full scenes, animate and render there. No Flow video. The Flow images are only design references.
- MPFB 2.0.18 installed with the user's OK (Blender extensions, 46 MB).

## 3D character (all Blender)
- character.py builds Ambika and saves ambika.blend (about 7 s): blender -b -P character.py (NOT --factory-startup, MPFB is needed). Never edit ambika.blend by hand, it is rebuilt.
- Look: MPFB targets in FACE, warp() for the big head and eyes, clothes cut from the MPFB clothes helpers, braid / nath / bindi / marigold / sandals modelled in the script. 'rest' attribute keeps textures fixed while she moves.
- pose.py: turn(rig, bone, axis, degrees) in world axes, stand(), face('blink'|'smile'|'angry'|'wide', v), glow(v). Rig = AmbikaRig, 163 bones, faces -Y, her left is +X.
- view.py: studio stills. turntable.py: 5.6 s test clip.
- Ambika v1 REJECTED by the user (27 Dec 2026): dull, cheap cartoon, modelling not proper. Wants real character design principles and to hear the plan BEFORE anything is built.
- Faults seen against images/char_ambika.png and s2_dole.png: helmet hair with no strands, forehead too tall, eyes too round with flat iris and no lids or lashes, sticker brows, narrow jaw, open smile, tube body with sloping shoulders, no waist line, cloth without folds or slits, thin sash, stiff pose, flat light.
- PRODUCTION_PLAN.md = the full studio-style plan (stages, gates, 14 shots, assets). Shown to the user 27 Dec 2026, approval pending. Ambika v1 files (character.py, view.py, pose.py, turntable.py) are only a technical reference.
- Next after approval: stage 2, design sheets for Ambika, Aaji, Thief 1, Thief 2 (Flow images, 0 credits), then stop at gate G1. Start from images/char_ambika.png and char_aaji.png.

## Shape test A vs B (27 Dec 2026, user asked to try both ways and compare time)
- A (image to 3D) NOT done, 15:48:07 to 15:49:49, no model. TRELLIS.2 demo refused: job asks 360 s GPU, more than the free limit without login ("Subscribe to PRO"). trellis-community/TRELLIS: anonymous quota error, asks for a Hugging Face login. Design image was uploaded to both. Waiting for the user to sign in at huggingface.co in the Browser pane; then run A in that signed-in page, not by a token.
- B (script) done: 15:50:23 to 15:54:28 = 4 min 5 s, one pass with 3 bug-fix rebuilds; build about 11 s, five views about 20 s. Files character_b.py, ambika_b.blend, clay.py (grey views), out/ambika_shape_test_B.png. Old character.py and ambika.blend untouched.
- B still weak: neckline edge flaps and no V notch, hair locks look like thick ropes, lips too big, body still tube-like, stiff pose, flat eyes. Clothes, hair, rig and 4 expressions are already separate / working in B.
- 12-stage plan and any paid plan are NOT approved.
- Skill blender-story-shorts is installed: 43 CC0 clips for later animation; its rig.py needs a bone-name mapping for the MPFB rig.

## Direction (user, 27 Dec 2026): hybrid
- First reference images of Ambika from every side, on one sheet, user approves. Then base shape + face from the images (image to 3D), then hair, clothes, rig, expressions by Blender script, checked against the sheet. No more script-only face passes.
- Images: images/ambika_ref/ (front.png is the master, made from char_ambika.png). Flow project "Tuljabhavanichi Lek demo", Nano Banana 3, 9:16, 0 credits. Every job reports "tile menu did not open", the image is still made: get it with flow_download by title.
- HER left (viewer's right in the front view) = braid, marigold, nath, sash knot.

## GPU rule (user, 27 Dec 2026: "sarv kam gpu varti kar")
- Renders: EEVEE (already on the RTX 3050). If Cycles is ever used, set OPTIX in the script (compute_device_type='OPTIX', refresh_devices(), only the OptiX device on, scene.cycles.device='GPU', OptiX denoiser); the saved setting is NONE = CPU.
- ffmpeg encodes: -c:v h264_nvenc -preset p7 -rc vbr -cq 18 -b:v 0 -pix_fmt yuv420p.
- 4 GB card, about 1.2 GB taken by the desktop: one GPU job at a time, modest textures, never close the user's programs.
- CPU is unavoidable for: building geometry, modifiers, cloth simulation, rigging.
- Reference sheet READY: out/ambika_reference_sheet.jpg (ref_sheet.py), 9 views in images/ambika_ref: front, left, right, back, top, face_front, face_34, face_side, hair. Waiting for the user's approval.
- Checked: body height within about 1 % in the 4 body views, sash and hem at the same level, braid / flower / nath / knot on her left everywhere.
- Mismatches, use this choice when modelling: back view has a heel strap on the sandals (front has none: follow front); face_side has a tiny earring (leave out); iris lighter in face_front (use the brown of front / face_34); right view is turned a little to the camera, not a pure profile (use left + face_side for the profile); arms hang down in the side views (A-pose from front / back).
- 6 more images by the user in the same Flow project (made without the reference: other girl / clothes / drawn style) are not used.
- Sheet APPROVED by the user (27 Dec 2026, "ok ahe"). Next: image to 3D from front (plus left/right/back if the tool takes several), needs the user's Hugging Face sign-in.
- 27 Dec 2026: TRELLIS.2 refused also when signed in (one run is longer than the free daily quota; PRO is $9 a month, not bought). Using trellis-community/TRELLIS in the Browser pane, Multiple Images tab, with images/upload_2 (front + back, both A-pose). The upload box is in a cross-origin frame: the user has to drop the files.
- A DONE (27 Dec 2026): old TRELLIS, signed in, front + back image, simplify 0.90, texture 2048. Generation about 45 to 60 s, import and views 9 s, cost 0. File assets/ambika_trellis.glb, base_a.py -> ambika_a.blend, sheet out/ambika_A_vs_B.jpg.
- Result: body silhouette, A-pose, sash, sleeves, hands usable as a proportion guide. Face NOT usable (hole in the cheek, blank eyes, no nath or bindi, loose piece at the ear), low mesh 13.7k faces, all one mesh, no rig.
- face_front.png is only half the size of the other views (765 x 1376 class): get the full one from Flow before using it for image to 3D. Next: user picks HF PRO (9 USD a month, TRELLIS.2) or a free head-only run with the old TRELLIS.
- PAUSED (user, 27 Dec 2026): waiting for uploads takes too long, build by code. character_c.py -> ambika_c.blend = B fitted to the sheet's face measurements with real hair strands; ref_view.py renders it with the sheet's framing. First render made, not reviewed yet. User then asked for a test video with the skill blender-story-shorts first.
- NEW DIRECTION (user, 27 Dec 2026): the first 3D video need not be Ambika. Make a normal practice scene by code first, learn how animation and changes go; images only for reference, ask the user when one is needed.
- test_diya/ = "Chimnichi jyot", 30.6 s, 9:16, 10 shots, everything by code. diya.py (lamp people, faces, flames, houses, trees, lamp tower, sky), story.py (shots, acting, storm, light; T = shot times), music.py, caps.py (Marathi captions), render.py (final frames), finish.sh (video). Uses the skill blender-story-shorts for motion clips. No voice yet: the skill's free voice has no Marathi.
- Change loop: edit, build 19 s (blender -b --factory-startup -P story.py -- out build), check pictures 22 s (skill's stills.py), render about 20 min. Skill files themselves are not changed; diya.py replaces kit's importer and shares baked motion between characters.
- RENDERED 27 Dec 2026: out/Chimni_test.mp4 (30.6 s, 918 frames, render about 17 min). Known weak points: wide shots leave empty ground in the lower third, storm shots are dark, flames pale, a few raindrops pass too close to the camera, characters stand stiff in the idle clip. Waiting for the user's notes.
- USER on v1 (27 Dec 2026): "ekdam chan". Then: first a 5 second video of the second version, after approval the full one.
- 5 s test: test_diya/shot5.py (acting, light, camera), fx.py (soft face and body acting channels, wind, cloth flags, fog, puddles, sparks, props), village.py (shared set), music5.py, caps5.ass, render5.py. Output out5/Chimni_5sec.mp4. For the full version 2: use village.py + fx.py in a new story2.py with the same shots as story.py, keep story.py as version 1.
- Loop times: build 10 to 16 s, 8 check pictures 10 to 18 s.
- 5 s video DONE and sent 27 Dec 2026 (render 4 min 22 s, about 1.75 s a frame, so the full 30 s is about 27 min). Rule found: with motion blur never teleport objects, shrink them; motion_blur_position START keeps cuts clean. To improve in the full one: less blur on body hops (shutter .3), more light on faces in shot 1, less empty sky, scarf not visible. Waiting for the user's OK.
- PHYSICS TEST (27 Dec 2026, user asked): physics_test/phys.py. 75 frames, 432x768: cloth sim 7.5 s, rigid bodies 0.4 s, water bake 42 s at resolution 64 (small splash, weak), fire 12 s, renders 12 to 17 s each. Bouncy things: closed cloth with pressure, not SOFT_BODY (it collapsed). Demo out/physics_demo.mp4. For the lamp video: cloth for ghagra, dhoti, scarf; rigid for falling pots; keep the mesh flame (real fire is slower and less cute); no water.
- NEW CHARACTERS (27 Dec 2026): test_diya/outfit.py (skirt/dhoti, drape, hair, braid, gajra, bangles, tikli; `dress_chimni`, `dress_ajoba`, `simulate`), test scene chars.py, result outc1/new_clothes_test.mp4 (132 frames, 131 s) and outc1/new_look.jpg. Cloth bake 40 to 60 s for 2 people over 4.4 s. Rules: each cloth collides only with its own wearer (collection `<name>_solid`), hidden petticoat must have outward normals, do not reuse outc/ and outc0/ (old tries). render_any.py = first last outdir. Flame is now yellow/orange/blue. shot5.py still uses the old look.
- Left before the full video: smoother flame outline, softer forehead shine, flat rangoli, wet mud texture, clothes for the other 4 people, then stills of all 10 shots for the user's OK. Waiting for the user's opinion on the look.
- OWN SKILL (27 Dec 2026): `.claude/skills/blender-3d-marathi` (own engine, no code from blender-story-shorts; all people, clothes, physics, village, sound, captions, lessons). Tested on Windows from a clean copy; not run on a Mac yet. Zip for other computers: `Blender 3D Demo/blender-3d-marathi.zip` (not in git). Use the skill for the next video.
- MAC TEST (27 Dec 2026, Apple M4, 16 GB, Blender 5.2.2 LTS): the skill runs on the Mac with no code change. Copy of examples/chimni_5sec in mac_test/ (not in git): build 4 s, 2 stills 7 s, 10 full-size frames 22 s = about 2.15 s a frame, so 30 s of video is about 33 min. Picture is right (flames, sparks, fog, wet ground). Music and `finish` with sound work, encoder h264_videotoolbox. Not tested on the Mac: cloth bake, physics.
- OPEN on the Mac: captions. Homebrew ffmpeg 9.0.2 has no `subtitles` filter, so `make.py finish --caps` stops. Proposed fix, not done (auto mode blocked the edit of the skill's make.py, needs the user's yes): only when the filter is missing, draw the captions as transparent PNGs with playwright and overlay them; the Windows path stays the same.
- out/ambika_reference_sheet.jpg did not come to the Mac (.gitignore has *_sheet.jpg); ref_sheet.py makes it again from images/ambika_ref. test_diya/out5/Chimni_5sec.mp4 is here.

## Studio study (27 Dec 2026, Mac)
- USER asked: study how a professional 3D artist or studio works from A to Z (all Blender tabs, sculpting, UV, nodes, rig, physics, light, engines, compositing), act as one artist with 20 years of experience, then plan, then make the skill so that any type of animation can be made later. Vertical or horizontal is chosen once at the start. He said "ok" at the start of that message; it was not clearly about the new clothes look.
- DONE: `STUDIO_STUDY.md` (English, full notes, sources, what code can and cannot do, skill plan A to E), `studio_guide.html` (Marathi, with pictures, for the user), `studio_lab/` = one sparrow taken through all 12 stages by code: asset.py (build 6 s), shot.py (acting, cloth, set, light, grade, 1 s), panels.py (one picture per stage), clip.py, guide.py. Result `studio_lab/sparrow_test.mp4` (3.2 s, 720x1280, no sound, 96 frames in 65 s).
- Rebuild: `blender -b --factory-startup -P asset.py`, then `blender -b bird.blend -P shot.py`, then `blender -b shot.blend -P clip.py -- 1 96`.
- Weak in the sparrow: scarf end flies over the beak for a few frames in the jump, far background is only plain circles, wings hardly seen from the front.
- NEXT: the user's yes on the skill plan (grow `blender-3d-marathi`, phases A to E, captions on the Mac included). Do not edit the skill before that; auto mode blocked an edit of its make.py earlier today.

## General skill `blender-3d-studio` (27 Dec 2026, Mac)
- USER: not for one video; one complete skill for any 3D subject (missile, radar, machine, cartoon, character story, film), that decides like an artist with 20 to 25 years of experience, he should not have to say "do this, do that". Videos in Marathi, Hindi AND English.
- DONE: `.claude/skills/blender-3d-studio/` = SKILL.md (flow, 2 stops), references (artist, recipes, lessons), templates, `scripts/studio/` (tools: shapes, materials, light, camera, movement, places, effects, physics, words, people), `scripts/make.py` (check tools new build look render sound finish test), 8 example scenes. Words by `T(mr, hi, en)` and `--lang`.
- The build checks by itself: cut heads, blocked view, labels outside the picture, gaps between shots.
- The old skill `blender-3d-marathi` is unchanged and is only for the lamp-headed village people (Chimni). Its description still says "any 3D video": narrow it when the user agrees.
- NEXT: the user picks a real topic; new session; use the skill. Later: Chimni version 2.
- Demo of 6 kinds in one video (46 s, half-size render scaled up): `studio_lab/all_types_demo.mp4` (not in git; single clips are in the skill's `examples/*/`). Preview times on the Mac: 0.4 to 0.6 s a frame, night city with rain 2.5 s. Weak: glass of the watch, wet road looks flat brown, people in the cartoon mostly stand, sound not heard by a person yet.
- PAUSED (user, 27 Dec 2026, after seeing the demo): "ok ahe, apan ya varti nantar kam karuya". Continue later in a new session with a real topic. Still open: narrow the description of `blender-3d-marathi` to the Chimni people (needs his yes).
