# reel_property_docs HANDOVER (16 Dec 2026)
- Reference: `raw/reference.mp4` (never commit), notes in `reference_notes.md`.
- Script: `script.md` draft 1 (230 words, 9 papers: new 5 + resale 3 + Navi Mumbai सिडको 1), fact table 13 rows, caption, `youtube.txt`.
- Voice: Bunty (ElevenLabs 16 Dec 12:54) `vo_orig.mp3` 116.0 s → atempo 1.12 → `vo.mp3` 103.6 s → trim (MAXG 0.18 s, copy of ../tools/trim.py) → `vo_t.wav` 89.9 s. `cue_words.json` (cuda, mr); Whisper skipped 43.3-58.9 s, re-transcribed that window and merged (252 words). All numbers / CC / OC / सिडको checked.
- Key cues: hook 0.0 · promise 4.3 · 1 @8.3 · 2 @11.5 · 3 @15.4 · 4 @18.0 · loop1 @24.7 · 5 OC @28.9 · resale/6 @34.4 · 7 @40.2 · 8 @43.3 · loop2 @51.4 · पण ॲक्च्युअली @54.0 · 9 @60.6 · recap @67.4 · insight @79.4 · CTA @82.7.
- Look: APPROVED 16 Dec 2026 ("ठीक आहे, हेच बनव") = storyboard v5 (`storyboard.jpg`, source `sb/storyboard.html`, paper builder JS at its end). Exact reference style: near-black + per-beat glow (crimson/navy/teal/amber/grey, no purple) + grid + stars; "कागद n/9 · नाव" label + 9 dashes; one big tilted cream paper with bar-data, full-width highlight band, green callout pill on it, नमुना watermark, शिक्का seal, photo; green/red stamps; caption 2 lines no card (keyword yellow, 2nd line red/green/white). Rejected on the way: white file look, sage/sky/navy/blue bgs, tiny-text 3D papers. Details in `look.md`.
- Next (user said build it): site/ (engine) + scenes.js on cues, check text overlap every 2 s, render GPU=1, -15 LUFS, <29 MB, thumbnail, YouTube text.

- Frame plan (9 storyboard frames → beats): F1 hook fan 0.0 · F2 5|3|1 groups 4.3 · F3 महारेरा paper + P5XXXX callout 8.3 · (2 नकाशा+CC 11.5, 3 टायटल 15.4: same paper style, own frames) · F4 विक्री करार + REGISTERED + 10% line 18.0 · F5 "05 ?" card 24.7 · OC paper + "OC हो, तभी possession" style stamp 28.9 · F6 chain 2008/20??/2026 34.4 · 7 share certificate + no dues 40.2 · F7 tax + light bill, red bands, जुनी थकबाकी 43.3 · loop2 "?" card 51.4 · F8 पण ॲक्च्युअली → सातबारा out, सिडको लीज in 54.0-67 · F9 recap: cards flip to "?" backs then all 9 tick 67.4 · insight 79.4 · CTA fan + सेव्ह करा 82.7.
- Rules: cut every ~3-6 s like the reference; no curtain transition; check text overlap every 2 s (user strict); final encode libx264, -15 LUFS, <29 MB; GPU=1 render; then thumbnail (character reaction / navy+gold+red pill style) and YouTube text (`youtube.txt` exists).

## Animation v1 (16 Dec 2026, session 2)
- site/: engine.js fx.js lib.js cta.js + fonts copied from reel_bhishi; index.html = same engine + reference theme (#glow per beat via GLOWAT, grid, stars in drawBokeh); cues.js (make_cues_js.py); scenes.js = 17 beats on Q() cues, DOC() paper builder (storyboard 2x), CALLDRAW callout on band, label+9 dashes HUD.
- Overlap check: `python chk.py 0.25` (captions/HUD vs items, caption line count). Only 1-tick transition hits left.
- Contact sheet out/sheet.jpg (every 2 s) shown to user; waiting for OK before final render.
- Next: on OK → render (GPU=1, see ../reel_home_loan_charges/HANDOVER.md recipe, END=89.9, -15 LUFS, <29 MB), thumbnail, YouTube text, commit+push (never raw/reference.mp4).

## Final render (16 Dec 2026)
- User: "ठीक आहे, render kar" on contact sheet v1.
- out/SRS_Dwell_Property_Docs.mp4: 1080x1920, 89.9 s, -15.2 LUFS, 26.7 MB (GPU=1, 4 clips parallel, 2-pass x264 2240k + mix.m4a, END=89.9 FXG=0.24 DUCK=0.4). Copied to All videos & thumbnails.
- Thumbnail out/SRS_Dwell_Property_Docs_thumbnail.jpg (site/thumb.html): user said no character ("he charater use nako karu") → red "9 कागद" stamp + paper fan + yellow pill "तपासले का?" on reel bg.
- YouTube text: youtube.txt (ready).
- Note #1 (0.28 s glitch): fan kept, hook items visible from frame 0 (t0 -0.05, fade din .01), stack then fans; re-rendered 26.7 MB -15.2 LUFS.
- Open: user watches once with sound; notes → fix → re-render.
