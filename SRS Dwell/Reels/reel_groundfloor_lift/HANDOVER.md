# HANDOVER: reel_groundfloor_lift (21 Dec 2026)

## Done
- Topic t2112c; script.md APPROVED 21 Dec (183 words, fact table: Rule 106C-12 MCS Rules 2026 + model bye-law 66(a)(iv) 2014 + s.154B-1(11)). Kept out: court rulings (none found), shops, old GB resolutions, sinking fund for lifts.
- Voice: vo.mp3 (ElevenLabs Bunty, 78.6 s raw → 69.4 s after pause trim, never sped up). cue_words.json ("तिसरा" added by hand at 43.3 s, large-v3 check; duplicate "पैसे" removed) → site/cues.js (make_cues_js.py).
- look.md approved ("Society morning": 4-storey cutaway, centre glass lift shaft + gold car, morning sky, teal frame, tall ground floor = काकूंचं घर + सोसायटी ऑफिस, D विंग for point 2). looks_log line added.
- Storyboard approved: out/storyboard.html (+ .jpg), source sb/storyboard_src.html, build `python3 sb/build.py` (in the reel folder).
- Animation: site/art.js (SET_SVG({car:null}), CAR_INNER, KAKU(ex,arm), RANE(ex,arm), DESK, props) + site/scenes.js (caption card word by word, badges, संदर्भ pills, lift car schedule ROUTE/ROUTE2 with ding, camera CK incl. pan dx -470 for D विंग, glow floors, CTA 2-choice box, plum end card). index.html loads art.js before scenes.js. END 75.9, VOEND 69.4. audio.json {"bed": 0.19}.
- Frames checked: out/sheet.jpg (24 frames, out/sh/). Safe area: comment box x 90-850, D विंग 600-860 during the pan; office shelf right of 860 is decor only.

## Render (21 Dec 2026, user: "render kar")
- Final: out/SRS_Dwell_groundfloor_lift.mp4, 75.9 s, 1080x1920, 30 fps, -15.2 LUFS (LRA 2.5), bed 0.19. Rendered via Studio API (POST /api/reel_groundfloor_lift/render with the timeline clips).
- Fixes during render: CTA option selector (.opt class; clip 12 crashed), sky/road widened to 2300 px so the D विंग pan has no edge strip.
- QC sheet: out/qc_sheet.jpg (every 3 s). Thumbnail: site/thumb.html → out/SRS_Dwell_Groundfloor_Lift_thumbnail.jpg (angry काकू pointing at the lift, "Lift वापरत नाही!", "नियम काय सांगतो? · Rule 106C-12"). All videos & thumbnails synced.

## Next step
User watches once with sound (Studio QC "✓ मी बघितला"), then posting/push only on the user's word. Not pushed.

## Studio
4546/4547 are other sessions; this session's Studio = http://localhost:4548 (preview server "reel-studio-mac").
