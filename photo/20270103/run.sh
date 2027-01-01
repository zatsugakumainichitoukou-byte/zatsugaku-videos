#!/bin/bash
# 声が終わるまで待ってから描く
cd "$(dirname "$0")/../.."; while pgrep -f tts.py >/dev/null || pgrep -f voice.sh > /dev/null; do sleep 5; done
export PHOTO_W=.85 PHOTO_SPP=20; python3 pipeline/photo/photo.py queue photo/20270103
