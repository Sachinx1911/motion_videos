# Trading page look (from the Hindi reference reel)

Reference: `References/ref_trading_insta/ref.mp4` (51.4 s, 1080x1920, 30 fps, Hindi, -14.1 LUFS). Studied 21 Dec 2026: 1 fps contact sheet `references/an/sheet_1fps.jpg`, 8 detail frames `references/an/detail_sheet.jpg`, transcript `references/transcript_ref.md`. User rule: our video must match its theme, animation and sound ("ya sarkhi video").

## Idea
"Trading is an ocean": money is there, but the deeper you go without understanding, the bigger the risk of drowning. So learn the depth first. The reel is a series trailer: 20 days, 1 concept a day, from zero to market understanding. Comment keyword CTA ("I AM READY").

## Timeline of the reference (what happens, when)
| Time | Voice (Hindi, short) | Picture |
|---|---|---|
| 0-3 s | ट्रेडिंग एक ऐसा दरिया है | 3D cartoon boy fishing in a small boat, sunny sky, split view above/below the water line; pink ₹2000 notes floating down in the water. Headline "TRADING IS / AN OCEAN." (OCEAN gold) |
| 3-5 s | जितना चाहो उतना पैसा | camera sinks underwater, notes swirl into a cloud; "UNLIMITED" |
| 5-8 s | ओपरचुनिटी | back up: big bunch of notes next to the boat; "OPPORTUNITY" (gold "!") |
| 8-14 s | गहराई समझे बिना… डूबने का खतरा | boy dives from the boat; camera follows him down a dark trench, depth meter on the left counts "-23 m … -64 m" (red at the bottom), screen tints red at the danger word. "UNDERSTAND THE DEPTH / BEFORE YOU DIVE." (DEPTH cyan, DIVE red) |
| 14-20 s | मार्केट को समझना, खुद पर कंट्रोल | in the dark: a glass chart card draws on (line, then candles, green P&L "+₹12,400"), a checklist chip (Setup confirmed / Entry rule met / No FOMO), list "01 MARKET UNDERSTANDING, 02 DISCIPLINE, 03 RISK CONTROL"; header "KNOWLEDGE. DISCIPLINE. CONTROL." |
| 20-25 s | अगले 20 दिन… जीरो से | a big "20" made of tiny candlesticks; then "20 DAYS." + a horizontal day timeline (dots 1-20 scroll, each with a topic label, day 20 gold "Market Understanding"); "FROM ZERO / TO MARKET UNDERSTANDING." |
| 25-31 s | ट्रेडिंग सीखना चाहते हो… गहराई | water-surface wave wipes up into a bright underwater scene with god rays; "WANT TO LEARN TRADING?" (TRADING gold); a vertical cyan depth line with rings at -5 m … -30 m, each ring = a topic; "LEARN THE DEPTH FIRST." |
| 31-38 s | Candlesticks, Price Action, S&R, Market Structure, Liquidity, Risk Management | one dark rounded chart card per topic, title above in caps, ~1.2 s each: candles grow; price-action line draws; S&R red/blue bands with a bouncing line; HH/HL/LH labels + "BREAK"; liquidity pool dots; 1:3 target/entry/stop-loss box |
| 38-44 s | हर दिन एक नया कॉंसेप्ट… चार्ट examples | "1 DIN. 1 CONCEPT." over one card that builds a full example chart (support, resistance, liquidity, breakout, target zone) |
| 44-51 s | फॉलो… कमेंट करो I am ready | handle chip + Follow button and "20 DAYS / ONE JOURNEY" at the bottom; a fake comment box types "I AM READY" (big gold text); end card "20 DAYS. ONE JOURNEY. / COMMENT: I AM READY / FOLLOW FOR THE NEXT VIDEO" with a water reflection of the text below a horizon line |

Scene changes come every 1.5-3 s, but there is no hard cut in the whole reel (ffmpeg scene detect: none). Everything moves by camera travel (down = deeper), water wipes and fades.

