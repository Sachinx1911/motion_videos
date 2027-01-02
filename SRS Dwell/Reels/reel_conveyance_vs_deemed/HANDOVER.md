# reel_conveyance_vs_deemed (topic t0212x) - planning handover, 2 Jan 2027
User decision: reel on the DIFFERENCE between conveyance and deemed conveyance (not only "builder conveyance करत नाही").
Done: topic picked, first web research. Script approved and recorded (script.md); its fact table replaces the draft comparison below.

## Working title / hook (draft, not approved)
- Title: Conveyance आणि Deemed Conveyance मध्ये फरक काय?
- Hook idea: two societies, same age, same problem (land still in the builder's name). One builder signs, the other refuses. Both can end up with the land.
- One lesson: conveyance = builder signs; deemed conveyance = builder does not sign, so the society gets it through the Competent Authority (DDR).

## Comparison (draft; K = from general knowledge, S = seen in a search summary; verify ALL before the script)
| | Conveyance | Deemed conveyance |
|---|---|---|
| Who moves it | builder executes the deed (K) | society applies to DDR, the Competent Authority, MOFA s.11(3) (S) |
| When | MOFA rule 9: 4 months after society registration; RERA s.17: 3 months after OC (K, NOT confirmed by search) | when the builder does not do it in time (S) |
| Document | conveyance deed, registered (K) | DDR order + certificate of unilateral deemed conveyance, then registration (K) |
| Form | - | Form 7 / VII (S, 2014 news) |
| Time | - | 6 months (K, not confirmed); 2023 GR: 30 days for self-redevelopment (S) |
| Result | land in the society's name | same |

## Must check in primary sources
1. MOFA (Amendment and Validation) Act, 2025, new s.11A: deemed conveyance also for RERA projects. Is it in force, from which date, what period after OC. https://prsindia.org/files/bills_acts/bills_states/maharashtra/2025/Bill108of2025MH.pdf and the JSA Feb 2026 note https://www.jsalaw.com/wp-content/uploads/2026/02/JSA-Prism-Real-Estate-February-2026-MOFA-Amendment.Final_.pdf
2. Time limits above, document list, whether OC is needed, current portal (PRATYAY MahaBhumi since 26 May 2025, per search).
3. Navi Mumbai / CIDCO: land is LEASEHOLD. Deemed conveyance gives the society the lease rights, it does not make the plot freehold (CIDCO official, DNA 2014). Say this right, the audience is Navi Mumbai. https://www.dnaindia.com/mumbai/report-cidco-starts-deemed-conveyance-process-in-navi-mumbai-2010629/amp
4. Redevelopment link: what the 30 Sep 2026 GR says (research/gr_30sep2026_redev.txt). Do not claim "no conveyance = no redevelopment" unless a source says so.

## Rules to remember
A vs B layout: A on top, B below, same size and spot. One lesson, no list of terms. No purple. No legal advice; end card "माहितीसाठी, कायदेशीर सल्ला नाही".

## Voice (done 2 Jan 2027)
vo.mp3 = Bunty, 71.8 s; after trim.py 64.35 s, 150 words, 2.33 words/s: no speed change. cue_words.json + transcript.txt are on the TRIMMED voice.
whisper_win.py skipped 28-55 s on this voice, so the words come from whisper_chunks.py (GPU, short chunks; run it inside this folder). vo_t.wav / vo_t.f32 may be missing on another computer: run ../tools/trim.py again.

## Look (2 Jan 2027)
site/cues.js made (150 words, 2 interpolated). Look "जमिनीची दोरी" + storyboard in look.md, frames in out/look_preview.jpg, art in site/art.js (own world) + site/people.js (shared people).

## Animation (2 Jan 2027, look approved "Look OK, बनव")
- site/scenes.js: one SVG redrawn from t; scene list SC = two, conv, months, refuse, office, order, cidco, phone, then endc. Length 67.6 s (voice 64.4 s + end card). All 150 script words are in the captions.
- Checked: frames of every beat, text overlap + safe area every 0.1 s (`python out/check.py 0 17` in parts; what it still lists is hidden behind masks, the phone header or the follow button), 49-61 fps in the browser, out/mix.m4a = -14.9 LUFS. Nobody has listened to the mix.
- RERA (3 months) is the top card and MOFA (4) the bottom one, because the voice says तीन first.
- End card also says "फ्रीहोल्डसाठी सिडकोची वेगळी योजना आहे".
- Helpers in out/: sheet.py, check.py, clips_json.py, speed.py, final.sh (render).

## Render (2 Jan 2027, "Render कर")
out/SRS_Dwell_conveyance_vs_deemed.mp4: 67.6 s, 1080x1920, 30 fps, -14.9 LUFS, peak -0.6 dBFS. Frames checked. Re-render: `bash out/final.sh` (about 2 min).
Instagram caption, YouTube title / description / tags: script.md (drafts, not approved yet). Freehold scheme: web sources disagree on fee and forms, so no figure is given; re-check on the posting day.

## Thumbnail (2 Jan 2027)
User chose idea 4 "तुमची जमीन कोणाच्या हातात?" ("4 number final") -> out/SRS_Dwell_Conveyance_vs_Deemed_thumbnail.jpg (`python out/thumb.py`). Video + thumbnail synced to All videos & thumbnails.

## Next step
Video and post texts approved by the user ("OK, push कर", 2 Jan 2027); pushed to GitHub. Before posting: re-check the CIDCO freehold scheme. Post only on the user's word.
