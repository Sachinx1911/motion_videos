# Fable 9 — reference analysis (11 Dec 2026)

Files in this folder: `*_transcript.txt` (segments), `*_words.json` (word timings, faster-whisper large-v3-turbo, CUDA fp16), `*_cuts.txt` (ffmpeg scene > 0.3), `*_contact.jpg` (one sheet per video).

| | Episode 1 (`fable9_just_came_out`) | Episode 2 (`fable9_episode2`) |
|---|---|---|
| Length | 128.9 s (narration ends ~123 s, end card ~124–129 s) | 73.8 s (narration ends ~69.3 s, end card ~70–74 s) |
| Format | 1280x720, 16:9, 24 fps, AAC stereo 44.1 kHz | same |
| Language | English (p = 1.00) | English (p = 1.00) |
| Words / pace | 351 words → ~171 wpm | 178 words → ~155 wpm (more pauses, more dialogue) |
| Shots (scene > 0.3) | 40 cuts → avg shot ~3.1 s | 18 cuts → avg ~4 s (long held shots 6–38 s, then fast cutting 38–71 s) |
| End card | "FABLE 9 \| EPISODE 1" + tiny credit line | "FABLE 9 \| EPISODE 2" |

## What "Fable 9" is
A **fictional short-film series**, not a real product. The premise: "Claude Fable 9 just came out" — an imagined future AI model. Every episode is a sci-fi "what if" told around a chat window labelled "Fable 9" (orange asterisk logo, "Reply to Claude" box). End card says FABLE 9 | EPISODE N on dark red with a crack graphic, so it is built as a numbered series with cliffhangers. It is a creator's fan/spec film about an AI; we must not reuse its name, the Claude UI, the characters (the man, Megan), the story (stop-time Arduino) or its art.

## Hook (first 3 s)
- Ep 1: first line is the hook — "Claude Fable 9 just came out. So you decide to challenge it." Visual: over-the-shoulder at a monitor, cursor moving. Novelty (new AI) + a dare + "you".
- Ep 2: no recap, starts mid-action: "You reach for the mouse, very gently, and you drag the dial down…" — hand on mouse close-up. Continuation hook for people who saw Ep 1.

## Story beats
**Ep 1**
- 0–5 s: new AI, you challenge it, type "I want to stop time. Make it."
- 5–17 s: it thinks 20 min, gives an absurdly small shopping list (Arduino, two wires, glass of tap water), writes code you don't understand (code on screen).
- 17–30 s: you build it in 10 min, a "Start" button appears; "Yeah, right." click.
- 30–48 s: payoff 1 — water boils, face goes heavy, everything red and dark, thoughts slow (extreme close-up of red face).
- 48–55 s: release — "Command stopped. Out of credits." (joke), "You should stop here."
- 55–63 s: escalation — you ask for control; a dial + checkbox "Exclude user" (UI shot).
- 63–80 s: small test — mug falls slowly "like through honey". "It really works."
- 80–101 s: bigger dial — red silent room, fly frozen, you drift up (no gravity), your chair rolls into the wall and breaks it.
- 101–114 s: twist/rule — "To you, a little push. To the room, a thousand km/h." Through the crack: Megan, standing where the debris goes.
- 114–123 s: cliffhanger — you push off the ceiling, reach for the mouse. Cut to end card.

**Ep 2**
- 0–10 s: drag dial near max, room dark red, swim to the kitchen.
- 10–25 s: debris frozen; "maybe move her gently… wait, test first".
- 25–33 s: test fails — "even the softest touch shatters everything." "What do I do?" x2.
- 33–55 s: back to the computer, type "I'm in trouble"; AI replies with numbered options (1. bring time back, Megan dies; 2. stay, she is safe for 55,000 years). "What have I done?"
- 56–69 s: message keeps going — option 3 "hack time… not sure of side effects. Tell me which one." Cliffhanger, end card.

Structure = classic short serial: hook → small test → escalation → rule of the world → stakes (a loved one) → impossible choice → cliffhanger. Each episode ends on an unanswered question.

