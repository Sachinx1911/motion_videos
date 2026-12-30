# What to install, with links (all free)

Give only what `doctor` calls MISSING, in this order. One line why, the link, the command as the second way.

| # | What | Why | Link | Mac command | Windows command |
|---|---|---|---|---|---|
| 1 | Graphics driver (Windows / Linux only) | Blender needs a new one | NVIDIA https://www.nvidia.com/en-us/drivers/ , AMD https://www.amd.com/en/support , Intel https://www.intel.com/content/www/us/en/download-center/home.html | - (part of macOS) | from the link |
| 2 | Python 3.13 | runs our tools | https://www.python.org/downloads/ | `brew install python` | `winget install --id Python.Python.3.13 -e` |
| 3 | Blender 5.3 or newer 5.x | makes the pictures | https://www.blender.org/download/ | `brew install --cask blender` | `winget install --id BlenderFoundation.Blender -e` |
| 4 | ffmpeg | joins picture and sound | https://ffmpeg.org/download.html | `brew install ffmpeg` | `winget install --id Gyan.FFmpeg -e` |
| 5 | Google Chrome | draws Marathi and Hindi letters | https://www.google.com/chrome/ | `brew install --cask google-chrome` | `winget install --id Google.Chrome -e` |
| 6 | Python packages | sound, pictures, letters | https://pypi.org | `python3 -m pip install numpy pillow playwright faster-whisper` | `python -m pip install numpy pillow playwright faster-whisper` |
| 7 | Photo textures, 144 MB | real rock, road, rust | https://polyhaven.com/textures (CC0) | `reel.py textures` | `reel.py textures` |
| 8 | Speech model, 480 MB, once | finds the words in the voice | comes by itself from https://huggingface.co/Systran/faster-whisper-small | first `reel.py voice` | the same |

Marathi or Hindi heard badly: the big model (1.6 GB) hears much better: set `R3D_WHISPER=large-v3-turbo` once before `reel.py voice`; from then on it is found by itself. Say the size and ask before either download.

**Blender plugins: none.** Nothing to add inside Blender, no settings to change in it.
Space: about 2 GB for everything, plus 2 to 5 GB for each reel. 15 GB free is comfortable.
`brew` is missing on a Mac: https://brew.sh (or use the links, they work without it).
`error: externally-managed-environment` from pip: make a private Python: `python3 -m venv ~/.3d-reel/venv`, then use `~/.3d-reel/venv/bin/python` as PY for pip and reel.py from now on (note it in STATUS.md).

## Windows, for a beginner
- Python: tick **Add python.exe to PATH** in the first window.
- NVIDIA: choose the card on the page, "Studio" or "Game Ready" both work, restart the computer after it.
- After winget or a new PATH: close the Claude app completely and open it again, otherwise it does not see the new programs.

## Without Python (first look)
Mac: `sw_vers; sysctl -n machdep.cpu.brand_string hw.memsize; system_profiler SPDisplaysDataType | grep -E "Chipset|Cores"; df -h ~`
Windows (PowerShell): `Get-CimInstance Win32_VideoController | Select Name,DriverVersion; Get-CimInstance Win32_Processor | Select Name; [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory/1GB); Get-PSDrive C; nvidia-smi`
(AdapterRAM in Windows never shows more than 4 GB, do not believe it: use nvidia-smi.)

## It says MISSING but I installed it
- Claude app or terminal was open during the installation: restart it.
- Windows `python` opens the Microsoft Store: Settings > Apps > Advanced app settings > App execution aliases > turn off both python lines. Or use `py -3.13`.
- ffmpeg from a zip: its `bin` folder must be in PATH. winget does that itself.
- Blender is in an unusual folder: set the environment variable `BLENDER` to the full path of the program file.
- Package installed for another Python: use exactly the command that `doctor` prints, it names the right Python.
- `CERTIFICATE_VERIFY_FAILED` on a Mac (Python from python.org): run "Install Certificates.command" in /Applications/Python 3.x, or use `SSL_CERT_FILE=/etc/ssl/cert.pem` before the command. `reel.py textures` already handles it.
