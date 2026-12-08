# cinematic-skill: what we took, what we skipped (8 Dec 2026)
Source: https://github.com/Moh4696/cinematic-skill (MIT). `skills/cinematic-film/SKILL.md` + `references/` (film, story, sound, performance) + `scripts/` read.
It makes narrated 16:9 documentary films in Python + Skia: one big board, one continuous camera, hits on the narrator's words.
We did NOT install it and do NOT run its pipeline. Everything below is rewritten in our own HTML/JS engine and tools.

## Taken (now in our repo)
| Their idea | Ours | Where |
|---|---|---|
| One world = one big board of photos / documents / cards; camera glides between clusters | Documentary **board look**: `BOARD()` with surfaces cork / linen / slate (navy) / blueprint, surface bleeds past the edge so wide shots never show the end | `engine/board.js` |
| `film.shot(t,x,y,zoom,rot)` camera keys, monotone spline (no overshoot), hold = two keys close, handheld drift, motion blur on whips, auto whoosh | `SHOT(t,x,y,zoom,rot,{rad,dim})`, same behaviour; swoosh added automatically on a fast move | `engine/board.js` |
| Spotlight that follows the camera, light looks dim to grey, dark looks to black | Spotlight overlay tied to `SHOT` (`rad`, `dim`); light boards dim to grey, dark to navy (never black) | `engine/board.js` |
| Items: Print, PaperDoc, Card, Stamp (+shake), PenMark (highlight / ellipse / underline / strike), StringLine, Counter, BigText | `BPHOTO`, `BDOC`, `BCARD`, `BSTAMP`, `BMARK('hl'/'ring'/'under'/'strike'/'tick')`, `BSTRING`, `BCOUNT`, `BLABEL` | `engine/board.js` |
| Document recreation = header + grey rows + ONE real sentence, labelled a recreation | `BDOC` always has grey rows and a `नमुना` tag; only one real line (our rule: no real govt documents on screen) | `engine/board.js` |
| Beat table before building (line, hero, typed) + lint (long lines, no hero, typed = spoken, digits) | `beats.md` template (line, cue word, hero, typed, camera, sfx) + `beats_lint.py` (one hero, 4-18 words, cue exists in cues.js, typed is not the whole line, one sound, camera keeps changing) | `research/BEAT_TABLE_TEMPLATE.md`, `tools/beats_lint.py` |
| SRT writer | `srt.py`: SRT from cues.js (SCRIPT spelling, not Whisper's) for the YouTube upload. Not burned in (our rule: no subtitles) | `tools/srt.py` |
| "Type you can read on a phone in one second: about 3% of frame height" | Adapted to 9:16: min **32 px** rendered on 1080x1920 (about 3% of width); measured after camera zoom | `tools/textsize.py` |
| Self-review list (dark on dark, spotlight lagging, labels colliding, cut by frame edge, empty frame mid-move, land camera 0.3 s after the hero, final pull-back composed) | Added to the pre-render checklist | `VIDEO_RULES.md` §11, `LOOK_REMIX.md` §5 |
| Sound: riser ends ON the section start; "boom" only once or twice per film; voice always wins | Added as sound notes | `VIDEO_RULES.md` §8 |

## Skipped, and why
- **Their renderer (Python + Skia, parallel workers)**: we already have a deterministic renderer (`seek(t)` + Playwright). Two engines = double maintenance.
- **16:9 only**: their layouts and scale numbers are for landscape; we rebuilt the camera for 1080x1920 (screen anchor y 880 inside our safe area).
- **Scratch TTS (macOS say / espeak)**: weak on Windows and no Marathi; we keep ElevenLabs + Whisper word times (cues.js / `Q()`).
- **Burned-in caption styles**: our rule is no subtitles. Only the SRT sidecar was taken.
- **Wikimedia Commons fetcher, map projector, image grading**: our images come from Flow / Nano Banana or the user; maps go through `tools/geo.py` / OSM.
- **Synthesised SFX library and music mixer**: we have `tools/audio.py` (pop / swoosh / impact set, duck, -15 LUFS). Their loudness target (-15 LUFS) is the same as ours.
- **Their font roles (Bebas Neue, Homemade Apple)**: no Devanagari. We stay on Poppins.
- **Red string as a default for every board**: red = problem in our palette; use the string only for "this leads to that". Orange stays only for marking plots/areas.

## Things learned while building the demo (keep these)
- File size: a textured board moves every frame, so it compresses badly. First demo: 30 MB for 9 s (crf 17 + grain). Fix: low-contrast surface (`k` speckle strength 0.45) + grain off -> after the normal 2-pass 2100k encode, 2.4 MB for 9 s (about 16 MB per minute) and the hold frames stay sharp.
- 9:16 needs closer shots than 16:9: hero zoom about 1.25-1.35 so one document fills the width; the lower third stays free for Instagram's caption area.
- The final pull-back is a composition, not reading text: `textsize.py` will flag the small papers there; that is expected. Check text only at the hero HOLD times.
- `overlap.py` ignores board items (`allowOver`): stamps and marks sit on papers on purpose.

Demo: `reel_board_demo/` (9 s, no voice, sfx only) -> `out/Board look demo.mp4`, `out/Board look demo - contact sheet.jpg`.
