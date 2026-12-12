# Jiawei Zhang · 开发作品集

[在线作品集](https://sparkle0825.top/) · [English](README.en.md) · [下载交互演示](https://github.com/Sparkling-Flames/portfolio/archive/refs/heads/main.zip)

最早做健康周报时，我需要决定怎样合并同一天的多条记录。后来做全景标注工具，我遇到了相反的问题。三个人都画出了同一对墙角，合并后却可能出现一段谁都没画过的墙。现在我会把程序做判断时用到的证据留下来，让人能回到原稿或棋局里核对。

| 项目演示 | 我做的部分 | 示例源码 |
| --- | --- | --- |
| [PanoLayout 全景标注](https://sparkle0825.top/#panorama) | 设计离线任务收发和逐段复核，保留原始点击与规整建议 | [panorama.js](examples/panorama.js) |
| [Tablut 棋局搜索](https://sparkle0825.top/#tablut) | 给攻方加入动态反驳检查，验证对手能否在三手内强制获胜 | [tablut.js](examples/tablut.js) |
| [AI-EMS 教务系统](https://sparkle0825.top/#timetable) | 实现排课冲突检查，处理修改课程和时间边界 | [timetable.js](examples/timetable.js) |
| [健康记录小程序](https://sparkle0825.top/#weekly) | 编写七日周报云函数，在小程序中绘制图表 | [weekly.js](examples/weekly.js) |

## 两个墙角之间有墙吗？

**PanoLayout 1.2.1 · 2026 年 12 月 · TypeScript、Electron、React、Three.js**

![三份合成平面图。左图两点之间多了一个角，中图直接画墙，右图用虚线封闭门洞。](figures/walls.svg)

图中三份原稿都有 A、B 两点，只有中间一份画了连接它们的实墙。左图多了一个拐角，右图的虚线是分隔两个房间时画的门洞封口。只统计每个墙角出现的次数，会丢掉这个区别。

我在[复核模块](https://github.com/Sparkling-Flames/Panorama-Annotation-Platform/blob/main/desktop/src/consensus/index.ts#L43-L79)里分别统计两端同时出现、直接成墙和门洞封口。程序沿每份原稿的轮廓检查两点是否相邻，反向绘制和首尾相接也算。演示从已经匹配的墙角开始，可以切换到三份原稿都多画了一个转角的例子，或拖动墙脚查看投影距离。

我把原先依赖服务器的流程拆成两个离线 Windows 程序。PanoProject 负责分发任务和回收复核，PanoLabel 保留原始点击，让标注者预览、采纳或撤销正交规整建议。1.2.1 试标版还限制了手选范围内的角点位移。超出限制时，程序保留原稿。GitHub 上提供[桌面端源码](https://github.com/Sparkling-Flames/Panorama-Annotation-Platform/tree/main/desktop)。

## 第 27 手为什么要换

Tablut 的守方只要让王走到棋盘边线就能获胜。做攻方搜索时，我遇到一个麻烦。即便一手棋在搜索树里的平均估值很高，守方也可能只需要找到一条路就能脱身。

我的做法是先用 PUCT 搜索，再用一部分时间复核候选着法。固定复核会同时考虑平均估值和对手最不利的回应。动态检查接着问，守方有没有一步棋，能让攻方接下来无论怎样应对都来不及阻止王逃走？

在与 Philipp Kurz 编写的程序对局时（种子 13405），第 27 手的固定复核建议走 **F5 → F3**。如果按这个建议落子，王可以从 D5 移到 D4。此时攻方有 82 种合法应对，但每一种都挡不住王下一手到达边线。

实战选择了 **C8 → B8**。这个走法通过了同样的短程检查。网页可切换两手棋，选择任意一种应对逐步复盘。原程序用 Python 写成，这里的 JavaScript 版本只保留复盘需要的规则、棋谱前缀和反驳搜索。

这次对照实验包含两种对手、每种 8 个种子，每个版本各下 16 局。按胜 2 分、和 1 分计算，固定版得 14 分，动态版得 26 分。动态检查只直接改过一次着法，且两版在对应的两局中都获胜。这一手能解释一个局面中的选择，无法单独解释整组分差。

## 两个团队项目

### 健康记录小程序 · 2025 年 12 月

我负责七日周报的云函数和图表页面。多条饮食和运动记录按天分别累加，体重取当天最后更新的值。漏记体重的日子保留空值，折线也相应断开。在线示例可以增加一餐，或在同一天再次记录体重。

### AI-EMS · 2026 年 5 月

我参与教务系统开发，给排课流程加入了冲突判断。周期课程先展开到实际日期。对同一天的两节课，只有时间重叠，且共用教室或面向同专业同年级学生时，才会发生冲突。试着把第二节课的开始时间从 09:40 调到 10:00。

## 在本地运行

下载仓库并解压，直接打开 [index.html](index.html)。这四个示例用 JavaScript 重现项目中的具体功能，使用虚构的健康和课程记录、合成几何坐标以及一段实验棋谱。网页不连接业务后端。

用 Node.js 运行[测试](tests/examples.test.js)，无需安装依赖。

```sh
node --test tests/examples.test.js
```
