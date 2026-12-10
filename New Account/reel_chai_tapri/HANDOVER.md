# reel_chai_tapri - HANDOVER (11 Dec 2026, after the first full render)

Video: "Ek cup chai Rs 10, toh chai wala kitna kamata hai?" for the new account (name still pending). 16:9, 1920x1080, 30 fps, 253.4 s, Hindi/Hinglish, one file for YouTube + Instagram. Format copied from the two "Hisab Kaisa" references (`../references/ANALYSIS.md`), look is our own ("Kagaz cut-out", `look.md`).

## Done
- Script, fact table, caption, YouTube text: `script.md`. Voice text: `vo_text.txt`. Voice: `vo.mp3` (ElevenLabs "Gautam", 253.1 s, used as recorded: no trim, no speed change).
- Word timings: `tools/big_words.py` (whisper large-v3, whole voice, 25 s windows) -> `cue_words_big.json`; `tools/make_cues.py` merges it with the turbo list `cue_words.json` for the holes at window edges, expands digits to Hindi words, aligns to `vo_text.txt` -> `cue_words_fixed.json` + `site/cues.js` (658 words, 7 interpolated). Phrase table: `cues.log`. The three broken stretches (125-133, 151-157, 190-193 s) are clean now.
- Site: `site/` = engine.js + fx.js copied from `SRS Dwell/YouTube/Redevelopment/engine16/` (originals untouched), own `index.html` (cream paper + grain, no chip/logo), `scenes.js` (all 18 beats, all art drawn in code), fonts Poppins in `site/a/`, numbers in the system font Impact with a code-drawn rupee sign (Impact has no rupee glyph).
- Every element starts at its spoken word minus 0.12 s through `q('spoken words')`. Check table: `python3 tools/qc.py cues` -> `out/cue_table.txt` (325 elements, 0 off; "in-phrase sequence" rows are the pouches / calendar days / hour blocks that fill during their phrase).
- The Rs 10 glass (`GLASS()` + `DRAIN()` in scenes.js): right side from 48 s, drains 10.00 -> 7.20 -> 6.00 -> 5.10 -> 4.60 -> 3.60 -> 2.85 -> 2.35 with a labelled cup per stop in the bottom row; moves to the centre-left at the reveal and turns green; in the recap the bands return to their slots and the counter sums to exactly 10.00; comes back on the bad day at 0.60.
- Sound: shared `SRS Dwell/Reels/tools/audio.py` with `sfx/` sounds (pop_ui, paper_rustle, water_drop, chime_rise, chime_magic, pop_bubbles), bed 0.05 (`audio.json`), final file levelled to -14 LUFS.
- Render: `python3 tools/render_full.py` (about 25 min; `--audio` = mix only) -> `out/chai_tapri_1920x1080.mp4`. Thumbnail: `python3 tools/thumb.py` (`site/thumb.html`) -> `out/thumbnail_1280x720.jpg`. YouTube text + chapters + caption: `out/youtube.txt`.
- QC sheets: `python3 tools/qc.py sheet <name> t1,t2,...` -> `out/chk_<name>.jpg` (gitignored).

- Studio: the reel opens in Reel Studio with `python3 "SRS Dwell/Reels/tools/studio.py" --port 4548 --root "New Account" --size 1920x1080` (run from the repo root; the :4546 Studio only lists `SRS Dwell/Reels`). `script.md` has `## Short caption`, `## YouTube` (### Title/Description/Tags) and `## ElevenLabs` so Studio's checks and Delivery page read them; scenes.js sets `window.END`. A launch.json entry for this could not be added from a side session.

## User decisions
- Topic chai tapri; Hindi/Hinglish; 16:9, 4-5 min, same video on YouTube and Instagram; script recorded as written.
- 11 Dec: storyboard `out/storyboard_layout.jpg` and the Kagaz cut-out look approved ("storyboard thik aahe, video banvayla suru kar").
- 11 Dec, later: channel name on screen = "Asli Tasveer" (user: "he use kar, Mr. Sachin Thombare nako"; an earlier render carried the old name). Watermark (top-right, whole video) and end-card tag added (`CHANNEL` in scenes.js) and the video rendered again. A series tag ("Kitna Bachta Hai" was my suggestion) is NOT decided and not on screen.

## Open points
1. Rs 59 at 3:12 (192.5 s). Whisper (both models) writes the digits "69" there, but when it is made to write words it writes "उनसठ" (59), also when prompted with "उनहत्तर". My reading: the voice says उनसठ and the "69" is Whisper's digit conversion. The screen shows the correct Rs 59. The user should listen once at 3:10-3:14; if it really sounds like 69, regenerate only "एक घंटे के लगभग उनसठ रुपये।", splice it in, rerun `tools/big_words.py` + `tools/make_cues.py` (scenes follow the cues by themselves) and render again.
2. Differences from the storyboard, on purpose: the gas cylinder is blue (19 kg commercial cylinders are blue, and red is kept for the loss only); the cart awning and the "Hisaab poora" tab are orange/brown, not green (green is kept for the owner's money); the struck number at the reveal reads "SAVA LAKH" because that is what the voice says there (the hook shows 1,20,000).
3. Series name / thumbnail series tag: not decided.
4. Bed music is the shared tool's synthesized bed at 0.05; the user has not said what the reference's music sounds like.
5. User review notes on the render: none yet.

## Next step
Show the render to the user, collect notes, fix in `site/scenes.js`, check with `tools/qc.py`, render again. No git push unless the user says so.
