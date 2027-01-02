# HANDOVER reel_flat_property_card (2 Jan 2027, Steps 2 and 3 done; Step 4 look approved ("Look OK"); Step 6 animation rendered on the user's word; thumbnail 3 chosen)
Topic picked by the user (card t0201a, "हो, पक्का"): "तुमच्या flat चं स्वतःचं Property Card येणार". Account: SRS Dwell.

## Done
- The draft notification of 26 Nov 2026 was read (scan): links and rule numbers are in `script.md`, fact table. The copy is from society.law; the government site did not open from here.
- `script.md` = APPROVED: 3 hooks (1 in the script, 2 alternatives), ElevenLabs block (151 words, about 62-68 s), beats, fact table, caption draft. YouTube text is not written yet.
- Voice (Bunty, ElevenLabs): `vo.mp3` 69.1 s → pauses trimmed (tools/trim.py, speed unchanged) → `vo_t.wav` / `vo_t.f32` 62.4 s, -19.3 LUFS (master to about -14 at render; QC -17..-13). `cue_words.json` = 151 script words with times (Whisper on GPU → `cue_words_raw.json` → `make_cues.py`, which also repairs the "फ्लॅटवर बोजा" line). No letter acronyms or figures in this voice.
- Rules status searched again after the voice arrived (2 Jan 2027): still a draft, no pilot found.

## Status on 2 Jan 2027
Final rules: no notification found. Pilot: no start and no district found. Commissioner said "likely" first week of January; the minister said final within two months after the objection window. So no date is spoken.
RE-CHECK on the voice day and the posting day. If anything changed, fix script lines 2 (मसुदा / प्रस्ताव) and the "लक्षात ठेवा" paragraph, rows 10-13, caption and footer date.

## Corrections to the earlier news leads
- The draft form has no column for a unique flat number or for the share of land: do not show them on the card.
- "Bank loan" is the minister's word; the form says "other encumbrances". Voice says बोजा.
- Society / municipal dues are entered only after a competent authority's order, not automatically.
- Conveyance is not compulsory in every case: approved plan + CC is another route.
- Do not use: 7 crore flat owners, "compulsory from 1 Jan 2026", QR code, ATM-size card.

## User decisions
2 Jan 2027: script draft 1 and hook 1 approved ("ठीक आहे"). Look "खिडकी = कार्ड" approved ("Look OK").

## Files touched
`script.md`, `HANDOVER.md`, `vo.mp3`, `vo_t.*`, `cue_words*.json`, `transcript.txt`, `make_cues.py`, `look.md`, `site/`, `out/preview.py`, `out/look_preview.jpg` (this folder); one line each added at the end of `research/COLOR_COMBOS.md` (#22) and `research/looks_log.md`. Not committed: this folder and the t0201a entry in `research/topics.json`. Other sessions share the checkout: commit only these, push only on the user's word.

## Animation (site/scenes.js)
- One SVG with layers (sky, city, world moved by its own `cam(t)`, overlay, titles); every part is a function of t, cues come from `q('phrase')`. Length 65.3 s (voice 62.4 s + end card).
- Order: building + land record → draft paper → windows turn into cards → one paper "?" → big card (Form D-2 rows) → registration office → approved plan → draft stamp + do not pay → society group on a phone → follow → end card.
- Checked 2 Jan 2027: frames of every beat; text overlap and safe area every 0.1 s (`python out/check.py 0 9` in parts; what is left in the list is a crossfade and chat text scrolled out of sight); all 151 script words are in the captions; about 40 fps in the browser; `out/mix.m4a` builds. NOT done: nobody has listened to the mix, no render yet.
- Helpers: `out/sheet.py out/x.jpg 1,2,3 6 300` (contact sheet), `out/clips_json.py` (site/clips.json for Studio), `out/check.py`.

## Render (2 Jan 2027, "Render kar")
`out/SRS_Dwell_flat_property_card.mp4`: 65.3 s, 1080x1920, 30 fps, -14.9 LUFS, peak -0.5 dBFS. Rules status searched again just before: still a draft. Re-render: `bash out/final.sh`. Nobody has listened to the mix yet. Caption and YouTube text are in script.md.

## Thumbnail
- Rejected by the user: shocked man + land record paper (site/thumb.html, out/thumb_rejected_1.jpg): "ashi nako".
- Chosen: idea 3 "जमिनीला 7/12, फ्लॅटला काय?" ("3 ghe") → out/SRS_Dwell_Flat_Property_Card_thumbnail.jpg (`python out/thumb.py`; drawn in site/thumb_options.html with the 3 unused ideas). Video + thumbnail synced to All videos & thumbnails.

## Next step
1. User watches once with sound. Before posting: re-check the rules status (script.md rows 10-13).
2. Committed and pushed on 2 Jan 2027 on the user's word. Post only on the user's word.
