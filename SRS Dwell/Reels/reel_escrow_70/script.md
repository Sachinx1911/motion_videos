# 70% escrow खातं: तुमचे पैसे कुठे जातात? (draft 1, tracker r066)
Deep dive on one point that `reel_rera_before_after` only named in one line ("70% वेगळ्या खात्यात"). Not covered in `reel_possession_delay`, `reel_builder_5_things`, `reel_booking_cancel` (grep 16 Dec 2026). Example ₹80 L flat is hypothetical, tag "उदाहरण" on screen.
Acronyms: CA, QPR in Latin caps; महारेरा in Devanagari (said as one word, WORKFLOW_SIMPLE rule 12 Dec 2026).

## ElevenLabs (paste as is, with audio tags)
[excited] Flat साठी ऐंशी लाख भरले. त्यातले छप्पन्न लाख, नक्की कुठे जातात? [curious] आणि builder ते, दुसऱ्या project मध्ये वापरू शकतो का?

[confident] महारेरा चा नियम. प्रत्येक नव्या project ला, एकाच बँकेत, तीन खाती. पहिलं, collection खातं. तुमचा प्रत्येक रुपया, इथेच जमा होतो. आणि इथून builder, चेकने एक रुपयाही काढू शकत नाही. बँक आपोआप, सत्तर टक्के, म्हणजे छप्पन्न लाख, separate खात्यात टाकते. उरलेले, जास्तीत जास्त चोवीस लाख, transaction खात्यात.

[curious] मग छप्पन्न लाख, बिल्डिंग पूर्ण होईपर्यंत बँकेत लॉक? [serious] पण ॲक्च्युअली, नाही.

[confident] Builder ते काढू शकतो, पण बांधकाम जितकं झालं, तितक्याच प्रमाणात. आणि प्रत्येक वेळी, तीन सह्या. Architect, engineer, आणि CA. हे certificate बँकेला, आणि महारेरा पोर्टलवर. आणि हा पैसा फक्त, याच project ची जमीन आणि बांधकाम. दुसऱ्या project साठी, एक रुपयाही नाही.

[curious] पण builder ने नियम मोडला, तर?

[serious] महारेरा, project चं बँक खातं गोठवते. नवी विक्री बंद. आणि दंड, project च्या किमतीच्या पाच टक्क्यांपर्यंत. [confident] तुम्ही स्वतः तपासा. महारेरा च्या वेबसाईटवर project नंबर टाका. दर तीन महिन्यांचा progress report, शेवटचा कधी टाकला? आणि चेक देताना, खातं project च्या नावाचं आहे का, बघा.

[confident] थोडक्यात. एक, सगळा पैसा collection खात्यात. दोन, सत्तर टक्के फक्त याच project साठी. तीन, काढायला तीन सह्या. [happy] तुमचे पैसे builder च्या खिशात नाहीत, तुमच्याच बिल्डिंगच्या विटांमध्ये आहेत. [curious] तुमच्या project चा शेवटचा progress report, तुम्ही कधी पाहिलात? कमेंटमध्ये सांगा, [confident] आणि अशाच माहितीसाठी, आमच्या पेजला फॉलो करा.

(212 words ≈ 85 s at 2.5 w/s)

## Beats
| Part | Line | On screen (idea, look decided later) |
|---|---|---|
| Hook / Promise | ₹80 L paid, where does ₹56 L go? other project? | ₹80 L stack, ₹56 L splits off and flies with "?" ; tag "उदाहरण" |
| V1 | 3 accounts, one bank: collection (100%) → auto 70% separate (₹56 L) / max 30% transaction (₹24 L); no cheque from collection | three pipes / tanks: 100 → 70 / 30; crossed cheque on collection |
| Loop 1 | ₹56 L locked till building done? पण ॲक्च्युअली नाही | padlock on ₹56 L, then lock pops |
| V2 | withdrawal in proportion to work done; architect + engineer + CA certificates to bank + portal; only this project's land + construction | building rises floor by floor, money tank drains in step; 3 stamps (Form 1/2/3); arrow to "दुसरा project" crossed |
| Loop 2 | rule broken? | red warning |
| V3 | account frozen, sales stopped, penalty up to 5% of project cost; check MahaRERA page: last QPR date; cheque in project-name account | snowflake/freeze on account; "5%" ; phone with project page, QPR date; cheque with payee "… Collection A/c – <Project>" |
| Recap + insight + CTA | 1-2-3; money in your bricks, not builder's pocket; comment + follow | numbered list; ₹ turns into bricks; logo + Follow |

