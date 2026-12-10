# Chai tapri - theme and animation proposal (11 Dec 2026, for approval)

Frame: 1920x1080, 30 fps. Render with the shared engine: `VIEW=1920x1080` (render.py already supports it; used for the SRS Dwell YouTube videos).

Rule: same making METHOD as the reference (one place per cost head, maths on screen as it is spoken, exact-sum recap), but none of its identity: no chalkboard, no pastel cartoon street, no munim mascot, no bill printer, no weighing scale. Not the SRS Dwell navy + gold look either.

## Recommended look: "Kagaz cut-out"
- Everything looks cut from coloured paper and laid on a table, shot from the front: soft drop shadows between layers, slightly rough edges, visible paper grain. No outlines (the reference is all outlines), no photos, no 3D.
- Palette: warm cream paper background, chai brown, kulhad terracotta, steel grey (kettle, counter), flame orange, one cool accent: cardamom green for the owner's money. Red only for a loss.
- Type: big numbers in a heavy condensed sans (Anton / Bebas style); labels in Hind or Mukta, Roman-script Hinglish like the reference ("Doodh", "Gas", "Malik"), digits always Latin with the rupee sign. No handwriting font.
- All drawn in code (SVG/HTML layers in the engine): no image generation needed, so the series stays consistent and cheap.

## Our own running-total device: "the Rs 10 glass"
- A tall cutting-chai glass stays on the right third of the screen for the whole middle of the video. Full glass = Rs 10.00, with a paise scale on its side.
- At every stop a slice of chai drains out of the glass into a small labelled cup that joins a row along the bottom ("Doodh 2.80", "Gas 0.90" ...). The level in the glass is the running total; a counter above it reads what is left (10.00 -> 7.20 -> 6.00 -> 5.10 -> 4.60 -> 3.60 -> 2.85 -> 2.35).
- Reveal: the last green band at the bottom of the glass is the owner's Rs 2.35; the glass moves to the centre, the hook number "1,20,000" is struck through and "28,000" lands.
- Recap: the row of small cups along the bottom pours back, one per spoken line, and the glass fills to exactly 10.00 ("hisaab poora").
- "Ab wo sach": two bands lifted out of the glass side by side, milk 2.80 vs owner 2.35, then a 16-hour clock strip with Rs 59 per hour.
- This glass becomes the series device: any topic's unit (1 litre, 1 ride, 1 ticket) is a container that drains.

## Scenes (left two-thirds; one place per stop)
1. Hook: one paper cup, coin "10", cups multiply into a 400 grid, the grid folds into a note bundle "1,20,000 / mahina".
2. Suspects: three tags swing in (Doodh? Gas? Jagah?).
3. Tapri: cart, kettle, steam, office buildings behind; sky moves from dawn to night while a clock runs 5 am to 9 pm.
4. Doodh: milk pouches stack to 18, price tag 62, pour into the kettle.
5. Patti, cheeni: spoon, jar, ginger; weights 800 g and 3.25 kg.
6. Gas: red commercial cylinder, flame under the kettle, an 8-day calendar tears off.
7. Cup: paper-cup tower, one cup dropped into a bin.
8. Helper: wire carrier with six glasses walking to an office door; salary envelope.
9. Jagah: footpath spot outlined, rent slip; then a spilled cup, an "udhaar" notebook, a free cup.
10. Reveal, recap, sach: the glass takes the centre (see above).
11. Bad day: rain layers, shutters down, the 400 grid shrinks to 200, "120".
12. Real game: map pin jumps from the office lane to a station, crowd dots, "800 cup".
13. Tips: three paper tabs. Comment question card. End card with the account name (pending).

## Motion and sound
- Voice-synced only: each element enters 0.12 s before its spoken word; a new thing every 2-4 s inside a scene; scene holds 15-25 s; soft slide between places (paper layers pushing in), no hard cuts, no whip or punch.
- Numbers count to their value while the phrase is spoken; the glass level moves for the whole phrase.
- Sound from the shared `sfx/` library where it fits (pour, paper slide, pop, coin), plus a quiet continuous bed at reference level (-14 LUFS for a YouTube upload). The user should say what the reference's music and voice sound like; I cannot hear them.

## Alternative look (if the cut-out feels too soft): "Steel counter"
Top-down view of the tapri's steel counter; real-looking objects (glass, kettle, pouch, cylinder) as clean flat illustrations on brushed steel, numbers in white paint-marker style. Same glass device. Darker and more "street", but less friendly and harder to keep readable.

## Needed from the user
1. Approve the script figures (`script.md` fact table), then record the voice from `vo_text.txt`.
2. Cut-out look (recommended) or steel counter.
3. Account name, for the opening ident line, watermark and end card (the script has no ident line until then).
