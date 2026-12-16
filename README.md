# Jiawei Zhang · Selected Projects

### [View portfolio ↗](https://sparkle0825.top/)　·　[▶ Watch PanoLayout · 2:10](https://sparkle0825.top/#panorama)

[中文版](README.zh-CN.md)

## [PanoLayout](projects/panolayout/) · v1.1.0

I built two offline desktop apps for tracing rooms in 360° photos. PanoLayout aligns independent drawings and flags walls in the consensus that no one drew directly, helping reviewers recover missing corners.

[![Play the PanoLayout walkthrough](projects/panolayout/assets/editor.jpg)](https://sparkle0825.top/#panorama)

Electron · React · Three.js · SQLite &nbsp; · &nbsp; [Annotation and review workflow](projects/panolayout/) · [Geometry fitting](projects/panolayout/src/geometry/fit.ts) · [Windows x64](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.1.0)

## [Tablut Game Engine](projects/tablut/)

**16 wins in 16 games as attacker** against two open-source Java engines, with 60 seconds per side per game. Inspired by the Go engine KataGo, I combined tree search with a tactical check for forced escapes and trained separate models for attack and defence.

| Python source | Model size | CPU fitting time on saved self-play games |
| --- | --- | --- |
| **27 kB** in one file | **66 coefficients** across both models | **0.32 s** for both models, median of five runs |

The engine runs on the Python standard library. I used NumPy to fit the models.

[Search design, timing and match results](projects/tablut/) · [Engine](projects/tablut/engine.py)

## [AI-EMS](projects/ai-ems/) · 2026

Our team built an **academic assistant that combines university policies with personal records**. Students can see how leave affects attendance. Teachers can review anonymous feedback across six dimensions. I built the scheduling service that checks room and student conflicts on each teaching date.

<a href="https://sparkle0825.top/#timetable"><img src="projects/ai-ems/assets/assistant.png" width="47%" alt="Student assistant with a source reference, sample data"></a>
<a href="projects/ai-ems/"><img src="projects/ai-ems/assets/reviews.png" width="47%" alt="Six course evaluation ratings, sample data"></a>

Vue 3 · uni-app · uniCloud · DeepSeek / OpenAI &nbsp; · &nbsp; [AI assistance and scheduling](projects/ai-ems/) · [Scheduling](projects/ai-ems/schedule.js)

## [WeChat Health Tracker](projects/health-miniapp/) · 2024–2025

Our first version tracked meals, exercise and weight. In 2025 I built the **seven-day reporting service and Canvas weight chart**. Daily records feed the weekly view automatically, including weigh-ins saved through the user’s profile.

<a href="https://sparkle0825.top/#weekly"><img src="projects/health-miniapp/assets/home.png" width="34%" alt="Daily score and activity, sample data"></a>
<a href="projects/health-miniapp/"><img src="projects/health-miniapp/assets/report.png" width="34%" alt="Weekly calorie and weight charts, sample data"></a>

Vue 3 · uni-app · uniCloud · Canvas &nbsp; · &nbsp; [Daily tracking and weekly reports](projects/health-miniapp/) · [Weekly report](projects/health-miniapp/weekly-report.js)

---

[Download the portfolio](https://github.com/jw-Zhang04/portfolio/archive/refs/heads/main.zip) and open `index.html` offline.

Run from the repository root with Python 3.11+ for Tablut and Node.js 24+ for the other projects. Each project includes its own test instructions.

```sh
python projects/tablut/play.py
node projects/panolayout/project.mts
node --test projects/ai-ems/core.test.js projects/health-miniapp/report.test.js
```
