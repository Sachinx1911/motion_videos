# Reference: "Gold is cheaper now - buy or wait?" (Instagram reel, 53.5 s, 1080x1920) -> our theme **Gold**
Analysed 28 Nov 2026. Frames: f/ (1 fps), sheet_0/1.jpg, hi_sheet.jpg. Theme files: `reel_theme_gold/site/` (index.html, gold.js, sample scenes.js).
Different from the Documentary theme (flat line drawings, paper colour changes per idea): here the background NEVER changes and objects are glossy gold.

## Look
- ONE warm parchment background for the whole reel (cream with soft mottled texture and a faint yellow glow in a corner). No photos, no people.
- Objects are glossy GOLD gradient illustrations (gold bar, coins, lamp, bank, briefcase, calendar header, magnifier) with a soft drop shadow and a light glint passing over them.
- Type: big gold-gradient words (hook, "FORMULA", big numbers), black rounded pill with gold letter-spaced text for the label, red / green pills for a verdict (LOSS, MORE JOBS, FEWER JOBS), small black spaced captions.
- Signals: round green badge with up arrow = good / up, round red badge with down arrow = bad / down, dark round badge for "%" or VS, small gold number badge (1, 2, 3) for steps.
- Data: calendars (gold header, black day), half-circle gauge red->gold->green with a needle, small bar charts (gold, green or red; last bar highlighted), falling / rising line with a dot.
- Cards: white rounded cards with a thin coloured edge for choices (BUY vs WAIT) and "cause -> effect" formula rows.

## Motion
- Objects pop in with a small overshoot and keep floating a little; the previous idea fades out and the next pops in on the same background (about every 2-3 s).
- Glint sweep over gold objects, badges bob up / down in their direction, gauge needle swings and settles, bars grow one after another, line draws with the dot riding it, magnifier roams while "searching".
- Layout is a vertical stack in the upper-middle: date / label on top, explanation in the middle, the gold object reacting at the bottom.
- End: object + gold "+ FOLLOW" pill + small caption.

## Structure of the reference
Hook (gold cheaper!) -> twist ("real story starts now") -> pain (Diwali gold in loss) -> question buy vs wait -> "3 dates" -> each date: what data comes, what it does to rates, what that does to gold (same layout three times) -> formula cards -> follow.

## Rules for our reels in this theme
- Brand: small ink logo top-left inside the safe zone, our CTA at the end. Gold here matches the SRS Dwell logo, so this suits money / rates / "buy or wait" topics.
- Keep the same stack layout for repeated items (date 1, 2, 3) so the viewer learns the pattern.
- Helpers in gold.js: GTITLE, GTEXT, GPILL, GBADGE, GICON (bar, building, house, bank, coins, key, doc, case, clock, search), GCAL, GAUGE, GBARS, GLINE, GCARD + GROW, GNUM (o.cnt), GLOGO. New objects = add an SVG to GICONS using the shared gradients #gG #gGl #gGd.
