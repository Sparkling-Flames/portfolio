# PanoLayout · In development

[All projects](../../README.en.md) · [中文](README.md) · [Live demo](https://sparkle0825.top/?lang=en#panorama) · [Demo source](demo.js)

A panorama can show a living room, dining room and hallway at once. Two annotators can agree on corner locations yet draw different rooms. I want to distinguish differences in which space people chose, which turns they noticed and which geometric adjustments they accepted.

## Three annotation workflows

| Project | How people annotate | Purpose |
| --- | --- | --- |
| [PanoAnnotator](https://doi.org/10.1145/3283289.3283304) | Edit an initial Manhattan layout with automatic geometric refinement. | Recover a 3D room layout from a panorama. |
| [ZInD dataset workflow](https://openaccess.thecvf.com/content/CVPR2021/html/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.html) | Mark room boundaries, doors, windows and openings, then align layouts across viewpoints. | Produce room layouts and residential floor plans. |
| PanoLayout | Several people independently draw the same view from scratch. Reviewers compare the original drawings. | Study how people choose room boundaries, interpret local features and use geometric assistance. |

## What I built

- **Separate rooms.** Annotators can close each room on its own side of a doorway and distinguish visible boundaries from inferred ones.
- **Optional geometry tools.** Annotators can preview a layout in 3D and accept or undo right-angle adjustments. The editor retains the original clicks and edit history.
- **Review across drawings.** Reviewers can trace a corner or wall back to individual drawings and inspect turns omitted from a merged outline. Expert revisions remain separate.

I’m developing two offline Windows applications with TypeScript, Electron, React and Three.js. PanoProject manages tasks and reviews returned files. PanoLabel supports drawing and previewing layouts.

## Example

![An extra turn, a direct wall and a doorway closure](assets/walls.svg)

All three drawings contain A and B. Only the middle one shows a physical wall between them. The demo uses `wallEvidence` to check adjacency in each drawing and `projectCorner` to illustrate how a corner projects into 3D.

[Interface code](view.js) · [Tests](../../tests/examples.test.js)
