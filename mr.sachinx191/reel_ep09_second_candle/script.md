# Ep 09: दुसरी Candle कोणाची? (Day 9 of 20) 27 Dec 2026: script OK (user, 27 Dec 2026), voice in, storyboard OK, video APPROVED by the user 27 Dec 2026, not posted yet

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea = THE COVER TEST: the first red candle stays on the page the whole time (open 110, close 100). The second candle is a cut-out of green tracing paper that slides over it, and a paper ruler reads how much of the red body it covers: a small part inside, more than half, all of it. One red candle, three answers. Day 1 was a chocolate bar, ep02 a chain, ep03 a left / right page, ep04 one big candle, ep05 two chart sheets + a dial, ep06 a mountain trail, ep07 a house, ep08 a tug of war. Tone: informal "तुम्ही", calm, teacher with a pencil.

Wording (user, 25 Dec 2026): technical words are the main words (body, harami, piercing line, engulfing, morning star, evening star, buyers, sellers). Each word gets its meaning at most once. No talking price character.

"हरामी" is also a swear word in Marathi, so the voice says at once that it is a Japanese word and what it means. Approved by the user with the script.

## ElevenLabs
```
[curious] लाल कॅन्डलनंतर, हिरवी आली. म्हणजे बायर्स जिंकले? थांबा. आधी एक गोष्ट मोजा.
[confident] हिरवीनं, लाल बॉडी किती झाकली?
समजा, भाव पडतोय. मोठी लाल कॅन्डल, दिवस सेलर्सचा. मग दुसरी कॅन्डल कोणाची?
छोटी हिरवी, लाल बॉडीच्या आतच राहिली? ही हरामी. शिवी नाही, जपानी शब्द आहे. अर्थ, गरोदर. सेलर्सचा जोर कमी झालेला असू शकतो.
खाली उघडली, पण अर्ध्याहून जास्त बॉडी झाकली, पूर्ण नाही? ही पियर्सिंग लाइन.
आणि पूर्ण बॉडी झाकली? ही बुलिश एन्गल्फिंग. त्या दिवशी, बायर्स भारी पडले.
कधी उत्तर तिसरी कॅन्डल देते. मोठी लाल, मग छोटी, मग मोठी हिरवी. हा मॉर्निंग स्टार.
भाव चढल्यावर, हेच उलट. लाल कॅन्डल हिरवीला झाकते, बेअरिश एन्गल्फिंग. आणि तीन कॅन्डल्सचा, इव्हिनिंग स्टार.
[slowly] मग पॅटर्न दिसला, की ट्रेंड बदलणारच? नाही. हाही इशारा, खात्री नाही. जागा बघा, आणि पुढची कॅन्डलही.
हा सल्ला नाही, फक्त माहिती.
[playful] आता सांगा. भाव पडतोय. लाल कॅन्डल, एकशे दहावरून शंभर. मग हिरवी, नव्याण्णववरून एकशे आठ. ही कोणती? पियर्सिंग, की एन्गल्फिंग? कमेंटमध्ये लिहा.
शून्यापासून शिकायचंय? वीस दिवसांच्या सिरीजचा आज नववा दिवस. पहिल्या दिवसापासून बघा, आणि पुढच्या भागासाठी फॉलो करा.
```


## Length
Words: 162. Voice after the pause trim 70.9 s + 3 s end card = about 73.9 s. Studio QC range 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs Bunty (PVC, stability 50, similarity 75, v4), file of 27 Dec 2026. Raw 81.9 s, pause trim `vo_t.wav` 70.9 s. All 162 script words are there; numbers heard right: 110, 100, 99, 108.
- Whisper ran on 9 s pieces cut at the pauses; word starts next to a pause were moved to the real sound start (block at the end of `site/cues.js`).

## End card
DAY 09/20 · दुसरी Candle कोणाची? · @mr.sachinx191 chip + Follow · COMMENT: Piercing की Engulfing? · उद्या: खरा की खोटा Breakout? · small line: हा सल्ला नाही, फक्त माहिती · Source: NSE Technical Analysis Module, StockCharts

