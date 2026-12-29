#!/bin/zsh
# check.sh 1 2 3 : check1.sh for many shots, two builds at a time
cd "$(dirname $0)"; printf '%s\n' "$@" | xargs -n 1 -P 2 ./check1.sh
