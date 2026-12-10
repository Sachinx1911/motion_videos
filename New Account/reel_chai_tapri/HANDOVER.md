# reel_chai_tapri - HANDOVER (11 Dec 2026)

Video: "Ek cup chai Rs 10, toh chai wala kitna kamata hai?" for the new account (name still pending). 16:9, 1920x1080, Hindi/Hinglish, one file for YouTube + Instagram. Format copied from the two "Hisab Kaisa" references (`../references/ANALYSIS.md`), look is our own.

## Done
- Reference analysis + 10 topics: `../references/ANALYSIS.md`, `../research/topics.md`.
- Script v1 with fact table, beats, caption, YouTube text: `script.md`. Voice text: `vo_text.txt` (658 words).
- Look proposal: `look.md` ("Kagaz cut-out" + the Rs 10 glass that drains at every cost stop; alternative "Steel counter").
- Voice received 11 Dec: `vo.mp3` (ElevenLabs "Gautam - Crisp Hindi Narrator", 253.1 s, no pause longer than 0.6 s, so no trim needed; never speed it up). `vo_t.wav` = same audio, mono (gitignored). Word timings: `cue_words.json` (Whisper turbo, lang hi).

## User decisions
- Topic chai tapri; Hindi/Hinglish; 16:9, 4-5 min like the references, same video on YouTube and Instagram.
- The user recorded the voice from `vo_text.txt` without asking for changes: script taken as approved.
- 11 Dec, later: layout storyboard `out/storyboard_layout.jpg` / `.html` (15 key frames, cut-out look, Rs 10 glass on the right) shown; user: "storyboard thik aahe, video banvayla suru kar". Look = Kagaz cut-out, approved. Build exactly these frames.
- NOT yet answered: account name (leave "[account name]" off the watermark/end card until given), what the reference's music/voice sound like.

## Open problems in the word timings
- `cue_words.json` has hallucinated loops at about 125-133 s ("kiraya aur upar ka kharcha ... 75 paise") and 151-157 s (reveal: "roz ke 940, mahine ke sava lakh nahin, lagbhag 28 hazaar"), and a repeat at 190-193 s. These stretches must be re-transcribed (whisper large-v3, see `SRS Dwell/YouTube/Redevelopment/tools/ingest_voice.py` for the repair method) or aligned by hand before scenes are timed. They are the most important cues of the video (reveal).
- Number check: at about 190 s the script says "unsath" (59 rupees per hour); Whisper wrote 69. Either Whisper misheard or the voice said the wrong number. Verify (large-v3 or the user's ear) BEFORE building; if the voice is wrong, the user regenerates only that sentence.
- Digits and Latin words in the cues (400, 62, follow) need rewriting to Devanagari for `make_cues_js.py` (pattern: `SRS Dwell/YouTube/Redevelopment/tools/fix_cues.py`).

## Next step (fresh session)
1. Fix the cue holes above; build `site/` from the 16:9 engine copy `SRS Dwell/YouTube/Redevelopment/engine16/` (copy into this reel's `site/`, do not edit the original; never edit `SRS Dwell/Reels/engine` for 16:9). Render with `VIEW=1920x1080` (`SRS Dwell/Reels/tools/render.py`).
2. Build the look from `look.md` + the approved storyboard (shapes there are rough placeholders: draw them properly), all 18 beats on cues (every element 0.12 s before its word).
3. Contact sheet QC, render, -14 LUFS (YouTube level), thumbnail 1280x720, YouTube text from `script.md`.
4. Read `SRS Dwell/Reels/research/REEL_NOTES_LESSONS.md` before writing scenes. No git push unless the user says so.
