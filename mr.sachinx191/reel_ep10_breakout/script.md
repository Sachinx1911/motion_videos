# Ep 10: खरा की खोटा Breakout? (Day 10 of 20) 2 Jan 2027: script OK (user, 2 Jan 2027), voice in, storyboard OK (user, 2 Jan 2027), animation + sound made, waiting for the user's review

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea (proposal, decided at the storyboard) = THE FOLDED STRIP: the bottom of the chart sheet is folded up, so at first only the price is seen. The fold opens and the volume bars appear under the candles. The same price chart comes twice; only the bars at the bottom differ. Earlier days: day 1 chocolate bar, ep02 chain, ep03 left / right page, ep04 one big candle, ep05 two sheets + dial, ep06 mountain trail, ep07 house, ep08 tug of war, ep09 cover test. Tone: informal "तुम्ही", calm, teacher with a pencil.

Wording (user, 25 Dec 2026): technical words are the main words (breakout, resistance, volume, false breakout, buyers). Each word gets its meaning at most once. No talking price character.

## ElevenLabs
```
[curious] भाव रेझिस्टन्स तोडून वर गेला. दोनच दिवसांत, परत खाली. ब्रेकआउट खोटा निघाला. आधी काही इशारा होता का?
[confident] होता. चार्टच्या तळाशी.
समजा, शेअर बरेच दिवस शंभर ते एकशे वीसमध्ये फिरतोय. मग एक दिवस बंद झाला, एकशे चोवीसला. रेझिस्टन्सच्या वर. हा ब्रेकआउट.
आता खालचे बार बघा. दिवसभरात किती शेअर्सचा व्यवहार झाला, तो व्हॉल्यूम. एकानं शंभर शेअर्स विकले, दुसऱ्यानं घेतले. व्हॉल्यूम दोनशे? नाही, शंभरच.
समजा, दहा दिवसांची सरासरी, वीस हजार. ब्रेकआउटच्या दिवशी, पन्नास हजार? सहभाग मोठा. ब्रेकआउटला बळ मिळतं.
आणि सुरुवातीचा ब्रेकआउट? फक्त बारा हजार. भाव वर, पण सहभाग कमी. नवे बायर्स आले नाहीत, तर भाव परत खाली येऊ शकतो. हा फॉल्स ब्रेकआउट.
[slowly] मग व्हॉल्यूम मोठा, म्हणजे ब्रेकआउट खराच? नाही. तोही फसू शकतो. म्हणून व्हॉल्यूम बघा, आणि पुढच्या कॅन्डल्सही.
हा सल्ला नाही, फक्त माहिती.
[playful] आता सांगा. सरासरी व्हॉल्यूम, तीस हजार. ब्रेकआउटच्या दिवशी, अठरा हजार. व्हॉल्यूमची साथ आहे, की नाही? कमेंटमध्ये लिहा.
वीस दिवसांच्या सिरीजचा आज दहावा दिवस. पहिल्या दिवसापासून बघा, आणि पुढच्या भागासाठी फॉलो करा.
```

## Length
Words: 152 (counted), 2473 bytes without tags. Same voice after the pause trim: ep08 2503 bytes = 70.5 s, ep09 2587 = 70.9 s, so this block is about 69 s of voice + 3 s end card = about 72 s. The plan asks for 50-60 s; Studio QC range is 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs Bunty (PVC, stability 50, similarity 75, v4), file of 2 Jan 2027. Raw 72.4 s, pause trim `vo_t.wav` 61.4 s, so the reel is about 64.4 s with the end card (the estimate above was too high).
- Whisper ran on the GPU on ~10 s pieces. Numbers checked again on short cuts: 120, 124, 200, 100, 20, 50, 12, 30, 18 thousand. "पन्नास हजार" was written as 15,000 in the long piece, but the short Marathi cut gives "पनना सजार" = पन्नास हजार.
- Words after a pause are snapped to the real sound start (block at the end of `site/cues.js`).

## HOLD check
1. H, hook question in the viewer's mind: "भाव वर गेला होता, मग परत खाली का आला, आणि ते आधी दिसलं असतं का?"
2. O, the one big thing: "होता. चार्टच्या तळाशी." (about second 8-9) says there was a sign and where, not what it was. Stays open until "आणि सुरुवातीचा ब्रेकआउट? फक्त बारा हजार."
3. L, real situation before the rule: a share stuck between 100 and 120 for many days closes at 124; only then the word breakout. Re-hooks: "आता खालचे बार बघा" / "आणि सुरुवातीचा ब्रेकआउट?" / "मग व्हॉल्यूम मोठा, म्हणजे ब्रेकआउट खराच?". Wow line: 100 sold + 100 bought = volume 100, not 200.
4. D, payoff: Value 3 goes back to the hook chart: 12,000 against an average of 20,000, low participation, no new buyers, price comes back. What to do = what to look at (volume and the next candles), never buy or sell.

