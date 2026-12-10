# Ganne ka juice - 1 glass Rs 20 (script v1, 11 Dec 2026)

Status: voice recorded by the user on 11 Dec 2026 as written (`vo.mp3`, ElevenLabs "Prashant", 275.5 s); video built from it.
Format: 16:9 (1920x1080), 4-5 min, Hindi/Hinglish, one video for YouTube + Instagram. Series template: `../references/ANALYSIS.md` section 2; earlier videos `../reel_chai_tapri/`, `../reel_auto_rickshaw/`.
Voice text, paste-ready for ElevenLabs: `vo_text.txt` (705 words; about 4 min 45 s at the pace of the auto voice, 2.48 words/s).

## Why Hyderabad
It is the only city where the two anchor figures have dated 2026 news sources that I opened and read: the price a juice vendor pays for cane (ChiniMandi, 20 May 2026: Rs 1,500 a quintal, Rs 1,300 the year before, cane trucked from Maharashtra and Kerala) and glass price + glasses per day + daily profit (The Hans India, 23 May 2026: Rs 20-40 a glass, 150-250 glasses, sales Rs 3,000-6,000, profit Rs 1,500-4,000 on peak days). Lemon price (Hans India, 3 May 2026) and petrol price are also Hyderabad figures. Delhi, Lucknow, Mumbai and Pune had no 2026 source for the vendor's cane price. Not found for Hyderabad: the glass size in ml, an official vending fee, the season's length.

## Fact table (check before voice)
Model stall: Hyderabad, busy road, peak summer day, Rs 20 glass (about 200 ml juice over ice), 250 glasses, owner + 1 helper, petrol-engine crusher. Season 4 months = 120 days.

| # | Item | Figure used | Per day | Per glass | Basis | Confidence |
|---|---|---|---|---|---|---|
| 1 | Sales | 250 glasses x Rs 20 | 5,000 | 20.00 | Hans India 23 May 2026: Rs 20-40 a glass, 150-250 glasses, Rs 3,000-6,000 a day. Rs 20 is the bottom of the price range, 250 the top of the volume range. The topic list's 300 had no source | PUBLISHED range; the pick is mine |
| 2 | Ganna | 100 kg (1 quintal) x Rs 15/kg; 0.4 kg per glass | 1,500 | 6.00 | Price: ChiniMandi 20 May 2026, Rs 1,500/quintal (No. 62 variety, stall near Mehdipatnam). Yield 50%: crusher studies measured 44-52% (443-515 g juice per kg); ICAR 2019: three 200 ml glasses from a 1.25 kg cane (48%). 100 kg -> 50 L -> 250 x 200 ml | Price PUBLISHED. Yield published research, I use the upper side. 200 ml per glass ESTIMATE |
| 2a | Mill cane (said for contrast) | FRP Rs 365/quintal, sugar season 2026-27, at 10.25% recovery | - | - | Cabinet decision, PIB release 5 May 2026 (read through news reports; PIB page blocked my fetch). 1,500 / 365 = 4.1 -> "chaar guna" | PUBLISHED (official) |
| 3 | Barf | 50 kg x ~Rs 5/kg | 250 | 1.00 | IndiaMART Hyderabad listings: 125 kg block Rs 200 to Rs 800 (Rs 1.6-6.4/kg, the two listings disagree fourfold). 50 kg a day and "half melts" are my assumption | ESTIMATE, weak |
| 4 | Nimbu, adrak, pudina, namak | ~25 lemons x Rs 8 + Rs 50 ginger/mint/kala namak | 250 | 1.00 | Lemon: Hans India 3 May 2026, "over Rs 100 for just 10 lemons" (retail). Quantities mine. No source for ginger/mint | Lemon price PUBLISHED, rest ESTIMATE |
| 5 | Glass | 250 ml paper cup, ~Rs 1 with wastage | 250 | 1.00 | IndiaMART Hyderabad: Rs 0.68-0.74 plain, Rs 1.10 for 210 GSM. Many stalls use washed glass tumblers instead: then this row is water + washing | LISTING |
| 6 | Machine | Petrol + engine oil Rs 250 (2 L x Rs 116.15 = 232 + oil) and the machine itself Rs 45,000 / 360 days (3 seasons) = 125 | 375 | 1.50 | Petrol Hyderabad Rs 116.15 (10 Dec 2026, price trackers). 2 L/day: a Pune cart, India Water Portal 2016; engine spec 600-750 ml/h under load. Machine: IndiaMART petrol / 2-in-1 crushers Rs 44,000-62,000; Hans India: machine + cart Rs 20,000-50,000 | Petrol price PUBLISHED. Litres, machine life ESTIMATE |
| 7 | Helper | Rs 500 a day | 500 | 2.00 | Street figure. Telangana unskilled minimum wage is about Rs 615/day (compliance site, G.O. not seen) | ESTIMATE |
| 8 | Jagah | rent / informal payments | 250 | 1.00 | No usable source: an undated IIPA paper says ~Rs 900/month informal rent in Hyderabad, old reports Rs 400-600/month to police; Pune 2016 cart rent ~Rs 500/day | ESTIMATE, weakest |
| 9 | Nuksaan | dried cane, spilled juice | 125 | 0.50 | 2.5% assumption. Research: cut cane loses weight and sugar after 24 h | ESTIMATE |
| 10 | Juice wala | what is left | 1,500 | 6.00 | 20.00 - 14.00. Hans India's "profit Rs 1,500-4,000 on peak days": we land at the low end because we use the lowest glass price | Arithmetic |