## Theme and colours
- World: ocean. Top of the reel = bright 3D cartoon (sky, boat, turquoise water); middle = dark trench (danger); later = deep teal underwater with soft god rays and floating particles/bubbles (learning zone).
- Background: deep teal `#0e3a42` to near-black `#071114` (vignette, darker at the bottom). Bright water `#2fb3c0`.
- Accents (one accent word per headline): gold `#f2b632` (OCEAN, 20, TRADING, I AM READY), cyan `#3fd8e4` (DEPTH, CONCEPT, MARKET UNDERSTANDING), red `#ef4444` (DIVE, danger, stop-loss, depth meter at the bottom).
- Chart cards: dark glass `#0f1d22` at ~85 %, 1 px border `rgba(255,255,255,.12)`, radius ~22 px, soft shadow. Candles green `#22c55e` / red `#ef4444`; resistance band red 25 %, support band blue `#3b82f6` 25 %, target zone green 25 %; small label chips (HH/HL/LH) in green/red pills.

## Layout and text
- Headline: ALL CAPS, heavy geometric sans (Montserrat ExtraBold look), wide tracking, white with a soft glow, one accent word in colour, 1-2 lines, centred at y ~ 330-420 (top third). Size ~70-80 px for short headlines, ~52 px for the two-line ones.
- No word-by-word subtitles. The screen shows only key phrases, a few words each. Ours: Marathi headlines in Devanagari (heavy font, e.g. Baloo 2 ExtraBold / Mukta ExtraBold) with English trading terms kept in English caps (CANDLESTICK, SUPPORT), because viewers will meet those words on charts.
- Chart card: centred, ~900x560 px, at y ~ 900-1450. Small labels inside in 22-26 px caps.
- Bottom ~y 1700+: handle chip + Follow, series badge "20 DAYS / ONE JOURNEY". Keep the right-side safe rule (nothing right of x 860 between y 880-1700) for real UI.

## Animation types
- Camera travel: slow vertical drift downward with depth (parallax: particles fast, rock walls medium, background slow). Calm, no shake, no punch zoom.
- Headlines: fade + blur-in with a small 20-30 px rise; the accent word colours in after the white words (~0.15 s later). Words change in place (UNLIMITED → OPPORTUNITY).
- Charts: line draw-on (stroke-dashoffset), candles grow from the body centre one by one (~60 ms apart), bands/zones fade in, labels pop at 0.9 → 1 scale, P&L counter ticks up.
- Lists: items slide in from the left one by one; the current item bright, past items dim.
- Special: number built from small candlesticks (particles assemble); day timeline scrolls sideways with dots lighting up; depth line with rings that light up top to bottom; water-surface wipe; end text mirrored in water.
- Constant ambient: floating particles/bubbles, god rays slowly swaying (only inside the scene, never a separate layer that moves on its own).

## Sound
- Voice: one male narrator, Hindi, informal "तुम", confident and fast: 122 words in 50 s = 2.4 words/s, continuous, longest pause 0.66 s. Ours: Marathi, same energy, informal "तुम्ही" (or "तू" if the user prefers), never sped up, only pauses trimmed.
- Music: cinematic ambient underwater bed under the whole voice (in voice gaps it sits ~-18 to -28 dB), swells at the end card (after the voice the music alone is ~-14 dB).
- SFX: whoosh/water swish on almost every visual change (bursts every ~1-2 s: 1.0, 2.3, 3.8, 4.8, 5.3 … 48.3 s); a deep splash at the dive; low sub-hits/booms on the key beats (dive section 7.5-13.8 s, chart reveal 16.5-18.3 s, the topic cards 31-33 s, "I AM READY" 46.8 s, end 50.3 s); soft UI ticks on chart labels and the timeline.
- Our library (`SRS Dwell/Reels/sfx/`: whoosh_deep, impact_bass, pop_ui …) covers whoosh, sub-hit and tick; add one water splash + underwater ambience.

## How we build it (our engine)
- Cartoon ocean shots (boy in boat, notes, dive, trench): Google Flow images via flow-mcp (0 credits), 3D cartoon style, no text in images; foreground cut-outs 3:4 on plain backgrounds, backgrounds 9:16. Animate them in HTML (parallax, sink, swirl). Flow video only if the user OKs credits.
- Use ₹500 notes, not ₹2000 (₹2000 notes were withdrawn from circulation by RBI in May 2023).
- Underwater bg, god rays, particles, chart cards, timeline, depth line, end card: pure HTML/SVG/canvas in `site/scenes.js` (shared engine).
- Charts: drawn example data only, labelled "उदाहरण" or a generic name. No XAUUSD, no "LIVE" tag, no named stock with recent prices (see README rules).
- Each episode keeps the ocean world but the middle part changes per concept (one concept explained with 2-3 chart cards). The series trailer (episode 1) copies the reference structure closely.
