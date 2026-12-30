# Graphics cards (from the Blender 5.3 manual, page "GPU Rendering", read December 2026; check the page again for newer Blender)
https://docs.blender.org/manual/en/latest/render/cycles/gpu_rendering.html , speeds: https://opendata.blender.org

| Computer | Blender uses | Needs | Remarks |
|---|---|---|---|
| NVIDIA RTX (20, 30, 40, 50) | OptiX | driver 575 or newer | best choice, ray tracing in the card |
| NVIDIA GTX 900, 10, 16 | OptiX or CUDA | driver 575 for OptiX | works, slower, the denoiser may run on the processor |
| AMD RX 5000, 6000, 7000, 9000 | HIP | Windows driver 24.9.1 or newer | older AMD cards do not work |
| Intel Arc A and B | oneAPI | driver 101.5518 or newer | built-in Intel graphics do not work |
| Mac M1 to M5 | Metal | macOS 13 or newer | shares the computer's memory, 16 GB is comfortable |
| Intel Mac | - | - | Blender 5 does not run (4.5 LTS was the last, this skill is not made for it) |
| No card | processor | - | script, storyboard and maybe rough. The final only on a rented GPU |

A laptop often has two: the built-in one and the NVIDIA/AMD one. Blender takes the good one by itself (`reel.py gpu` shows which).

## Settings by graphics memory
| Memory of the card | Textures | Samples final | Advice |
|---|---|---|---|
| under 2.5 GB | 512 px (by itself) | 20 | storyboard and rough here, final perhaps elsewhere |
| 2.5 to 3.5 GB | 1024 px (by itself) | 24 | close all other programs |
| 4 to 6 GB | full | 32 | the truck example was made on a 4 GB card |
| 8 GB and more | full | 32 to 48 | - |
| Mac 8 GB | set `R3D_TEXLIMIT=1024` | 24 | close Chrome and other big programs |
| Mac 16 GB and more | full | 32 | - |

Change samples with `--spp 24` on `first`, `time` and `final` (the same number for the whole film). 32 looked nearly the same as 64 in our test.

## Night too long? First try fewer samples (measured on shots 01, 03, 09 of the truck film, small pictures on the processor)
| Samples | Time | Difference from a very fine picture (128) |
|---|---|---|
| 32 | 1 | 1.2 to 2.0 of 255 |
| 16 | half to two thirds | 1.6 to 2.4 of 255, by eye the same |
| 12 | about half (every point gets all 12) | 1.8 to 2.6 of 255 |

A single picture cannot show flicker. So: `first FOLDER 3 --spp 16`, look at the moving film and at 3 neighbouring pictures at full size (dark corners, smoke, thin wires). Calm = use 16 to 20 for the whole film. On a graphics card the saving is smaller than half, because preparing each picture takes its time too: trust only `time FOLDER --spp 16`.
More things that save time: fewer see-through leaves and puffs close to the camera, smaller photo textures for far things, one bump instead of three. The haze is no longer counted as a lamp (built in since 1.0): 13 to 26 % quicker on a graphics card, measured on three pictures; the times below are from before that.

## Measured with the truck film (a heavy scene, 1080x1920, 32 samples)
- RTX 3050 laptop 4 GB: 13 to 16 s a picture, 61 s of film = 1842 pictures = 6 to 8 hours.
- Apple M4, 10 cores: about 30 s for the picture inside the cab (other shots not measured), so roughly double that.
- `reel.py gpu` test picture on the M4: about 10 s. Another computer: compare its test picture with this for a first guess, then trust only `reel.py time`.

## Blender does not see the card (gpu says CPU)
1. Driver from the maker's own page, not from Windows Update. Restart.
2. `nvidia-smi` (NVIDIA) shows the driver number: 575 or more?
3. The Blender is a 5.x from blender.org, not from the Microsoft Store or a Linux package.
4. Try one by hand: environment variable `R3D_DEVICE=CUDA` (or OPTIX, HIP, ONEAPI, METAL), then `reel.py gpu`.
5. Card not in the table: it is too old. Say it honestly and give the choices.

## Out of memory, crash, black picture
Close other programs, `R3D_TEXLIMIT=1024`, fewer trees or stones, then fewer samples. Windows and heavy pictures: the screen may freeze for a moment, that is normal.
The first picture after an installation or driver change takes minutes (Blender prepares the card). It is not stuck.

## Renting an online GPU
Only when the user wants it. They make the account and pay. Tell the real cost: measured seconds a picture x pictures x price per hour, plus an hour for setup. Same commands work on a Linux machine with Blender 5.x.
