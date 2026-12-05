# Reference: "India retail inflation 6.09%" explainer (Instagram reel, 48.2 s, 1080x1920, 60 fps) -> our theme **Documentary**
Analysed 28 Nov 2026. Frames: f/ (1 fps), sheet_0/1.jpg, hi/ + hi_sheet.jpg. Theme files: `reel_theme_documentary/site/` (index.html, doc.js, sample scenes.js).

## Look
- NO photos, NO people, NO glass cards, NO glow. Flat "paper" backgrounds with a soft centre light + fine grain. Only 4 papers: navy #0B1424, ivory #ECEADF, tan #CDB48C, pale blue #CBD3EA.
- A change of paper IS the cut: every new idea gets a new paper colour (about every 3-5 s).
- Thin dark-ink line drawings (3-4 px outline, flat pale fills): map of dots, thermometer, fence/limit, basket, onion small vs big, bank, lever, house, car, EMI slip, gold bar, calendar, newspaper, stack of papers, pendulum.
- Type: small UPPERCASE condensed label with a thin underline (top third), ONE big number per beat (serif red on paper / sans blue on blue), tiny spaced captions under objects.
- Accent colours: red #C8323C = bad / up / crossed, blue #2F5BEA = policy / neutral number, gold #E6CF8F = gold. Never more than one accent per beat.
- Lots of empty space: content sits in the upper-middle (y 500-1450), nothing else on screen.

## Motion
- Lines DRAW themselves (outline first, fill fades in), underline draws left to right, numbers count up, thermometer fills, line chart draws with a dot riding the tip.
- Objects land softly: paper rises with a small tilt, tag drops and swings on its string, calendar pops. Small object grows next to a small one for "price doubled".
- A blue ring "look here" cursor points at the key spot. Slow push-in (about 3 %) through every beat. No shakes, no flashes, no speed lines, no confetti.
- Sound: soft pen / paper / click, low riser under a rising value, one soft thud on the number.

## Structure of the reference
Hook stat on navy (thermometer crosses limit) -> what the limit is -> "crossed" -> newspaper with the number -> highest in 2 years (line) -> food basket + tag -> one item small vs big (+116 %) -> policy rate -> next meeting calendar -> what it means for you (EMI) -> second topic (gold: line, calendar + price tags, pendulum swing) -> "Finance updates / Follow".

## Rules for our reels in this theme
- Brand: small logo top-left inside the safe zone (ink colour on light paper, white on navy), our CTA at the end.
- One fact per paper, the number is the hero, label says what it is, caption says the unit / date / source.
- Helpers in doc.js: PAPER, LABEL, SUB, BIGNUM (o.cnt), ICON (house, building, bank, key, receipt, doc, coins, lock, up, down), TAG, CAL, NEWS, LINE, THERMO, RING, DOCLOGO. Add new icons to ICONS as simple SVG paths.
- Fonts: Poppins (labels, Marathi), serif stack Didot / Bodoni / Playfair for the big number. On Windows the serif falls back to Playfair Italic unless Playfair Display (regular/bold) is added to site/a.
