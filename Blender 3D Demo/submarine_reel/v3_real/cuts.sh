#!/bin/zsh
# cuts.sh [folder] : last picture of every shot next to the first of the next one -> out/cuts.jpg
cd "$(dirname $0)/out"; F=${1:-pv}; : > cuts.txt
for i in {1..14}; do a=$(printf %02d $i); b=$(printf %02d $((i+1))); echo "file '$F/$a/$(ls $F/$a | tail -1)'" >> cuts.txt; echo "file '$F/$b/0001.jpg'" >> cuts.txt; done
ffmpeg -v error -y -f concat -safe 0 -i cuts.txt -vf "scale=200:-1,tile=10x3" -frames:v 1 cuts.jpg
