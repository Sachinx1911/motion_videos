# HANDOVER: reel_nm_share (MMR च्या प्रत्येक 5 घरांपैकी 1 घर नवी मुंबईत) — rebuilt 13 Dec 2026 (Mac)

## 13 Dec 2026: visuals rebuilt in the house look
- User watched the 12 Dec final and rejected it: "aplya adhichya video sarkha banav". Shown a 4-reel comparison sheet (out/cmp/all.jpg); user picked "DA vs PAAA" look.
- Script, voice, facts unchanged. New look.md + site/scenes.js (white page + dot grid, logo plate, section chip, champagne cards, navy / slate / yellow / red / green, code-drawn objects). Old ones kept: look_mangrove.md, site/scenes_mangrove.js, out/old_mangrove_nm_share.mp4.
- Map only in the Atal Setu scene: site/a/map_card.png (raw/build_map_card.py recolours a/map.png; same OSM geometry, SETU_PATH from geo.js).
- vo_t.f32 / vo_t.wav are gitignored: rebuilt on the Mac with tools/trim.py from vo.mp3 (93.26 s, sample-aligned with the old render).
- Cue fix: cues.js has wrong times for साडेसहा / एकर / जमिनीसाठी / सातशे (Whisper lumped them). scenes.js sets tSadeR=70.6, t716R=72.6 by hand from the voice's pauses. ₹716 कोटी was 2 s early in the old render.
- Ending: question cards + comment box stay until 92.3 (just before "फॉलो"), then logo card + Follow flip. END 94.6.
- Audio: audio.json bed 0.07, pop_ui / ding / paper_rustle / stamp. Render script for the Mac: out/run_mac.sh.
- Render: out/SRS_Dwell_nm_share.mp4 (94.6 s, 1080x1920, -15.0 LUFS, 30.8 MB), final sheet out/sheet_final.jpg. Thumbnail unchanged (already DA vs PAAA style).
- Thumbnail (13 Dec, final): user's own Flow image (raw/thumb_flow_user.jpg, prompt in thumbnail_prompt.md) + logo at the bottom -> out/SRS_Dwell_nm_share_thumbnail.jpg. site/thumb.html is the older navy version (raw/thumb_v1_navy_old.jpg).
- YouTube title / description / tags redone with vidIQ (title score 74) in script.md ## YouTube + youtube.txt.
- Check sheets: out/sheet_new1.jpg, sheet_new2.jpg, sheet_new3.jpg.

## Open
- User has not watched the rebuilt video yet; notes may come.
- Length 94.6 s is above the QC 30-90 s window (voice kept at original speed on the user's word).
- Not pushed, not posted. Publish only on the user's word.

## Earlier state (12 Dec 2026, Windows)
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
