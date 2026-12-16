# PanoLayout 全景标注平台 · v1.1.0

[全部项目](../../README.zh-CN.md) · [English](README.md) · [中文网站](https://sparkle0825.top/?lang=zh#panorama)

我开发了两款离线桌面工具，供多人独立标注同一张全景图。平台对齐各份轮廓，找出共识图中没有人直接画过的墙段，帮助复核者找回遗漏的转角。

**[▶ 观看 PanoLayout 演示 · 2:10](https://sparkle0825.top/?lang=zh#panorama)**

00:22 独立绘制　·　01:07 短墙复核　·　01:50 门洞分房

![PanoLabel 标注与实时三维重建](assets/editor-zh.jpg)

在 PanoLabel 中标出墙角，右侧同步重建带纹理的三维房间。

![PanoProject 对照原稿和共识轮廓](assets/review-zh.jpg)

粉色原稿在窗边多画了一个转角。蓝色共识轮廓把这段墙连成了直线。

![墙段复核与墙角细节](assets/group-zh.jpg)

三份练习稿都标出了 A 和 B。两份直接连墙，另一份在中间保留了转角。

*演示与截图记录的是桌面构建 1.11.0。以下说明适用于新版 v1.1.0。自动化操作在 Poly Haven 的 [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02) 实拍全景（[CC0](https://polyhaven.com/license)）上完成了三份练习标注，分别定稿、导出并导入项目端。*

[Windows x64](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/releases/tag/v1.1.0) · [完整平台源码](https://github.com/jw-Zhang04/Panorama-Annotation-Platform) · [争议墙段筛选](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/blob/main/desktop/src/consensus/disputes.ts) · [定稿与原稿偏差](https://github.com/jw-Zhang04/Panorama-Annotation-Platform/blob/main/desktop/src/evidence/geometry.ts)

## v1.1.0 的复核改进

上图中有两份原稿直接连接 A、B。新版还可以筛出另一种更难发现的情况：共识把两端连成了墙，却没有一份原稿这样画。复核者可以逐份查看中间的转折，叠加原稿并恢复遗漏的墙角。

复核者在独立副本中预览规整和层高调整。保存前可以核对墙角端点相对共识和首稿的最大位移，原始标注和修订依据分别保留。

## 两款离线桌面应用

- **PanoLabel** 支持门洞两侧分别描绘、原图像素坐标微调和三维预览。整圈规整后，可选取一个墙角作为层高基准，保持墙脚位置不变。
- **PanoProject** 分发任务，回收独立首稿，分别统计墙角与墙段的支持人数。复核者可以选取个人稿或共识，在副本上修改，记录依据并导出专家定稿 JSON。原稿始终保留。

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

示例会以第一个墙角为基准，调用[层高调整](src/geometry/level.ts)。只有整圈规整符合条件时才输出 `levelled`，可与 `proposal` 对照墙脚坐标和高度。
