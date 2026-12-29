# Script and voice

## Which shape? Choose by the topic
- **Danger and way out** (safety, "what if", how it works): the shape below.
- **Rise and fall** (a company, a dam, a ship, a fort, an invention, a mistake): part "Rise and fall".
- **Count or quiz** (5 facts, right or wrong): hook, items from easy to surprising, a small question again every 3 or 4 items, the best last.

## Four lines before anyone sees the script (every shape)
1. Hook: the exact question the first line puts in the viewer's mind. Cannot write it? Change the hook.
2. Open: by about second 8, the one big thing that comes at the end is named, not answered.
3. Close to life: a situation the viewer knows comes BEFORE the rule or the machine.
4. Paid back: every opened question and the line that answers it. One without answer = write again.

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

## Rise and fall
1. A thing everybody knows, 3 to 6 words, its picture at once. 2. One line they agree with + the big question. 3. Up: it goes well, one number. 4. At the top the same question again, stronger. 5. How it works: the rule, then two numbers or two sides next to each other, then one line "म्हणजे...". 6. Down: the blow. 7. False ending: the obvious reason, then "पण खरी चूक ती नव्हती". 8. The real reason: "X was not the mistake, Y was", and what the viewer does with it. 9. One request, stop.
- Mark each paragraph up or down. Three in the same direction are a flat line: people leave.
- A line that opens again every 2 or 3 paragraphs is an ordinary sentence of the story, true, said calmly. No "wait till the end".
- Two or three numbers in the whole film. No real person or firm blamed without a court paper or official report.

## Text for the voice program
Numbers as words, English words written the way they sound in the language (एस्केप रॅम्प), three dots for a small pause, one empty line between paragraphs, no headings, no numbers in front, no stage directions.

## Voice (tell the user)
- https://elevenlabs.io : Text to Speech, choose a voice that speaks the language well, paste the whole text at once, listen, download MP3. Or their own voice on the phone in a quiet room: also good.
- Publishing or earning with it may need a paid plan: they should read the rules there.
- Whole text in ONE file. Do not speed it up afterwards.
- `reel.py voice FOLDER file.mp3` finds the pauses, cuts the shots, and prints what it heard. Compare every line. Marathi is heard badly sometimes: only the borders matter.

## Words on the screen
At most 5 words, small and white, the key word in `[ ]` yellow, at y 1430. Not the whole sentence of the voice. Big number only where a number is the point. Nothing important above y 250, below y 1650, or right of x 900 below the middle (buttons of the app are there).
