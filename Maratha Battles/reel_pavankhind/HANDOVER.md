# reel_pavankhind - handover (25 Dec 2026)

Done: `facts.md`; `script.md` draft 1 APPROVED by the user (25 Dec 2026); crowd test works; look built, silent 55 s version in `out/look_silent.mp4` (`look.md`), look APPROVED by the user (25 Dec 2026). Waiting for `vo.mp3`. NOT started: voice, sound, final timing.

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
1. User: make the voice from the block in `script.md` as `vo.mp3` here (never sped up).
2. Move `PH`, `CAM`, `KMK`, `BOOM` and the sim phases to the real voice timing.
   Check pace first: about 24 s of speech spread over 55 s; line starts are in the table in `script.md`. Move `BOOM` so the first gun comes just before line 4.
3. Soften the third gun flash (41.4 s, near-white blob) and the plain-white fog at 39.6 and 42.5 s.
4. Safe-area check (this reel has no `site/index_safe.html`), then sound (own or licensed drums, rain, crowd, 3 guns, tutari), cover, final render.

## Flow note
Set the aspect ratio only on the tab of our own project (match the project id in the URL): other sessions share the same Chrome window. If a job says "tile menu did not open", the picture exists: `flow_assets` + `flow_download` into a new folder name.
