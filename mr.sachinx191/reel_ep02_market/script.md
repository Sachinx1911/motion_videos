# Ep 02: शेअर बाजार चालतो कसा? (Day 2 of 20) APPROVED 23 Dec 2026 (user: "Script OK")

Look (final, user 23 Dec 2026): Paper Market, see HANDOVER.md. First idea was: `../look.md` (same underwater teal world as ep01, chart cards, ALL CAPS headline with one accent word gold / cyan / red, no hard cuts, ambient bed + whoosh + sub-hits). This episode's middle = one "chain" that the camera follows down: YOU → BROKER → EXCHANGE → match → DEMAT, SEBI watching from above, then an order book that tips the price up and down. Tone: informal "तुम्ही", confident, calm. Format: chain-reveal (hook question, "नाही" twist, chain build, insight close).

## ElevenLabs
```
[curious] तुम्ही एक शेअर विकत घेतला. तो विकला कोणी? कंपनीने? नाही.
[confident] रोजच्या बाजारात, तो विकतो दुसरा एखादा गुंतवणूकदार. शेअर बाजार म्हणजे, घेणारा आणि विकणारा यांची भेट.
ही भेट होते एक्सचेंजवर. भारतात दोन मोठे एक्सचेंज, एनएसई आणि बीएसई. बीएसई तर, दीडशे वर्षांहून जुनं आहे.
पण तुम्ही थेट एक्सचेंजवर जाऊ शकत नाही. मग शेअर येतो कसा?
तुमची ऑर्डर जाते ब्रोकरकडे, तिथून एक्सचेंजवर. तिथे विकणाऱ्याशी जोडी जुळते. आणि दुसऱ्याच दिवशी, शेअर येऊन बसतो तुमच्या डीमॅट अकाउंटमध्ये, शेअरच्या डिजिटल तिजोरीत.
आज भारतात अशी चोवीस कोटींहून जास्त डीमॅट अकाउंट्स आहेत. आणि या सगळ्यावर नजर ठेवते, सेबी.
[slowly] मग शेअरची किंमत ठरवतं कोण? कंपनी नाही, सेबी पण नाही.
घेणारे जास्त, तर भाव वर. विकणारे जास्त, तर भाव खाली. म्हणजे, मागणी आणि पुरवठा.
हा सल्ला नाही, फक्त माहिती.
[playful] ही साखळी समजली असेल, तर कमेंटमध्ये लिहा, मार्केट. आणि उद्यासाठी फॉलो करा.
```

## Length
Words: 131 → ep01 rate (125 words = 52.3 s after pause trim) gives about 55 s + about 4 s end card. Studio QC range 30-90 s OK. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs "Bunty - Punchy, Crisp and Reel King" (PVC, stability 50, similarity 75, v4), file of 23 Dec 2026 15:14. Raw 62.9 s → pause trim `vo_t.wav` 55.2 s (never sped up) → `cue_words.json` (mlx-whisper) → `site/cues.js` (make_cues_js.py, all 131 script words aligned).
- Whisper (Marathi) wrote some words in Hindi spelling: 0:14 and 0:53 "आणि" → "और", 0:17 "आहे" → "है", "नाही" → "नहीं" (0:19, 0:40, 0:41, 0:48), 0:49 "फक्त" → "भक्त" (same as ep01). The user checks these by ear (times = trimmed voice).
- Watch words for Whisper: एनएसई, बीएसई, डीमॅट, सेबी, मार्केट (English terms; ep01 Whisper missed English words, fix their times by hand if needed).

