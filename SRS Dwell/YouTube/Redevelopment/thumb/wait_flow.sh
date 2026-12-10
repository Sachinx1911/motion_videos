#!/bin/sh
# wait until scene-12..15 exist (max 20 min)
d=~/flow-mcp-out/Redev_V1_thumb; i=0
while [ $i -lt 120 ]; do
  [ -f $d/scene-12.png ] && [ -f $d/scene-13.png ] && [ -f $d/scene-14.png ] && [ -f $d/scene-15.png ] && break
  i=$((i+1)); /bin/sleep 10
done
ls $d
