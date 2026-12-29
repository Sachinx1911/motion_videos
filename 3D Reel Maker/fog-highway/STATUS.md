# Fog on the highway: high beam or low beam (Marathi, 9:16, about 40 s)
Trial film for the skill `3d-realistic-reel`: it should use nearly every tool once. After it the skill is made final.

**Step now: B3, waiting for the user's voice file** (text: `voice_text.txt`). **Script final, user's yes on 29 Dec 2026: do not change a word.**
**B4 (all 10 shots in words) was shown to the user on 29 Dec 2026; the OK is awaited, no 3D built yet.** Decided in it, unless the user objects:
- 03 carries "काल्पनिक चित्र". 04 also shows "80 km/h, ओला रस्ता" small (that is what 120 m means) and 50 beside 120.
- 05: `rush` and `edges` end before `freeze`; the number 15,115 comes only on the frozen picture (camera.md 11: no effect over a number).
- 09: hazard lights ON once the car stands off the road (source: Cyberabad Police). 10: last 0.6 s = inside the car, hand at the switch, so it loops into 01.
- India: steering wheel on the right, driving on the left, lay-by on the left.

While the voice is not here: B4 (description of every shot in words, ask for the OK) with the guessed lengths. With the voice: `reel.py voice . FILE`, then B5 board, `camera`, rough. No final render without the user's yes. `scene.py` is still the empty template.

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
