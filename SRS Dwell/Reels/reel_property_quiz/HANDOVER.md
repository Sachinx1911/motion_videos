# reel_property_quiz: handover
30 Dec 2026. State: DONE, final video APPROVED by the user 30 Dec 2026. Nothing posted, nothing pushed.

- Final: out/SRS_Dwell_property_quiz.mp4 (84.5 s, 1080x1920, 30 fps, about -15 LUFS). Thumbnail: out/SRS_Dwell_Property_Quiz_thumbnail.jpg (site/thumb.html, out/thumb.py). Caption, YouTube Shorts text and fact table: script.md.
- Look: "घर घेण्याचा गेम" (look.md), approved. Rejected, do not bring back: salesman + counting hands, 3D block tower (three/), any woman character.
- Voice: draft 1 as recorded (vo.mp3), speed unchanged. make_voice.py = pauses trimmed, about 0.7 s guess beat before each answer, writes vo_t.f32 and site/cues.js.
- Sound: make_sound.py = sfx/tk.wav (clock), sfx/tudung.wav (right answer), music.wav (quiet quiz bed). Order: out/marks.py, make_sound.py, `END=84.5 python3 ../tools/audio.py`. Levels: out/levels.py (tudung about 5 dB under the voice, music about 25 dB under). Claude cannot hear: the user should listen once.
- Render: bash out/final.sh (about 1.5 minutes). Checks: out/check.py A B (overlap, safe area), out/sheet.py (contact sheet).
- Facts: script.md table, checked 30 Dec 2026. Not confirmed on an official page dated Dec 2026: GST zero after OC; women's 1% (latest IGR copy is of 31 Jul 2026).

Next step: posting and git push, only on his word.
