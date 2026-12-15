# PanoLayout · In development

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#panorama)

I built PanoLayout to compare independent drawings of the same room. It aligns outlines drawn on a 360° panorama and lets reviewers recover corners missed by the majority before exporting a final layout.

![PanoLabel with the live textured room](assets/editor.jpg)

PanoLabel builds a textured 3D room as each corner is marked.

![PanoProject comparing individual and consensus outlines](assets/review.jpg)

The pink drawing includes an extra corner by the window. The blue consensus outline runs straight past it.

![Inspecting a wall and its endpoints](assets/group.jpg)

All three practice drawings include A and B. Two connect them directly. One includes a corner in between.

*Captured in the running desktop apps (build 1.11.0). An automated session traced, finalised, exported and imported three practice drawings on [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02), a [CC0](https://polyhaven.com/license) panorama from Poly Haven.*

[Windows x64](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.0.0) · [Full platform source](https://github.com/jw-Zhang04/Panorama-Annotation-Platform)

## Two offline desktop apps

- **PanoLabel** supports separate outlines on each side of a doorway, pixel-level editing and a live 3D preview. After straightening a room, annotators can set the ceiling from one corner while keeping the floor fixed.
- **PanoProject** distributes tasks and counts support for each corner and wall across independent first drafts. Reviewers can edit a copy of a drawing or the consensus, record the reason for a change and export a final JSON layout while preserving the originals.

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

The example uses the first corner to [set the ceiling height](src/geometry/level.ts). For a qualifying whole-room fit, compare `levelled` with `proposal` to see the height change while the floor stays fixed.
