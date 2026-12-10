# Auto rickshaw - 1 din, Rs 1,800 ka meter (script v1, 11 Dec 2026)

Status: DRAFT for the user's approval. Do not record the voice before the fact table below is approved.
Format: 16:9 (1920x1080), 4-5 min, Hindi/Hinglish, one video for YouTube + Instagram. Series template: `../references/ANALYSIS.md` section 2; worked example `../reel_chai_tapri/`.
Voice text, paste-ready for ElevenLabs: `vo_text.txt` (688 words; the chai voice ran 658 words in 253 s, so expect about 4 min 25 s).

## Why Delhi
Both anchor prices are officially published there and easy to re-check on the recording day: the meter fare (Transport Department notification, 9 Jan 2023, still in force) and the CNG price (IGL's own price page). It also matches the Hindi audience of the first video. Mumbai was the other candidate (MMRTA fare Rs 27 / Rs 18.22 per km from 1 Sep 2026, MGL CNG Rs 88), but its fare changed three months ago and news reports disagree on details.

## Fact table (check before voice)
Model: Delhi, owner-driver with a bank loan, one shift 7 am to 7 pm (12 h), 24 rides a day, 25 working days a month (300 a year).

| # | Item | Figure used | Per day | Share of 1,800 | Basis | Confidence |
|---|---|---|---|---|---|---|
| 1 | Meter fare | Rs 30 for the first 1.5 km, then Rs 11/km. Night (11 pm-5 am) +25%. Waiting Rs 0.75/min. Luggage Rs 10 | - | - | Delhi Transport Dept notification 9 Jan 2023 (PTI/ANI reports); no later revision found up to Nov 2026 | PUBLISHED (read through news reports, not the gazette itself) |
| 2 | Day's meter | 24 rides x Rs 75. Rs 75 = a 5.6 km ride (30 + 11 x 4.1 = 75.10); voice says "lagbhag saadhe paanch km, lagbhag 75" | 1,800 | 100% | Ride pattern: Delhi govt fare committee (2002) modelled 22-25 trips x 5-5.5 km; 2026 blogs say Rs 1,200-2,200 gross in metros | ESTIMATE (model) |
| 3 | CNG | 165 km (134 with passenger + 31 empty) at 25 km/kg = 6.6 kg x Rs 86.98 = 574.07 | 575 | 32% | Price: IGL price page, NCT of Delhi Rs 86.98/kg (read 11 Dec 2026). Mileage: spec sheets say 26-28 km/kg, 25 is my city figure. Empty km: my assumption (19% of the run) | Price PUBLISHED. Mileage + empty km ESTIMATE |
| 4 | Bank EMI | On-road Rs 2.80 lakh, down payment Rs 55,000, loan Rs 2.25 lakh, 12%, 36 months -> EMI Rs 7,473 (voice: "lagbhag saadhe saat hazaar") / 25 days | 300 | 16.7% | Ex-showroom listings Rs 2.17-2.53 lakh (Bajaj RE CNG, Delhi); on-road guide Rs 2.6-2.9 lakh. EMI is arithmetic | Price + rate ESTIMATE, EMI arithmetic |
| 5 | Kaagaz (insurance, permit, PUC) | Third-party insurance 2,371 + 3 x 1,134 = 5,773 + 18% GST = Rs 6,812/yr; permit renewal, PUC and small fees ~Rs 700 -> Rs 7,500/yr / 300 days | 25 | 1.4% | TP premium: MoRTH notified rate (3-wheeler passenger, up to 6). Delhi waived the fitness-test and GPS fees for autos in 2019 (news) | Insurance PUBLISHED. The other ~700 ESTIMATE |
| 6 | Garage | Rs 2,500/month (service, oil, tyres, brake/clutch) / 25 days | 100 | 5.6% | No source. A 2009 Delhi study used Rs 1,000/month | ESTIMATE, weakest with #8 |
| 7 | Auto wala | what is left | 800 | 44.4% | 1,800 - 1,000 | Arithmetic |
| 8 | Rent (for "ab wo sach") | Rs 400/day for a rented auto | 400 | - | One Delhi driver quoted by ETV Bharat, 17 Jan 2025; a 2026 FAQ page says Rs 400-500 | STREET figure, weak |

Checks (all exact):
- 575 + 300 + 25 + 100 + 800 = 1,800. Month: 1,800 x 25 = 45,000; 800 x 25 = 20,000.
- Renter: 1,800 - 575 CNG - 400 rent = 825 (assumes the owner pays garage and papers).
- Bad day, 12 rides: 900 - 287.50 CNG - 425 fixed (300 + 25 + 100) = 187.50 (voice: "do sau se bhi kam").
- Break-even: fixed 425 / (75 - 575/24 = 51.04 per ride) = 8.3, so the 9th ride is the first that leaves money.
- After the loan (3 years): 800 + 300 = 1,100/day = 27,500/month (voice says only "gyarah sau").
- One empty km: 86.98 / 25 = Rs 3.48 of gas (voice: "saadhe teen rupaye"); 31 empty km = Rs 108.
- CNG share: 575 / 1,800 = 31.9% (voice: "har teen rupaye mein se lagbhag ek").

Left out on purpose (said here, not in the voice): traffic challans, parking, the driver's own food, app commission (Ola/Uber/Rapido autos), depreciation and getting the Rs 55,000 down payment back. All of them make the real figure lower than 800, none higher.

Open points for the user:
1. Weakest rows are #6 (garage 2,500/month) and #8 (rent 400/day): no solid source. One phone call to a Delhi auto driver fixes both. If rent is really 500, the renter keeps 725 and the "ab wo sach" line flips (owner 800 > renter 725): that paragraph must then be rewritten BEFORE recording.
2. Real Delhi autos mostly run on bargaining or apps, not the meter. The honesty line says the maths uses the official meter. The 24 x Rs 75 day is a model, not a survey.
3. Delhi caps the number of autos (about 1 lakh permits), so an auto with permit sells far above the showroom price; drivers told ETV Bharat (Jan 2025) "2 lakh ka auto 10 lakh mein". I could not verify a current market price, so the script uses the showroom-based Rs 2.8 lakh and does NOT mention the black market. With a real price of even Rs 4.5 lakh the EMI doubles and the driver keeps about Rs 600. Say if you want this as an extra line (needs a second source).
4. IGL's page gives Rs 86.98 "effective 19 Nov 2026"; a price tracker says the Delhi figure is unchanged since 29 Aug 2026. Same price either way; the voice says only "nabbe rupaye kilo se zara kam", the screen shows Rs 86.98. Re-check the page on recording day.
5. Loan at 12% for 3 years is a bank-style assumption; NBFC three-wheeler loans often cost more (the 2002 Delhi committee itself found 13-24%).

Sources: [fare, Business Today](https://www.businesstoday.in/latest/story/auto-and-taxi-fares-hiked-in-delhi-check-new-rates-359828-2023-01-11) · [fare, Deccan Herald/PTI](https://www.deccanherald.com/amp/story/india%2Fdelhi-govt-notifies-revised-fares-for-autos-taxis-1180066.html) · [fare status 2026, Technospot](https://www.technospot.in/new-auto-rickshaw-fare-chart-details-in-delhi/) · [IGL CNG prices](https://www.iglonline.net/cng-png-prices) · [CNG history, Goodreturns](https://www.goodreturns.in/cng-price-in-new-delhi.html) · [Bajaj RE CNG, 91trucks](https://www.91trucks.com/auto-rickshaws/bajaj/re-cng/price-in-new-delhi) · [TP premium, Zee Business](https://www.zeebiz.com/economy-infra/news-third-party-insurance-becomes-cheaper-for-auto-rickshaws-e-rickshaws-271324) · [fitness fee waiver, Business Standard/PTI](https://www.business-standard.com/article/pti-stories/delhi-govt-waives-fitness-test-fee-scales-down-charges-and-penalties-imposed-on-auto-drivers-119081300956_1.html) · [rent Rs 400 + "10 lakh", ETV Bharat](https://www.etvbharat.com/hi/!state/delhi-auto-drivers-not-happy-with-aap-government-may-be-support-bjp-in-delhi-assembly-election-delhi-news-dls25011701102) · [Delhi fare committee 2002](https://transport.delhi.gov.in/sites/default/files/generic_multiple_files/trrs12_1.pdf)

## Beats (target times, ~265 s)
| # | Beat | Time | Content |
|---|---|---|---|
| 1 | Headline maths | 0-11 | 1 ride ~Rs 75 -> 24 rides -> 1,800/day -> 25 days -> 45,000 |
| 2 | Doubt question | 11-21 | "45 hazaar kama raha hoga? ya ye paisa kahin aur?" suspects: CNG pump, bank, garage |
| 3 | Promise + loop | 21-32 | follow one auto's one day; "aakhir mein wo sach" |
| 4 | Honesty line | 32-44 | rates differ; meter = government, CNG = company, rest estimate; maths on the meter, not bargaining |
| 5 | Stop 1 Stand | 44-66 | Delhi stand, 7 am-7 pm, Rs 30 / 1.5 km then Rs 11/km, ride ~5.5 km = ~75 |
| 6 | Stop 2 CNG pump | 66-94 | 165 km, 30 empty, 25 km/kg, 6.5 kg, under Rs 90/kg -> 575; "har teen mein se ek rupaya tanki mein" |
| 7 | Stop 3 Bank | 94-118 | 2.8 lakh, 55,000 down, loan 2.25 lakh, 12%, 3 yr, EMI ~7,500 "chale ya khada rahe" -> 300 |
| 8 | Stop 4 Kaagaz (RTO) | 118-132 | insurance ~7,000, all papers 7,500/yr -> 25 |
| 9 | Stop 5 Garage | 132-146 | service, oil, tyres; 2,500/month -> 100 |
| 10 | REVEAL Auto wala | 146-158 | 800 of 1,800; "45 hazaar nahin, 20 hazaar", 12 hours |
| 11 | Recap | 158-178 | 5 lines, "kul atharah sau, hisaab poora" |
| 12 | "Ab wo sach" | 178-206 | renter: 1,800 - gas - 400 rent = 825 vs owner with EMI 800; "teen saal tak maalik kirayedaar se kam" |
| 13 | Bad day | 206-222 | 12 rides, 900 -> under 200; first 9 rides only cover costs |
| 14 | Real game | 222-246 | EMI ends -> 1,100; empty km Rs 3.50 each; why he says "udhar nahin jaunga"; "asli khel meter nahin, wapsi ki sawaari hai" |
| 15 | 3 tips | 246-258 | meter formula; night +25% is the rule; divide the EMI by 25 before buying |
| 16 | Comment + CTA | 258-265 | "aapke shehar mein auto ka kam se kam kiraya?"; like, send to the friend who argues over Rs 10, subscribe |

Fixed series lines reused: "pehla padaav ...", "ab jo bacha", "ab dekhiye kiska kitna", "hisaab poora", "ab wo sach", "... ka asli khel ...". Not used: "Part N", "hisaab barabar", the reference channel's ident and tagline.

Spoken-number check (voice text vs table): pachhattar 75, chaubees 24, atharah sau 1,800, pachees 25, paintalis hazaar 45,000, tees 30, dedh 1.5, gyarah 11, saadhe paanch 5.5, ek sau painsath 165, saadhe chhah 6.5 (6.6 rounded), nabbe se zara kam (86.98), paune chhah sau 575, do lakh assi hazaar 2,80,000, pachpan hazaar 55,000, sava do lakh 2,25,000, barah 12, saadhe saat hazaar 7,500 (7,473 and the yearly papers), saat hazaar (6,812), teen sau 300, dhai hazaar 2,500, sau 100, aath sau 800, bees hazaar 20,000, chaar sau 400, aath sau pachees 825, nau sau 900, do sau se kam (187.50), nau 9, gyarah sau 1,100, saadhe teen 3.48. Risky words avoided: no 59/69-type pair; "ek sau painsath" (165) is the only -sath/-saath word, the screen shows 165 km.

## Alternative hooks
1. "Auto ke meter pe roz atharah sau rupaye girte hain. Auto wala ghar sirf aath sau le jaata hai. Baaki hazaar kahan gaye?"
2. "Auto wala 'udhar nahin jaunga' kyun bolta hai? Jawab uske meter mein nahin, uski tanki mein hai."
3. "Kiraye pe auto chalane wala, auto ke maalik se zyada kamata hai. Yakeen nahin? Ek din ka hisaab dekho."

## Short caption
Ek auto, din bhar mein Rs 1,800 ka meter. Mahine ke Rs 45,000. Toh auto wale ki jeb mein kitna bachta hai? CNG, bank ki kist, kaagaz, garage: ek din ka poora hisaab. Kiraya aur CNG ke bhaav Delhi ke hain, baaki ek andaza hai. Aapke shehar mein auto ka kam se kam kiraya kitna hai? Comment mein likho.
#auto #autorickshaw #hisaab #paisa #delhi

## YouTube
### Title
Auto ka meter roz Rs 1,800, toh auto wala kitna kamata hai? | 1 din ka poora hisaab

### Description
Ek auto din bhar mein lagbhag Rs 1,800 ka meter chalata hai, mahine ke Rs 45,000. Is video mein ek auto ke ek din ke peeche chalkar poora hisaab kholte hain: CNG pump, bank ki kist, bima-permit ke kaagaz aur garage. Aakhir mein: auto wale ki jeb mein asal mein kitna bachta hai, kiraye pe chalane wala kitna kamata hai, aur auto wala "udhar nahin jaunga" kyun bolta hai. Meter ka kiraya (Rs 30 pehle 1.5 km, phir Rs 11/km) aur CNG ka bhaav (Rs 86.98/kg, IGL) Delhi ke hain, December 2026; baaki aankde ek andaza hain aur har shehar mein alag honge.

### Tags
auto wala kitna kamata hai, auto rickshaw income, auto rickshaw business, Delhi auto fare, auto ka meter, CNG auto EMI, auto rickshaw kamai, small business India, ek din ka hisaab

## ElevenLabs
एक ऑटो। एक सवारी, मीटर पे लगभग पचहत्तर रुपये। दिन की चौबीस सवारी, यानी रोज़ अठारह सौ रुपये का मीटर। महीने के पच्चीस दिन, पैंतालीस हज़ार।

तो ऑटो वाला महीने के पैंतालीस हज़ार कमा रहा होगा? या ये पैसा कहीं और जा रहा है? सीएनजी पंप पे, बैंक की किस्त में, या गैराज वाले की जेब में? आज एक ऑटो के एक दिन के पीछे चलकर पूरा हिसाब खोलते हैं। और आखिर में वो सच, जो ऑटो वाले के बारे में आपकी सोच बदल देगा।

एक बात पहले। रेट हर शहर के अलग हैं। मीटर का किराया सरकारी है, सीएनजी का भाव कंपनी का, बाकी हिसाब एक अंदाज़ा है। और हिसाब सरकारी मीटर से है, मोल-भाव से नहीं।

पहला पड़ाव, स्टैंड। दिल्ली का एक ऑटो स्टैंड। सुबह सात बजे पहली सवारी, शाम सात बजे आखिरी। पूरे बारह घंटे। मीटर गिरते ही तीस रुपये, पहले डेढ़ किलोमीटर के। उसके बाद हर किलोमीटर के ग्यारह रुपये। एक सवारी औसतन साढ़े पाँच किलोमीटर की, यानी लगभग पचहत्तर रुपये।

दूसरा पड़ाव, सीएनजी पंप। दिन भर में ऑटो लगभग एक सौ पैंसठ किलोमीटर चलता है। इसमें से तीस किलोमीटर खाली, सवारी ढूँढते हुए। एक किलो गैस में लगभग पच्चीस किलोमीटर। यानी रोज़ साढ़े छह किलो गैस। दिल्ली में सीएनजी आज नब्बे रुपये किलो से ज़रा कम। रोज़ के पौने छह सौ रुपये। मीटर के हर तीन रुपये में से लगभग एक रुपया सीधा टंकी में।

तीसरा पड़ाव, बैंक। नया सीएनजी ऑटो सड़क पे आते-आते लगभग दो लाख अस्सी हज़ार का। पचपन हज़ार अपनी जेब से, सवा दो लाख का लोन। बारह प्रतिशत ब्याज, तीन साल। किस्त लगभग साढ़े सात हज़ार रुपये महीना। ऑटो चले या खड़ा रहे। पच्चीस दिन से भाग दो, रोज़ के तीन सौ।

चौथा पड़ाव, काग़ज़। बीमा, परमिट, प्रदूषण की पर्ची। अकेला थर्ड पार्टी बीमा ही साल का लगभग सात हज़ार। सब मिलाके साल के साढ़े सात हज़ार। रोज़ के पच्चीस रुपये।

पाँचवाँ पड़ाव, गैराज। सर्विस, ऑयल, टायर, ब्रेक, क्लच की तार। दिन भर शहर की सड़क पे चलने वाली गाड़ी हर महीने कुछ न कुछ माँगती है। महीने के लगभग ढाई हज़ार। रोज़ के सौ रुपये।

अब जो बचा, वो ऑटो वाले का। अठारह सौ में से सिर्फ़ आठ सौ। महीने के पैंतालीस हज़ार नहीं, बीस हज़ार। वो भी बारह घंटे सड़क पे रहकर।

तो एक दिन, अठारह सौ का मीटर। अब देखिए किसका कितना। सीएनजी, पौने छह सौ। बैंक की किस्त, तीन सौ। काग़ज़, पच्चीस। गैराज, सौ। और ऑटो वाला, आठ सौ। कुल अठारह सौ। हिसाब पूरा।

अब वो सच। यही ऑटो कोई किराये पे चलाए। दिल्ली में ऑटो का किराया लगभग चार सौ रुपये रोज़। गैस अपनी। किस्त नहीं, काग़ज़ नहीं, गैराज मालिक का। अठारह सौ में से गैस और किराया निकालो, बचे आठ सौ पच्चीस। यानी किस्त भरने वाले मालिक की जेब में आठ सौ। और किराये वाले की जेब में आठ सौ पच्चीस। तीन साल तक मालिक, किरायेदार से कम कमाता है।

और बुरा दिन। बारिश, जाम, या हड़ताल। सिर्फ़ बारह सवारी, नौ सौ का मीटर। गैस आधी, लेकिन किस्त, काग़ज़ और गैराज पूरे। उस दिन जेब में दो सौ से भी कम। रोज़ की पहली नौ सवारी तो सिर्फ़ खर्चा निकालती हैं।

लेकिन तीन साल बाद किस्त खत्म। तब वही आठ सौ, ग्यारह सौ बन जाते हैं। और एक चीज़ जो मीटर पे नहीं दिखती। खाली किलोमीटर। हर खाली किलोमीटर, साढ़े तीन रुपये की गैस, जो कोई सवारी नहीं देती। इसीलिए ऑटो वाला कहता है, उधर नहीं जाऊँगा। क्योंकि वहाँ से वापसी की सवारी नहीं मिलती। ऑटो का असली खेल मीटर नहीं, वापसी की सवारी है।

तो अगली बार ऑटो में बैठो, तो तीन बातें। दिल्ली के मीटर का हिसाब याद रखो। पहले डेढ़ किलोमीटर के तीस, फिर हर किलोमीटर के ग्यारह। रात ग्यारह से सुबह पाँच बजे तक पच्चीस प्रतिशत ज़्यादा किराया। ये नियम है, लूट नहीं। और ऑटो ख़रीदने का सोच रहे हो, तो पहले किस्त को पच्चीस दिन से भाग देकर देखो।

आपके शहर में ऑटो का कम से कम किराया कितना है? कमेंट में ज़रूर लिखना। वीडियो अच्छी लगी हो तो लाइक करो। उस दोस्त को भेजो जो हर बार ऑटो वाले से दस रुपये के लिए बहस करता है। और ऐसे ही हिसाब के लिए सब्सक्राइब करना मत भूलना।