## End card
DAY 02/20 · शेअर बाजार चालतो कसा? · @mr.sachinx191 chip + Follow · COMMENT: MARKET · उद्या: ट्रेडिंग की इन्व्हेस्टिंग? · small line: हा सल्ला नाही, फक्त माहिती · Source: SEBI Capital Market Snapshot Nov 2026; BSE; SEBI T+1

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | तुम्ही एक शेअर विकत घेतला. तो विकला कोणी? कंपनीने? नाही. | underwater teal, a glowing share card (drawn, no name: "SHARE") drifts in; "हा शेअर / विकला कोणी?" (कोणी gold); a "COMPANY?" chip appears and gets a red cross on "नाही" |
| V1 | दुसरा एखादा गुंतवणूकदार… घेणारा आणि विकणारा यांची भेट | two simple diver figures swim in from left (BUYER, green) and right (SELLER, red), meet in the centre; headline "BUYER + SELLER / = बाजार." (बाजार cyan) |
| V1 | ही भेट होते एक्सचेंजवर… एनएसई, बीएसई… दीडशे वर्षांहून जुनं | the meeting point becomes a glass "EXCHANGE" card; two text pills NSE / BSE (text only, no logos); BSE pill flips to "1875 · 150+ वर्षं" |
| Loop 1 | पण तुम्ही थेट एक्सचेंजवर जाऊ शकत नाही. मग शेअर येतो कसा? | a glass wall closes between YOU and EXCHANGE (red lock line); "मग शेअर / येतो कसा?" |
| V2 | ऑर्डर → ब्रोकर → एक्सचेंज → जोडी → डीमॅट | camera follows one glowing order dot down a cyan chain: YOU → BROKER (pill "SEBI-registered") → EXCHANGE (order meets a red sell dot, "MATCH ✓") → DEMAT vault card ("डिजिटल तिजोरी", pill "T+1 · पुढचा trading दिवस") |
| V2 | चोवीस कोटींहून जास्त डीमॅट अकाउंट्स… नजर ठेवते सेबी | counter ticks 0 → "24 कोटी+" DEMAT ACCOUNTS, source pill "SEBI · Nov 2026"; camera pulls up: a SEBI shield/eye glows above the whole chain, label "REGULATOR" |
| Loop 2 | मग शेअरची किंमत ठरवतं कोण? कंपनी नाही, सेबी पण नाही. | chips COMPANY and SEBI each get a soft cross; "किंमत / ठरवतं कोण?" (किंमत gold) |
| V3 | घेणारे जास्त, भाव वर… विकणारे जास्त, भाव खाली… मागणी आणि पुरवठा | example order book card ("उदाहरण", no stock name): green BUY bars grow → price line + candles go up; red SELL bars grow → line goes down; big balance/scale tips both ways; headline "DEMAND vs SUPPLY" (DEMAND green, SUPPLY red) + "मागणी आणि पुरवठा" |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | small calm pill under the card, white on dark glass, 2 s |
| CTA | कमेंट: मार्केट + फॉलो | engine/cta.js comment box types "MARKET" (big gold), handle chip + Follow flip; end card DAY 02/20 with water reflection |

## Fact-check table (checked 23 Dec 2026)
| Claim in voice / screen | Source | Status |
|---|---|---|
| "भारतात दोन मोठे एक्सचेंज, NSE आणि BSE" (equity) | NSE and BSE are the two main SEBI-recognised stock exchanges for equity (MSEI is small); NSE investor presentation 3 Nov 2026, BSE company overview | OK |
| "BSE दीडशे वर्षांहून जुनं" | bseindia.com company overview: "Founded in 1875, BSE is Asia's oldest exchange"; History & Milestones: 9 Jul 1875 (151 years in Dec 2026) | OK |
| "रोजच्या बाजारात तो विकतो दुसरा एखादा गुंतवणूकदार", "कंपनीने? नाही." | secondary market: trades on the exchange are between investors; the company sells shares only in an IPO / offer. "रोजच्या बाजारात" keeps it true | OK (caption mentions IPO is the exception) |
| "थेट एक्सचेंजवर जाऊ शकत नाही", "ऑर्डर जाते ब्रोकरकडे" | only trading members (SEBI-registered stock brokers) can place orders on NSE/BSE; investors trade through a broker | OK |
| "जोडी जुळते" | exchange order book matches buy and sell orders automatically (price-time priority) | OK (simplified) |
| "दुसऱ्याच दिवशी शेअर डीमॅटमध्ये" | T+1 rolling settlement for all stocks since 27 Jan 2023 (SEBI circular 7 Sep 2021 CIR/2021/628; NSE circular NSE/CMTR/54992; SEBI 21 Mar 2024 T+0 circular confirms full T+1). Screen: "T+1 · पुढचा trading दिवस" | OK (clearing corporation step left out for simplicity) |
| "डीमॅट = डिजिटल तिजोरी", NSDL / CDSL | demat accounts are held with the two depositories NSDL and CDSL through a depository participant | OK (NSDL / CDSL names on screen only) |
| "चोवीस कोटींहून जास्त डीमॅट अकाउंट्स" | SEBI Capital Market Snapshot, Dec 2026 bulletin (sebi.gov.in, PDF text read): "DEMAT ACCOUNTS 246.5 mn, Nov-26" = 24.65 crore. CDSL release 23 Dec 2026: CDSL alone > 20 crore, India total near 25 crore (news copies) | OK |
| Accounts are not people | NSE release 19 Dec 2026 (news copies): 14 crore unique investors (PANs) on 17 Dec 2026, 28 crore client codes; NSE investor presentation 3 Nov 2026: 13.7 crore on 30 Sep 2026 | not in voice; say "accounts", never "लोक" |
| "नजर ठेवते सेबी" | SEBI = statutory market regulator under the SEBI Act, 1992 | OK |
| "किंमत कंपनी नाही, सेबी पण नाही ठरवत" | price is discovered by buy and sell orders on the exchange; SEBI / exchanges only set rules (e.g. price bands) | OK |
| "घेणारे जास्त भाव वर, विकणारे जास्त भाव खाली" | demand and supply in the order book (simplified: more buying pressure than selling) | OK (education simplification) |
| Charts / order book | drawn example data, label "उदाहरण", no named security, no recent prices (SEBI 29 Jan 2025 circular for education-only persons) | OK |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; no broker or app name shown | OK |

