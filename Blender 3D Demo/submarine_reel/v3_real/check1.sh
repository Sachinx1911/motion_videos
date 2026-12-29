#!/bin/zsh
# check1.sh <shot> : a few small pictures spread over one shot -> out/s<shot>.jpg   NUM = how many
cd "$(dirname $0)"; n=$(printf %02d $1); k=${NUM:-6}; rm -rf out/ck/$n
f=$(python3 -c "from times import *; a,b=CUT[$1-1]; n=round((b-a)*FPS); print(','.join(str(1+round((n-1)*i/($k-1))) for i in range($k)))")
PC=${PC:-24} SPP=${SPP:-16} OUT=ck FR=$f ./film.sh $1; ./strip.sh ck $1 1 $k
