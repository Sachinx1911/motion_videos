# HANDOVER: mr.sachinx191 ep02 "शेअर बाजार चालतो कसा?" (23 Dec 2026)

## Done
- `script.md` APPROVED (user, 23 Dec 2026: "Script OK"): 7 beats, 131 words (~55 s after pause trim), ElevenLabs block, fact table (SEBI snapshot Nov 2026 = 246.5 mn demat accounts; BSE 1875; T+1 since 27 Jan 2023), alt hooks, caption, YouTube. Comment keyword "Market".

## Next
1. User records Bunty voice → `vo.mp3` here.
2. Then follow ep01 (`../reel_ep01_ocean/HANDOVER.md`): pause trim → vo_t.wav, mlx-whisper cue_words.json → site/cues.js, Studio-ready (launch.json `sachinx191-studio-mac`, :4549), storyboard layout HTML, Flow images (0 credits), scenes.js, make_audio.py, render, QC, thumbnail + cover DAY 02/20.
- Studio-ready (23 Dec 2026): site/ copied from ep01 (index.html, engine/fx/lib/cta.js, fonts), placeholder scenes.js, empty cues.js, pipeline.json script_ok. Studio showed ep02 at step 3/10 (Voice). It ran on :4550 that day because :4549 was taken.
- Voice (23 Dec 2026): vo.mp3 62.9 s → vo_t.wav 55.2 s → cue_words.json → site/cues.js (all 131 words aligned). Words for the user to check by ear are listed in script.md ## Voice. Next = storyboard layout HTML (no images), like ../reel_ep01_ocean/sb/ (storyboard_src.html + build.py → out/storyboard_layout.html).
- Storyboard layout v1 (23 Dec 2026): `sb/storyboard_src.html` (helpers from ep01 + ep02 helpers: CHAIN, OB order book, SCALE, SEBI shield, XPILL, XCHIP, VAULTS) → `sb/build.py` → `out/storyboard_layout.html` + sheet `out/storyboard_layout.jpg`. 28 frames on voice cues (change every 1-3.5 s), safe area checked by DOM script (nothing right of x 860 in y 880-1700). Images planned: IMG6 reused from ep01 (copied to site/a + sb/img), new IMG7 bg_seafloor_exchange (9:16), IMG8 boy_share (3:4 chroma, ep01 boy), IMG9 vault (3:4 chroma). Prompts in the storyboard "Images to make" box. Waiting for the user's OK on the layout, then Flow images → storyboard_images.html.
- Theme change (user, 23 Dec 2026): the dark blue ocean background is too dark, he wants something unique; asked for 1-2 designs first, nothing final. `out/theme_options.html` + `.jpg`: A "Paper Market" (cream graph paper, ink drawings) and B "Sunset Glass" (peach → coral → plum), each on F1 / F12 / F22. No Flow images until he picks. After the pick: restyle all 28 frames in sb/storyboard_src.html (timing and content stay), then images.
