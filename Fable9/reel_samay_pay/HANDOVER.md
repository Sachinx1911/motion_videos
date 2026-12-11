# समय Pay Ep 1 — handover (11 Dec 2026)

Video: `out/samay_pay_ep1_1920x1080.mp4` (124 s, 1920x1080, 30 fps, silent film: no voice, no subtitles). First version, user review pending.
- Story/shots: `silent_storyboard.md`. Images from the user's Google Flow run: `site/a/01..18.png` (Gemini star removed with ffmpeg delogo), character sheets `site/a/ref/`.
- Site: `site/timeline.js` (shot order + durations + Ken Burns + grade) and `site/index.html` (phone UI screens in `UI`, photo overlays in `OV`, grain/vignette/blink, `seek(t)`).
- Sound: `python tools/audio_mix.py` -> `out/mix.wav` (synth piano/pad score + SFX from `motion_videos/SRS Dwell/Reels/sfx`, cued from timeline.js, loudnorm -15). No licensed music; user can give a track.
- Render (memory-safe, 5 chunks of 25 s; one 124 s run ran the laptop out of RAM):
  `ENCODER=nvenc VIEW=1920x1080 PAGE=site/index.html python "../../motion_videos/SRS Dwell/Reels/tools/render.py" clip A B out/part_A.mp4` for A = 0,25,50,75,100, then ffmpeg concat + mix.wav. About 2.5 min per chunk.
- Test frames: `render.py shots t1,t2,... x out/chk`.

## Voice version (11 Dec 2026, after user: "he nahi barobar vatat" for the silent cut)
- Voice: `voice.mp3` (ElevenLabs "Viraj - Rich and Soft", 95.3 s) of `vo_script.md`. Word times `out/vo_words.json` (large-v3; Whisper skipped 57.7-67.5, filled with `tools/vo_gap.py 57.3 68.5`).
- `site/timeline.js` now cut to the voice (34 shots, 106.5 s); silent cut kept as `site/timeline_silent.js`. UI pops in index.html retimed to the spoken words; `ui_transfer` = ui_maa with the button.
- `tools/audio_mix.py` mixes voice + ducked score/SFX. Output `out/samay_pay_ep1_voice_1920x1080.mp4`.
- RAM: only ~2.5 GB free while the user's Chrome is open; render in 10 s chunks (25 s chunks got killed). Frames are drawn on CPU (GPU=1 off), encode on nvenc.
