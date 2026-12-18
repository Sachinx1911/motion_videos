# Studio note replies (reel_samay_pay/.review/notes.json)

- #1 @8.47 s: Calendar circle was not on a real date. Replaced with a real calendar clip (C01) that circles 31.
- #2 @10.18 s: Phone shots should be video. The phone UI now plays inside real phone video clips.
- #3 @13.38 s: Cracked phone screen. Replaced with the new phone clip B01.
- #4 @14.83 s: Make a Flow video here. Done, the Flow video is in.
- #5 @31.48 s: Video for this shot. Now uses the B02 clip.

## Commands (not run yet)

review.py is NOT in this project. It is at `motion_videos/SRS Dwell/Reels/tools/review.py`.
`fix` sets `status: "fixed"` and `reply` for that id in `<reel>/.review/notes.json`.
The second argument is the reel folder. Run these from `D:\website projects\Motion Video\fable 9\reel_samay_pay`:

```
python "../../motion_videos/SRS Dwell/Reels/tools/review.py" fix . 1 "Calendar circle was not on a real date. Replaced with a real calendar clip (C01) that circles 31."
python "../../motion_videos/SRS Dwell/Reels/tools/review.py" fix . 2 "Phone shots should be video. The phone UI now plays inside real phone video clips."
python "../../motion_videos/SRS Dwell/Reels/tools/review.py" fix . 3 "Cracked phone screen. Replaced with the new phone clip B01."
python "../../motion_videos/SRS Dwell/Reels/tools/review.py" fix . 4 "Make a Flow video here. Done, the Flow video is in."
python "../../motion_videos/SRS Dwell/Reels/tools/review.py" fix . 5 "Video for this shot. Now uses the B02 clip."
```
