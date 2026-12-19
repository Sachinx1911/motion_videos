#!/bin/bash
# Double-click in Finder to start SRS Reel Studio (port 4546). Keep this window open while you use Studio.
cd "$(dirname "$0")"
python3 "SRS Dwell/Reels/tools/studio.py" --port 4546
