# HANDOVER: reel_nm_share (MMR च्या प्रत्येक 5 घरांपैकी 1 घर नवी मुंबईत) — 12 Dec 2026

## Done
- Script (approved by recording): 7 beats, 205 words, fact table 14 rows. Main source = Knight Frank "India Real Estate H1 2026" PDF (p.67 says NM 20%, p.70-71 feature says 16% (2014) → 22% (H1 2026); voice uses 22%). Caption + ## YouTube in script.md, youtube.txt.
- Voice: Gautam (ElevenLabs) raw/vo_gautam.mp3, original speed (user: "speed vadhau nakos"), trim.py → vo_t.wav 93.26 s (2.2 w/s). "SRS Dwell" at the end is not in the take; user: keep as is. cue_words.json via Whisper on GPU (pip nvidia DLL dirs added to PATH, see memory whisper-gpu-dll), site/cues.js via make_cues_js.py.
- Look "Mangrove map" approved ("ok look final"): look.md, storyboard/, looks_log + COLOR_COMBOS #11 Mangrove Gold (new).
- Map: raw/build_map.py builds site/a/map.png from OSM (raw/coast.json coastline + raw/creek.json Thane creek water relations; upper creek drawn as its outline strokes). Atal Setu = real OSM way (raw/setu.json) → site/geo.js SETU_PATH. Places geocoded with Nominatim (PL table in scenes.js). Metro Line 8 line is indicative only (screen says so). Credit in outro.
- Scenes: site/scenes.js (engine copy from reel_oc). Map windows enter with zoom (transition). END 94.6.
- Render: out/SRS_Dwell_nm_share.mp4 (94.6 s, 1080x1920, -15.0 LUFS). out/run.sh (GPU=1, two parts + 2-pass x264).
- Thumbnail: out/SRS_Dwell_nm_share_thumbnail.jpg (site/thumb.html), redone in the DA vs PAAA style on the user's word: navy + gold + red pill, "1 / 5 homes sold in Navi Mumbai", Mumbai ₹27,000 vs Navi Mumbai ₹11,400 per sq ft cards (Knight Frank H1 2026 Andheri / Kharghar range midpoints).

## Open
- Length 94.6 s is above the QC 30-90 s window (voice kept at original speed on the user's word). Shorten only if the user asks.
- Poppins "5" has a notch in its design at large sizes (not a bug).
- User has not watched the final yet; review notes may come.
- Publish only on the user's word.
