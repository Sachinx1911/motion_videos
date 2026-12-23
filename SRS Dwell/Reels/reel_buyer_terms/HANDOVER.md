# HANDOVER: reel_buyer_terms (23 Dec 2026)
"सही करण्याआधी हे 12 शब्द": one reel + a free 30-term PDF for the comment keyword "शब्द". Everything is committed, nothing pushed.

## User decisions
- No presenter / model from the reference. Format A (one reel + PDF). Script OK, keyword शब्द. Look + storyboard v1 OK.
- Not heard back yet on the voice: 5.2 s and 84.6 s may sound like Hindi "और" instead of "आणि"; "करण्याआधी" (1.1 s) sounds close to "करने आधी". Ask once before the render.

## Done
- Reference study: References/ref_33_terms/ANALYSIS.md. Topic t2312a in research/topics.json.
- script.md: ElevenLabs block (matches the final voice, 191 words), fact table 15 rows, caption, YouTube, list of the 18 extra PDF terms (Notes).
- Voice: vo.mp3 86.5 s = pause trim + two lines cut (never sped up). Full take: raw/vo_elevenlabs_full.mp3. vo_t.f32 is only a cache; trim.py rebuilds it.
- cue_words.json: "दोन" 13.1 s added by hand. site/cues.js built from it (python3 ../tools/make_cues_js.py), 191 words. 23 Dec: about 60 words corrected (Whisper put words after a pause at the START of the pause, ~0.2 s early); the raw Whisper output is cue_words_whisper.json. Do not rerun cues.py over it.
- look.md APPROVED ("Cheat sheet board", COLOR_COMBOS #18). Storyboard: out/storyboard.html + .jpg, source sb/storyboard_src.html, build `python3 sb/build.py`.
- After the OK, small fixes only: props that stuck out of the card (3, 7, 8, 9, 12) now fit inside it, contract lines in frame 1 stay on the paper, frame 20 shows its own spoken line. Card is y 790-1590 (look.md says 860-1500, the storyboard is right).
- site/index.html loads art.js, page colour #F6F5F1. audio.json {"bed": 0.1}. site/scenes.js: written, see below.

## Scenes (23 Dec 2026, OK from the user: "ठीक, render कर")
- site/scenes.js: VOEND 86.5, END 89. Helpers: G() = part that enters at a cue, MV() = part with its own motion, WORDS() = words that appear when spoken, PC() = content of the lower card, CARDT() = one term card, CAPS() = captions.
- Checked: no page errors, no part outside the card or right of x 860 (y 880-1700), only one caption at a time, no text on text, every part on its cue. out/mix.m4a built (END=89 python3 ../tools/audio.py after render.py sfx).
- Small changes from the storyboard: the board comes in with "12 शब्द" (was one beat later); long board names in two lines (41 px); group openers show big spoken words in the card, no caption; page title reads "इंडेक्स II" (the spoken word) instead of "सूची II"; term 10 shows the OC seal go empty on "OC शिवाय" and ✗ on the key at "नका"; a "PDF ✓" reply on "पाठवतो".
- Review images: out/scenes_sheet.jpg, out/compare_frames.jpg (next to reel_allotment_vs_possession).

## site/art.js
PAGE(), HEADER(sec), BOARD({fill,cur,q,rows,y,s}), SLOT(i,o), CARD(i,{hi,mean,prop,link}), PROP[0..11], CAP(txt,hi,col), HOOK_SIGN/HOOK_12/HOOK_PEOPLE, LOOP1, LOOP2, PDF, END_CARD. PROP[11] takes {soc:1} or {deemed:1}. LOGO and ART_IMG are set at the top of scenes.js.
Name clash warning: art.js already defines T (SVG text), C, F, OK, NO, SVG. In scenes.js do not write `const T=i=>WT[i]` as older reels do; use another name (e.g. TM). The engine owns IMG. Check with: cat site/{engine,fx,lib,cta,cues,art,scenes}.js > /tmp/all.js && node --check /tmp/all.js

## Final files
- out/SRS_Dwell_buyer_terms.mp4 (89 s, 1080x1920; Studio render, 6 clips of 15 s in out/clips). Thumbnail: site/thumb.html -> out/SRS_Dwell_Buyer_Terms_thumbnail.jpg. Both are in "All videos & thumbnails" as 80_Buyer_Terms_2026-12-23.
- Not posted, not pushed.

## Cheat-sheet PDF (APPROVED by the user 23 Dec 2026: "PDF ठीक आहे")
- out/SRS_Dwell_30_Shabd.pdf: A4, 2 pages. Page 1 = the 12 reel terms (same numbers and meanings), page 2 = the 18 extra terms (13-19 बुकिंगआधी, 20-24 पैसे, 25-30 चावी). Three Lanes colours, footer "माहितीसाठी, कायदेशीर सल्ला नाही".
- Text and layout live in pdf/build.py; it writes pdf/index.html and the PDF and prints an overflow check ("bad" must be []). Run: python3 pdf/build.py. "| " in a line = line break.
- Sources for the 18 terms: script.md "PDF fact table". Weakest: 23 (registration fee cap read in a copy of the official fee table, IGR page not reached); 13, 16, 21, 22 are market practice, not law.

## Next step
1. Before posting: check the registration fee cap (1%, max ₹30,000) once on the IGR Maharashtra site.
2. Replies to "शब्द" comments are sent by the user or an auto-DM tool; nothing is set up.
3. Post and git push only on the user's word.