## Open loops
| Opened | Closed by |
|---|---|
| "आधी काही इशारा होता का?" | "फक्त बारा हजार. भाव वर, पण सहभाग कमी" |
| "व्हॉल्यूम दोनशे?" | "नाही, शंभरच" |
| "ब्रेकआउट खराच?" | "नाही. तोही फसू शकतो" |
| Quiz | left open on purpose for the comments; the answer is never on screen or in the caption |

## End card
DAY 10/20 · खरा की खोटा Breakout? · @mr.sachinx191 chip + Follow · COMMENT: साथ आहे की नाही? · उद्या: Indicator भविष्य सांगतो का? · small line: हा सल्ला नाही, फक्त माहिती · Source: NSE Technical Analysis Module, Zerodha Varsity

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | रेझिस्टन्स तोडून वर, दोन दिवसांत परत खाली. इशारा होता का? चार्टच्या तळाशी | day 9's end-card picture comes alive: the price crosses the red dashed RESISTANCE line, two candles later it is back under it; "?"; the eye goes to the folded bottom strip, which stays shut; small "उदाहरण" |
| V1 | 100 ते 120 मध्ये फिरतोय. बंद 124. हा ब्रेकआउट | candles move between 100 and 120, the last one closes at 124 over the line; BREAKOUT highlighted |
| V1 | खालचे बार. किती शेअर्सचा व्यवहार = व्हॉल्यूम | the fold opens, bars grow under the candles; VOLUME |
| Wow | 100 विकले, 100 घेतले. दोनशे? नाही, शंभरच | one paper bundle "100 शेअर्स" passes from one hand to the other; counter: 200 struck out, 100 stays |
| V2 | सरासरी 20,000. ब्रेकआउटला 50,000? बळ | dashed average line over ten bars; the breakout bar grows to 2.5 times the line; "सहभाग मोठा" |
| V3 | सुरुवातीचा ब्रेकआउट? 12,000. फॉल्स ब्रेकआउट | the hook chart again, its fold opens at last: the bar stops under the average line (0.6 times); the price slides back under 120; FALSE BREAKOUT |
| Loop 3 | व्हॉल्यूम मोठा, म्हणजे खराच? नाही | a tall bar and still a candle falls back; "इशारा, खात्री नाही"; two boxes to look at: volume, next candles |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | सरासरी 30,000, ब्रेकआउट 18,000. साथ आहे, की नाही? | only the two numbers and an empty bar place; no tick, no answer; the comment box types |
| Series | दहावा दिवस | 20 day boxes, box 10 gets a tick = half the road; covers of days 1-9 run past; Follow chip; end card |

## Fact-check table (checked 2 Jan 2027)
NSE = NSE, NCFM "Technical Analysis Module" workbook: https://zerodha.com/z-connect/wp-content/uploads/2014/06/TA_wrkbk.pdf (PDF text read; NSE's own book, copy hosted by Zerodha; page = printed page number).
ZVV = Zerodha Varsity, "Volumes": https://zerodha.com/varsity/chapter/volumes/ (page text read, parts about volume).
ZVD = Zerodha Varsity, "The Dow Theory (Part 2)", trading range and breakouts: https://zerodha.com/varsity/chapter/dow-theory-part-2/ (page text read, parts about breakouts).
SC = StockCharts ChartSchool, "Support and resistance": https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance (page text read, parts about breaks).
IG = IG Academy, "Breakouts and fakeouts": https://www.ig.com/en/ig-academy/the-basics-of-technical-analysis/breakouts-and-fakeouts (page text read).

