# reel_pavankhind - handover (25 Dec 2026)

Done: facts, script (approved), look (approved), voice `vo.mp3`, retiming, sound, cover, final render v1 = `out/pavankhind_final.mp4` (59.5 s). v1 APPROVED by the user as final (25 Dec 2026). Not posted anywhere; which page posts it is not decided.

## Voice stage, how it works (25 Dec 2026)
- `site/main.js`: `WARP` maps real seconds to the simulation clock. `PH`, `BOOM`, Baji's tag, the counter pulses use REAL seconds; `CAM`, `KMK`, map and fog windows use the simulation clock.
- `research/make_audio.py` builds `out/mix.wav`: voice cut only at its own pauses (never sped up) + rain, thunder, dhol, tasha, hooves, steel, shouts, guns, tutari, all synthesized with numpy (own, no samples). Cue times at the top must match `PH` / `BOOM`.
- `site/sim.js`: a Mavla falls only while an enemy is within reach; the counter waits in the lull between assault 1 and 2.
- `site/cover.html` -> `out/cover.png` (1080x1920, text inside the 3:4 grid crop).
- Text width check: widest title ends at x 598, inside the safe area.

## Decided by the user
- Pavankhind first, Marathi, style of the 3 references, everything in `Maratha Battles/`.
- Script draft 1 with its additions: 55 s, km counter (reaches 0 instead of the men), night map at 4-11 s, 5 voice lines, dhol-tasha + tutari, no camera tilt (glide to the fort).

## Numbers to keep
About 600 left Panhala, about 300 at the pass, 3,000 pursuers (Dutch letter 1660), about 13 km, about 4 hours. Print "simulation".

## Crowd test (site/)
- `site/sim.js`: 3,600 men (300 + 300 who leave + 2,000 horse + 1,000 foot), baked at page load in ~1.4 s with a fixed seed, so `seek(t)` is a pure function of time and parts can render in parallel. Top speed per man is capped (no jumps).
- `site/main.js`: camera keys `CAM`, phases `PH`, km keys `KMK`, sprites, HUD. Canvas 2D, no GPU needed.
- Checked: counter = men drawn in all 441 baked frames; end values 41 / 2,480; Baji falls at 46.5 s; nobody leaves the path before the line breaks.
- Look: see `look.md`. Pictures in `site/a/`. 37-43 s now glides over the day map to the fort with 3 gun flashes, 4-11 s is the night map.
- Render from this folder: `python3 "../../SRS Dwell/Reels/tools/render.py" clip 11 25 out/x.mp4`

## Map
Enemy from the east, uphill; fort to the west. Exact place of the pass is disputed: never pin it. `research/pass_map.jpg`.

## Gun time (user asked, 25 Dec 2026)
Forenoon, about 9 to 10:30 am (facts.md row 10b). Keep the fort scene in daylight; no clock time on screen.

## Open
- Mehendale's book not checked (facts.md section 5). Which page will post: not decided.

## Next steps
1. Film is finished. If a fix is ever needed: re-render only the changed seconds with `render.py clip a b`, then join with `out/mix.wav`.
2. Ask which page posts it. Publish only after an explicit yes.

## Flow note
Set the aspect ratio only on the tab of our own project (match the project id in the URL): other sessions share the same Chrome window. If a job says "tile menu did not open", the picture exists: `flow_assets` + `flow_download` into a new folder name.
