# Frames + captions + music into the video.  bash finish.sh
ffmpeg -v error -y -framerate 30 -start_number 1 -i out/final/f_%04d.jpg -i music.wav -vf "subtitles=caps.ass:fontsdir=../fonts,format=yuv420p" -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:v h264_nvenc -preset p7 -rc vbr -cq 19 -b:v 0 -c:a aac -b:a 192k -movflags +faststart -shortest out/Chimni_test.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 out/Chimni_test.mp4