| Claim in voice / screen | Source | Status |
|---|---|---|
| Hook: the price goes over resistance and is back under it soon after | IG: a fakeout goes through the level, then reverses shortly after; ZVD: after a false breakout the stock usually falls back into the range; SC shows one that was undone a few days later | OK; "दोनच दिवसांत" is our drawn example, label "उदाहरण" |
| "आधी काही इशारा होता का? होता" | ZVD: volumes are usually low on false range breakouts | OK as a sign in this example ("इशारा"), not a forecast |
| Volume bars are at the bottom of the chart | NSE p. 12: on most stock charts the volume bars are at the bottom | OK |
| Breakout = price moves over resistance | NSE p. 75: price moves through a support or resistance level, usually followed by heavy volume and more volatility; SC | OK. The voice teaches only the upward break; a break under support also counts, so the caption says it |
| Range 100-120, close 124 | invented example; the example closes over the line, no source rule is claimed for "close" | OK, label "उदाहरण" |
| Volume = number of shares traded in a period | NSE p. 117; ZVV | OK; "दिवसभरात" = on a 1-day chart |
| 100 sold + 100 bought = volume 100, not 200 | ZVV: says counting 200 is wrong; NSE p. 117: volume goes up by 100 | OK |
| "दहा दिवसांची सरासरी" | ZVV: traders usually compare today with the average of the last 10 days; above it = high volume, below it = low | OK; a common habit, not a law. Nobody is told it is the only way |
| 20,000 average; 50,000 and 12,000 | invented; worked out: 50/20 = 2.5 times, 12/20 = 0.6 times | OK, label "उदाहरण". No "1.5 or 2 times" rule is said: only weak sources give one |
| "सहभाग मोठा. ब्रेकआउटला बळ मिळतं" | ZVV: bars over the average = large participation; NSE p. 60: a valid breakout needs volume to expand (said for head and shoulders); ZVD: a good breakout has above-average volume | OK; "बळ", not "proof" |
| "भाव वर, पण सहभाग कमी" | ZVV; NSE p. 59: without volume expansion any breakout is suspect | OK |
| "नवे बायर्स आले नाहीत, तर भाव परत खाली येऊ शकतो" | SC: a break over resistance shows new willingness to buy; ZVD: a false breakout = the trigger is not strong enough; IG: sellers can push it back | OK, our own short wording of these; "येऊ शकतो" |
| "व्हॉल्यूम मोठा ... तोही फसू शकतो" | ZVD: its own chart example has a false breakout with impressive volume but no momentum | OK |
| "व्हॉल्यूम बघा, आणि पुढच्या कॅन्डल्सही" | ZVD: volume is only one of the two conditions, the other is the momentum after the breakout; same message as days 8-9 | OK |
| Quiz: average 30,000, breakout day 18,000 | worked out: 18/30 = 0.6 times, under the average | OK; the answer (no support from volume) stays here only |
| "आज दहावा दिवस, पहिल्या दिवसापासून बघा" | `research/SERIES_PLAN.md` | True only once days 1-9 are posted: check the page before posting |
| No advice | voice says "हा सल्ला नाही, फक्त माहिती". ZVV and ZVD give buying, target and stop-loss rules: all left out | OK |

## Kept out (series plan)
Breakout techniques, retest entry, stop hunt, volume profile (series 3); "smart money"; volume multiples as a rule; target = width of the range; stop-loss (day 15); moving average as an indicator (day 11).

## Alt hooks
1. दोन ब्रेकआउट. भाव अगदी सारखा. एक टिकला, दुसरा फसला. फरक कुठे होता?
2. भाव रेझिस्टन्सच्या वर गेला. पण सोबत कोणी होतं का?
3. चार्टचा एक भाग बरेच जण बघतच नाहीत. तो तळाशी असतो.

## Short caption
खरा की खोटा Breakout? Volume काय सांगतो 📊 Day 10/20
भाव resistance च्या वर गेला, की chart च्या तळाशी पण बघा:
◾ Breakout = भाव resistance च्या वर जाणं (किंवा support च्या खाली)
◾ Volume = दिवसभरात किती shares चा व्यवहार झाला. 100 विकले, 100 घेतले = volume 100, 200 नाही
◾ सरासरीपेक्षा मोठा volume = सहभाग मोठा, breakout ला बळ
◾ सरासरीपेक्षा कमी volume = सहभाग कमी, breakout फसण्याची शक्यता जास्त
◾ False breakout = भाव वर गेला, पण परत खाली आला
मोठा volume म्हणजे पण खात्री नाही. पुढच्या candles पण बघा.
Quiz: सरासरी volume 30,000. Breakout च्या दिवशी 18,000. Volume ची साथ आहे की नाही? Comment करा
📚 20 दिवसांची मराठी trading series. Day 1 पासून क्रमाने बघा. पुढचा भाग चुकू नये, म्हणून follow करा (Day 11: Indicator भविष्य सांगतो का?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, Zerodha Varsity)
#stockmarketmarathi #breakout #volumeanalysis #tradingmarathi #मराठी

## YouTube
### Title
खरा की खोटा Breakout? Volume ने कसं ओळखायचं | Day 10/20 #Shorts
### Description
भाव resistance तोडून वर गेला, आणि दोनच दिवसांत परत खाली आला. हा false breakout. आधी काही इशारा होता का? Chart च्या तळाशी volume चे bars असतात. Volume म्हणजे दिवसभरात किती shares चा व्यवहार झाला: एकाने 100 shares विकले, दुसऱ्याने घेतले, तर volume 100, 200 नाही. Breakout च्या दिवशी volume सरासरीपेक्षा मोठा असेल, तर सहभाग मोठा आणि breakout ला बळ मिळतं. Volume कमी असेल, तर breakout फसण्याची शक्यता जास्त. पण मोठा volume म्हणजे पण खात्री नाही; पुढच्या candles पण बघाव्या लागतात. Quiz: सरासरी volume 30,000, breakout च्या दिवशी 18,000. Volume ची साथ आहे की नाही? Comment मध्ये लिहा. 20 दिवसांच्या मराठी trading series चा हा Day 10. Day 1 पासून क्रमाने बघा. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, Zerodha Varsity.
### Tags
breakout marathi, false breakout, fake breakout marathi, volume analysis marathi, volume in stock market, breakout trading marathi, resistance breakout, support resistance marathi, ब्रेकआउट, व्हॉल्यूम, टेक्निकल ॲनालिसिस मराठी, share market marathi, stock market marathi, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
