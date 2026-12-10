# HANDOVER: reel_redev_feasibility (redev series #5, "Feasibility report: तुम्हाला किती जास्त area मिळू शकतो?") — 7 Dec 2026
## Done
- Research + fact table in `script.md` (UDCPR 2020 Reg. 10.10.2 read in `research/udcpr/udcpr.txt`: Table 10-C FSI 3/2/lower, +35% rehab min 300 sq ft, incentive 70-100% by LR/RC, balance FSI shared society/CIDCO per Table 10-F). 30 Sep 2026 GR only via secondary summaries (PMC project report covers FSI/TDR). Reference reel `research/clone_transcripts/videos (9).txt`: points only.
- Script FINAL, approved by the user 7 Dec 2026 (also `scripts/21_Feasibility_Report_FSI_Kiti_Area.md`); end line teases the next part "feasibility report कसा काढायचा" (series plan row 5b).
- Voice: Bunty, `vo_orig.mp3` 131.0 s → `vo_t.wav` 119.9 s (pauses cut, no atempo, ~2.57 w/s). Numbers checked by re-transcribing (अडीचशे, चारशे ऐंशी, पाचशे चाळीस ok).
- Look (user: every video unique): architect's model studio, see `look.md`; looks_log line added. Code-drawn iso model in `site/scenes.js` (`model(t)`).
- Thumbnail `out/SRS_Dwell_Feasibility_thumbnail.jpg`; caption in script.md "## Short caption"; `youtube.txt`.
## Render
- `out/SRS_Dwell_redev_feasibility.mp4`: 122.1 s, 1080x1920, -15.5 LUFS, 31 MB. QC sheet `out/qc.jpg` checked. Also in "All videos & thumbnails" (Redev_Feasibility_2026-12-07).
- Commands: `render.py sfx 0 0 out/sfx.json` → `END=122.10 audio.py` → 4 parts `GPU=1 render.py video a b out/pN.mp4` (0/30.6/61.2/91.8/122.1) → concat `out/full.mp4` → 2-pass x264 1850k + mix.m4a.
## Open
- 2:02 is over the 90 s QC rule on purpose (user asked for ~2 min).
- User watches once with sound; notes → fix `site/scenes.js` → re-render with the same commands (fresh session: "HANDOVER.md vachun pudhe chalu kar").
- After posting: content-list page topic `topics/r005` → status "done" + date (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc); TOPICS_TRACKER.xlsx Status = "✅ झाला".
- Next reel (new session): 5b "Feasibility report कसा काढायचा?".
