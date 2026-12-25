# Ep 05: 1 मिनिट की 1 दिवस? (Day 5 of 20) script OK by the user, 25 Dec 2026, storyboard OK 25 Dec 2026

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea = TWO chart sheets that disagree, one above the other, joined by a round TIMEFRAME dial (1 मिनिट / 1 दिवस) that clicks; the day candle opens like a box and 375 tiny candles come out. ep02 was a chain, ep03 a left / right page, ep04 one big candle. Continuity: the day candle is yesterday's candle (Open 100, High 120, Low 90, Close 110). Tone: informal "तुम्ही", calm, teacher with a pencil.

## ElevenLabs
```
[curious] एक चार्ट म्हणतो, भाव पडतोय. दुसरा म्हणतो, भाव वाढलाय. शेअर तोच, दिवस तोच. मग खोटं कोण बोलतंय?
[confident] उत्तर एका शब्दात आहे, टाइमफ्रेम. म्हणजे, एका कॅन्डलमध्ये किती वेळ मावतो.
कालची कॅन्डल आठवते? ती होती, पूर्ण एका दिवसाची. तीच उघडली, तर आत दिसतात, एकेका मिनिटाच्या, जवळपास पावणेचारशे कॅन्डल्स.
आता बघा. शेवटच्या काही मिनिटांत, भाव एकशे पंधरावरून एकशे दहावर आला. म्हणून मिनिटाचा चार्ट, लाल. पण सकाळी शेअर उघडला होता, शंभरला. म्हणून दिवसाची कॅन्डल, हिरवी.
[slowly] म्हणजे, खोटं कोणीच बोलत नाही. एक दाखवतो गल्ली, दुसरा दाखवतो पूर्ण शहर.
मग कोण काय बघतं? साधारणपणे, इंट्राडेवाले बघतात मिनिटांचे चार्ट. स्विंगवाले, दिवसाचे. आणि लाँग टर्मवाले, आठवड्याचे किंवा महिन्याचे.
आणि मागचे भाव बघून, पुढचा अंदाज बांधणं, यालाच म्हणतात टेक्निकल ॲनालिसिस. अंदाज, खात्री नाही.
हा सल्ला नाही, फक्त माहिती.
[playful] आता तुम्ही सांगा. तुम्ही कोणता चार्ट बघता? मिनिट, की दिवस? कमेंटमध्ये लिहा. आणि उद्यासाठी फॉलो करा.
```

## Length
Words: 135 (counted). ep04 rate (same voice, after the pause trim): 132 words = 52.1 s, so about 53 s of voice + 4 s end card = about 57 s. Studio QC range 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs Bunty (PVC, stability 50, similarity 75, v4), file of 25 Dec 2026 11:21. Raw 67.2 s, pause trim `vo_t.wav` 59.9 s (never sped up). All 135 script words are there; numbers checked in Whisper: पावणेचारशे, 115, 110, शंभरला. With the 4 s end card the reel is about 64 s (the estimate was 57 s).
- 63 word starts next to a pause were moved to the real sound start: block at the end of `site/cues.js`.

## End card
DAY 05/20 · 1 मिनिट की 1 दिवस? · @mr.sachinx191 chip + Follow · COMMENT: मिनिट की दिवस? · उद्या: Trend कसा ओळखायचा? · small line: हा सल्ला नाही, फक्त माहिती · Source: NSE Technical Analysis Module, Zerodha Varsity

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | एक चार्ट म्हणतो पडतोय, दुसरा म्हणतो वाढलाय. खोटं कोण? | two paper chart sheets, one above the other: top = small red candles going down, speech tag "पडतोय"; bottom = one big green candle, speech tag "वाढलाय"; a "?" stamp between them; small label "उदाहरण · तोच शेअर, तोच दिवस" |
| V1 | टाइमफ्रेम = एका कॅन्डलमध्ये किती वेळ मावतो | headline TIMEFRAME; an empty candle outline fills with a clock; the dial below clicks from 1 मिनिट to 1 दिवस |
| V2 | कालची कॅन्डल उघडली: जवळपास पावणेचारशे कॅन्डल्स | yesterday's green candle (100 / 120 / 90 / 110), label "1 दिवस"; its body opens like a box and the 375 tiny candles of `site/data.js` spread across the page; counter lands on "≈ 375" on the word |
| V2 | शेवटच्या काही मिनिटांत 115 वरून 110 | lens moves to the right end of the tiny candles: ten red ones, tags 115 and 110; label "1 मिनिटाचा chart" |
| V2 | सकाळी उघडला 100 ला, दिवसाची कॅन्डल हिरवी | lens leaves, full day in view: OPEN 100 on the left, CLOSE 110 on the right, the green day candle closes over it |
| Loop 1 closes | खोटं कोणीच बोलत नाही. गल्ली / पूर्ण शहर | two drawn maps: one lane with 3 houses, then the zoom out to the whole (invented) town with that lane marked |
| Loop 2 | मग कोण काय बघतं? | three rows that come on their words: INTRADAY = मिनिटांचे (5, 15 मिनिट) · SWING = दिवसाचे · LONG TERM = आठवड्याचे / महिन्याचे; small note "साधारणपणे" |
| V3 | मागचे भाव → पुढचा अंदाज = टेक्निकल ॲनालिसिस. खात्री नाही | ink line up to today, a dashed "?" after it; headline TECHNICAL ANALYSIS; stamp "खात्री नाही" |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | मिनिट, की दिवस? | the dial with both ends, a comment box types "मिनिट की दिवस?"; Follow chip; next: Trend कसा ओळखायचा?; end card DAY 05/20 |

