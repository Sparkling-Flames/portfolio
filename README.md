# Jiawei Zhang · 开发作品集

[在线演示](https://sparkle0825.top/) · [English](README.en.md) · [下载离线版](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

## [PanoLayout 全景标注平台](projects/panolayout/) · 开发中

我做了一套离线标注工具，让多人独立在同一张全景图上画出房间的三维布局。**平台会自动对齐每个人的轮廓**。复核者点一段墙，就能查到谁画了实墙、谁标了门洞、谁在中间多画了一个转角。

[PanoAnnotator](https://doi.org/10.1145/3283289.3283304) 先估计房间布局，再由人编辑。[ZInD](https://openaccess.thecvf.com/content/CVPR2021/html/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.html) 的标注流程把多个视角的布局拼成户型图。PanoLayout 侧重比较人们对同一处结构的判断，因此保留每个人最初的落点和后续调整记录。

我用 199 份手绘稿检查几何修正，发现有一次调直墙面后，墙角一个没少，凹口却浅了约 42%。现在算法会检查凹口深度和墙角在地面上的位移，拦下这类修改。

TypeScript · Electron · React · Three.js　[对比三份标注](https://sparkle0825.top/#panorama)

## [Tablut 对弈引擎](projects/tablut/)

**每方整局 60 秒，执攻对阵两款公开源码的 Tablut 引擎，16 战全胜。** 在统一规则下，两轮合计对阵 Philipp Kurz 和 Randy Li 的引擎各 8 局。

我借鉴围棋程序 KataGo 的搜索思路，把更多时间留给难分高下的几手棋。Tablut 的国王只要走到边线就赢。为了防止攻方漏算一条逃生路线，我设计了**动态反驳搜索**，让程序在落子前先替对手找出能赢的走法。

在一盘棋的第 27 手，程序发现按原计划走，国王只要向前一步，攻方接下来 **82 种应对都拦不住它**。程序当场换了招。

Python · NumPy · PUCT　[第 27 手复盘](https://sparkle0825.top/#tablut) · [8 种对手的完整战绩](projects/tablut/#对照结果)

## [AI-EMS 教务系统](projects/ai-ems/) · 团队项目

学生一次请假可能涉及多节课。系统会逐节更新考勤，假条撤销后恢复原记录。教务助手会检索校内规定，结合学生自己的课表和考勤作答，并列出引用的资料。

**我负责排课冲突检测。** 两门课都安排在周一上午，只要教学周错开，就可以用同一间教室。我在云函数中按实际日期核对整学期的课表，遇到冲突时给出日期、时段和原因。

Vue 3 · uni-app · uniCloud　[试排一节课](https://sparkle0825.top/#timetable)

## [健康记录小程序](projects/health-miniapp/) · 团队项目

2024 年，我们做出了第一版微信小程序，用每餐的分量和运动记录估算热量摄入与消耗。2025 年，我在初版上增加了**七日周报**，负责云函数和图表。

周报把饮食、运动和体重按天对齐，自动计算日均摄入和一周内的体重变化。用户补记一餐或修改一次称重，就能看到它对整周统计的影响。

Vue 3 · uni-app · uniCloud · Canvas　[查看七日周报](https://sparkle0825.top/#weekly)

## 本地运行

解压后用浏览器直接打开 [index.html](index.html)。演示使用合成数据或实验棋谱。用 Node.js 运行[测试](tests/examples.test.js)无需安装依赖。

```sh
node --test tests/examples.test.js
```
