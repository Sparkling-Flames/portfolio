# Jiawei Zhang · Selected projects

[Interactive portfolio](https://sparkle0825.top/?lang=en) · [中文](README.md) · [Download the examples](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

I started with reporting and scheduling for two team projects. More recently, I have been working on how people can check a program’s decisions. In PanoLayout, a reviewer can trace a proposed wall back to individual drawings. In Tablut, a player can replay a move and inspect every response.

## PanoLayout · Reviewing room layouts

**December 2026 · TypeScript, Electron, React, Three.js** · [Compare three outlines](https://sparkle0825.top/?lang=en#panorama)

Suppose three people mark the same two corners in a panorama. How much evidence is there for a wall between them?

![Three schematic floor plans with an extra corner, a direct wall and a doorway closure.](figures/walls.svg)

In these synthetic outlines, all three drawings include A and B. Only the middle drawing connects them with a physical wall. I separated endpoint counts from wall counts so a reviewer can see exactly where the drawings disagree.

I check adjacency in the original outline, in either direction, including the edge from the last corner back to the first. A line across a doorway can close a room without indicating a physical wall. The [example](examples/panorama.js) starts with matched corners. The [desktop implementation](https://github.com/Sparkling-Flames/Panorama-Annotation-Platform/blob/main/desktop/src/consensus/index.ts#L43-L79) traces the result to each drawing.

I moved the workflow from a hosted service to two offline Windows applications. **PanoProject** prepares tasks and reviews returned files. **PanoLabel** records clicks and lets annotators preview, accept or undo geometric adjustments. In the 1.2.1 pilot, a manually selected correction stays within its requested scope. If it would move a corner too far, the original drawing is kept.

## Tablut · Checking a move before playing it

**November 2026 · Python, game tree search** · [Replay ply 27](https://sparkle0825.top/?lang=en#tablut)

A good average score can hide a forced loss. I added a tactical check after the attacking side’s PUCT search and initial review. It looks for a way for the king to escape in one or three plies, then examines alternative moves within the remaining time.

At ply 27 against Philipp Kurz’s program (seed 13405), the initial review proposed **F5 → F3**. That would let the king play **D5 → D4**. The attackers would still have 82 legal moves, but every one would leave an immediate escape. The program played **C8 → B8** instead. No forced escape was found within the same horizon.

The [browser replay](examples/tablut.js) reconstructs the position from the first 26 plies. The [test](tests/examples.test.js) checks the legality of every block and the winning reply to each.

I compared two versions against two opponents using eight seeds per opponent. The fixed review scored 14 of 32 possible points and the dynamic review scored 26. The check directly changed a move only once, and both versions won their respective games in that pairing. That single decision cannot explain the difference in total points.

## Earlier team projects

| Project | My contribution | A case to try |
| --- | --- | --- |
| [Health mini program](examples/weekly.js) · Dec 2025 | I built the weekly report cloud function and the charts in Vue 3 and uni-app. | [Add a meal and a second weigh-in](https://sparkle0825.top/?lang=en#weekly). Calories add up, the latest weight replaces the earlier one, and missing weights leave a gap. |
| [AI-EMS](examples/timetable.js) · May 2026 | I implemented room and cohort conflict checks in the course scheduling workflow. | [Move a class from 09:40 to 10:00](https://sparkle0825.top/?lang=en#timetable). When the preceding class ends at 10:00, the same room can be reused. |

## Run locally

Extract the ZIP, open [index.html](index.html) and choose **English**. No server or account is needed. The health, class and room data are synthetic. The Tablut example uses a recorded position. These are focused JavaScript adaptations of individual features.

Run the checks with Node.js using `node --test tests/examples.test.js`.
