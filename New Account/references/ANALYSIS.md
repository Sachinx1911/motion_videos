# Reference analysis - "Hisab Kaisa?" (@Hisab.Kaisa), 11 Dec 2026

Two references from the user: `ref_jcb.mp4` (1 ghanta JCB) and `ref_truck.mp4` (Delhi-Mumbai truck trip). The mp4 files are local only (gitignored).

Files here: `transcript_jcb.txt`, `transcript_truck.txt` (timed lines), `words_jcb.json`, `words_truck.json` (word timings, Whisper large-v3-turbo, lang=hi), `sheet_<name>_1..3.jpg` (one frame every 3 s, 5 columns x 8 rows, read left to right; frame n = (n-1) x 3 s).

Limits, said plainly:
- I cannot hear audio. Sound notes come from loudness numbers and a spectrogram; music genre, voice gender and tone are NOT known. The user should confirm these by ear.
- Whisper Hindi spelling is rough (धाई = ढाई, लाग = लाख, जेसी भी = JCB) and it dropped a few number words; numbers below are cross-checked against the on-screen text in the sheets.
- The source numbers are the reference channel's own estimates; not verified by us.

## 0. First finding: these are not reels
| | JCB | Truck |
|---|---|---|
| Frame | 1920x1080 (16:9), 30 fps | same |
| Length | 4 min 36 s (276 s) | 5 min 19 s (319 s) |
| Words (Whisper) | ~644 | ~654 (a few dropped) |
| Pace | ~2.3 words/s | ~2.1 words/s |
| Hard cuts (scene detect > 0.25) | 4 | 3 |
| Pauses > 0.35 s | 1 | 2 |
| Loudness | -14.1 LUFS, LRA 2.5 | -14.1 LUFS, LRA 5.2 |

Both are long YouTube-style landscape videos. A 9:16 reel in this format needs a cut-down script (see section 5).

## 1. Script anatomy

### JCB (276 s)
| Time | Beat | What is said (short) |
|---|---|---|
| 0-11 | Headline maths | 1 JCB, 1 ghanta Rs 1,200, 8 ghante = 9,600 roz, mahine ka ~2.5 lakh |
| 11-20 | Doubt question | "toh malik mahine ke dhai lakh kama raha hoga? ya ye paisa kahin aur ja raha hai - petrol pump, bank ya operator ki jeb mein?" |
| 20-32 | Promise + open loop | "aaj ek ghante ki JCB ke peeche chalkar poora hisaab kholte hain, aur aakhir mein wo sach jo ... aapki soch badal dega" |
| 33-48 | Channel ident + disclaimer | "aap dekh rahe hain Hisab Kaisa ..."; rates differ by city; prices from listings, reports, company figures; "beech ka hisaab ek andaza hai" |
| 48-78 | Part 1 Plot pe JCB | Lucknow plot, backhoe loader, new machine 30-32 lakh, Rs 1,200/hr with diesel + operator; without diesel 500-900 |
| 78-99 | Part 2 Petrol pump | 6-8 L/hr, take 7 L x Rs 95.71 = 670. "aadhe se zyada seedha tanki mein" |
| 99-128 | Part 3 Bank | 31 lakh, 20% down, loan 24.8 lakh, 12%, 5 yr, EMI ~55,000 "machine chale ya na chale"; 200 hr/month -> 275/hr |
| 128-146 | Part 4 Operator | ~24,000/month with food, sleeps at site; 120/hr |
| 146-162 | Part 5 Mistri aur bima | service/oil/grease/teeth 8,000 -> 40/hr; insurance + road tax 4,600 -> 23/hr |
| 162-176 | Part 6 Malik = REVEAL | "1,200 mein se sirf 72"; 14,400/month. "dhai lakh nahin, 14 hazaar" |
| 176-192 | Bill recap | "ab dekhiye kiska kitna": 670 + 275 + 120 + 40 + 23 + 72 = 1,200. "hisaab barabar" |
| 192-205 | "Ab wo sach" (loop paid off) | operator 120/hr vs owner 72/hr: "jo chalata hai wo malik se zyada kama raha hai" |
| 205-222 | Bad month | rain, 150 hours: owner loses ~10,000, operator's salary still full; needs ~21 full days just for the EMI |
| 222-239 | Long game | after 5 years loan ends: 347/hr, ~70,000/month. "asli khel machine nahin, roz kaam milna aur 5 saal ka sabr" |
| 239-251 | Viewer utility | 3 questions before you call a JCB (diesel included? hour meter? transport extra?) |
| 251-256 | Comment question | "aapke shehar mein JCB ka ek ghanta kitne ka hai?" |
| 256-276 | CTA + sign-off | like, send to the friend who dreams of buying a JCB, subscribe; tagline "dikhta kuch aur, kamata kuch aur" |