Checks (all exact):
- Per glass: 6 + 1 + 1 + 1 + 1.50 + 2 + 1 + 0.50 = 14.00; + 6.00 = 20.00. Per day: 1,500 + 250 + 250 + 250 + 375 + 500 + 250 + 125 = 3,500; + 1,500 = 5,000.
- Month: 5,000 x 30 = 1,50,000; 1,500 x 30 = 45,000.
- Season: 1,500 x 120 days = 1,80,000 (= 4 x 45,000). Spread over 12 months = 15,000. 1,50,000 / 15,000 = 10.
- Variable cost per glass 10.50 (rows 2-5, petrol 1.00, row 9), so a glass leaves 9.50. Fixed per day 875 (helper 500 + jagah 250 + machine 125).
- Bad day, 100 glasses: 950 - 875 = 75. Break-even 875 / 9.50 = 92.1 glasses (voice: "nabbe se zyada").
- Off-season, 80 glasses: 760 - 875 = -115 with the helper; 760 - 375 = +385 without him (voice says only "roz ka ghaata").

Left out on purpose: the owner's own food and room in the city, water, cart repair, fines / cart seizure. All make the real figure lower.

Open points for the user (weak figures, named):
1. Season = 4 months is an assumption. The only source is a 2016 Pune report (vendors "stay here for four months"). In Hyderabad some stalls run all year at low volume, so the "dedh lakh nahin, pandrah hazaar" line is true only for a stall that earns nothing in the other 8 months; the voice does not name the months and says "chaar mahine thela, aath mahine koi aur kaam". The 1,80,000 also assumes all 120 days are good days.
2. Rows 3 (ice), 7 (helper), 8 (place) and 9 (loss) are street estimates, 4.50 of the 20 rupees. One phone call to a juice vendor fixes them.
3. The off-season "80 ke aaspaas" glasses comes from a business blog (50-100). Weak.
4. Glass size is not in any source. If the Rs 20 glass in Hyderabad is the 150 ml "half" glass, cane per glass falls to about Rs 4.50 and the owner's share rises.
5. The tip about ice: FSSAI ordered non-edible (industrial) ice to be dyed blue from 1 June 2018. I read this through news summaries of the FSSAI notice, not the notice itself; enforcement on the street is patchy. The voice says only "neeli jhalak wali barf khaane ki nahin, factory ki hoti hai".
6. "Mill ke bhaav se chaar guna" compares a farm-gate floor price with a city retail price after transport from Maharashtra/Kerala. True as numbers; it is not a claim that someone is overcharging.
7. Petrol engine is the model. Hans India describes machines as "electric or battery-operated"; with a battery or a borrowed connection the machine row is smaller.

