---
page_id: bioimaging-evidence.md
title: 细胞成像与纳米颗粒证据
kind: entry
aliases:
- 细胞成像
- 生物成像
- 细胞共定位
- NTA
- MTT
- Pearson 共定位
keywords:
- g-Odots
- HeLa
- QAO
- DiKTa
- 溶酶体
- 线粒体
description: 按粒子组成、细胞实验条件和来源页核对粒径、存活率与共定位。
legacy_kind: dataset
---

# 细胞成像与纳米颗粒证据


[[sharma-2026-indolo-qao-imaging|吲哚并合QAO／SQAO]] 从分子溶液光物理进入水相g-Odots及HeLa成像。下表分别登记粒径、PDI、MTT与Pearson相关系数；查看数值时一并读取颗粒组成、染料、浓度和孵育时间。水相PL及延迟寿命仍在 [[spectral-evidence|光物理数据]] 中查询。

## 粒子与细胞测量

{{records:bioimaging}}

本批记录中，NTA的142／170 nm属于未修饰与TPP修饰颗粒；MTT的69.7%／88.1%与各自颗粒浓度上限同时报告，正文该段未明示细胞系和暴露时间，表中保留缺项。HeLa共定位则有不同的孵育与染料条件，不将两类实验的细胞条件互相填补。[^particles]

## 共定位随条件变化

Figure 6d为未修饰pN-SQAO颗粒孵育6 h后，与LysoTracker Blue DND-22继续1 h的对照；Figure 6e为TPP修饰颗粒孵育24 h后，与MitoView 405继续1 h的对照。染料浓度100 nM由原图正文核对，颗粒红通道／染料蓝通道分别以488／405 nm激发。这些条件只用于对应的图组，不能自动推广到所有补图或MTT测量。[^images]

共聚焦图像提供空间共定位证据，水相瞬态PL提供延迟发光证据；不把水相τd直接写成细胞内测得的τd。作者以时间相关共定位讨论胞内定位变化，所提出的溶酶体逃逸解释与其具体图表一起阅读。[^images]

## 沿骨架和平台关联

- [[si-2025-red-dikta-imaging|DiKTa红色g-Odots]] 是QAO成像论文的直接引用，便于对照发射体、粒子平台与细胞测试。
- [[yuan-2019-qao|QAO母核]] 与 [[pu-2025-sulfur-lock|硫桥锁定]] 则连接分子骨架设计和发光变化。分子层面的结构规律与颗粒、细胞结果各有来源。

## 来源信息

[^particles]: [Sharma等，电子页9，颗粒表征、NTA和MTT主文](/moegirl-demo/raw-assets/papers/sharma-2026-indolo-qao-imaging.pdf#page=9)。
[^images]: [同文电子页10，Figure 6、图注与共定位讨论](/moegirl-demo/raw-assets/papers/sharma-2026-indolo-qao-imaging.pdf#page=10)。补充文件未取得的项目以主文转述定位，缺失读数不补填。
