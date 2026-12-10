# HANDOVER: reel_home_loan_charges (10 Dec 2026)

## Done
- Script approved (user voiced it): script.md (fact table, caption, ## YouTube) + youtube.txt.
- Voice: vo.mp3 (Bunty) 95.2 s → 87.8 s after pause trim, no speed-up. Whisper (cuda) heard पन्नास as "15" three times; checked on clips, all पन्नास; cue_words.json fixed (also removed a 36.04 s duplicate run).
- Look "Leaking pipe" approved with storyboard (storyboard/storyboard.jpg). User changes: pipe copper → white → glass like the user's reference photo (clear grey-blue rim, see-through body, light-blue water chunks + coins flowing, white highlight). GLASS() helper in site/scenes.js.
- "5" lands on its word (6.30 s); frame 1 shows big ₹50 लाख (first spoken word).
- Final render (GPU=1, 3 clips in parallel, 2-pass x264): out/SRS_Dwell_home_loan_charges.mp4 — 1080x1920, 89.4 s, -15.5 LUFS, 26.7 MB. Copied to All videos & thumbnails.
- Thumbnail: out/SRS_Dwell_Home_Loan_Charges_thumbnail.jpg (site/thumb.html): "होम लोन घेताय?" + big 5 + one pill "सही करण्याआधी बघा".

## Open
- No review notes yet. User should watch once with sound (QC gate).
- If posting slips past 1 Jan 2027, voice line "एक जानेवारीपासून" needs "2027".
- Two facts from secondary sources only (Maharashtra Art. 6 0.3%, RBI/2026-27/115 insurance bundling): open the official PDFs before posting if possible.
- Publish only on the user's word.

## Render recipe (Windows)
GPU=1 python ../tools/render.py sfx 0 0 out/sfx.json → END=89.4 FXG=0.24 DUCK=0.4 python ../tools/audio.py → render.py video 0-30 / 30-60 / 60-89.4 in parallel → concat → 2-pass libx264 (bitrate rule from studio.py) + mix.m4a.
