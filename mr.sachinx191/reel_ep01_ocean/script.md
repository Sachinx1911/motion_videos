# Ep 01: ट्रेडिंग म्हणजे समुद्र (series trailer) DRAFT 1, 21 Dec 2026, waiting for the user's OK + voice

Look: `../look.md` (copy of the Hindi reference structure: boat → dive → dark trench → chart card → 20 days → depth line → topic cards → CTA). Tone: informal "तुम्ही", confident, calm.

## ElevenLabs
```
[excited] ट्रेडिंग म्हणजे एक समुद्र आहे. इथे हवा तितका पैसा कमवायची संधी दिसते.
[softly] पण लक्षात ठेवा, खोली न समजता जितके आत जाल, तितका बुडण्याचा धोका वाढतो.
हा धोका किती मोठा आहे? सेबीचा अभ्यास बघा.
[slowly] तीन वर्षांत, एफ अँड ओ ट्रेडिंग करणाऱ्या एक कोटीहून जास्त लोकांपैकी, शंभरातले त्र्याण्णव लोक तोट्यात गेले. सरासरी तोटा, प्रत्येकी जवळपास दोन लाख रुपये.
मग या समुद्रात उतरायचं, तर आधी काय शिकायचं?
खोली. मार्केट कसं चालतं, स्वतःवर ताबा कसा ठेवायचा, आणि रिस्क किती घ्यायची.
[excited] म्हणून पुढचे वीस दिवस, आपण ट्रेडिंग अगदी शून्यापासून समजून घेणार आहोत.
कँडलस्टिक, प्राइस ॲक्शन, सपोर्ट आणि रेझिस्टन्स, मार्केट स्ट्रक्चर, लिक्विडिटी, आणि रिस्क मॅनेजमेंट.
रोज एक नवा कॉन्सेप्ट, सोप्या भाषेत, चार्टच्या उदाहरणासह.
हा सल्ला नाही, फक्त माहिती.
[playful] तुम्ही तयार असाल, तर कमेंटमध्ये लिहा, रेडी. आणि पुढच्या भागासाठी फॉलो करा.
```

## Length
Words: 125 → about 50-52 s at the reference pace (2.4 words/s) + about 4 s end card. Studio QC range 30-90 s OK. Voice never sped up; only pauses trimmed.

## Voice (21 Dec 2026)
- `vo.mp3` = ElevenLabs "Bunty - Punchy, Crisp and Reel King" (PVC, stability 50, similarity 75, v4). Raw 58.0 s, 18 pauses of 0.3-0.6 s (7.8 s total) → about 52-53 s after pause trim (reference 51.4 s). Never sped up.
- Whisper large-v3 + turbo (mr and hi, full file and short clips) all hear 2 words wrong: 0:05 "पण लक्षात" → "कोण/कुण लक्षा", 0:50 "फक्त माहिती" → "भक्त माहिती". Rest OK (93 = "त्र्याण्णव" heard as "त्रैन्नों", acceptable). Waiting for the user to listen; if wrong, regenerate only those 2 lines and splice.

## End card
20 दिवस. एक प्रवास. · @mr.sachinx191 chip + Follow · COMMENT: READY · FOLLOW करा पुढच्या भागासाठी · small line: हा सल्ला नाही, फक्त माहिती · Source: SEBI study, 23 Sep 2024 (FY22-FY24)

## Beats (reference order; our 7-beat map in brackets)
| Beat | Line | On screen (look.md) |
|---|---|---|
| Promise | ट्रेडिंग म्हणजे एक समुद्र… संधी दिसते | cartoon boy fishing in a boat, ₹500 notes float in the turquoise water; "ट्रेडिंग म्हणजे / समुद्र." (समुद्र gold); notes swirl into a cloud "संधी" |
| V1 | खोली न समजता… बुडण्याचा धोका | boy dives; camera follows him into the dark trench; depth meter -10 m → -60 m turns red; "खोली समजा / मगच DIVE करा." (खोली cyan, DIVE red) |
| Loop 1 | धोका किती मोठा? सेबीचा अभ्यास | dark; a glass card opens with header "SEBI STUDY · FY22-FY24" |
| V2 | एक कोटीहून जास्त… 93 तोट्यात… दोन लाख | 100 small person icons fill a 10x10 grid, 93 turn red one row at a time, counter "93%"; second line "सरासरी तोटा ≈ ₹2 लाख / प्रत्येकी"; source pill "SEBI PR 22/2024" |
| Loop 2 | आधी काय शिकायचं? | water-surface wipe up into the bright underwater scene with god rays; "आधी काय शिकायचं?" |
| V3 | खोली: मार्केट, ताबा, रिस्क | list "01 मार्केट समजणं · 02 स्वतःवर ताबा · 03 RISK CONTROL" over an example chart card (drawn data, label "उदाहरण"), checklist chip "Plan ✓ · Stop-loss ✓ · No FOMO ✓" |
| Series | पुढचे वीस दिवस… शून्यापासून | big "20" built from tiny candles; "20 दिवस." + day timeline dots 1-20; "शून्यापासून / मार्केट समजेपर्यंत." |
| Topics | Candlestick … Risk Management | vertical cyan depth line, rings at -5 m … -30 m light up one per topic; then one chart card per topic (~1.2 s each): CANDLESTICK, PRICE ACTION, SUPPORT & RESISTANCE, MARKET STRUCTURE, LIQUIDITY, RISK MANAGEMENT (1:3 box) |
| Method | रोज एक नवा कॉन्सेप्ट | "1 दिवस. 1 CONCEPT." over one card that builds a full example chart |
| Disclaimer | हा सल्ला नाही, फक्त माहिती | small calm pill under the chart, white on dark glass, stays 2 s |
| CTA | कमेंट: रेडी + फॉलो | comment box (engine/cta.js) types "READY" (big gold), handle chip + Follow flip; end card with water reflection |

