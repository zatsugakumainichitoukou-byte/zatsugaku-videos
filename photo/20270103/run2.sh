#!/bin/bash
# 直しの描き直し（queue のあと）
cd "$(dirname "$0")/../.."; while pgrep -f "photo.py queue" >/dev/null; do sleep 5; done
export PHOTO_W=.85 PHOTO_SPP=20; D=photo/20270103; R(){ echo "== $* $(date +%T)"; python3 pipeline/photo/photo.py run $D "$@"; }
for m in f1 f3 m6 a3; do [ -f $D/key/$m/.v2 ] || { rm -rf $D/key/$m; mkdir -p $D/key/$m; touch $D/key/$m/.v2; }; done
R sc/dune.py day -c f1; R sc/dune.py crest -c f3,m6; R sc/dune.py vista -c a3; R sc/dune.py night -one; R sc/dune.py night lit -one; R sc/beach.py dawn -one; echo ALLDONE2
