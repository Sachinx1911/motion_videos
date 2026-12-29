#!/bin/zsh
# run.sh 4 5 6 : builds two shots at a time; pictures wait for each other at the graphics chip
cd "$(dirname $0)"; export BLENDER_USER_RESOURCES="$PWD/lib/bl"
printf '%s\n' "$@" | xargs -P 2 -I{} sh -c 'blender -b -P story.py -- {} > out/log_{}.txt 2>&1; grep -E "BUILD|SHOT|NO TARGET|Error|story.py\", line|props.py\", line|human.py\", line" out/log_{}.txt | tail -4 | cut -c1-220'
