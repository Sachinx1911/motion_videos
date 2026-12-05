# Prompt for another Claude (other computer / cloud) to build a ready-to-render reel package
Copy everything below the line, fill the [brackets], attach `vo.mp3` if you already have it.

---

Tu SRS Dwell (Marathi real-estate reels) sathi ek reel package banav. Output = ek folder `reel_[slug]/`, jo mi dusrya computer var direct render karnar aahe. Sobat dilelya zip (reel_package_kit.zip) madhe engine aani purna udaharan aahe; aadhi he vach: `engine/engine.js`, `engine/lib.js`, `example/index.html`, `example/scenes.js` (purna udaharan), `example/script.md`.

Topic: [topic, e.g. "DA zhalyavar builder kaam karat nasel tar?"]
Script: [ready script dya / kinva "tu lihi: 60-75 s, ~2.5 words/s, Hook → Promise → Result → Loop1 → Value1 → Loop2 → Value2 → CTA, shevat 'अशाच अपडेटसाठी, आमच्या पेजला फॉलो करा.'"]

## Folder (exactly these files)
```
reel_[slug]/
  script.md        # "## ElevenLabs" block = exact spoken words (audio tags like [curious] ok), then ## Beats, ## Fact table, ## Notes
  look.md          # 5-8 lines: world, colours, hero objects per section, transition
  theme.json       # {"theme": "remix_[name]"}
  site/index.html  # copy reel_redev_da_vs_paaa/site/index.html, change only the CSS colours/classes
  site/scenes.js   # all animation, function buildScenes(){...}
  site/a/          # only if you use images (png/jpg); fonts + logo are added by me
```
Do NOT make engine.js, fx.js, lib.js, cta.js, cues.js, fonts or audio files: I add them.

## scenes.js rules (must work with our engine)
- Canvas 1080x1920. Safe area: content y 380-1620; top y 200-320 is HUD (logo chip, section chip, progress bar).
- Timing only through cues: `Q('exact words from the ElevenLabs block')` returns the voice time of that phrase (`Q(phrase, afterTime)` for repeats). Never hard-code seconds for speech. Sections: `const S=[0,Q('...'),...]; const END=WT[WT.length-1]+2.6; window.END=END;`
- Engine functions you may use (see engine.js / scenes.js example):
  `A({t0,t1,x,y,w,html,cls,enter,exit,din,dout,z,float,moves,fn,draw,texts,sfx,sfxv})`,
  enter/exit: pop, up, down, left, right, flip, flipx, stamp, zoom, fade, rise, spin, drop, wipe;
  `ARROW({t0,t1,d,color,sw,head,drawT})`, `PART({type:'dust',...})`, `punch(t)`, `shake(t)`, `flash(t)`,
  `FOLLOW_FLIP(t0,t1,tClick,{y,col})` for the CTA, `sfx(t,name,vol)` with names: pop whoosh swoosh thud stamp paper clock ding reveal alert click coin chime sparkle.
  Define helpers like TITLE / PILL2 / ICON inside buildScenes as in the example.
- Draw every object in code (inline SVG/HTML). No external URLs.
- End card: logo on white chip + FOLLOW_FLIP + small "माहितीसाठी, कायदेशीर सल्ला नाही" + legal source line.

## Design rules (user, must follow)
- Background simple white; frame (logo chip, progress bar, dividers, chips) in logo champagne #A8977F.
- Objects colourful but decent, colour by meaning: two main colours for the two sides (e.g. navy #1E3A8A / red #E03131), green = correct/registered, red = wrong/stop, yellow = highlight. No purple/lavender, no brown/gold-heavy, no maroon/dark backgrounds, no per-item rainbow.
- Every object must look like what the voice says without a label (builder = person with hard hat; agreement = real document with title, lines, signatures; never envelope/pen for these).
- Clear gap between every element and text: nothing touches or overlaps; arrows stop before their target.
- A-vs-B: stack A top band, B bottom band; matching items same size, same style, same relative spot.
- Lists roomy (gap between columns and rows).
- No decorative border/corner flourishes, no fixed props on screen all reel, no split-curtain transition. Screen always has something moving.
- Text in Marathi (Devanagari) + common English words as people speak them; fonts: family P (Poppins) weights 400-900.
- Facts: every number checked; no legal advice.

## When done
Give me the folder as a zip (or push a branch) and a 5-line summary: topic, word count of the ElevenLabs block, section cue phrases, colours used, anything I must check.