### Truck (319 s)
Same skeleton, one more cost stop:
| Time | Beat |
|---|---|
| 0-10 | Delhi-Mumbai 1,400 km, bhaada 80,000, 3-4 days, 6 trips = ~5 lakh/month |
| 10-36 | Doubt question ("ya ye paisa raste mein hi bat jata hai - pump, toll, bank, driver?") + promise + "aakhir mein wo sach" |
| 36-53 | Ident + disclaimer |
| 53-73 | Part 1 Transport nagar: 25 ton, 12-wheel truck, new ~45 lakh, 80,000 = ~57/km |
| 73-99 | Part 2 Petrol pump: 4 km/L, 350 L x 95.20 = 33,320, "bhaade ka lagbhag aadha" |
| 99-115 | Part 3 Toll plaza: ~9.5/km, 13,300, FASTag |
| 115-138 | Part 4 Bank: loan 36 lakh, 10.5%, 5 yr, EMI ~77,400 "truck chale ya khada rahe" -> 12,900/trip |
| 138-159 | Part 5 Driver aur khalasi: 30,000 + 15,000; 5 nights a week at dhabas -> 7,500/trip |
| 159-186 | Part 6 Chhote kharche: tyre + service 2,450, broker 2,400, insurance + permit 900, and "ek kharcha jo kisi bill mein nahin" - road bribes 1,250/trip (cites a SaveLIFE Foundation study on screen) |
| 186-200 | Part 7 Malik = REVEAL: 5,980 of 80,000; 36,000/month. "5 lakh nahin, 36 hazaar" |
| 200-233 | Bill recap, 9 lines, total 80,000, "hisaab barabar" |
| 233-256 | "Ab wo sach": diesel tax ~29/L x 350 = 10,150 + toll 13,300 = government 23,450 vs owner 5,980: "sarkar ko malik se 4 guna" |
| 256-283 | Real fear: empty return costs ~65,000 = profit of 11 loaded trips gone; "asli khel: pahiye kabhi khaali na ghoomein" |
| 283-296 | Viewer utility: find a return-load truck, fix the rate per trip not per km |
| 296-319 | Comment question + CTA + same tagline |

### Why the hook works
1. It starts with arithmetic the viewer can do in their head: small unit price -> per day -> per month, ending on a big, enviable number (2.4 lakh, 4.8 lakh). No greeting, the asset is named in the first two words.
2. Then the viewer's own assumption is said aloud and doubted in one sentence ("toh malik itna kama raha hoga? ya ye paisa kahin aur ja raha hai?"), with the suspects named (pump, bank, operator). That list is also the table of contents.
3. Two open loops in the first 30 s: (a) what is left for the owner, (b) "aakhir mein wo sach jo aapki soch badal dega". Loop (a) closes at about 60% of the video, loop (b) right after the recap, so the viewer stays past the reveal.
4. The reveal is said as a contrast with the hook number: "dhai lakh nahin, 14 hazaar".
5. After the reveal the video keeps paying: a second surprise (operator earns more than owner / government earns 4x), a risk (bad month, empty return), the long game, then something useful for the viewer. Nothing after the reveal is filler.

