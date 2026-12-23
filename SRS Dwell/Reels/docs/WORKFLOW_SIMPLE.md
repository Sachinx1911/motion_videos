# SRS Dwell reel — professional workflow, short form (topic → final video)
29 Nov 2026. Short version of WORKFLOW_MARATHI_REELS.md (that file stays the full rule book). One reel = one Claude session.
Studio: `python3 tools/studio.py` → http://localhost:4546 (Pipeline tab shows the same 8 steps).

| # | Step | Who | User says | Result | Gate |
|---|------|-----|-----------|--------|------|
| 1 | Topic | Claude gives 5-6 (events in next days + Google Trends) → user picks | "topic de" → number | cards in Studio (`research/topics.json`), reel folder created | user picks |
| 2 | Script | Claude: research → fact table → script | "script de" | `script.md`: ElevenLabs block with audio tags, 7 beats, alt hooks, caption | user says ठीक |
| 3 | Voice | User: ElevenLabs (v3) → drop mp3 in Studio | drops file | `vo.mp3` → pauses trimmed, word timings (auto); Claude checks numbers | numbers spoken right |
| 4 | Look | Claude designs a NEW look for this reel by mixing elements (LOOK_REMIX.md), not one fixed theme; user approves | "look de" | `look.md` + line in `research/looks_log.md`, `theme.json` | user OK |
| 5 | Images | only for photo looks: Claude prompts → user makes in Flow → drops in Studio | "prompts de" | `image_prompts.md`, images in `raw/` → cleaned into `site/a` | all images in |
| 6 | Animation | Claude writes scenes on voice cues, checks frames | "banav" | `site/scenes.js`, live in Studio Preview | — |
| 7 | Review | User: N → click element → note; Claude fixes; repeat | pastes notes | notes fixed, before/after in Studio | no open notes |
| 8 | Render | User presses Render (or "render kar") | "render kar" | `out/SRS_*.mp4` | render finished |
| 9 | Thumbnail + caption | Claude | — | thumbnail jpg, caption (5 hashtags) in Delivery tab | both present |
| 10 | QC gate | Studio checks automatically; user watches once with sound | "✓ मी बघितला" | 9 checks: fact table, ElevenLabs block, 1080x1920, 30-90 s, -17..-13 LUFS, video newer than code, 0 open notes, thumbnail, caption | all green + watched |
| 11 | Publish | only when the user asks | "push kar" / schedule | GitHub, Metricool | explicit yes |

Definition of done: all 11 steps green in Studio's Pipeline tab. Nothing moves past a gate that is not green.
Roles: user decides (topic, script OK, look, notes, publish) · Claude makes (research, script, prompts, scenes, fixes, thumbnail, caption) · Studio checks (voice trim, word timing, QC).

Working with Claude Opus 5.6 (added 23 Dec 2026 from Anthropic's prompting guide; only the points that touch our steps):
- Step 2, research: use narrow search terms and print only the lines needed (PDF → `markitdown` → grep). Widen only if the first look misses. This model tends to read more than the task needs.
- Step 2, numbers: work out every EMI, GST, stamp duty, area or percent figure with a tool (python) and put the working in the fact table. Never write a figure straight from the head.
- Step 2, length: count the ElevenLabs block with a tool before showing it. Aim for 180 words or fewer (176 words gave 75 s after the pause trim, 201 words gave 92 s and lines had to be cut).
- Step 2 and HANDOVER.md: chat replies stay short, but the fact table and HANDOVER.md must be complete. This model writes tersely, and anything left out is lost to the next session.
- Steps 4 and 6, visuals: it keeps visuals simple unless asked. In the first look, storyboard and scenes pass, aim for polished art (depth, light, texture, detailed props), still inside the calm-motion and safe-area rules. This uses more tokens, so do it once in the first pass, not on every note.
- Step 4, option: it is better at 3D scenes, simulations and animated explainers in code. Consider this for plot, building and FSI topics; show one test frame before building the full reel.
- Steps 3 and 8, slow commands (Whisper, render): run them in the background, and run independent checks together.

Rules that never change: every number fact-checked before voice · letter-acronyms in the ElevenLabs block always in Latin caps (BMC, NMMC, CC, OC, FSI, RERA), never spelled in Devanagari (बीएमसी came out broken, user 12 Dec 2026); acronyms said as one word stay in Devanagari: सिडको, मोफा, महारेरा (user 12 Dec 2026); after the voice, check every acronym in the Whisper words before animation · voice pace like Bunty (about 2.5 script words per second after the pause trim); a slower voice is sped up with atempo (pitch kept) to that pace, never faster (user 3 Dec 2026) · logo and text inside the safe zone · no buy/sell advice, not a builder promo · thumbnail with every reel · no push or posting without the user's word.
