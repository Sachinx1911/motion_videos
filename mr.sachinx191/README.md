# mr.sachinx191 (Instagram @mr.sachinx191): Marathi trading / stock-market education page

Created 21 Dec 2026 as `Trading/`; renamed the same day to `mr.sachinx191/` when the user named the page (user: "he sarv mr.sachinx191 ya page sathi"). Handle on screen: @mr.sachinx191 (handle chip, end card, watermark).

## What this is
Marathi 9:16 reels that teach trading and the stock market from zero, one concept a day (series of about 20 episodes, `research/SERIES_PLAN.md`). The format copies the Hindi reference reel the user gave (`references/ref_trading.mp4`, analysis in `look.md`): dark underwater ocean = "depth" of the market, clean chart cards, bold caps headlines, continuous camera travel, ambient music bed + whoosh/sub-hit SFX. Separate from SRS Dwell (@srsdwell), Asli Tasveer (`New Account/`) and `Marathi Documentary/`.

## Rules
- Everything for this page lives here: reels (`reel_<name>/`), scripts, research, references, finished videos. Nothing of this page goes into the other account folders, and nothing of theirs comes here.
- Shared engine and tools are not copied: use `../SRS Dwell/Reels/engine` and `../SRS Dwell/Reels/tools`. Studio: `python3 "SRS Dwell/Reels/tools/studio.py" --port 4549 --root "mr.sachinx191"` (launch.json: `sachinx191-studio-mac`), then open http://localhost:4549.
- One reel = one session, same as the other pages. Commit after each step; push only on the user's word.
- Education only (SEBI): no buy/sell calls, no stock picks, no targets, no return or profit promises, no broker / app / course promotion or referral links. Every reel says "हा सल्ला नाही, फक्त माहिती" (voice or on screen) and the caption carries a one-line disclaimer.
- Charts are illustrative: draw our own example candles, never a named stock with recent prices. SEBI rule for education-only persons: no recent market price data with a security's name (3 months in the 29 Jan 2025 circular; a 8 May 2026 circular reportedly cut it to 30 days, not yet checked on sebi.gov.in). We stay safe with drawn examples or data older than 3 months. No live tickers, no "LIVE" tag, no forex pairs like XAUUSD (forex trading by Indian residents is allowed only in INR pairs on Indian exchanges): use "उदाहरण चार्ट" / NIFTY-style generic labels.
- Fact-check every number against a primary source (SEBI, NSE, BSE, RBI) before the voice; keep a fact table in each script.md.
- Wording (user, 25 Dec 2026): use the technical words (support, resistance, zone, higher low, buyers, sellers) as the main words; a Marathi comparison (फरशी, छत) comes once to explain the word and is not repeated.
- Studio names and order (user, 25 Dec 2026): latest day on top, Intro at the bottom. Set `"title": "Day N: Name"` and `"order": N` in each reel's `pipeline.json`. Without them Studio reads "Day N/20" from `topic` and uses the folder name.
- Voice never sped up; calm motion; thumbnail + vertical cover with every reel; Studio UI in English.
- Series cover (user chose option 1, 27 Dec 2026): every day's Instagram cover = `brand/series_cover/DAY_NN.jpg` (gold DAY number, topic, one picture, 20-step strip). New day: add a line to `DAYS` in `brand/series_cover/cover.html`, run `python3 make.py NN` there. make.py also copies it over the reel's `out/*_thumbnail.jpg` and `out/cover_*.jpg`, so Studio shows it (user, 27 Dec 2026); the old pictures are in git.
- Images: Google Flow through flow-mcp (images 0 credits; videos cost credits, ask first).

## Folders
- LOOK RULE (user, 24 Dec 2026): Paper Market for the rest of the series (from ep02 on). Latest art kit: `reel_ep09_second_candle/site/paper.js`; page engine: `reel_ep09_second_candle/site/scenes.js`. The ocean in `look.md` was ep01 only.
- `look.md` - the ep01 ocean look (from the reference): theme, colours, layout, text, animation, sound. Each reel's own `look.md` starts from it.
- `references/` - transcript of the reference (`transcript_ref.md`), contact sheet and detail frames (`an/`). The video itself: `references/ref_trading.mp4`.
- `research/` - series plan, facts, sources.
- `brand/` - logo, handle chip, end card (after the user names the page).
- `reel_<name>/` - one folder per reel.

## Status
- [x] Reference analysed (21 Dec 2026): `look.md`, `references/`
- [x] Series plan FINAL (user, 25 Dec 2026): `research/SERIES_PLAN.md` (20 days basics, then 12 fundamentals videos, then advanced)
- [x] Page: Instagram @mr.sachinx191 (user, 21 Dec 2026)
- [x] Episode 1 concept: Day 1 series trailer (user, 21 Dec 2026) → `reel_ep01_ocean/`
- [x] Episode 1 script draft 1 (`reel_ep01_ocean/script.md`, fact-checked vs SEBI PR 22/2024)
- [x] Voice vo.mp3 (Bunty, 58.0 s raw)
- [ ] User checks 2 words in the voice (0:05 पण, 0:50 फक्त), then storyboard + build
- [x] Day 1 "शेअर म्हणजे नक्की काय?" → `reel_day01_share/` rendered 25 Dec 2026 (58.5 s, Paper Market; the first lesson, ep01 is only the intro / trailer), video APPROVED by the user (25 Dec 2026), not posted yet
- [x] Episode 2 "शेअर बाजार चालतो कसा?" → `reel_ep02_market/` rendered 23 Dec 2026 (59.2 s, Paper Market look, all drawn in code), video APPROVED by the user (23 Dec 2026), not posted yet
- [x] Episode 3 "ट्रेडिंग की इन्व्हेस्टिंग?" → `reel_ep03_trading_investing/` rendered 25 Dec 2026 (57.9 s, Paper Market), video APPROVED by the user (25 Dec 2026), not posted yet
- [x] Episode 4 "एक Candle काय सांगते?" → `reel_ep04_candle/` rendered 25 Dec 2026 (56.2 s, Paper Market), video accepted by the user (25 Dec 2026: push and make the next one), not posted yet
- [x] Episode 5 "1 मिनिट की 1 दिवस?" → `reel_ep05_timeframe/` rendered 25 Dec 2026 (64.0 s, Paper Market), video APPROVED by the user (25 Dec 2026), not posted yet
- [x] Episode 6 "Trend कसा ओळखायचा?" → `reel_ep06_trend/` rendered 25 Dec 2026 (61.2 s, Paper Market), video APPROVED by the user (25 Dec 2026), not posted yet
- [x] Episode 7 "Support आणि Resistance" (फरशी आणि छत) → `reel_ep07_support/` rendered 25 Dec 2026 (68.2 s, Paper Market), video APPROVED by the user (25 Dec 2026), not posted yet (days 1-6 go first)
- [x] Episode 8 "फक्त Price वाचा" (tug of war, one candle at the right place) → `reel_ep08_price/` rendered 26 Dec 2026 (73.5 s, Paper Market), video APPROVED by the user (26 Dec 2026), not posted yet (days 1-7 go first)
- [x] Episode 9 "दुसरी Candle कोणाची?" (cover test: how much of the red body does the second candle cover) → `reel_ep09_second_candle/` rendered 27 Dec 2026 (73.9 s, Paper Market), video APPROVED by the user (27 Dec 2026), not posted yet (days 1-8 go first)
- [ ] Episode 10 "खरा की खोटा Breakout?" → `reel_ep10_breakout/` script OK, voice in (2 Jan 2027), storyboard OK, final video and cover APPROVED (2 Jan 2027, 64.4 s), not posted
