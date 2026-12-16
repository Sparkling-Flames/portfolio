# Jiawei Zhang · 部分项目选集

### [浏览个人网站 ↗](https://sparkle0825.top/?lang=zh)　·　[▶ 观看 PanoLayout 演示 · 2:10](https://sparkle0825.top/?lang=zh#panorama)

[English](README.md)

## [PanoLayout 全景标注平台](projects/panolayout/README.zh-CN.md) · v1.1.0

我开发了两款离线桌面工具，供多人独立标注同一张全景图。平台对齐各份轮廓，找出共识图中没有人直接画过的墙段，帮助复核者找回遗漏的转角。

[![播放 PanoLayout 双端演示](projects/panolayout/assets/editor-zh.jpg)](https://sparkle0825.top/?lang=zh#panorama)

Electron · React · Three.js · SQLite &nbsp; · &nbsp; [标注与复核流程](projects/panolayout/README.zh-CN.md) · [几何规整](projects/panolayout/src/geometry/fit.ts) · [Windows x64](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.1.0)

## [Tablut 对弈引擎](projects/tablut/README.zh-CN.md)

**每方整局 60 秒，执攻对阵两款开源 Java 引擎，16 战全胜。** 受围棋程序 KataGo 启发，我在搜索中加入了识别强制突围的动态反驳机制，并为攻守双方分别训练轻量估值模型。

| Python 源码 | 模型规模 | 在已有自博弈棋谱上的 CPU 拟合时间 |
| --- | --- | --- |
| 单文件 **27 kB** | 攻守合计 **66 个系数** | 两套模型合计 **0.32 秒**，取 5 次测试中位数 |

训练使用 NumPy，实战只需 Python 标准库。

[搜索方法、计时与对照实验](projects/tablut/README.zh-CN.md) · [对弈引擎](projects/tablut/engine.py)

## [AI-EMS 智能教务系统](projects/ai-ems/README.zh-CN.md) · 2026

团队开发的**教务助手能结合校规和个人记录回答问题**。学生可以查看请假对自己出勤率的影响，教师可以按课程查看匿名评教的六项评分和文字反馈。我负责排课服务，按实际授课日期检查教室和学生的时间冲突。

<a href="https://sparkle0825.top/?lang=zh#timetable"><img src="projects/ai-ems/assets/assistant.png" width="47%" alt="学生端教务问答，示例数据"></a>
<a href="projects/ai-ems/README.zh-CN.md"><img src="projects/ai-ems/assets/reviews.png" width="47%" alt="六项课程评分，示例数据"></a>

Vue 3 · uni-app · uniCloud · DeepSeek / OpenAI &nbsp; · &nbsp; [智能问答与排课服务](projects/ai-ems/README.zh-CN.md) · [排课服务](projects/ai-ems/schedule.js)

## [健康记录微信小程序](projects/health-miniapp/README.zh-CN.md) · 2024–2025

团队在 2024 年完成初版，支持记录饮食、运动和体重。2025 年我开发了**七日周报云函数和 Canvas 体重曲线**。日常记录自动汇入周报，在个人资料中更新的体重也会同步记入当天。

<a href="https://sparkle0825.top/?lang=zh#weekly"><img src="projects/health-miniapp/assets/home.png" width="34%" alt="每日概览，示例数据"></a>
<a href="projects/health-miniapp/README.zh-CN.md"><img src="projects/health-miniapp/assets/report.png" width="34%" alt="七日周报，示例数据"></a>

Vue 3 · uni-app · uniCloud · Canvas &nbsp; · &nbsp; [每日记录与周报](projects/health-miniapp/README.zh-CN.md) · [周报计算](projects/health-miniapp/weekly-report.js)

---

[下载作品集](https://github.com/jw-Zhang04/portfolio/archive/refs/heads/main.zip)后打开 `index.html` 即可离线浏览。

在仓库根目录运行。对弈只需 Python 3.11+，其余命令使用 Node.js 24+。各项目目录另附测试和使用说明。

```sh
python projects/tablut/play.py
node projects/panolayout/project.mts
node --test projects/ai-ems/core.test.js projects/health-miniapp/report.test.js
```