## Alt hooks
1. तुम्ही शेअर घेतला, पण पैसे कंपनीला नाही गेले. मग कोणाला?
2. शेअरचा भाव कोण ठरवतं? कंपनी नाही, सेबी नाही. मग कोण?
3. एक बटण दाबलं, आणि दुसऱ्या दिवशी शेअर तुमच्या खात्यात. मधे काय घडतं?

## Short caption
शेअर बाजार चालतो कसा? 📒 Day 2/20
◾ तुम्ही शेअर घेता तेव्हा तो रोजच्या बाजारात दुसरा गुंतवणूकदार विकतो (कंपनी फक्त IPO मध्ये विकते)
◾ साखळी: तुम्ही → Broker → Exchange (NSE / BSE) → Demat (NSDL / CDSL), settlement T+1
◾ भारतात 24 कोटींहून जास्त demat accounts (SEBI, Nov 2026); सगळ्यावर नजर SEBI ची
◾ भाव ठरवतात घेणारे आणि विकणारे: मागणी आणि पुरवठा
Comment करा: "Market" आणि उद्याच्या भागासाठी follow करा (Day 3: ट्रेडिंग की इन्व्हेस्टिंग?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. Source: SEBI, BSE, NSE)
#stockmarketmarathi #sharebazar #tradingmarathi #financialeducation #मराठी

## YouTube
### Title
शेअर बाजार चालतो कसा? Broker, NSE, BSE, Demat, SEBI सोप्या मराठीत | Day 2/20 #Shorts
### Description
तुम्ही शेअर विकत घेता, तेव्हा तो रोजच्या बाजारात कंपनी नाही, तर दुसरा एखादा गुंतवणूकदार विकतो. तुमची order broker कडे जाते, तिथून exchange (NSE किंवा BSE) वर, तिथे विकणाऱ्याच्या order शी जोडी जुळते, आणि T+1 settlement मध्ये शेअर तुमच्या demat account मध्ये (NSDL / CDSL) येतो. SEBI च्या आकडेवारीनुसार नोव्हेंबर 2026 अखेर भारतात 24.6 कोटी demat accounts होते. BSE ची स्थापना 1875 ची. आणि शेअरचा भाव ठरवतात घेणारे आणि विकणारे: मागणी आणि पुरवठा. 20 दिवसांच्या मराठी trading series चा हा Day 2. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही. Sources: SEBI Capital Market Snapshot (Dec 2026 bulletin), BSE company overview, SEBI T+1 circulars.
### Tags
share market marathi, stock market marathi, शेअर बाजार कसा चालतो, how stock market works marathi, NSE BSE marathi, demat account marathi, SEBI marathi, broker marathi, T+1 settlement, demand and supply share price, trading for beginners marathi, शेअर बाजार, ट्रेडिंग मराठी, मराठी
