# Day 01: शेअर म्हणजे नक्की काय? (Day 1 of 20) script OK 25 Dec 2026 (draft 1, unchanged)

Look: Paper Market (series rule): cream graph paper, ink drawings in code, highlighter on the key word. This episode's own idea = ONE big chocolate bar with 100 squares (10 x 10) made by an imaginary chocolate company: the bar is the company, one square is one share. The wrapper, the snapped square and its paper slip carry the whole reel. ep02 was a chain, ep03 a split page, ep04 one big candle, ep05 two chart sheets with a dial. Tone: informal "तुम्ही", calm, teacher with a pencil. Format: chain-reveal (chocolate → company → why it sells → 1 square of 100 → "free chocolate?" twist → 2 ways to gain → no guarantee → tomorrow).

## ElevenLabs
```
[curious] चॉकलेट तर सगळेच विकत घेतात. पण ते बनवणारी कंपनीच, थोडीशी विकत घेता आली तर?
[confident] घेता येते. कंपनीच्या त्या छोट्या भागालाच म्हणतात, शेअर.
पण कंपनी स्वतःचे भाग विकते कशाला? समजा, नवी फॅक्टरी उघडायची आहे. कर्ज घेतलं, तर व्याजासकट परत द्यावं लागतं. दुसरा मार्ग, शेअर विकून लोकांकडून पैसे उभे करायचे.
समजा, कंपनीचे एकूण शंभर शेअर. एक तुम्ही घेतला, पन्नास रुपयांना. कंपनीचा शंभरावा भाग तुमचा. तुम्ही झालात, छोटे मालक.
मग फुकट चॉकलेट मिळणार? नाही. मग मिळतं काय?
दोन गोष्टी मिळू शकतात. पहिली, भाव वाढला तर नफा. पन्नासचा शेअर साठला विकला, तर दहा रुपये वर. दुसरी, डिव्हिडंड. कंपनीने नफा वाटला, तर त्यात तुमचाही वाटा.
[slowly] पण खात्री, दोन्हीची नाही. धंदा बसला, तर पन्नासचा शेअर, चाळीसवरही येऊ शकतो.
हा सल्ला नाही, फक्त माहिती.
[playful] मग हा शेअर विकत मिळतो कुठे? ते उद्या. शेअर समजला असेल, तर कमेंटमध्ये लिहा, मालक. आणि फॉलो करा.
```

## Length
Words: 135 (counted). By the ep02 and ep04 rates (Bunty, after the pause trim) about 53 to 57 s, plus about 4 s end card = 57 to 61 s. Real voice 54.4 s, so the reel is about 58 s. Studio QC range 30-90 s. Voice never sped up; only pauses trimmed.

## Voice
- `vo.mp3` = ElevenLabs "Bunty - Punchy, Crisp and Reel King" (stability 50, similarity 75, v4), file of 25 Dec 2026 05:42 UTC. Raw 62.9 s → pause trim `vo_t.wav` 54.4 s (never sped up) → `cue_words.json` (mlx-whisper) → `site/cues.js` (all 135 script words, 8 times interpolated).
- Every number and term is there. Whisper first wrote "15" for पन्नास (22.3, 33.4, 43.9) and "44" for चाळीसवरही (44.8), so those clips were decoded again on their own: पन्नास, साठला, दहा, चाळीस all confirmed. Worth one listen: 0:21 "तुम्ही" (heard as "तुनी"), 0:53 "आणि" (heard as "और", same as ep02).

## Animation
23 paper pages on the voice cues (`site/scenes.js`), chocolate art kit at the end of `site/paper.js`. Reel 58.5 s.

## End card
DAY 01/20 · शेअर म्हणजे नक्की काय? · @mr.sachinx191 chip + Follow · COMMENT: मालक · उद्या: शेअर बाजार चालतो कसा? · small line: हा सल्ला नाही, फक्त माहिती · Source: SEBI, Beginner's Guide to the Capital Markets

