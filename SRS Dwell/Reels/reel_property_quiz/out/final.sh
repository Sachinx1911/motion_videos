# final video: 6 clips at the same time, join, encode, add out/mix.m4a. Run in the reel folder (sound first: out/marks.py, make_sound.py, END=84.5 ../tools/audio.py).
mkdir -p out/clips;i=0;: > out/clips/l.txt
for s in 0,14 14,28 28,42 42,56 56,70 70,84.5; do python3 ../tools/render.py clip ${s%,*} ${s#*,} out/clips/c$i.mp4 > out/clips/c$i.log 2>&1 & echo "file 'c$i.mp4'" >> out/clips/l.txt; i=$((i+1)); done; wait
grep -il "pageerr\|console" out/clips/*.log
ffmpeg -v error -y -f concat -safe 0 -i out/clips/l.txt -i out/mix.m4a -map 0:v -map 1:a -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 17 -color_range tv -c:a copy -movflags +faststart -shortest out/SRS_Dwell_property_quiz.mp4
