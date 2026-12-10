# Beat table (plan BEFORE scenes.js) - template
Idea from cinematic-skill's `beats.md` (MIT), adapted for our reels. Write it as `reel_<name>/beats.md` after the script
and look are approved and BEFORE writing scenes.js. Show it to the user with the storyboard. Then check it with:
`python ../tools/beats_lint.py` (from the reel folder; it also checks every cue against site/cues.js when that exists).

Rules the table enforces
- **One hero per line.** Exactly one thing the camera / spotlight is on. Two heroes = split the line.
- **Hit on the word, not the line start.** `cue` = the word (as written in script.md) where the hit lands. Put the key word late in the line.
- **Show a phrase one way.** `typed` is text drawn on screen. Do not type the whole spoken line (we have no subtitles); type only the key word / number.
- **Line length**: 4-18 words. Longer = one hero held too long or three heroes crammed in.
- **Camera key** (board look: `SHOT x,y,zoom`; other looks: push / pan / whip / hold). Land the camera about 0.3 s AFTER the hero appears.
- **One sound per beat** (pop / swoosh / impact / stamp / pen / paper). Never two sounds within 0.15 s.
- **Time moves forward** after the hook: one bridge line may step back ("आधी काय झालं?"), then only forward.

| # | line (script.md words) | cue | hero | typed | camera | sfx |
|---|---|---|---|---|---|---|
| 1 | तुमच्या सोसायटीचा DA झाला, पण नोंदणी झाली का? | नोंदणी | DA document | नोंदणी आवश्यक (stamp) | push in DA 1.25 | stamp |
| 2 | प्रत्येक सदस्याचा वेगळा करार असतो, त्याला PAAA म्हणतात | PAAA | PAAA document | - (ring on its line) | ride string DA -> PAAA | swoosh |
| 3 | ... | ... | ... | ... | ... | ... |

Column `hero` must name one object. `typed` = `-` when nothing is typed. Keep the table in the same order as the voice.
