# HANDOVER: reel_structural_audit (10 Dec 2026)

## Done
- Script approved (user voiced it): script.md (fact table 11 rows, caption, ## YouTube) + youtube.txt. Topic r002.
- Voice: vo.mp3 (Bunty) 89.6 s → 81.5 s after pause trim, no speed-up. Whisper (cuda, mr): all numbers and codes heard right.
- Look "Signal check" approved with storyboard (storyboard/storyboard.jpg): concrete-grey day + survey grid, mint scan line, fresh navy, C1 red / C2-A amber / C2-B yellow / C3 green; scan-line wipe.
- Scenes: site/scenes.js (all cues via Q() from site/cues.js; one building in V2 whose layers change per code: red cracks, scaffold, lit windows, green patch). HUD: logo + C1..C3 chip row that lights per code.
- Final render (GPU=1, studio.render, 3 clips, 2-pass x264): out/SRS_Dwell_structural_audit.mp4 — 1080x1920, 85.5 s, -15.5 LUFS, 26.7 MB. Copied to All videos & thumbnails (38_Structural_Audit_2026-12-10).
- Thumbnail: out/SRS_Dwell_Structural_Audit_thumbnail.jpg (site/thumb.html): "बिल्डिंग 30 वर्षांची?" + big C1 + signal row + pill "घर रिकामं करावं लागेल?".

## Open
- No review notes yet. User should watch once with sound (QC gate).
- Bye-law 77 frequencies from secondary sources only (gazette text not opened).
- Topic tracker r002 can be marked done once the user OKs the video. Publish only on the user's word.

## Render recipe (Windows)
cd Reels/tools; GPU=1 python -c "import studio; studio.render('reel_structural_audit',85.5,[[0,29],[29,58],[58,85.5]],None)"
