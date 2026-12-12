# Jiawei Zhang · 开发作品集

[在线演示](https://sparkle0825.top/) · [English](README.en.md) · [下载离线版](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

## [PanoLayout 全景标注平台](projects/panolayout/) · 开发中

同一张全景图里，有人把客厅和餐厅画成一个空间，有人沿门洞把它们分开。我在开发一套离线标注工具，让研究者能比较这些差异。

[PanoAnnotator](https://doi.org/10.1145/3283289.3283304) 从自动估计的房间轮廓开始，由人修订。[ZInD](https://openaccess.thecvf.com/content/CVPR2021/html/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.html) 的标注流程把多个视角的布局对齐，生成户型图。PanoLayout 关注同一视角下不同人的判断。每个人独立起稿，复核时可以对照原始点击、几何调整和分房方式。

TypeScript · Electron · React · Three.js　[查看演示](https://sparkle0825.top/#panorama)

## [Tablut 对弈程序](projects/tablut/)

每方整局只有 60 秒。攻方要抓住王，守方要把王送到边线。我在 PUCT 搜索的基础上分别设计了两套策略，攻方在落子前检查王的逃生路线，守方用自我对弈数据训练局面评估模型。

- 执攻对阵 8 种守方程序，32 局取得 **26 胜、2 和、4 负**。
- 执守在同一组 14 局赛程中，重训版得到 **23/28 分**，普通 PUCT 得到 14/28 分。

Python · NumPy · PUCT　[查看策略和复盘](https://sparkle0825.top/#tablut)

## 团队项目

| 项目 | 我负责的部分 | 技术与演示 |
| --- | --- | --- |
| [AI-EMS 教务系统](projects/ai-ems/) · 2026 | 把周期课程展开到具体日期，检查教室和学生的时间冲突。 | Vue 3 · uni-app · uniCloud · [排课](https://sparkle0825.top/#timetable) |
| [健康记录小程序](projects/health-miniapp/) · 2024–2025 | 团队在 2024 年做出初版。2025 年我在此基础上开发七日周报，负责云函数和图表。 | uni-app · uniCloud · Canvas · [周报](https://sparkle0825.top/#weekly) |

## 运行

解压后直接打开 [index.html](index.html)。每个项目的说明、演示和配图都放在对应的项目目录。使用 Node.js 运行[测试](tests/examples.test.js)无需安装依赖。

```sh
node --test tests/examples.test.js
```
