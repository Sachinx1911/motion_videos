# Ep 03: ट्रेडिंग की इन्व्हेस्टिंग? (Day 3 of 20) APPROVED 25 Dec 2026 (user: "दोन्ही OK", script + storyboard)

Look: Paper Market (user, 24 Dec 2026: "Paper Market ठेवा", for the rest of the series): cream graph paper, ink drawings in code, highlighter on the key word. Frames: `sb/storyboard_paper_src.html`, `out/storyboard_paper.html`. This episode's idea = one share, two people, a page split down the middle: left hand = ट्रेडर (clock), right hand = इन्व्हेस्टर (calendar and a growing tree). Tone: informal "तुम्ही", calm, neutral: neither side is called better. Format: chain-reveal (same share, two people → "फरक शेअरमध्ये नाही" twist → 3 questions → both carry risk → insight close).

## ElevenLabs
```
[curious] एकच शेअर, एकाच दिवशी, दोघांनी घेतला. एकाने त्याच दिवशी विकला, दुसऱ्याने दहा वर्षं ठेवला. यात ट्रेडर कोण, आणि इन्व्हेस्टर कोण?
[confident] फरक शेअरमध्ये नाही, तीन प्रश्नांमध्ये आहे. वेळ, ध्येय, आणि रिस्क.
पहिला प्रश्न, किती वेळ? त्याच दिवशी घेऊन विकलं, तर इंट्राडे. काही दिवस किंवा काही आठवडे ठेवलं, तर स्विंग. आणि वर्षानुवर्षं ठेवलं, तर लाँग टर्म.
पण फरक फक्त वेळेचा आहे का? नाही.
दुसरा प्रश्न, ध्येय काय? ट्रेडर बघतो, भावाची हालचाल. इन्व्हेस्टर बघतो, कंपनीची वाढ.
[slowly] मग रिस्क कोणाला? दोघांनाही.
सेबीच्या अभ्यासात, एका वर्षात इंट्राडे करणाऱ्या दहापैकी सात जण तोट्यात होते. आणि लाँग टर्ममध्येही, कंपनीच बुडाली, तर पैसे बुडू शकतात.
म्हणून शेअर घेण्याआधी, स्वतःला विचारा. किती वेळ, कशासाठी, आणि किती तोटा झेपेल?
हा सल्ला नाही, फक्त माहिती.
[playful] हा फरक समजला असेल, तर कमेंटमध्ये लिहा, फरक. आणि उद्यासाठी फॉलो करा.
```

## Length
Words: 126 → ep02 rate (131 words = 55.2 s after pause trim) gives about 53 s + about 4 s end card. Studio QC range 30-90 s OK. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs "Bunty - Punchy, Crisp and Reel King" (PVC, stability 50, similarity 75, v4), file of 25 Dec 2026. Raw 62.0 s → pause trim `vo_t.wav` 53.9 s (never sped up) → `cue_words.json` (mlx-whisper) → `site/cues.js` (all 126 script words aligned).
- Whisper wrote some words in Hindi spelling or merged them: 7.4, 12.1, 45.5 "आणि" → "और"; 24.1 "नाही" → "नाहीं"; 13.0 "पहिला" → "पहला". Same pattern as ep01 and ep02 (Whisper, not proof of a voice error). The user can check these by ear (times = trimmed voice).

## End card
DAY 03/20 · ट्रेडिंग की इन्व्हेस्टिंग? · @mr.sachinx191 chip + Follow · COMMENT: फरक · उद्या: एक Candle काय सांगते? · small line: हा सल्ला नाही, फक्त माहिती · Source: SEBI study, Jul 2024 (FY23, equity cash intraday)

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | एकच शेअर… दोघांनी घेतला… त्याच दिवशी विकला… दहा वर्षं ठेवला. ट्रेडर कोण, इन्व्हेस्टर कोण? | frame 1: one "SHARE" certificate (no company name), two people each holding an end; it becomes two copies; left one is stamped "त्याच दिवशी विकला", right one goes into a drawer marked "10 वर्षं"; two empty name tags with "?" |
| V1 | फरक शेअरमध्ये नाही, तीन प्रश्नांमध्ये. वेळ, ध्येय, रिस्क | the certificate gets a soft cross; a checklist writes itself: 1 वेळ, 2 ध्येय, 3 रिस्क (each word highlighted on its cue) |
| V1 | किती वेळ? इंट्राडे, स्विंग, लाँग टर्म | one ink time line grows to the right: clock = INTRADAY "त्याच दिवशी", a week strip = SWING "काही दिवस ते आठवडे", a stack of year calendars = LONG TERM "अनेक वर्षं"; small note "सर्वसाधारण अर्थ" |
| Loop 1 | पण फरक फक्त वेळेचा आहे का? नाही. | the clock fills the page, "फक्त वेळ?" then a red slash on "नाही" |
| V2 | ध्येय: भावाची हालचाल / कंपनीची वाढ | split page: left a magnifier over example candles ("उदाहरण"), right a small company building that grows floor by floor; name tags now read TRADER and INVESTOR |
| Loop 2 | मग रिस्क कोणाला? दोघांनाही. | a scale with TRADER and INVESTOR, it swings and settles level; the RISK stamp lands on both pans |
| V3 | सेबी अभ्यास: दहापैकी सात तोट्यात | 10 ink figures, 7 turn red one by one, "10 पैकी 7"; source pill "SEBI · FY23 · Intraday, equity cash · खर्च धरून" |
| V3 | लाँग टर्ममध्येही कंपनीच बुडाली, तर पैसे बुडू शकतात | the building from V2 cracks and sinks into the paper, the certificate tears; same size and weight as the SEBI page, so neither side looks safer |
| V3 | स्वतःला विचारा: किती वेळ, कशासाठी, किती तोटा झेपेल? | back to the checklist, three ticks |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | कमेंट: फरक + फॉलो | comment box types "फरक", handle chip + Follow, end card DAY 03/20 |

