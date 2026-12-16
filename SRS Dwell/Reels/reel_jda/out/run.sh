cd "/d/website projects/Motion Video/motion_videos/SRS Dwell/Reels/reel_jda"
export GPU=1 PYTHONIOENCODING=utf-8
python ../tools/render.py sfx 0 0 out/sfx.json > out/sfx.log 2>&1
ffmpeg -v error -y -i vo_t.wav -ac 1 -ar 44100 -f f32le vo_t.f32
END=90.6 python ../tools/audio.py > out/audio.log 2>&1
python ../tools/render.py video 0 45.3 out/p1.mp4 > out/p1.log 2>&1 &
python ../tools/render.py video 45.3 90.6 out/p2.mp4 > out/p2.log 2>&1
wait
cd out && printf "file p1.mp4\nfile p2.mp4\n" > list.txt && ffmpeg -v error -y -f concat -i list.txt -i mix.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest full.mp4 && ffmpeg -v error -y -i full.mp4 -c:v libx264 -preset slow -b:v 2400k -t 90 -pass 1 -passlogfile x264p -an -f null NUL && ffmpeg -v error -y -i full.mp4 -c:v libx264 -preset slow -b:v 2400k -t 90 -pass 2 -passlogfile x264p -pix_fmt yuv420p -c:a copy -movflags +faststart SRS_Dwell_JDA.mp4 && echo encoded
