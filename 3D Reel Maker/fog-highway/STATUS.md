# Fog on the highway: high beam or low beam (Marathi, 9:16, about 40 s)
Trial film for the skill `3d-realistic-reel`: it should use nearly every tool once. After it the skill is made final.

**Step now: DONE, final rendered 30 Dec 2026 on the Windows laptop with the user's yes. Shown; the user's notes are awaited. Texts in `post.md`, cover `out/cover.jpg`. Not posted, not pushed.** Before that: B6. Storyboard approved by the user on 30 Dec 2026; the user asked to go on the next day. B4 approved 29 Dec 2026. Voice `vo.mp3` 42.6 s, not sped up; film 43.8 s, 11 shots (05 freezes over the question, 11 = 0.6 s without voice so that the film runs into its beginning). **Script final: do not change a word.** Next: B6 `rough` + `time`, stop for OK; B7 first seconds, stop; B8 final only after a clear yes with the hours told; B9 cover, texts, then the skill repairs below and its ZIP.

Own tools made here: `fog.py` (fog, glow, beams), `car.py` (car outside and inside), `hands.py` + `handrig/` (real hand with 22 bones, grips found by `solve.py` and `pinch.py`), `scene.py` (the film).
Voice compared with the text: every paragraph is there in the right order (large-v3-turbo on the CPU; the user should still listen for pronunciation).
Seconds in the voice: high beam 0.5, लावला 1.0, गायब 3.2 | आणि पुढे 9.2 | 120 at 14.3, फक्त पन्नास 17.0 | ब्रेक 18.8, धडक 19.9 | हाय बीम बंद 22.7, लो बीम 24.2, फॉग लॅम्प 25.1 | चाळीस 28.6 | हॅझर्ड 30.9 | पूर्ण बाहेर 38.1 | हाय की लो 41.5.
**B4 (all 10 shots in words) was shown to the user on 29 Dec 2026; the OK is awaited, no 3D built yet.** Decided in it, unless the user objects:
- 03 carries "काल्पनिक चित्र". 04 also shows "80 km/h, ओला रस्ता" small (that is what 120 m means) and 50 beside 120.
- 05: `rush` and `edges` end before `freeze`; the number 15,115 comes only on the frozen picture (camera.md 11: no effect over a number).
- 09: hazard lights ON once the car stands off the road (source: Cyberabad Police). 10: last 0.6 s = inside the car, hand at the switch, so it loops into 01.
- India: steering wheel on the right, driving on the left, lay-by on the left.

After the OK: B5 board, `camera`, rough. No final render without the user's yes. `scene.py` is still the empty template.

## Why this topic
In the news now: 23 Dec 2026, 17 to 20 vehicles on the Delhi-Dehradun Expressway, Baghpat. Similar shorts exist (hazard lights in 3D by @imagine_how, high beam in Hindi); no Marathi one was found. View numbers were not found.

## Facts (checked 29 Dec 2026)
| Said | Value | Source |
|---|---|---|
| Deaths in foggy, misty weather 2024 | 15,115 (accidents 33,955; 2023: 14,617) | MoRTH Road Accidents in India 2024, weather table: http://morth.gov.in/backend/documents/uploaded/1781177676_V1gUW8tJWT.pdf . Read through a search extract, the PDF was too big to open. Say "in fog", not "because of fog" |
| Way to stop at 80 km/h | 120 m (2.5 s to react + wet road) | IRC:66-1976 table 1 https://law.resource.org/pub/in/bis/irc/translate/irc.gov.in.066.1976.html . A quick driver on a dry road needs about 70 m (own calculation): still more than 50. One website gives 130 m for the 2023 code |
| 40 km/h | 45 m, so inside 50 m | same table |
| Dense fog | 50 to 200 m seen, very dense under 50 m | IMD classes, second-hand |
| High beam worse, low beam + fog lamp | yes | Jharkhand Police https://jhpolice.gov.in/road-safety/driving-under-fog , US National Weather Service https://www.weather.gov/safety/fog-driving , AAA (drops throw the light back) |
| Hazard lights only when standing | yes | Cyberabad Police https://indtoday.com/cyberabad-police-safety-advisory-for-fog-issued-for-winter-driving/ . Delhi Police: on just before leaving the road and while standing |
| Cannot see: leave the road completely | yes | Jharkhand Police, NWS |
Left out on purpose: "in fog you feel slower than you are" (studies disagree).

