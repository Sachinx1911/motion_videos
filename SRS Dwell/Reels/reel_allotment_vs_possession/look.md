# look.md: reel_allotment_vs_possession = own SRS look + a mix of the reference (user, 21 Dec 2026: "Own SRS look", then "referance sathi ha look pan ghe, thoda mix kel tar chalel, tuzya manane")
Base = our house page. Taken from the reference (References/ref_allotment_possession): the sticker style, numbered badges, two-tone heading and word-highlight caption (see "Mix" below). NOT taken: the blue background (user: "blue background nako"), its art, "Prakash", its brand line. Draft: the final look is approved at step 4 with 3-4 real frames next to an accepted reel (lesson 13 Dec).

## Theme in one line: "Paper trail"
House page (white #F6F5F1 + dot grid, logo plate + section chip, as reel_redev_pmc / reel_ready_vs_uc_part2) with ONE hero idea: a path of 4 papers that builds across the reel, Allotment → Agreement → OC → Possession → key. Each beat zooms into one paper; the recap pulls back to show the whole path.
Different from the last 3 reels (kaka, dog_lift, groundfloor_lift: cartoon cutaway building sets): no building set; documents and one small character only.

## Mix: what comes from the reference
- Sticker style: every object (letters, seal, phone, key, calendar, अमित) has a thick white outline (8 px) with a thin dark rim outside it (2 px #27272A) so the sticker edge reads on our light page, plus a soft drop shadow, flat colours, like the reference stickers.
- Grid: the page keeps our dot grid, plus a very faint blue drafting grid (#1E3A8A at 6%) as a small nod to the reference's blueprint, never a blue background.
- Numbered badges: round gold badges 1 / 2 / 3 on each check (Allotment, Possession, the risk), as in the reference.
- Heading at the top: two lines, line 1 dark #27272A, line 2 in deep gold #A9790E (reference: white + yellow; plain #C9A227 is too light on the white page), builds on the spoken words, Mukta ExtraBold, line-height 1.45.
- Caption at y ~1610: 2-3 words, the spoken word turns deep gold #A9790E (reference karaoke style).
- Old beat dims to ~30% for a moment before the next one comes in (reference transition), instead of a hard cut.

## Palette
| Use | Hex |
|---|---|
| Page / dots | #F6F5F1 / #D9D4C7 |
| Card | white, champagne border #A8977F |
| Allotment letter header | navy #1E3A8A |
| Agreement for sale header | teal #2F6F73 |
| OC seal | gold #C9A227 ring, navy text |
| Possession letter header | green #16A34A |
| Warning / "करार नाही" / risk | red #DC2626, white text |
| Text | #27272A |

## Elements (all drawn in code, no photos)
- अमित: small flat SVG figure with a name tag, bottom left, only in the hook, the two "अमितने तपासलं" moments and the recap. Gentle sway, no bounce.
- Phone call card in the hook ("Builder calling"), the key, a "SIGN" pen line on the possession letter.
- Allotment letter card: rows tick in on their spoken words (महारेरा नंबर, फ्लॅट नंबर, मजला, कार्पेट एरिया, किंमत, पार्किंग); red pill "करार नाही" on its word.
- 10% bar: fill stops at a red line marked "नोंदणीकृत करार".
- OC: official-looking round gold seal (no real logo of any body), label "महापालिका / नियोजन प्राधिकरण", builder tag with ✗.
- Part OC: a simple tower outline where only some floors get the OC tick; अमित's wing + floor highlighted.
- Carpet area meter going down → ₹ refund arrow with "+ व्याज".
- Calendar on the possession date → 5-year bar; written snag list card.
- Risk: OC date → 2-month timer; maintenance meter keeps running.
- Recap: the 4 papers in a row, then the key.
- End: standard engine/cta.js comment box (chips हो / नाही) + Follow flip, ivory card + logo_gold.png.

## Motion and sound (calm rules)
- Every element on its spoken word (cue minus 0.1-0.15 s), action lasts its whole phrase; on-screen words = spoken words.
- Soft fade-rise 0.6 s entrances, rotate slideL / scaleIn / soft / slideR; soft cross-fade between beats; no light-bar sweep, no door, no whip, no punch.
- Marathi headings line-height 1.45, no letter-spacing on Devanagari.
- Sound: pop_ui only on visible pops; one soft sound on the twist; no impact_bass; bed 0.12 (audio.json).
- Safe area: nothing right of x 860 between y 880-1700; captions about y 1610.
