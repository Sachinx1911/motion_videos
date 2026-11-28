# SRS Dwell reel — simple workflow (topic → final video)
29 Nov 2026. Short version of WORKFLOW_MARATHI_REELS.md (that file stays the full rule book). One reel = one Claude session.
Studio: `python3 tools/studio.py` → http://localhost:4546 (Pipeline tab shows the same 8 steps).

| # | Step | Who | User says | Result | Gate |
|---|------|-----|-----------|--------|------|
| 1 | Topic | Claude gives 5-6 (events in next days + Google Trends) → user picks | "topic de" → number | cards in Studio (`research/topics.json`), reel folder created | user picks |
| 2 | Script | Claude: research → fact table → script | "script de" | `script.md`: ElevenLabs block with audio tags, 7 beats, alt hooks, caption | user says ठीक |
| 3 | Voice | User: ElevenLabs (v3) → drop mp3 in Studio | drops file | `vo.mp3` → pauses trimmed, word timings (auto); Claude checks numbers | numbers spoken right |
| 4 | Look | User picks: Index II v3b / दोन lanes / Documentary / Gold / Ivory | name of look | `theme.json` | — |
| 5 | Images | only for photo looks: Claude prompts → user makes in Flow → drops in Studio | "prompts de" | `image_prompts.md`, images in `raw/` → cleaned into `site/a` | all images in |
| 6 | Animation | Claude writes scenes on voice cues, checks frames | "banav" | `site/scenes.js`, live in Studio Preview | — |
| 7 | Review | User: N → click element → note; Claude fixes; repeat | pastes notes | notes fixed, before/after in Studio | no open notes |
| 8 | Render + delivery | User presses Render (or "render kar"); Claude: thumbnail + caption + QC frames | "render kar" | `out/SRS_*.mp4`, thumbnail, caption in Delivery tab | user watches once with sound |
| 9 | Push / post | only when the user asks | "push kar" / schedule | GitHub, Metricool | explicit yes |

Rules that never change: every number fact-checked before voice · never speed up the voice · logo and text inside the safe zone · no buy/sell advice, not a builder promo · thumbnail with every reel · no push or posting without the user's word.
