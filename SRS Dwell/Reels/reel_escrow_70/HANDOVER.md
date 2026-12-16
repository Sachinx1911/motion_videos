# HANDOVER — reel_escrow_70 (16 Dec 2026)
Topic r066 "70% escrow खातं: तुमचे पैसे कुठे जातात?". Started from session local_9dc05a6d (side session).

## Done
- script.md (fact table, alt hooks, caption, YouTube) + youtube.txt — approved implicitly (user sent voice). Committed + pushed.
- Voice: ElevenLabs Bunty → `vo_orig.mp3` (93.96 s, untracked) → `../tools/trim.py` → `vo.mp3` / `vo_t.wav` 85.5 s, pace 2.48 w/s (no atempo). `cue_words.json` via `../tools/cues.py` (GPU, mr). All numbers heard right. Listen check: 0:52 "खातं गोठवते" (Whisper heard "उठाउते").
- Look: user asked to use the new explainer-video skill. Three drafts built with the engine (EXPLAINER_ROOT = C:/Users/Sachin Laptop/.cache/doorlessai/explainer-video, read-only):
  v1 plumbing (`explainer/plumbing_v1.html`), v2 matrix llm-transformer-3d (`explainer/matrix_v2.html`), v3 Military TO&E cards (`explainer/cards_v3.html`, user said "nako"). **v4 "Vault money" on wealth-compounding = current** (`explainer/index.html`, `look.md`, `storyboard.jpg`). Waiting for user OK on v4. Rebuild script lived in the session scratchpad; if index.html needs changes, edit it directly (it is self-contained, ~45 KB).

## How to preview / stills
`node tools/engine_stills.mjs reel_escrow_70/explainer/index.html reel_escrow_70/sb2 4.6 24.8 ...` (from `SRS Dwell/Reels`) → PNG per time (uses engine server + headless Chrome, aspect 9:16).

## Next step (after user OK on look)
1. Fix any notes on storyboard frames.
2. Run readcheck: `node "$EXPLAINER_ROOT/core/render/readcheck.mjs" <abs path>/explainer/index.html --aspect 9:16` (fix overlaps, max 3 passes).
3. Render silent video: `node "$EXPLAINER_ROOT/core/render/render-video.mjs" <abs>/explainer/index.html --aspect 9:16 --fps 30 --out out/silent.mp4`, then mux `vo_t.wav` (+ sfx if wanted) with ffmpeg libx264, -15 LUFS, < 29 MB → `out/SRS_escrow_70.mp4` (house encode rules; NVENC broken).
   (Not the usual engine/ scenes.js pipeline: this reel is drawn by the explainer engine. Studio Preview will not show it.)
4. Thumbnail (character reaction rule, no purple), caption already in script.md, YouTube text after render.
5. Tracker r066: no artifacts db tools were loaded; skipped.

## Files touched (uncommitted at handover)
look.md, storyboard.jpg, sb/ (v0 static board), sb2/ (stills + old boards), explainer/ (3 html + fonts + logo), research/looks_log.md (last line), research/COLOR_COMBOS.md (#13 Banknote Brass, marked "tried"), tools/engine_stills.mjs.

## User decisions
- Voice Bunty as is. Look: user wants engine styles; last pick "Military TO&E Cards". Dark/dusk bg accepted for this reel by choice (memory rule says white bg).
