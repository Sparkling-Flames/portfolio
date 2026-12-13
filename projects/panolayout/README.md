# PanoLayout · In development

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#panorama)

**PanoLayout lets a reviewer compare how different people trace the same room.** It preserves each independent drawing so the reviewer can see where a doorway, a short wall or an extra turn changes the layout.

![PanoLabel with the live textured room](assets/editor.jpg)

PanoLabel updates the textured 3D room as each corner is marked.

![PanoProject comparing individual and consensus outlines](assets/review.jpg)

After importing three drawings, a reviewer can compare the selected outline in pink with the consensus in blue.

![Inspecting a wall and its endpoints](assets/group.jpg)

Selecting a wall brings up the floor plan, close-ups of both corners and the corresponding marks in each submission.

*Captured in the running desktop apps (v1.6.0). An automated session traced, finalised, exported and imported three practice drawings on [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02), a [CC0](https://polyhaven.com/license) panorama from Poly Haven.*

## Two offline desktop apps

- **PanoLabel** lets annotators trace the spaces on either side of a doorway, inspect the result in 3D and accept geometric adjustments selectively.
- **PanoProject** distributes tasks, collects the drawings and aligns them for review. Original clicks, geometric changes and expert revisions stay separate.

I designed the matching algorithm to compare directions to the top and base of each corner on the viewing sphere. It tries different starting points and both drawing directions. An extra corner in one outline can be skipped without shifting the correspondence of all subsequent walls.

## How the workflows differ

| Project | How people annotate | Goal |
| --- | --- | --- |
| [PanoAnnotator](https://doi.org/10.1145/3283289.3283304) | Edit an estimated layout and refine the geometry using image features. | Recover a 3D room from a single indoor panorama. |
| [ZInD annotation workflow](https://openaccess.thecvf.com/content/CVPR2021/papers/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.pdf#page=4) | Edit predictions or trace rooms, doors, windows and openings directly. | Merge rooms seen from different viewpoints into a floor plan. |
| PanoLayout | Start independently on the same unmarked panorama. Trace the spaces on either side of a doorway and choose which adjustments to apply. | Compare where people draw boundaries, which details they miss and how geometry adjustments affect the drawing. |

TypeScript · Electron · React · Three.js · SQLite

## Run the geometry pipeline

The [command-line entry point](project.mts) uses the desktop [editing](src/editor/editing.ts) and [geometry](src/geometry/) modules to close, validate, project and regularise a room outline. Edit [room.json](room.json) to supply normalised horizontal, ceiling and floor coordinates for each corner. The output includes the measured geometry and the proposed adjustment. From the repository root with Node.js 24 or later, run

```sh
cd projects/panolayout
node project.mts
node --test src/geometry/geometry.test.ts src/geometry/gentle.test.ts src/editor/viewport.test.ts
```
