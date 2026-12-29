#!/bin/bash
# bl.sh script.py args... : run a script in Blender without the noise
export PYTHONUNBUFFERED=1 PYTHONIOENCODING=utf-8; f=$1; shift
"/c/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --factory-startup -P "$f" -- "$@" 2>&1 | grep -vE '^(Fra:|Saved:|Time:|Blender |$)|HIPEW|quit'
