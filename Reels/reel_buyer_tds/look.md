# 1% TDS reel - look plan (LOOK_REMIX.md step 4) · 3 Dec 2026
Voice 70.4 s (vo_t.wav, Rohit sped 1.08x). Times below are from site/cues.js (tools/make_cues_js.py).

## The look in one line
**"Paishacha pravas" (the money's journey)**: a bright daytime **isometric mini-city** seen at 3/4 angle. The buyer's house on one side, the builder's office tower on the other, and the Income Tax office in between. Money travels as gold coin packets along the roads; a **toll gate labelled "1% TDS"** splits one packet off to the tax office. The whole reel is about where the money goes, so the screen shows exactly that.

| | This reel | Last 3 reels |
|---|---|---|
| World | Isometric daytime city on a sand-coloured ground, soft clouds, sky #dfe9f7 → #f6f1e6, navy roads | top-down desk · evening city front view · paper |
| Accent pair | Gold #c9a66f (money) + teal #1f8a8a (tax office); coral #e8382a only for "notice" / "व्याज"; green #1f9d61 for "✓ OK" | brass + mint · marigold + coral · paper ink |
| Shape language | Isometric blocks (30° faces, 3 shades per block), round coin packets, road paths with moving dashes | flat objects with drop shadows · arched cards · paper cuts |
| Hero style | Isometric buildings (house, office tower, IT office with a dome), toll gate with a barrier arm, coin packets, a truck, isometric bar towers for prices | stamp paper, bundles · building + ribbon · line icons |
| Transition | **Map pan**: the camera glides across the city to the next district (slight zoom), and once a **toll barrier swing** wipes the frame | stamp wipe · door / ribbon · paper cuts |

## Ambient layer (all reel)
- Small cars and auto-rickshaws drive along the roads in loops; road dashes move.
- Soft clouds drift and cast faint shadows over the ground.
- Windows of the office tower glint now and then.
- Very slow camera drift over the map.
No fixed decorative object (memory: no-fixed-props): everything on screen belongs to the story.

## Scene plan
| Time | Voice | Screen (hero + motion) |
|---|---|---|
| 0.0-5.6 | साठ लाखांचं घर घेतलं, सगळे पैसे बिल्डरला दिले... इन्कम टॅक्सची नोटीस | Hook. Wide map: buyer's house left, builder tower right. A big gold packet "₹60 लाख" rolls along the road from the house straight to the tower (all of it). On "नोटीस" a coral envelope "NOTICE" drops from the sky onto the house; small shake. Title: "₹60 लाख → builder…" then "Income Tax notice!" |
| 5.6-13.0 | कारण पन्नास लाख किंवा जास्त... एक टक्का... बिल्डरची नाही, तुमची | Camera pans to the middle: the Income Tax office (teal dome) appears between them and a toll gate rises on the road with the sign "1% TDS". On "बिल्डरची नाही, तुमची" a pointer chip "जबाबदारी: खरेदीदार" pops over the house. |
| 13.0-16.8 | चला... समजून घेऊया | Toll barrier swing wipe. |
| 16.8-30.0 | कायद्यानुसार ₹50 लाख+... 1% कापून सरकारकडे... ₹60 लाख → ₹60,000... builder ला ₹59.4 लाख | Top: law chip "Income-tax Act 2025 · कलम 393(1)" with a small "(आधी 194-IA)". A threshold bar: an isometric tower marked "₹50 लाख" line; the ₹60 L tower grows past it (green tick). On "एक टक्का" the packet reaches the toll; a small slice (₹60,000) splits off and flies to the IT office; the rest (₹59,40,000) continues to the builder. Counters on both packets count on their words. |
| 30.0-34.3 | पण किंमत ₹48 लाख, पार्किंग, क्लब वेगळे? | Open loop. A ₹48 L tower stands under the ₹50 L line; next to it two small blocks "Parking" and "Club" sit apart, a "?" floats. |
| 34.3-47.7 | सुटका नाही... charges किमतीत... ready reckoner जास्त... नवरा-बायको एकूण | On "किमतीतच" the Parking and Club blocks stack onto the ₹48 L tower and it rises above ₹50 L (line flashes). On "रेडी रेकनर" a second, taller tower "stamp duty value" appears beside it and gets a gold crown "जी जास्त, ती". On "नवरा-बायको" two small person pins with ₹30 L + ₹30 L packets merge into one ₹60 L packet that crosses the line. |
| 47.7-58.9 | हप्त्यांमध्ये?... प्रत्येक हप्त्यावर 1%... 30 दिवसांत ऑनलाइन फॉर्म... TAN नको, PAN पुरेसा | A small truck pulls a train of instalment packets through the toll; each one drops a 1% coin into a chute to the IT office (one pop per packet, max 3 visible). A 30-day calendar ring fills "महिन्याच्या शेवटापासून 30 दिवस". On "ऑनलाइन फॉर्म" an envelope "Form 141 (आधी 26QB)" flies to the IT dome. On "टॅन" a TAN card gets a coral ✗, a PAN card a green ✓. |
| 58.9-63.7 | उशीर... दर महिन्याला व्याज... प्रमाणपत्र builder ला | A meter above the IT office ticks "व्याज: दर महिना" (coral). Then a certificate "Form 132 (आधी 16B)" flies from the buyer's house to the builder tower and lands with a green ✓. |
| 63.7-70.4 | तुम्ही TDS कापला होता का? ... फॉलो | CTA comment box over the city ("हो, Form भरला ✓"). Outro: logo card on the map, Follow → Following, sources footer. |

## Screen-never-empty checks
- Top third: title / law chip. Middle: the map district with the hero buildings and packets. Lower third: counters, cards (TAN/PAN), certificate, comment box.
- Hero micro-motion: packets roll and bob, the toll arm lifts and drops, cars keep driving, dome flag waves.
- Max 3 reading items at once; ambient + HUD do not count.

## Reuse vs new
- Reuse: engine.js, fx.js, lib.js, cta.js, cues.js. Nothing from desk.js / home.js visually (different world).
- New shared drawings (engine/isocity.js): isometric ground + roads with moving dashes, iso building blocks (house, tower, dome office), toll gate with barrier, coin packet, truck + packet train, iso bar towers with a threshold line, person pins, map-pan camera, barrier-swing transition.
