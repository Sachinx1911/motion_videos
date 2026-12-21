# look.md: reel_groundfloor_lift = kaka story format, NEW set (21 Dec 2026, draft for approval)
Base: reel_maintenance_kaka/look.md (Part A = reference breakdown, approved 21 Dec). Same system: one fixed flat-vector cutaway set, no cuts, props pop in on their spoken word, word-by-word caption card, step badges, "संदर्भ" pills, calm push-ins, sparse pops + chimes over a soft bed, plum end card.
What changes, so it looks like neither the kaka reel nor reel_dog_lift (glass lift on the left, 2 floors, sunset): a TALL 4-storey building with the lift shaft in the CENTRE, a MORNING sky, a teal frame instead of brick, new characters.

## 1. Palette "Society morning"
| Use | Hex |
|---|---|
| Sky (top → bottom), pale sun disc top-left, 3 soft clouds | #CFE7F3 → #FBEFD9 |
| Building frame (rounded, thick) | deep teal #2F6F73 |
| Upper-floor walls (floors 1-3, alternate) | cream #F6EBD9 / peach #F8DCC8 |
| Ground floor: काकूंचं घर (left) | butter yellow #FFF1C9 |
| Ground floor: सोसायटी ऑफिस (right) | mint #E2ECD8 |
| Lift shaft (glass) + rails | #DDE6EE, rails #7D8B99 |
| Lift car (the hero object) | gold #F2B33D, navy outline, small "LIFT" plate |
| Slabs | grey-lilac #8E8CA8 |
| Garden strip + tulsi pot | #8CC084, pot #C2703D |
| Road (cool grey) + white dashes | #6F6A73, #FFFFFF |
| Caption card, keyword colours, badges, pills, tags | same as kaka (card #FAFAF0 + navy #2B2340 outline + hard shadow; red #D7263D, blue #1F5FBF, green #1E8E4E; badge orange #F2A33A) |
| End card | same plum #26193F + ivory logo card (brand, standing rule) |
If you want the kaka sunset sky instead, it is one line (sky gradient); everything else stays.

## 2. Set (1080x1920, one fixed SVG)
- Caption card top y 120-330, "संदर्भ" pill y ~360 (as kaka).
- Building x 70-1010, y 430-1430. Floors 3, 2, 1: thin bands (~210 px each) with 2 windows per side; small neighbour silhouettes in some windows (used in the CTA). Ground floor: taller (y 1060-1430), the stage.
- Lift shaft: centre column x 470-610 through all 4 floors, glass with rails; the gold lift car rides up and down (slow ease, 1.2-1.6 s per floor), a soft "ding" when it stops.
- Ground floor left of the shaft = "काकूंचं घर" (pill purple #4B3B8F): armchair, newspaper, tea cup with steam, tulsi on the window sill, wall calendar.
- Ground floor right of the shaft = "सोसायटी ऑफिस" (pill green #1E7A4C): desk, file rack, notice board, a thick book "सहकार नियम".
- Roof: water tank + small SRS Dwell sign (logo_gold) + "C विंग" (kaka was B विंग).
- Garden strip with a gate at y 1430-1470, road below (dashes y ~1640).
- Point 2 only: a small 2-storey "D विंग" with NO lift slides in at the far right edge (camera pans a little right), then slides out.

## 3. Characters (own SVG, thick navy outline, flat fills, round heads; same family as kaka, new people)
- सावंत काकू (ground-floor member): about 60, grey hair bun, round glasses, green saree + maroon cardigan, holds the monthly bill. Expressions: angry (hook), smug (scissors), worried (point 3), relieved/smile (payoff, CTA). Arm: down / holding bill / pointing up at the lift.
- राणे साहेब (treasurer): 50s, moustache, light-blue half-sleeve shirt, pen in pocket, glasses. Expressions: calm, explaining (hand up, open book), smile. Stays at the office desk.
- Neighbours (floors 1-3): tiny simple silhouettes, appear only in the CTA (hands up "वरचा मजला").

## 4. Beats → props (times from site/cues.js, voice 69.4 s)
| Time | Line | On screen |
|---|---|---|
| 0-3.4 | मी कधी lift वापरतच नाही! | push-in on ground-left; काकू angry, speech bubble; gold car goes UP past her (ding at floor 3); "उदाहरण" tag |
| 3.4-9.3 | bill मधून lift चा खर्च कापला | bill paper (lines "मेंटेनन्स", "Lift ₹", "एकूण"), scissors snip on the Lift line, the strip falls; chips "महिना 1 → 2" |
| 9.3-15.2 | तिसऱ्या महिन्यात सगळी थकबाकी भरली. काय दाखवलं? | coins fly ground-left → office; wide shot; big "?" tile on the shaft; chime |
| 15.2-21.1 | भांडण? नाही. GB ठराव, सूट? सोय नाही | "भांडण" tag + red ✕; paper "GB ठराव: तळमजला सूट" + red ✕ |
| 21.1-23.4 | नियमाचं पान उघडलं | push-in on office; साहेब opens "सहकार नियम", page glows |
| 23.4-35.4 | पहिला मुद्दा: 106C-12, सगळ्या flats मध्ये समान, वापरा किंवा नका | badge 1; pill "संदर्भ: Rule 106C-12 · MCS Rules 2026"; wide; the shaft drops one equal coin stack into EVERY floor incl. ground ("समान" label); words दुरुस्ती / मेंटेनन्स / चालवण्याचा खर्च as 3 small chips on the shaft; "वापरा = नका" two icons with "=" |
| 35.4-43.3 | दुसरा मुद्दा: नवीन lift पण समान; lift नसलेली building नाही | badge 2; pill "संदर्भ: Rule 106C-12(1)(d)"; a new shiny car slides down the shaft with a price tag split into 4 equal parts; camera pans right: "D विंग" (no lift) slides in, grey tag "lift नाही = खर्च नाही" ✓, then back |
| 43.3-50.5 | तिसरा मुद्दा: कापलेला भाग = थकबाकी; 3 महिने = थकबाकीदार | badge 3; pill "संदर्भ: कलम 154B-1(11)"; the fallen Lift strip turns red "थकबाकी"; card "3 महिने" with 3 ✕; red "थकबाकीदार" tag by her door; काकू worried |
| 50.5-53.1 | पूर्ण bill भरलं | काकू at the office, full bill, coins + confetti, साहेब smiles; chime |
| 53.1-59.9 | खर्च जास्त? पैसे थांबवू नका; हिशोब लेखी मागा; GB त विचारा | "पैसे थांबवू नका" red tag; paper "हिशोब मागणी (लेखी)"; GB icon (chairs + raised hand) |
| 59.9-63.3 | पूर्ण building ची सोय, एका मजल्याची नाही | wide; all floors glow warm one by one bottom → top along the shaft; label "पूर्ण building ची सोय" |
| 63.3-69.4 | ग्राउंड फ्लोअर की वरचा मजला? पाठवा | comment box (engine/cta.js) with two choices "ग्राउंड फ्लोअर" / "वरचा मजला"; काकू hand up on ground, neighbours' hands up upstairs; share icon |
| 69.4-75.4 | end card | plum card, ivory logo card, Follow / Save / Share pills one by one, Follow click flip |

## 5. Camera, motion, captions
- Push-ins about 1.0 → 1.15 over 0.6 s, eased, then back to wide; pan right only for D विंग. No whip, no shake, no punch (calm motion rule).
- Lift car moves are the only "always-on" motion and only on the beats above (no idle ambient loop).
- Every prop enters at its spoken word minus 0.12 s and stays for its whole phrase; screen words = spoken words.
- Caption card word-by-word, keyword colours: red = थकबाकी, थकबाकीदार, भांडण, सूट; blue = नियम, 106C-12, 154B-1(11); green = समान, सोय, हिशोब.
- Safe area: nothing right of x 860 between y 880-1700 (D विंग tag kept left of 860; check site/index_safe.html before render).

## 6. Sound
- Same soft pluck bed as kaka (audio.json {"bed": 0.19}), target about -15 LUFS.
- SFX: pop_ui on props, paper_rustle on papers, ding (synth) when the car stops, a short click for the scissors, coins on payments, chime_magic on "?" and payoff. No whoosh, no bass hit.

## 7. Thumbnail
Angry काकू at the ground floor with the gold lift behind her; text "Lift वापरत नाही, मग पैसे का?" + small "Rule 106C-12"; same thumb.html layout family as kaka.
