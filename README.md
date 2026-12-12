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

**学生关心这次请假会不会算缺勤，老师关心点名时要不要再改一次。** 我们让假条、考勤和缺勤提醒共用同一条课次记录。

学生可以问 AI 教务助手“这次请假算缺勤吗？”助手会查找校规，结合本人的请假进度和考勤作答。老师批假后，系统把这节课从应到课次里扣除，更新需要跟进的学生名单。即使老师重新保存全班点名表，也不会覆盖已经批准的假条。

我负责排课冲突检查。按实际日期逐节核对后，两门课可以在不同教学周共用同一间教室和时段，学生撞课也能在保存前查出来。

Vue 3 · uni-app · uniCloud Serverless · DeepSeek / OpenAI　[看一张假条怎样影响师生两端](https://sparkle0825.top/#timetable)

## [健康记录小程序](projects/health-miniapp/) · 团队项目

**更新一次体重，就能在周报里看到这次称重。** 2024 年我们做了第一版微信小程序。2025 年我负责七日周报，把个人资料、饮食和运动记录按天对齐，用户不用为了画趋势图再填一遍体重。

重构时我们还解决了两页算分不一致的问题。当天摄入量达到目标的 83.3% 时，旧首页的摄入项给 20 分，详情页却只给 10 分。现在两页共用同一套规则，同一份记录都给 10 分。

Vue 3 · uni-app · uniCloud Serverless · Canvas　[比较评分与周报](https://sparkle0825.top/#weekly)

## 本地运行

解压后用浏览器直接打开 [index.html](index.html)。演示使用合成数据或实验棋谱。用 Node.js 运行[测试](tests/examples.test.js)无需安装依赖。

```sh
node --test tests/examples.test.js
```