## Fact-check table (checked 25 Dec 2026)
NSE module = NSE, NCFM "Technical Analysis Module" workbook: https://zerodha.com/z-connect/wp-content/uploads/2014/06/TA_wrkbk.pdf (PDF text read; NSE's own book, copy hosted by Zerodha).
Varsity = Zerodha Varsity, "Chart types", 3.5 "A note on time frames": https://zerodha.com/varsity/chapter/chart-types/ (page text read; an education site, not a regulator).

| Claim in voice / screen | Source | Status |
|---|---|---|
| Timeframe = "एका कॅन्डलमध्ये किती वेळ मावतो" | NSE module p. 18: each candlestick represents one period, e.g. a day; a candle can be built for each time period you want to display. Varsity 3.5 uses "time frame" for monthly, weekly, daily and intraday candles | OK |
| A candle can hold 1 minute or 1 day | NSE module p. 9: technical analysis time frames range from intraday (1, 5, 10, 15, 30 minutes, hourly) to daily, weekly, monthly | OK |
| "जवळपास पावणेचारशे" one-minute candles in a day | Normal trading is 9:15 to 15:30 = 375 minutes. Open 09:15: NSE FAQ on CAS 2.0, 6 Nov 2026. End 3:30 pm: SEBI circular HO/47/11/11(3)2025-MRD-POD2/I/23843/2026 of 15 Oct 2026, para 4.2.1 (the closing auction is a separate session from 3:30 to 3:40 pm) and NSE FAQ Q17 (shares without F&O also trade till 3:30 pm). In force from 7 Dec 2026. Links: https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792079571420.pdf and https://nsearchives.nseindia.com/web/mediaattachment/2026-11/FAQs_for_CM_and_FO_FOR_CAS_2.0_20261109152618.pdf | OK. "जवळपास", because a minute without a trade may show no candle and the closing auction comes after 3:30. From 3 Aug to 6 Dec 2026 F&O shares stopped at 3:15 pm, so many web pages now show the old time |
| Example day 100 / 120 / 90 / 110, last 10 minutes 115 to 110 | invented. `mk_data.py` builds 375 one-minute candles and checks: together they give Open 100, High 120, Low 90, Close 110; the last 10 go 115 to 110 and are all red | OK, label "उदाहरण", no company name, no real price |
| "मिनिटाचा चार्ट लाल, दिवसाची कॅन्डल हिरवी", same share, same day | colour rule of ep04 (NSE module p. 19): each candle compares its own close with its own open. The last minutes: close below open = red. Day: 110 above 100 = green | OK. The voice says "शेवटच्या काही मिनिटांत": earlier in the day the minute chart had green candles too |
| "भाव वाढलाय" (day candle) | close 110 is above the same day's open 100 | OK; compared with the day's open, not with yesterday's close (day 13) |
| "इंट्राडेवाले बघतात मिनिटांचे चार्ट" | Varsity 3.5 lists 30, 15 and 5 minutes as intraday charts and 1 minute for high-frequency traders. It also says an intraday trader with 1 or 2 trades a day is better off with the end-of-day or at best the 15-minute chart. Other education sites also say 5 / 15 minutes: https://finwiz.io/technical-analysis/chart-timeframes (search extract) | OK as a habit, not a rule: voice says "साधारणपणे" |
| "स्विंगवाले, दिवसाचे" | Varsity author's reply under chapter 4: end-of-day candle for swing trading: https://zerodha.com/varsity/chapter/getting-started-candlesticks/ ; finwiz: daily (search extract) | OK with "साधारणपणे" |
| "लाँग टर्मवाले, आठवड्याचे किंवा महिन्याचे" | Varsity 3.5: a long-term investor is better off looking at weekly or monthly charts | OK with "साधारणपणे" |
| "मागचे भाव बघून पुढचा अंदाज बांधणं = टेक्निकल ॲनालिसिस" | NSE module p. 9: the art and science of forecasting future prices based on an examination of past price movements | OK |
| "अंदाज, खात्री नाही" | NSE module p. 9: it is not astrology for predicting prices; its later pages call it subjective and more an art than a science | OK |
| गल्ली / शहर comparison | our own picture for zoom; invented map, no real place | OK; says both are true, neither is called better |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; no timeframe is called better or more profitable; no broker or app in the voice. Varsity is a broker's site: named only as a source in small text | OK |

