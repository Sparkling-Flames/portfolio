# PanoLayout 全景标注平台 · 开发中

[全部项目](../../README.zh-CN.md) · [English](README.md) · [中文网站](https://sparkle0825.top/?lang=zh#panorama)

**同一个房间，多人独立绘制，逐段对照。** 平台保留各人的原稿，让复核者能直接看出空间划分的差异来自哪一处门洞、短墙或转角。

![PanoLabel 标注与实时三维重建](assets/editor-zh.jpg)

在 PanoLabel 里依次点选墙角，右侧会实时显示带纹理的三维房间。

![PanoProject 对照原稿和共识轮廓](assets/review-zh.jpg)

在 PanoProject 中导入三份标注，叠加查看个人原稿（粉色）与共识轮廓（蓝色）。

![墙段复核与墙角细节](assets/group-zh.jpg)

选中一段墙，复核者可以对照平面图、两端墙角的放大图和各份原稿。

*截图来自实际运行的 1.6.0 桌面应用。自动化操作在 Poly Haven 的 [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02) 实拍全景（[CC0](https://polyhaven.com/license)）上完成了三份练习标注，分别定稿、导出并导入项目端。*

## 两款离线桌面应用

- **PanoLabel** 供标注者使用。可以分别勾画门洞两侧的空间，在三维视图中检查房间形状，并选择要采用的几何调整。
- **PanoProject** 负责分发任务、回收原稿和对照复核。原始点击、几何调整和专家修订分别保存，便于追溯。

我设计的匹配算法比较每个墙角顶部和底部在球面上的方向，自动尝试不同的绘制起点和顺序。某份图里多画了一个转角，算法可以跳过它，后面的墙段仍能与其他原稿对应。

## 与 PanoAnnotator 和 ZInD 的流程对照

| 项目 | 标注者怎么画 | 要解决的问题 |
| --- | --- | --- |
| [PanoAnnotator](https://doi.org/10.1145/3283289.3283304) | 从程序估计的初始布局开始编辑，结合图像特征调整几何形状。 | 用一张室内全景图还原三维房间。 |
| [ZInD 的标注流程](https://openaccess.thecvf.com/content/CVPR2021/papers/Cruz_Zillow_Indoor_Dataset_Annotated_Floor_Plans_With_360deg_Panoramas_and_CVPR_2021_paper.pdf#page=4) | 可以修改预测结果，也可以直接描绘房间、门窗和开口。 | 把不同位置拍到的房间布局拼成住宅户型图。 |
| PanoLayout | 多人独立打开同一张未标注的全景图，可以分别圈出门洞两侧的空间，再选择要不要调整几何形状。 | 比较人们怎样划分空间、哪些细节容易被忽略，以及几何修正改变了什么。 |

TypeScript · Electron · React · Three.js · SQLite

## 运行几何计算

[命令行入口](project.mts) 直接调用桌面端的[轮廓编辑](src/editor/editing.ts)和[几何模块](src/geometry/)，依次完成闭合、校验、三维投影和规整。可修改 [room.json](room.json)，每行依次为归一化横坐标、墙角顶部和底部的纵坐标。输出包含原始投影和调整建议。使用 Node.js 24 或更高版本，在仓库根目录运行

```sh
cd projects/panolayout
node project.mts
node --test src/geometry/geometry.test.ts src/geometry/gentle.test.ts src/editor/viewport.test.ts
```
