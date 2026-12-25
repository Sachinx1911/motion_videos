# Ep 04: एक Candle काय सांगते? (Day 4 of 20) script OK 25 Dec 2026 (the user recorded it as written), storyboard waiting for OK

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea = ONE big candle that stays in the middle for the whole reel while a price ruler (90 to 120) runs down the left; ep02 was a chain, ep03 a split page. It opens as a real wax candle (मेणबत्ती) that turns into the chart candle, so "body" and "wick" explain themselves. Tone: informal "तुम्ही", calm, teacher with a pencil. Format: chain-reveal (one candle, 4 prices → line graph shows only 1 → build the candle price by price → colour rule → "green = goes up tomorrow?" twist → quiz).

## ElevenLabs
```
[curious] ही एक कॅन्डल. हिच्यात चार भाव लपलेत. वाचता येतात तुम्हाला?
[confident] साधा लाइन ग्राफ दाखवतो, फक्त बंद भाव. पण दिवसात भाव किती वर गेला, किती खाली आला? ते दाखवते कॅन्डल.
समजा, ही एका दिवसाची कॅन्डल. शेअर उघडला, शंभर रुपयांना. हा ओपन. सगळ्यात वर गेला, एकशे वीसला. हा हाय. सगळ्यात खाली आला, नव्वदला. हा लो. आणि बंद झाला, एकशे दहाला. हा क्लोज.
ओपन ते क्लोज, हा जाड भाग म्हणजे बॉडी. आणि या बारीक रेषा म्हणजे विक, मेणबत्तीच्या वातीसारख्या.
मग रंग कसा ठरतो? क्लोज ओपनच्या वर, तर हिरवी. क्लोज ओपनच्या खाली, तर लाल.
[slowly] म्हणजे हिरवी कॅन्डल दिसली, की उद्या भाव वाढणार? नाही. कॅन्डल सांगते, काय झालं. पुढे काय होणार, ते नाही.
हा सल्ला नाही, फक्त माहिती.
[playful] आता तुम्ही सांगा. शेअर उघडला शंभरला, बंद झाला नव्वदला. कॅन्डल हिरवी, की लाल? कमेंटमध्ये लिहा. आणि उद्यासाठी फॉलो करा.
```

## Length
Words: 132 (counted). By ep02 and ep03 rates (Bunty, after the pause trim) the estimate was 50 to 56 s; the real voice is 52.1 s, plus about 4 s end card = 56 s. Studio QC range 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs "Bunty - Punchy, Crisp and Reel King" (PVC, stability 50, similarity 75, v4), file of 25 Dec 2026. Raw 60.4 s → pause trim `vo_t.wav` 52.1 s (never sped up) → `cue_words.json` (mlx-whisper) → `site/cues.js` (all 132 script words, 4 times interpolated).
- Every number and term is there (100, 120, 90, 110, 100, 90; ओपन, हाय, लो, क्लोज, बॉडी, विक). Whisper heard three words differently, times in the trimmed voice, worth one listen: 2.3 "वाचता येतात" → "वास्ता यता", 43.5 "फक्त" → "भक्त" (same in ep01 and ep02), 45.5 "उघडला" → "उखडला" (the first one at 12.5 is right).