## Kept out (series plan)
Using several timeframes together (series 3), trend and HH / HL (day 6), support / resistance (day 7), candle patterns (days 8-9), closing auction and pre-open (days 13-14), "best timeframe".

## Alt hooks
1. या एका कॅन्डलच्या आत, जवळपास पावणेचारशे कॅन्डल्स लपल्यात. बघायच्या?
2. चार्ट लाल दिसतोय? थांबा. आधी बघा, तो किती मिनिटांचा आहे.
3. तोच शेअर, तोच दिवस. एक चार्ट लाल, दुसरा हिरवा. कसं?

## Short caption
1 मिनिट की 1 दिवस? ⏱️ Day 5/20
◾ Timeframe = एका candle मध्ये किती वेळ मावतो
◾ तोच शेअर, तोच दिवस: 1 मिनिटाचा chart लाल, 1 दिवसाची candle हिरवी. दोन्ही खरे
◾ साधारणपणे: Intraday = मिनिटांचे charts, Swing = दिवसाचे, Long term = आठवड्याचे / महिन्याचे
◾ Technical analysis = मागचे भाव बघून पुढचा अंदाज. खात्री नाही
तुम्ही कोणता chart बघता, मिनिट की दिवस? Comment करा आणि उद्याच्या भागासाठी follow करा (Day 6: Trend कसा ओळखायचा?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, Zerodha Varsity)
#stockmarketmarathi #timeframe #sharebazar #tradingmarathi #मराठी

Optional line, only if the user says yes (answer to the Day 4 quiz): "Day 4 च्या quiz चं उत्तर: लाल (Close 90 हा Open 100 च्या खाली)"

## YouTube
### Title
1 मिनिट की 1 दिवस? Chart चा Timeframe म्हणजे काय | Day 5/20 #Shorts
### Description
तोच शेअर, तोच दिवस, तरी एक chart लाल आणि दुसरा हिरवा. कसं? उत्तर आहे timeframe: एका candle मध्ये किती वेळ मावतो. 1 दिवसाच्या एका candle मध्ये 1 मिनिटाच्या जवळपास 375 candles असतात (नियमित trading सकाळी 9:15 ते दुपारी 3:30). उदाहरण: शेअर 100 ला उघडला आणि 110 ला बंद झाला, म्हणून दिवसाची candle हिरवी; पण शेवटच्या काही मिनिटांत भाव 115 वरून 110 वर आला, म्हणून मिनिटाचा chart लाल. दोन्ही खरे. साधारणपणे intraday करणारे मिनिटांचे charts बघतात, swing करणारे दिवसाचे, आणि long term वाले आठवड्याचे किंवा महिन्याचे. मागचे भाव बघून पुढचा अंदाज बांधणं म्हणजे technical analysis: अंदाज, खात्री नाही. तुम्ही कोणता chart बघता, मिनिट की दिवस? Comment मध्ये लिहा. 20 दिवसांच्या मराठी trading series चा हा Day 5. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module, Zerodha Varsity.
### Tags
timeframe marathi, chart timeframe, 1 minute chart, daily chart, technical analysis marathi, candlestick marathi, टाइमफ्रेम म्हणजे काय, टेक्निकल ॲनालिसिस मराठी, intraday swing long term, share market marathi, stock market marathi, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
