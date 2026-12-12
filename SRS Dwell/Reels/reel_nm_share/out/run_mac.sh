cd "$(dirname "$0")/.."
export PYTHONIOENCODING=utf-8
python3 ../tools/render.py sfx 0 0 out/sfx.json > out/sfx.log 2>&1
END=94.6 python3 ../tools/audio.py > out/audio.log 2>&1
python3 ../tools/render.py video 0 47.4 out/p1.mp4 > out/p1.log 2>&1 &
python3 ../tools/render.py video 47.4 94.6 out/p2.mp4 > out/p2.log 2>&1
wait
cd out && printf "file p1.mp4\nfile p2.mp4\n" > list.txt && ffmpeg -v error -y -f concat -i list.txt -i mix.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest full.mp4 && ffmpeg -v error -y -i full.mp4 -c:v libx264 -preset slow -b:v 2400k -pass 1 -passlogfile x264p -an -f null /dev/null && ffmpeg -v error -y -i full.mp4 -c:v libx264 -preset slow -b:v 2400k -pass 2 -passlogfile x264p -pix_fmt yuv420p -c:a copy -movflags +faststart SRS_Dwell_nm_share_new.mp4 && echo encoded
