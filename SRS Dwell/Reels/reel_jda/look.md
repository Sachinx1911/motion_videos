# Look: "Paper-cut शहर" (reference-matched, JDA reel)
15 Dec 2026. STATUS: PROPOSED. The user asked "ya video sarkha", so theme, animation and sound follow `ref/ref_jda.mp4` (see ANALYSIS.md). Everything is drawn new; nothing of the reference is reused.
Note: this is not the house look (white page + dot grid). Lesson of 13 Dec (reel_nm_share): before the full render, show 3-4 real rendered frames next to the reference frames and get the user's OK.

## World
- Flat paper cut-out city, soft drop shadows, paper grain on every shape.
- Set A "रस्ता" (main): sky gradient, sun disc, 2 clouds; apartment blocks left and right; the plot in the middle (brick wall, grass, earth, board on two poles); trees; grey road with dashed line in the bottom third.
- Set B "भिंत": plain cream paper wall with faint brick lines, floor strip. For sums, bars and the costs list.
- Set C "कार्ड": warm ochre paper. Only for the JDA title card.
- Set D "टेबल": wood desk from above, one white agreement page. For the three terms.
- Dusk grade (purple-pink multiply over Set A) for the two "धोका" shots.

## Colours
sky #8EC3DA → #F3E3B5 · road #555B63 · brick #C0503A · grass #5DA24B · paper white #F4F0E6 · ink #1B1B1B
owner (जमीनमालक) = ochre yellow #F0B43C · builder = blue #3F6FB5 · key word / ✗ / cost = red #DC2626 · gain / ✓ = green #16A34A · headings navy #1E3A8A
No orange glow, no gold cards, no navy background.

## Type
- Marathi: the repo's Devanagari heavy face from the theme (check `site/index.html` font stack), weight 800-900, no letter-spacing (lesson 3 Dec), two-line headings at line-height 1.45.
- Latin words and numbers (JDA, GST, ₹1.5 Cr, flat numbers 101-602): Poppins Black, capitals.
- Labels: paper-white torn chips, tilt 1 to 3 degrees, black text, key word red, gain green.

## Layout
- Top 8-15 %: one or two small chips (the fact of the shot).
- Middle: scene.
- 73-78 %: caption chip, 2-4 spoken words, one word red, changes with the voice. Stays above transitions.
- "उदाहरण" tag (small, top right) on every shot that shows the story's numbers.
- SRS Dwell logo plate top left, small (the reference has none; ours stays, safe zone).
- End: standard `cta.js` comment box + Follow flip, then the usual ivory outro card with `logo_gold.png`.

## Characters (code-drawn SVG, our own design)
- जमीनमालक: young man, short hair, mustard kurta-shirt, dark trousers.
- बिल्डर: white safety helmet, light blue shirt, navy waistcoat, file in hand.
- Not the reference's blue-check shirt / yellow helmet / red tie figures.
- Motion: blink, one hand gesture on their line, head turn. No walking.

## Animation (voice-synced only)
- Camera locked, 2D.
- Every element enters at its word cue minus 0.12 s; an action lasts its whole phrase (floors stack while "बारा फ्लॅट" is said, 5 flats turn yellow on "पाच", 7 turn blue on "सात").
- Enter styles rotated: pop (scale .8 → 1, 0.35 s), drop-with-tilt for chips, grow for bars, highlighter band wipe for agreement rows, stamp slam for "रजिस्टर".
- Transitions: flat paper sheet wipe, 0.3 s (diagonal ochre, stair-step white), or hard cut inside one set. No light-bar sweep, no door, no whip blur.
- Ambient: the reference has cars and birds moving all the time. Our rule (always-on-motion memory) says no ambient layer. Proposal: cars pass only at shot starts as part of the wipe (one car crossing = the transition), nothing loops. User decides at the frame check.

## Sound (repo `sfx/` only)
- `pop_ui` on chips and numbers · `paper_rustle` on every paper wipe and on the agreement page · `chime_rise` on "पाच फ्लॅट" (hook) and on the ₹ totals · `typing` under the three terms being written · `water_drop` for coins / भाडं · stamp: synthesized `stamp` from tools/audio.py (soft) · `whoosh_deep` only on the two big set changes (into the JDA card, into "आता हिशोब").
- No `impact_bass` (lesson 2 Dec). One soft sound only on the "पण ॲक्च्युअली" twist (lesson 1 Dec).
- Music bed: `audio.json {"bed": 0.07}`, own bed from the repo; none of the reference's audio.
- Voice: never sped up; only pause trim.

## Shot plan (about 20 shots of 3-4.5 s; final times from the voice cues)
| # | Set | On the words | Scene |
|---|-----|--------------|-------|
| 1 | A | दीड कोटींचा प्लॉट… एक रुपयाही घेतला नाही | empty plot, board "₹1.5 Cr", both people; chip "₹0" |
| 2 | A | त्याच जागेवर… पाच फ्लॅट | 6-floor building rises, 5 flats light up yellow |
| 3 | A dusk | मग बिल्डरने हा सौदा का केला? | builder alone, big "?" |
| 4 | A | दीड कोटी घ्या, आजच | cash bundle + speech bubble |
| 5 | B | किती फ्लॅट? बारा. कितीला? पन्नास लाख | 12 × ₹50 L built in steps |
| 6 | B | सहा कोटींचा माल… फक्त दीड कोटी? | tall bar ₹6 Cr vs short bar ₹1.5 Cr |
| 7 | C | जॉइंट डेव्हलपमेंट ॲग्रीमेंट, JDA | title + two photo cards: जमीन / पैसा + बांधकाम |
| 8 | A | बारापैकी पाच याचे, सात बिल्डरचे | 12 flats: 5 yellow, 7 blue, two tags |
| 9 | A | हे प्रमाण वाटाघाटीत ठरतं | the 5 / 7 tags slide like a scale; chip |
| 10 | A | बिल्डर तयार का?… मोजावे लागले नाहीत | ₹1.5 Cr bundle with ✗, builder's pocket |
| 11 | A dusk | खरा धोका… दोन मजले बांधून थांबला | 2 bare floors, scaffolding, stopped crane |
| 12 | A dusk | प्लॉटही अडकला, फ्लॅटही नाही | lock on the plot gate, greyed flats |
| 13 | D | करारात तीन गोष्टी / एक… नंबरसकट | page, row 1 highlighted, 5 number chips |
| 14 | D | दोन… दर महिन्याला भाडं | row 2, calendar + coins |
| 15 | A | तीन, करार रजिस्टर | sub-registrar office, stamp |
| 16 | D | याच्या वाट्यावर बिल्डरचं कर्ज नाही | row 3b, bank icon with ✗ over the yellow flats |
| 17 | B | आता हिशोब… अडीच कोटी | 5 × ₹50 L = ₹2.5 Cr, tag "आजच्या भावाने" |
| 18 | B | पण हे फुकट नाही: स्टॅम्प ड्युटी, GST, कॅपिटल गेन्स | three red cost chips drop one by one; completion certificate card |
| 19 | A | याने जमीन विकली नाही… तू किती कमावणार? | both at the plot, speech bubble with the question |
| 20 | A | रोख, की फ्लॅट? कमेंटमध्ये सांगा | two choice tiles, then cta.js comment box + Follow |