## Fact-check table (checked 23 Dec 2026)
| Claim in voice / screen | Source | Status |
|---|---|---|
| "त्याच दिवशी घेऊन विकलं, तर इंट्राडे" | SEBI, "Analysis of Intraday trading by Individuals in Equity Cash Segment", Jul 2024 (PDF text read), footnote 1: intraday traders square off their position by the end of the day. https://www.sebi.gov.in/sebi_data/attachdocs/jul-2024/1721818140715.pdf | OK (sell first and buy back the same day is also intraday; left out for simplicity) |
| "स्विंग = काही दिवस किंवा काही आठवडे", "लाँग टर्म = वर्षानुवर्षं" | market convention; no SEBI / NSE / BSE definition found. SEBI booklet for college students (text read) only says some exit within minutes, hours or a day while others stay invested for years | OK as a general meaning; screen note "सर्वसाधारण अर्थ" |
| "दहापैकी सात जण तोट्यात" | same SEBI study + PR No. 13/2024 (24 Jul 2024, text read): 71% of individual intraday traders in the equity cash segment had a net loss in FY23, after trading costs. https://www.sebi.gov.in/sebi_data/attachdocs/jul-2024/1721818619980.pdf | OK |
| Scope of that figure | sample = clients of the top 10 brokers, about 86% of individual cash-segment clients; one year (FY 2022-23) | voice says "एका वर्षात"; screen says FY23, equity cash |
| Is there a newer figure? | search on 23 Dec 2026 found no newer SEBI study for cash intraday. SEBI's Aug 2026 studies (FY25-FY26) are about F&O, a different segment | use FY23 and show the year; do not mix with the ep01 F&O figure (93%, FY22-FY24) |
| "ट्रेडर बघतो भावाची हालचाल, इन्व्हेस्टर बघतो कंपनीची वाढ" | general description of the two goals, not a statistic | OK (simplified; many people do both) |
| "लाँग टर्ममध्येही, कंपनीच बुडाली, तर पैसे बुडू शकतात" | SEBI Financial Education Booklet (text read), types of risk: business risk = a business might stop its operations; market risk = losses from the whole market. SEBI / NISM Financial Education Part A (text read): equity might lead to erosion of the entire capital invested | OK; "शकतात" = can, not will |
| Neither is called better | both get a risk line. SEBI's college booklet itself favours a longer horizon; we do not repeat that | OK |
| "दहा वर्षं ठेवला" | invented example of two people, no result or profit stated | OK, screen label "उदाहरण" |
| Tax difference (short / long term) | not checked | not in the script |
| Charts, names | drawn example data, no named security, no recent prices. SEBI circular of 8 May 2026 on price data for education (30-day lag) exists on sebi.gov.in; only the search extract was read, so we keep the safer 3-month house rule | OK |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; no broker or app name | OK |

## Alt hooks
1. तुम्ही ट्रेडर आहात की इन्व्हेस्टर? उत्तर तीन प्रश्नांत आहे.
2. शेअर तोच, दिवस तोच. तरीही एक ट्रेडर, आणि दुसरा इन्व्हेस्टर. कसं?
3. शेअर घेण्याआधी हे तीन प्रश्न तुम्ही स्वतःला विचारलेत का?

## Short caption
ट्रेडिंग की इन्व्हेस्टिंग? 📒 Day 3/20
◾ वेळ: Intraday = त्याच दिवशी, Swing = काही दिवस ते आठवडे, Long term = अनेक वर्षं
◾ ध्येय: Trader भावाची हालचाल बघतो, Investor कंपनीची वाढ
◾ रिस्क दोघांनाही: SEBI अभ्यासात FY23 मध्ये equity cash intraday करणाऱ्या 10 पैकी 7 जण तोट्यात (खर्च धरून); long term मध्येही कंपनी बुडाली तर पैसे बुडू शकतात
Comment करा: "फरक" आणि उद्याच्या भागासाठी follow करा (Day 4: एक Candle काय सांगते?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. Source: SEBI PR 13/2024)
#stockmarketmarathi #sharebazar #tradingmarathi #financialeducation #मराठी

## YouTube
### Title
ट्रेडिंग की इन्व्हेस्टिंग? Intraday, Swing, Long Term फरक सोप्या मराठीत | Day 3/20 #Shorts
### Description
एकच शेअर दोघांनी एकाच दिवशी घेतला. एकाने त्याच दिवशी विकला, दुसऱ्याने दहा वर्षं ठेवला. यात trader कोण आणि investor कोण? फरक तीन प्रश्नांमध्ये आहे: किती वेळ, ध्येय काय, आणि रिस्क किती. Intraday म्हणजे त्याच दिवशी व्यवहार पूर्ण, swing म्हणजे साधारण काही दिवस ते काही आठवडे, long term म्हणजे अनेक वर्षं. रिस्क दोघांनाही असते: SEBI च्या जुलै 2024 च्या अभ्यासानुसार FY 2022-23 मध्ये equity cash segment मध्ये intraday करणाऱ्या 71% individual traders ना खर्च धरून निव्वळ तोटा झाला, आणि long term मध्येही कंपनी बुडाली तर पैसे बुडू शकतात. 20 दिवसांच्या मराठी trading series चा हा Day 3. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही. Sources: SEBI PR No. 13/2024 and study (Jul 2024), SEBI Financial Education Booklet.
### Tags
trading vs investing marathi, ट्रेडिंग की इन्व्हेस्टिंग, intraday trading marathi, swing trading marathi, long term investing marathi, intraday vs swing vs long term, share market marathi, stock market marathi, SEBI intraday study, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
