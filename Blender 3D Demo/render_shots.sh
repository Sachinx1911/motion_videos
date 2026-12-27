#!/bin/bash
# bash render_shots.sh <frames dir (Windows path)> [shot names...]
cd "$(dirname "$0")"; B="/c/Program Files/Blender Foundation/Blender 5.3/blender.exe"; F="$1"; shift
declare -A S=(
 [s1_chori]="60 dust -.05 0 1.06 .02 .1 1.4"
 [s2_dole]="54 fire 0 .02 1.03 .01 .1 1.75"
 [s3_galli]="60 cold 0 -.1 1.1 0 .12 1.7"
 [e1_pathlag]="48 fire -.03 0 1.06 .05 .05 1.3"
 [e2_dar]="48 fire 0 0 1.5 0 0 1.08"
 [s4_devi]="84 fire -.24 -.22 2.3 .08 .02 1.06"
 [e3_chor]="48 fire 0 0 1.08 0 .05 1.35"
 [s5_ashirwad]="72 fire .1 .02 1.55 0 0 1.1")
for n in "$@"; do "$B" -b --factory-startup -P shot.py -- "$PWD/images/$n.png" "$F/$n" ${S[$n]} 2>&1 | grep -E "Error|Traceback"; echo "$n $(ls "$F/$n" | wc -l)"; done
