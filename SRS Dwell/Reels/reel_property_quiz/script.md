# घर घेणाऱ्यांची परीक्षा: 10 प्रश्न (property quiz)
DRAFT 1, 30 Dec 2026. ON HOLD, not for approval: the user first wants the reference videos analysed (2 more are coming), then the final script. The question list and fact table below are finished and can be reused. The HOLD check (docs/WORKFLOW_MARATHI_REELS.md) is NOT applied to this draft yet.
Format idea: a Marathi quiz video the user sent (challenge + fixed count, one very easy start, short question, one-word answer, "now the hard ones", score in the comments). Only the format is used; every question and line is our own.
Overlap check (30 Dec 2026): no earlier SRS Dwell reel is a scored quiz. Three easy answers (carpet, OC, 10%) also appear as definitions in reel_buyer_terms (23 Dec). Women's 1%, possession delay, nominee and open parking each had their own reel in Oct-Dec, so here they are one-line questions only.

## Hook options
1. (recommended, in the script) घर घेताना कोणी तुम्हाला फसवू शकतं का? दहा प्रश्नांत कळेल. बरोबर उत्तरं बोटांवर मोजा.
   Why: personal question + fixed count + the viewer starts doing something in the first 5 seconds.
2. फ्लॅट घेताय, किंवा घेतलाय? मग या दहापैकी सात उत्तरं तरी यायलाच हवीत. बघू तुम्हाला किती येतात.
   Why: a pass mark to beat; softer, no fear.
3. ओपन पार्किंगसाठी बिल्डरला पैसे दिलेत? मग या दहा प्रश्नांतला शेवटचा तुमच्यासाठी आहे.
   Why: money first; but it speaks to fewer people and half gives away the last answer.

## ElevenLabs (paste as is, with audio tags)
```
[serious] घर घेताना कोणी तुम्हाला फसवू शकतं का? दहा प्रश्नांत कळेल. बरोबर उत्तरं बोटांवर मोजा.

[confident] एक. स्टॅम्प ड्युटी कोणाला जाते, बिल्डरला की सरकारला?
सरकारला.

दोन. घर फक्त महिलेच्या नावावर घेतलं, तर ही ड्युटी किती टक्के कमी?
एक टक्का.

तीन. भिंतींच्या आतली, खरी वापरायची जागा कोणती, कार्पेट की बिल्ट-अप?
कार्पेट.

चार. इमारत राहायला योग्य आहे, हे सांगणारा दाखला कोणता?
OC.

पाच. OC नंतर बुक केलेल्या फ्लॅटच्या किमतीवर GST किती?
शून्य.

सहा. रजिस्टर्ड कराराआधी बिल्डर जास्तीत जास्त किती टक्के पैसे घेऊ शकतो?
दहा टक्के.

[curious] हे सोपे होते. आता अवघड चार. इथे चुकलात, तर पैसे तुमचे जातात.

[serious] सात. ताबा उशिरा मिळतोय, पण फ्लॅट सोडायचा नाही. बिल्डरने दर महिन्याला काय द्यायला हवं?
व्याज.

आठ. ताब्यानंतर किती वर्षं, बांधकामातला दोष बिल्डरने मोफत दुरुस्त करायचा?
पाच वर्षं.

नऊ. मालक गेल्यावर, नॉमिनी आपोआप घराचा मालक होतो का?
नाही. मालकी मृत्युपत्राने किंवा वारसा कायद्याने ठरते.

शेवटचा. ओपन पार्किंग बिल्डर विकू शकतो का?
नाही. ती सगळ्यांची सामायिक जागा आहे.

[excited] दहापैकी किती बरोबर? फक्त आकडा कमेंट करा. सातपेक्षा कमी आले, तर सही करण्याआधी सेव्ह करून ठेवा. घर शोधणाऱ्या मित्राला पाठवा, आणि आमच्या पेजला फॉलो करा!
```

## Length
- 174 spoken words. Bunty after the pause trim: 2.42 words/s in reel_flat_2027, 2.21 in reel_buyer_terms (a numbered list like this one) → 72-79 s of voice + 10 guess beats x 0.7 s = 7 s → about 79-86 s in total, inside the 30-90 s QC limit.
- Guess beat: about 0.7 s of silence (soft tick) between each question and its answer, added in the edit AFTER the pause trim. The voice itself is never slowed or sped up. Do not let trim.py eat these beats.
- If it still runs over 85 s: make the guess beats 0.5 s on questions 1-3 (they are easy) before touching any words.

## Beats
| Beat | Lines | Job |
|---|---|---|
| Promise | hook | challenge + count to 10 on fingers |
| V1 | 1-3 | nobody fails: confidence, quick rhythm |
| V2 | 4-6 | useful numbers; 4 leads into 5 (OC → GST) |
| Turn (open loop) | हे सोपे होते… | second hook: the hard ones cost money |
| V3 | 7-10 | four buyer / owner rights; 9 and 10 are both "नाही" and get one line of reason |
| CTA | score | comment a number, save before signing, send to a friend |

