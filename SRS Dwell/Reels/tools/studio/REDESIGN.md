# Reel Studio v2 — redesign notes (1 Dec 2026)

## What the Studio is for
One person (सर) makes many Marathi real-estate reels, each going topic → script → voice → look →
images → animation → render → thumbnail + caption → QC → publish. Claude does half the steps, सर does
the other half. The Studio must answer three questions instantly:
1. What needs me right now, across all reels?
2. Where is this reel, and what is its next step?
3. Is this frame right? (review: watch, mark, send to Claude, approve)

## What was wrong in v1
- Global pages (Gallery, Sounds, new reel) and per-reel pages (Pipeline, Preview, Script…) sat in one flat tab row.
- The reel picker lived inside the notes column; the notes column and the timeline stayed on screen on
  every page (Pipeline, Gallery, Delivery) where they do nothing, and other pages were drawn as an overlay
  on top of the video stage.
- No overview of all 35 reels; the user had to open each reel to learn its stage.
- Running work (render, Claude fixing notes, voice processing) was shown in three different corners.
- Script / Assets / Code were three top-level tabs for what is really "the reel's files".
- "Claude ला पाठवा" started a paid run with no word about what it would touch.

## Ideas taken from how Agentic OS is built (not its look)
- Start with a result: Home opens on "तुमच्याकडून हवं" — at most 3 next actions that are the user's turn.
- One place for background work: a jobs pill in the header (render %, Claude, voice), with a popover.
- Honest empty states, always with one next action.
- Say what will happen before spending: Send-to-Claude shows a confirm card (what goes, what Claude
  may change, that it uses the Claude plan, no render/commit/push).
- Escape closes every overlay; a command palette (⌘K) reaches every reel, page and action.
- Celebrate only after a confirmed result (render done).
- Calm motion: 120–300 ms, transform/opacity only, reduced-motion respected.

## New information architecture
Sidebar
- Studio: Home (board), विषय + Look (topics, new reel), Gallery, Sounds
- हा reel: a reel card (thumb, name, progress ring) that opens the reel switcher, then
  Overview (pipeline), Review (preview + timeline + notes), Files (Script / Images / Code), Delivery
Header: breadcrumb · ⌘K search · jobs pill · light/dark · page's main action (Render on Review)

Review = stage in the middle, inspector on the right (Notes · Info, collapsible), timeline below.
Only Review shows the timeline and the notes; every other page gets the full width.

## Home board
Focus row (your turn, newest first, max 3) + KPI tiles (in progress / your turn / ready / posted)
+ columns by phase: Idea & script · Voice & images · Animation · Render & QC · Posted.
Data: `GET /api/board` (studio.py `board()`, fast: skips the ffmpeg QC probe).
