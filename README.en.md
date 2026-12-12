# Jiawei Zhang · Selected projects

[Live demos](https://sparkle0825.top/?lang=en) · [中文](README.md) · [Download ZIP](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

## [PanoLayout](projects/panolayout/README.en.md) · In development

I’m building an offline tool for people to trace 3D room layouts independently on the same panorama. **PanoLayout aligns their outlines automatically.** A reviewer can select a wall and see who marked a doorway, a solid wall or an extra turn.

[PanoAnnotator](https://doi.org/10.1145/3283289.3283304) lets people edit an estimated layout. The [ZInD](https://openaccess.thecvf.com/content/CVPR2021/html/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.html) workflow combines multiple views into a floor plan. PanoLayout keeps the original clicks and subsequent edits so researchers can compare how people interpret the same structure.

While checking geometry adjustments on 199 hand-drawn layouts, I found one that made a recess about 42% shallower without losing a single corner. I added checks on recess depth and how far corners move on the floor plan to catch changes like this.

TypeScript · Electron · React · Three.js · [Compare three drawings](https://sparkle0825.top/?lang=en#panorama)

## [Tablut game engine](projects/tablut/README.en.md)

**With 60 seconds per side for the entire game, my engine won all 16 games as attacker against two publicly available Tablut engines.** Across two rounds under a common ruleset, it played eight games each against Philipp Kurz’s and Randy Li’s engines.

Inspired by the Go engine KataGo, I gave the search more time when the best moves were hard to separate. In Tablut, the king wins by reaching any edge. I designed a **dynamic refutation search** that tries to force an escape for the king before committing to the attacker’s preferred move.

At ply 27 in one game, the engine found that a single step by the king would defeat **all 82 possible responses** to the advance. The attacker changed its move.

Python · NumPy · PUCT · [Replay ply 27](https://sparkle0825.top/?lang=en#tablut) · [Results against eight opponents](projects/tablut/README.en.md#matched-games)

## [AI-EMS academic management](projects/ai-ems/README.en.md) · Team project

**Students want to know whether an absence counts. Teachers want to approve leave once without editing the register again.** We connected both views to the same class record.

The assistant checks policies alongside the student’s leave request and attendance. Approval removes the class from the attendance calculation and updates the teacher’s follow-up list. Saving the whole register again preserves approved leave.

I built the scheduling checks. Comparing actual dates lets classes in different weeks share a room and time slot, while flagging student clashes before a timetable is saved.

Vue 3 · uni-app · uniCloud Serverless · DeepSeek / OpenAI · [See one request from both sides](https://sparkle0825.top/?lang=en#timetable)

## [Health mini program](projects/health-miniapp/README.en.md) · Team project

**Update weight once in the profile and the weekly chart picks it up.** Our team built the first WeChat mini program in 2024. In 2025 I built the weekly report that matches weigh-ins, meals and exercise by date, saving users a second entry.

We also fixed a scoring discrepancy. At 83.3% of a daily goal the old home screen gave 20 intake points while the details screen gave 10. Both screens now call one function and give 10 points for that same record.

Vue 3 · uni-app · uniCloud Serverless · Canvas · [Compare scores and weekly totals](https://sparkle0825.top/?lang=en#weekly)

## Run locally

Extract the ZIP, open [index.html](index.html) and select English. The demos use sample data or a recorded game. Run the [tests](tests/examples.test.js) with Node.js.

```sh
node --test tests/examples.test.js
```
