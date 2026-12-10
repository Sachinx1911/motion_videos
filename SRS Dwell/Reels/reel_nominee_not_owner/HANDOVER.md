# HANDOVER: reel_nominee_not_owner (9 Dec 2026, autopilot)

## Done
- S2 research: `research.md` (all links + exact lines).
- S3 script: `script.md`. Locked in autopilot: 195 spoken words, hook = "एक कोटीचा फ्लॅट. सोसायटीच्या कागदावर नॉमिनी, तुम्ही. म्हणजे फ्लॅट तुमचा? नाही!", vote CTA 1/2/3, caption, YouTube text, fact table.
- Voice: vo_t.wav (87.4 s of voice, last word ends 87.18 s) + cue_words.json.
- Look (step 4): `look.md` = "Two lanes, night teal" (duel remix, Teal Coral #3). Line added to research/looks_log.md; COLOR_COMBOS #3 marked used.
- Scenes (step 6): `site/scenes.js`, END = 88.9. 9 blocks: hook (2 parts), V1, loop 1, V2 (will / SC 2016 / SC Dec 2023), loop 2, V3 (family example + will page), CTA (vote + comment box + share), outro (ivory logo card + Follow flip + sources). Every element at its word minus 0.12 s (times taken from cue_words.json, word named in the comment next to each line). Lane divider sweep at 14.32, 26.04, 29.08, 51.06, 53.98, 71.6.
- Thumbnail (step 9): `site/thumb.html` (night teal, "Nominee तुम्ही? Flat तुमचा नाही!", नॉमिनी ≠ पूर्ण मालक cards, "Supreme Court काय सांगतं?").

## QC session (9 Dec 2026, autopilot, 2 rounds)
- site/cues.js filled (make_cues_js.py output present).
- Round 1: 32 key frames (out/sheet.jpg) + overlap.py + new `out/check/safe.py` (7.1 safe-area check on every item, 0.1 s step).
  Fixed: law card (19.8-26 s) bottom was y 1524 -> compacted (fonts/paddings) and y 1245, now under 1480. Boxes at x 540 w 640 ended at x 860-867 inside the y 880-1700 band -> w 600 (society paper, "फ्लॅट तुमचा?", "अर्थ काय?", "कसं दिसतं?", outro line, sources). "नाही!" stamp x 570 w 400. Heirs card x 675. Follow pill w 560 fs 34.
- Round 2: 28 frames, safe.py clean (left: 1-frame zoom-ins at 5.0 / 83.3 / 85.2 s and wide boxes around centred headings = fine). overlap.py: only intended overlays (≠ token between cards at 8.8 s, cursor on comment box 79-83 s, cursor on Follow 86.4 s).
- Accepted: 34.9-35.9 s and 43.6-44.0 s are near-empty right after a cut; the next element lands on its word within ~1 s.
- Thumbnail rendered: `out/SRS_Dwell_Nominee_Not_Owner_thumbnail.jpg` (out/check/thumb.py, q90), all_videos.py sync run.

## Sources
- SC: Shakti Yezdani v. Salgaonkar, 14 Dec 2023 (shares case): nominee gets no absolute title.
- SC: Indrani Wahi v. Registrar, 10 Mar 2016 (society flat): transfer to the nominee applies only to the society, not to title among heirs.
- Bombay HC: Ramdas Sattur, 2009.
- MCS Act 1960 s.154B-13 (2019): nominee = provisional member.

## Caveats
- The brief said "SC 2023" for flats. That case was about shares, so voice + screen say "शेअर्सची केस". The flat rule is from SC 2016 plus 154B-13.
- 154B-13 text was read from 3 matching secondary copies, not the gazette PDF.
- Whisper missed "नॉमिनी आणि" in the vote line (72.7-73.8 s); option 1 card enters on "एक" (72.7), so no impact.
- Outro voice: "आमच्या पेज ला फॉलो करा" (brand name not spoken).
- SFX: swoosh per transition, paper on papers, pop on tokens/pills, click on ✗ badges, one stamp on "नाही!", pen on the will lines, standard CTA sounds. No bells, no impact_bass.

## Next step
Final render (autopilot), then 2 fps frame sheet of the mp4 + loudness check.
