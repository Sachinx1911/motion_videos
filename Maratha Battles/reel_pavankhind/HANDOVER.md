# reel_pavankhind - handover (25 Dec 2026)

Done: `facts.md`; `script.md` draft 1 APPROVED by the user (25 Dec 2026); crowd test works. NOT started: voice, look, ground picture, night map, glide to the fort, sound.

## Decided by the user
- Pavankhind first, Marathi, style of the 3 references, everything in `Maratha Battles/`.
- Script draft 1 with its additions: 55 s, km counter (reaches 0 instead of the men), night map at 4-11 s, 5 voice lines, dhol-tasha + tutari, no camera tilt (glide to the fort).

## Numbers to keep
About 600 left Panhala, about 300 at the pass, 3,000 pursuers (Dutch letter 1660), about 13 km, about 4 hours. Print "simulation".

## Crowd test (site/)
- `site/sim.js`: 3,600 men (300 + 300 who leave + 2,000 horse + 1,000 foot), baked at page load in ~1.4 s with a fixed seed, so `seek(t)` is a pure function of time and parts can render in parallel. Top speed per man is capped (no jumps).
- `site/main.js`: camera keys `CAM`, phases `PH`, km keys `KMK`, sprites, HUD. Canvas 2D, no GPU needed.
- Checked: counter = men drawn in all 441 baked frames; end values 41 / 2,480; Baji falls at 46.5 s; nobody leaves the path before the line breaks.
- Clip: `out/crowd_test.mp4` (local only; 0-4 s and 11-55 s, silent). Four parts at once take about 2 minutes.
- Placeholders: ground and trees are painted in code; 4-11 s has no night map (hook shot is held); 37-43 s stays on the pass, no guns or glide yet.
- Seen in the clip, to fix in the look stage: some horses fall a few metres before they reach the line (they should fall at the contact), horses are hard to read from above, fallen men are too pale.
- Render from this folder: `python3 "../../SRS Dwell/Reels/tools/render.py" clip 11 25 out/x.mp4`

## Map
Enemy from the east, uphill; fort to the west. Exact place of the pass is disputed: never pin it. `research/pass_map.jpg`.

## Open
- Mehendale's book not checked (facts.md section 5). Which page will post: not decided.

## Next steps
1. User: watch the clip, and record the voice from the block in `script.md` as `vo.mp3` here (never sped up).
2. Look: ground picture (one top-down Flow image, 0 credits, no text, no exact-place claim), night grade + relief map, HUD polish. Show frames for approval before animation.
3. Then timing to the real voice, sound, final render.