Sources: [Hans India, juice vendors, 23 May 2026](https://www.thehansindia.com/news/cities/hyderabad/coconuts-and-sugar-canes-summer-lifelines-1078408) · [ChiniMandi, cane Rs 1,500/quintal, 20 May 2026](https://www.chinimandi.com/maharashtra-kerala-sugarcane-keeps-hyderabad-cool-this-summer/) · [FRP Rs 365, PIB 5 May 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2258113&reg=3&lang=1) · [FRP, Upstox report](https://upstox.com/news/business-news/latest-updates/govt-hikes-sugarcane-frp-by-2-81-to-365-quintal-for-2026-27-season/article-193189/) · [Hans India, lemons, 3 May 2026](https://www.thehansindia.com/news/cities/hyderabad/expensive-lemons-squeeze-kitchen-budget-1071518) · [crusher yield study](https://www.researchgate.net/publication/309903089_Performance_Study_of_Indigenously_Made_Sugarcane_Crushers) · [ICAR Indian Farming 2019](https://epubs.icar.org.in/index.php/IndFarm/article/download/93536/37677/240594) · [ice slabs, IndiaMART Hyderabad](https://dir.indiamart.com/hyderabad/ice-slabs.html) · [paper cups, IndiaMART Hyderabad](https://dir.indiamart.com/hyderabad/paper-cups.html) · [crusher machines, IndiaMART](https://dir.indiamart.com/impcat/sugarcane-juice-machine.html) · [diesel/petrol Hyderabad, Goodreturns](https://www.goodreturns.in/diesel-price-in-hyderabad.html) · [Pune juice carts, India Water Portal 2016](https://www.indiawaterportal.org/agriculture/farm/quenching-thirst-and-poverty-cities-sugarcane-juice) · [juice spoilage review 2018](https://link.springer.com/content/pdf/10.1007/s12355-018-0622-2.pdf) · [FSSAI blue ice notice 2018](https://fssai.gov.in/upload/media/5b448c94bc207FSSAI_News_Ice_FreePress_11_05_2018.pdf). Only the first two pages and the FRP search results were opened by me; the rest were read as search summaries by a research agent and must be re-checked on the recording day.

## Beats (target times, ~285 s)
| # | Beat | Time | Content |
|---|---|---|---|
| 1 | Headline maths | 0-11 | 1 glass Rs 20 -> 250 glasses -> 5,000/day -> 1.5 lakh/month |
| 2 | Doubt question | 11-21 | "dedh lakh kama raha hoga? ya ye paisa kahin aur?" suspects: ganne ki mandi, barf ka karkhana, machine ki tanki |
| 3 | Promise + loop | 21-32 | follow one Rs 20 glass; "aakhir mein wo sach" |
| 4 | Honesty line | 32-43 | rates differ; glass price and cane price from Hyderabad news of this summer, rest an estimate |
| 5 | Stop 1 Thela | 43-56 | Hyderabad road, May afternoon, 40 C+, 250 glasses, ~200 ml juice over ice |
| 6 | Stop 2 Ganne ki mandi | 56-88 | mill FRP 365 vs juice cane 1,500 (4x); 1 kg -> half litre; 1 quintal a day -> Rs 6 |
| 7 | Stop 3 Barf ka karkhana | 88-101 | 50 kg, half melts in the sun, 250 -> Re 1 |
| 8 | Stop 4 Swaad aur glass | 101-117 | lemon up to Rs 10 each -> Re 1; paper glass -> Re 1 |
| 9 | Stop 5 Machine | 117-140 | no meter on the footpath; petrol + oil 250; machine 45,000 / 3 summers = 125 -> Rs 1.50 |
| 10 | Stop 6 Helper | 140-149 | Rs 500 a day -> Rs 2 |
| 11 | Stop 7 Jagah + nuksaan | 149-167 | 250 a day -> Re 1; dried cane, spilled juice -> 50 paise |
| 12 | REVEAL Juice wala | 167-180 | Rs 6 of 20; 1,500/day; "dedh lakh nahin, paintalis hazaar" |
| 13 | Recap | 180-203 | 9 lines, "kul bees rupaye, hisaab poora" |
| 14 | "Ab wo sach" | 203-226 | 45,000 comes only 4 months; season 1.8 lakh / 12 = 15,000; "dedh lakh nahin, pandrah hazaar, das guna kam" |
| 15 | Bad day | 226-245 | storm, 100 glasses -> Rs 75; first 90+ glasses only cover costs; leftover cane dries |
| 16 | Real game | 245-263 | rains: 250 -> ~80 glasses, a helper means a daily loss; helper goes home, machine under tarpaulin; "asli khel machine nahin, mausam hai" |
| 17 | 3 tips | 263-277 | juice pressed in front of you; blue-tinted ice is factory ice; plan 12 months, not 4 |
| 18 | Comment + CTA | 277-285 | "aapke shehar mein ek glass ganne ka juice kitne ka hai?"; like, send to the friend who says "juice ka thela laga lete hain", subscribe |

What is different from the chai video (not the same script with new nouns): the per-glass split is only the first half. The second half is about time, not place: the year (4 earning months), the day (storm), the off-season (the helper becomes a loss), and the machine that sits under a tarpaulin for 8 months. The chai video's second surprise was milk > owner and Rs 59 an hour; its "asli khel" was the location.

Fixed series lines reused: "pehla padaav ...", "ab jo bacha", "ab dekhiye kiska kitna", "hisaab poora", "ab wo sach", "... ka asli khel ...". Not used: "Part N", "hisaab barabar", the reference channel's ident and tagline.

Spoken-number check (voice text vs table): bees 20, dhai sau 250 (glasses; also Rs 250 for ice, petrol, place), paanch hazaar 5,000, dedh lakh 1,50,000, chaalees 40 (degrees), do sau 200 (ml), teen sau painsath 365, pandrah sau 1,500 (cane per quintal and owner per day), chaar guna (4.1), aadha litre, ek quintal, chhah 6, pachaas 50 (kg ice; paise), ek 1, das 10 (lemon), paintalis hazaar 45,000 (machine price and monthly income: same number twice, by arithmetic), teen 3 summers, sava sau 125, dedh 1.50, paanch sau 500, do 2, chaar 4 months, ek lakh assi hazaar 1,80,000, baarah 12, pandrah hazaar 15,000, das guna 10, sau 100, pachhattar 75, nabbe se zyada (92.1), assi ke aaspaas 80, aath 8 months. Sound-alike risks: "painsath" (65) could be heard as 75/67, the screen shows Rs 365; "pachhattar" (75) was heard correctly in the auto voice. No 59/69-type pair. "Paintalis hazaar" appears for two different things 60 s apart; the screen labels them (MACHINE / MAHINA).

## Alternative hooks
1. "Bees rupaye ke ganne ke juice mein juice wale ke sirf chhah rupaye hain. Baaki chaudah kahan gaye?"
2. "Juice wala garmi mein mahine ke paintalis hazaar kamata hai. Phir bhi saal ke aakhir mein uske paas pandrah hazaar mahina hi bachta hai. Kyun?"
3. "Jo ganna mill ko teen sau painsath rupaye quintal bikta hai, wahi juice wale ko pandrah sau mein milta hai. Ek glass ka poora hisaab."

## Short caption
Ek glass ganne ka juice Rs 20. Garmi ke din mein 250 glass, mahine ke Rs 1.5 lakh. Toh juice wale ki jeb mein kitna bachta hai? Ganna, barf, nimbu, machine, helper, jagah: ek glass ka poora hisaab, aur wo sach jo sirf chaar mahine ki garmi mein chhupa hai. Glass aur ganne ka bhaav Hyderabad ka hai, baaki ek andaza. Aapke shehar mein ek glass kitne ka hai? Comment mein likho.
#gannekajuice #sugarcanejuice #hisaab #paisa #hyderabad

## YouTube
### Title
Ek glass ganne ka juice Rs 20, toh juice wala kitna kamata hai? | 1 glass ka poora hisaab

### Description
Ek glass ganne ka juice Rs 20 ka. Garmi ke din mein 250 glass, yaani roz Rs 5,000, mahine ke Rs 1.5 lakh. Is video mein bees rupaye ke ek glass ke peeche chalkar poora hisaab kholte hain: ganne ki mandi, barf ka karkhana, nimbu-masala, glass, petrol wali machine, helper aur jagah. Aakhir mein: juice wale ki jeb mein asal mein kitna bachta hai, aur chaar mahine ki garmi baarah mahine ka ghar kaise chalati hai. Glass ka daam (Rs 20-40) aur juice ke ganne ka bhaav (Rs 1,500 quintal) Hyderabad ki May 2026 ki khabron se hain; mill ke ganne ka FRP Rs 365 quintal (2026-27) sarkari hai. Baaki aankde ek andaza hain aur har shehar mein alag honge.

### Tags
ganne ka juice business, juice wala kitna kamata hai, sugarcane juice business, ganne ka ras, sugarcane juice machine, thela business, summer business India, small business India, ek glass ka hisaab, Hyderabad

## ElevenLabs
एक गिलास गन्ने का जूस, बीस रुपये। गर्मी के दिन में ढाई सौ गिलास, यानी रोज़ पाँच हज़ार रुपये का गल्ला। महीने के डेढ़ लाख।

तो जूस वाला महीने के डेढ़ लाख कमा रहा होगा? या ये पैसा कहीं और जा रहा है? गन्ने की मंडी में, बर्फ़ के कारखाने में, या मशीन की टंकी में? आज बीस रुपये के एक गिलास के पीछे चलकर पूरा हिसाब खोलते हैं। और आखिर में वो सच, जो इस ठेले के बारे में आपकी सोच बदल देगा।

एक बात पहले। रेट हर शहर के अलग हैं। गिलास का दाम और गन्ने का भाव हैदराबाद की ख़बरों से है, इसी साल की गर्मी का। बाकी हिसाब एक अंदाज़ा है।

पहला पड़ाव, ठेला। हैदराबाद की एक चलती सड़क। मई की दोपहर, पारा चालीस के पार। अच्छे दिन में ढाई सौ गिलास। हर गिलास में बर्फ़ के ऊपर लगभग दो सौ मिलीलीटर रस।

दूसरा पड़ाव, गन्ने की मंडी। सरकार ने चीनी मिल के गन्ने का दाम तय किया है, तीन सौ पैंसठ रुपये क्विंटल। लेकिन जूस का गन्ना अलग है। मोटा, मीठा, महाराष्ट्र और केरल से ट्रक में आता है। हैदराबाद में इस गर्मी उसका भाव पंद्रह सौ रुपये क्विंटल। मिल के भाव से चार गुना। एक किलो गन्ने से लगभग आधा लीटर रस निकलता है। ढाई सौ गिलास के लिए रोज़ पूरा एक क्विंटल। यानी एक गिलास में छह रुपये का गन्ना।

तीसरा पड़ाव, बर्फ़ का कारखाना। रोज़ लगभग पचास किलो। आधी तो धूप में ही पिघल जाती है। रोज़ के ढाई सौ रुपये। एक गिलास पे एक रुपया।

चौथा पड़ाव, स्वाद और गिलास। नींबू, अदरक, पुदीना, काला नमक। गर्मी में एक नींबू ही दस रुपये तक पहुँच जाता है। एक गिलास पे एक रुपया। और काग़ज़ का गिलास, वो भी एक रुपया।

पाँचवाँ पड़ाव, मशीन। फुटपाथ पे बिजली का मीटर नहीं होता। मशीन पेट्रोल के इंजन से चलती है। पेट्रोल और ऑयल मिलाके रोज़ के ढाई सौ रुपये। और मशीन खुद पैंतालीस हज़ार की। तीन गर्मी चली, तो रोज़ के सवा सौ रुपये। दोनों मिलाके एक गिलास पे डेढ़ रुपया।

छठा पड़ाव, हेल्पर। हेल्पर की दिहाड़ी पाँच सौ रुपये। एक गिलास पे दो रुपये।

सातवाँ पड़ाव, जगह। चलती सड़क का कोना मुफ़्त नहीं मिलता। किराया कहो या ऊपर का ख़र्चा, रोज़ के ढाई सौ। एक गिलास पे एक रुपया। और जो गन्ना धूप में सूख गया, जो रस गिर गया, उसके पचास पैसे।

अब जो बचा, वो जूस वाले का। बीस रुपये में से छह रुपये। रोज़ के पंद्रह सौ। महीने के डेढ़ लाख नहीं, पैंतालीस हज़ार।

तो एक गिलास, बीस रुपये। अब देखिए किसका कितना। गन्ना, छह रुपये। बर्फ़, एक। नींबू-मसाला, एक। गिलास, एक। मशीन, डेढ़। हेल्पर, दो। जगह, एक। नुकसान, पचास पैसे। और जूस वाला, छह रुपये। कुल बीस रुपये। हिसाब पूरा।

अब वो सच। ये पैंतालीस हज़ार बारह महीने नहीं आते। गर्मी सिर्फ़ चार महीने की है। चार महीने की कमाई, एक लाख अस्सी हज़ार। और घर का ख़र्चा बारह महीने का। इसे पूरे साल में बाँटो। महीने के सिर्फ़ पंद्रह हज़ार। डेढ़ लाख नहीं, पंद्रह हज़ार। पूरे दस गुना कम।

और बुरा दिन। एक शाम आँधी-बारिश आ गई। सिर्फ़ सौ गिलास बिके। हेल्पर, जगह और मशीन का ख़र्चा पूरा। उस दिन जेब में सिर्फ़ पचहत्तर रुपये। रोज़ के पहले नब्बे से ज़्यादा गिलास तो सिर्फ़ ख़र्चा निकालते हैं। और बचा हुआ गन्ना कल तक सूखने लगता है।

बारिश का मौसम आते ही गिलास ढाई सौ से अस्सी के आसपास रह जाते हैं। हेल्पर रखो, तो रोज़ का घाटा। इसीलिए गर्मी के बाद हेल्पर गाँव चला जाता है, और मशीन तिरपाल के नीचे। चार महीने ठेला, आठ महीने कोई और काम। गन्ने के जूस का असली खेल मशीन नहीं, मौसम है।

तो अगली बार जूस पियो, तो तीन बातें। रस अपने सामने निकलवाओ। पहले से निकला रखा रस कुछ ही घंटों में ख़राब होने लगता है। बर्फ़ को देखो। नीली झलक वाली बर्फ़ खाने की नहीं, फ़ैक्ट्री की होती है। और ठेला लगाने का सोच रहे हो, तो चार महीने का नहीं, बारह महीने का हिसाब लगाओ।

आपके शहर में एक गिलास गन्ने का जूस कितने का है? कमेंट में ज़रूर लिखना। वीडियो अच्छी लगी हो तो लाइक करो। उस दोस्त को भेजो जो हर गर्मी में कहता है, चलो जूस का ठेला लगा लेते हैं। और ऐसे ही हिसाब के लिए सब्सक्राइब करना मत भूलना।
