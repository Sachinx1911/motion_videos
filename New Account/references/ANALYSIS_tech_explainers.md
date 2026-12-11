# Reference analysis - tech explainer "Server kisi ko bataya hi nahi..." (bots scan), 11 Dec 2026

Scope (user, 11 Dec 2026): only this one video for now. The second reference (trading agents, "comment GATES") is copied to `ref_trading_agents.mp4` with contact sheets `sheet_agents_1-2.jpg` and a Whisper transcript in `work_trading_agents/`, but it is NOT analysed here; the user will say when.
Account: not decided yet (asked). Files sit in `New Account/references/` until the user answers.

Files: `ref_bots_scan.mp4` (not in git), `sheet_bots_1.jpg`, `sheet_bots_2.jpg` (one frame every 2.5 s), `transcript_bots_scan.txt` (the user's own clean script, word for word), `words_bots_scan.json` (Whisper word timings; the text is garbled at 20-37 s and 85-95 s, so use it for timing only).

## 0. Facts
| | |
|---|---|
| Duration | 113.0 s |
| Frame | 1080x1920 (9:16), 60 fps, H.264 3.9 Mbps |
| Audio | AAC stereo 48 kHz, -14.1 LUFS, range 2.0 LU, peak -0.7 dB |
| Words | 319 in 111.9 s = 2.85 words/s, 32 sentences, about 10 words per sentence |
| Language | Hindi grammar + English technical nouns (server, bots, port, certificate, brute force) |

This is a real reel (9:16, under 2 min), unlike the Hisab Kaisa references (16:9, 5 min).

## 1. Script anatomy

### Beat list (times from the voice)
| # | Time | Beat | Line (short) | On screen |
|---|---|---|---|---|
| 1 | 0.0-5.0 | Hook: paradox as a command | "Ek brand new server online karo, kisi ko mat batao. Phir bhi bots use dhoondh lete hain." | Isometric server, tags BRAND NEW, ONLINE, then a lock tag TELL NO ONE |
| 2 | 5.1-14.6 | Proof with 2 numbers | Trap servers found in 4 minutes; 80% hacked in 24 hours | Stopwatch 0:00 -> 4:00 turns red, PORT 22 SSH tag, auth.log line; then grid of 16 servers turning red, big red 80%, 24 h clock |
| 3 | 14.7-20.5 | The question (main open loop) | "Jis server ka address aapne kisi ko diya hi nahi, bots us tak pahunche kaise?" | Big red dotted question mark over the server, empty "Announcements: 0 posts" card |
| 4 | 20.6-38.6 | Answer 1: the address space is small | 4.3 billion IPv4 addresses; ZMap under 45 min; 10 Gbit about 5 min; "naam nahi, bas address chahiye" | Odometer counts up to 4 294 967 296; diamond "map" of dots with one pin 203.0.113.42; terminal `zmap -p 22`; red sweep crosses the map; scan timer 38:22 -> 44:59, then 05:00; domain pill stamped NOT NEEDED |
| 5 | 38.7-45.2 | "Aur suno" bonus fact | A closed port still answers with a reset = someone is alive here | Close-up on the port row, tag PORT 3306 CLOSED "closed, but it still answers", RST line in the result table |
| 6 | 45.3-58.0 | Answer 2: the certificate log | Every new HTTPS certificate goes to a public log; crt.sh; bots read it live, probe in minutes | Whole frame flips to WHITE: browser, certificate card with green tick, "Certificate Transparency log" list, crt.sh search, the new row turns red with TARGET tag and bot cursors |
| 7 | 58.0-62.0 | Bridge (second loop) | "Ab target mil gaya. Bots ko chahiye kuch aisa jo seedha paisa bane." | White: server + three doors labelled SSH :22, Docker API :2375, Website /.env |
| 8 | 62.1-68.3 | Attack 1 | SSH brute force: root, admin, ubuntu, non-stop | Back to dark red: login box "admin" DENIED, attempts counter 2 -> 786, auth.log filling with "Invalid user" |
| 9 | 68.4-75.9 | Attack 2 | Open Docker API on 2375, no password -> crypto miner | Big 2375 card "EXPOSED TO THE INTERNET / NO PASSWORD", cube with a pickaxe, CPU bar 100% |
| 10 | 76.0-84.0 | Attack 3 | One of the first requests is `/.env`, the file with passwords and API keys | access.log `GET /.env`, folder tree, .env opens: DB_PASSWORD, API_KEY, "copying to the bot" |
| 11 | 84.1-97.6 | Fix (4 actions) | Only needed ports; allow SSH then UFW on with default deny; SSH keys only; .env outside the public folder | Palette turns blue-green: `sudo ufw ...` typed line by line, port row goes green/shut, UFW shield; password struck with NEVER, key card ed25519; folder tree with .env moved out |
| 12 | 97.7-103.0 | "Lekin dhyaan rahe" caveat | Docker-published ports bypass UFW completely | Warning triangle, `docker run -p 8080:80`, a red line going around the shield |
| 13 | 103.1-107.0 | Payoff line (closes the hook) | "Agla scan sunega sirf sannata." | Scan result grid, all cells dark, checks: ufw default deny, ssh keys only, .env private; "dropped - no answer" |
| 14 | 107.1-111.9 | CTA: send to a friend | "Ye video us dost ko bhejo jisne abhi abhi apna pehla app deploy kiya hai." | Mock share sheet: 4 contact circles, cursor picks one, Send -> Sent |

Share of time: hook + proof + question 18% (0-20 s), how they find you 33% (20-58 s), what they do 23% (58-84 s), fix + caveat 17% (84-103 s), payoff + CTA 8%.

### Why the hook works
- It is an instruction that contains its own contradiction: do X in secret, and you are still found. The viewer who has ever rented a VPS sees themselves in the first 3 seconds.
- No greeting, no channel name, no "aaj hum". First word is the scene.
- The proof comes at once and has two hard numbers on different scales (4 minutes, 80% in 24 hours), each with its own picture.
- The question at 14.7 s restates the paradox in the viewer's words and is answered only from 20.6 s. It keeps people past the 3-second and the 15-second marks.

### Open loops
1. 14.7 s "pahunche kaise?" -> closed in two parts (38 s and 58 s).
2. 58 s "kuch aisa jo seedha paisa bane" -> closed by the three attacks (62-84 s).
3. Implied from second 1: "so what do I do?" -> fix at 84 s.
4. 97.7 s "Lekin dhyaan rahe" re-opens attention just when the viewer thinks the video is over.
The last content line ("sunega sirf sannata") answers the first line (bots find it): the script is a closed circle.

### How technical terms are handled
- The English term is kept as it is, the explanation is in plain Hindi and comes as a consequence, not a definition: "reset ka matlab yahan koi zinda hai", ".env - wahi file jisme aapke passwords aur API keys rehte hain", "ZMap jaisa free scanner".
- One term per sentence. Never two new terms together.
- Every number has a comparison or scale next to it: "bots ke liye ye chhoti si list hai", "45 minutes se kam", "sirf 4 minutes".
- Things have human verbs: the scanner "knocks", the port "does not stay quiet", the scan "hears silence".
- Signposts carry the structure and are said aloud: "Sawaal ye hai", "Seedhi baat", "Aur suno", "Phir aata hai", "Ab target mil gaya", "Pehla / Doosra / Teesra", "Fix simple hai", "Lekin dhyaan rahe".
- Sentences are 5-12 words; the longest is the question. Numbers come in threes (3 attacks) and the fix in short imperatives.

### Ending and CTA
No "like, share, subscribe", no logo card, no comment keyword. One CTA only: send it to a named kind of friend ("who just deployed their first app"). Sends are the signal Instagram weighs most for reach, and the mock share sheet shows the action being done. The video ends on the word "kiya hai", 1 s before the file ends.

## 2. Visual method
- Kind: 100% designed motion graphics. No talking head, no real screen recording, no stock or camera footage, no visible AI-video clips. Terminals, browser, logs and share sheet are all drawn UI mock-ups. Very probably built in code (HTML/React-style video, e.g. Remotion or similar) or After Effects: crisp vector UI, monospace text typed character by character, 60 fps, everything on a grid. I cannot tell which tool from the file.
- The server is an isometric dark 3D-looking box with a lit port row (22, 80, 443, 2375, 3306, 6379) and an IP plate. It is the hero object in about 60% of shots and is reused from 6-7 angles (far, close on ports, with shield). It may be a 3D render or an image; ours would be an image or a Blender render.
- Layout: content lives in the top 60-65% of the frame; the bottom third stays empty and dark (Instagram caption/buttons area). Caption line at about 4% from the top, object in the middle, terminal or card below it.
- Colour world as meaning: near-black navy with a faint grid floor and light beams = neutral; red/pink glow = bots, attack, danger; teal-green = alive/online/OK; WHITE full-frame section (45-62 s) = the "public" world of certificates and logs; blue-green with a shield = the fix; amber = warning (closed port tag, Docker caveat). The viewer always knows which chapter they are in from colour alone.
- Type: captions in a geometric rounded sans (looks like Poppins: light weight for the phrase, bold for the current word), white on dark, dark grey on white. All UI text in a monospace font. Numbers in a monospace/LED style (stopwatch, odometer, scan timer). Captions are Roman-script Hinglish, 2-4 words at a time, top-centre, the spoken word turns bold and the previous phrase blurs out. No Devanagari anywhere.
- How numbers appear: never as plain text. 4 minutes = a stopwatch running to 4:00; 80% = a grid of servers turning red plus a big red 80%; 4.3 billion = an odometer rolling to 4 294 967 296; 45 min / 5 min = a scan timer beside a red sweep; brute force = an attempts counter 2 -> 786.
- How diagrams appear: one idea per shot, built in the order of the sentence (object -> tag -> line -> result). Recurring pieces: tag with a thin leader line, corner brackets (target frame), terminal window with three dots, list rows that highlight, a stamp (NOT NEEDED, NEVER, EXPOSED).
- Honesty details: tiny grey source lines under the numbers ("Source: Unit 42 - 320 honeypots", "Source: ZMap - USENIX Security 2013", "WOOT 2014"), a small "illustration" label on invented screens, and only documentation addresses (203.0.113.42, 198.51.100.x, example.com). Worth copying exactly.
- Rhythm: scene detection (ffmpeg, threshold 0.12) finds only 2 hard cuts, both at the dark <-> white flips (45.3 s and 62.8 s). Everything else is continuous camera moves and morphs on the same stage: push-in on the server, pan down to the port row, elements fade/blur in. A new visual event every 1.5-3 s; about 14 scenes of 5-10 s each (one per beat), so the picture never sits still but never hard-cuts.
- No logo, no watermark, no face, no end card.

## 3. Sound (measured, not heard)
I cannot hear the audio; this is from measurements and the spectrogram (`work_bots_scan/spec.png`).
- -14.1 LUFS integrated, loudness range 2.0 LU, peak -0.7 dB: a tightly compressed voice-led mix at streaming level.
- Not one gap longer than 0.35 s below -35 dB in 113 s: the voice has no real pauses and/or a bed fills every gap. At 2.85 words/s this is fast, with breaths removed.
- One narrator. Whether it is a human or an AI voice, male or female, I cannot say.
- Music bed and effects: likely (typing ticks, whoosh on the colour flips, a hit on 80% and on stamps would fit the picture) but not confirmed by me. Someone has to listen once and note them before we copy the sound.

## 4. Fact check of the script
| # | Claim in the video | What the source says | Verdict |
|---|---|---|---|
| 1 | 80% of trap servers hacked within 24 hours | Palo Alto Unit 42, "Observing Attacks Against Hundreds of Exposed Services in Public Clouds" (Nov 2021): 80% of 320 honeypots compromised within 24 hours, all within a week | True, but the 320 were SSH, Samba, Postgres and RDP (80 each), not only SSH as the line suggests |
| 2 | Bots caught exposed-SSH traps in "just 4 minutes" | The Unit 42 article says honeypots were found and compromised "in minutes" and gives 30 seconds for one Postgres case; press coverage of the same study gives a mean first compromise for SSH of 184 minutes | Not found. "4 minutes" is not in the source I could read. Do not reuse this number |
| 3 | About 4.3 billion IPv4 addresses | 2^32 = 4,294,967,296 | True as arithmetic; the publicly routable part is smaller (about 3.7 billion) |
| 4 | ZMap knocks on every address in under 45 minutes | Durumeric, Wustrow, Halderman, "ZMap: Fast Internet-wide Scanning and Its Security Applications", USENIX Security 2013: full IPv4 scan of one port from one machine in under 45 minutes on gigabit Ethernet | True (for one port, on a 1 Gbit/s link) |
| 5 | About 5 minutes on a 10 gigabit link | Adrian, Durumeric, Singh, Halderman, "Zippier ZMap: Internet-Wide Scanning at 10 Gbps", WOOT 2014: 4 min 29 s measured | True |
| 6 | A closed port still sends a reset | TCP standard (RFC 9293): a SYN to a port with no listener is answered with RST | True for a host with no firewall; a firewall set to drop gives no answer (which is the video's ending) |
| 7 | Every new HTTPS certificate goes to a public log, searchable on crt.sh | Certificate Transparency: browsers (Chrome since 2018, Apple) only trust publicly issued certificates that are logged; crt.sh is a public search over those logs | True for publicly trusted certificates (not for private/internal CAs) |
| 8 | Bots read the log live and probe new domains in minutes | Scheitle et al., "The Rise of Certificate Transparency and Its Implications on the Internet Ecosystem", IMC 2018: secret honeypot subdomains got their first DNS lookups 73 s to 3 min after logging; HTTP(S) visits after about an hour | Mostly true: first lookups in minutes, actual connections later |
| 9 | SSH brute force with root, admin, ubuntu | Common knowledge in honeypot reports | Plausible; not checked against a named source in this session |
| 10 | Open Docker API on 2375 with no password lets anyone run a crypto miner | Known and widely reported | Not checked in this session: my web search on this point was blocked by the model's safety filter. Verify by hand (Docker's own "protect the daemon socket" docs) before any script uses it |
| 11 | `/.env` is among the first requests to a new website | Widely reported | Not checked in this session (same blocked search) |
| 12 | Allow SSH first, then enable UFW with default deny; keys only | Standard Ubuntu/UFW practice; allowing SSH first prevents locking yourself out | True |
| 13 | Docker-published ports bypass UFW completely | Docker docs, "Packet filtering and firewalls": published-port traffic "gets diverted before it goes through the ufw firewall settings" | True |

Lesson for us: the reference is mostly right, but its strongest hook number (4 minutes) is the weakest fact, and "80% of SSH traps" blurs a mixed sample. Our scripts must pass the fact table before voice, with the exact scope of each number.

## 5. Template (reusable beat list, 90-115 s reel)
| # | Beat | Target | Rule |
|---|---|---|---|
| 1 | Paradox hook as a command | 0-5 s | "Do X secretly. Still Y happens." Hero object on frame 1 |
| 2 | Proof | 5-14 s | 2 numbers from one named study, each as a device (timer, grid) |
| 3 | The question | 14-20 s | Restate the paradox as "kaise?" |
| 4 | Mechanism 1 | 20-38 s | The big-number answer; one tool named; scale comparison |
| 5 | "Aur suno" bonus | 38-45 s | One small surprising fact, close-up |
| 6 | Mechanism 2 | 45-58 s | Change of world (colour flip) |
| 7 | Bridge | 58-62 s | "Ab ... mil gaya", motive in one line, a 3-way picture |
| 8-10 | Three consequences | 62-84 s | Pehla / Doosra / Teesra, 6-8 s each, one screen each |
| 11 | Fix | 84-97 s | 3-4 imperatives, colour turns calm |
| 12 | Caveat | 97-103 s | "Lekin dhyaan rahe", one trap inside the fix |
| 13 | Payoff line | 103-107 s | Answers line 1 |
| 14 | Send-to-a-friend CTA | 107-112 s | Name the exact friend; show the share sheet |
About 320 words at 2.8 words/s. For Marathi the same skeleton works; we would aim nearer 2.4-2.6 words/s (about 270-290 words) unless the user wants this speed.

## 6. How we would make it with our tools
Engine (`SRS Dwell/Reels/engine`, HTML/JS, rendered by `tools/render.py`) can do, voice-synced by cue table:
- Terminal windows with typed commands and scrolling logs, login box, counters, stopwatch, odometer, scan timer.
- The dot-map with a pin and a red sweep, list/table rows that highlight, tags with leader lines, stamps, corner brackets.
- Browser, certificate card, log list, folder tree, share sheet: all are HTML mock-ups.
- Word-by-word top captions from `cue_words.json` (bold current word). This is new for our engine but simple; check whether an existing caption helper can be reused before writing one.
- Colour chapters (dark navy / red / white / blue-green) through theme variables; 60 fps render if render.py allows it (to check, our reels are 30 fps).

Needs images (flow-mcp `flow_agent_images`, free): the isometric server in 5-6 fixed angles and states (neutral, red alarm, with shield, port close-up, mining cube), no text in the image; port numbers, IP plate and lights are drawn on top in HTML. Risk: the same server must look identical across angles; one reference image plus "same object" prompts, or a simple Blender model (we have Blender work in other reels) which gives exact consistency and real camera moves.

Screen recordings: not needed. The reference uses none, and drawn terminals are safer (no real IPs or hostnames on screen).

Video generation: not needed. If the user wants the server to rotate in real 3D and Blender is not used, that would cost Flow credits; ask first.

What we cannot match, honestly:
- The continuous 3D camera drift around one server through the whole video. With images we get push-ins and parallax, not a true orbit. With Blender we get close, at more work per video.
- The level of UI micro-detail (every log line different, glow, blur transitions) takes time; the first video will be slower to build than a normal reel, later ones reuse the kit.
- The sound: I cannot hear the reference, so matching its music and effects needs the user's ears and a pick from our `sfx/` library.
- I cannot say which voice it is; ours will be the user's ElevenLabs voice.
- Do not copy: the exact server design, the layouts frame for frame, or the script wording. We take the structure and the devices.

## 7. Five topic ideas in this format (explain + defend, no attack steps)
1. Public Wi-Fi: "Cafe ke free Wi-Fi se bas ek baar login karo. Kisi ko password mat batao. Phir bhi koi aapka naam jaan sakta hai." -> what the network owner and others on it can and cannot see with HTTPS, fake hotspot names, fix: mobile hotspot, HTTPS only, forget the network.
2. Leaked password: "Aapka password aapne kabhi kisi ko nahi diya. Phir bhi wo ek list mein bik raha hai." -> how one hacked website's list gets tried on every other site, fix: a different password per site, a password manager, two-step login.
3. OTP scam: "OTP sirf aapke phone par aata hai. Phir bhi thag use aapse hi nikalwa leta hai." -> the script of the call, why the bank never asks, SIM-swap warning signs, fix: never read out an OTP, port-out lock, bank alerts.
4. Home Wi-Fi router and cameras: "Naya router lagaya, password wahi chhoda jo dabbe par likha tha. Do din mein koi aur usme baitha hai." -> default passwords are public, the same internet-wide scans find cameras and routers, fix: change the admin password, update, turn off remote access.
5. Phone number leak: "Naya SIM liya, number kisi ko nahi diya. Pehle hi din loan wale ka call aa gaya." -> recycled numbers, app permissions, data brokers, fix: DND registration, permission review, caller ID caution. (Needs careful fact-checking with TRAI sources before a script.)
Each needs its own fact table with named sources before a voice is recorded.

## 8. Open questions for the user
- Which account is this format for: New Account (Asli Tasveer), or a third page? Tech security does not fit "follow the money"; a third page would get its own top folder.
- Language: Marathi, or Hinglish like the reference?
- Remake this same topic (with the 4-minute number corrected), or a new topic from the list?
