# reel_jda — HANDOVER (15 Dec 2026)
Title: जमीन तुमची, पैसा Builder चा: Flats कोणाचे किती? (JDA). Reference-matched reel ("ya video sarkha"), ref = `ref/ref_jda.mp4`.

## Done
- ANALYSIS.md (reference: 19 shots, look, motion, sound, what not to copy), look.md ("Paper-cut शहर", PROPOSED, 20-shot plan), facts.md (sources + number check), script.md (final), image_prompts.md (4 backgrounds 9:16, 8 cut-outs 3:4 green).
- Voice IN: user recorded the script as written (Bunty). `vo.mp3` 90.0 s → `vo_t.wav` 78.3 s after pause trim, no speed-up. Script is final; do not change words.
- Whisper check (15 Dec): दीड कोटी ×3, बारा, पन्नास लाख, सहा कोटी, पाच ×3, सात, अडीच कोटी, दोन मजले, तीन गोष्टी, JDA, GST, capital gains tax: all spoken as written. Whisper wrote digits "12", "15" (it is पन्नास: re-checked in mr), "5": fixed by hand in `cue_words.json`; raw = `cue_words_raw.json`.
- Small differences in the voice (fine): "आणि" before "आज त्याच जागेवर" not heard; "थांबला, तर?" the "तर" not heard.
- Cue anchors (s): hook 0.0 · पाच फ्लॅट 7.3 · सौदा का 9.2 · दीड कोटी घ्या 11.1 · बारा 15.1 · पन्नास लाख 16.6 · सहा कोटी 17.9 · फक्त दीड कोटी 20.3 · वेगळा करार 22.3 · Joint Development Agreement 23.4 · JDA 25.7 · जमीन याची 26.7 · पैसा आणि बांधकाम 27.7 · बारापैकी 29.7 · पाच 30.6 · सात 31.9 · प्रमाण 33.2 · बिल्डर तयार का 34.6 · पण ॲक्च्युअली 38.7 · दोन मजले 41.7 · प्लॉटही अडकला 43.3 · तीन गोष्टी 46.5 · एक 47.4 · दोन 50.2 · भाडं 52.6 · तीन 53.1 · रजिस्टर 54.0 · कर्ज नाही 56.3 · आता हिशोब 57.0 · अडीच कोटी 59.5 · फुकट नाही 60.5 · स्टॅम्प ड्युटी 61.9 · GST 64.3 · कम्प्लीशन सर्टिफिकेट 65.3 · कॅपिटल गेन्स 68.8 · जमीन विकली नाही 70.9 · किती कमावणार 74.2 · रोख की फ्लॅट 76.2 · कमेंट 77.3 · end 78.1.
- Studio-ready (ivory theme files, placeholder scenes.js). Local commits only, no push.

## Open (user's turn)
1. Look OK? It is the reference look, not the house page. Before the full render show 3-4 real frames beside reference frames (lesson 13 Dec).
2. Images: 12 Flow images (Studio Overview has the prompts) into `raw/`, or say "code ने बनव" to draw everything in SVG.
3. Cars: only on shot changes (our no-ambient rule) or moving all the time like the reference?
4. "banav" to start.

## Next step (new session: "HANDOVER.md vachun pudhe chalu kar")
1. Read look.md shot plan + research/REEL_NOTES_LESSONS.md.
2. Storyboard: 2 HTMLs (layout first, then with images).
3. Key the cut-outs (`tools/keygreen.py`), write `site/scenes.js` on the cue anchors above (element t0 = cue - 0.12 s), `audio.json {"bed": 0.07}`, sfx from `sfx/` (no impact_bass). Voice is -19.9 LUFS: mix must land at -17..-13.
4. Frame check with the user, then render, thumbnail (template reel_flat_price_why/site/thumb.html), sync All videos.