## Which tool in which shot
| Shot | Camera | Effects, passage | Other tools |
|---|---|---|---|
| 01 | `mount` inside, 20 mm, `hand car` | `flash` + `punch` when the lamp goes on | own car inside, needle |
| 02 | `Fly` out of the lamp, 85 mm, focus | `glow`, into: `zoom` | `tempo` nearly 0, drops |
| 03 | `drone` + `crane` down, `.lag` | into: `blur` | truck, haze |
| 04 | side to `top` with `arc_up` | - | number, line on the road |
| 05 | `close` wheel, `vertigo` .5, `rumble` | `rush`, `edges`, `freeze`, into: `black` | `tempo`, `apart` (car never touches the truck) |
| 06 | `mount`, rack focus switch to road | tone from `grey` to normal | hand on the switch |
| 07 | low behind, `.lag`, `hand steady` | into: `whip` | `Path`, wheels |
| 08 | `eyes` of the driver behind, zoom in steps with `beats` | `pulse` with the blinking | `Queue` |
| 09 | `orbit` + `crane`, long landing | into: `dissolve` | two `Person` behind the rail |
| 10 | `view([a,b])` front, slow push | - | ends like 01 begins |
Not every effect is used: too many would spoil the film. Before board: `angles`, `turn`, `lamps`; before rough: `touch`, `camera`.
Imagined scene: write "काल्पनिक चित्र" small on shot 03 or 05. No real place, no real accident, no blow shown.

## What the skill lacked or did wrong (repair in the skill at the end)
**All ten are done in the skill, version 1.0, 30 Dec 2026** (`lib/fog.py car.py hands.py`, `voice`, `cuts=`, `drops`, `haze`, guide lines), tried on other topics (sea with a torch, workshop, candle). Also repaired there: `freeze` stopped `join`; a film with effects on only some pictures lost the rest of its picture track without a word; every picture is 15 to 25 % quicker. This film keeps its own copies in this folder: do not replace them now. After this film only new findings go into the skill.
1. `voice`: border 02/03 was one phrase late (10.09 instead of 9.07 s): "आणि पुढे," fell into shot 02, because the base model hears Marathi badly. Corrected here by hand. Wanted: use a larger model when it is already on the computer, and print a warning when the heard words of a shot do not fit its text.
2. `voice`: the large model skipped 15 to 29 s when it got the whole file at once; heard well in a piece of 18 s. Wanted: give it pieces cut at pauses.
3. No dense fog: made `fog.py` (by formula, no volume, no noise). Take it into `lib/`, with `Glow` and `Beam`.
4. No car that may be seen close or from inside: made `car.py`. Take it into `lib/`.
5. Hands (`fist`) are tubes, not anatomy; the user saw it at once ("crooked"). Made `hands.py`: MakeHuman base mesh, weights and skin (CC0), bones, grip solved so that the pads touch and nothing goes in. Take it into `lib/`, replace `fist`, name the source in LICENSES.txt.
6. `turn` counted light cones as part of the thing (picture far too small). `touch` did the same: it called two cars far apart 'touching' because a light cone reached the other one. Both repaired in `lib/engine.py` (things marked `fx` are left out).
7. A light card at the lamp is cut by the bonnet and by the road (dark patch, hard line). Repaired in `fog.py`: the card stands well in front of the lamp, `.fwd` for a big glow over a road.
8. `view()` with a `side` or `size` that changes every frame makes small jumps: guide must say fixed view + `.orbit()` / `.push()`.
9. `camera` and `angles` empty the same `_look` folder: two runs at once destroy each other. `camera` is slow on a whole film; guide: `--shots`.
10. `stones()` cannot make round drops. No cut inside a shot. A freeze with a number needs its reading time planned in B4.

