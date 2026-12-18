# HANDOVER: reel_bhishi (16 Dec 2026)

## Done
- Topic changed by the user: was "BC लावून flat", now भिशी only (no flat / down payment). Word "भिशी", not "BC". Folder renamed reel_bc_flat → reel_bhishi.
- script.md draft 3 (fact table, maths, alt hooks, caption) + youtube.txt. User voiced it as is.
- Voice: vo_orig.mp3 (ElevenLabs Bunty) → vo.mp3; trim → vo_t.wav 104.3 s (116.7 raw). 251 words = 2.4 w/s. User: keep length as is ("same thev"), no atempo. QC 30-90 s check will be red (user accepted).
- Whisper (cuda, mr): heard पन्नास लाख as "15" (known Whisper habit); user listened to out/check_pannas_lakh.mp3: correct. cue_words.json fixed at 70.52 s. cues.js built (tools/make_cues_js.py).
- Look "भिशीची वही" (look.md, COLOR_COMBOS #14 Vahi Ink, looks_log line), storyboard.jpg (sb/storyboard.html). User did not object, asked to go ahead.
- site/: engine.js fx.js lib.js cta.js copied from reel_home_loan_charges; index.html = same engine + notebook theme (#grid = ruled lines scrolling, #margin); scenes.js v1: 10 scenes S1 hook … S10 CTA, all times by Q().
- Frame check: out/sheet.jpg (no page errors).

## Final render (16 Dec 2026)
- out/SRS_Dwell_Bhishi.mp4: 1080x1920, 104.3 s, -15.1 LUFS, 26.7 MB (GPU=1, 4 clips parallel, 2-pass x264 1950k + mix.m4a). Copied to All videos & thumbnails.
- Thumbnail: out/SRS_Dwell_Bhishi_thumbnail.jpg (site/thumb.html): shocked character + red "30%" stamp + coin stack + navy pill "भिशी व्याज?".
- User asked "render kar" before any Studio review notes.

## Open / next
- User to watch once with sound (QC gate). Notes → fix → re-render.
- Done already: render (GPU=1, see reel_home_loan_charges/HANDOVER.md render recipe; END=104.3), thumbnail (navy+gold+red pill, character reaction rule in memory), YouTube text.
- Ideas if the user wants more motion: coin rain behind S1, coins dropping into pot through S3.

## Files
script.md, youtube.txt, look.md, storyboard.jpg, sb/, vo*.mp3, cue_words.json, site/*, out/sheet.jpg
