# HANDOVER — RERA: 2016 आधी vs नंतर (first real documentary-board reel, 8 Dec 2026)

## Done
- Research + fact table `research.md`; script `script.md` (ElevenLabs block, caption, `## YouTube`), `youtube.txt`.
- Beat table `beats.md` (41 beats, lint OK) + picture `out/beats_sheet.png` (made by `tools_beats_sheet.py`).
- Look `look.md` (peach linen case board, Forest Peach #7), looks_log line, COLOR_COMBOS #7 marked used.
- Voice: `vo_orig.mp3` (ElevenLabs Bunty) → `vo.mp3` → `trim.py` → `vo_t.wav` 128.46 s. Whisper dropped 77.3-95.8 s; that slice was re-transcribed and merged into `cue_words.json`. Numbers checked on snippets: "30 दिवसांत", "पाचशे" OK. `site/cues.js` via make_cues_js.py.
- Photos R1-R4 (Flow) in `raw/`, watermark removed (1856x2304 sparkle at 1544,1994,62) → `site/a/R1..R4.jpg`.
- `site/scenes.js`: one board 3400x7300, one camera. Camera rule in code: arrive = max(line start + 0.3, previous departure + 0.55); leave = max(next line - 0.3, cue + 0.45). Highlighter is inside papers (`marks` option of PAPER).
- engine/board.js: BDOC accepts `pinCol` (shared engine change).
- Checks: textsize (only pull-back + नमुना tag small, expected), overlap 0. Contact sheet `out/sheet.jpg` (hold frames = cue + 0.4, `tools_holds.py`).
- Audio `out/mix.m4a` (-15.5 LUFS), SFX `out/sfx.json`, SRT `out/captions.srt` (56 captions), thumbnail `out/RERA आधी आणि नंतर - Flat खरेदीचे 6 नियम बदलले - thumbnail.jpg` (`site/thumb.html`).
- Render: GPU=1, 4 parts `out/p1..p4.mp4` (0 / 32.715 / 65.43 / 98.145 / 130.86).

## Studio review round 1 (8 notes, all fixed, 8 Dec 2026)
- 2.6 s readable paper; 82 s rate card is a PAPER with RINGSPAN '+ 2%'; 90 s crack ellipse + arrow + 'दोष' label; 91 s 'डिसेंबर 2025' card + file stack fill the gap; 79% stamp moved off the bar; R4 poster and MahaRERA QR card are separate, label inside the frame; ending = 6-row summary + coral pill + follow + sources.
- Final re-render (GPU) 130.86 s, 28.6 MB, copied to All videos & thumbnails/Videos.

## Next
- Wait for the user's next Studio notes. Studio expects SRS_*.mp4 names: asked whether to change tools/studio.py, no answer yet (do not change it without a yes).

## User decisions
- Topic RERA before/after; script approved ("ok banav"); beats approved; 4 photos made by the user.
- Windows: always check nvidia-smi and render with GPU=1 (memory saved).
