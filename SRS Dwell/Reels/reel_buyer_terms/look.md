# look.md: reel_buyer_terms = house page + "Cheat sheet board" (APPROVED by the user 23 Dec 2026, with storyboard v1)
Base = our house page (white #F6F5F1 + dot grid, logo plate top-left, section chip, white cards with champagne border; lesson 13 Dec: a new look starts from the house page). Idea taken from References/ref_33_terms: a numbered grid that fills term by term, the current term in yellow. NOT taken: the presenter (user, 23 Dec 2026: no model), the photo set, document photos, the fixed English title.

## Theme in one line: "Cheat sheet board"
The top half is a 3 x 4 board of numbered empty slots (one row per group: बुकिंगआधी / पैसे / चावी). Each term drops into its slot on its spoken number; the newest slot is sunflower yellow, older ones take the row colour. The lower half is one meaning card per term with a small drawn prop that acts on the meaning words. The board is the progress bar; by the end it is the cheat sheet, and the CTA turns it into a 30-slot PDF page (12 filled + 18 locked).
Different from the last 3 reels (maintenance_kaka, groundfloor_lift, society_accounts: cartoon building sets with characters; allotment_vs_possession: paper path): no set, no characters, a board + cards + props.

## Colours: COLOR_COMBOS #18 "Three Lanes" (new)
| Use | Hex |
|---|---|
| Page / dots | #F6F5F1 / #D9D4C7 |
| Row 1 बुकिंगआधी (terms 1-4) | cobalt #2B59C3 |
| Row 2 पैसे (terms 5-8) | green #1F9D55 |
| Row 3 चावी (terms 9-12) | brass #B7791F |
| Current slot / highlight | sunflower #FFD43B, ink text |
| Text / outlines | ink #14213D |
| Warning only (नोटीस, ✗, नाही) | red #DC2626, white text |
| Cards | white, champagne border #A8977F |

## Layout (1080 x 1920)
- y 70-150: logo plate (left) + section chip (right: "बुकिंगआधी · 1-4", "पैसे · 5-8", "चावी · 9-12").
- y 200-770: the board. Row tab (90 px, row colour, Marathi label) + 4 slots 214 x 140; empty slot = dashed outline + grey number.
- y 860-1500: meaning card (x 60-840, inside the right-side safe rule): number badge + term name (row colour, Mukta 800), the drawn prop (760 x 330), the meaning line (spoken words, each word turns ink-dark on its spoken time).
- y ~1610: caption only for the hook, the two loops and the CTA (word-highlight). Nothing below y 1700.
- Link-back chip "पेजवर पूर्ण reel ▶" (small, grey) under the card for terms with an older reel: 2, 4, 7, 8, 9, 10, 11.

## Props (all SVG in code, flat, ink outline 5 px, no photos)
1 phone search → "Registered ✓" + official MahaRERA logo file · 2 floor plan, inner floor lights up, walls and balcony stay grey · 3 same plan + stairs, lift, lobby blocks join with "+ वाटा", price tag snaps to the carpet part · 4 building with crane + permission paper "CC ✓" · Loop1 slot 8 with "?" and a red नोटीस envelope to खरेदीदार · 5 10% bar stopping at the "रजिस्टर्ड करार" line · 6 stamp paper + ₹ coin to सरकार · 7 two bars: करार (lower) vs रेडी रेकनर (higher), duty arrow goes to the higher · 8 ₹50 लाख tag, 1% chip cut off by the buyer · Loop2 key in a hand, land under the building still tagged "बिल्डर" · 9 one-page सूची II card + red pill "मालकीचा पुरावा नाही" · 10 finished building + gold OC seal, key waits for the seal · 11 possession letter + key handed over · 12 land + building tag flips बिल्डर → सोसायटी, then a path "डीम्ड कन्व्हेयन्स".

## Motion and sound (calm rules)
- Every element on its spoken word (cue minus 0.1-0.15 s); an action lasts its whole phrase; on-screen words = spoken words.
- Section transition: "grid flip" (new, not used in the last 3 reels): at each group start the next row's empty slots flip from grey to the row colour outline one after another; between terms the card does a soft cross-fade (0.5 s), the prop enters with a soft fade-rise 0.6 s.
- Camera: gentle push-in on the card (about 3%), a slow pull-back to the full board on "आता पैसे" and on the CTA. No whip, no punch, no light-bar sweep, no door.
- Sound: pop_ui on each slot fill, one soft sound on each loop, bed 0.1 (audio.json); no impact_bass.
- Marathi headings line-height 1.45, no letter-spacing on Devanagari.
- End: PDF cover card (30 slots) → standard engine/cta.js comment box typing "शब्द" + Follow flip → ivory card + logo_gold.png.
