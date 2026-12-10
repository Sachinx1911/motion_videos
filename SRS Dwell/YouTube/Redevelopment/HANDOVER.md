# HANDOVER - Redevelopment YouTube (5 Dec 2026)
Read this first instead of re-exploring. Folder: YouTube/Redevelopment/ (moved 5 Dec 2026; reels now live in Reels/). Long-video track only; never touch Reels/.

## Done
- POINTS_FULL.md: 127 points (45 original + 66 research + 16 practical from the user's structure file), each tagged stage / level / source, with ✓ / ◐ / ⚠ status and S1-S21 source list.
- VIDEO_MAP.md: every point has exactly one home video (V1 45, V2 31, V3 40, V4 11), checked by script; checklist table for the deep dives.
- V1_OUTLINE.md v2: APPROVED by the user 5 Dec 2026. 11 chapters (0-10), 19:00, ~2,730 words, per-chapter words, points, risk and open-loop lines.
- sources/GR_2026-09-30_79A_english.txt: full English text of the 30 Sep 2026 Govt Order (s.79A) that replaced the 4 July 2019 rules. sources/ext_structure_videos_1-3.md: user's structure file (structure + checklists only, not a fact source).
- Memory youtube-long-videos-separate updated: later, each video-1 chapter becomes its own 15-20 min deep-dive video (PMC, tender + builder, DA + BG + PAAA ...). Not started; wait for the user.

## User decisions
- Scope: all Maharashtra, Navi Mumbai examples; FSI / area part says "हे Navi Mumbai चं उदाहरण, तुमच्या शहरात नियम वेगळे". No Mumbai / Pune FSI numbers (not researched).
- Voice: one ElevenLabs file per chapter (11 files), same day, same settings, loudness matched, pauses trimmed, never sped up.
- Faceless motion graphics + Rohit voice (the structure file's "talking head" is not used).

## Status 5 Dec 2026 (later)
V1_SCRIPT.md draft 1 WRITTEN: 55-row fact table (all ✓, S2/S7/S8/S12 re-fetched), 11 ElevenLabs blocks with tags, 2,653 words (~18:25-19:13), alt hooks, CTA, disclaimer, YouTube text. WAITING for user approval; no voice yet. RERA line says "साधारणपणे" because MahaREAT Feb 2026 (Kolge v. Peninsula) lets layout members complain about layout / FSI changes.

## Original next step (done, kept for reference)
Write `YouTube/Redevelopment/V1_SCRIPT.md`:
1. Re-check every number in V1_OUTLINE "Numbers used" against sources/GR_2026-09-30_79A_english.txt (clause numbers in POINTS_FULL) and S3 / S7 / S8 / S12 → fact table (claim · source value · source · ✓) BEFORE the script text.
2. Script per chapter, word budget from the outline table, ElevenLabs-ready (Devanagari phonetics for English words, numbers in words, no labels), one paste-ready block per chapter.
3. Follow memory rules: script-structure (promise → value → loop), chain-reveal style, engagement CTA (comment 1-11 stage), independent buyer's voice + risks, alt hooks, YouTube title / description with chapter timestamps / tags.
4. Show the user, wait for approval before any voice.

## Status 7 Dec 2026 (video 1 production started)
- Script draft 1 shown to the user (2,738 words = 19:00-19:50; HANDOVER's 2,653 was stale). Chapters 1-10 NOT yet approved ("ठीक" pending). Notes given to user: Ch 0 / Ch 1 are 17 / 29 words over target; "वोट" vs "व्होटिंग" spelling; alt hook choice open.
- User gave the opening voice himself (6 Dec file, ElevenLabs voice "Prashant", not Rohit) and said: "pahila apan he karuya nantar mag baki rahilele karuya". It is Ch 0 word for word. Copied to v1/reel_ch00/vo.mp3; pause trim 67.1 → 60.0 s (no speed-up), -19.4 LUFS, word timings in cue_words.json, site/cues.js built.
- Number check Ch 0: Whisper large-v3 hears "30 सप्टेंबर 2026" and "दोन हजार एकोणीस"; the turbo model mishears both years (2027 / 2001). User should listen once at 36.9 s and 42.5 s of vo_t.wav.
- 16:9 tooling (reels unchanged, default still 1080x1920):
  - Reels/tools/studio.py: `--root <dir>` (folder holding reel_* projects) and `--size WxH`; LONG mode (landscape) skips the 30-90 s and caption checks, 10 Mbps encode, no copy into "All videos & thumbnails". UI reads window.CANVAS (preview, safe zones, aspect ratios).
  - Reels/tools/render.py and review.py: canvas from env VIEW=1920x1080.
  - engine16/ = 16:9 copy of the engine (engine.js, fx.js, index.html template). Never edit Reels/engine for long videos.
  - One chapter = one Studio project: v1/reel_chNN/ (script.md generated from V1_SCRIPT.md, vo.mp3, site/). Run: `python3 Reels/tools/studio.py --port 4547 --root YouTube/Redevelopment/v1 --size 1920x1080`.
  - Tested: 1920x1080 frames from render.py, Studio API + QC list in both modes, a reel frame still 1080x1920. NOT tested: the Studio UI in a browser at 16:9 (this session may not edit .claude/launch.json; the config "long-video-studio-mac" with the args above still has to be added by the user or the main session).
- Look: 3 options rendered in look/look_options.jpg (A navy + gold, B documentary paper, C white studio). WAITING for the user's choice. v1/reel_ch00/site/scenes.js is only a placeholder.

## Voice status 7 Dec (later)
- User sent 7 chapter voices (all "Prashant", recorded 6 Dec = the script was in effect accepted as recorded). Ingested with tools/ingest_voice.py (file → chapter match → trim → cues → large-v3 repair of hallucinated stretches → site/cues.js → number check).
- Trimmed lengths: Ch0 60.0 · Ch1 117.1 · Ch3 155.4 · Ch5 188.9 · Ch7 89.6 · Ch9 106.5 · Ch10 76.1 s (= 13:14). Loudness -18.6 to -22.1 LUFS (match in the mix). All spoken numbers match the script.
- To check by ear (Whisper unsure, not numbers): Ch5 30.8 s "कॉम्पिटिशन" twice?; Ch5 94.4 s "फिजिकली" not heard; Ch1 21-25 s "पूर्ण" twice?
- Later the same day: Ch 4 (125.7 s), Ch 6 (168.7 s), Ch 8 (114.5 s) ingested too (user: take all the files given in the other session). Numbers match. Total 10 chapters = 20:01 trimmed.
- Ch 2 voice came later (file 20_42_28, 79.9 s trimmed). ALL 11 chapter voices are in: total 21:22 trimmed. Ear check: Ch2 77-80 s last word "टाकतो" (Whisper heard "भाग भाग").
- Ear check also: Ch4 21.8 s ("अपॉइंटमेंट लेटर द्यायचं, आणि जनरल बॉडीने" not heard by Whisper).
- Pushed to origin on the user's word: commits up to 7135163. Later commits local only.

## Animation status 7 Dec (evening)
- User: "look A thev, pahila 2 section banav, mag mi tula final sangto karayche ka te" → Look A (navy + gold), rules in look/look.md. Shared helpers engine16/lib16.js (edit there, then tools/sync_engine.py copies into every chapter's site/).
- Ch 0 (60.2 s) and Ch 1 (117.3 s) animated on cues and rendered with tools/render_chapter.py: out/V1_ch00.mp4 (-14.5 LUFS), out/V1_ch01.mp4 (-15.1 LUFS), both 1920x1080. Checked by contact sheet + 4 frames from the mp4s; not watched with sound by anyone yet.
- WAITING: the user watches the two chapters and says whether to go on with Ch 2-10 in this style. Chapters 2-10 still have placeholder scenes.js.
- Studio layout in 16:9: preview where notes were, notes in the right column (user request).

## Open user decisions (7 Dec)
1. Look A / B / C. 2. Is "Prashant" the voice for the whole video, or Rohit for chapters 1-10? 3. "ठीक" for chapters 1-10 (+ hook stays as recorded). 4. Marathi GR comparison before more voice (recommended). 5. Pinned comment on the two "20% bank guarantee" reels.

## Full video status 7 Dec (night)
- User: "sarv banav ani render pan kar, zal ki mi bagto ekda proper ani mag tula changes sangto".
- Ch 2-10 scenes.js written by sub-agents in Look A (same lib16 helpers; some chapters add local icons via ICP.name=). All 11 chapters rendered: v1/reel_chNN/out/V1_chNN.mp4, 1920x1080, -14.5 to -15.1 LUFS.
- Joined: out/SRS_Dwell_Redevelopment_V1.mp4 = 21.41 min (21:25), 1920x1080 h264 30 fps, -14.9 LUFS, 89.8 MB. Chapter timestamps in out/chapters.txt (tools/join.py writes both). Above the 18-20 min target; user not yet asked to cut.
- tools/fix_cues.py: Latin / digit words in cue_words.json rewritten to Devanagari so word timings are aligned, not interpolated (backup cue_words_raw.json). Still interpolated: ch01 114.8-116.8, ch04 24.5-26.5, ch05 67.5-69.4, ch07 30.6-32.1. Ch10 scenes.js has a hard-coded FIX time table for steps 7-9.
- Other tools: cue_print.py N, shots_sheet.py N t1,t2 (→ out/sheet.jpg), render_chapter.py N [N...].
- Studio note #1 (ch00 22.98 s): English word + Marathi suffix is written fully in Devanagari ("व्हिडिओत", not "video त"). Fixed in ch00 / ch01, rule given to all chapters.
- Checked only by contact sheets (out/chk/); nobody has watched the full video with sound. Things to look at in review: red on risk words beyond नाही / नका / रद्द (ch02, ch04, ch08); ch06 "20%" unstruck 22.5-24.8 s; ch05 chip "हा दुसरा 51%"; a few thin frames of 2-4 s; no music bed; no thumbnail yet; YouTube text in V1_SCRIPT.md section 6 still has planned timestamps.
- WAITING: the user watches the full video and gives changes.

- Later 7 Dec (user: "title thumbnail ani baki sarv banav"): out/V1_thumbnail.jpg (1280x720, source thumb/thumb.html) and out/V1_YOUTUBE.md (3 titles, description with real timestamps, tags, pinned comment, upload settings) made. If chapters are re-rendered, re-copy timestamps from out/chapters.txt.
- FINAL thumbnail (user gave the image himself, "hi final ahe"): out/V1_thumbnail.jpg (light style, "Society Redevelopment / संपूर्ण प्रक्रिया / 30 September 2026 GR"); source thumb/final_user.png. Earlier tries out/V1_thumb_A-E.jpg are rejected. Flow note: aspect ratio is now a dropdown in Flow, flow-mcp cannot pick it; set it by hand (or via CDP 9333) and call flow_generate without aspect_ratio.

## Exact next step
Apply the user's notes chapter-wise (scenes.js → shots_sheet → render_chapter.py N → join.py) → thumbnail 1280x720 → YouTube title / description with timestamps from out/chapters.txt → final QC. Start a fresh session for this (context of the 7 Dec session is large).

## Open items (older)
- Two posted reels (reel_redev_da, reel_redev_da_vs_paaa) say "20% bank guarantee" = 2019 rule; 2026 order leaves it to the general body. User has not decided on a pinned-comment update.
- Official Marathi GR text (maharashtra.gov.in ref 202609301657141847) not yet compared with the English translation.
- ⚠ list at the end of POINTS_FULL.md (CIDCO NOC, NMMC audit fine, Rules 2026 numbers, nominee vs heirs, self-redevelopment GR, minority-case citations) is needed for videos 2-4, not for video 1.
- Nothing committed.
