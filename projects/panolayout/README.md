# PanoLayout · In development

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#panorama)

**PanoLayout lets a reviewer compare how different people trace the same room.** It preserves each independent drawing so the reviewer can see where a doorway, a short wall or an extra turn changes the layout.

![PanoProject comparing one annotation, group consensus and a reference layout using sample data](assets/review.jpg)

Pink marks the selected drawing, blue the group consensus and dashed yellow the reference. Reviewers can toggle layers and check the same difference in the panorama and floor plan.

![PanoLabel displaying a traced panorama and a live 3D model](assets/editor.jpg)

*PanoLabel editor with [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02), a [CC0](https://polyhaven.com/license) panorama from Poly Haven. The 3D model updates as the annotator marks corners.*

![Web editor with a magnified corner](assets/online.jpg)

Selecting a corner in the web editor brings up a close-up alongside the textured 3D model.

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

[Geometry example](demo.js) · [Tests](../../tests/examples.test.js)
