# HANDOVER: reel_buyer_terms (23 Dec 2026)
"सही करण्याआधी हे 12 शब्द": one reel + a free 30-term PDF for the comment keyword "शब्द". Everything is committed, nothing pushed.

## User decisions
- No presenter / model from the reference. Format A (one reel + PDF). Script OK, keyword शब्द. Look + storyboard v1 OK.
- Not heard back yet on the voice: 5.2 s and 84.6 s may sound like Hindi "और" instead of "आणि"; "करण्याआधी" (1.1 s) sounds close to "करने आधी". Ask once before the render.

## Done
- Reference study: References/ref_33_terms/ANALYSIS.md. Topic t2312a in research/topics.json.
- script.md: ElevenLabs block (matches the final voice, 191 words), fact table 15 rows, caption, YouTube, list of the 18 extra PDF terms (Notes).
- Voice: vo.mp3 86.5 s = pause trim + two lines cut (never sped up). Full take: raw/vo_elevenlabs_full.mp3. vo_t.f32 is only a cache; trim.py rebuilds it.
- cue_words.json: "दोन" 13.1 s added by hand. site/cues.js built from it (python3 ../tools/make_cues_js.py), 191 words, 13 interpolated.
- look.md APPROVED ("Cheat sheet board", COLOR_COMBOS #18). Storyboard: out/storyboard.html + .jpg, source sb/storyboard_src.html, build `python3 sb/build.py`.
- After the OK, small fixes only: props that stuck out of the card (3, 7, 8, 9, 12) now fit inside it, contract lines in frame 1 stay on the paper, frame 20 shows its own spoken line. Card is y 790-1590 (look.md says 860-1500, the storyboard is right).
- site/index.html loads art.js, page colour #F6F5F1. audio.json {"bed": 0.1}. site/scenes.js is still the placeholder.

## site/art.js
PAGE(), HEADER(sec), BOARD({fill,cur,q,rows,y,s}), SLOT(i,o), CARD(i,{hi,mean,prop,link}), PROP[0..11], CAP(txt,hi,col), HOOK_SIGN/HOOK_12/HOOK_PEOPLE, LOOP1, LOOP2, PDF, END_CARD. PROP[11] takes {soc:1} or {deemed:1}. LOGO and ART_IMG are set at the top of scenes.js.
Name clash warning: art.js already defines T (SVG text), C, F, OK, NO, SVG. In scenes.js do not write `const T=i=>WT[i]` as older reels do; use another name (e.g. TM). The engine owns IMG. Check with: cat site/{engine,fx,lib,cta,cues,art,scenes}.js > /tmp/all.js && node --check /tmp/all.js

## Next step (new session: "HANDOVER.md vachun pudhe chalu kar")
1. Read research/REEL_NOTES_LESSONS.md, then grep reel_society_accounts/site/scenes.js for VOEND/END, caption, CTA and end-card patterns.
2. Write site/scenes.js frame by frame from the storyboard: VOEND 86.5, END about 89 (Studio QC limit is 90 s). Cues with Q() minus 0.12 s. The props are single SVGs now: split them into parts so each piece enters on its word (जिना / लिफ्ट / लॉबी, 1%, OC seal then key, tag flip).
3. Turn off the floating bokeh dots that the base engine draws (BOKEH_ON in site/lib.js); this page has no ambient layer.
4. Check text size on a phone: long board names are 30 px (ॲग्रीमेंट फॉर सेल, सुपर बिल्ट-अप). The storyboard has empty space under the board on the section openers (frames 4, 10): fill it or keep those moments short.
5. Before the full render: 3-4 real rendered frames next to an accepted reel, and the user's OK (lesson 13 Dec).
6. Then Studio review, render, thumbnail (site/thumb.html), caption, cheat-sheet PDF (30 terms, 1-2 pages; the 18 extra terms still need a fact check). The PDF must exist before the reel is posted, because the reel promises it. Replies to "शब्द" comments are sent by the user or an auto-DM tool; nothing is set up.
