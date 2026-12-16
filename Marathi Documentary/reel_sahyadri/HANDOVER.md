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
