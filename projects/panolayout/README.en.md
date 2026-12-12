# PanoLayout · In development

[All projects](../../README.en.md) · [中文](README.md) · [Live demo](https://sparkle0825.top/?lang=en#panorama) · [Demo source](demo.js)

A panorama shows a living room and a hallway. One person traces them as a single space. Another closes the outline at the doorway and draws the rooms separately. Even when everyone chooses the same room, only one person might notice a small recess.

I’m developing two offline desktop apps. Researchers use **PanoProject** to distribute tasks, collect files and review layouts. Annotators use **PanoLabel** to mark corners in a panorama and see the 3D room take shape as they draw. The apps use TypeScript, Electron, React, Three.js and SQLite.

## How the workflows differ

| Project | How people annotate | Goal |
| --- | --- | --- |
| [PanoAnnotator](https://doi.org/10.1145/3283289.3283304) | Edit an estimated layout and refine the geometry using image features. | Recover a 3D room from a single indoor panorama. |
| [ZInD annotation workflow](https://openaccess.thecvf.com/content/CVPR2021/papers/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.pdf#page=4) | Edit predictions or trace rooms, doors, windows and openings directly. | Merge rooms seen from different viewpoints into a floor plan. |
| PanoLayout | Start independently on the same unmarked panorama. Trace the spaces on either side of a doorway and choose which adjustments to apply. | Compare where people draw boundaries, which details they miss and how geometry adjustments affect the drawing. |

## Preserving a recess while straightening walls

I found a case where making two walls perpendicular kept every corner but made a recess about **42% shallower**. In another, shifting a floor point by just two pixels moved it on the floor plan by almost the height of the camera.

I added checks on changes in recess depth and displacement on the floor plan. Both adjustments are now rejected. A person can refine a single corner, a pair of walls or the entire room, or keep a point fixed and recalculate. Every edit is reversible and the original clicks remain available.

I replayed the geometry adjustments on **199 hand-drawn layouts from 101 panoramas**. The same three people had each drawn 34 of these scenes, giving 102 drawings for a direct comparison.

| Largest adjustment available for each drawing | Drawings |
| --- | ---: |
| Whole room | 19 |
| Two adjacent walls | 38 |
| One corner only | 24 |
| No suitable adjustment | 21 |

For the first two groups, I measured the largest endpoint shift in each drawing at 1024 × 512 resolution. Across the 57 drawings, the median of these shifts was **1.72 pixels**, with a maximum of **3.97 pixels**. This measures the size of the proposed edits.

## Do two matching corners imply a wall?

![Three drawings share corners A and B but show a turn, a wall and a doorway](assets/walls.svg)

Everyone marked A and B. One person drew an extra turn, another marked a doorway with a dashed line. Only the middle drawing shows a solid wall running directly from A to B.

I compare the directions to the top and base of each corner on the viewing sphere. The matching algorithm tries different starting points and both drawing directions. It can skip an unmatched turn so one extra corner won’t shift every later match.

Reviewers can select a wall and check what each person actually drew between its endpoints. They can recover short walls and turns omitted from a merged outline. Expert revisions are saved separately from the original drawings.

The [interactive example](https://sparkle0825.top/?lang=en#panorama) compares three sample drawings. Select **Projection** to see why small changes in angle matter more as the floor point approaches the horizon.

[Interface code](view.js) · [Tests](../../tests/examples.test.js)
