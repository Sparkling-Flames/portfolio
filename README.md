# Jiawei Zhang · Selected Projects

[Portfolio](https://sparkle0825.top/) · [中文](README.zh-CN.md) · [Download ZIP](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

**3D vision · Game tree search · Application development**

This repository contains project notes, experimental results and interactive demonstrations. Each demo runs in a browser using sample data or a recorded game.

## [PanoLayout](projects/panolayout/) · In development

An offline desktop system for independent 3D room annotation and expert review of 360° panoramas. I developed an alignment method that matches room outlines across annotators despite differences in starting point, drawing direction and corner count. Reviewers can trace individual walls, openings and turns back to their original annotations.

**Geometry evaluation.** I replayed **199 hand-drawn layouts from 101 panoramas**. In one case, enforcing right angles preserved every corner but reduced the depth of a recess by about 42%. I added constraints on recess depth and floor-plan displacement that rejected this adjustment on replay.

TypeScript · Electron · React · Three.js · SQLite

[Compare annotations](https://sparkle0825.top/#panorama) · [Method and evaluation](projects/panolayout/)

## [Tablut Game Engine](projects/tablut/)

Inspired by the Go engine KataGo, I combined PUCT, adaptive time allocation and search-tree reuse for 9 × 9 Tablut. I designed a dynamic refutation search to detect forced escapes on attack and trained a logistic regression evaluator on self-play games for defence.

**Match results.** With 60 seconds per side per game, the attacker won **16 of 16 games** against two publicly available Java engines under a common ruleset. The second round included eight of those wins.

| Matched trial | Wins / draws / losses | Score | Comparison |
| --- | ---: | ---: | --- |
| Attack · 32 games against eight opponents | 26 / 2 / 4 | **54/64** | Retrained evaluator · 50/64 |
| Defence · 14 games | 11 / 1 / 2 | **23/28** | Basic PUCT · 14/28 |

Python · NumPy · PUCT

[Replay ply 27](https://sparkle0825.top/#tablut) · [Results by opponent](projects/tablut/README.md#matched-games)

## [AI-EMS](projects/ai-ems/) · Team project

An academic management system that connects scheduling, leave approval and attendance. A retrieval-augmented assistant combines policy references with individual records to explain attendance decisions. Teachers approve leave once, and subsequent register updates preserve that decision.

**My contribution.** I implemented a cloud function that expands recurring classes into dated sessions and checks for room and student conflicts. Classes in different teaching weeks can share the same room and time slot.

Vue 3 · uni-app · uniCloud · DeepSeek / OpenAI

[Explore attendance and scheduling](https://sparkle0825.top/#timetable)

## [WeChat Health Tracker](projects/health-miniapp/) · Team project

Our team developed the first version in 2024. The 2025 revision unified scoring across screens and linked profile updates to dated weigh-ins, eliminating duplicate entry for weekly reports.

**My contribution.** I built the seven-day reporting service and Canvas charts. The report sums meals and exercise by day, retains the latest weight for each date and calculates weekly changes. Cached charts remain visible during refresh.

Vue 3 · uni-app · uniCloud · Canvas

[Compare scoring rules and weekly reports](https://sparkle0825.top/#weekly)

## Run locally

Extract the ZIP and open [index.html](index.html) in a browser. The [tests](tests/examples.test.js) use Node.js without external packages.

```sh
node --test tests/examples.test.js
```
