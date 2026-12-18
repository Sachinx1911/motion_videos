"""Per-shot staging plan: SETUP (who is where, where the camera is), START frame, ACTION second by second, END frame.
These override the loose text in bible.py. Rule: one simple action, no object passed between hands, END = held pose."""

PLAN = {
"S01": dict(
 setup="Inside MAA'S KITCHEN (use the kitchen reference image as the exact room). RAVI sits cross-legged on the straw mat on the LEFT of frame, "
       "body turned three-quarters to the right. A steel plate with ONE roti already on it rests on the mat in front of his knees. MAA sits on a "
       "low wooden stool on the RIGHT of frame, next to the gas stove, turned three-quarters to the left, looking at him. The stove is behind her "
       "on the right, the small window with golden light is behind RAVI on the left. Camera: medium two-shot, 35mm lens, at seated eye level "
       "(about 1 metre high), 2 metres in front of them, both faces visible.",
 start="RAVI's RIGHT hand rests on his knee, the roti lies untouched on his plate; MAA's hands rest in her lap, she watches him.",
 action=[("0.0-2.0 s", "RAVI tears a small piece of roti with the fingers of his RIGHT hand (the plate stays on the mat)."),
         ("2.0-4.0 s", "He eats the piece and closes his eyes for a moment, enjoying it."),
         ("4.0-6.0 s", "He opens his eyes and smiles at MAA; MAA smiles back warmly and tilts her head."),
         ("6.0-8.0 s", "Both hold this smiling pose, only steam drifts from the roti.")],
 end="RAVI and MAA smiling at each other, his RIGHT hand near his mouth, the plate on the mat with the torn roti; nobody moves.",
 move="very slow push-in"),
"S02": dict(
 setup="Night, on RAVI's bed in his room. Top-down view straight down onto his open LEFT palm held above the blue-checked bed sheet. 100mm macro.",
 start="Three coins and one crumpled 10-rupee note lie in the middle of the LEFT palm; the RIGHT index finger rests at the palm's edge.",
 action=[("0.0-2.5 s", "The RIGHT index finger slides the coins apart one by one."),
         ("2.5-4.0 s", "The finger stops; the palm sinks a little, as if he sighs.")],
 end="Coins spread in the open LEFT palm, finger still.", move="locked-off"),
"S02c": dict(
 setup="Night, RAVI's room, the paper wall calendar on the right wall (from the room reference). Camera straight-on to the calendar, 85mm, close-up; only the calendar and his RIGHT hand in frame.",
 start="No circle yet; the RIGHT hand holds an uncapped red marker with its tip just left of the date 31.",
 action=[("0.0-2.5 s", "The marker draws one smooth red circle around 31."),
         ("2.5-4.0 s", "The hand lifts away and leaves frame to the right.")],
 end="Calendar alone, a red circle around 31.", move="locked-off"),
"S03": dict(
 setup="Night, RAVI sits on the edge of his bed (room reference), facing the window wall. Camera behind his RIGHT shoulder, over-the-shoulder, 50mm, at his shoulder height. The phone in his RIGHT hand is held up at chest height in the centre of frame.",
 start="Phone upright in RIGHT hand, green screen facing camera, thumb on the phone's side.",
 action=[("0.0-4.0 s", "He holds the phone almost still and breathes slowly; his shoulder rises and falls once.")],
 end="Same pose, phone still.", move="locked-off"),
"S04": dict(
 setup="Night, RAVI sits on his bed; camera in front of him slightly below eye level, 50mm medium close-up, the phone just below frame in his RIGHT hand lighting his face from below. Window grille and ceiling fan behind him, blurred.",
 start="He looks down at the phone, neutral face.",
 action=[("0.0-2.0 s", "His eyebrows pull together, curious."), ("2.0-4.0 s", "He leans a little closer toward the phone.")],
 end="Leaning in, eyes narrowed, lit from below.", move="slow push-in"),
"S05": dict(
 setup="Night, close-up of RAVI's RIGHT hand holding the phone upright toward camera, 85mm; bed sheet and dark room blurred behind.",
 start="Phone upright, green screen fully visible, thumb on the side.",
 action=[("0.0-8.0 s", "The hand holds the phone almost still with a tiny natural tremor.")],
 end="Same, slightly closer.", move="very slow push-in"),
"S07": dict(
 setup="Night at the CHAI STALL LANE (use the stall reference image as the exact place). The stall counter is on the RIGHT half of frame, KAKA "
       "stands behind it facing left. RAVI stands in the lane on the LEFT half of frame, 1 metre from the counter, facing right. On the counter "
       "right in front of RAVI stands ONE empty small clear glass. Camera: medium-wide two-shot, 35mm, eye level, 3 metres away, both full upper bodies visible.",
 start="RAVI's BOTH HANDS EMPTY at his sides. The glass on the counter is EMPTY. KAKA holds the kettle in his RIGHT hand above the glass.",
 action=[("0.0-2.5 s", "KAKA tilts the kettle and pours chai into the glass until it is full; steam rises."),
         ("2.5-3.5 s", "KAKA sets the kettle down on the stove."),
         ("3.5-5.0 s", "Only now RAVI reaches out with his LEFT hand, picks the full glass up from the counter."),
         ("5.0-6.0 s", "RAVI holds the glass at chest height and nods thanks.")],
 end="Full glass in RAVI's LEFT hand at chest height, his RIGHT hand empty at his side; KAKA's hands on the counter.", move="slow push-in"),
"S08": dict(
 setup="Same stall at night. Camera beside the stall's LEFT wooden post, looking back at RAVI, 50mm medium close-up; the blank tin QR plate on the post is soft in the right foreground.",
 start="Chai glass in RAVI's LEFT hand at chest height; his RIGHT hand holds the phone low.",
 action=[("0.0-1.5 s", "He raises the phone with his RIGHT hand toward the tin plate."), ("1.5-4.0 s", "He holds it steady, concentrating.")],
 end="Phone held up facing the plate, glass still in LEFT hand.", move="locked-off"),
"S09": dict(
 setup="Same stall. Camera behind RAVI's RIGHT shoulder, 50mm over-the-shoulder; phone in his RIGHT hand centre frame; the glass in his LEFT hand low left, blurred; bulbs as bokeh.",
 start="Phone upright, green screen visible, thumb resting on the side.",
 action=[("0.0-1.5 s", "His thumb moves onto the lower part of the screen and taps once."), ("1.5-8.0 s", "The thumb returns to the side; the phone stays still.")],
 end="Phone still, thumb on the side.", move="locked-off"),
"S10": dict(
 setup="Same lane, now dark and cold blue (bulbs off). Macro close-up of the chai glass in RAVI's LEFT hand, red thread visible on the wrist, 100mm.",
 start="Cold still tea with a thin skin on top, no steam.",
 action=[("0.0-4.0 s", "His fingers slowly tighten around the glass. Nothing else moves.")],
 end="Fingers tight on the glass.", move="very slow push-in"),
"S11": dict(
 setup="Same lane, cold blue night, bulbs off. Wide 24mm, eye level. RAVI on the LEFT of frame facing right, glass in LEFT hand. Stall on the RIGHT, KAKA in front of it with both hands up on the raised shutter.",
 start="Shutter rolled up, KAKA's hands on its bottom edge.",
 action=[("0.0-2.0 s", "KAKA pulls the shutter all the way down to the counter."), ("2.0-4.0 s", "KAKA turns and walks out of frame to the right.")],
 end="Closed shutter, empty lane, RAVI alone on the left holding the glass.", move="locked-off"),
"S12": dict(
 setup="Same dark lane. Close-up of RAVI's RIGHT hand holding the phone toward camera, 85mm; closed shutters blurred behind.",
 start="Phone upright, green screen.", action=[("0.0-4.0 s", "The hand trembles very slightly.")], end="Same.", move="locked-off"),
"S13": dict(
 setup="Same lane. Extreme close-up of RAVI's eyes and eyebrows, 85mm, lit cold blue from below by the phone.",
 start="Eyes looking down, normal.",
 action=[("0.0-1.5 s", "His eyes widen in fear."), ("1.5-3.0 s", "He blinks twice."), ("3.0-4.0 s", "His breath catches, eyes frozen wide.")],
 end="Eyes wide open, frozen.", move="locked-off"),
"S14": dict(
 setup="Same dark lane. Camera behind RAVI's RIGHT shoulder, 50mm over-the-shoulder; phone in RIGHT hand centre frame.",
 start="Phone upright, green screen.", action=[("0.0-7.0 s", "He holds the phone still, breathing heavily; his shoulder rises and falls.")],
 end="Same, slightly closer.", move="very slow push-in"),
"S15": dict(
 setup="Morning at the OLD BUILDING LANDING (use the landing reference). RAVI stands inside his open turquoise doorway on the LEFT of frame, facing right. LANDLORD stands on the landing on the RIGHT of frame facing left, 1.5 metres from him, the staircase railing behind the landlord. Camera: medium two-shot, 35mm, eye level, slightly low on the LANDLORD side.",
 start="RAVI's phone in his RIGHT hand hanging at his side. LANDLORD's arms folded.",
 action=[("0.0-2.0 s", "The LANDLORD unfolds his arms and holds his open RIGHT palm out toward RAVI."),
         ("2.0-3.5 s", "He taps his foot once and raises his eyebrows."), ("3.5-5.0 s", "Both hold still; RAVI swallows.")],
 end="LANDLORD's palm held out, RAVI still in the doorway.", move="locked-off"),
"S16": dict(
 setup="Same landing. Camera behind RAVI's RIGHT shoulder, 50mm over-the-shoulder, phone in his RIGHT hand centre frame; LANDLORD's white kurta and palm blurred on the right behind.",
 start="Phone upright, green screen.", action=[("0.0-5.0 s", "RAVI holds the phone still; behind, the blurred landlord shifts his weight once.")],
 end="Same.", move="locked-off"),
"S17": dict(
 setup="Macro close-up of RAVI's RIGHT thumb above the lower part of the phone's green screen, 100mm, morning light.",
 start="Thumb 1 cm above the screen.", action=[("0.0-1.5 s", "The thumb presses down once firmly."), ("1.5-3.0 s", "It stays pressed.")],
 end="Thumb pressed on the screen.", move="locked-off"),
"S18": dict(
 setup="Grey rainy day in RAVI's ROOM (room reference): rain on the grilled window on the LEFT of the back wall; RAVI lies on the bed on the right. Camera: medium shot, 35mm, eye level from the foot of the bed.",
 start="RAVI lying on his back; phone face-down on the pillow next to his RIGHT hand.",
 action=[("0.0-1.5 s", "He wakes with a start and sits up."), ("1.5-3.0 s", "He rubs his head with his LEFT hand, confused."),
         ("3.0-4.0 s", "He turns his head to look at the phone.")],
 end="Sitting up, looking at the phone on the pillow.", move="locked-off"),
"S19": dict(
 setup="Same rainy room. Close-up of RAVI's RIGHT hand holding the phone upright toward camera, 85mm; rainy window as grey bokeh behind.",
 start="Phone upright, green screen.", action=[("0.0-2.0 s", "The phone buzzes twice with small shakes."), ("2.0-7.0 s", "It stays still in his hand.")],
 end="Same, still.", move="locked-off"),
"S21": dict(
 setup="Grey day, the stone staircase of the landing (landing reference). Camera at the bottom of the stairs looking up, 24mm low angle.",
 start="RAVI at the top step, RIGHT hand on the railing with the phone gripped in it.",
 action=[("0.0-3.0 s", "He runs down the stairs toward camera, RIGHT hand sliding on the railing.")],
 end="RAVI near the bottom, close to camera.", move="handheld, slight shake"),
"S22": dict(
 setup="Rainy street at dusk (street reference). Side view, 35mm; the auto rickshaw fills the middle of frame, RAVI visible in the back seat.",
 start="Auto on the left third of frame driving right; RAVI holds the rail with his LEFT hand.",
 action=[("0.0-3.0 s", "The auto drives straight from left to right; the camera tracks alongside at the same speed.")],
 end="Auto still centred, rain streaking.", move="tracking left to right"),
"S23": dict(
 setup="HOSPITAL CORRIDOR (corridor reference). Camera in the centre of the corridor at eye level, 24mm, looking down its length; benches on the LEFT, ward doors on the RIGHT.",
 start="RAVI far down the corridor walking toward camera, phone in RIGHT hand.",
 action=[("0.0-3.0 s", "He walks fast toward camera, looking at the ward doors; camera tracks backward at his pace.")],
 end="RAVI in medium shot, still walking.", move="tracking backward"),
"S24": dict(
 setup="HOSPITAL WARD (ward reference). MAA asleep on her back in the bed against the right wall; drip stand on the left of the bed. Camera at the foot-left of the bed, 50mm medium shot.",
 start="MAA asleep, blanket to her chest, drip line on her LEFT forearm.",
 action=[("0.0-4.0 s", "Her chest rises and falls slowly; one drop falls in the drip chamber.")],
 end="Same, asleep.", move="very slow push-in"),
"S25": dict(
 setup="HOSPITAL CORRIDOR outside the ward. RAVI on the LEFT of frame facing right; DOCTOR on the RIGHT facing left, 1 metre apart. Camera: medium two-shot, 35mm, eye level.",
 start="RAVI already holds the unfolded white bill in BOTH hands at chest height. DOCTOR's hands in her coat pockets.",
 action=[("0.0-2.0 s", "The DOCTOR speaks softly and nods once."), ("2.0-5.0 s", "RAVI looks down at the bill; his face falls and his hands start to tremble.")],
 end="RAVI's head bowed over the bill; DOCTOR still in place.", move="locked-off"),
"S26": dict(
 setup="Same corridor. Camera behind RAVI's RIGHT shoulder, 50mm over-the-shoulder; phone in his RIGHT hand centre frame; the crumpled bill in his LEFT hand low left, blurred.",
 start="Phone upright, green screen, thumb on the side.",
 action=[("0.0-3.0 s", "His thumb rises from the side of the phone."), ("3.0-8.0 s", "It hovers just above the screen, trembling, and never touches it.")],
 end="Thumb hovering above the screen.", move="locked-off"),
"S28": dict(
 setup="Same corridor. Close-up of RAVI's face, 85mm, looking down at the phone below frame; green-tinted tube light.",
 start="Eyes wet, looking down.", action=[("0.0-2.5 s", "A single tear rolls down his cheek."), ("2.5-4.0 s", "His lower lip trembles.")],
 end="Tear on his cheek, looking down.", move="slow push-in"),
"S29": dict(
 setup="HOSPITAL WARD. Close-up of RAVI's RIGHT hand holding the phone upright toward camera, 85mm; MAA asleep in the bed blurred behind.",
 start="Phone upright, green screen.", action=[("0.0-5.0 s", "His hand shakes slightly."), ("5.0-7.0 s", "One teardrop falls onto the edge of the phone case."), ("7.0-10.0 s", "The phone stays still.")],
 end="Same, a tear on the phone's edge.", move="locked-off"),
"S30": dict(
 setup="HOSPITAL WARD. RAVI sits on a steel stool on the LEFT of frame facing right, beside the bed; MAA asleep in the bed on the RIGHT, face turned slightly toward him. Camera: medium two-shot, 50mm, seated eye level.",
 start="RAVI looks down at the phone in his RIGHT hand resting on his knee.",
 action=[("0.0-3.0 s", "He slowly lifts his eyes from the phone and looks at his sleeping mother."), ("3.0-6.0 s", "He holds that look, a tear on his cheek.")],
 end="RAVI looking at MAA, both still.", move="slow push-in"),
}
