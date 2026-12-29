# Lessons from the user's Studio notes (read before writing scenes.js for any reel)
Every fixed note that says something general goes here as one line: what the user did not like -> what to do instead.
Claude (chat or Studio "Send to Claude") appends to this file after fixing notes. Newest at the bottom.

## 30 Nov 2026 · reel_teen_yantrana (Documentary theme)
- No tan / brown paper anywhere -> navy, ivory, blue or white (#F6F5F1) papers only.
- A weak hook word ("किल्लीमागे कोण?") with static text -> the hook must animate with the voice (text swap + zoom on each spoken phrase, props that act).
- Logos and English names for bodies (MahaRERA, CIDCO) -> take official logos from the official sites; write the English name in English.
- Step labels in English (Land, CC, RERA, OC) read better than Marathi labels.
- No cross / strike over a question line ("बस, संपलं?") -> just the question, then the answer.
- A key touching / overlapping the door -> keep a clear gap between objects.
- Empty lower half of the frame -> fill it with the next element or move the group to the middle.
- Sound effects must be heard in the preview -> build out/mix.m4a before showing the preview.

## 1 Dec 2026 · reel_terrace (Index II look)
- A cut-out whose white parts were keyed away (O05 agreement: only glasses + page edges left) -> check every cut-out on navy before using it; never use a broken cut-out.
- Document / agreement PHOTOS look bad on a dark photo background ("nit disat nahi") -> show the document as a clean white card made in code (title + rows that come on their words, gold highlight on the key row, ✓ on the action word).
- Sound edits the user made in Studio: removed the whoosh_deep of the wipe transition before both "पण ॲक्च्युअली" twists (6.7 s, 41.5 s) and the impact_bass on the second twist pill -> on twist moments use one soft sound only, not wipe-whoosh + impact together.
- Picked the Gold theme without being asked (booking cancel, 2 Dec 2026) -> user: "gold theme nako"; ask / offer the look, never default to Gold.

## 2 Dec 2026 · reel_virat_flat_checklist ("Night match" look)
- Navy / blue background everywhere ("te blue background nako") -> pick a world that suits the topic (here: stadium + glowing pitch, warm-night grade); navy is not the default.
- Photos only feel thin ("only nusta images nako") -> every beat gets drawn elements too: badges, LED scoreboard, ivory code cards, maps, floor plans, receipts, icon tiles.
- A real person in the hook: put them in front of the topic's world (Virat in front of the stadium, pitch highlighted), not on a plain card.
- Flow 2K originals land in ~/Downloads (NAME_xxxx_2K.png) - use them, not the smaller pasted copies; the sparkle sits at (1281,2495) on 1536x2752 and (1492,2100) on 1792x2400; a dark floor/chair under it is better inpainted (cv2.inpaint) than patched.
- Too much animation on photos and random effects ("decent thev ekdam") -> photos only a gentle push (~4%), soft crossfades, no whip/blur/flash, no punch/shake per word, nothing floats/bounces/spins, one soft fade-rise entrance for every element (see the "calm pass" in reel_virat_flat_checklist/site/scenes.js).
- Highlight exactly the object the voice names (the vertical centre pitch), not a bigger area around it.
- When a real person is in the reel, use their real photo where the user asks; never swap in a faceless stand-in there. Keep the "उदाहरण म्हणून" tag on every real-photo shot.
- With soft crossfades, a whoosh on the cut does not match anything on screen -> no whoosh on fades / people / headlines; sound only on a visible pop.
- Props sit where they belong in the photo (stumps standing on the desk / on the ground beside the person), small, not floating big at the edge.
- A label under a standing person keeps a clear gap below the feet.
- A real person cut-out should not be frozen: slow push-in + very slight sway.
- One idea = one element: don't swap a pill to a second text ("सॅम्पल फ्लॅट" → "सॅम्पल फ्लॅट नाही"); keep the pill and add a ✗ badge on the word.
- Entrances were too fast -> soft fade-rise 0.6 s, photo crossfade ~0.55 s.
- Reels want a low background music bed: reel's audio.json {"bed": 0.07} (tools/audio.py reads it, Studio render too).
- Bass "dhum" impacts read as a stray background sound -> don't use impact_bass in calm reels.

## 3 Dec 2026 · reel_navi_water_ro (Hindi, reference-matched look)
- Hindi voice: run tools/cues.py with CUE_LANG=hi, and strip the danda (।) in make_cues.py (it sits inside the Devanagari block, so Q('बताइए') failed until it was removed). Copy this reel's make_cues.py for Hindi reels.
- A real map: map/make_map.py renders OpenFreeMap "fiord" via MapLibre (labels off) + Nominatim coordinates/boundary, regraded to the reference navy; credit OSM on screen.
- When a reel paints its own world, hide the theme's #grid/#spot and set a near-black #root, or the navy gradient shows through every cross-fade.
- "Animation voice la match hot nahi": a caption box must type its own key word when it is spoken (CAP tk = that word), not at the start of the phrase; typing speed by length (~0.055 s per letter). Enter animations ≤ 0.45 s.
- Breath sounds in the ElevenLabs voice ("स्वास"): find unvoiced 0.2-0.4 s runs (rms < -24 dB, high-band/low-band > 1.5) and duck them to -34 dB with 15 ms ramps in vo_t.f32 (keep vo_t_raw.*). Timing stays the same.
- Don't repeat one entrance everywhere: rotate gentle variants (slideL / scaleIn / soft / slideR for cards; type / wipe / rise / snap for caption boxes).
- Letter-spacing breaks Devanagari conjuncts (महाराष्ट्र) -> never letter-space Hindi/Marathi; use it only on Latin caps.
- A real map rendered square must keep scale ≥ 0.65 on a 1080x1920 frame, or dark bands show top and bottom.
- Saying "Navi Mumbai" on screen -> show 5-6 real places (Vashi, Nerul, Belapur, Kharghar, Taloja, Ulwe), each with its own coloured map-pin icon, not a single location.
- Outro logo: always the usual ivory card + logo_gold.png (as in older reels), never a transparent white logo floating on the background - even when the reel copies another look.

## 5 Dec 2026 · reel_redev_da_vs_paaa (user, before part 4)
- Key word on screen ("फरक") came in a little before or after the voice -> each key word starts exactly at its cue minus 0.1-0.15 s (never earlier, never later); after writing scenes, list every element t0 against its spoken word time and fix any gap over 0.15 s.
- A fast animation for a long line ("builder प्रत्येक flat सोबत…") -> the action spans the whole phrase: starts on its first word and finishes on its last word (e.g. one door per beat), so the viewer sees it happen while it is said.
- Words on screen that are not being said -> every on-screen word is the spoken word (or its clear short form) and appears with it; nothing added just for decoration.
- (reel_redev_change_builder) A threshold bar (51%) whose fill stops exactly on the line reads as "not enough" -> the fill reaches the line on the number word, then clearly crosses it on the approval word.
- A drawn seal with the body's name (MahaRERA) -> always the official logo file (logo_maharera.png is in reel_teen_yantrana/site/a), never a text seal.
- "video त" (English word + separate Marathi suffix) reads broken -> when a suffix follows, write the whole word in Devanagari (व्हिडिओत), or keep the English word without a suffix. (YouTube video 1, 7 Dec 2026)

## 9 Dec 2026 · reel_ready_vs_uc_part2
- Two-line Devanagari heading at line-height 1.15 looked stuck together ("chikatle ahet") -> two-line Marathi headings need line-height 1.45-1.5 (matras and ascenders need the room).

## 9 Dec 2026 · reel_nominee_not_owner (autopilot)
- Dark night-teal background split into two coloured lanes ("baground changale nahiye") -> the page's house look: white page + dot grid (reel_redev_pmc, reel_ready_vs_uc_part2 final), white cards with champagne #A8977F border, navy #1E3A8A, red #DC2626 warning, green #16A34A ok, dark text #27272A. A theme (duel / gold / documentary) changes the layout and hero idea, never the background.
- Coral #FF7F6B used as "red" was not read as red ("red color nit disat nahiye") -> warnings and the key negative word in true red #DC2626 with white text.
- A coloured light bar sweeping across the frame as the section transition ("transection changale disat nahiye") -> whip-pan, society gate or tear-off; no light-bar sweeps.

## 10 Dec 2026 · reel_site_visit_5 (Site tour, highlighter)
- The hook number shown from frame 1 before it is spoken ("5 गोष्टी") -> even the hook number comes in on its spoken word.
- Door-swing transition between sections ("door che transition kadun tak") -> no door transition; plain soft cross-fade.
- A small icon for a thing the voice names as a picture ("ब्रोशरमधलं गार्डन") -> draw a full little scene (trees, lawn, path, bench, flowers), not one icon on a card.

## 13 Dec 2026 · reel_nm_share (rebuild)
- A new look ("Mangrove map": pale green map windows over half the frame, faint text, no logo plate) approved at storyboard, then rejected after the final video ("aplya adhichya video sarkha banav") -> a storyboard OK on a new look is not enough; the default is the house look (white page + dot grid, logo plate + section chip, white cards with champagne border, navy / red / green / yellow, code-drawn colourful objects). Before the full render of any new look, show 3-4 real rendered frames next to frames of an accepted reel and get the OK on those.
- A real map is one card in the one scene that needs it (here: Atal Setu), never the background of the whole reel.
- When Whisper gives evenly spaced times for a run of words (here "साडेसहा एकर जमिनीसाठी सातशे" 69.8-70.5 while the voice said सातशे at 72.6) the cue is wrong -> check the voice's pauses (rms per 0.1 s) and set those cues by hand; ₹716 कोटी was 2 s early in the first render.

## 21 Dec 2026 · reel_allotment_vs_possession (house page + reference stickers)
- The last caption of one beat still on screen when the next beat's caption came in (5.07 s, "patimagcha ani new text overlap") -> a beat's caption ends exactly where the next beat's caption starts (same time, never later); after writing scenes, scan every 0.05 s that only one caption item (y 1610) is visible.

## 24 Dec 2026 · reel_redev_two_flats_hi (real-photo story)
- Three invented looks in a row rejected (2D floor plans, 3D supermarket, mascots; also magic show / pop-up book / comic worlds) -> check what already gets views (research/VIRAL_STUDY) first, then show ONE look with finished frames. Real faces and real buildings won.
- "Hindi or Marathi?" changed twice after the voice was recorded -> confirm the language of the whole reel (not only the hook) in one line before the script.

## 25 Dec 2026 · reel_flat_2027 (house page)
- "Flow images chi style nako, aplya style ne": a data / explainer reel (percentages, EMI) goes on our house page drawn in code; do not start Flow images for it before the user picks photos.
- Two-card layout: a card must never stay empty while the voice waits for its cue word -> put a base drawing, dashed outline or empty rows there from the first frame of the beat; the word then fills it.

## 30 Dec 2026 · reel_gift_vs_will (look stage)
- "Flow kadun images banvu nako, motion graphics type banvaycha ahe": people stories too are drawn in code by default. Never start Flow images unless the user asks for photos in that reel.
- Thumbnail: the user thinks reel_flat_2027 got few clicks because of its thumbnail -> no tidy "topic question + illustration" thumbnails. Make a unique one that opens a question: 2-4 big words, one big face, one object that shows something went wrong, dark scene with one warm light, answer never shown.
- Thumbnail again: 4 ideas rejected as "not curious". Research first (THUMBNAIL_STUDY_2026-12-30.md): show the result, hide the cause, point at the hidden thing, and let the reel reveal it. v3 = OK by the user.
- Property quiz (30 Dec): two looks refused as "simple" and "ha pattern-ch nako" before the game with doors passed. For a quiz he wants: question + options on screen, tick on the right one, a clear "tudung" sound. Show a storyboard with one strong game idea, not a variation of the refused one. Characters: when he refuses a character, replace the person, do not restyle.
