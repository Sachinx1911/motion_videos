# Reels repo - short guide for Claude (keep this file short: it is read on every call)

## Where things are
- Accounts (since 11 Dec 2026): one top folder per Instagram/YouTube account. `SRS Dwell/` = everything for @srsdwell. `New Account/` = the second page (read its README.md; its reels, scripts and research go only there, never into `SRS Dwell/`). `Marathi Documentary/` = Marathi documentary videos, 16:9 long + shorts (read its README.md; keep separate). Shared engine and tools stay in `SRS Dwell/Reels/engine` and `SRS Dwell/Reels/tools`.
- SRS Dwell layout: `SRS Dwell/Reels/` = all 9:16 reel work (reel_* folders, engine, tools, sfx, brand, research, `docs/` = guides, `scripts/`, `old_mpsc/` = old MPSC projects, All videos & thumbnails with `Videos/` + `Thumbnails/` numbered NN_Name_date and `Videos_old_Oct_Nov/`). `SRS Dwell/YouTube/` = long 16:9 videos (`SRS Dwell/YouTube/Redevelopment/`, read its HANDOVER.md). Paths below are inside `SRS Dwell/Reels/`; work from `SRS Dwell/Reels/` so relative paths (`../tools/...`) keep working. Never mix the two.
- Shared references (not one account): `References/` (Fable9 channel study, style_catalog + STYLE_CATALOG.md).
- Workflow (read first): `SRS Dwell/Reels/docs/WORKFLOW_SIMPLE.md`. All guides live in `SRS Dwell/Reels/docs/` (paths written inside them are relative to `SRS Dwell/Reels/`). The big docs (MASTER_PROMPT, WORKFLOW_MARATHI_REELS, SKILL_*, HANDOFF_GUIDE, MOTION_GRAPHICS_GUIDE, STYLE_GUIDE_*, LOOK_REMIX) are 13-27 KB each: grep for the section you need, do not read them whole.
- One reel = `reel_<name>/`: `script.md`, `look.md`, `theme.json`, `site/scenes.js`, `vo.mp3`, `out/`. Engine in `engine/`, Python tools in `tools/` (render.py, sheet.py, review.py, studio.py). Reel Studio: `python "SRS Dwell/Reels/tools/studio.py" --port 4546` (launch.json updated).

- Language (user rule): reply to the user in Marathi (Devanagari), short and clear, address him as "सर"; English digits (1, 2, 3), no em dash. Code, commits and files stay in English.

- When docs disagree (user, 18 Dec 2026: "jase ahe tyanusar kam kar"): the newest dated user rule wins; then WORKFLOW_MARATHI_REELS over MASTER_PROMPT (its own line 0 says so); then what the last user-approved reels did (reel_jda, reel_tdr_road: Street story layout, caption ~y 1610, voice never sped up). Studio QC length 30-90 s. Safe area: keep the right-side rule (nothing right of x 860 between y 880-1700) and check site/index_safe.html before rendering.

## Token rules (the cost is the context re-read on every call)
- Start of every session: `git pull` first (Mac and Windows both work in this repo; a missed pull cost a reel_jda conflict on 18 Dec 2026). Commit after each step; push only on the user's word.
- One reel = one session. HARD RULE (user, 5 Dec 2026, after one session burned $89 on 4 reels): if this session already worked on a different reel, do NOT start the new reel here. Write HANDOVER.md for the current reel and tell the user to open a new session for the next one. Same if the context is clearly large (long session, many renders/images): stop and say so before continuing.
- One reel / video = one NEW session (user, 18 Dec 2026: "pratek reel ani video sathi vegal session"). A planning session (git, topics) may pick a topic and create the folder + HANDOVER.md, then stops and tells the user the exact line to open the new session with. Never script / animate a second reel in the same session.
- If `reel_<name>/HANDOVER.md` exists, read it first instead of re-exploring.
- After about 15 review notes, after each final render, or when the session feels long: write/update `reel_<name>/HANDOVER.md` (what is done, open notes, files touched, last render path, exact next step, user decisions) and tell the user to start a fresh session with "HANDOVER.md vachun pudhe chalu kar".
- Read a file once; re-read only the lines that changed (use offset/limit or grep).
- Shell output: pipe long logs through `tail -n 20` or grep; renders and ffmpeg with `-v error` / `-loglevel error`. Never print whole JSON or HTML files.
- Images: one contact sheet instead of many frames; screenshots at `scale: 0.5`; for text/layout checks use read_page / get_page_text / javascript_tool, not a screenshot. Do not re-screenshot to confirm a change that a DOM/text check can confirm.
- Never `cat` a whole scenes.js/engine.js of another reel to copy a pattern: grep the function you need.
- Windows: run Python with `PYTHONIOENCODING=utf-8` (Marathi text crashes cp1252), use `python` not `python3`, no PowerShell 7 cmdlets (Join-String). A failed command costs a full context re-read, so get it right first time.
- Maps / places / directions: check the real geometry (OSM, which side, which junction) before the first render, not after the user's note.
- Batch independent tool calls in one message. Do not repeat the plan or the user's notes back in replies.
- Short replies: what changed, what is left. No preamble or closing fluff.
- Do not guess flags, file paths or API names: check the code first.
