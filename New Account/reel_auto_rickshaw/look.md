# Auto rickshaw - look and animation (11 Dec 2026, for approval)

Frame: 1920x1080, 30 fps, shared engine with `VIEW=1920x1080` (same setup as `../reel_chai_tapri/`, see its HANDOVER.md).

## Look: "Kagaz cut-out", same family as the chai video
- Cut-paper layers on warm cream paper, soft drop shadows, paper grain, no outlines, no photos, no 3D. All art drawn in code.
- Not used (reference channel's identity): chalkboard, cartoon street, munim mascot, bill printer, weighing scale. Not the SRS Dwell navy + gold look either.
- Type as in the chai video: big numbers in the heavy condensed face (Impact with the code-drawn rupee sign), labels in Poppins, Roman-script Hinglish, Latin digits.
- Series constants kept: cream background, cardamom green = the owner's/driver's money only, red = loss only, watermark "Mr. Sachin Thombare" top-right, end card with the channel name.
- This video's own colours: Delhi auto in bottle green with a yellow hood, asphalt grey road, CNG blue, bank terracotta, RTO steel grey, garage amber. Each cost head keeps its colour in its place, its band in the meter and its tab.

## This video's running-total device: the fare meter
- A paper-cut fare meter sits on the right third from the first stop to the reveal. Its display reads what is left of the day's Rs 1,800; under it a tall yellow column is the same money as a height.
- At every stop the display counts DOWN while the phrase is spoken (1,800 -> 1,225 -> 925 -> 900 -> 800), the top slice of the column fades into that stop's colour, and a paper tab with the cut ("CNG -575") lands in the bottom row.
- Reveal: the meter moves to the left, the last 800 turns green ("auto wale ka"), "45,000" is struck through and "20,000" lands.
- Recap: the tabs line up as one horizontal bar, one band per spoken line, and the total counts up to exactly 1,800 ("Hisaab poora").
- Bad day: the meter comes back at 900 and drops to 187. After the loan: the "Kist" band falls out of the column and the display reads 1,100.

## Places (left two-thirds, one per stop)
1. Hook: auto with a passenger on the road, meter chip "75", x 24, = 1,800 / din, green bundle "45,000 / mahina?".
2. Suspects: three tags swing in (CNG pump? Bank ki kist? Garage?).
3. Stand: Delhi auto stand board, two autos, buildings, 7 am -> 7 pm pill, fare card "30 pehle 1.5 km + 11 / km".
4. CNG pump: blue dispenser with a kg counter, a 165 km strip whose last 30 km are a red dashed "khaali" piece, "6.6 kg x 86.98 = 575".
5. Bank: bank front, loan card (2,80,000 / 55,000 / 2,25,000 / 12% / 3 saal), tilted "EMI 7,500" slip, "/ 25 din = 300".
6. Kaagaz: RTO counter with three papers (Bima 6,812, Permit, PUC), "7,500 / saal / 300 din = 25".
7. Garage: auto on a jack, tyre, oil can, spanners, "2,500 / mahina / 25 = 100".
8. Reveal, recap: the meter and the bar (above).
9. Ab wo sach: two cards side by side, MAALIK (800) and KIRAYEDAAR (825), each with its own subtraction line. No scale.
10. Bad day: rain layers over the road, 12 ride dots (first 9 grey = "sirf kharcha", last 3 green), "bacha 187" in red.
11. Real game 1: three year cards get ticked, the Kist tab falls away, 800 -> 1,100.
12. Real game 2: a paper map, green solid line out with a passenger (+11 / km), red dashed line back empty (-3.50 / km), speech tag "Udhar nahin jaunga", plate "Asli khel: wapsi ki sawaari".
13. Tips: three numbered paper tabs. Comment card. End card with Like / Share / Subscribe and the channel name.

## Motion and sound
- Voice-synced only: each element enters 0.12 s before its spoken word (checked by the cue table, as in the chai build); something new every 2-4 s; scene holds 12-25 s; soft paper slide between places, no hard cuts, no whip or punch.
- The auto drives in from the left at every place and its wheels turn while the phrase lasts; the meter digits roll for the whole phrase.
- Sound from the shared `sfx/` library (pop_ui, paper_rustle, chime_rise ...), quiet bed, final file at -14 LUFS like the chai video.

Storyboard: `out/storyboard_layout.html` (15 key frames, layout only) and `out/storyboard_layout.jpg`.