## Narration
- Second person, present tense: "You type… You click it… You realise…" The viewer is the hero; the on-screen man has no lines except a few inner-voice whispers ("Yeah, right", "This is crazy", "What do I do?").
- Short sentences, 3–8 words, lots of full stops. Calm, low, slightly amused male voice; dry humour ("Out of credits. Thank God.").
- AI's lines are read as quotes ("Claude replies, you're absolutely right to be concerned") — the joke is the AI's polite assistant tone in a disaster.
- Sensory physics detail to make the impossible believable (honey, fly wings, chair at 1000 km/h).

## Visual style
- Stylised 3D "claymation / stop-motion" look (Laika/Aardman-like puppets, felt sweater, wood desk, warm practical lamp). Almost certainly AI-generated video clips (image-to-video), shallow depth of field, slow push-ins.
- Colour: warm amber in normal time → full red/crimson grade when time slows (colour = state of the world). Ep 2 is red throughout.
- Shot grammar: over-the-shoulder monitor shots (UI is the second character), extreme close-ups of face/eyes, hand inserts (mouse, mug, Arduino), wide room shots for physics gags, one top-down floating shot.
- Typography: only on-screen UI text (chat app, code, dial "normal ↔ slow", checkbox) — clean sans, cream background, orange accent button. **No burnt-in captions/subtitles.** Title card: wide-tracked caps, thin red divider.
- Transitions: straight cuts only; one dip to black for the end card. Pace speeds up at the climax (Ep 2: cuts every 1–2 s from 38 s).

## Sound
- Mean loudness ~-19.5 dB, peaks ~-1.5 dB on both. Narration on top, low ambient score/drone under it; room tone drops to near-silence in the "slow time" world; designed SFX for hits (water boil, wall breaking, debris). Music swells into the end card.

## Why it works
1. "You" + a new AI = instant self-insertion and curiosity.
2. Simple rule of the world shown by a small test before the big consequence.
3. Humour of a polite chatbot inside a catastrophe.
4. Colour carries the story (amber vs red) — understandable even muted.
5. Emotional stake (Megan) arrives late; cliffhanger + "Episode N" makes people wait for the next.
6. Short: 1–2 min, ~25–40 shots, one location.

---

# Plan for our own version (needs your OK, सर — nothing built yet)

**Fit:** best for **Asli Tasveer (Hindi, 16:9)** — same aspect ratio, story/serial format, already set up with Studio `--size 1920x1080`. SRS Dwell (Marathi real estate, vertical reels) only works as a lighter variant: a second-person "तुम्ही…" mini-story about a flat purchase in 9:16.

**Our original concept (not Fable 9):** a Hindi second-person mini-series around our own fictional gadget/app, e.g. "**Agar…**" / "Ek Button" — each episode a what-if with a rule, a test, an escalation and a cliffhanger. Topic ideas:
- Ek app jo aapke kharche ka "asli hisaab" 10 saal aage dikhata hai (ties to Asli Tasveer's money niche).
- Ek remote jisse aap kisi bhi cheez ka asli daam dekh sakte ho (chai, petrol, flat) — finance twist.
- Ek mirror jo bataata hai ye ghar 20 saal baad kaisa dikhega (real-estate angle; Marathi version for SRS Dwell).
- Ek notification: "Aapke account mein ₹1 crore aaye hain — par sirf 24 ghante ke liye."

**How with our tools:**
- Engine (HTML/JS, Studio 1920x1080): our own chat/app UI screens, dials, numbers, typing effect, end card "SERIES | EPISODE 1", colour-state grade — this part is fully ours and cheap.
- Character/room shots: AI images in our own clay/stop-motion style (our own character, room, palette) with slow push-ins/parallax in the engine; optional short AI image-to-video clips (Higgsfield is connected but costs credits) for 4–6 key moments only.
- Audio: ElevenLabs Hindi voice, calm narrator, ~150–165 wpm; ambient drone + SFX; colour/sound drop for "special state" scenes. No burnt-in subtitles (or optional small ones for Instagram).
- Length: Ep 1 ~90–120 s, ~30 shots.

**Needed from you, सर:**
1. Which channel: Asli Tasveer (Hindi 16:9) or SRS Dwell (Marathi)?
2. Pick a concept/topic (from above or your own).
3. Visual route: AI images + engine motion only (cheaper), or also AI video clips for key shots (credits)?
4. After script approval: ElevenLabs voice recording (voice name) and the generated images (or permission to generate them).