## Audience questions (guesses, not from comments)
- बिल्डर मागतोय ते पैसे खरंच द्यावे लागतात का? (6, 10)
- ताबा लांबला तर माझ्या हातात काय आहे? (7)
- गळती, तडे गेले तर खर्च कोणाचा? (8)
- वडिलांच्या फ्लॅटला मी नॉमिनी आहे, मग फ्लॅट माझा का? (9)

## CTA options
comment = फक्त आकडा (used) · save = सही करण्याआधी (used) · share = घर शोधणारा मित्र (used) · keyword = none · DM = none

## Fact-check table (all checked 30 Dec 2026)
| # | Question → answer | Source and what it says | Exception / note | Status |
|---|---|---|---|---|
| 1 | Stamp duty goes to → government | Maharashtra Stamp Act 1958, Schedule I Art. 25: [IGR master copy, 31 Jul 2026](https://igrmaharashtra.gov.in/pdf/documents/MASTER%20COPY%20OF%20SCHEDULE%20I%20%20II%20%20OF%20%20MSA%20%20PDF%20dt.31.07.2026.pdf) | Not a builder charge even if the builder collects it on the buyer's behalf | OK (primary) |
| 2 | Home only in a woman's name → 1 percentage point less | Order Mudrank-2021/UOR.12/CR.107/M-1 (Policy), 31 Mar 2021 ([copy](https://cdn.taxguru.in/wp-content/uploads/2021/04/Stamp-Duty-Concession-for-Womens-31-03-2021.pdf)); still printed as the editor's note under Art. 25(b) in the IGR master copy of 31 Jul 2026 | Residential only; women must be the only purchasers, so a male co-owner = no concession ("फक्त" in the question). Registration fee and local cess are not reduced | OK (primary to 31 Jul 2026; no later change found) |
| 3 | Area inside the walls, really usable → carpet | RERA 2016 s.2(k): "net usable floor area", without external walls, exclusive balcony, open terrace; internal walls included ([Act, UP-RERA copy](https://www.up-rera.in/pdf/reraact.pdf)) | "भिंतींच्या आतली" = inside the external walls | OK (primary) |
| 4 | Certificate that a building is fit to live in → OC | RERA s.2(zf) (certificate "permitting occupation of any building") and s.11(4)(b): promoter must obtain it and give it to allottees; UDCPR 2.11; reel_oc fact table | Part OC covers only the finished part | OK (primary; earlier reel) |
| 5 | GST on the price of a flat booked after OC → zero | CGST Act Schedule II para 5(b): taxable "except where the entire consideration has been received after issuance of completion certificate … or after its first occupation, whichever is earlier" ([CBIC copy of the Act](https://cbic-gst.gov.in/pdf/CGST-Act-Updated-30092020.pdf)); [GST Council FAQ](https://gstcouncil.gov.in/sites/default/files/2024-02/faq-real-estate-sector.pdf) Q29: first occupation = as per the occupation certificate | Any amount paid BEFORE OC makes it taxable, so the line says "OC नंतर बुक केलेल्या" and "फ्लॅटच्या किमतीवर" (separate service charges can carry GST) | OK. The Act copy is dated 30 Sep 2020; guides dated Dec 2026 say the same, but no official Dec 2026 page was found |
| 6 | Most a builder can take before a registered agreement → 10% | RERA s.13(1): "shall not accept a sum more than ten per cent of the cost … without first entering into a written agreement for sale … and register the said agreement"; [MahaRERA FAQ](https://maharera.maharashtra.gov.in/sites/default/files/inline-files/FAQ_1.pdf) Q58 | RERA projects | OK (primary) |
| 7 | Late possession, buyer stays → interest for every month | RERA s.18(1) proviso: "interest for every month of delay, till the handing over of the possession" | Late against the date in the agreement; the rate is set by State rules, and the agreement allows extension for some events, so no rate or amount is spoken | OK (primary) |
| 8 | Free repair of building defects → 5 years from possession | [RERA s.14(3)](https://indiankanoon.org/doc/135647347/): structural or workmanship / quality defect reported "within a period of five years … from the date of handing over possession", rectified "without further charge, within thirty days"; [MahaRERA model agreement](https://maharera.maharashtra.gov.in/sites/default/files/inline-files/afs.pdf) cl. 7.4 | Defects, not normal wear or the owner's own changes | OK (primary) |
| 9 | Nominee automatically the owner → no | MCS Act s.154B-13, first proviso: nominee is a "provisional Member … till legal heir or heirs or a person who is entitled to the flat … under will" are admitted ([text](https://societysewa.in/co-operative-societies-ordinance-2019/154b-13)); Rule 106C-6 in the [2026 Amendment Rules, 18 Jun 2026](https://taxguru.in/corporate-law/maharashtra-co-operative-societies-amendment-rules-2026.html); [Indrani Wahi, SC 2016](https://indiankanoon.org/doc/13253533/) para 20: nomination has "no relevance to the issue of title between the inheritors" | A nominee can also be an heir or be named in the will, hence "आपोआप". Section and Rules read on law sites that reproduce the gazette, not the gazette PDF | OK |
| 10 | Can the builder sell open parking → no | RERA s.2(n)(iii): open parking areas are common areas; [MahaRERA FAQ](https://maharera.maharashtra.gov.in/sites/default/files/inline-files/FAQ_1.pdf) Q31 "Open parking can't be sold as per RERA"; [housing ministry FAQ](https://rera.mohua.gov.in/new-img-rera/FAQs-on-RERA.pdf); MahaRERA Circular 36/2021, 30 Jul 2021 ([summary](https://zeus.firm.in/wp-content/uploads/News-Alert-MahaRERA-circular.pdf)) | Garage / covered parking is different and can be charged: show "Covered parking वेगळं" on screen | OK (primary) |
| - | Counts: 6 easy + 4 hard = 10 | questions 1-6, 7-10 | "इथे चुकलात, तर पैसे तुमचे जातात" is a general caution, no amount claimed | ✓ |

Dropped: "सातबारा जमिनीचा की फ्लॅटचा?" Draft rules (Nov 2026) would give each flat its own supplementary property card or 7/12-type record; objections closed about 26 Dec 2026, not final ([note](https://society.law/news/maharashtra-vertical-property-card-draft-rules-2026/)). The answer could get confusing while the reel is live. Good topic for a separate reel once final.
Also left out: Index II as "proof of ownership", agreement for sale vs sale deed, conveyance deadline: the short answer needs a "but".

On-screen notes (not in voice): 2 "फक्त महिला खरेदीदार, फक्त घर" · 5 "OC आधी पैसे दिले तर GST लागतो" · 7 "RERA कलम 18" · 8 "RERA कलम 14(3)" · 10 "Covered parking वेगळं". Footer at the end: "* माहिती 30 डिसें 2026 पर्यंत · कायदेशीर सल्ला नाही".

## Short caption
घर घेताना कोणी तुम्हाला फसवू शकतं का? 10 प्रश्नांत कळेल 👇
◾ पहिले 6 सोपे, शेवटचे 4 अवघड
◾ OC, GST, 10% चा नियम, उशिरा ताबा, नॉमिनी, open parking
◾ Covered parking चा नियम वेगळा आहे, open parking शी गल्लत करू नका
10 पैकी किती बरोबर? फक्त आकडा कमेंट करा.
सही करण्याआधी save करा, घर शोधणाऱ्या मित्राला पाठवा.
* महाराष्ट्रासाठी, माहिती 30 डिसें 2026 पर्यंत. कायदेशीर सल्ला नाही.
#PropertyQuiz #HomeBuyers #MahaRERA #MarathiReels #SRSDwell

## YouTube
### Title
घर घेताय? या 10 प्रश्नांची उत्तरं येतात का? | Property Quiz Marathi #Shorts
### Description
घर घेताना कोणी तुम्हाला फसवू शकतं का? 10 प्रश्न, पहिले 6 सोपे, शेवटचे 4 अवघड. बरोबर उत्तरं बोटांवर मोजा.

◾ स्टॅम्प ड्युटी आणि महिलांना सूट
◾ कार्पेट एरिया, OC आणि GST
◾ करार नोंदवण्याआधी किती पैसे देता येतात
◾ उशिरा ताबा, बांधकामातले दोष, नॉमिनी, open parking

10 पैकी किती बरोबर? कमेंटमध्ये फक्त आकडा लिहा.

* महाराष्ट्रासाठी. स्रोत: RERA कायदा 2016 (कलम 2, 13, 14, 18), MahaRERA FAQ आणि परिपत्रक 36/2021, IGR महाराष्ट्र, CGST कायदा, महाराष्ट्र सहकारी संस्था कायदा कलम 154B-13. माहिती 30 डिसेंबर 2026 पर्यंत. कायदेशीर सल्ला नाही.

#PropertyQuiz #HomeBuyers #MahaRERA #MarathiReels #SRSDwell
### Tags
property quiz Marathi, home buyer quiz, flat buying tips Maharashtra, RERA rules Marathi, carpet area, occupancy certificate, GST on ready flat, stamp duty women Maharashtra, 10 percent rule RERA, possession delay interest, defect liability 5 years, nominee vs owner, open parking MahaRERA, घर घेताना, फ्लॅट खरेदी, महारेरा, real estate Marathi, SRS Dwell
