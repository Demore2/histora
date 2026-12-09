#!/bin/bash
# bouw + stills: run_v2.sh <pct> <samples> frames...
cd "g:/History App/marketing/1.videos/0.blender-test/werk"
B="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$B" -b -P bouw_s01_v2.py -- "G:/History App/marketing/1.videos/0.blender-test/werk/s01_v2.blend" 2>&1 | grep -E "Error|Traceback|line [0-9]+" 
"$B" -b s01_v2.blend -P still_v2.py -- "G:/History App/marketing/1.videos/0.blender-test/werk/test2" "$@" 2>&1 | grep -E "^T |Error"
