# Ganne ka juice - look and animation (11 Dec 2026, for approval)

Frame: 1920x1080, 30 fps, shared engine with `VIEW=1920x1080` (same setup as `../reel_chai_tapri/` and `../reel_auto_rickshaw/`, see their HANDOVER.md).

## Look: "Kagaz cut-out", same family as videos 1 and 2
- Cut-paper layers on warm cream paper, soft drop shadows, paper grain, no outlines, no photos, no 3D. All art drawn in code.
- Not used (reference channel's identity): chalkboard, cartoon street, munim mascot, bill printer, weighing scale. Not the SRS Dwell navy + gold look either.
- Type as before: big numbers in the heavy condensed face (Impact with the code-drawn rupee sign), labels in Poppins, Roman-script Hinglish, Latin digits.
- Series constants kept: cream background, cardamom green = the owner's money only, red = loss only, watermark "Mr. Sachin Thombare" top-right, end card with the channel name.
- This video's own colours: cane yellow-olive, juice lime, summer-sun orange awning, ice blue, lemon yellow, mandi brown, machine steel, helper terracotta, footpath asphalt. Each cost head keeps its colour in its place and in its pieces of the stalk.

## This video's running-total device: the cane stalk
- One cane stalk lies along the bottom of the frame from the first stop to the tips. It has 20 poriyan (segments): 1 pori = Rs 1 of the glass. A small dark counter at its right end reads what is left of Rs 20.00.
- At every stop the crusher "bites" the left end while the phrase is spoken: the pieces for that stop (6, 1, 1, 1, 1.5, 2, 1, 0.5) change to the stop's colour, get a small label ("Ganna -6") and the counter rolls down (20.00 -> 14.00 -> 13.00 -> 11.00 -> 9.50 -> 7.50 -> 6.00).
- Reveal: the last 6 poriyan turn green ("juice wale ka"), "1,50,000" is struck through and "45,000" lands.
- Recap: the coloured pieces pulse one by one with the 9 spoken lines; the total counts up to exactly 20.00 ("Hisaab poora").
- Not the chai glass (vertical, drains) and not the auto meter (display + column): this one is horizontal and is cut, and it is the raw material itself.

## Places (above the stalk, one per stop)
1. Hook: a big glass of juice with ice and a "Rs 20" tag, x 250, = 5,000 / din, green bundle "1,50,000 / mahina?", summer sun.
2. Suspects: the thela with its crusher; three tags swing in (Ganne ki mandi? Barf? Machine ki tanki?).
3. Thela: Hyderabad road, sun and "40 C+", three customers, card "250 glass / din, 1 glass = 200 ml ras + barf".
4. Ganne ki mandi: truck loaded with cane, tied bundles; two price cards side by side, MILL Rs 365 (grey) and JUICE Rs 1,500 (brown) with "x 4" between; "1 kg -> 1/2 litre", "/ 250 = Rs 6".
5. Barf ka karkhana: ice-blue shed, slabs; one slab outside under the sun with a growing puddle ("aadhi dhoop mein pighli"); "50 kg = 250, / 250 = 1".
6. Swaad aur glass: two paper cards, lemons + ginger + mint ("1 nimbu = Rs 10" in red) and the paper glass; Re 1 each.
7. Machine: crusher close-up, three rollers turning, a cane going in, juice dripping; small petrol tank; cards "Petrol + oil 250" and "Machine 45,000 / 3 garmi = 125".
8. Helper: a helper peeling cane beside a bundle; "500 / din, / 250 = 2".
9. Jagah + nuksaan: footpath with a dashed yellow rectangle (the spot) under the cart; dried brown cane pieces for the loss.
10. Ab wo sach: 12 month tiles; March-June green with "45K", the rest grey "0"; then the money spreads into 12 equal "15K" tiles; "1,50,000" struck, "10x kam".
11. Bura din: storm sky, rain layers; 100 glass dots, first 92 grey ("sirf kharcha"), last 8 green; "bacha 75" in red.
12. Asli khel: rain, the machine under a blue tarpaulin ("8 mahine"); two cards "helper ke saath -115" (red) and "akela +385" (green); plate "Asli khel: mausam".
13. Tips: three numbered paper tabs. Comment card with the glass "Rs ?". End card with Like / Share / Subscribe and the channel name.

## Motion and sound
- Voice-synced only: each element enters 0.12 s before its spoken word (cue table check as in the earlier builds); something new every 2-4 s; scene holds 10-25 s; soft paper slide between places, no hard cuts, no whip or punch.
- In-scene action lasts its phrase: rollers turn and juice drips while the machine is spoken about, the ice puddle grows, the sun's rays rotate slowly at the thela, the counter rolls for the whole phrase.
- Sound from the shared `sfx/` library (pop_ui, paper_rustle, water_drop, chime_rise ...), quiet bed, final file at -14 LUFS like the earlier videos.

Storyboard: `out/storyboard_layout.html` (16 key frames, layout only) and `out/storyboard_layout.jpg`.
