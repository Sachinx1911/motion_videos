# reel_auto_rickshaw - HANDOVER (11 Dec 2026, script + storyboard stage)

Video 2 of the new account (YouTube channel "Mr. Sachin Thombare"): "Auto ka meter roz Rs 1,800, toh auto wala kitna kamata hai?". 16:9, 1920x1080, Hindi/Hinglish, 4-5 min, one file for YouTube + Instagram. Format from `../references/ANALYSIS.md`, series example `../reel_chai_tapri/` (read its HANDOVER.md for the build method: engine copy, cue tools, qc, render).

## Done
- Fact check (web, 11 Dec 2026) and fact table: `script.md`. City = Delhi (fare notification 9 Jan 2023: Rs 30 / 1.5 km + Rs 11/km; IGL CNG Rs 86.98/kg).
- Day's split, exact: CNG 575 + bank kist 300 + kaagaz 25 + garage 100 + auto wala 800 = 1,800. Month 45,000 -> 20,000 (25 days). Renter: 1,800 - 575 - 400 = 825.
- Voice text `vo_text.txt` (688 words, about 4 min 25 s), same text under `## ElevenLabs` in `script.md`; beats, 3 hooks, caption, YouTube title/description/tags are in `script.md`.
- Look `look.md` (Kagaz cut-out family; device = fare meter counting down) and layout storyboard `out/storyboard_layout.html` + `.jpg` (15 frames).

## Not done
No voice, no cues, no `site/`, no render. Nothing built yet on purpose.

## Waiting for the user
1. Approve the fact table. Weak rows: garage Rs 2,500/month (no source) and rent Rs 400/day (one driver's quote, Jan 2025). If rent is 500, "ab wo sach" flips and that paragraph must be rewritten before recording.
2. Decide: mention Delhi's permit black market (drivers claim "2 lakh ka auto 10 lakh mein") or keep it out (now: out, unverified).
3. Approve the storyboard / look.
4. Record the voice from `vo_text.txt` (ElevenLabs "Gautam" as in video 1) and save it as `vo.mp3` here. Re-check the IGL price page on recording day.

## Next step after approval + voice
Copy the build setup from `../reel_chai_tapri/` (site/engine.js, fx.js, index.html, tools/) into this folder, make cues from `vo.mp3`, write `site/scenes.js` from the storyboard with the meter device, check the cue table, render with `VIEW=1920x1080`, thumbnail, Studio on :4548. Listen for "एक सौ पैंसठ" (165) and "पचहत्तर" (75) in the voice; the screen shows the digits.

Rules: work only in this folder; never edit `SRS Dwell/` or `../reel_chai_tapri/`; local commits only, no git push unless the user says so.
