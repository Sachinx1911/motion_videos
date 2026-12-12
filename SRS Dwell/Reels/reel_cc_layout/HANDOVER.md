# HANDOVER: reel_cc_layout (मंजूर प्लॅन, CC part 2 of 2) — 12 Dec 2026

## Done
- Script: v1 "2/3" direct → v2 12→14 story → v3 viral ("बिल्डर कधीच सांगणार नाही", share-to-group CTA) → hook changed to "₹80 लाखांचा गार्डन फेसिंग फ्लॅट … खिडकीसमोर पार्किंग" (user: "hook better kar"). Approved 12 Dec ("ok script final"). script.md (fact table 12 rows, caption, ## YouTube) + youtube.txt + scripts/23_CC_Bhag2_Manjur_Plan.md.
- Voice: Bunty, vo_orig.mp3 101.0 s (not committed) → atempo 1.165 → vo.mp3 86.7 s → trim.py → vo_t.wav 81.5 s (≈2.45 w/s). cue_words.json (cuda), site/cues.js; all phrases aligned, numbers spoken right.
- Look "Blueprint vs Brochure" approved with storyboard/storyboard.jpg (sb.html). Logged in research/looks_log.md.
- Scenes: site/scenes.js (all times via Q()); ROLL() = blueprint sheet unroll/roll-up transition at 5 cuts; blur only at 2/3 and "= 1 मत". END 83.0.
- Re-voice 12 Dec: user noted बीएमसी/एनएमएमसी spoken broken; line re-voiced with BMC/NMMC in Latin (vo_line_bmc_orig.mp3, atempo 1.165, trim) and spliced into vo_t at 17.96-25.05 (tools/splice.py, -1.03 s); cues redone; fixed-time Q() "after" values replaced by phrase anchors; END 82.0.
- Render: out/SRS_Dwell_cc_layout.mp4 (82.0 s, 1080x1920). Clips p1 (0-42) + p2 (42-83) GPU=1 in parallel (~3 min), mix END=83, final libx264 2-pass 2400k (h264_nvenc fails: driver needs 610+). Copied to All videos via tools/all_videos.py.
- Thumbnail FINAL (user 12 Dec): out/SRS_Dwell_CC_Layout_thumbnail.jpg (site/thumb.html): big "CC LAYOUT" title (yellow CC card) + भाग 2 pill, question, blueprint building +2 floors, big 2/3 + buyers, green pill.

## Open
- User approved the preview ("video ok ahe") without notes; should watch the final once with sound.
- Publish only on the user's word.
- RERA Act text verified from secondary copies only (official PDFs blocked automated fetch).
