# run.sh script.py args... : Blender without window, only useful lines
"/c/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b -P "$1" -- "${@:2}" 2>&1 | grep -E "^(BUILD|ALL|SHOT|NO |Trace)|submarine_reel.*line|Error:" | grep -vE "SystemError|wheel_o|WARNING" | tail -25