## Beats (7-beat map)
| Beat | Line | On screen |
|---|---|---|
| Promise | चॉकलेट सगळेच घेतात. कंपनीच थोडीशी विकत घेता आली तर? | frame 1: a big ink chocolate bar in a torn wrapper, headline "चॉकलेट नाही, / कंपनी विकत?"; behind it the small factory that makes it; no brand name on the wrapper |
| V1 | छोट्या भागालाच म्हणतात, शेअर | the factory outline turns into the bar (company = bar), one square snaps off; tag "1 तुकडा = 1 SHARE" |
| Loop 1 | कंपनी स्वतःचे भाग विकते कशाला? | the owner with an empty plot sign "नवी FACTORY"; big "?" |
| V2 | कर्ज = व्याजासकट परत / शेअर विकून पैसे | two paper roads: left "कर्ज" (coins go out and come back with a "+ व्याज" coin), right "SHARE" (squares go out to people, coins come in, the factory is drawn brick by brick) |
| V2 | एकूण 100 शेअर, एक तुमचा, ₹50 | bar from above, 10 x 10, counter 100; one square turns gold, price slip "₹50", label "उदाहरण" |
| V2 | शंभरावा भाग तुमचा, छोटे मालक | "1 / 100 = 1%"; the series boy holds the gold square, badge "छोटा मालक" |
| Loop 2 | फुकट चॉकलेट मिळणार? नाही | the boy reaches for the shop shelf, the नाही stamp lands; "मग मिळतं काय?" |
| V3 | भाव वाढला तर नफा: 50 → 60 | card 1: slip ₹50 → ₹60, "+₹10", small "खर्च आणि कर वगळून" |
| V3 | डिव्हिडंड: नफा वाटला, तर तुमचाही वाटा | card 2: profit jar tips, one coin drops on every square of the bar, one on the gold one; small "कंपनीने जाहीर केला तरच" |
| V3 | खात्री नाही: 50 → 40 | both cards get a "खात्री ✗" stamp; slip ₹50 → ₹40, "-₹10" in red, the factory chimney goes quiet |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | calm paper slip, 2 s |
| CTA | विकत मिळतो कुठे? ते उद्या. कमेंट: मालक | the gold square with a signpost "कुठे?"; comment box types "मालक"; Follow chip; end card DAY 01/20 with उद्या: शेअर बाजार चालतो कसा? |

## Fact-check table (checked 25 Dec 2026)
Sources, text read in full:
- [A] SEBI, "Beginner's Guide to the Capital Markets" (PDF, Dec 2010): https://investor.sebi.gov.in/pdf/reference-material/beginners.pdf
- [B] SEBI and others, "Securities Market" booklet (PDF, Apr 2022): https://investor.sebi.gov.in/pdf/reference-material/languages/english/SM%20Booklet_English_SEBI%20-%20Final_8ap%202022_low.pdf
- [C] SEBI investor site, Understanding Shares: https://investor.sebi.gov.in/understandings_shares.html
- [D] SEBI, rights and responsibilities guide (PDF, 2008): https://www.sebi.gov.in/sebi_data/investors/assistance/rights-responsibilities/rights-and-responsibilities.pdf

| Claim in voice / screen | Source | Status |
|---|---|---|
| "कंपनीच्या छोट्या भागालाच म्हणतात शेअर" | [B] p. 3: equity shares "represent a share of ownership in a company"; [C]: shares are like owning a piece of a company | OK |
| "शेअर विकून लोकांकडून पैसे उभे करायचे" | [A] section Equity: shares are "issued by companies to raise capital"; [B] p. 4: companies raise funds by issuing shares to investors | OK. New shares issued by the company bring money to the company; a later sale between investors does not ([A]: such trades "do not reduce or alter the company's capital"). That is day 2 |
| "कर्ज घेतलं, तर व्याजासकट परत द्यावं लागतं" | [B] p. 3: debt is borrowed "and must be repaid"; [A] section Debt: interest at a fixed rate, repaid at maturity | OK. The voice does not say a loan is bad |
| "एकूण 100 शेअर, 1 तुमचा = शंभरावा भाग" | arithmetic: 1 / 100 = 1% | OK, label "उदाहरण". 100 = all shares after the sale (equity shares only). Real companies have lakhs or crores of shares |
| "तुम्ही झालात छोटे मालक" | [A]: "As a shareholder, you are part owner of the company" | OK |
| "फुकट चॉकलेट मिळणार? नाही" | Supreme Court, Bacha F. Guzdar v. CIT (28 Oct 1954): a shareholder has no interest in the property of the company, but has a right to share in its profits when they are distributed. Read in a search extract, not the full judgment: https://www.casemine.com/judgement/in/5609aaf0e4b014971140b485 | OK: part owner of the company, not of the goods on its shelf. (Some companies send gifts or coupons by choice; it is not a right) |
| "भाव वाढला तर नफा", 50 → 60 = 10 वर | [A]: when demand lifts the price you can sell higher than you bought; arithmetic 60 - 50 = 10 | OK, invented numbers, label "उदाहरण", screen "खर्च आणि कर वगळून" (day 17) |
| "डिव्हिडंड: कंपनीने नफा वाटला, तर तुमचाही वाटा" | [A]: dividend = "company's profit distributed to owners" | OK, said with "तर" |
| "खात्री दोन्हीची नाही" | [C]: how much and how often dividends are paid "is not guaranteed"; [D]: equity cannot be guaranteed with any income or growth | OK |
| "धंदा बसला, तर 50 चा शेअर 40 वरही येऊ शकतो" | [A], after the price-rise line: "The reverse is also true!"; [D]: capital grows with the company, "Vice versa is also true"; 40 - 50 = -10 | OK. The voice says "येऊ शकतो", one possible reason, not the only one, and 40 is not a floor |
| No advice / no promotion | voice says "हा सल्ला नाही, फक्त माहिती"; imaginary company, no brand on the wrapper, no broker or app; the CTA asks for a word, not for a company name | OK |