## End card
DAY 04/20 · एक Candle काय सांगते? · @mr.sachinx191 chip + Follow · COMMENT: हिरवी की लाल? (Open 100, Close 90) · उद्या: 1 मिनिट की 1 दिवस? · small line: हा सल्ला नाही, फक्त माहिती · Source: NSE Technical Analysis Module

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | ही एक कॅन्डल. चार भाव लपलेत. वाचता येतात? | frame 1: big ink wax candle with flame, headline "1 CANDLE = 4 भाव"; flame goes out, the wax turns into a green chart candle, four empty "?" tags at its four levels |
| V1 | लाइन ग्राफ… फक्त बंद भाव | a line graph is drawn dot by dot, each dot tagged "बंद भाव"; note "LINE GRAPH = 1 भाव" |
| Loop 1 | दिवसात किती वर गेला, किती खाली आला? ते दाखवते कॅन्डल | a "?" above and below one dot; that dot opens into a candle; "CANDLE = 4 भाव" |
| V2 | उघडला 100, वर 120, खाली 90, बंद 110 | price ruler on the left, a small pencil point moves on each cue and leaves the marks OPEN 100, HIGH 120, LOW 90, CLOSE 110; the "?" tags turn into numbers one by one; label "उदाहरण · 1 दिवस" |
| V2 | जाड भाग = बॉडी, बारीक रेषा = विक | bracket OPEN to CLOSE "BODY" fills in; both thin lines get the highlighter "WICK"; the wax candle returns small beside it, its wick marked |
| V3 | रंग कसा ठरतो? हिरवी / लाल | two candles side by side: CLOSE above OPEN = green, CLOSE below OPEN = red, the arrow flips; small note "बहुतेक charts वर" |
| Loop 2 | हिरवी दिसली, की उद्या भाव वाढणार? नाही. | the green candle with an empty dashed box "उद्या ?" next to it; a red slash on "नाही" |
| V3 | सांगते काय झालं, पुढे काय होणार ते नाही | page turns: left "काय झालं ✓" with the candle, right "पुढे काय? ✗" blank graph paper |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | उघडला 100, बंद 90. हिरवी की लाल? | uncoloured candle, OPEN 100 on top, CLOSE 90 below, green and red ink pots; comment box types "?"; Follow chip; end card DAY 04/20. The answer is never shown |

## Fact-check table (checked 25 Dec 2026)
NSE module = NSE, NCFM "Technical Analysis Module" workbook (PDF text read, chapter "Types of charts", pages 16 to 20): https://zerodha.com/z-connect/wp-content/uploads/2014/06/TA_wrkbk.pdf (NSE's own book, copy hosted by Zerodha; no copy found on nseindia.com, and no SEBI page that defines a candle)

| Claim in voice / screen | Source | Status |
|---|---|---|
| "हिच्यात चार भाव" | NSE module p. 18: a candlestick displays the open, high, low and closing prices | OK |
| "लाइन ग्राफ दाखवतो फक्त बंद भाव" | NSE module p. 16: line charts connect the closing prices over a period | OK (some apps let you plot another price; the normal line chart is the close) |
| "ही एका दिवसाची कॅन्डल" | NSE module p. 18: each candlestick represents one period, e.g. a day | OK; screen label "1 दिवस". Other periods = day 5 |
| "ओपन ते क्लोज, जाड भाग म्हणजे बॉडी" | NSE module p. 19: the filled or hollow part is "the body" / "real body", between open and close | OK |
| "बारीक रेषा म्हणजे विक" + high at the top, low at the bottom | NSE module p. 19: thin lines above and below the body, "shadows", also "wicks" and "tails"; top of the upper one = high, bottom of the lower one = low | OK |
| "क्लोज ओपनच्या वर, तर हिरवी, खाली तर लाल" | NSE module p. 19: the rule (close above open / below open) is the same, but the book prints it as hollow / filled. Green / red is the usual colour on today's Indian charts: https://gale.in/how-to-read-candlestick-charts/ and other education sites (search extracts, not official) | OK as a convention; screen note "बहुतेक charts वर". A few platforms use other colours |
| Colour compares close with the OPEN of the same candle, not with yesterday's close | same rule; a red candle can still close above yesterday | voice says "ओपनच्या"; yesterday's close is day 13, not mentioned here |
| Example 100 / 120 / 90 / 110 | invented. Checked in python: low 90 <= open 100, close 110 <= high 120, close above open = green | OK, label "उदाहरण", no company name |
| Quiz: open 100, close 90 | close below open = red | answer = लाल; not shown in the video or the caption |
| "दिवसात किती वर, किती खाली… दाखवते कॅन्डल" | gives the highest and lowest price, not the order or the path in between. The voice does not claim the whole day's story | OK; storyboard must not say "पूर्ण दिवसाची गोष्ट" |
| "हिरवी म्हणजे उद्या भाव वाढणार? नाही" | logic: the candle is built only from prices already traded. NSE module p. 21 says candles give a picture of short-term psychology, "studying the effect, not the cause" | OK, neutral, no prediction |
| "बंद भाव" is not always the very last trade | on NSE / BSE the official daily close comes from a closing auction for F&O stocks (SEBI circular 16 Jan 2026, live from 3 Aug 2026, revised 15 Oct 2026) and from the last 30 minutes' average price for the others. Read in search extracts only: https://www.corplawupdates.in/updates/sebi-closing-auction-session-final-framework-cas-october-2026-2 | so the voice says "बंद झाला / बंद भाव", never "शेवटचा व्यवहार". Last price vs close = day 14, check the circular itself then |
| Origin of candles (Japan, rice trader Homma) | the popular story is disputed (Steve Nison: unlikely that Homma used candle charts) | left out |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; no broker or app name, no real chart | OK |

