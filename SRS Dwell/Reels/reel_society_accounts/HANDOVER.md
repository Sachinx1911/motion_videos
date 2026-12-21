# HANDOVER: reel_society_accounts (21 Dec 2026)

## Done (all committed, not pushed)
- Reference studied: References/ref_society_accounts/ANALYSIS.md (72.3 s, same channel as ref_maintenance_insta).
- Topic t2112e in research/topics.json. Format = kaka story (reel_maintenance_kaka, approved).
- script.md APPROVED (174 words). Fact table: MCS Act s.154B-8(1)/(2), 154B-23(1)(iii)+(2)+(3), 146(p-2)/147(p-2) (official 2019 Act text). User decisions: ₹5 per page NOT in the voice (news-only source), kept in caption + YouTube description; voice says "सहकार आयुक्तांनी ठरवलेली फी".
- Voice: vo.mp3 (ElevenLabs "Rohit - Calm Hindi Storyteller", 87.6 s raw → 75.1 s after pause trim, never sped up). cue_words.json fixed by hand with large-v3 (दुसरा 34.1, पंचेचाळीस 39.9, पाच वर्षं 50.44-51.08; raw Whisper kept in cue_words_whisper.json) → site/cues.js (`python ../tools/make_cues_js.py`, phrase list checked).
- look.md APPROVED ("Monsoon afternoon": lavender-grey sky + painted rain, slate-plum frame, 3-storey "E विंग", big ground-floor office = stage, padlocked steel cupboard = hero). looks_log line added.
- Storyboard APPROVED 21 Dec: out/storyboard.html (+ .jpg), source sb/storyboard_src.html, build `python3 sb/build.py` (in the reel folder). 28 frames + end card; each frame has its time, voice line, prop notes. Scenes should follow it frame by frame.
- site/art.js = all art (shared by storyboard and scenes): SET_SVG(), CUPBOARD(state 'shut'|'locked'|'open', glow) at left 90 / top G1-CUP_H, PADLOCK, DESK() (draw after MORE), GOKHALE(ex n|sad|s|h, arm down|folder|give|paper|files|up), MORE(ex n|d|e|h, arm down|stop|read|keys|files), CLOCK(glow), CALENDAR(txt), ARJ(hl), PHONE, BILL, BOARD(n,stamp), FILECARD, STAMP, RECEIPT, RING45(f), REGOFFICE, ENVELOPE, CHAIR(t,out), LEDGER(own), SPLIT(n), BUBBLE(txt,w,tailX), NAMETAG, CMTBOX (हो / नाही, .opt class for cta.js), CAPCARD/BADGE/REFPILL/ROOMPILL/TAG/XMARK/TICK/QTILE/CHIP. Positions used in the storyboard: GK x 790 feet G1 w 290; MR x 555 feet G1-30 w 265; wall clock (650, G0+130), calendar (770, G0+125), office pill (215, G0+60); props over the upper floors y ~690.
- site/index.html now loads art.js before scenes.js (copied from reel_groundfloor_lift). audio.json {"bed": 0.19}. site/scenes.js is still the placeholder.

## Scenes (21 Dec 2026, done in the same session at the user's word)
- site/scenes.js written from the storyboard (VOEND 75.13, END 81.3): props at K(i)=T(i)-0.12, caption CAPS table, badges/pills, cupboard SWAPS + padlock overlays, camera CK (hook desk, padlock, reading the अर्ज), CTA हो/नाही, plum end card. Frame sheet out/sheet.jpg (32 shots via `python3 ../tools/render.py shots ...` + `../tools/sheet.py 8`), no page errors. out/mix.m4a -15.2 LUFS. Studio Review open on :4547.
- User said "Render now" (no review notes). 

## Render (21 Dec 2026)
- Final: out/SRS_Dwell_society_accounts.mp4, 81.3 s, 1080x1920, 30 fps, -15.3 LUFS, bed 0.19 (Studio render, 6 clips, libx264).
- QC sheet: out/qc_sheet.jpg (every 3 s). Thumbnail: site/thumb.html → out/SRS_Dwell_Society_Accounts_thumbnail.jpg (मोरे साहेब hand up, padlocked cupboard, गोखले काका; "हिशोब बघायचाय? काय अधिकार?" + "सभासदाचा हक्क · कलम 154B-8"). All videos & thumbnails synced (79_Society_Accounts_2026-12-21).
- Not checked: site/index_safe.html does not exist for this reel (same as groundfloor); safe area kept by positions (nothing important right of x 860 in y 880-1700).

## Next step
User watches once with sound (Studio QC "✓ मी बघितला"); review notes if any → fix → re-render. Posting / push only on the user's word.

## Old next step (before scenes) (new session: "HANDOVER.md vachun pudhe chalu kar")
1. Read research/REEL_NOTES_LESSONS.md, then grep reel_groundfloor_lift/site/scenes.js for its patterns (LOGO const line 3, VOEND/END line 13, caption card word-by-word, badges, संदर्भ pills, CK camera keyframes line 172, CTA, end card). Do not cat whole files.
2. Write site/scenes.js on the storyboard frames: VOEND 75.1, END ≈ 81.3. Every prop at its word time minus 0.12 s (Q() from cues.js), stays for its phrase; calm fade-rise entrances; push-ins 1.0 → 1.12-1.18 only (frames 1, 3, 22). Padlock click on कुलूप 7.0; cupboard open 11.1 (twist) and 54.8 (payoff). No ₹ amount on screen.
3. SFX per look.md §6 (pop_ui, paper_rustle, typing short, chime_magic on "?" and payoff, soft click on padlock; no whoosh / bass).
4. Check frames (tools/sheet.py contact sheet), safe area via site/index_safe.html, then Studio preview for the user's review notes.
5. After review: render, thumbnail (site/thumb.html, look.md §7), Delivery caption from script.md.

## Studio
4546 and 4547 run from other sessions (both serve all SRS reels); the browser pane uses 4547 ("reel-studio-mac" reused).