## Fact table (checked 16 Dec 2026)
| Claim | Value | Source |
|---|---|---|
| Example | ₹80 L flat; 70% = ₹56 L; 30% = ₹24 L (hypothetical, "उदाहरण") | own maths |
| Law | RERA Act 2016 s.4(2)(l)(D): 70% of amounts realised from allottees, from time to time, in a separate account in a scheduled bank, used only for land + construction cost of that project; withdrawal in proportion to completion, certified by engineer, architect and CA in practice; accounts audited yearly by CA | RERA Act 2016 s.4(2)(l)(D) (quoted in MahaRERA/Secy/129/2024 paper, 15 Mar 2024); taxguru.in/corporate-law/separate-bank-account-rera.html |
| Three accounts (Maharashtra) | Collection (all allottee money) → auto-sweep min 70% to Separate, max 30% to Transaction; all three in one scheduled bank; no cheque / card / net-banking debit from Collection | MahaRERA discussion paper MahaRERA/Secy/129/2024, 15 Mar 2024 (pdf on maharera.maharashtra.gov.in, read locally); final directions announced 27 Jun 2024, for projects registered from 1 Jul 2024 (livelaw.in …262199; housing.com/news/maharera-asks-developers-to-maintain-3-bank-accounts-for-every-project; trilegal.com update Aug 2024). Final order no. cited as 56/2024 (27 or 29 Jun 2024) by CA notes, not verified on portal → voice says only "नव्या project ला" |
| Not escrow | Order: collection + separate accounts must be free of encumbrances, "should not be escrow account", no lien/loan/lender control. "escrow" kept only in title because that is what buyers search; voice says "separate खातं" | MahaRERA/Secy/129/2024 paper; Trilegal update |
| Withdrawal papers | Form 1 (architect), Form 2 (engineer), Form 3 (CA) submitted to bank and MahaRERA portal before release; in proportion to % completion | same paper; MahaRERA Circular 39/2021 (28 Dec 2021) cited there |
| Use limited | land cost + construction / development cost per Maharashtra RERA Rules 2017 Rule 5 → voice says "जमीन आणि बांधकाम, दुसऱ्या project साठी नाही" (no claim about loan repayment, Rule 5 details vary) | same |
| Penalty | non-compliance punishable under s.60 / s.63, penalty up to 5% of estimated project cost; Authority can order bank to freeze / de-freeze accounts | MahaRERA/Secy/129/2024 paper (closing para); RERA Act s.60, s.63 |
| Real freezes | Jan 2025: ~1,905-1,950 lapsed projects suspended, bank accounts frozen, sale/registration stopped; from Jul 2025 ~4,812 suspended (reports differ). Reason = non-compliance (lapse, no updates), not proven diversion → voice says only "नियम मोडला तर खातं गोठवते" (true per order), no number in voice | constructionworld.in 67503 / 67980; lokmattimes a505; therealtytoday.com (4,812) |
| Buyer check | project page on MahaRERA shows quarterly progress reports (QPR) + certificates; 2025: show-cause to 8,212 projects for missing Jan-Mar QPR (due 20 Apr) | freepressjournal.in (8,212 QPR); maharera.maharashtra.gov.in/guide-for-promoters-registration |
| Spoken numbers | ऐंशी, छप्पन्न, चोवीस, सत्तर, तीन, पाच — all match | — |

## Alt hooks
1. [curious] Builder ला दिलेला प्रत्येक रुपया, तीन खात्यांतून जातो. तिसऱ्या खात्याबद्दल, कोणी सांगत नाही.
2. [serious] तुमचे पैसे builder च्या दुसऱ्या project मध्ये गेले, तर? महारेरा चा एक नियम, जो प्रत्येक खरेदीदाराला माहिती हवा.

## Short caption
Flat साठी ₹80 लाख भरले. त्यातले ₹56 लाख कुठे जातात? 👇 (first 125 chars = hook)
महारेरा नियम: एकाच बँकेत 3 खाती. Collection → 70% separate (फक्त याच project ची जमीन + बांधकाम) → बाकी transaction. काढायला architect + engineer + CA certificate, कामाच्या प्रमाणात. नियम मोडला तर खातं गोठतं, दंड 5% पर्यंत.
तुमच्या project चा शेवटचा progress report कधी पाहिलात? 👇
माहितीसाठी, कायदेशीर सल्ला नाही.
#MahaRERA #RERA #FlatBuyer #NaviMumbai #SRSDwell

## YouTube
### Title
₹80 लाख भरले, ₹56 लाख कुठे जातात? RERA 70% खातं समजून घ्या #Shorts

### Description
Flat साठी भरलेले पैसे builder कुठे ठेवतो? RERA कायदा 2016, कलम 4(2)(l)(D) आणि महारेरा चे 3 बँक खात्यांचे नियम.

उदाहरण (काल्पनिक): ₹80 लाख भरले → ₹56 लाख (70%) separate खात्यात, जास्तीत जास्त ₹24 लाख (30%) transaction खात्यात.

1. Collection खातं: सगळे पैसे इथे; चेकने काढता येत नाहीत, बँक आपोआप 70 / 30 वाटते.
2. Separate खातं (70%): फक्त याच project ची जमीन + बांधकाम. काढायला architect (Form 1), engineer (Form 2), CA (Form 3) certificate, कामाच्या प्रमाणात.
3. Transaction खातं (30% पर्यंत).

नियम मोडला तर: महारेरा खातं गोठवू शकते, विक्री बंद, दंड project किमतीच्या 5% पर्यंत.
स्वतः तपासा: महारेरा वेबसाईटवर project नंबर → quarterly progress report ची तारीख. चेक project च्या नावाच्या खात्यातच.

(3 खात्यांचा नियम 1 जुलै 2024 नंतर नोंदलेल्या project साठी.)
ही माहिती शैक्षणिक आहे, कायदेशीर सल्ला नाही.

#MahaRERA #RERA #FlatBuyer #NaviMumbai #SRSDwell

### Tags
RERA 70 percent account, escrow account RERA, MahaRERA bank account, RERA separate account, section 4(2)(l)(D), MahaRERA three bank accounts, collection account RERA, Form 3 CA certificate, quarterly progress report MahaRERA, flat buyer money safe, Navi Mumbai real estate, Marathi real estate, SRS Dwell

## Notes
- Link back: `reel_rera_before_after` (RERA आधी/नंतर, 6 बदल) can be named in caption comments.
- No builder names, no buy/sell advice.
