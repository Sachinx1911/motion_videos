"""Samay Pay Ep1 production bible + shot list -> production/BIBLE.md and production/SHOTS.md (+ shots.json for Flow).
Edit the data here, then run:  python production/bible.py
Every prompt is written out in full (no shorthand), because Flow remembers nothing between shots."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))

# ------------------------------------------------------------------ LOOK
STYLE = ("High-end stylised 3D animated feature film look, appealing expressive character design with slightly exaggerated proportions, "
         "detailed fabric and skin textures, rich cinematic lighting with soft global illumination and rim light, 16:9 widescreen frame, "
         "shallow depth of field with soft bokeh, filmic colour grade. No text, no letters, no logos anywhere.")
VIDEO_TAIL = ("Animated like a top feature-film character animator: clear anticipation before each action, ease-in and ease-out, natural arcs, "
              "follow-through and overlapping action on hair and clothes, believable weight and balance, subtle acting in the eyes and face. "
              "Keep every character's face, hair, clothes and props exactly as in the first frame for the whole clip. "
              "Natural physics, no morphing, no extra fingers, no new objects appearing. "
              "Quiet ambience only, no music, no speech.")

# ------------------------------------------------------------------ CHARACTERS
CHAR = {
 "RAVI": dict(mr="रवि (हिरो), 24 वर्षं",
  look="RAVI, a 24-year-old Indian man: slim build, warm wheat-brown skin, messy short black hair with a fringe falling over the forehead, "
       "thick dark eyebrows, light stubble, large tired dark-brown eyes, thin face. Wears a grey-and-white check flannel shirt, open, sleeves "
       "rolled to mid-forearm, over a plain mustard-yellow round-neck t-shirt, charcoal-grey trousers, worn black canvas sneakers. "
       "A thin red thread (kalava) is tied on his LEFT wrist."),
 "MAA": dict(mr="आई, 55 वर्षं",
  look="MAA, a 55-year-old Indian mother: short, soft round face, kind smile lines, grey hair pulled into a low bun, small round red bindi, "
       "thin gold-rimmed round glasses, wears a bottle-green cotton saree with a thin maroon border, two red glass bangles on each wrist."),
 "KAKA": dict(mr="चहावाले काका, 70 वर्षं",
  look="KAKA, a 70-year-old thin Indian tea seller: bald on top with white hair at the sides, thick white moustache, deep wrinkles, bony arms, "
       "wears a white sleeveless cotton vest and a faded blue checked lungi, a red-and-white checked towel over his LEFT shoulder."),
 "LANDLORD": dict(mr="घरमालक, 55 वर्षं",
  look="LANDLORD, a 55-year-old heavy-set Indian man: round belly, thinning black hair combed back, thick black moustache, gold-rimmed rectangular "
       "glasses, wears a crisp white kurta and white pyjama, a gold wristwatch on his left wrist, stern face."),
 "DOCTOR": dict(mr="डॉक्टर, 40 वर्षं",
  look="DOCTOR, a 40-year-old Indian woman doctor: hair tied in a low bun, small black-framed glasses, tired kind face, wears a white doctor's coat "
       "over light-blue scrubs, a stethoscope around her neck."),
}
SHEET = ("Character turnaround sheet on a plain light-grey background: the same character shown full body front view, three-quarter view, "
         "side profile and back view, plus a close-up of the face and a close-up of both hands. Neutral standing pose, even soft studio light. ")

# ------------------------------------------------------------------ LOCATIONS (layout fixed as seen from the MAIN camera)
LOC = {
 "L0": dict(mr="आईचं स्वयंपाकघर (आठवण, उबदार)",
  plate="MAA'S KITCHEN, a small old Indian home kitchen at dusk: floor-level seating on a woven straw mat in the foreground; on the RIGHT a low "
        "brick platform with a black iron tawa on a two-burner gas stove; steel utensils on wooden shelves on the back wall; a small window "
        "on the LEFT of the back wall with warm golden sunset light pouring in; yellow-ochre walls with soft cracks."),
 "L1": dict(mr="रविची भाड्याची खोली",
  plate="RAVI'S RENTED ROOM, a tiny 10 by 10 foot room in an old city building: a single black iron bed with a thin blue-checked sheet against the "
        "BACK wall on the RIGHT side; a window with an iron grille on the BACK wall on the LEFT, looking onto a lane; a wooden door on the LEFT wall; "
        "a paper wall calendar on the RIGHT wall above a small wooden table with a steel water bottle; a slow ceiling fan; peeling turquoise paint."),
 "L2": dict(mr="रात्रीची चहाची टपरी, गल्ली",
  plate="CHAI STALL LANE at night: a narrow old Indian lane with cobblestones; the wooden chai stall stands on the RIGHT side of frame with a "
        "rusty corrugated tin roof and a rolling metal shutter rolled up above it; on the stall counter: a clay stove with glowing coals, a dented "
        "steel kettle, a wire rack of small clear glasses, jars of biscuits; a small blank tin plate for a QR code is nailed to the stall's LEFT "
        "wooden post; warm string bulbs hang across the lane; old houses with green doors on the LEFT."),
 "L3": dict(mr="बिल्डिंगचं दार आणि जिना",
  plate="OLD BUILDING LANDING in morning light: Ravi's turquoise wooden door on the LEFT of frame, open inward; a narrow stone staircase going "
        "DOWN on the RIGHT side with a black iron railing; cracked lime-washed walls, an electricity meter box, a small window with daylight."),
 "L4": dict(mr="पावसातला रस्ता, रिक्षा",
  plate="RAINY CITY STREET at dusk: heavy rain, wet reflective road, a yellow-and-black auto rickshaw, blurred shop lights and street lamps, "
        "puddles; traffic moves from frame LEFT to frame RIGHT."),
 "L5": dict(mr="सरकारी हॉस्पिटलचा corridor",
  plate="GOVERNMENT HOSPITAL CORRIDOR: a long straight corridor going away from camera; lower half of the walls pale green, upper half cream; "
        "flickering tube lights on the ceiling; steel benches along the LEFT wall; ward doors with frosted glass on the RIGHT wall; worn stone floor."),
 "L6": dict(mr="आईचा वॉर्ड",
  plate="HOSPITAL WARD: a single iron hospital bed against the RIGHT wall with a white sheet and a pale blue blanket; a window behind the head "
        "of the bed on the BACK wall with soft grey daylight; a steel drip stand on the LEFT side of the bed with a clear drip bag; a small "
        "steel side table; pale green walls."),
}

# ------------------------------------------------------------------ PROPS / CONTINUITY RULES
PROPS = [
 "Phone: plain black smartphone in a black case, always in RAVI's RIGHT hand. In phone-insert shots the screen is flat chroma green #00FF00 (our app UI is put in later).",
 "Red thread (kalava) on RAVI's LEFT wrist in every shot: this is how we check the hands are not swapped.",
 "Chai glass: a small clear glass. S07 starts with it EMPTY ON THE COUNTER, Kaka pours, only then RAVI picks it up with his LEFT hand. From S08 to S11 it stays in his LEFT hand.",
 "Coins: a few coins and one crumpled 10-rupee note in RAVI's LEFT palm (S02).",
 "Calendar: paper wall calendar on L1's right wall, dates 1–31, red marker circle around 31 (S02c onward).",
 "Hospital bill: one folded white A4 sheet; at the start of S25 it is already in RAVI's hands (no passing between hands on camera).",
]
RULES = [
 "180-degree rule: in every two-person scene RAVI is on frame LEFT looking right; the other person (Kaka, Landlord, Doctor, Maa) is on frame RIGHT looking left.",
 "Screen direction: RAVI always moves from frame LEFT to frame RIGHT when going toward trouble (stall, stairs, auto, hospital).",
 "One clip = one action with a clear start and end. No objects passing between hands, nothing thrown, no vehicles turning.",
 "Every shot's START state = the previous shot's END state (who is where, what is in which hand).",
 "Phone inserts: over RAVI's RIGHT shoulder or a close-up of his RIGHT hand; the green screen is fully visible, facing camera, large in frame, held almost still; only the thumb may cross it.",
 "Grades by act: warm amber (memory, before the app) → cold teal-blue night (after first payment) → grey rain (day 3) → sickly green hospital.",
]
ANIM = [
 "Acting first: every shot has one clear emotion and one clear action (a 'beat'); the face and eyes sell it.",
 "12 animation principles in every clip: anticipation, ease-in/ease-out, arcs, follow-through and overlapping action (hair, shirt), weight, secondary action, appeal.",
 "Hold poses: start and end every clip on a readable still pose so cuts land cleanly (match-on-action cuts between shots).",
 "Silhouette: each key pose must read clearly in silhouette; hands never hidden behind the body when they matter (phone, glass).",
]
LENS = [
 "Wide 24mm: establishing shots of each location.",
 "Medium 35mm: two-person scenes, eye level.",
 "Close-up 50–85mm: faces and emotion, background soft.",
 "Macro 100mm: inserts (coins, glass, thumb, calendar), very shallow depth of field.",
 "Moves: slow push-in for tension, locked-off for shocks, short handheld only for the panic run (S21).",
]

# ------------------------------------------------------------------ SHOTS (t = start time in the voice timeline, d = shot length)
# chars = characters in frame, loc = location, refs = what to attach in Flow, start/end = continuity state
S = []
def shot(id, t, d, beat, chars, loc, cam, start, end, image, video, refs, clip=None, note=""):
    S.append(dict(id=id, t=t, d=d, beat=beat, chars=chars, loc=loc, cam=cam, start=start, end=end,
                  image=image, video=video, refs=refs, clip=clip or max(4, min(10, round(d + 1))), note=note))

shot("S01", 0.0, 6.7, "आईच्या हातची गरम पोळी (आठवण)", ["RAVI", "MAA"], "L0",
 "Medium two-shot, 35mm, eye level of a seated person, slow push-in. RAVI frame LEFT sitting cross-legged, MAA frame RIGHT kneeling by the stove.",
 "RAVI holds an empty steel plate in his LEFT hand; MAA holds a hot roti with steel tongs in her RIGHT hand.",
 "The roti is on RAVI's plate; both smile.",
 "Medium two-shot at seated eye level in MAA'S KITCHEN. RAVI sits cross-legged on the straw mat on the LEFT of frame, facing right, holding an "
 "empty steel plate in his LEFT hand. MAA kneels on the RIGHT of frame beside the gas stove, facing left toward him, holding a puffed hot roti "
 "with steel tongs in her RIGHT hand, steam rising. Warm golden sunset light from the window behind, background softly blurred.",
 "MAA leans forward and places the hot roti from her tongs onto RAVI's steel plate, then smiles warmly at him; RAVI looks up at her and smiles back. "
 "Slow steady push-in. Steam drifts up from the roti.",
 ["RAVI sheet", "MAA sheet", "L0 plate"], clip=8, note="✅ सरांनी OK केलेला पहिला clip (A01) तोच ठेवला. हा shot पुन्हा बनवायचा नाही.")

shot("S02", 6.7, 1.0, "हातात फक्त थोडी चिल्लर", ["RAVI"], "L1",
 "Top-down macro insert, 100mm, locked-off, night lamp light.",
 "A few coins and a crumpled 10-rupee note lie in RAVI's open LEFT palm (red thread visible on the left wrist).",
 "His RIGHT index finger has pushed the coins apart; the palm stays open.",
 "Top-down extreme close-up of RAVI's open LEFT palm with a thin red thread on the wrist, holding three small coins and one crumpled faded "
 "brown 10-rupee note; his RIGHT index finger rests at the edge of the palm. Under the hand, out of focus, a blue-checked bed sheet. Dim warm "
 "night lamp light from the left, very shallow depth of field.",
 "RAVI's RIGHT index finger slowly slides the coins apart one by one in his LEFT palm, then stops; the palm sinks slightly with a small sigh. Locked-off camera.",
 ["RAVI sheet (hands)", "L1 plate"], clip=4)

shot("S02c", 7.7, 1.3, "महिन्याची शेवटची तारीख: 31 ला लाल गोल", ["RAVI (hand only)"], "L1",
 "Close-up, 85mm, straight-on to the wall calendar, locked-off.",
 "Calendar on the wall, no circle yet; RAVI's RIGHT hand holds an uncapped red marker near the date 31.",
 "A red circle surrounds 31; the hand moves out of frame to the right.",
 "Straight-on close-up of a paper wall calendar on a peeling turquoise wall: a clean month grid with large black dates 1 to 31, the last row "
 "ending with 31 at the bottom right. RAVI's RIGHT hand (grey check shirt cuff, no thread on this wrist) enters from the right holding an "
 "uncapped red marker, its tip just next to the number 31. Night, warm lamp light.",
 "The hand slowly draws one smooth red circle around the date 31, then lifts and moves out of frame to the right. The calendar and all numbers stay exactly the same. Locked-off camera.",
 ["RAVI sheet (hands)", "L1 plate"], clip=4, note="या एकाच clip मध्ये अंक हवेत: on_screen_text चालू ठेवायचं.")

shot("S03", 9.0, 2.2, "PHONE: account मध्ये ₹212 (SMS)", ["RAVI"], "L1",
 "Over-the-shoulder insert over RAVI's RIGHT shoulder, 50mm, locked-off; he sits on the bed at night, phone in RIGHT hand.",
 "RAVI sits on the bed, phone in RIGHT hand, green screen facing camera.", "Same, phone almost still.",
 "Over-the-shoulder shot from behind RAVI's RIGHT shoulder: he sits on the iron bed at night in his small room, holding a black smartphone "
 "upright in his RIGHT hand at chest height; the phone screen is flat, evenly lit pure chroma green #00FF00 with no icons and no text, fully "
 "visible and large in frame. His messy black hair and the check shirt shoulder are soft in the foreground; the dark room and window grille blurred behind.",
 "RAVI holds the phone almost still and breathes slowly; his thumb rests on the side of the phone. The green screen stays flat, fully visible and facing the camera. Locked-off camera.",
 ["RAVI sheet", "L1 plate"], clip=4, note="Green screen: इथे आपली ₹212 SMS screen बसेल.")

shot("S04", 11.2, 1.4, "रवि screen कडे बघतो, उत्सुक", ["RAVI"], "L1",
 "Medium close-up, 50mm, slightly low angle, his face lit from below by the phone glow.",
 "RAVI sits on the bed, phone in RIGHT hand below frame, face lit blue-white.", "He has leaned closer, eyes narrowed with curiosity.",
 "Medium close-up of RAVI sitting on his iron bed at night, facing camera slightly to the right, looking down at a phone held in his RIGHT hand "
 "just below the frame; cool white phone glow lights his face from below; the ceiling fan and window grille dark and blurred behind; red "
 "thread visible on his left wrist resting on his knee.",
 "RAVI frowns slightly and leans a little closer to the phone, curious; the ceiling fan turns slowly behind him. Slow push-in.",
 ["RAVI sheet", "L1 plate"], clip=4)

shot("S05", 12.6, 7.9, "PHONE: नवीन app 'समय Pay' install होतं", ["RAVI"], "L1",
 "Close-up insert of the phone in RIGHT hand, 85mm, very slow push-in, dark room bokeh.",
 "Phone in RIGHT hand, green screen.", "Same framing, slightly closer.",
 "Close-up of RAVI's RIGHT hand holding a black smartphone upright, facing the camera, at night; the screen is flat, evenly lit pure chroma "
 "green #00FF00 with no icons and no text, filling a third of the frame. Behind, out of focus: the blue-checked bed sheet and the dark room.",
 "The hand holds the phone almost still with a tiny natural tremor; very slow push-in toward the screen. The green screen stays flat and fully visible.",
 ["RAVI sheet (hands)", "L1 plate"], clip=8, note="Green screen: install screen + 'पैसे नहीं? समय से pay करें'.")

shot("S07", 20.5, 3.8, "टपरीवर दहा रुपयांचा चहा", ["RAVI", "KAKA"], "L2",
 "Medium-wide two-shot, 35mm, eye level, slow push-in. RAVI frame LEFT facing right; KAKA behind the counter frame RIGHT facing left.",
 "RAVI's hands EMPTY at his sides; one EMPTY clear glass on the counter in front of him; KAKA holds the kettle in his RIGHT hand.",
 "The glass is full of chai and now in RAVI's LEFT hand.",
 "Medium-wide shot of the CHAI STALL LANE at night. RAVI stands on the LEFT of frame facing right toward the stall, BOTH HANDS EMPTY and "
 "relaxed at his sides. Behind the wooden counter on the RIGHT, KAKA holds the dented steel kettle in his RIGHT hand above one EMPTY small "
 "clear glass that stands on the counter right in front of RAVI. Warm string bulbs overhead, glowing coals in the clay stove, steam.",
 "KAKA tilts the kettle and pours steaming chai into the empty glass on the counter until it is full, then sets the kettle down; only after "
 "that, RAVI reaches out with his LEFT hand and picks the full glass up from the counter and holds it at chest height. Slow push-in.",
 ["RAVI sheet", "KAKA sheet", "L2 plate"], clip=6, note="तुमची तक्रार इथे सोडवली: ग्लास आधी counter वर रिकामा, मग ओतणं, मग हातात.")

shot("S08", 24.3, 1.0, "QR scan", ["RAVI"], "L2",
 "Medium close-up, 50mm, side angle from the stall's left post looking back at RAVI.",
 "Chai glass in RAVI's LEFT hand; his RIGHT hand raises the phone toward the QR plate on the stall's LEFT post.",
 "Phone held steady in front of the QR plate.",
 "Medium close-up at the CHAI STALL at night, camera beside the stall's LEFT wooden post looking at RAVI: he holds the chai glass in his "
 "LEFT hand at chest height and raises his black phone in his RIGHT hand toward a small blank tin QR plate nailed on the post in the right "
 "foreground (soft focus). Warm bulb light on his face, lane bokeh behind.",
 "RAVI lifts the phone in his RIGHT hand and holds it steady facing the tin plate, concentrating; the glass in his LEFT hand stays still. Locked-off camera.",
 ["RAVI sheet", "L2 plate"], clip=4)

shot("S09", 25.3, 7.3, "PHONE: 'समय से pay' → −12 मिनट, cashback 30 sec", ["RAVI"], "L2",
 "Over-the-shoulder insert over RAVI's RIGHT shoulder at the stall, 50mm, string-bulb bokeh behind the phone.",
 "Phone in RIGHT hand, green screen; glass in LEFT hand low in frame, blurred.", "Thumb has tapped once, phone still.",
 "Over-the-shoulder shot from behind RAVI's RIGHT shoulder at the chai stall at night: his RIGHT hand holds the black smartphone upright, the "
 "screen flat pure chroma green #00FF00 with no icons or text, fully visible and large in frame; his LEFT hand holds the chai glass low at the "
 "bottom left, out of focus; warm string bulbs and kettle steam as soft bokeh behind.",
 "RAVI's thumb taps the green screen once near the bottom, then rests on the side of the phone; the phone stays almost still. Locked-off camera.",
 ["RAVI sheet", "L2 plate"], clip=8, note="Green screen: QR pay, −12 मिनट, cashback.")

shot("S10", 33.0, 2.45, "पापणी लवली: चहा थंड झाला", ["RAVI (hand)"], "L2",
 "Macro insert, 100mm, cold blue grade, very slow push-in.",
 "Glass in RAVI's LEFT hand (red thread visible), chai cold with a skin on top, no steam.", "Fingers tighten on the glass.",
 "Extreme close-up of the small glass of chai in RAVI's LEFT hand with the red thread on his wrist: the tea is cold and completely still, a "
 "thin milky skin on top, NO steam. Behind, the lane is dark and empty, the string bulbs switched off, cold blue moonlight.",
 "His fingers slowly tighten around the cold glass; nothing else moves. Very slow push-in.",
 ["RAVI sheet (hands)", "L2 plate"], clip=4, note="Grade बदलतो: उबदार → थंड निळा.")

shot("S11", 35.4, 2.4, "काका टपरी बंद करतात", ["RAVI", "KAKA"], "L2",
 "Wide shot, 24mm, locked-off, cold blue night. RAVI frame LEFT, stall frame RIGHT.",
 "RAVI stands frame LEFT holding the cold glass in his LEFT hand; KAKA reaches up to the rolled shutter; stove cold, bulbs off.",
 "Shutter fully down, KAKA walks out of frame right; RAVI still holding the glass.",
 "Wide shot of the CHAI STALL LANE late at night in cold blue light: the string bulbs are off, the lane is empty. RAVI stands on the LEFT of "
 "frame holding the cold chai glass in his LEFT hand, looking confused toward the stall. On the RIGHT, KAKA reaches up with both hands to the "
 "rolled-up metal shutter of the stall; the clay stove is cold.",
 "KAKA pulls the metal shutter all the way down to the counter in one movement and turns to walk out of frame to the right; RAVI does not move. Locked-off camera.",
 ["RAVI sheet", "KAKA sheet", "L2 plate"], clip=4)

shot("S12", 37.8, 2.0, "PHONE: घड्याळ 12 मिनिटं पुढे", ["RAVI"], "L2",
 "Close-up insert, phone in RIGHT hand, 85mm, cold blue, dark shutters behind.",
 "Phone in RIGHT hand, green screen.", "Hand trembles slightly.",
 "Close-up of RAVI's RIGHT hand holding the black smartphone upright toward camera in the dark empty lane; the screen is flat pure chroma "
 "green #00FF00, no icons or text, fully visible; behind, closed metal shutters and cold blue street light, out of focus.",
 "The hand trembles very slightly; the phone stays facing the camera. Locked-off camera.",
 ["RAVI sheet (hands)", "L2 plate"], clip=4, note="Green screen: घड्याळ 11:52 → 12:04.")

shot("S13", 39.8, 2.2, "भीती: डोळे मोठे होतात", ["RAVI"], "L2",
 "Extreme close-up of the eyes, 85mm, locked-off, cold phone light from below.",
 "RAVI's eyes looking down at the phone.", "Eyes wide open, frozen.",
 "Extreme close-up of RAVI's eyes and eyebrows in cold blue phone light from below, messy fringe over the forehead, dark lane behind.",
 "His eyes widen slowly in fear, he blinks twice and his breath catches. Locked-off camera.",
 ["RAVI sheet (face)"], clip=4)

shot("S14", 42.0, 6.4, "PHONE: उरलेलं आयुष्य 51 वर्षं 3 महिने 9 दिवस", ["RAVI"], "L2",
 "Over-the-shoulder insert over RIGHT shoulder, 50mm, cold blue lane.",
 "Phone in RIGHT hand, green screen; empty lane.", "Same; slow push-in.",
 "Over-the-shoulder shot from behind RAVI's RIGHT shoulder in the dark empty lane: his RIGHT hand holds the black phone upright, the screen "
 "flat pure chroma green #00FF00, no icons or text, fully visible and large; cold blue light, closed shutters blurred behind.",
 "RAVI holds the phone still while breathing heavily; very slow push-in toward the screen.",
 ["RAVI sheet", "L2 plate"], clip=7, note="Green screen: balance 51 साल.")

shot("S15", 48.4, 4.3, "सकाळ: घरमालक भाडं मागतो", ["RAVI", "LANDLORD"], "L3",
 "Medium two-shot, 35mm, eye level, locked-off. RAVI frame LEFT in his doorway facing right; LANDLORD frame RIGHT on the landing facing left.",
 "RAVI stands in the open doorway, phone in his RIGHT hand at his side; LANDLORD stands with arms folded.",
 "LANDLORD's right palm held out, eyebrows raised; RAVI unchanged.",
 "Medium two-shot on the OLD BUILDING LANDING in bright morning light: RAVI stands in his open turquoise doorway on the LEFT of frame, facing "
 "right, his black phone in his RIGHT hand hanging at his side; the LANDLORD stands on the landing on the RIGHT of frame facing left toward "
 "him, arms folded over his white kurta; the staircase railing behind the landlord.",
 "The LANDLORD unfolds his arms and holds out his open RIGHT palm toward RAVI, taps his foot once and raises his eyebrows impatiently; RAVI stays still. Locked-off camera.",
 ["RAVI sheet", "LANDLORD sheet", "L3 plate"], clip=5)

shot("S16", 52.7, 4.3, "PHONE: भाडं ₹15,000 = 3 दिवस", ["RAVI", "LANDLORD (blurred)"], "L3",
 "Over-the-shoulder insert over RAVI's RIGHT shoulder, 50mm; LANDLORD's white kurta soft on frame RIGHT.",
 "Phone raised in RIGHT hand, green screen.", "Same.",
 "Over-the-shoulder shot from behind RAVI's RIGHT shoulder in his doorway in morning light: his RIGHT hand holds the black phone upright, "
 "screen flat pure chroma green #00FF00, no icons or text, fully visible; the LANDLORD's white kurta and held-out palm out of focus on the RIGHT behind.",
 "RAVI holds the phone still; behind, the blurred landlord shifts his weight once. Locked-off camera.",
 ["RAVI sheet", "LANDLORD sheet", "L3 plate"], clip=5, note="Green screen: rent screen.")

shot("S17", 57.0, 0.8, "Confirm दाबलं", ["RAVI (hand)"], "L3",
 "Macro insert, 100mm, locked-off.", "RIGHT thumb just above the green screen.", "Thumb pressed on the screen.",
 "Extreme close-up of RAVI's RIGHT thumb just above the lower part of a black phone's flat chroma green #00FF00 screen, no icons or text, morning light.",
 "The thumb presses down once firmly on the green screen and stays there. Locked-off camera.",
 ["RAVI sheet (hands)"], clip=3)

shot("S18", 58.1, 2.55, "तीन दिवसांनी: पाऊस, रवि दचकून उठतो", ["RAVI"], "L1",
 "Medium shot, 35mm, locked-off, grey rainy daylight, window frame LEFT.",
 "RAVI lies on the bed under the sheet, phone face-down on the pillow beside his RIGHT hand.", "Sitting up, looking at the phone.",
 "Medium shot of RAVI'S RENTED ROOM on a grey rainy day: heavy rain streaks down the grilled window on the LEFT of the back wall; RAVI lies on "
 "the iron bed on the right in the same clothes, his black phone face-down on the pillow beside his RIGHT hand; cold grey light.",
 "RAVI wakes with a start, sits up slowly, confused, rubs his head with his LEFT hand and turns to look at the phone. Locked-off camera.",
 ["RAVI sheet", "L1 plate"], clip=4)

shot("S19", 60.7, 6.3, "PHONE: 27 missed calls, सगळे आईचे + 'Hospital आ जाओ'", ["RAVI"], "L1",
 "Close-up insert of phone in RIGHT hand, 85mm, rain on window as bokeh.",
 "Phone in RIGHT hand, green screen.", "Phone vibrated twice, still in hand.",
 "Close-up of RAVI's RIGHT hand holding the black phone upright toward camera on the bed on a grey rainy day; the screen is flat pure chroma "
 "green #00FF00, no icons or text, fully visible; behind, the rainy window as soft grey bokeh.",
 "The phone vibrates twice in his hand, small buzzing shakes, then stays still. Locked-off camera.",
 ["RAVI sheet (hands)", "L1 plate"], clip=7, note="Green screen: missed calls + माँ चा message.")

shot("S21", 67.0, 0.8, "जिना: धावत खाली", ["RAVI"], "L3",
 "Medium-wide, 24mm, handheld, low angle from the bottom of the stairs.",
 "RAVI at the top of the staircase, starting to run.", "RAVI halfway down, close to camera.",
 "Low-angle medium-wide shot from the bottom of the narrow stone staircase looking up: RAVI at the top in the same clothes, RIGHT hand on "
 "the black iron railing, phone gripped in that hand, panic on his face, grey daylight from the small window.",
 "RAVI runs down the stairs toward the camera, his RIGHT hand sliding along the railing. Handheld camera with slight shake.",
 ["RAVI sheet", "L3 plate"], clip=3)

shot("S22", 67.8, 1.1, "रिक्षा पावसात", ["RAVI"], "L4",
 "Side tracking shot, 35mm, camera moving with the auto from LEFT to RIGHT.",
 "Auto driving left to right, RAVI in the back seat.", "Same, further right.",
 "Side view of a yellow-and-black auto rickshaw driving from frame LEFT to frame RIGHT through heavy rain at dusk; RAVI sits in the back "
 "seat holding the rail with his LEFT hand, worried; wet road reflections and blurred shop lights.",
 "The auto drives straight ahead from left to right through the rain; the camera tracks alongside at the same speed. No turning.",
 ["RAVI sheet", "L4 plate"], clip=3)

shot("S23", 68.9, 1.0, "Hospital corridor", ["RAVI"], "L5",
 "Medium-wide, 24mm, camera tracking backward in front of him.",
 "RAVI deep in the corridor walking fast toward camera.", "RAVI closer to camera.",
 "Medium-wide shot down the long GOVERNMENT HOSPITAL CORRIDOR: RAVI walks fast toward the camera in the centre, worried and searching, phone "
 "in his RIGHT hand; flickering tube lights, steel benches with a few patients on the LEFT, ward doors on the RIGHT; sickly green tint.",
 "RAVI walks fast straight toward the camera, looking at the ward doors; the camera tracks backward at his pace.",
 ["RAVI sheet", "L5 plate"], clip=3)

shot("S24", 69.9, 1.3, "आई झोपलेली", ["MAA"], "L6",
 "Medium shot, 50mm, very slow push-in, soft grey window light.",
 "MAA asleep on her back, drip in her LEFT arm.", "Same.",
 "Medium shot of MAA asleep on her back in the iron hospital bed against the right wall, pale blue blanket to her chest, glasses folded on "
 "the side table, a drip line taped to her LEFT forearm from the steel drip stand on the left; soft grey window light behind her head.",
 "MAA breathes slowly, her chest gently rising and falling; a drop falls in the drip chamber. Very slow push-in.",
 ["MAA sheet", "L6 plate"], clip=4)

shot("S25", 71.2, 3.8, "डॉक्टर: ऑपरेशन ₹4,00,000", ["RAVI", "DOCTOR"], "L5",
 "Medium two-shot, 35mm, eye level, locked-off. RAVI frame LEFT facing right; DOCTOR frame RIGHT facing left.",
 "RAVI already holds the folded bill in both hands at chest height; the DOCTOR stands facing him, hands in coat pockets.",
 "RAVI's head bowed over the bill, hands trembling; the DOCTOR stays in place.",
 "Medium two-shot in the hospital corridor outside the ward: RAVI stands on the LEFT of frame facing right, holding an unfolded white bill "
 "sheet in both hands at chest height; the DOCTOR stands on the RIGHT facing left toward him, hands in her white coat pockets, speaking softly; "
 "green walls and tube lights blurred behind.",
 "The DOCTOR speaks softly with a small sad nod; RAVI looks down at the bill, his face falls and his hands start to tremble. Locked-off camera.",
 ["RAVI sheet", "DOCTOR sheet", "L5 plate"], clip=5, note="बिल आधीच रविच्या हातात (वस्तू हात बदलताना video बिघडतो).")

shot("S26", 75.0, 8.0, "PHONE: bank ₹212 → समय Pay उघडतं: 4 लाख = 11 वर्षं, Confirm?", ["RAVI"], "L5",
 "Over-the-shoulder over RAVI's RIGHT shoulder in the corridor, 50mm; thumb hovering.",
 "Phone in RIGHT hand, green screen, thumb resting at the side.", "Thumb hovering just above the screen, not touching.",
 "Over-the-shoulder shot from behind RAVI's RIGHT shoulder in the green hospital corridor: his RIGHT hand holds the black phone upright, "
 "screen flat pure chroma green #00FF00, no icons or text, fully visible and large; the bill crumpled in his LEFT hand low in frame, blurred; "
 "tube lights bokeh behind.",
 "RAVI's thumb rises from the side of the phone and hovers just above the lower part of the screen, trembling, hesitating, never touching it. Locked-off camera.",
 ["RAVI sheet", "L5 plate"], clip=8, note="Green screen: bank + Confirm screen (दोन UI एकाच clip मध्ये).")

shot("S28", 83.0, 1.8, "रविच्या डोळ्यात पाणी", ["RAVI"], "L5",
 "Close-up, 85mm, slow push-in, green-tinted corridor light.",
 "RAVI staring down at the phone.", "A tear has rolled down his LEFT cheek.",
 "Close-up of RAVI's face in the hospital corridor, looking down at the phone below frame, eyes wet, green-tinted tube light, corridor blurred behind.",
 "A single tear rolls down his cheek and his lower lip trembles. Slow push-in.",
 ["RAVI sheet (face)", "L5 plate"], clip=4)

shot("S29", 84.8, 11.0, "PHONE: 'माँ · बचा समय 2 दिन' → 'Transfer करें?'", ["RAVI", "MAA (blurred)"], "L6",
 "Close-up of the phone in RIGHT hand in the ward, 85mm; MAA asleep in the bed as soft blur behind.",
 "Phone in RIGHT hand, green screen; MAA blurred behind.", "A tear has fallen on the phone's edge.",
 "Close-up of RAVI's RIGHT hand holding the black phone upright toward camera in the hospital ward; the screen is flat pure chroma green "
 "#00FF00, no icons or text, fully visible; behind, out of focus: MAA asleep in the iron bed with the pale blue blanket and the drip stand, soft grey window light.",
 "His hand shakes slightly; one teardrop falls from above onto the edge of the phone case, not on the screen. Locked-off camera.",
 ["RAVI sheet (hands)", "MAA sheet", "L6 plate"], clip=10, note="Green screen: माँ 2 दिन + Transfer button.")

shot("S30", 95.8, 4.5, "शेवट: रवि आईकडे बघतो", ["RAVI", "MAA"], "L6",
 "Medium two-shot, 50mm, slow push-in. RAVI frame LEFT sitting on a stool facing right; MAA asleep in bed frame RIGHT.",
 "RAVI sits by the bed looking at the phone in his RIGHT hand.", "RAVI looks up from the phone to MAA, tears in his eyes.",
 "Medium two-shot in the HOSPITAL WARD: RAVI sits on a steel stool on the LEFT of frame, facing right, phone in his RIGHT hand on his knee, "
 "looking down at it; MAA asleep in the bed on the RIGHT of frame, face turned slightly toward him; soft grey window light behind her.",
 "RAVI slowly lifts his eyes from the phone and looks at his sleeping mother, a tear on his cheek; nothing else moves. Slow push-in.",
 ["RAVI sheet", "MAA sheet", "L6 plate"], clip=6)

# ------------------------------------------------------------------ WRITE FILES
def char_prompt(k): return SHEET + CHAR[k]["look"] + " " + STYLE
def loc_prompt(k): return "Empty establishing shot, no people. " + LOC[k]["plate"] + " Wide 24mm, eye level. " + STYLE

def char_block(names):
    keys = [k for k in CHAR if any(n.startswith(k) for n in names)]
    return " ".join(CHAR[k]["look"] for k in keys)

b = ["# समय Pay Ep1 — Production Bible", "",
     "हे सगळ्या images आणि videos चे पक्के नियम आहेत. प्रत्येक prompt यावरूनच बनतो (`production/bible.py`).", "",
     "## Look", "", STYLE, "", "## Lens / camera language", ""] + [f"- {x}" for x in LENS] + \
    ["", "## Animation direction (top-animator rules)", ""] + [f"- {x}" for x in ANIM] + ["", "## Continuity rules", ""] + [f"- {x}" for x in RULES] + ["", "## Props", ""] + [f"- {x}" for x in PROPS] + \
    ["", "## Characters (आधी हे 5 sheets बनवायचे)", ""]
for k, c in CHAR.items():
    b += [f"### {k} — {c['mr']}", "", f"**Sheet prompt:** {char_prompt(k)}", ""]
b += ["## Locations (आधी हे 7 plates बनवायचे, लोक नसलेले)", ""]
for k, l in LOC.items():
    b += [f"### {k} — {l['mr']}", "", f"**Plate prompt:** {loc_prompt(k)}", ""]
open(os.path.join(HERE, "BIBLE.md"), "w", encoding="utf-8").write("\n".join(b))

o = ["# समय Pay Ep1 — Shot List", "",
     f"{len(S)} shots. प्रत्येक shot: आधी image (first frame) → तपासा → मग video (Frames, Omni 1.2 Flash, 720p, 16:9).", "",
     "| Shot | वेळ | काय घडतं | कोण | कुठे | Clip |", "|---|---|---|---|---|---|"]
for s in S:
    o.append(f"| {s['id']} | {s['t']:.1f}s +{s['d']}s | {s['beat']} | {', '.join(s['chars'])} | {s['loc']} | {s['clip']}s |")
o.append("")
import sys; sys.path.insert(0, HERE)
from plan_data import PLAN
REFTXT = {"sheet": "character sheet: copy this person's face, hair, body and clothes exactly",
          "plate": "location: use this exact place, same layout, walls, objects, colours and light direction; put the characters inside it"}
def ref_line(refs):
    parts = []
    for i, r in enumerate(refs, 1):
        name = r.split()[0]; kind = "plate" if name.startswith("L") and name[1:2].isdigit() else "sheet"
        parts.append(f"Image {i} = {name} {REFTXT[kind]}.")
    return "REFERENCE IMAGES ATTACHED: " + " ".join(parts) + " Do not invent a different person or place."
for s in S:
    p = PLAN.get(s["id"])
    if p:
        s["start"], s["end"] = p["start"], p["end"]
        img = (ref_line(s["refs"]) + " STAGING AND CAMERA: " + p["setup"] + " THIS IMAGE IS THE FIRST FRAME OF THE SHOT: " + p["start"] +
               " " + char_block(s["chars"]) + " " + STYLE)
        vid = ("Animate the attached first frame exactly as it is: same characters, same place, same camera position and lens; nothing is added or removed. "
               "STAGING: " + p["setup"] + " START (first frame): " + p["start"] + " ACTION, in this order: " +
               " ".join(f"{a}: {b}" for a, b in p["action"]) + " END (last frame, hold this pose still): " + p["end"] +
               " CAMERA MOVE: " + p["move"] + ". " + VIDEO_TAIL)
    else:
        img = s["image"] + " " + char_block(s["chars"]) + " " + STYLE
        vid = s["video"] + " " + VIDEO_TAIL
    s["image_full"], s["video_full"] = img, vid
    o += [f"## {s['id']} — {s['beat']}  ({s['t']:.1f}s, {s['d']}s → clip {s['clip']}s)", "",
          f"- **Camera:** {s['cam']}",
          f"- **सुरुवात (start):** {s['start']}",
          f"- **शेवट (end):** {s['end']}",
          f"- **References जोडा:** {', '.join(s['refs'])}"] + ([f"- **टीप:** {s['note']}"] if s["note"] else []) + \
         ["", "**Image prompt:**", "", "```", img, "```", "", "**Video prompt:**", "", "```", vid, "```", ""]
open(os.path.join(HERE, "SHOTS.md"), "w", encoding="utf-8").write("\n".join(o))
json.dump(dict(style=STYLE, chars={k: char_prompt(k) for k in CHAR}, locs={k: loc_prompt(k) for k in LOC}, shots=S),
          open(os.path.join(HERE, "shots.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(S), "shots;", sum(s["clip"] for s in S), "s of video")

# ------------------------------------------------------------------ VOICE LINE PER SHOT (for the storyboard)
VO = {
 "S01": "माँ के हाथ की रोटी. दुनिया की सबसे सस्ती चीज़ लगती है. जब तक, जेब में पैसे होते हैं.",
 "S02": "महीने की आख़िरी तारीख़.", "S02c": "(आख़िरी तारीख़)", "S03": "Account में, दो सौ बारह रुपये.",
 "S04": "रात को phone पर,", "S05": "एक नया app अपने आप install हो जाता है. नाम, \"समय Pay\". लिखा है, पैसे नहीं? कोई बात नहीं. समय से pay करें.",
 "S07": "आप हँसते हैं. और नीचे टपरी पर, दस रुपये की चाय लेते हैं.", "S08": "QR scan.",
 "S09": "और \"समय से\" चुनते हैं. Payment successful. बदले में कटे, बारह मिनट. Cashback, तीस second.",
 "S10": "आप पलक झपकाते हैं. चाय हाथ में ठंडी है.", "S11": "टपरी वाला, दुकान बंद कर रहा है.", "S12": "घड़ी, बारह मिनट आगे.",
 "S13": "वो बारह मिनट, गए कहाँ?", "S14": "App में balance दिखता है. आपका बचा हुआ समय. इक्यावन साल, तीन महीने, नौ दिन.",
 "S15": "अगली सुबह, मकान मालिक दरवाज़े पर. किराया, पंद्रह हज़ार.", "S16": "App कहता है, बस तीन दिन. आप सोचते हैं, तीन दिन ही तो हैं.",
 "S17": "Confirm.", "S18": "पलक झपकती है. बाहर बारिश. तारीख़, तीन दिन आगे.", "S19": "सत्ताईस missed calls. सब, माँ के. \"Hospital आ जाओ.\"",
 "S21": "सीढ़ियाँ.", "S22": "Auto.", "S23": "Hospital का लंबा corridor.", "S24": "माँ सो रही हैं.",
 "S25": "Doctor bill थमाते हैं. Operation, चार लाख रुपये.",
 "S26": "और account में, वही दो सौ बारह. तभी, समय Pay अपने आप खुल जाता है. चार लाख रुपये, बराबर ग्यारह साल. Confirm करें?",
 "S28": "अंगूठा button पर है.",
 "S29": "और नीचे, एक दूसरा account दिखता है. जो आपने कभी जोड़ा ही नहीं. माँ. बचा हुआ समय, दो दिन. और उसके नीचे, एक नया button.",
 "S30": "Transfer करें?",
}
for s in S: s["vo"] = VO.get(s["id"], "")
json.dump(dict(style=STYLE, chars={k: char_prompt(k) for k in CHAR}, locs={k: loc_prompt(k) for k in LOC}, shots=S),
          open(os.path.join(HERE, "shots.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