## Open loops
1. Hook: a green candle after a red one, did the buyers win? Closed only at "बायर्स भारी पडले".
2. "दुसरी कॅन्डल कोणाची?" -> three answers, each covers more than the one before.
3. "ट्रेंड बदलणारच?" -> no; place (day 8) and the next candle.
4. The quiz stays open for the comments. Its answer is never shown on screen or in the caption.

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | लाल कॅन्डलनंतर हिरवी आली. बायर्स जिंकले? थांबा. एक गोष्ट मोजा | yesterday's dashed empty slot: a red candle beside it, a green cut-out drops into the slot; "BUYERS?" gets a pencil "?"; a paper ruler is laid down; small "उदाहरण" |
| V1 | हिरवीनं, लाल बॉडी किती झाकली? | the green tracing paper slides over the red body, the covered part is hatched; "किती?" highlighted |
| V1 | भाव पडतोय. मोठी लाल कॅन्डल, दिवस सेलर्सचा. दुसरी कॅन्डल कोणाची? | falling candles, then the big red one drawn 110 -> 100 with the counter (numbers only on the ruler); SELLERS tag; dashed slot with "?" |
| V2 | छोटी हिरवी, आतच राहिली? हरामी. जपानी शब्द, गरोदर. जोर कमी झालेला असू शकतो | small green 102 -> 104 stays inside the red body lines; HARAMI, dictionary slip "जपानी शब्द = गरोदर" |
| V2 | खाली उघडली, अर्ध्याहून जास्त झाकली, पूर्ण नाही? पियर्सिंग लाइन | opens at 98, climbs to 106; dashed middle line at 105 is crossed; PIERCING LINE |
| V2 | पूर्ण बॉडी झाकली? बुलिश एन्गल्फिंग. बायर्स भारी पडले | opens at 98, climbs to 112; red body fully covered; BULLISH ENGULFING, highlighter, BUYERS tag |
| Loop 2 | तिसरी कॅन्डल. मोठी लाल, छोटी, मोठी हिरवी. मॉर्निंग स्टार | three candles one by one, each on its word, the small one below with a gap; small ink sun rises: MORNING STAR |
| V3 | भाव चढल्यावर हेच उलट. बेअरिश एन्गल्फिंग, इव्हिनिंग स्टार | the sheet flips upside down: rising candles, red covers green; then three candles, the sun sets |
| Loop 3 | ट्रेंड बदलणारच? नाही. इशारा, खात्री नाही. जागा, आणि पुढची कॅन्डल | the arrow is struck out; the pair at a support zone + the next empty dashed slot |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | लाल 110 -> 100, हिरवी 99 -> 108. पियर्सिंग, की एन्गल्फिंग? | only the numbers move on the ruler, no finished pair and no tick on a name; the comment box types "Piercing की Engulfing?" |
| Series | नववा दिवस, पहिल्या दिवसापासून बघा | 20 day boxes, box 9 gets a tick; covers of days 1-8 run past; Follow chip; end card DAY 09/20 |

## Fact-check table (checked 27 Dec 2026)
NSE = NSE, NCFM "Technical Analysis Module" workbook: https://zerodha.com/z-connect/wp-content/uploads/2014/06/TA_wrkbk.pdf (PDF text read; NSE's own book, copy hosted by Zerodha; page = printed page number).
SC = StockCharts ChartSchool, "Candlestick bullish reversal patterns": https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/candlestick-bullish-reversal-patterns (page summary).
ZV1, ZV2, ZV3 = Zerodha Varsity, "Multiple candlestick patterns" part 1, 2, 3: https://zerodha.com/varsity/chapter/multiple-candlestick-patterns-part-1/ (also part-2, part-3) (first part of each page, page summary).

| Claim in voice / screen | Source | Status |
|---|---|---|
| Hook: a green candle after a red one does not by itself mean the buyers won | follows from the rules below: how far it closes into the red body matters. NSE p. 30: the higher the white candle closes into the black one, the stronger the reversal | OK |
| All bullish patterns come after a fall ("भाव पडतोय") | NSE p. 27, 30, 34, 39; SC; ZV1-3 | OK |
| Red candle 110 -> 100, "दिवस सेलर्सचा" | invented example; NSE p. 30: a long black body = a strong down day | OK, label "उदाहरण" |
| Harami: the small second body stays inside the first body | NSE p. 33-34 (only the body has to stay inside); SC; ZV2 | OK; screen example 102 -> 104 |
| Harami's second candle is green | NSE p. 34: usually white, not always; SC: any colour | OK as an example; the voice does not say it must be green |
| "जपानी शब्द, अर्थ गरोदर" | NSE p. 33: means "pregnant" in Japanese | OK |
| "सेलर्सचा जोर कमी झालेला असू शकतो" | SC: selling fades, buying picks up. NSE p. 33: buyers and sellers have called a truce | OK, "असू शकतो" |
| Piercing: opens lower, covers more than half, not all | NSE p. 30: opens below the prior day's trading, closes more than halfway up; SC: above the midpoint; ZV1: at least 50%, less than 100% | OK; screen example 98 -> 106, middle 105, so the red candle's low must be above 98 |
| Bullish engulfing: covers the whole body | NSE p. 27; SC (covering the wicks is not needed); ZV1 | OK; screen example 98 -> 112 |
| "त्या दिवशी, बायर्स भारी पडले" | NSE p. 26: buyers are overwhelming the sellers | OK; "त्या दिवशी" keeps it to that day, no forecast |
| Morning star: big red, small, big green | NSE p. 38-39: third candle closes at least halfway up the first; SC, ZV3: the small one gaps below | OK; draw the gap and close the third above the middle |
| "भाव चढल्यावर, हेच उलट": bearish engulfing | NSE p. 28; ZV1: needs a prior rise | OK |
| Evening star, three candles | NSE p. 35-36; ZV3 | OK |
| "इशारा, खात्री नाही. जागा बघा, आणि पुढची कॅन्डलही" | SC: most patterns need confirmation within 1 to 3 days, and look for them at support. NSE p. 30, 34: next day confirms | OK |
| Quiz: red 110 -> 100, green 99 -> 108 | rules above: middle 105, close 108 is over it but below 110 | OK; the answer (piercing) stays here only |
| "आज नववा दिवस, पहिल्या दिवसापासून बघा" | `research/SERIES_PLAN.md` | True only once days 1-8 are posted: check the page before posting |
| No advice | voice says "हा सल्ला नाही, फक्त माहिती". ZV gives entry and stop-loss rules, NSE praises engulfing trades: both left out | OK |