## To remember (from the Main session, 30 Dec 2026)
- B6: `reel.py judge` found shot 11 without sound and music that never rests: give 11 a sound, put a `"hush"` on the freeze in 05. Its "tools" line per shot may be ignored for this film.
- At the end, in the skill: make Fog, Glow and Beam general (free colour, size, density, no film names), try them on one second topic, add their rows to table 2 in `references/choose.md`, rebuild the ZIP (still the one of 29 Dec).
- First steps of B6: sound notes above; `reel.py time .` (measures the real time of the final; told so far only as an estimate: 4 to 7 hours), `reel.py rough .`, `reel.py join`, look at all of it, show, STOP for OK. No final without a clear yes with the hours told.
- Told to the user about the hands: both stay on the wheel except in 01, 06, 11, where the right hand is at the lamp switch (the story needs it). `hands.py` finds its data in `handrig/`.
- Camera check on 30 Dec: 04 fast background and 08 stepped zoom are on purpose; 07 only the whip at its end; `touch`: nothing touches (05: 1.06 m, 09: 2.98 m).

## On the Windows laptop (30 Dec 2026)
- RTX 3050 4 GB, Blender 5.3.1, OPTIX: `doctor` READY, `gpu` test picture 3.6 s. No repair in the skill was needed up to here.
- Textures: the 19 were already on this laptop (`3d-reel-maker/ghat-sample/src/ph`), copied to `~/.3d-reel/ph`, nothing downloaded.
- Shot 06 at 0.93 (the `still` of the storyboard, not 0.5) looks the same as on the Mac.
- `time`: 01 15.5 s, 03 9.4, 05 17.0, 07 14.5, 09 9.8 a picture; middle 13.2 s, 1313 pictures = **about 4.8 hours**. 10 final pictures are kept in `out/final`.
- Sound: 05 has `"hush":[1.2,1.8]` around the freeze, 11 has the engine as in 01.
- Harmless line at every start: "HIPEW initialization failed" (Blender looks for an AMD card).
- `out/final`, `out/rough`, `out/one` are not ignored by git: add exact paths only.
- `rough`: 679 pictures in 38 minutes (3 to 4 s each), joined in 1 minute: `out/rough.mp4`, 44.0 s, -14.7 LUFS.
- FAULT, repaired in the skill (`scripts/fx.py`, not a Windows matter): `rough` stopped at "the passage 01 to 02 needs pictures after the end of shot 01". Rough draws every 2nd picture; a shot with an odd number of pictures (01 = 125) made the passage look for number 0125, never drawn. It now takes the next drawn one; final is unchanged. The skill ZIP still has to be rebuilt.
- `check`, `judge`: the places named at 30.1 s (whip), 35.1 s (red car comes in below) and 43.5 s were looked at, no fault. 9.2 to 10.4 s (start of 03) is dark and flat; 20.4 to 22.0 s is the freeze, on purpose.
- 04 had a straight edge across the field: the unseen veil still gave off its own haze. Repaired in `scene.py` before the final (see-through mixed in OUTSIDE the haze); looked at in the final, clean until the fog comes on purpose.
- `final`: 12:31 to 16:23 = 3.9 hours (measured before: 4.8). `out/final.mp4` 88 MB, 43.8 s, 1080x1920, 30 fps, -14.7 LUFS, peak -1.4, no black, no still pictures. The places named by `check` (6.2 to 8.6 s light streaks, 30 s whip) were looked at one picture at a time, no fault. The sound was not heard by Claude.
- Cover: `cover fog-highway 10:0.6 "धुक्यात|[हाय बीम?]"`. Skill: lesson about see-through things in the haze added, ZIP rebuilt (`3d-reel-skill/3d-realistic-reel.zip`, git leaves *.zip out).
