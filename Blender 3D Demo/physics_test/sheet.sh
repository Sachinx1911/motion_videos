for k in cloth rigid soft water fire; do ffmpeg -v error -y -framerate 30 -start_number 1 -i out/$k/f_%04d.jpg -vf "select='not(mod(n-8,13))*gte(n,8)',scale=250:-1,tile=6x1" -fps_mode vfr -frames:v 1 out/$k.jpg; done
ffmpeg -v error -y -i out/cloth.jpg -i out/rigid.jpg -i out/soft.jpg -i out/water.jpg -i out/fire.jpg -filter_complex vstack=5 out/sheet.jpg