## Kept out (series plan)
Dark cloud cover, harami cross, bearish harami by name, success rates, volume (day 10), stop-loss (day 15), any entry or exit rule.

## Alt hooks
1. एक लाल कॅन्डल. दुसरी हिरवी. पण खरंच बायर्स आले का, हे कसं ओळखायचं?
2. हिरवी कॅन्डल दिसली, आणि तुम्ही खूश झालात? आधी तिची साइज बघा.
3. दोन कॅन्डल्समध्ये एक गोष्ट लपलेली असते. मार्केट कोणाच्या हातात गेलं?

## Short caption
दुसरी Candle कोणाची? Harami, Piercing, Engulfing सोप्या भाषेत 📊 Day 9/20
लाल candle नंतर हिरवी आली. आधी बघा, तिने लाल body किती झाकली:
◾ Harami = छोटी candle, लाल body च्या आतच
◾ Piercing line = खाली उघडून अर्ध्याहून जास्त body झाकली, पण पूर्ण नाही
◾ Bullish engulfing = पूर्ण body झाकली
◾ Morning star = मोठी लाल, मग छोटी, मग मोठी हिरवी
◾ भाव चढल्यावर हेच उलट: bearish engulfing, evening star
Pattern म्हणजे इशारा, खात्री नाही. जागा आणि पुढची candle पण बघा.
Quiz: लाल 110 वरून 100, हिरवी 99 वरून 108. ही कोणती? Piercing की Engulfing? Comment करा
📚 20 दिवसांची मराठी trading series. Day 1 पासून क्रमाने बघा. पुढचा भाग चुकू नये, म्हणून follow करा (Day 10: खरा की खोटा Breakout?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, StockCharts)
#stockmarketmarathi #candlestickpatterns #engulfingcandle #tradingmarathi #मराठी

## YouTube
### Title
Engulfing, Harami, Morning Star म्हणजे काय? मराठीत | Day 9/20 #Shorts
### Description
लाल candle नंतर हिरवी आली, म्हणजे buyers जिंकले? आधी एक गोष्ट मोजा: हिरवीने लाल body किती झाकली? छोटी candle आतच राहिली, तर harami. खाली उघडून अर्ध्याहून जास्त झाकली, पण पूर्ण नाही, तर piercing line. पूर्ण body झाकली, तर bullish engulfing. मोठी लाल, मग छोटी, मग मोठी हिरवी, तर morning star. भाव चढल्यावर हेच उलट: bearish engulfing आणि evening star. पण pattern म्हणजे इशारा, खात्री नाही; जागा आणि पुढची candle पण बघावी लागते. Quiz: लाल candle 110 वरून 100, हिरवी 99 वरून 108. ही कोणती, piercing की engulfing? Comment मध्ये लिहा. 20 दिवसांच्या मराठी trading series चा हा Day 9. Day 1 पासून क्रमाने बघा. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, StockCharts.
### Tags
engulfing candle marathi, bullish engulfing, bearish engulfing, harami candle marathi, piercing line pattern, morning star candle, evening star candle, candlestick patterns marathi, कॅन्डलस्टिक पॅटर्न, एन्गल्फिंग, टेक्निकल ॲनालिसिस मराठी, share market marathi, stock market marathi, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
