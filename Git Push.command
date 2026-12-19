#!/bin/bash
# Double-click in Finder: pulls (fast-forward only) and pushes main to GitHub. Read the result, then close the window.
cd "$(dirname "$0")"
echo "== git pull --ff-only"; git pull --ff-only origin main
echo "== git push"; git push origin main
echo; git status -sb | head -1
read -n 1 -s -r -p "Press any key to close"