### Language and numbers
- Plain spoken Hindi with everyday English nouns (EMI, loan, down payment, operator, service, trip, toll, broker, commission, study, comment, subscribe). No formal Hindi.
- Very short sentences, often no verb: "Part 3. Bank. 31 lakh ki machine. 20% down payment." Typically 3-9 words; a verb-less list builds speed.
- Each cost stop has the same 3 steps: the monthly or trip fact -> divide to the unit (per hour / per trip) -> one human line ("machine ke paas hi sona", "kisi bill mein nahin likha jata").
- Numbers: one specific place and one exact price ("Lucknow mein diesel aaj 95 rupaye 71 paise") give credibility; everything else is rounded and hedged with "lagbhag" / "maan lo". Ranges are stated, then one value is picked ("6-8 litre, maan lo 7").
- The split always adds up exactly to the headline number, and the script says so ("kul 1,200. hisaab barabar").
- Honesty line early: rates differ by city, mid-figures are an estimate. This protects the channel and fits our "fact-check before voice" rule.
- Recurring fixed lines (the series' furniture): "aap dekh rahe hain Hisab Kaisa", "Part N", "ab jo bacha wo malik ka", "ab dekhiye kiska kitna", "hisaab barabar", "ab wo sach", "X ka asli khel ...", "agli baar ... toh ...", "aapke shehar mein ... kitna hai?", "dikhta kuch aur, kamata kuch aur".

## 2. Shared template (reusable beat list)
Share of running time, with the seconds for a 4.5-5 min video:
| # | Beat | Share | 4.5-5 min |
|---|---|---|---|
| 1 | Headline maths: unit price -> day -> month | 4% | 0-11 s |
| 2 | Doubt question naming the suspects | 3% | 11-20 s |
| 3 | Promise + "aakhir mein wo sach" loop | 4% | 20-33 s |
| 4 | Channel ident + estimate disclaimer | 5% | 33-50 s |
| 5 | Part 1: the scene and the asset (who hires it, what it costs new, the rate) | 9% | 50-78 s |
| 6 | Parts 2-6: one place per cost head, biggest cut first; each ends with "per unit" and the running bar | 33% | 78-185 s |
| 7 | Part "Malik": what is left, per unit and per month, contrast with the hook | 5% | 185-200 s |
| 8 | Bill recap, line by line, total = headline | 7-10% | 200-230 s |
| 9 | "Ab wo sach": one comparison on a weighing scale | 5-7% | 230-255 s |
| 10 | Risk / bad month, then the long game: "asli khel ..." | 10% | 255-283 s |
| 11 | 2-3 tips for the viewer | 4% | 283-296 s |
| 12 | Comment question | 2% | 296-300 s |
| 13 | Like / send to the friend who dreams of buying one / subscribe / tagline | 6% | 300-319 s |

## 3. Visual method
- Style: flat 2D vector cartoon, thick dark outlines, flat fills, no gradients or photos, side-on "street diorama" view (like a children's picture book of an Indian town). Almost certainly built as code/vector animation, one layered scene per place.
- Palette: sky blue + white clouds, pastel building row (pink, cream, mint), grey road with yellow dashes, brown earth; asset in saturated yellow (JCB) or red-orange-green (truck); dark green chalkboard with wooden frame; brand green (end card) + amber accents; red only for the "bad" numbers (EMI stamp, owner's amount, minus).
- Type: chalk-style handwriting on the boards (white, key numbers in amber/yellow); a heavy rounded sans (looks like Poppins Black) for part titles, the big reveal number and black caption bars; a typewriter/mono look on the fuel-pump display. All on-screen text is Roman-script Hinglish, never Devanagari.
- Recurring props (the system):
  1. Chalkboard, top-left: the maths is written line by line as it is spoken ("1 ghanta = Rs 1,200 / x 8 ghante = Rs 9,600 / din / = Rs 2.4 lakh / mahina?").
  2. Small paper tags that pop in for facts and suspects ("PETROL PUMP?", "BANK?", "Naya machine Rs 30-32 lakh").
  3. Part title card: dark plate with red border, "PART 2 / Petrol pump", centre, over the new scene.
  4. One location per cost head: plot/transport nagar -> petrol pump (litre + rupee meter counts up live) -> toll plaza (barrier, FASTag tag) -> bank (cream "LOAN KA HISAAB" board + tilted red "EMI = Rs 55,000" stamp) -> worker scene (operator at site, day turns to night; driver at a highway dhaba at night) -> garage wall (tools, tyres, oil drums).
  5. Running bar after a cost stop: red part "diesel 56%" inside a white bar labelled with the headline amount.
  6. Reveal: scene fades pale, huge red number counts DOWN from the headline (716 ... 72) with "mein se malik ka", then a black pill "Rs 2,40,000 -> Rs 14,400 / mahina" with the first number struck through.
  7. "HISAB KAISA? - BILL PRINTER": a receipt prints downward line by line, owner's line highlighted yellow, bold total.
  8. Weighing scale with coins and two paper labels (OPERATOR vs MALIK, SARKAR vs MALIK), black caption with the verdict.
  9. Mood change for risk: rain + dark sky (JCB), dusk sky + empty truck (truck); board lists the bad-month maths in red.
  10. Mascot: an old munim/shopkeeper (white cap, glasses, moustache, green waistcoat, red bahi-khata ledger, pencil behind the ear). Appears at the ident, the reveal, the bill and the tips; reacts (surprised mouth at the reveal).
  11. Ending: checklist board (3 ticks), "AAPKI BAARI" board with the comment question, LIKE / SHARE / SUBSCRIBE buttons appear one by one, green end card with round mascot logo + tagline.
  12. Watermark pill "@Hisab.Kaisa" bottom-right all the time.
- Camera and rhythm: almost no hard cuts (3-4 in 5 minutes). Each scene holds 15-30 s; change comes from inside the scene: slow sideways pan of the street, the asset working (bucket digging, truck rolling, barrier lifting), counters running, a new chalk line or tag every 2-4 s. Scene changes are soft (slide/fade with the part card on top).
- Captions: no word-by-word subtitles. The screen text is the numbers and labels only, in sync with the voice.
- No real photos, no 3D, no stock footage.

## 4. Sound (measured, not heard)
- Integrated loudness -14.1 LUFS on both (YouTube level), true peak near 0 dB. Loudness range is small (2.5 and 5.2 LU): voice-led mix, evenly compressed.
- Only 1-2 gaps longer than 0.35 s in 5 minutes: the voice hardly pauses, and the spectrogram shows low-frequency energy all the way through, so there is very probably a continuous quiet music bed under the voice.
- Audio is band-limited at about 16 kHz (AAC from Instagram); individual effects (chalk, pop, printer, coin) cannot be confirmed from the picture. They are likely, given the chalk writing, pump counter and printer, but that is my guess.
- Voice: one narrator, steady ~2.1-2.3 words/s, no character voices. Gender, age, human or AI voice: unknown to me.

## 5. What we take, and what we do not
Take (format): the hook maths, the doubt question, two open loops, one place per cost head, per-unit division, exact-sum bill, a second surprise after the reveal, risk + long game, viewer tips, comment question, a fixed tagline, the honesty line.
Do not copy: the channel name, the munim mascot, the chalkboard + pastel street look, the tagline wording, the "bill printer" naming. The new account needs its own name, its own recurring device for the running total and its own look (proposed after the user picks a topic). Not the SRS Dwell look either.

For a 9:16 reel (60-90 s, ~150-200 words) the same skeleton compresses to: hook maths (0-6 s) -> doubt + loop (6-12) -> 4-5 cost stops at 6-8 s each (12-50) -> owner's share (50-58) -> one "sach" comparison (58-70) -> one tip + comment question (70-80). Ident, disclaimer line (as small on-screen text), bill recap and long game are cut or merged. Whether to make reels, long videos, or both is an open question for the user.
