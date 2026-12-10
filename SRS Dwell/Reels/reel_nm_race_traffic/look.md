# Navi Mumbai race traffic reel - look plan (LOOK_REMIX.md step 4) · 4 Dec 2026
Voice 64.4 s (vo_t.wav, Bunty sped 1.03x). Times from site/cues.js. News bulletin, time-limited (until 7 Dec 7 AM).

## The look in one line
**"Raatricha race map" (night news map)**: a dark night-blue schematic map of Palm Beach Road, Seawoods and Nerul, drawn in code like a TV traffic graphic: glowing road lines, signal pins, a **red closed stretch** and a **green alternative route** drawing itself for each change, and the race circuit as an orange loop with a chequered flag. A news frame sits on top: "वाहतूक अपडेट" lower-third, date/time chip, and a slim ticker line. One Flow (Nano Banana) still opens the hook: a night street race on a palm-lined coastal road (no logos, no text).

| | This reel | Last 3 reels |
|---|---|---|
| World | Night-blue schematic map (#0b1630 → #142a52), soft grid, glowing roads | isometric day city · top-down desk · evening house |
| Accent pair | Signal red #ff3b30 (closed) + route green #22c55e (alternative); amber #ffb020 for the race track / news chips | gold + teal · brass + mint · marigold + coral |
| Shape language | Thin glowing lines, round signal pins, news lower-thirds with a coloured tab, monospace time chips | iso blocks · flat desk objects · arched cards |
| Hero | Route map that redraws per change (closed = red dashed + ✗, alternative = green line with moving arrows), named pins | coin towers / toll gate · stamp paper · house + ribbon |
| Transition | **Map swoop**: the camera glides and zooms to the next junction; once a **chequered-flag wipe** (opening) | barrier swing · stamp wipe · door |

The map is **schematic, not to scale** (said on screen: "नकाशा प्रमाणात नाही"). Place names only as in the police notice.

## Ambient layer
- Soft map grid drifting slowly; faint car-light dots moving along the open roads (white = moving traffic, never on the closed stretch).
- Signal pins pulse gently; the race loop has a slow orange light chasing around it.
- News ticker line at y ~1470 scrolling the period "3 डिसें संध्या 6 → 7 डिसें सकाळी 7 · आपत्कालीन वाहनांना सूट".

## Scene plan
| Time | Voice | Screen |
|---|---|---|
| 0.0-8.6 | नवी मुंबई वाहतूक अपडेट… नाईट स्ट्रीट रेस, फॉर्म्युला फोर… पाम बीच रोड, सीवूड्स, नेरुळ | Flow still (night race on the coastal road) with a chequered-flag wipe into it; lower-third "वाहतूक अपडेट · नवी मुंबई" slides in; on "पाम बीच रोड" the still dissolves into the night map, the 3 areas light up (Palm Beach Road, Seawoods, Nerul). |
| 8.6-13.9 | हे बदल 3 डिसेंबर संध्याकाळी 6 पासून 7 डिसेंबर सकाळी 7 पर्यंत | Big time card: "3 डिसें · संध्या 6:00" → arrow → "7 डिसें · सकाळी 7:00", a clock ring runs once. |
| 13.9-23.7 | पाम बीच रोड: TS चाणक्य → वजराणी, वाशी→बेलापूर बंद; बेलापूर-वाशी मार्गिकेवर दोन्ही बाजू | Map swoops to Palm Beach Road: two parallel lines (two carriageways). On "बंद" the Vashi→Belapur line between the two pins turns red dashed with ✗; on "दोन्ही बाजूंची" arrows run both ways on the other carriageway (green). |
| 23.7-30.8 | नेरुळ स्टेशन → सीवूड्स मॉल बंद → राजीव गांधी पूल | Swoop to Nerul: station pin → mall pin line turns red; green route draws via the Rajiv Gandhi bridge pin. |
| 30.8-37.7 | सेक्टर 18 तलाव → बालाजी मंदिर, तेरणा हॉस्पिटल, राजीव गांधी पूल | Lake pin → green route through Balaji Mandir and Terna Hospital pins to the bridge, pins pop on their words. |
| 37.7-45.6 | सीवूड्स मॉल → नेरुळ / वाशी: डी मार्ट, सावला चौक, अक्षर सिग्नल, सेक्टर 50 | Mall pin → green route through D-Mart, Savala Chowk, Akshar Signal, Sector 50 pins (one per word). |
| 45.6-51.6 | पोलीस, अग्निशमन, रुग्णवाहिका… सूट | Three icon chips (police, fire, ambulance) roll along a red closed road with a green "सूट ✓" badge. |
| 51.6-60.6 | स्पर्धा 4-6 डिसेंबर… सुमारे 3.7 km स्ट्रीट सर्किट… सूचना तपासा | Map zooms out: the race circuit loop draws itself in orange with a chequered flag; chip "4-6 डिसें · ~3.7 km". On "सूचना तपासा" a chip "प्रवासापूर्वी वाहतूक पोलिसांच्या सूचना तपासा". |
| 60.6-66.6 | अशाच अपडेटसाठी… फॉलो करा | Logo card on the map, Follow → Following; footer "स्रोत: नवी मुंबई वाहतूक पोलीस अधिसूचना (बातम्यांनुसार) · नकाशा प्रमाणात नाही". |

## Reuse vs new
- Reuse: engine.js, fx.js, lib.js, cta.js, cues.js.
- New shared drawings (engine/newsmap.js): night map canvas with grid + moving traffic dots, road line / pin / closed-stretch / alternative-route helpers, news lower-third, ticker, time card, chequered-flag wipe, map swoop camera.
