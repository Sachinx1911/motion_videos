# Marathi Motion-Graphics Reels - Master Workflow (any brand)

One workflow for every Marathi Instagram reel we make - Spardha Times (MPSC), SRS Dwell (real estate), or any new page/client.
Built from: MASTER_PROMPT.md, MOTION_GRAPHICS_GUIDE.md, SKILL_spardha-motion-reels.md, HANDOFF_GUIDE.md and everything learned on 13 reels (Oct 2026).
If two files disagree, THIS file wins, then MASTER_PROMPT.md.

---

## 0. Start of every session
1. `git pull` (repo `Sachinx1911/motion_videos` is the single source of truth - Mac and Windows).
2. Check machine: Mac -> `python3`, mlx-whisper, 4 render parts. Windows -> `python`, faster-whisper, 6-8 parts, no `/tmp`.
3. Ask (once) which BRAND the reel is for, unless obvious. Load its profile from section 1. New brand -> fill the template in 1.4 first.
4. Each reel gets its own folder `reel_<topic>/` (raw/, site/, site/a/, out/).

---

## 1. Brand profiles

| | Spardha Times (स्पर्धा टाइम्स) | SRS Dwell |
|---|---|---|
| Topic | MPSC / competitive-exam GK, maps, polity, current affairs | Real-estate info: UDCPR, RERA, redevelopment, CIDCO, buying tips |
| Audience | 18+ aspirants (not kids) | adult home buyers, society members, plot owners in Maharashtra |
| Logo | white rounded tile, black "स्पर्धा" over red "टाइम्स", top-left | `brand/srs_dwell_logo.png` (gold) / `_white.png`, top-left x205 y300 |
| Palette | navy + red + gold, white cards | champagne gold #e8cf9f/#c9a66f/#b8935f, navy #0d1729/#1b2a45, ivory #faf7f2 |
| Mascot | Ramu (chubby Marathi farmer) - ONLY in general-knowledge explainers, 55-75% of frame height; never in promos / serious MPSC-question reels | NONE (user decision) |
| Address viewers | "मित्रांनो" ok | neutral |
| Outro (voice) | "अशाच स्पर्धा परीक्षा संबंधित माहितीसाठी आत्ताच स्पर्धा टाइम्सला फॉलो करा!" | "अशाच real estate माहितीसाठी आत्ताच आमच्या पेज ला फॉलो करा!" (brand name not spoken) |
| Footer / disclaimer | source line if needed | UDCPR reels: "* UDCPR-2020 नियम X - मुंबई (MCGM) सोडून"; CIDCO reels: "CIDCO चा अधिकृत video नाही" |
| Legal care | Survey-of-India maps for LOC/LAC/PoK | no guaranteed returns, no fake numbers, quote regulation / GR, no govt logos as if official |
| Hashtags (5) | #MPSC #स्पर्धापरीक्षा #MPSCMarathi #GK #SpardhaTimes | #RealEstateMarathi #MaharashtraRealEstate + 2 topic tags + #SRSDwell |

### 1.4 New brand template (fill before the first reel)
Name - topic - audience - logo file + placement - palette (3 colours) - mascot yes/no - outro line - footer/disclaimer - 5 base hashtags - tone (formal / friendly). Save it as a new column above and commit.

---

## 2. Working with the user (always)
- Reply in Marathi (Devanagari), short, address as "सर". English digits, hyphen (-), never em dash. Use ◾ main points / ➢ sub-points, no bold.
- Never build until he says "कर / बनव / video banav / suru kar". Voice or images arriving = only check and report.
- "थांब" = stop, just save. "दे / संपूर्ण दे" = everything at once. "पहिल्यापासून व्यवस्थित दे" = full numbered list again from 1. "तूच ठरव" = decide, say it in one line, continue.
- Corrections all together at the END, exactly:
  ⚠चूक कुठे आहे नेमकं - ... / ❌ चूक काय आहे - ... / ✅ बरोबर काय हवे - ..., सर.
- Images come without numbers - identify each, map to scene, report missing/defects (stray text, ✦ watermark, wrong size, duplicates).
- If his list misses an obvious item, add it and say so.
- After every step: commit + push.

---

