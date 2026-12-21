# HANDOVER: reel_allotment_vs_possession (21 Dec 2026)

## Done
- Reference studied: References/ref_allotment_possession/ANALYSIS.md (topic only; its look is a source of a few elements).
- script.md APPROVED (user recorded it): 195 words, story of अमित, 15-line fact table with links, alt hooks, caption, YouTube.
- Look: look.md = own SRS house page (white #F6F5F1 + dot grid + very faint blue drafting grid) mixed with reference elements (sticker outline + dark rim, gold number badges 1/2/3, two-tone heading dark + deep gold #A9790E, gold word caption at y ~1610, dim-old-beat transition). Hero "Paper trail": Allotment → Agreement → OC → Possession → key. User said "tuzya manane", so frames still need the user's OK.
- Voice: vo.mp3 (ElevenLabs Bunty v4), 90.9 s raw → 81.5 s trimmed (vo_t.*), never sped up. cue_words.json (Whisper, 222 words). Numbers OK. "त्या दिवसापासून" ~53.5-54.4 s: check by ear.
- Site: copied from reel_dog_lift base (commit 39dbb80): engine.js, lib.js, fx.js, cta.js, index.html, fonts, logo_gold.png. scenes.js is a placeholder. theme.json = index2. audio.json bed 0.12.

## Next step (exact)
1. Read REEL_NOTES_LESSONS.md (done once in this session) and look.md.
2. DONE 21 Dec: 4 look frames built in site/scenes.js (hook 0-5.4, allotment 9.6-20.6, OC check 39.7-46.2, recap 67.4-76.3), sheet out/look/look_test_vs_accepted.jpg. Waiting for the user OK on the look; then fill the other beats around them.
3. Then write site/scenes.js on the cue_words.json times (every element at cue minus 0.1-0.15 s; list t0 vs word time), SFX pop_ui only on visible pops, CTA chips हो / नाही, ivory card + logo_gold.png outro.
4. Safe area check with site/index_safe.html, then the user reviews in Studio.

## Files
script.md, look.md, vo.mp3, cue_words.json, site/, research/topics.json (t2112d), research/looks_log.md (last line).
Commits: ee0c10a (folder + script), 4cd5f4a / d1b59f4 (look), 5df4743 (voice). Nothing pushed.
