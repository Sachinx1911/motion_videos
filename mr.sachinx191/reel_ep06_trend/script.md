# Ep 06: Trend कसा ओळखायचा? (Day 6 of 20) script OK by the user, 25 Dec 2026, storyboard OK 25 Dec 2026

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea = ONE MOUNTAIN TRAIL: the price line is a trek, the series boy walks it, every top gets a flag, every bottom gets a tent. ep02 was a chain, ep03 a left / right page, ep04 one big candle, ep05 two chart sheets + a dial. Tone: informal "तुम्ही", calm, teacher with a pencil.

## ElevenLabs
```
[curious] भाव आज पडला. कालही पडला. तरीही ट्रेंड, वरचाच. हे कसं शक्य आहे?
[confident] कारण ट्रेंड दिसतो, टोकांमध्ये आणि तळांमध्ये.
समजा, भाव शंभरवरून एकशे वीसला गेला. मग एकशे दहाला आला. पुन्हा चढला, एकशे तीसला. नवं टोक, आधीच्या टोकाच्या वर. हा हायर हाय.
पुन्हा पडला, पण एकशे पंधरालाच थांबला. तळही आधीच्या वर. हा हायर लो. असं पुन्हा पुन्हा, म्हणजे अपट्रेंड.
उलट झालं, तर? टोकं खाली, लोअर हाय. तळही खाली, लोअर लो. हा डाउनट्रेंड. भाव एकाच पट्ट्यात फिरत राहिला, तर साइडवेज.
डाऊ थिअरी सांगते, ट्रेंड तीन असतात. मोठा, वर्षाहून जास्त. मधला, काही आठवडे किंवा महिने. छोटा, काही दिवसांचा. म्हणून आज पडला, तरी मोठा ट्रेंड वरचा असू शकतो.
[slowly] मग तो असाच टिकेल? खात्री नाही. ट्रेंड कधीही बदलू शकतो.
हा सल्ला नाही, फक्त माहिती.
[playful] आता तुम्ही सांगा. आधीचं टोक एकशे तीस, नवं टोक एकशे पंचवीस. हायर हाय, की लोअर हाय? कमेंटमध्ये लिहा. आणि उद्यासाठी फॉलो करा.
```

## Length
Words: 140 (counted). By text size (bytes of the block, same voice, after the pause trim): ep04 1884 = 52.1 s, ep05 2239 = 59.9 s, day 1 2041 = 54.4 s; this block is 2047, so about 55-57 s of voice + 4 s end card = about 59-61 s. Real voice 57.2 s, so the reel is 61.2 s. Studio QC range 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs Bunty (PVC, stability 50, similarity 75, v4), file of 25 Dec 2026 13:02. Raw 65.6 s, pause trim `vo_t.wav` 57.2 s (never sped up). All 140 script words are there; numbers checked in Whisper: 120, 110, 130, 115, 130, 125. With the 4 s end card the reel is about 61 s.
- Whisper got stuck between 42 and 49 s; that part was transcribed again on its own (all words present). Word starts next to a pause were moved to the real sound start: block at the end of `site/cues.js`.

## End card
DAY 06/20 · Trend कसा ओळखायचा? · @mr.sachinx191 chip + Follow · COMMENT: HH की LH? · उद्या: फरशी आणि छत · small line: हा सल्ला नाही, फक्त माहिती · Source: NSE Technical Analysis Module

