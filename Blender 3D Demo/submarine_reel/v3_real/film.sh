#!/bin/zsh
# film.sh 6 7 8 : moving pictures of these shots, one after the other. PC SPP OUT FR BLUR AGAIN as in film.py
cd "$(dirname $0)"; export BLENDER_USER_RESOURCES="$PWD/lib/bl"; mkdir -p out
for n in "$@"; do blender -b -P film.py -- $n > out/film_$n.txt 2>&1; grep -E "BUILD|CLOTH|DONE|DRY|Error|, line" out/film_$n.txt | tail -8 | cut -c1-260; done
