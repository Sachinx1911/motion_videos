#!/bin/bash
# usage: proc.sh NAME  -> vframes + contact sheet + watermark crop
cd "/d/website projects/Motion Video/fable 9/reel_samay_pay"
n=$1
python tools/vframes.py $n
ffmpeg -v error -y -i raw_video/$n.mp4 -vf "fps=8,scale=240:-1,tile=8x8" -frames:v 1 out/cs/$n.jpg
ffmpeg -v error -y -ss 1 -i raw_video/$n.mp4 -vf "crop=300:160:1620:920" -frames:v 1 out/cs/${n}_wm_raw.png
ffmpeg -v error -y -i site/a/v/$n/0025.jpg -vf "crop=300:160:1620:920" -frames:v 1 out/cs/${n}_wm_fix.png
