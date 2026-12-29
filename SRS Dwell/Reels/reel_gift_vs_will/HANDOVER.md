# reel_gift_vs_will: handover
30 Dec 2026. State: script, voice and look OK by the user. Rendered on the user's word ("Render kar"): out/SRS_Dwell_gift_vs_will.mp4, 67.6 s, 1080x1920, 30 fps, -15.1 LUFS, peak -0.7 dBFS. WAITING for the user's thumbnail choice.

- The user (30 Dec 2026) found the EMI topic and script weak, kept it as backup, and asked for a new second script. Topic chosen here by Claude from our own viral data; the user approved topic and script.
- script.md: 3 hooks (1 used), ElevenLabs block, beats, HOLD lines, fact table, caption, YouTube text.
- Never say: "फक्त ₹200 खर्च" (only stamp duty is ₹200), "gift कधीच रद्द होत नाही", or anything that points to the real Malad case (fact 8).
- "उदाहरण" tag from frame 1. No blaming tone about sons.
- Transfer of Property Act s.122-126 and Indian Succession Act s.2(h), 62 were read on official PDFs on 30 Dec 2026 and match the script.

- User, 30 Dec 2026: no Flow images; motion graphics drawn in code.
- cue_words.json = script words with Whisper times (make_cues.py, from cue_words_raw.json). Do not run tools/cues.py again, it would bring the misspelled words back.

- Checked: frames of every beat, text overlaps and safe area every 0.1 s (python3 out/check.py 0 23, in parts), every script word is in the captions. NOT done: nobody has listened to the mix.
- People are redrawn every frame (DY in scenes.js); poses, mood, look, talk, walk are parameters of PERSON in art.js.
- The end card's follow pill has no voice line (one spoken CTA only: comment).

- Thumbnail: the user wants a unique, curiosity one (he thinks the Flat 2027 thumbnail cost clicks). First try "बाबांची 1 चूक" (site/thumb.html) = "अजून बदल हवा". Three new ideas in site/thumb_options.html, sheet out/thumb_options.jpg (1 price tag on the house, 2 torn face, 3 voice behind the door).

Next step: user picks 1 / 2 / 3 -> save it as out/SRS_Dwell_Gift_vs_Will_thumbnail.jpg, run tools/all_videos.py reel_gift_vs_will, commit. Post / schedule only on the user's yes.
