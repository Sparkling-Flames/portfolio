# Jiawei Zhang · 开发作品集

[在线作品集](https://sparkle0825.top/?lang=zh) · [English](README.md) · [下载离线版](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

**三维视觉 · 博弈搜索 · 应用开发**

本仓库收录项目说明、实验结果和交互演示。演示采用模拟数据或实验棋谱，可直接在浏览器中运行。

## [PanoLayout 全景标注平台](projects/panolayout/README.zh-CN.md) · 开发中

面向 360° 室内全景图的离线三维布局标注与专家复核系统。我开发的轮廓匹配算法允许标注者选择不同起点、绘制方向和转角数量。复核者可以逐段追溯实墙、门洞和局部转折在每份原稿中的位置。

**几何验证**覆盖 **101 张全景图的 199 份手绘稿**。一个案例中，正交调整保留了所有墙角，凹口深度却减少约 42%。我引入转折深度和地面位移约束，复测时系统拦截了这次调整。

TypeScript · Electron · React · Three.js · SQLite

[对比多人标注](https://sparkle0825.top/?lang=zh#panorama) · [方法与验证](projects/panolayout/README.zh-CN.md)

## [Tablut 对弈引擎](projects/tablut/README.zh-CN.md)

受围棋程序 KataGo 启发，我将 PUCT、动态时间分配与搜索树复用用于 9 × 9 Tablut。针对非对称的攻守目标，我为攻方设计了动态反驳搜索，为守方训练了基于自我对弈的逻辑回归估值模型。

**对局结果**采用每方整局 60 秒的统一规则。执攻对阵两款公开源码的 Java 引擎，两轮合计 **16 战全胜**。其中 8 局计入下表的第二轮攻方实验。

| 配对实验 | 胜 / 和 / 负 | 得分 | 对照版本 |
| --- | ---: | ---: | --- |
| 攻方 · 8 种对手，32 局 | 26 / 2 / 4 | **54/64** | 重训估值版 · 50/64 |
| 守方 · 14 局 | 11 / 1 / 2 | **23/28** | 基础 PUCT · 14/28 |

Python · NumPy · PUCT

[第 27 手复盘](https://sparkle0825.top/?lang=zh#tablut) · [分对手战绩](projects/tablut/README.zh-CN.md#对照结果)

## [AI-EMS 教务系统](projects/ai-ems/README.zh-CN.md) · 团队项目

系统将排课、请假审批和考勤关联到具体课次。教务助手检索校规，结合学生本人的请假和考勤记录解释结果。教师一次审批即可更新出勤率与缺勤提醒，重复保存点名表时系统会保留已批准的请假状态。

**我负责排课冲突检测。** 云函数将周期课表展开为实际课次，逐节检查教室和学生的时间冲突，允许不同教学周共享同一教室和时段。

Vue 3 · uni-app · uniCloud · DeepSeek / OpenAI

[体验考勤与排课](https://sparkle0825.top/?lang=zh#timetable)

## [健康记录微信小程序](projects/health-miniapp/README.zh-CN.md) · 团队项目

团队于 2024 年完成初版。2025 年重构时，我们统一了首页和详情页的评分规则，并将个人资料中的体重更新同步到称重历史，免去周报的重复录入。

**我负责七日周报云函数和 Canvas 图表。** 周报按天汇总饮食与运动，保留当天最新的体重记录并计算整周变化。重新打开页面时，先显示缓存图表，再从云端更新。

Vue 3 · uni-app · uniCloud · Canvas

[对比评分与七日周报](https://sparkle0825.top/?lang=zh#weekly)

## 本地运行

解压后打开 [index.html](index.html)，点击右上角“中文”切换语言。[测试](tests/examples.test.js)可直接使用 Node.js 运行，无需安装依赖。

```sh
node --test tests/examples.test.js
```
