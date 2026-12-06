# HANDOVER — reel_redev_change_builder (t0512d, redevelopment series 4/4)
> Moved 6 Dec 2026: this Infinall-test copy now lives in Reels/reel_redev_change_builder_infinall (the finished reel is Reels/reel_redev_change_builder).

## User decision (5 Dec 2026, latest)
- Build this reel the usual way: our local engine (HTML seek(t) scenes, `tools/render.py`), white bg + colourful meaning-coded elements, like parts 1-3.
- Do NOT use Infinall AI videos/images in the reel.
- Use Infinall Chat (https://app.infinall.ai/chat, model **Fable 5.2**, already signed in in the built-in browser) to WRITE the files: `look.md`, `theme.json`, `site/scenes.js` element/scene code, SVG elements, research. Goal: save Claude tokens — let Fable write the long code, Claude only pastes it in, renders, checks and fixes.
- Credits page still shows 1,000 (no deduction recorded for the voice or the test videos).

## Done
- `script.md` — final house-style script (draft 2) + beats table + fact table. Voice was recorded from it.
- `vo.mp3` (= `vo_raw.mp3`) — user's ElevenLabs Rohit voice, 65.6 s, 160 words, 2.44 w/s → no atempo needed.
- `cue_words.json` + `transcript.txt` — faster-whisper word timings of vo.mp3 (tools/whisper_win.py). Use these for CUES / captions.
- Approx section times: Hook 0-8.5 · Promise 8.5-13.5 · Result 13.5-17.5 · Loop1 17.5-20.5 · Value1 20.5-39 · Loop2 39-41.5 · Value2 41.5-54.5 · Risk 54.5-62.8 · CTA 62.8-65.6 (+2 s end card "माहितीसाठी, कायदेशीर सल्ला नाही"). Re-check against cue_words.json.
- `youtube.txt` — title/description/tags from Fable (check before use).
- `shots.csv` — Fable's AI-video shot list (now NOT used; the scene ideas per beat can still guide the element scenes).

## Not used / leftovers in Infinall (ignore)
- Test voice (MAI Voice 2 has no Marathi voice; Prabhat EN-IN read Devanagari).
- MiniMax H3 Max Turbo clips started: hook 5 s, shots 2, 5, 6, 7, 9, 10, 11 (studio projects). User does not want them in the reel.
- Fable's captions.srt had broken timing (ran to 1:27) — do not use; build captions from cue_words.json.

## State at end of session 1 (5 Dec 2026, evening)
- `site/` = copy of reel 3 engine (index.html, engine.js, lib.js, fx.js, cta.js, a/ fonts+logos). NO scenes.js yet. `site/cues.js` made from vo.mp3 (tools/make_cues_js.py; note: its SW also contains the "End card ..." words after CTA, harmless). `cue_check.txt` = phrase start times.
- `theme.json` = remix_newspaper_notice (palette #6 Newspaper from research/COLOR_COMBOS.md: #FAF7F0 / #D7263D / #E0A800 / #111111).
- `fable_input.txt` (85 KB) = full brief for Fable 5.2 + reel 4 script/cues + reel 3 engine + scenes.js example. The brief asks Fable for a complete self-contained `scenes.js` + `look.md` (two code blocks).
- Upload problem: the built-in browser pane cannot attach/paste into Infinall (clipboard paste does not reach the pane, page CSP blocks fetch/iframe from localhost). User decided: **user attaches `fable_input.txt` himself** in Infinall Chat (+ Add files, model Fable 5.2) with a line like "brief file madhe aahe, tyapramane kar", then Claude reads Fable's answer (`document.querySelectorAll('pre')` via javascript_tool), saves `site/scenes.js` + `look.md`, renders.
- Infinall facts learned: Free plan; video Pro-only except LTX 2.5 Pro 26, Kling V3 Pro 28, MiniMax H3 Max 24, MiniMax H3 Max Turbo 12 cr/s; home Video form: set length via JS (range input native setter + input event; slider closes on key/click), aspect 9:16 menuitemradio; the Create button needs a real click (computer left_click), JS click is ignored; MAI Voice 2 has no Marathi voice. Credit history still showed only +1,000 welcome credits after 1 voice + ~8 clips.

## Next step (fresh session)
0. User attaches `fable_input.txt` in Infinall Chat (Fable 5.2) and sends; Claude collects scenes.js + look.md from the reply, then step 3 below (steps 1-2 are already done in fable_input.txt).
1. Read `WORKFLOW_SIMPLE.md` and grep a recent reel (`reel_redev_da_vs_paaa/`) for the scenes.js / timing.js pattern (do not cat whole files). Pick next unused palette from `research/COLOR_COMBOS.md` (no purple; white bg; memory rules: no fixed props, objects match spoken words, gaps, A/B pairs same size, no curtain transition).
2. In Infinall Chat (Fable 5.2), paste: the engine contract (seek(t) API, how scenes.js is structured — a short excerpt), the script + beat times, the palette, and the design rules; ask Fable to write `look.md`, `theme.json`, `site/scenes.js` (+ SVG elements). Get code via the page's `pre` blocks (javascript_tool), write files locally.
3. Render with tools/render.py, contact sheet with tools/sheet.py, fix, show the user. Then thumbnail + YouTube text (memory rule).
4. Commit nothing until the user says so.
