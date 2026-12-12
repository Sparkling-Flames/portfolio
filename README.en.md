# Jiawei Zhang · Selected projects

[Live demos](https://sparkle0825.top/?lang=en) · [中文](README.md) · [Download ZIP](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

## [PanoLayout](projects/panolayout/README.en.md) · In development

When a living room opens into a dining room, people may draw one continuous space or two separate rooms. I’m building an offline platform to study how people make that choice.

[PanoAnnotator](https://doi.org/10.1145/3283289.3283304) lets users refine an estimated room layout. The [ZInD](https://openaccess.thecvf.com/content/CVPR2021/html/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.html) annotation workflow combines layouts from several viewpoints into a floor plan. In PanoLayout, several people independently draw what they see from the same viewpoint. A reviewer can compare their room boundaries, original clicks and geometric adjustments.

TypeScript · Electron · React · Three.js · [Compare drawings](https://sparkle0825.top/?lang=en#panorama)

## [Tablut game engine](projects/tablut/README.en.md)

Each side has 60 seconds for the entire game. The attackers must capture the king, while the defenders need only get the king to an edge. I built two strategies on top of PUCT search. The attacker checks for forced escapes before committing to a move. The defender uses a position evaluator trained on self-play.

- Against eight defending agents, my attacker recorded **26 wins, 2 draws and 4 losses** in 32 games.
- On a separate 14-game schedule, the retrained defender scored **23/28** and standard PUCT scored 14/28.

Python · NumPy · PUCT · [Strategy and replay](https://sparkle0825.top/?lang=en#tablut)

## Team projects

| Project | My contribution | Tools and demo |
| --- | --- | --- |
| [AI-EMS](projects/ai-ems/README.en.md) · 2026 | Expanded weekly courses into dated sessions and checked for room and cohort conflicts. | Vue 3 · uni-app · uniCloud · [Schedule](https://sparkle0825.top/?lang=en#timetable) |
| [Health mini program](projects/health-miniapp/README.en.md) · 2024–2025 | Built the cloud function and charts for a weekly report in 2025, extending our 2024 app. | uni-app · uniCloud · Canvas · [Report](https://sparkle0825.top/?lang=en#weekly) |

## Run locally

Extract the ZIP, open [index.html](index.html) and select English. Each project folder contains its notes, figures and demo. Run the [tests](tests/examples.test.js) with Node.js.

```sh
node --test tests/examples.test.js
```
