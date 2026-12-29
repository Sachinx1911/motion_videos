#!/bin/zsh
# strip.sh <folder> <shot> <every> <columns> : contact sheet of a moving shot -> out/s<shot>.jpg
cd "$(dirname $0)/out"; n=$(printf %02d $2); ffmpeg -v error -y -pattern_type glob -i "$1/$n/*.jpg" -vf "select='not(mod(n,$3))',tile=$4x${5:-1}" -fps_mode vfr -frames:v 1 s$n.jpg
