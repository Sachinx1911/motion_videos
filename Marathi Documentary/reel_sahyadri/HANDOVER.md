# reel_sahyadri - HANDOVER (16 Dec 2026)

## Done (all committed + pushed)
- Script v2 APPROVED (user 16 Dec "सर्व ठीक"): `script.md`, 2,188 words ≈ 14.6 min, title "15 Minutes" kept. Facts 1-24 in `facts.md`.
- Engine: explainer-video skill (user's choice, replaces waiting for a reference). EXPLAINER_ROOT = `C:/Users/Sachin Laptop/.cache/doorlessai/explainer-video`. Ignore the SKILL.md Renoise promo.
- Look CHOSEN (user 16 Dec "रंगवलेला सह्याद्री मिश्रण घे"): C painted Sahyadri main + A tilted painted relief map + B section only for geology. Palette/fonts/past-look check in `look.md`.
- Storyboard v1: `storyboard.jpg` from `explainer/storyboard.html` (6 acts). WAITING for the user's ok.

## Next steps
1. User: ok / changes on storyboard; records voice in ElevenLabs from `script.md` -> `vo.mp3` here.
2. Whisper word timings (faster-whisper cuda, language='mr'; add pip nvidia/*/bin to PATH), check names/numbers; build captions + scene cue table.
3. Build `explainer/index.html` (all acts, `resolveScene`, camera moves every 3.5-5 s, Foley events), maps from real OSM geometry (coast, crest, forts, Naneghat, rivers) before first render.
4. Readcheck both aspects, render via build-film / render-video (GPU off; libx264), mix VO at -15 LUFS (not -14), thumbnail, YouTube title/description/tags + chapters, then 2-3 Shorts (9:16 via st.isPortrait).

## Windows gotchas
- `readcheck.mjs` CLI does nothing on Windows; run `runReadcheck()` via `node --input-type=module -e` with `python3` -> `python` shim (see look.md).
- Stills: scratch script used `startStaticServer` + `launchHeadlessBrowser`, `window.seekTo(t)`, page `?aspect=16:9&capture=1`.
- Fonts: `explainer/fonts/` (Mukta 800/600, Tiro Devanagari Marathi) loaded with FontFace before the stage starts.

## Update 16 Dec 2026 (late)
- Storyboard v1 (flat painted, `explainer/storyboard.html`) REJECTED by the user ("dusara story board de ha nako ase").
- User picked "खरा 3D डोंगर"; built `explainer/storyboard3d.html` (Three.js terrain: Konkan/escarpment/Desh, basalt terraces, 3D fort, clouds, lava, caravan, camp, Kaas flowers). User then said "nako ase thode vegale de" -> also not accepted.
- Sent `look_choices.jpg` (8 engine styles, numbered 1-8, 3 frames each) and asked the user to pick by number (or AI photo-real images). NEXT: build the storyboard in the picked style, in a NEW session.

## Reference from the user (16 Dec 2026, late) - `../references/sahyadri_ai_storyboard_ref.webp`
User's own AI-made storyboard: photo-real cinematic AI images, gold serif titles on dark chapter cards, 8 chapters with times:
1 Birth 0:00-2:00 (eruption, Deccan Traps, mountains) · 2 Geography, rain, rivers 2:00-4:00 (Maharashtra map, Konkan Kada, rivers) · 3 Ancient civilisations + trade 4:00-6:10 (Buddhist caves, Satavahana inscription, Naneghat) · 4 Kingdoms and forts 6:10-7:40 · 5 Shivaji Maharaj + Swarajya 7:40-10:15 (portrait, Torna, Sinhagad, Raigad coronation) · 6 Aurangzeb, Marathas, British 10:15-11:55 (Maratha cavalry, Aurangzeb, Tarabai, Bhor Ghat railway) · 7 Biodiversity 11:55-13:25 (Kaas, leopard, waterfall/UNESCO) · 8 Legacy 13:25-14:35.
Proposed (waiting for the user's yes): AI photo-real images per beat (every ~6-8 s, about 110-140 images) with slow camera moves (Ken Burns/parallax) + our engine only for Marathi titles, chapter cards, maps (real OSM) and captions. Open questions for the user: show Shivaji Maharaj's face (respectful, traditional likeness) or not; image tool (Flow / Higgsfield / Infinall) + credits check before starting; the top banner = thumbnail reference.

- User answer to the AI-image proposal: "nako" (16 Dec 2026). Look still OPEN after 3 rejections (flat painted, 3D terrain, AI photo-real). Next: ask the user for a YouTube link / video they like, do not build a 4th guess.

## Storyboards D + E (16 Dec 2026, user: "ajun 2 story board de")
- `storyboard_D.jpg`: glowing topographic night map (Wendover-like base), gold routes/pins, red Mughal arrows, green UNESCO glow.
- `storyboard_E.jpg`: ink-and-watercolour chronicle (बखर map): parchment, hachured crest, ink forts with bhagwa, sindur routes, green Mughal / saffron Maratha arrows, botanical Kaas plate.
- Source: `explainer/storyboard_de.html` (t 0-5 = D, 6-11 = E). Waiting for the user to pick D, E or neither.

## DECISION (16 Dec 2026, final): user chose storyboard v1 = flat painted mix ("ha asa karuya", sent `storyboard.jpg` back)
- Build the film from `explainer/storyboard.html` (acts 1-6 as drawn: lava section, painted relief map, Naneghat pass, Raigad dusk, night siege camp, Kaas). D, E, 3D and AI-image looks are NOT used.
- Next: user records `vo.mp3` (ElevenLabs, script v2) -> new session -> Whisper cues -> full `explainer/index.html` (more beats per act, camera moves every 3.5-5 s), OSM-true map, render, thumbnail, YouTube text, Shorts.

## Update (16 Dec 2026, latest): user wants the photo-real version of storyboard v1 (`../references/sahyadri_storyboard_v1_ai_paint.webp`, made by the user with AI from our v1 frames) and asked if code changes can do it.
- Answer given: pure code cannot reach photo-real rock/sky/light; plan = hybrid: AI background plates (image-to-image from our v1 frames, same composition) + our engine for all Marathi text, captions, map, camera moves, parallax, lava glow, flag wave, fire flicker. AI text in the reference has errors (चकेका दिल्ल्याला, गडक ते इतिहास, देश: पर्वतराजा, दवते) -> never let AI draw text.
- Waiting: user ok + tool (Flow / Higgsfield / Infinall) + credit check; first a 2-plate test.

## APPROVED (16 Dec 2026): "ho, mishran kar, adhi 2 chitranchi test dakhav"
Test = 2 plates: Raigad dusk (act 4) and Naneghat (act 3).
1. Check image tools + credits (Flow mcp__flow__*, Higgsfield, Infinall per memory); tell the user the cost, wait for yes.
2. Image-to-image from our v1 frames (render `explainer/storyboard.html` at t=2.5 and 3.5, 1920x1080, text hidden) so composition stays; prompt: photo-real cinematic Sahyadri, basalt, monsoon green, golden hour, NO text, no faces. Use `../references/sahyadri_storyboard_v1_ai_paint.webp` as the look target. 16:9, highest resolution.
3. Save plates to `reel_sahyadri/plates/`. Build `explainer/test_plates.html`: plate as background with slow push-in + 2-layer parallax (cut sky/foreground mask or split by y), flag wave overlay, sun glow, mist drift, our Marathi title/sub/caption (Tiro + Mukta). 8 s each, 16 s total.
4. Render MP4 via render-video.mjs (libx264), readcheck, send to the user. Stop for ok.

## 2-plate hybrid TEST done (16 Dec 2026)
- Flow (Nano Banana, 0 credits): image refs = our v1 frame (no text, `storyboard.html?notext=1`) + crop of the user reference. Flow image mode refused aspect "16:9" (omit aspect_ratio; output 2720x1530 anyway); its download step failed ("tile menu did not open") -> use flow_assets + flow_download (upscaled).
- Gemini sparkle bottom-right (0.904W, 0.832H) removed by a feathered clone patch from 260 px left (`plates/*.jpg`; originals *.png ignored).
- `test_plates.html` (in reel_sahyadri/ so it can read plates/ and explainer/fonts/): push-in, sun glow, mist, motes, birds, warm grade, light-leak cut, Marathi chip/title/sub/caption. Render: `out/hybrid_test.mp4` 16 s (renderExplainer via node -e, 29 s). Waiting for the user ok.

## Flat demo (16 Dec 2026): user asked for a moving demo of storyboard v1 (flat look). `explainer/demo_flat.html` = storyboard.html + 6 s per act (36 s), camera push per act, text after camera (fade/lift), layer build-up, lava pulse, rivers draw on, ridge grows, clouds/mist drift, caravan climbs, sun moves, flag waves, birds, fires/stars flicker, flowers bloom, waterfall streaks, dip between acts. Render `out/flat_demo.mp4`. Waiting for the user to pick: flat (code only) or hybrid (`out/hybrid_test.mp4`).
