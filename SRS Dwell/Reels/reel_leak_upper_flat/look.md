# look.md: reel_leak_upper_flat = copy of the reference style (user, 21 Dec 2026: "apyala tasech video banvayche ahe", new topic, characters yes)

Reference: References/ref_maintenance_insta/ref.mp4 (study files in its an/ folder). Part A = measured breakdown, Part B = our version. Draft: final look is approved at step 4.

# Part A: reference breakdown
Studied 21 Dec 2026: 1 fps sheet `an/sheet_1fps.jpg`, detail frames `an/detail4.jpg`, `an/motion7.jpg`, transcript `an/audio16k.json` (mlx-whisper large-v3-turbo), loudness + RMS, spectrogram `an/audio_view.png`. Source is an Instagram download: data only. Copy the style, never the art, characters, brand or script.

### 1. Theme in one line
Flat vector "dollhouse cutaway": ONE fixed two-storey building (top floor = the member's home, ground floor = society office) seen from the front on a warm sunset sky, a road at the bottom. The story plays inside this one set for the whole reel: no cuts, no photos, no B-roll. Props pop into the rooms to explain each point.

### 2. Palette (sampled)
| Use | Hex |
|---|---|
| Sky top / mid (gradient, pale sun disc + faint city silhouette) | #F7CD81 → #F6DEA6 |
| Building outer frame (brick red-brown, rounded) | #A9483D |
| Top floor wall (cream with thin vertical stripes) | ~#F3E6D3 |
| Ground floor wall (office mint) | #E2ECD8 |
| Floor slabs / shelves | grey-lilac #8E8CA8 |
| Road (warm taupe) + white dashed centre line | ~#8A6E64, #FFFFFF |
| Caption card | #FAFAF0, 4 px navy outline #1E1B3A, hard offset shadow 6 px down-right |
| Caption text | navy #1E1B3A; keywords red #D7263D, blue #1F5FBF, green #1E8E4E |
| Room labels | pill: purple #4B3B8F ("काकांचं घर"), green #1E7A4C ("सोसायटी ऑफिस") white text |
| "संदर्भ" law pill | navy pill, orange outline #F2A33A, orange "संदर्भ:" + white "कलम 154ब-1(11)" |
| Step badge | orange circle #F2A33A, navy outline, navy digit |
| Warning tags | red #C8343F pill, white text ("थकबाकी: 6 महिने") |
| End card | bg #26193F, circle #493475, gold brand #F2B33D |

### 3. Layout (1080x1920)
- Caption card: top, x 30-1050, y ~120-330, two lines max, left-aligned (centred for short title lines like "पहिली गोष्ट"). Step badge sits on its top-left corner.
- "संदर्भ" pill hangs just under the caption card, centred, y ~360.
- Building: x 40-1040, y ~470-1360. Top floor y 470-900, ground floor y 900-1360. Floor-name pills sit on each slab.
- Road band y ~1380-1920 with a dashed line at y ~1600.
- Props pop up mostly inside the left half of the building (paper notices, calendar, "?" box) or top-right (registrar office building).

### 4. Caption style
- Word-by-word build on the voice: each new word fades/rises in (about 0.15 s). The current keyword first appears in a light tint, then settles to full red/blue/green: a "highlight on spoken word" feel.
- One sentence per card. On a new sentence the card text clears and starts again; the card itself stays (it only resizes its height).
- Short title cards ("पहिली गोष्ट", "दुसरी गोष्ट") use a narrower centred card + step badge pop.

### 5. Characters and set props (what moves)
- Two flat characters: the defaulter (elderly man, checked shirt) upstairs, the treasurer (woman, saree) at the office desk downstairs. Expressions swap per beat (angry → worried → relieved), small arm gestures, speech bubble on the hook.
- Set dressing: sofa, cup with steam, wall calendar, TV, window, file cabinet, desk, bookshelf. The calendar fills red month by month while a red "थकबाकी: 1 / 6 / 11 महिने" counter ticks under the house (3-8 s).
- Explainer props (each pops in on its spoken word, stays for the phrase):
  - big "?" tile (12-14 s);
  - "पाणी बंद" tag with red ✕ circle, then "भांडण" tag under it (15-22 s): rejected options;
  - road sign with "भांडण" crossed out and a green "कायदा" arrow (20-23 s): the right path;
  - paper notice "थकबाकी नोटीस" slides in (24-28 s);
  - "3 महिने" card with 3 red ✕ boxes (29-32 s); "थकबाकीदार" red tag on the uncle's floor;
  - registrar office building (columns) appears top-right with label "निबंधक कार्यालय" (34-40 s); "अर्ज Y-6" form flies from house to office;
  - "निबंधक नोटीस" paper (40-43 s); "वसुली प्रमाणपत्र" certificate with round stamp (44-48 s);
  - coins drop / confetti burst when he pays (49-51 s);
  - "?" on the bill, then "लेखी हरकत" paper (52-56 s);
  - recap: plain set, both characters calm (56-60 s).
- Camera: gentle push-ins on the floor being talked about (about 1.0 → 1.15 scale over 0.6 s, eased), then back to the wide shot. Never fast; no whip, no shake.

### 6. Timing
- Voice 0-60 s, end card 60-67.5 s. About 115 words in 60 s (≈1.9 words/s, calm narrator).
- A new prop or caption change every 1.5-3 s; a camera move every 4-8 s.
- Story beats: hook quote 0-3 · 1 year unpaid 3-8 · twist "then he paid everything" 8-12 · question 12-14 · rejected options 14-22 · law path 22-23 · step 1 23-32 · step 2 32-40 · step 3 40-48 · payoff 48-51 · member's right 51-56 · moral line 56-60 · CTA card 60-67.5.

### 7. Transitions
- No scene cuts at all (ffmpeg scene detect finds none). Everything is in-set: pop / slide / scale-in of props, camera push-ins.
- Only one hard change: to the end card at 60 s (straight cut to the dark purple card).

### 8. End card (60-67.5 s)
Dark purple bg, "अशा माहितीसाठी" white, brand name big gold, handle pill white, then Follow (red) / Save (green) / Share (blue) pills pop in one by one, the two characters cheering inside a lighter circle.

### 9. Sound
- Integrated loudness -14.1 LUFS, LRA 2.5 LU (very even).
- Voice on top, clean, close-mic, no pauses longer than ~0.5 s.
- A soft music bed under the whole reel: the quietest 5 % of 0.1 s windows sit at about -35 dBFS against a voice median of -19.5 dBFS, so the bed is about 15-18 dB under the voice; light, bright, ukulele/pluck "explainer" feel, no drums up front.
- Sparse SFX: soft pops on prop entrances, a bright chime/ding on the "?" (≈12 s) and on the confetti payoff (≈52 s). No whooshes, no risers, no bass hits.

### 10. What to keep vs change for SRS Dwell
Keep: the one-set dollhouse cutaway, sky + road, caption card style, word-by-word keyword colours, step badges, "संदर्भ" law pill, props popping in, calm push-ins, sparse pops + chimes over a soft bed, end card rhythm.
Change: our own set and characters (different building, our own faces/clothes), our own words and script, SRS Dwell end card (ivory card + logo_gold.png per standing rule, or the dark card with SRS gold if the user picks the reference look), no "Aditi Institute" anything.

# Part B: our version (SRS Dwell, leakage topic)
- Set: one fixed THREE-storey cutaway (ours, not theirs), same sunset sky + road + brick-red frame:
  - top floor "वरचा flat" (bathroom: tiles, shower, wash basin; the leak source; a pipe joint under the floor slab can glow);
  - middle floor "खालचा flat" (living room: ceiling with a growing damp stain, drip into a bucket, peeling paint);
  - ground floor "सोसायटी ऑफिस" (secretary desk, file cabinet, notice board).
  - Floor height about 300 px each, building y ~430-1420, road below. Floor-name pills as in the reference (purple, blue, green).
- Characters (user said yes): 3 flat-vector people of our own design, same art style (thick navy outline, flat fills, round heads): खालच्या flat च्या काकू, वरच्या flat चे भाऊ, society secretary. 3-4 expressions each (calm, angry, worried, relieved). Made as cut-outs (Flow 3:4, plain bg) or drawn in SVG: decided at step 5.
- Caption card, keyword colours, step badges, "संदर्भ: Bye-law 160(a)" pill, word-by-word build, calm push-ins on the floor being talked about: exactly as Part A.
- Props: water drops + bucket, damp stain spreading (scale + opacity on its phrase), "?" tile, "भांडण" ✕ tag, road sign "कायदा →", complaint letter "लेखी तक्रार", magnifier inspection, split arrow "terrace / common pipe → society" vs "toilet / sink → वरचा flat", notice paper, wrench + workers entering, court gavel card "14 वर्षं", ₹ coins.
- End card: reference rhythm (dark plum card, Follow / Save / Share pills popping in) with our brand: ivory card + logo_gold.png (standing rule) and the standard engine/cta.js comment box before it.
- Sound: soft pluck/ukulele bed about 15-18 dB under the voice (audio.json {"bed": ...} tuned to that), sfx/pop_ui.wav on prop entrances, sfx/water_drop.wav on the drip, sfx/chime_magic.wav on the "?" and on the payoff; no whoosh, no bass hit. Target -14 LUFS like the reference.
- Voice: never sped up (only pause trim).
