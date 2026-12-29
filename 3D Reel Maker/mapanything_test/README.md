# MapAnything test (29 Dec 2026)
**Closed 29 Dec 2026: not used for our videos (its pictures are torn and blurred). The program and model in `~/mapanything-test` were deleted; to run this again they must be downloaded anew (4.8 GB).**

Photos of a real place -> 3D in about real metres. Program and model live outside the repo in `~/mapanything-test` (4.9 GB). Model: `facebook/map-anything-apache` (commercial use allowed; never use `facebook/map-anything`, it is non-commercial). Repo commit b9e220c.

Run: put photos in `~/mapanything-test/JOB/img/*.jpg`, then in `~/mapanything-test`:
`MM=26 DEV=cpu env/bin/python run.py JOB 8` (MM = lens as 35 mm equivalent, from the photo's data; DEV=mps uses the graphics chip: 4 pictures in 18 s, 4.5 GB, instead of 7 minutes; only when no other render runs; last number = how many photos)
Gives `JOB/scene8mm.glb` (opens in Blender) and `pred8mm.npz` (camera places, lens, depth). `view.py` draws it from four sides in Blender.
`load.py` loads the model with 4 GB instead of about 9 (16 GB Mac began to swap with the normal way).

Measured on 4 pictures of our own truck scene, where every size is known (not on real photos yet):
| | lens unknown | lens given |
|---|---|---|
| lens found (true 30 mm) | 38 | 30 |
| sizes, raw | 30 % too small | 26 to 28 % too small |
| after correcting with ONE known length | sizes within 4 %, distances about 30 % off | sizes and distances within about 3 % |
| camera direction error | 2.6 degrees | 1.6 degrees |
| time, 4 pictures, M4 processor | 417 s | 427 s |
Rules: always give the lens, always correct with one length measured on the spot, never quote an area from it. Unseen sides are holes. Not for the final picture; good for placing a 3D building on a real plot, for proportions, for far background.

## Real frames (29 Dec 2026)
- `compare_4_frames.jpg`: four new camera places, our Blender render above, MapAnything's 3D below. Its 3D is blurred, with holes: not usable as a film picture.
- `building_in_photo.jpg`: a new 3 x 5 x 3 m building placed in the four pictures by `place_building.py`. Camera, ground and size come only from MapAnything + the lens + one known length. It stays on the road at the same place in all four. The sun direction was taken from our own scene; with real photos it must be read from the shadows. Two points on the truck stood for clicks of the user.
