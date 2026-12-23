# look.md: reel_redev_two_flats_hi = "Flat Mart" (PROPOSED 23 Dec 2026, waiting for the user's OK)
Preview: site/look_preview2.html, out/look_preview2.jpg (4 real three.js frames: hook, extra area, the case, checklist).
Rejected first: "Twin Plan" (flat 2D floor plans on the house page), user 23 Dec: "ase nako, thod unique banav, jara dusara velaga".

## Idea
The hook is a shop offer ("pay for one, take two"), so the reel happens on a supermarket shelf. Flats are boxed products with a furnished room behind the window; the extra area is a tin with its own ₹ tag; in the Pune case the second box is gone from the shelf; the 4 checks print on a bill. Real 3D (three.js), one camera that moves along the shelf.

## Palette (new, add to COLOR_COMBOS as "Flat Mart" once approved)
| Use | Hex |
|---|---|
| Store wall | #FFCF2B yellow |
| Flat 1 box, shelf edge, bill machine | #0E9F5B / #0B7A44 green |
| Flat 2 box | #F26B1D orange |
| Shelf, tags, text chips | #FFFFFF |
| Text, tin | #17301F deep green-black |
| Warning only (आरोप, उलटा पड़ा, खारिज) | #D6202A |

## Beats on the shelf
Hook: twin pack with the band + burst sticker. "स्कैम?": hand tag flips. V1: old small box -> bigger box -> tin joins -> becomes two small boxes. Case: ₹32 लाख / 280 sq ft tags, box 2 slides off, dashed outline + "आरोप"; MahaRERA official logo at the counter, "खारिज". Why: rehab box outside the RERA line, empty proof slot. 4 checks: bill prints line by line. Risk: shutter comes half down, both boxes grey. Recap: both boxes with a paper seal. CTA: "1" big box or "2" small boxes, standard engine/cta.js + ivory logo card.

## Motion
Calm camera glides (no whip / punch), boxes slide on the shelf, tags swing once, bill prints for the whole phrase. Every element at its cue minus 0.12 s; one caption at a time. Music bed 0.07, small shop sounds only on visible actions (scanner beep, paper print).

## Rules for this reel
"आरोप" tag stays while the missing flat is shown; no names of the family or builder; extra area always carries ₹; never show that a registered agreement guarantees RERA cover; no real shop brand or its look.
Technical: site/three.min.js r149, ColorManagement on; before the full build check that tools/render.py captures WebGL and how long a frame takes.
