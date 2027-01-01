#!/bin/bash
# 直し3: 縦の雷の管
cd "$(dirname "$0")/../.."; while pgrep -f "photo.py queue|run2.sh|run3.sh" >/dev/null; do sleep 5; done
export PHOTO_W=.85 PHOTO_SPP=20; D=photo/20270103; [ -f $D/key/j3v/.v2 ] || { rm -rf $D/key/j3v; mkdir -p $D/key/j3v; touch $D/key/j3v/.v2; }
echo "== j3v $(date +%T)"; python3 pipeline/photo/photo.py run $D sc/rock.py ful -v -c j3; echo ALLDONE4
