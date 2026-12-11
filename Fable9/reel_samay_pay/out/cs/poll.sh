#!/bin/bash
P="/d/website projects/Motion Video/fable 9/reel_samay_pay"; SRC="/c/Users/Sachin Laptop/flow-mcp-out/samay_pay_rest2"; A4="/c/Users/Sachin Laptop/flow-mcp-out/samay_pay_a04v2/scene-01.mp4"
cd "$P"; START=$(cat out/cs/start)
map(){ case $1 in 0[1-9]|1[01]) printf "A%02d" $((10#$1+5));; 20) echo C01;; *) echo "";; esac; }
stable(){ s1=$(stat -c %s "$1"); sleep 5; s2=$(stat -c %s "$1"); [ "$s1" = "$s2" ] && [ "$s1" -gt 10000 ]; }
while true; do
  got=0
  for i in 01 02 03 04 05 06 07 08 09 10 11; do
    f="$SRC/scene-$i.mp4"; n=$(map $i); [ -f "$f" ] || continue; [ -f "out/cs/done_$n" ] && continue
    stable "$f" || continue
    cp "$f" raw_video/$n.mp4 && bash out/cs/proc.sh $n && touch out/cs/done_$n && echo "PROCESSED scene-$i -> $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 raw_video/$n.mp4)s" && got=1
  done
  if false && [ ! -f out/cs/done_A04v2 ] && stable "$A4"; then
    cp raw_video/A04.mp4 out/cs/A04_v1.mp4; cp "$A4" raw_video/A04.mp4 && bash out/cs/proc.sh A04 && touch out/cs/done_A04v2 && echo "PROCESSED A04v2 $(ffprobe -v error -show_entries format=duration -of csv=p=0 raw_video/A04.mp4)s" && got=1
  fi
  [ $got = 1 ] && exit 0
  [ -f out/cs/done_A16 ] && { echo ALLDONE; exit 0; }
  [ $(( $(date +%s) - START )) -gt 4800 ] && { echo TIMEOUT; ls "$SRC"; exit 0; }
  sleep 30
done