## Open loops
1. Hook: price fell two days, the trend is still up, how? Half answer at "हायर लो", full answer at "म्हणून आज पडला, तरी मोठा ट्रेंड वरचा असू शकतो".
2. "उलट झालं, तर?" -> downtrend, sideways.
3. "मग तो असाच टिकेल?" -> no certainty.
4. The quiz stays open for the comments. Its answer (lower high) is never shown.

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | भाव आज पडला, कालही पडला. तरीही ट्रेंड वरचाच | close view: the boy walks down a slope, two red day candles "काल" and "आज" drop beside him; on "वरचाच" the view opens and the slope is one small dip on a big rising mountain; "?" |
| V1 | ट्रेंड दिसतो टोकांमध्ये आणि तळांमध्ये | the ink trail; flags land on the tops on "टोकांमध्ये", tents at the bottoms on "तळांमध्ये"; small label "उदाहरण" |
| V2 | 100 → 120 → 110 → 130. हायर हाय | the trail draws leg by leg on the numbers, the boy walks it; dashed level from the 120 flag, the 130 flag goes above it: HIGHER HIGH (HH) |
| V2 | 115 लाच थांबला. हायर लो. अपट्रेंड | leg down to 115, dashed level from the 110 tent stays below: HIGHER LOW (HL); two more steps up, stamp UPTREND |
| Loop 2 | उलट झालं, तर? लोअर हाय, लोअर लो, डाउनट्रेंड | the mountain flips to a descent: each flag lower (LH), each tent lower (LL), stamp DOWNTREND |
| V2 | एकाच पट्ट्यात, तर साइडवेज | a flat plateau: the line goes up and down inside one highlighted strip, SIDEWAYS |
| V3 | डाऊ थिअरी: मोठा, मधला, छोटा | one mountain seen at three sizes: whole mountain "वर्षाहून जास्त", one valley "काही आठवडे / महिने", small stones on the path "काही दिवस"; PRIMARY / SECONDARY / MINOR in small caps |
| Loop 1 closes | म्हणून आज पडला, तरी मोठा ट्रेंड वरचा असू शकतो | back to the hook slope, marked as the small piece of the big mountain |
| Loop 3 | असाच टिकेल? खात्री नाही | the trail ends in fog with three dashed ways (up, flat, down) and "?"; stamp "खात्री नाही" |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | आधीचं टोक 130, नवं टोक 125. हायर हाय, की लोअर हाय? | two flags, 130 and 125, uncoloured, no answer; comment box types "HH की LH?"; Follow chip; next: फरशी आणि छत; end card DAY 06/20 |

## Fact-check table (checked 25 Dec 2026)
NSE module = NSE, NCFM "Technical Analysis Module" workbook: https://zerodha.com/z-connect/wp-content/uploads/2014/06/TA_wrkbk.pdf (PDF text read; NSE's own book, copy hosted by Zerodha; page = printed page number).
StockCharts = ChartSchool, "Dow Theory": https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory (page read; education site).
Varsity = Zerodha Varsity, "Dow Theory part 1": https://zerodha.com/varsity/chapter/dow-theory-part-1/ (first half of the page read; education site).

| Claim in voice / screen | Source | Status |
|---|---|---|
| Trend is read from tops and bottoms (टोकं, तळ) | NSE module p. 117: in an uptrend each successive peak and trough is higher than the earlier ones; p. 75 the same for a downtrend, lower | OK |
| Uptrend = higher highs + higher lows | NSE module p. 84 (series of higher highs and higher lows), p. 117, p. 128 (Dow theory). StockCharts: same | OK; voice says "असं पुन्हा पुन्हा": a series, not one swing |
| Downtrend = lower highs + lower lows | NSE module p. 84, p. 75, p. 128. StockCharts: same | OK |
| Sideways = price stays inside one band | NSE module p. 84: a trading range when neither an uptrend nor a downtrend is established; Varsity: sideways = trading in a range | OK |
| 100, 120, 110, 130, 115: HH and HL | invented example. 130 > 120 = higher high; 115 > 110 = higher low | OK, label "उदाहरण", no company name, no real price |
| "डाऊ थिअरी सांगते, ट्रेंड तीन असतात" | NSE module p. 128: primary, secondary, minor | OK |
| मोठा: वर्षाहून जास्त | NSE module p. 128: primary lasts more than a year. Varsity: a year to several years | OK. StockCharts gives a wider range (a few months to many years); we follow the NSE book |
| मधला: काही आठवडे किंवा महिने | NSE module p. 129: three weeks to three months. Varsity: a few weeks to several months. StockCharts: a few weeks to a few months | OK |
| छोटा: काही दिवसांचा | NSE module p. 130: one day to three weeks. StockCharts: a few hours to a few days, usually not more than about a week | OK as a short form |
| "आज पडला, तरी मोठा ट्रेंड वरचा असू शकतो" | NSE module p. 129: corrections happen inside a rising primary trend; p. 132: prices do not move in one straight line, up one day and maybe down the next | OK; "असू शकतो", not "असतो" |
| "खात्री नाही. ट्रेंड कधीही बदलू शकतो" | NSE module p. 84: it is sometimes difficult to say when a trend will stop and a range will begin | OK. The book also tells traders to trade with the primary trend (p. 128, 132): left out on purpose, it is a trading rule |
| Quiz: 130 then 125 | invented. 125 < 130 = lower high | OK; one lower high is not called a downtrend or a sell sign |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; no entry / exit, no "trend is your friend", no broker or app in the voice. Varsity is a broker's site: not named on screen | OK |

