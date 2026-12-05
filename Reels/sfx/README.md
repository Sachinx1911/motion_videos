# Sound effects library (recorded)

Use in scenes.js like any sound: `sfx(t, 'pop_ui', .5)`. `tools/audio.py` loads `sfx/<name>.wav` first,
then falls back to its synthesized sounds (whoosh, pop, stamp, ...). Studio's Sounds page lists both.

Each `.wav` is mono 44.1 kHz, leading/trailing silence cut (so the hit lands on the cue), 10 ms fade-out,
peak -1 dBFS. `originals/` keeps the downloaded mp3 under the same name.

| name | what it is | length | added from |
|---|---|---|---|
| chime_rise | rising digital chime | 0.84 s | Ascending Digital Chime.mp3 |
| chime_magic | sparkly magic chime | 0.51 s | Sparkly Magic Chime.mp3 |
| impact_bass | punchy bass impact | 1.00 s | Punchy Bass Impact.mp3 |
| laser_zap | sci-fi laser zap | 0.75 s | Sci-Fi Laser Zap.mp3 |
| paper_rustle | crisp paper rustle | 0.36 s | Crisp Paper Rustle.mp3 |
| pop_bubbles | rapid bubble pops | 0.74 s | Rapid Bubble Pops.mp3 |
| pop_ui | crisp UI pop | 0.33 s | Crisp UI Pop.mp3 |
| typing | fast keyboard typing | 0.75 s | Fast Keyboard Typing.mp3 |
| water_drop | water drop splash | 0.46 s | Water Drop Splash.mp3 |
| whoosh_deep | deep cinematic whoosh | 0.98 s | Deep Cinematic Whoosh.mp3 |

Added 1 Dec 2026. Same day the 12 synthesized sounds no reel ever used were removed from tools/audio.py:
rewind, question, heart, chisel, brush, tutari, dhol, bell, rumble, wind, rain, thunder (`cheer` stays: Studio plays it when a render finishes).
