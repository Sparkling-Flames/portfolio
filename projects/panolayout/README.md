# PanoLayout · v1.1.0

[All projects](../../README.md) · [中文](README.zh-CN.md) · [Website](https://sparkle0825.top/#panorama)

I built two offline desktop apps for tracing rooms in 360° photos. PanoLayout aligns independent drawings and flags walls in the consensus that no one drew directly, helping reviewers recover missing corners.

**[▶ Watch PanoLayout · 2:10](https://sparkle0825.top/#panorama)**

00:22 Independent annotation · 01:07 Wall review · 01:50 Two rooms at a doorway

![PanoLabel with the live textured room](assets/editor.jpg)

PanoLabel builds a textured 3D room as each corner is marked.

![PanoProject comparing individual and consensus outlines](assets/review.jpg)

The pink drawing includes an extra corner by the window. The blue consensus outline runs straight past it.

![Inspecting a wall and its endpoints](assets/group.jpg)

All three practice drawings include A and B. Two connect them directly. One includes a corner in between.

*The film and screenshots show desktop build 1.11.0. The release notes below cover v1.1.0. An automated session traced, finalised, exported and imported three practice drawings on [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02), a [CC0](https://polyhaven.com/license) panorama from Poly Haven.*

[Windows x64](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.1.0) · [Full platform source](https://github.com/jw-Zhang04/Panorama-Annotation-Platform) · [Wall disputes](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/blob/main/desktop/src/consensus/disputes.ts) · [Expert edits](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/blob/main/desktop/src/evidence/geometry.ts)

## Review tools in v1.1.0

Two drawings above connect A and B directly. The new filter catches a subtler case where the consensus joins two corners that no annotator connected directly. Reviewers can overlay the original drawings to see where the wall turns and restore a missing corner.

Reviewers can preview wall and ceiling adjustments on a separate copy, then check the largest endpoint shift against the consensus and the original submissions. The saved decision preserves the source drawings and the rationale for each revision.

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
