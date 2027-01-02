# final video: 4 clips at a time, join, encode, add out/mix.m4a. Run in the reel folder.
set -e
PY=python; $PY ../tools/render.py sfx 0 0 out/sfx.json; END=67.6 FXG=0.24 DUCK=0.4 $PY ../tools/audio.py
mkdir -p out/clips; i=0; : > out/clips/l.txt
for s in 0,17 17,34 34,51 51,67.6; do $PY ../tools/render.py clip ${s%,*} ${s#*,} out/clips/c$i.mp4 > out/clips/c$i.log 2>&1 & echo "file 'c$i.mp4'" >> out/clips/l.txt; i=$((i+1)); done; wait
grep -il "pageerr\|console" out/clips/*.log || true
ffmpeg -v error -y -f concat -safe 0 -i out/clips/l.txt -i out/mix.m4a -map 0:v -map 1:a -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 17 -color_range tv -c:a copy -movflags +faststart -shortest out/SRS_Dwell_conveyance_vs_deemed.mp4
ls -la out/*.mp4