## Kept out (series plan)
Bar graph, last price (day 14), previous close and gap (day 13), hammer / doji and other patterns (days 8-9), timeframes (day 5).

## Alt hooks
1. या एका कॅन्डलमध्ये चार आकडे आहेत. तुम्हाला किती दिसतात?
2. लाइन ग्राफ एक भाव दाखवतो, कॅन्डल चार. कोणते चार?
3. हिरवी कॅन्डल म्हणजे उद्या भाव वाढणार? थांबा, आधी हे बघा.

## Short caption
एक Candle काय सांगते? 🕯️ Day 4/20
◾ 1 candle = 4 भाव: Open (उघडला), High (सगळ्यात वर), Low (सगळ्यात खाली), Close (बंद झाला)
◾ जाड भाग = Body (Open ते Close), बारीक रेषा = Wick
◾ Close वर = हिरवी, Close खाली = लाल (तुलना त्याच candle च्या Open शी)
◾ Candle सांगते काय झालं, पुढे काय होणार ते नाही
Quiz: Open 100, Close 90. Candle हिरवी की लाल? Comment करा आणि उद्याच्या भागासाठी follow करा (Day 5: 1 मिनिट की 1 दिवस?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module)
#stockmarketmarathi #candlestick #sharebazar #tradingmarathi #मराठी

## YouTube
### Title
एक Candle काय सांगते? Open, High, Low, Close सोप्या मराठीत | Day 4/20 #Shorts
### Description
एका candle मध्ये चार भाव असतात: Open, High, Low आणि Close. साधा line graph फक्त बंद भाव दाखवतो, candlestick मात्र दिवसात भाव किती वर गेला आणि किती खाली आला ते पण दाखवते. उदाहरण: शेअर 100 ला उघडला, सगळ्यात वर 120, सगळ्यात खाली 90, आणि 110 ला बंद झाला. Open ते Close हा जाड भाग म्हणजे body, वरच्या आणि खालच्या बारीक रेषा म्हणजे wick. Close हा Open च्या वर असेल तर candle हिरवी, खाली असेल तर लाल (बहुतेक charts वर). हिरवी candle म्हणजे उद्या भाव वाढणारच असं नाही: candle सांगते काय झालं, पुढे काय होणार ते नाही. Quiz: Open 100, Close 90, candle हिरवी की लाल? Comment मध्ये लिहा. 20 दिवसांच्या मराठी trading series चा हा Day 4. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; आकडे फक्त उदाहरण. Source: NSE Technical Analysis Module.
### Tags
candlestick chart marathi, candle काय सांगते, कॅन्डलस्टिक मराठी, open high low close marathi, body and wick, green candle red candle, line chart vs candlestick, technical analysis marathi, share market marathi, stock market marathi, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
