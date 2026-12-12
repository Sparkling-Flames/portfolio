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

**“I requested leave. Why am I marked absent?”** We connected our academic assistant to DeepSeek and OpenAI. It retrieves relevant policies and gives the selected model the student’s leave status, attendance records and recent conversation. Students can check the source title and ask follow-up questions.

I built the **scheduling checks**. Two classes can meet in the same room at 9 a.m. on Mondays if one ends in week 8 and the other starts in week 9. My cloud function compares actual dates, flags room and student conflicts and reports when they occur.

Vue 3 · uni-app · uniCloud Serverless · DeepSeek / OpenAI · [Explore the assistant and timetable](https://sparkle0825.top/?lang=en#timetable)

## [Health mini program](projects/health-miniapp/README.en.md) · Team project

**Why can the same 1,710 kcal earn different scores?** The app compares intake with the user’s own goal and explains the result. The full score also accounts for body mass index and estimated basal metabolic rate. The home screen and score breakdown share one set of rules.

We built the first WeChat mini program in 2024. In 2025 I added the **weekly report**, from cloud aggregation to charts. Adding a meal changes the daily total and weekly average. Changing the goal affects the score while leaving the food log intact.

Vue 3 · uni-app · uniCloud Serverless · Canvas · [Compare scores and weekly totals](https://sparkle0825.top/?lang=en#weekly)

## Run locally

Extract the ZIP, open [index.html](index.html) and select English. The demos use sample data or a recorded game. Run the [tests](tests/examples.test.js) with Node.js.

```sh
node --test tests/examples.test.js
```
