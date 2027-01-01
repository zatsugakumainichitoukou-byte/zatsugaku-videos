#!/bin/bash
# 直し2: 岩壁（鍵コマを7枚に）
cd "$(dirname "$0")/../.."; while pgrep -f "photo.py queue" >/dev/null || pgrep -f run2.sh >/dev/null; do sleep 5; done
export PHOTO_W=.85 PHOTO_SPP=20; D=photo/20270103
for m in i1 i2; do [ -f $D/key/$m/.v2 ] || { rm -rf $D/key/$m; mkdir -p $D/key/$m; touch $D/key/$m/.v2; }; done
echo "== cliff $(date +%T)"; python3 pipeline/photo/photo.py run $D sc/rock.py cliff -c i1,i2; echo ALLDONE3
