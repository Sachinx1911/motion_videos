# Redevelopment YouTube - long videos (16:9), separate from reels
Started 5 Dec 2026 (user). Reels (reel_*/, 9:16, 60-80 s) and YouTube long videos (this folder, 16:9, 18-20 min) are two separate tracks; never mix their files.

## Goal
Society redevelopment, start to end, as long YouTube videos. First 4 videos, then more as the channel grows.

| # | Video | Length | What goes in |
|---|---|---|---|
| 1 | Redevelopment: सुरुवातीपासून शेवटपर्यंत | 18-20 min | the whole process, every stage: basics + moderate detail (not deep). Covers most points once. |
| 2 | Deep dive | 18-20 min | selected points from video 1 that need a full analysis (clauses, numbers, court cases, examples) |
| 3 | Left-out points | 18-20 min | points video 1 could not cover or only touched |
| 4 | Summary + your problems | 18-20 min | recap of 1-3, real problems of stuck societies, viewers' comments and questions (YouTube + reel comments), FAQs |
| 5+ | Later | - | as the work goes on |
| Chapter deep dives | Later (user, 5 Dec 2026) | 15-20 min each | each chapter of the video 1 outline becomes its own video: PMC कशी निवडायची, tender + builder निवड, DA + bank guarantee + PAAA, ... Not started; wait for the user. |

## Steps (short)
1. Points: start from the 45-point list (POINTS.md) and research what is still missing (79A directions 2019 full text, bye-laws, UDCPR, RERA, tax, recent Bombay HC rulings, common clauses of a DA). Every point tagged: basic / detail / clause, stage, source.
2. Map: assign each point to video 1, 2, 3 or 4.
3. Video 1: chapter outline → script with fact-check table (~2,600-3,000 words at Rohit's ~2.3-2.5 words/s) → voice per chapter (cheaper re-records) → 16:9 look → animation per chapter → render → thumbnail 1280x720 → YouTube title, description with chapter timestamps, tags.
4. Videos 2, 3, 4 the same way; video 4 collects comments first.

## Technical note
The reel engine and Studio are 1080x1920 only. Long videos need a 1920x1080 version (index.html canvas, safe zones, Studio preview/render, chapter-wise render).

## Status
- [x] 1. Missing points research → POINTS_FULL.md (111 points; 30 Sep 2026 GR replaces the 2019 rules, text in sources/)
- [x] 2. Point → video map → VIDEO_MAP.md
- [x] 3. Video 1 chapter outline V1_OUTLINE.md v2 approved (5 Dec 2026)
- [ ] 4. Video 1 script + fact table (next, see HANDOVER.md)
