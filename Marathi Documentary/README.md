# Marathi Documentary - working folder

Created 11 Dec 2026. Fourth project in this repo, separate from `SRS Dwell/`, `New Account/` (Asli Tasveer) and `References/Fable9/`.

## What this is
Marathi documentary videos (history, geography, culture). Voice: Marathi, ElevenLabs. Main format: 16:9 long video (1920x1080, 12-15 min) for YouTube, then 2-3 vertical 9:16 Shorts/reels cut from it. Look follows the user's reference video (link awaited) - not the SRS Dwell look.

## Rules
- Everything for this project lives here: videos (`reel_<name>/`), scripts, research, references, finished files. Nothing of this project goes into `SRS Dwell/`, `New Account/` or `References/Fable9/`, and nothing of theirs comes here.
- Shared engine and tools are not copied: use `../SRS Dwell/Reels/engine` and `../SRS Dwell/Reels/tools`. Studio: `python3 "SRS Dwell/Reels/tools/studio.py" --port 4549 --root "Marathi Documentary" --size 1920x1080` (4546-4548 belong to other projects).
- One video = one session. Read `reel_<name>/HANDOVER.md` first if it exists.
- Every number, year and name is checked against a dated source in `reel_<name>/facts.md` BEFORE the voice is recorded (re-recording costs money). History: where sources differ (e.g. a year), say so in the fact table and use the safer wording in the script.
- Script = one paste-ready ElevenLabs block: numbers in words, English words in Devanagari phonetics, no labels or citation leftovers. Never speed up the voice; only trim pauses.
- Maps: check real geometry (OSM, which side, which pass, which fort) before the first render.
- No push, schedule or post unless the user says so.

## Folders
- `references/` - the user's reference videos + `ANALYSIS.md` (script anatomy, visual and sound method).
- `research/` - topic lists, shared facts.
- `reel_<name>/` - one folder per video: `script_raw.md` (user's text, unchanged), `facts.md`, `script.md`, `look.md`, `site/`, `vo.mp3`, `out/`.

## Videos
- `reel_sahyadri/` - "The Entire History of Sahyadri in Just 15 Minutes" (user's script, 1,772 words).

## Status
- [x] Project name, format, language (user, 11 Dec 2026: "Marathi Documentary"; 16:9 long + 9:16 shorts; Marathi, ElevenLabs)
- [ ] Reference video link/file from the user -> `references/ANALYSIS.md`
- [x] Sahyadri: fact table (`reel_sahyadri/facts.md`, 11 Dec 2026)
- [x] Sahyadri: script v1 approved (user, 16 Dec 2026: all 10 changes ok, title "15 Minutes" kept)
- [x] Sahyadri: script v2 approved (user 16 Dec 2026: "सर्व ठीक"; ~14.6 min)
- [ ] Voice recorded (`reel_sahyadri/vo.mp3`)
- [x] Look chosen (user 16 Dec): painted Sahyadri mix (C main + A tilted map + B geology), explainer-video engine
- [x] Look + storyboard approved (user 16 Dec 2026: storyboard v1 flat painted mix, `reel_sahyadri/storyboard.jpg`)
- [ ] Scenes, render, thumbnail, Shorts cuts
