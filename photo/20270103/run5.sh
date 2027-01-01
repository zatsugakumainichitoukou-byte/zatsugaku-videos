#!/bin/bash
# 残り: 朝の浜の1枚 → 岩壁
cd "$(dirname "$0")/../.."; while pgrep -f "sc/rock.py ful|sc/beach.py" >/dev/null; do sleep 4; done
export PHOTO_W=.85 PHOTO_SPP=20; D=photo/20270103
[ -f $D/key/m5_one.jpg ] || python3 pipeline/photo/photo.py run $D sc/beach.py dawn -one
echo "== cliff $(date +%T)"; python3 pipeline/photo/photo.py run $D sc/rock.py cliff -c i1,i2; echo ALLDONE5