## 3. Content rules
- FACT-CHECK GATE (mandatory, before voice): list every number, date, ratio and claim in the script; check each against the source file (CSV/PDF/research.md) with a calculation, recompute ratios and totals, and confirm spelled-out Marathi numbers match the digits (76,500 = शहात्तर हजार पाचशे). Never round into a false claim ("200 पटीहून जास्त" when one is 198x → "जवळपास"). Show a fact-check table with the script for approval. Voice re-recording costs the client money.
- SCRIPT CRAFT (user, 27 Oct 2026, 4 points taken from an Instagram "master prompt"): every script delivery has
  1. AUDIENCE QUESTIONS first: 3-5 real fears/questions of the viewer about the topic (from our reels' comments where possible; label guesses as guesses). The hook and body answer these.
  2. 5 HOOKS of 5 types - problem, curiosity, surprising fact, mistake, result/benefit - recommend one. Then 3 alternative hooks after the script.
  3. MID-SCRIPT OPEN LOOPS: 1-2 natural curiosity lines ("पण इथे एक अट आहे…", "आणि खरा धक्का पुढे आहे…") placed before the key fact, so viewers don't drop off.
  4. RETENTION PASS: before delivering, cut filler, repeats, generic advice and long intros; one main idea; every line easy to speak. Deliver a short caption together with the script.
  5. VISUAL HOOK (user screenshots, 27 Oct 2026): write what the first 2 s SHOW - one strong image + a big number/text that matches the spoken hook (e.g. "150 → 500 sq.ft?"), plus the first visual change by 3 s.
  6. 5 CTA OPTIONS with every script - comment (specific question), save ("मीटिंग/सही करण्याआधी save करा"), share (who to send to), DM, keyword. Default in voice: comment + save + share; DM / keyword only if the user has someone to reply / a resource (checklist PDF) ready.
  7. LENGTH: Bunty speaks ≈ 2.3 words/s (bid-error: 225 words = 99 s). 75-95 s = 170-220 words; never above ~260 words (115 s). Count words before delivering.
  Audience pain-point map for SRS Dwell: research/AUDIENCE_MAP.md (use it for topics and hooks; update with real comments).
  Not used from that prompt: camera/B-roll (we do motion graphics), offers/leads/sales (independent voice), 30-60 s limit (decide from Instagram watch-time instead).
- FAST-PACED EDITING (user, 4 Nov 2026): background/camera changes every 2-4 s (2-3 crops per image: wide/close/side, fast zoom-pan between), new image every ~6-8 s; hook number/question on frame 1; zoom-punch + short sfx on every key number/word; cuts 0.15-0.25 s (no long dissolves); voice pauses trimmed to ~0.15 s (target 55-60 s). Text stays readable and voice-synced; only background/camera is fast.
- Hook in first 2 s: twist / shocking fact / direct question. Never "अरे थांबा!".
- Every script = hook -> short story or example -> facts -> twist/climax -> engagement -> outro. Save-worthy (checklist / numbers).
- Pack static facts (numbers, dates, rule numbers) so motion graphics have something to animate.
- Only 100% sure facts. Research online from 2+ sources for news/GR/rules; save `reel_<topic>/research.md` with links; flag disagreements. Unconfirmed figures stay OUT of the script.
- Never: political, caste/religious, violence ("खून", "गोळीबार", blood), accusations ("भ्रष्टाचार") against bodies, celebrity faces.
- Updated names: छत्रपती संभाजीनगर, अहिल्यानगर, धाराशिव.
- ENGAGEMENT in every reel (user rule): one of - numbered vote ("1, 2 की 3? फक्त नंबर लिहा"), "तुमचा size/node/stage comment करा", mid-video quiz answered later, keyword comment, myth-vs-fact. Show it as a card in the last 10 s; caption ends with the same question.
- NEWS FRESHNESS (user, 25 Oct 2026): re-verify every number/date on the day the script is written, prefer official sources (CIDCO, MahaRERA, NMMC, GR) over news; put "* माहिती दि. <date> पर्यंत" in the footer; if a scheme has closed, change the angle ("पुढची lottery येतेय", "मागच्या lottery तून शिका") instead of using stale figures.
- INDEPENDENT VOICE (user, 25 Oct 2026): we inform the public, we do NOT work for CIDCO / builders / govt. Never sound like a promotion: no "सुवर्णसंधी", "लवकर अर्ज करा", "आत्ताच book करा"; always include the buyer's side - risks, delays, hidden costs, what to check, past complaints (water, possession, transfer charges); use "CIDCO म्हणतं..." / "योजना सांगते..." phrasing, show both sides; CTA is "तुमचा अनुभव comment करा", not "apply now". Footer "CIDCO चा अधिकृत video नाही" stays on CIDCO reels.
- Series: if a topic goes viral, make "भाग 2" and reference भाग 1 in the voice + on screen.
- INTERESTING REELS (user approved all, 21 Nov 2026 - after Ready Reckoner v1b, 99 s, felt like a presentation):
  1. ONE idea per reel, 55-65 s, 130-150 words. A script with 5-6 points is 2 reels (RR example: "सरकारी किंमत कशी ठरते" + "10% चा नियम").
  2. RESULT-FIRST HOOK on frame 1, before the voice starts: big number/line on screen ("₹48,000 जास्त भरले. कारण?"), zoom-punch, 2 cuts in the first 3 s. First 10 s very strong: shocking fact, big text, camera zoom, punch, shake.
  3. SHOW THE PROCESS, don't decorate: visuals must explain - every number gets a movement (tape pulled -> 650 -> 72.5, notes leave the bundle, needle crosses into red, stamp hits the person). "Photo + glass card with numbers" is the biggest weakness - cut-outs act like characters, never static.
  4. ONE PERSON, ONE STORY: "राहुलने वाशीत 2 BHK घेतला..." instead of "उदाहरण: वाशी, 2 BHK". A simple silhouette/avatar stays through the reel and things happen to him.
  5. ONE THING ON SCREEN at a time: one number, one line (6-8 words, 60 px+). Tables appear row by row, the previous row leaves. Camera always drifting (slow push-in), never fully static.
  6. PATTERN INTERRUPT mid-reel (25-30 s): dark frame, one line ("हेच 90% लोक विसरतात"). PAYOFF at the end: one-line answer to the opening question, then CTA. No long disclaimer + 3 pills before the CTA.
  7. FOOTER/SOURCE only at the end (2 s) or in the caption - not on screen for the whole reel.
  8. REAL FEEL: 1-2 real clips from the user's phone (office exterior, building, real screen recording of the govt site) beat AI stock photos; ask for a 20 s screen recording when a website is shown.
  9. SERIES IDENT: same 0.5 s logo sting + sound at the start and end of every reel; "भाग 1/3"; the ending asks the next reel's question.
  10. VOICE ERROR fallback: if a line cannot be re-recorded, keep the voice, show the correct fact on screen and say so in the delivery summary (never ship a wrong fact silently).

---

## 4. The pipeline (gates in CAPS = wait for the user)

| # | Step | Output | Gate |
|---|---|---|---|
| S1 | Topic list (use research/udcpr/TOPICS.md or brand list) with angle + engagement idea, recommend one | 3-4 options | USER PICKS |
| S2 | Research | research.md + sources | - |
| S3 | Script (75-95 s, emotion tags, voice number rules) + audience questions, 5 hooks, open loops, retention pass, fact-check table, short caption | script in chat | USER "ठीक" -> save `reel_x/script.md` + `scripts/NN_<Topic>.md`, push |
| S4 | Image prompts grouped by Flow size + cut-out list + scene table | prompts in chat | - |
| S5 | Images arrive -> rename into raw/, watermark out, cut-outs, contact sheet, report | raw/, site/a/ | - |
| S6 | Voice arrives -> trim, Whisper check (isolated snippets for numbers), cue_words.json; wrong line -> give exact line to re-record -> splice | vo_t.wav, cue_words.json | RE-RECORD if needed |
| S7 | New look? render 2-3 STYLE FRAMES first | out/style_frames.jpg | USER OK |
| S8 | Storyboard: build all scenes, key frame per scene with safe-area guide, overlap check | out/storyboard_safe_area.jpg + scene list | USER "बनव" |
| S9 | Render: sfx -> audio -> parallel parts -> concat -> 2-pass | out/<Brand>_<Topic>.mp4 | - |
| S10 | QC (section 10) - fix and re-render parts | - | - |
| S11 | Deliver: file link, ◾/➢ summary, corrections, sources; then caption + pin comments when asked | - | - |
| S12 | Commit locally (raw, voice, site, final mp4; never intermediates). PUSH ONLY when the user says "push" (user, 28 Oct 2026) | git | USER "push" |

---

## 5. Voice (ElevenLabs "Bunty", Eleven v3, Stability Creative)
- Tags only: [excited] [confident] [serious] [curious] [punchy] [proud] [warmly]. NEVER [whispers] / soft tags / pause tags / "...". Loud, fast, energetic.
- Short sentences. English terms with Marathi meaning (Carpet Area - वापरण्याजोगी जागा).
- NUMBERS (tested): round hundreds in romanized words - "shambhar", "teenshe" (digits "100" -> "एकशे"; even Devanagari "शंभर" failed once). Decimals "27 पॉइंट 87". Rule numbers "9 पॉइंट 2 पॉइंट 1". "%" -> "टक्के". sq.ft -> "स्क्वेअर फूट", sq.m -> "चौरस मीटर". Big numbers in Marathi words ("दोन हजार सहाशे पंचवीस"). On screen keep normal digits.
- Acronyms ElevenLabs mispronounces: write them in Devanagari in the voice script - CIDCO -> सिडको (user, 26 Oct 2026). Screen text keeps the English acronym.
- Re-record ONE line, not the whole voice; splice with `tools/splice.py` (cuts snap to silence - never cut inside a word: the TDR "हक्क" glitch).
- SCRIPT STRUCTURE (user 27 Nov 2026, fixed): Promise → Value 1 → Open loop 1 → Value 2 → Open loop 2 → Value 3 (strongest) → CTA. Calm informative tone; no detective/drama framing. Label beats in script.md, not in the voice text.
- HOLD CHECK (user, 30 Dec 2026, from a script-framework video; it is a check on top of the fixed structure above and of the chain-reveal format, not a new structure). Write 4 lines in script.md before showing any script:
  1. H, hook: write the exact question the first line puts in the viewer's mind. If you cannot write it, change the hook.
  2. O, open loop: by about second 8 name the ONE big thing that comes at the end, without giving the answer. It stays open till Value 3.
  3. L, relatable: a real home-buyer situation (a named place, a rupee figure) comes BEFORE the rule. After every value one short re-hook line, different words each time, true to what follows. One wow line that turns a common belief around (verified in the fact table).
  4. D, payoff: Value 3 answers the hook question fully, with the reason AND what to do. List every loop opened and the line that closes it; an unclosed loop = rewrite.
  Re-hooks are said calmly (no fear, no "अरे थांबा"). In quiz / list reels a re-hook comes every 3-4 items, not after each one.
- SPEED-UP: CANCELLED by user 27 Nov 2026 ("voice speed karu nakos") - keep natural speed, only trim pauses. Old rule (21 Nov): before trim, `ffmpeg -i vo.mp3 -af atempo=1.12 -ac 1 -ar 44100 -c:a pcm_s16le vo.wav` (1.10-1.15 range; 1.06 too slow, 1.25 rushed). Then `trim.py` with pauses capped ~0.15 s. Target 50-60 s.
- WORD TIMING: when the voice matches the script, `tools/align.py` (script.txt, numbers written in words) is the PRIMARY cue source - clean words to cue on. Whisper (`tools/whisper_win.py` on Windows, mlx-whisper on Mac) is the CHECK: numbers on 2-4 s snippets in mr + hi, and any line that differs from the script (e.g. a URL read letter by letter -> re-record that line).
- URLs are never spoken (ElevenLabs spells them letter by letter - RR reel lost 6 s): say "IGR महाराष्ट्रच्या free search website वर" and show the URL on screen.

---

## 6. Image prompts (Google Flow / Nano Banana)
- Sizes available: 16:9, 4:3, 1:1, 3:4, 9:16 only. Backgrounds 9:16; object cut-outs 3:4; round/compact objects 1:1; panoramas 16:9.
- GROUP prompts by size: "Flow मध्ये 9:16 निवडा" block, then 3:4, then 1:1. Size also in each heading.
- Each prompt: first line "Size 9:16 vertical." -> real-photo description (camera + lens + f-stop, natural light) -> "Realistic, no CGI look." -> "No text, no labels, no logo, no watermark." Documents/books: add "no emblem, no national symbol". People: "not famous people", hands only when possible. Cut-outs: "on a pure plain white background, soft studio shadow".
- Images must TELL the story of the sentence (hand signing a contract, lawyer + PMC reviewing, shield on bank paper) - not empty rooms. This was the #1 reason Redevelopment-Karar v1 was rejected.
- Every reel gets NEW images (no reuse).
- After prompts: table "script line -> image -> what code draws on top".

---

## 7. Design system
### 7.1 Instagram safe area (1080x1920)
Logo top-left x205 y300 (w~170). Key content y 250-1480, x 110-970. Between y 880-1700 nothing right of x 860. No text below y 1480; NOTHING at all below y 1600 (22 % bottom band = Instagram UI) except the standard CTA comment box, which may go to y 1730 (user, 21 Nov 2026). Footer next to logo row (y~300-370). Check with `site/index_safe.html`.

### 7.2 Look that the user approved (reference board, 14 Oct 2026)
- Full-bleed real photo per scene (slow push-in) + light top/bottom shade.
- Numbered header pill: navy circle number + bold title on white pill (y~470).
- White rounded icon cards: coloured icon tile (gold/navy/red) + bold 40-46 px text, staggered in on the spoken word.
- Red banner with ⚠ for warnings ("सही करू नका!", "उशीर = दंड"), slight tilt, stamp entry + shake.
- Photo tiles (2x2) with ✓ chips for lists of things (amenities).
- Documents + stamps landing ("REGISTERED"), floor plan with highlighted room, timeline bars, counters.
- CTA: 3 option tiles with icons -> "Comment करा!" pill + cursor tap -> green WhatsApp share pill -> outro logo + Follow button + click + confetti.
- Fonts: Poppins; headings 800, body 600-700. Never letter-spacing on Devanagari.
- Rejected looks: neo-brutal stickers, plain blueprint, light editorial with tiny text, dark card-only scenes with empty-room photos ("chutiya" feedback).

### 7.2b VARY THE LOOK EVERY REEL (user, 25 Oct 2026)
Two consecutive reels must never share the same design system or image style. Before S4 (prompts) pick and NAME: storyboard type (7.5), palette (not always ivory/gold/navy), card language (white icon cards / dark glass / paper cut-outs / sketch / 3D), typography accent, transition, AND image style (authentic photo / archival B&W / isometric render / flat-lay / sketch-to-render / cinematic night / halftone collage). Keep only the logo + safe area constant. Log the look used in the reel's script.md so the next reel avoids it.
- APPROVED REFERENCE (user, 21 Nov 2026): Index II v3b (`reel_index2/site`, fresh navy + gold, first style) is the template for the next reels - copy its engine/index.html/lib.js/cta.js and keep its look rules.

### 7.3 Motion (never static)
- TEXT COLOUR (user, 21 Nov 2026, Index II v2): on-screen text is plain white (on dark) or ink (on white cards). NO gradient-clip coloured words (the old .gold / .red text classes) - they vanish on photos and navy. A word to stress goes on a gold or red PILL/banner. Look must stay FRESH: navy no darker than #15264a at the bottom, weak vignette, bokeh on; hook photo in daylight, text on a photo gets a translucent navy glass behind it.
- EXACT VOICE SYNC (user, 21 Nov 2026): a word-driven animation starts on its cue word and must finish before the NEXT cue word - duration = min(0.45, gap to next word - 0.05). Never a fixed duration when words come fast (Index II "कोणी/कोणाला" 0.24 s apart drifted).
- NO INVENTED PROPS (user, 21 Nov 2026): never draw props in code (SVG pen, magnifier, icons) to fill a scene. Props are real cut-outs from the user; if one is needed, put it in the cut-out list and ask - the user supplies it.
- ONE THEME END TO END (user, 22 Nov 2026): outro, CTA and transitions use the same backgrounds/palette as the body - never the engine's plain navy.
- FOCUS = BLUR BEHIND (user, 22 Nov 2026): only at the 2-3 key reveals of a reel (big number, the answer, final stamp): mild blur 3-4 px + brightness -15% on the background; never on every highlight, never heavy (user corrected 22 Nov 2026).
- CUES FROM WHISPER, NOT align.py (user, 22 Nov 2026, Hindi riddle "8 साल खाली ढांचा" at 20 s): on Hindi/English-mixed voice align.py drifted up to 2.3 s mid-reel. Always run tools/whisper_win.py on vo_t.wav and anchor words.json/cues.js to the Whisper word timestamps (difflib match script words -> whisper words, interpolate the rest). Before building scenes, print every sentence-start word with its time and spot-check 3-4 of them by ear.
- SLOT GRID + 3-SOUND RULE (user, 22 Nov 2026): at most 3 things on screen - TITLE slot (y 430), HERO slot (centre y 1000), CAPTION slot (y 1480); a new caption replaces the old; cut-outs only on the word that names them. Sounds: soft pop (labels .35), swoosh (cuts .15), impact/stamp (3-4 reveals); FXG 0.17.
- DEVANAGARI TEXT: never `letter-spacing` (matras break); titles `white-space:nowrap`; max 6-8 words per on-screen line.
Glass/white cards, gold gradient numbers, count-ups, self-drawing arrows/lines, camera punch on key words, shake on stamps, constant slow zoom, grain + vignette, particles. Every animation is tied to a WORD (`C('word', approxTime)` from cue_words.json), not to a hard-coded time - a re-recorded line then re-times automatically.

### 7.4 Transitions
A NEW one per reel, with a reason (continue camera move, match cut object -> next scene). Library: flash, light sweep, gold wipe-line, blinds, diagonal bars, vault ring + iris, warp zoom + speed lines, plot-grid TILES, paper tear, brush wipe, clouds, frost, book fly-in, light leak. One whoosh per cut.

### 7.5 Storyboard types (pick 2-4 and name them)
Cinematic, Minimal, Explainer, Photorealistic, 3D Architectural, Infographic, Before-After, Problem->Solution, Character, POV, Split-screen, Motion graphic, Documentary, News/Breaking, Social-native, Whiteboard, Isometric, Editorial, Timeline, Metaphor. References: `research/reference_styles/STYLE_LIBRARY.md`.

### 7.6 Maps / 3D
Maps only from real data (`brand/geo/`, Natural Earth, district data) + NASA/Esri imagery - never AI maps. "3D" = real 3D (extruded regions, camera orbit, 3D text).

---

## 8. Audio
- Voice + synthesized SFX, NO music. `FXG=0.24 DUCK=0.4 END=<len> python3 ../tools/audio.py` -> about -15 LUFS, voice clearly louder.
- No bell-type sounds (ding, chime, bell, coin, sparkle). One sound per beat (none within 0.15 s). Sound lands on its word, visual on the same frame.
- Voice gaps capped ~0.25 s (`tools/trim.py`).
- UNDERSCORE (user approved 21 Nov 2026): a very low tone/pulse bed is allowed (about -28 dB under the voice, not a song) plus a tick/thud on every number and a riser into the hook; music tracks are still not used.

---

## 9. Tools (run inside `reel_<topic>/`)
| Tool | Use |
|---|---|
| `trim.py` | vo.mp3 -> vo_t.f32 / vo_t.wav (pauses capped) |
| mlx-whisper (Mac) / faster-whisper (Win) | `whisper-large-v3-turbo`, language mr, word_timestamps, 20 s overlapping chunks -> cue_words.json; numbers re-checked on 2-4 s clips in mr + hi |
| `splice.py BASE LINE A B` | replace one line, cuts snapped to silence |
| `isnet.py names...` | cut-outs; cream/white objects -> `keycut.py` (or LAB matte) |
| `render.py shots t1,t2 x out/sh` + `sheet.py N` | key frames -> out/sheet.jpg (PAGE=site/index_safe.html for guide) |
| `overlap.py 0.1 END` | no text/object may cross another (mark intended overlays `allowOver:1`) |
| `render.py sfx 0 0 out/sfx.json` -> `audio.py` | SFX list + mix |
| `render.py video a b out/pN.mp4` | parallel parts |
| `tools/keygreen.py` | green-screen jpg (raw/O*.jpg) -> transparent png (site/a/), despilled and cropped |
| 2-pass encode | bitrate from length so the file lands just under 29 MB: `BR=$(python -c "print(int(28.3*8*1024/<len>-160))")`, then pass 1 `-b:v ${BR}k -an -f null NUL`, pass 2 with `mix.m4a`, `-vf "scale=in_range=full:out_range=tv,format=yuv420p" -color_range tv -movflags +faststart` |
| encode | concat -> 2-pass x264 with `-vf "scale=in_range=full:out_range=tv,format=yuv420p" -color_range tv`, bitrate for ~27-28 MB (2250k for 95 s, 2800k for 75 s), AAC 128k, `-movflags +faststart` |

Watermark ✦ bottom-right: patch with nearby texture (best-match offset + feathered mask), never blurry inpaint.

---

## 10. QC checklist (before telling the user it is done)
- [ ] PRE-RENDER PASS (user, 21 Nov 2026 - fix everything in ONE pass, each re-render costs 10 min): top band of every section (HUD chips never touch pills/titles), no gradient-clip coloured words, fresh navy (not black/maroon), daylight hook photo with glass behind text, text only on its spoken word, every object moving.
- [ ] 2 fps frame sheets of the FINAL mp4 - no empty frames, no clipped/overlapping text, everything in the safe area.
- [ ] overlap.py clean (only intended overlays).
- [ ] Splice joints: no double words / clicks (check 1 s around each cut).
- [ ] Loudness ~-15 LUFS, peak < 1.0, no bell sounds.
- [ ] Facts on screen match research.md; footer/disclaimer present.
- [ ] File plays: yuv420p, TV range, size <= 29 MB, duration = voice.
- [ ] Commit + push.

---

## 11. Lessons learned (do not repeat)
- Digits "100" read as "एकशे" -> use "shambhar" (TDR, Bedroom).
- Splice cut inside a word -> double "हक्क" glitch -> always snap to silence.
- yuvj420p file would not open -> always TV-range yuv420p.
- Whisper chunks drop words at boundaries -> overlapping chunks.
- Logo cut on phones -> safe area rules + storyboard before render.
- Empty-room photos + tiny pale text = rejected video -> story-telling images + reference-board design.
- Government logos (CIDCO) -> only as name text unless user insists; add "अधिकृत video नाही".
- Unverified big numbers in hook (₹2,125 कोटी) -> safer verified hook ("3-4 पट").
- Bank guarantee under GR 30 Sep 2026 is set by the general body (no fixed %).

---

## 12. Delivery templates
Caption: hook line (shown before "more") -> 3-7 short ◾-style lines of value -> engagement question with numbered options -> save/share line -> disclaimer if any -> EXACTLY 5 hashtags (user, 21 Nov 2026). Write like a person, not like AI.
Pin comment: (a) the vote question, (b) link to भाग 1/भाग 2 on profile, or (c) "save करा" reminder. Tell the user to reply to comments in the first hour.

- ACCENT BORDERS (user, 26 Oct 2026): the orange/accent outline is used ONLY to mark a plot or an area being pointed out (plot boundary, pins, leader line to an object). Never as a transition frame, card edge stripe or logo box outline. Transitions stay clean (zoom-dissolve / camera move).

- STANDARD CTA (user, 26 Oct 2026 - posted bid-error v2 and said "ithun pudhe apan he use karuya"): every reel ends with (1) an Instagram-style comment box where the answer types itself on the spoken word, Post is clicked on "करा" and the comment posts with a heart, and (2) a Follow pill that is clicked and flips to "Following ✓". Ready-made functions: `engine/cta.js` (COMMENT_BOX, FOLLOW_FLIP) - copy into the reel's site/ and load after lib.js. Reference reel: reel_cidco_bid_error (S9, S10). Style reference for the whole reel: storyboard v2 look (golden-hour photoreal images, white cards, orange only to mark plots/areas, zoom-dissolve transitions).
