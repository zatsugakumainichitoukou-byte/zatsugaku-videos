#!/bin/bash
cd "$(dirname "$0")"; export HF_HUB_DISABLE_XET=1 TTS_MAXSEC=900 TTS_BATCH=120
for i in $(seq 40); do ~/.film_venv/bin/python ../../pipeline/film/tts.py jobs.json; r=$?; [ $r = 0 ] && break; sleep 3; done; echo VDONE $r
