# Reference breakdown: "My best work so far" = Battle of Cannae, 216 BC (29.9 s, 1080x1920, 24 fps)
Studied 25 Dec 2026. `an/sheet.jpg` (36 frames), `an/detail.jpg` (native crops at 0.1 / 13 / 25 s), `an/three_first_frames.jpg` (first frame of all three references side by side). Downloaded file: data only. Copy the method, never the art, music, names or HUD text.
This is the simplest of the three and the one to build first. The shared method and our recipe are here; `ref_300` and `ref_rohan` list only what they add.

## 1. In one line
A fake drone camera looks straight down on a battlefield. Tens of thousands of tiny soldiers move by themselves, two live counters fall, a phase title says what is happening. No voice, no cuts, no characters' faces.

## 2. Story (7 phases)
| Time | Phase title | What moves |
|---|---|---|
| 0-4.5 | ROME ADVANCES | red block of 76,000 marches up at a black crescent of 50,000 |
| 5-8.5 | THE CENTER GIVES WAY | the crescent bends backwards, Rome pushes into it |
| 9-11 | THE FLANKS TURN IN | black wings fold round the sides |
| 12-16.5 | CAVALRY SWEEPS BEHIND | horsemen ride round and close the back door |
| 17-20.5 | ROME IS SURROUNDED | closed ring, red becomes a circle |
| 21-25 | THE POCKET SHRINKS | red counter collapses 40,099 to 6,708 |
| 25.5-29.9 | ROME BREAKS, then HANNIBAL WINS | red 0 (digit turns red), field of fallen, hold |
The side with MORE men loses. The shape of the crowd tells this without words.

## 3. Hook (first 3 s)
Frame 1 is already complete: place name, year, two big numbers, both armies facing each other. No intro, logo or fade. The question is instant: "76,000 against 50,000, who wins?"

## 4. Screen layout (1080x1920, same grid in all three)
- Dark solid bands at top and bottom (#1B1B13, #161711); the picture fades into them. Bottom ~250 px stays empty for the Instagram UI.
- y ~100: red dot + `REC mm:ss:ff` (runs live), `AERIAL RECON` right. y ~175: place name ~70 px, year right. Hairline.
- y ~290-460: two columns, one per army: colour tick, name, count ~65 px, strength bar that shortens, small infantry / cavalry split.
- y ~520-1370: picture with white corner brackets. One tag with a leader line follows the leader (HANNIBAL), one more follows the unit that matters now (CAVALRY).
- y ~1475: `PHASE 01 / 07` in yellow, altitude right. y ~1545: phase title ~60 px caps. y ~1610: segmented bar. y ~1670: small source line `BATTLE RECONSTRUCTION`.
- Fonts (guess by eye): DIN-type grotesk for names and numbers + a monospace for camera data. White, one yellow, one colour per army.

## 5. Picture
- Ground: warm straw field #B28656 with a river and trees on the right. Guess: ONE still top-down image (AI-made or painted), never changed during the film.
- Soldiers: small top-down sprites (helmet, shield, spear, short shadow), each with its own position and jitter. Red #772D27, charcoal, brown for cavalry. Units keep thin gaps between them until contact, then the grid melts.
- Fallen men stay on the ground, so the field records the battle. Light dust at the contact line. No gore.
- Guess: a particle simulation made in code. The counters fall in step with the picture; it is not AI video (men stay consistent, text is perfect, nothing morphs).

## 6. Camera and pace
- One continuous shot, 0 cuts (scene detection at 0.25 finds none). Slow push-in only: altitude label 1558 m to ~994 m, then a small pull-out for the last 2 s.
- The change comes from the phase title every ~4 s, plus counters that never stop.

## 7. Sound (measured, not listened to by ear)
- No speech. Whisper's few words are false hits on music.
- -14.1 LUFS, LRA 3.6. Epic percussive music with strong low end (about 73 % of the energy below 150 Hz), a pulse around 0.8 s.
- All three videos use the SAME recording: correlation 0.92-0.95 between this film at 3 s and the other two at 28.5 s. So this film starts straight at the drop. Track not identified and probably licensed: we need our own.
- Crowd / clash noise swells at ~25-26 s; level dips to -22 dB at 27 s before the last hits: a breath before the result.

## 8. Shared by all three
1. Fixed top-down drone view with camera HUD. 2. Underdog or upset, known real or film battle. 3. Two live counters. 4. One unbroken shot, camera zoom instead of cuts. 5. Phase titles of 2-4 words, no voice, so any language can follow. 6. One leader tagged, so the crowd has a hero. 7. Same music, quiet moment, then a hit. 8. Last frame holds the result.

## 9. Why it works (my reading; no view counts or retention data were available)
- Stakes readable in 1 s without sound. - Counters make people wait for the end. - Scale: tens of thousands of men reward a second look and invite replays. - It looks like real drone footage of an event that no drone could film. - Short text = no language barrier. - Viewers argue in the comments about numbers and tactics.

## 10. Recipe with our tools
| Part | How | Match |
|---|---|---|
| Ground | One large top-down image from Flow (0 credits), no text, at least 2x the closest zoom; or real terrain from elevation data for a true place | good; blur at high zoom is the weak point, so add a second sharper image for close shots |
| Soldiers | WebGL instancing (THREE.InstancedMesh / one quad per man) with 4-6 sprite poses drawn in code or cut from a Flow sheet | very close |
| Movement | Path and formation targets per unit + small noise. Must be a pure function of time (or a pre-baked position file), because `tools/render.py` calls `seek(t)` and may render parts separately | very close; largest piece of work |
| Falls + counters | Each man gets a fixed death time; counter = number alive at t. One source, so number and picture always agree | exact |
| HUD | HTML/CSS as in our reels. Marathi titles in Devanagari, English digits | exact |
| Dust, rain, fire, light | Shader sprites | close |
| Camera | One transform with keyframes, eased | exact |
| Sound | Own licensed or original drums + crowd, swords, arrows, horses. `sfx/` has impact_bass and whoosh_deep only; battle sounds must be sourced | depends on the music found |
- Not matched yet: 50,000+ men at full frame needs a GPU test before we promise a number; 8,000-15,000 is a safe first target. Repo has InstancedMesh / Points work only in reel_sahyadri (storyboard3d) and reel_escrow_70, nothing at crowd scale.
- Flow VIDEO credits: not needed. AI video would lose the counting and keep changing the men.
- Blender (installed) only if we want better soldier sprites or a 3D fort; not needed for version 1.
- Numbers are a simulation: always print "simulation" on screen and take the starting figures from a fact table.
