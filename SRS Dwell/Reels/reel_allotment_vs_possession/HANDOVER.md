# HANDOVER: reel_allotment_vs_possession (21 Dec 2026)

## Done
- Reference studied: References/ref_allotment_possession/ANALYSIS.md (topic only; its look is a source of a few elements).
- script.md APPROVED (user recorded it): 195 words, story of अमित, 15-line fact table with links, alt hooks, caption, YouTube.
- Look: look.md = own SRS house page (white #F6F5F1 + dot grid + very faint blue drafting grid) mixed with reference elements (sticker outline + dark rim, gold number badges 1/2/3, two-tone heading dark + deep gold #A9790E, gold word caption at y ~1610, dim-old-beat transition). Hero "Paper trail": Allotment → Agreement → OC → Possession → key. User said "tuzya manane", so frames still need the user's OK.
- Voice: vo.mp3 (ElevenLabs Bunty v4), 90.9 s raw → 81.5 s trimmed (vo_t.*), never sped up. cue_words.json (Whisper, 222 words). Numbers OK. "त्या दिवसापासून" ~53.5-54.4 s: check by ear.
- Site: copied from reel_dog_lift base (commit 39dbb80): engine.js, lib.js, fx.js, cta.js, index.html, fonts, logo_gold.png. scenes.js is a placeholder. theme.json = index2. audio.json bed 0.12.

## Next step (exact)
- DONE 21 Dec: all beats in site/scenes.js on voice cues (t0 = word time minus 0.1 s), END 87.6 (VOEND 81.6 + end card). Safe-area scan every 0.1 s: OK (/tmp script; rule x<=860 for y 880-1700). Contact sheet out/sheet.jpg. Mix out/mix.m4a -15.1 LUFS.
- Guessed cue: "त्या" at 53.80 (Whisper missed it); check by ear.
- DONE 21 Dec: user said "render kar" without notes. Final: out/SRS_Dwell_allotment_vs_possession.mp4 (1080x1920, 87.6 s, -15.2 LUFS). Thumbnail out/SRS_Dwell_Allotment_vs_Possession_thumbnail.jpg (site/thumb.html). Synced with tools/all_videos.py.
- NEXT: user watches once with sound (QC "✓ मी बघितला"); any notes → fix → re-render the changed clip → append lessons. Publish only on the user's word.

## Files
script.md, look.md, vo.mp3, cue_words.json, site/, research/topics.json (t2112d), research/looks_log.md (last line).
Commits: ee0c10a (folder + script), 4cd5f4a / d1b59f4 (look), 5df4743 (voice), e6e2709 (look test), next commit = all scenes. Nothing pushed.
