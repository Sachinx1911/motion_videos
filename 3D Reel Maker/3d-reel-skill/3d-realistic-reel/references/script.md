# Script and voice

## Shape (45 to 65 s, 8 to 14 paragraphs, one paragraph = one shot of 2.5 to 7 s)
1. **Hook, first 3 s**: the danger or question as a sentence people say themselves. "घाटात उतरताना ट्रकचे ब्रेक अचानक फेल झाले, तर?"
2. It gets worse (2 or 3 shots): show it, give one number.
3. Why it happens: one cause, one sentence.
4. The open question: "आता थांबवायचं कसं?" A tiny silence before the answer.
5. The answer, first seen, then named.
6. How it works (3 or 4 shots): one idea a shot. One surprise ("टोकदार नाही, गोल दगड"). One number the viewer can remember.
7. Safe ending, then the use for the viewer.
8. A question for the comments that everyone can answer.

- 12 to 20 words a paragraph at most. Spoken language, not book language. Short sentences.
- Every "it", "this" must be clear without the picture. No list of facts: each paragraph makes the next one necessary.
- Fact table before writing: claim, number, source 1, source 2. Own calculation is allowed: show it as "अंदाजे".
- Read it aloud in your head: about 2.3 words a second in Marathi and Hindi.

## Text for the voice program
Numbers as words, English words written the way they sound in the language (एस्केप रॅम्प), three dots for a small pause, one empty line between paragraphs, no headings, no numbers in front, no stage directions.

## Voice (tell the user)
- https://elevenlabs.io : Text to Speech, choose a voice that speaks the language well, paste the whole text at once, listen, download MP3. Or their own voice on the phone in a quiet room: also good.
- Publishing or earning with it may need a paid plan: they should read the rules there.
- Whole text in ONE file. Do not speed it up afterwards.
- `reel.py voice FOLDER file.mp3` finds the pauses, cuts the shots, and prints what it heard. Compare every line. Marathi is heard badly sometimes: only the borders matter.

## Words on the screen
At most 5 words, small and white, the key word in `[ ]` yellow, at y 1430. Not the whole sentence of the voice. Big number only where a number is the point. Nothing important above y 250, below y 1650, or right of x 900 below the middle (buttons of the app are there).