## Fact-check table (checked 21 Dec 2026)
| Claim in voice / screen | Source | Status |
|---|---|---|
| "तीन वर्षांत" = FY22-FY24 (Apr 2021 - Mar 2024) | SEBI PR No. 22/2024, 23 Sep 2024, "Updated SEBI Study Reveals 93% of Individual Traders Incurred Losses in Equity F&O" (sebi.gov.in PDF, text read) | OK |
| "एक कोटीहून जास्त लोक" F&O traders | same PR: "93% of over 1 crore individual F&O traders" | OK |
| "शंभरातले त्र्याण्णव तोट्यात" | same PR: 93% incurred losses | OK |
| "सरासरी तोटा प्रत्येकी जवळपास दोन लाख" | same PR: "average losses of around ₹2 lakh per trader (inclusive of transaction costs)", over the 3 years | OK (screen says "3 वर्षांत, खर्चासह") |
| Not used: newer FY25 study (~91%, net loss ₹1,05,603 cr, 7 Jul 2025) and FY26 (87.7%) | news reports only, not read on sebi.gov.in | not in the script; could replace the hook figure if the user wants the newest year |
| ₹500 notes in the art, not ₹2000 | RBI 19 May 2023: ₹2000 notes withdrawn from circulation | OK |
| Charts | drawn example data, no named security, no recent prices (SEBI 29 Jan 2025 circular FAQ for education-only persons) | OK |
| No advice / no return promise | voice says "हा सल्ला नाही, फक्त माहिती"; no stock, no target, no "पैसे कमवा" promise ("संधी दिसते" + risk right after) | OK |

## Alt hooks
1. शंभर लोक F&O मध्ये उतरले, त्यातले त्र्याण्णव तोट्यात. तुम्ही उरलेल्या सात मध्ये असाल का?
2. ट्रेडिंगमध्ये पैसा आहे, हे खरं. पण पाण्याची खोली माहिती आहे का?
3. ट्रेडिंग सुरू करण्याआधी, हे वीस दिवस द्या.

## Short caption
ट्रेडिंग म्हणजे समुद्र 🌊 पैसा कमवायची संधी दिसते, पण खोली न समजता उतरलात तर धोका तितकाच मोठा.
◾ SEBI अभ्यास (FY22-FY24): F&O करणाऱ्या 1 कोटीहून जास्त लोकांपैकी 93% तोट्यात, सरासरी तोटा जवळपास ₹2 लाख प्रत्येकी (खर्चासह)
◾ पुढचे 20 दिवस, रोज एक concept: Candlestick, Price Action, Support & Resistance, Market Structure, Liquidity, Risk Management
◾ सोपी मराठी भाषा, chart च्या उदाहरणासह, अगदी शून्यापासून
Comment करा: "Ready" आणि पुढच्या भागासाठी follow करा.
(हा सल्ला नाही, फक्त माहिती. Buy/sell recommendation नाही. Source: SEBI PR 22/2024)
#stockmarketmarathi #tradingmarathi #sharebazar #financialeducation #मराठी

## YouTube
### Title
ट्रेडिंग म्हणजे समुद्र: 93% लोक तोट्यात का? 20 दिवसांची मराठी Trading Series | #Shorts
### Description
ट्रेडिंगमध्ये पैसा कमवायची संधी दिसते, पण खोली न समजता उतरलात तर बुडण्याचा धोका वाढतो. SEBI च्या 23 Sep 2024 च्या अभ्यासानुसार (FY22-FY24) equity F&O करणाऱ्या 1 कोटीहून जास्त individual traders पैकी 93% तोट्यात गेले, सरासरी तोटा जवळपास ₹2 लाख प्रत्येकी (transaction costs सह). म्हणून पुढचे 20 दिवस आपण ट्रेडिंग अगदी शून्यापासून समजून घेणार आहोत: Candlestick, Price Action, Support & Resistance, Market Structure, Liquidity आणि Risk Management, रोज एक concept, chart च्या उदाहरणासह. हा सल्ला नाही, फक्त माहिती; buy/sell recommendation नाही. Source: SEBI PR No. 22/2024.
### Tags
trading marathi, stock market marathi, share market marathi, trading for beginners marathi, SEBI F&O study, 93% traders loss, F&O loss, candlestick marathi, price action marathi, support resistance marathi, risk management trading, शेअर बाजार, ट्रेडिंग मराठी, मराठी