## Kept out (series plan)
Face value, right to vote, AGM, IPO, dividend yield (series 2); exchange, broker, demat, who sets the price (day 2); costs and tax (day 17).

## Alt hooks
1. 50 रुपयांत एका कंपनीचे मालक? ऐकायला खोटं वाटतं, पण शेअर म्हणजे तेच. (voice: पन्नास रुपयांत)
2. शेअर शेअर सगळेच म्हणतात. पण तो घेतल्यावर, नक्की काय विकत घेतलं?
3. कंपनी स्वतःचेच तुकडे का विकते?

## Short caption
शेअर म्हणजे नक्की काय? 🍫 Day 1/20
◾ Share = कंपनीचा एक छोटा भाग
◾ उदाहरण: एकूण 100 shares, 1 तुमचा = कंपनीचा 1% भाग तुमचा
◾ कंपनी shares का विकते? वाढीसाठी पैसे उभे करायला
◾ मिळू शकतात 2 गोष्टी: भाव वाढला तर नफा, आणि dividend (कंपनीने नफा वाटला तर)
◾ दोन्हीची खात्री नाही, भाव खाली पण येतो
समजलं असेल, तर comment मध्ये लिहा "मालक" आणि उद्याच्या भागासाठी follow करा (Day 2: शेअर बाजार चालतो कसा?).
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. कंपनी आणि आकडे फक्त उदाहरण. Source: SEBI Beginner's Guide to the Capital Markets)
#stockmarketmarathi #sharemarket #sharebazar #शेअरबाजार #मराठी

## YouTube
### Title
शेअर म्हणजे नक्की काय? 1 मिनिटात सोप्या मराठीत | Day 1/20 #Shorts
### Description
शेअर म्हणजे कंपनीचा एक छोटा भाग. उदाहरण: एका चॉकलेट कंपनीचे एकूण 100 shares आहेत आणि त्यातला 1 तुम्ही घेतला, तर कंपनीचा 1% भाग तुमचा, म्हणजे तुम्ही छोटे मालक. कंपनी shares का विकते? वाढीसाठी पैसे उभे करायला: कर्ज घेतलं तर ते व्याजासकट परत द्यावं लागतं, shares विकणं हा दुसरा मार्ग. Shareholder ला दोन गोष्टी मिळू शकतात: भाव वाढला तर नफा, आणि कंपनीने नफा वाटला तर dividend. पण दोन्हीची खात्री नाही: कंपनीचा धंदा बसला, तर भाव खाली पण येऊ शकतो. समजलं असेल तर comment मध्ये लिहा "मालक". 20 दिवसांच्या मराठी trading series चा हा Day 1. उद्या: शेअर बाजार चालतो कसा? हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही; कंपनी आणि आकडे फक्त उदाहरण. Source: SEBI Beginner's Guide to the Capital Markets.
### Tags
share म्हणजे काय, शेअर म्हणजे काय, what is a share marathi, share market marathi, stock market marathi, shareholder marathi, dividend म्हणजे काय, शेअर बाजार, share market basics marathi, share market for beginners marathi, equity share marathi, trading marathi, मराठी
