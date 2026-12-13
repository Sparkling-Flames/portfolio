# PanoLayout 全景标注平台 · 开发中

[全部项目](../../README.zh-CN.md) · [English](README.md) · [中文网站](https://sparkle0825.top/?lang=zh#panorama)

**同一个房间，多人独立绘制，逐段对照。** 平台保留各人的原稿，让复核者能直接看出空间划分的差异来自哪一处门洞、短墙或转角。

![在 PanoProject 中对照个人标注、多人共识和参考轮廓（示例数据）](assets/review.jpg)

粉色是选中的个人标注，蓝色是多人共识，黄色虚线是参考轮廓。复核者可以切换图层，在全景图和俯视图中核对同一处偏差。

![PanoLabel 全景标注与三维预览界面](assets/editor.jpg)

*PanoLabel 编辑器，使用 Poly Haven 的 [Brown Photostudio 02](https://polyhaven.com/a/brown_photostudio_02) 实拍全景（[CC0](https://polyhaven.com/license)）。标注者在左侧点选墙角，右侧三维模型同步更新。*

![网页端标注与局部放大](assets/online.jpg)

网页端选中一个墙角后，可以同时查看局部细节和带纹理的三维模型。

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

[几何计算示例](demo.js) · [测试](../../tests/examples.test.js)