## Kept out (series plan)
Support / resistance and trendline (day 7), candle patterns (days 8-9), volume and breakout (day 10), moving averages (day 11), multi-timeframe method (series 3), Dow phases and index confirmation, trading rules.

## Alt hooks
1. चार्ट बघून ट्रेंड ओळखायला, फक्त दोन गोष्टी लागतात. टोकं, आणि तळ.
2. भाव वर जातोय, की खाली? एका दिवसाकडे बघून सांगितलं, तर फसाल.
3. डोंगर चढताना, मध्ये उतार लागतो. म्हणजे आपण खाली चाललो का?

## Short caption
Trend कसा ओळखायचा? ⛰️ Day 6/20
◾ Uptrend = Higher High (HH) + Higher Low (HL)
◾ Downtrend = Lower High (LH) + Lower Low (LL)
◾ भाव एकाच पट्ट्यात फिरतोय = Sideways
◾ Dow theory चे 3 trend: मोठा (वर्षाहून जास्त), मधला (काही आठवडे किंवा महिने), छोटा (काही दिवस)
◾ एक दोन दिवस भाव पडला, म्हणजे मोठा trend बदलला असं नाही. पण trend कधीही बदलू शकतो
Quiz: आधीचं टोक 130, नवं टोक 125. HH की LH? Comment करा आणि उद्याच्या भागासाठी follow करा (Day 7: फरशी आणि छत).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module)
#stockmarketmarathi #trend #sharebazar #tradingmarathi #मराठी

## YouTube
### Title
Trend कसा ओळखायचा? Higher High, Higher Low सोप्या भाषेत | Day 6/20 #Shorts
### Description
भाव दोन दिवस पडला, तरी trend वरचा असू शकतो. कसं? Trend दिसतो टोकांमध्ये आणि तळांमध्ये. उदाहरण: भाव 100 वरून 120 ला गेला, 110 ला आला, मग 130 ला चढला आणि 115 लाच थांबला. नवं टोक आधीच्या वर = higher high, नवा तळ आधीच्या वर = higher low. असं पुन्हा पुन्हा झालं तर uptrend. उलट झालं (lower high, lower low) तर downtrend. भाव एकाच पट्ट्यात फिरत राहिला तर sideways. Dow theory नुसार trend तीन: मोठा (primary) वर्षाहून जास्त, मधला (secondary) काही आठवडे किंवा महिने, छोटा (minor) काही दिवसांचा. कोणताही trend कधीही बदलू शकतो, खात्री नाही. Quiz: आधीचं टोक 130, नवं टोक 125. Higher high की lower high? Comment मध्ये लिहा. 20 दिवसांच्या मराठी trading series चा हा Day 6. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module.
### Tags
trend marathi, uptrend downtrend, higher high higher low, lower high lower low, sideways market, dow theory marathi, technical analysis marathi, trend कसा ओळखायचा, अपट्रेंड म्हणजे काय, टेक्निकल ॲनालिसिस मराठी, share market marathi, stock market marathi, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
