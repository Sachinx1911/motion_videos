# reel_escrow_70 — HANDOVER (16 Dec 2026)

## Done
- Script + facts (`script.md`, checked 16 Dec 2026), `youtube.txt`, voice Bunty `vo.mp3` → `vo_t.wav` 85.5 s, `cue_words.json`.
- Look v4 "Vault money" on engine style wealth-compounding (`look.md`, `storyboard.jpg`, `explainer/index.html`). Drafts kept: plumbing_v1, matrix_v2, cards_v3.
- readcheck 9:16: passed, 0 issues.
- **Final render** `out/SRS_escrow_70.mp4` (1080x1920, 30 fps, 85.5 s, 25.7 MB, -15.9 LUFS, libx264 2.4 Mbps + AAC 192k). Silent engine video `out/silent.mp4`, audio mix `out/mix.wav` (vo_t.wav + sfx from `../sfx` at the stage events).
- Thumbnail `out/SRS_Dwell_escrow_70_thumbnail.jpg` (`explainer/thumb.html` on frame 28.4 s: vault + "₹56 लाख / कुठे जातात? / 70% नियम" pill).

## How to re-render after notes
**Source is now `site/index.html`** (= explainer page + a small Reel Studio shim at the top; Studio lists the reel because of the stub `site/scenes.js`, and serves the engine `/core` + `/node_modules` itself). Edit `site/index.html` only; `explainer/index.html` is the old copy. Render via engine `core/render/render-video.mjs` renderExplainer({target:"site/index.html", aspect:"9:16", fps:30, outMp4:"out/silent.mp4"}) — readcheck/render need `python3` with numpy on PATH (copy Python312 python.exe as python3.exe into a temp dir, set PYTHONHOME). Then mux: `ffmpeg -i out/silent.mp4 -i out/mix.wav -c:v libx264 -b:v 2400k -af loudnorm=I=-15:TP=-1.5 -c:a aac -b:a 192k out/SRS_escrow_70.mp4`.

## Studio notes done (16 Dec)
#1-#7: hook building + safe zone, seals off the headline, MahaRERA English, readable recap/CTA cards, brick building at insight, fresh paper bg, SBI blue instead of green, clean type + colour roles (see look.md v5).

## Open
- User watches the final reel with sound; listen at ~52.3 s (गोठवते, Whisper heard "उठाउते").
- Tracker r066 not marked (no db tools in that session).
