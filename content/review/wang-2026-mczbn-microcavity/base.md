---
page_id: wang-2026-mczbn-microcavity.md
kind: entry
title: mCz-BN 平面微腔的低阈值光泵 ASE
description: 对照裸波导和三种平面 DBR 微腔的 ASE 阈值、膜厚、光谱及光泵稳定性。
aliases:
- mCz-BN（Wang 2026微腔）
- Bin Wang 2026
- '0731'
- 10.1039/d6tc00341a
keywords:
- mCz-BN
- mCBP
- ASE
- 平面微腔
- Fabry–Pérot
- DBR
- Purcell
legacy_kind: paper
---

# mCz-BN 平面微腔的低阈值光泵 ASE


Wang 等在玻璃波导和双 DBR 平面 Fabry–Pérot 微腔中研究 mCz-BN 的放大自发辐射（ASE）。Fig. 1a 给出 mCz-BN 结构，外部间位咔唑芳基与 [[liu-2022-tph-bn|Liu 等 Ref. 20 的 mCz-BN]] 一致。Wang 的 mCBP 共蒸镀膜按 30∶1 速率比称名义约 3 vol%。Liu 的对照为 3 wt% 掺杂膜及直接 OLED，掺量的分母和激发方式分别记。[^prep][^design][^refs]

## 薄膜光物理

稀溶液吸收主峰 473 nm、肩峰 446 nm，PL 峰为 495 nm，主文转述 Fig. S2。共蒸镀膜的 mCz-BN 吸收峰为 478 nm，光激发稳态 PL 峰为 494 nm（FWHM 约 30 nm），PLQY 为 81%，无腔膜单指数约 7.2 ns。由量子产率和寿命估算 k_r ≈ 1.1 × 10⁸ s⁻¹ 与 k_nr ≈ 2.6 × 10⁷ s⁻¹。主文把稳态 PL 峰处和波导 ASE 峰处的受激发射“截面”计算值分别印为 4.8 × 10⁻¹⁷ 与 3.3 × 10⁻¹⁷ cm⁻²，单位按原文标注，等待补充谱核对。[^prep][^design]

## 波导和三种平面微腔

所有测量在室温空气中用 355 nm、约 1 ns、50 Hz 的光泵。裸波导按条形激发收集边缘发光，微腔用圆光斑激发并采表面发光。样品 A 的低泵浦边缘发光中心为 499 nm（FWHM 42 nm），和独立稳态 PL 的 494 nm 分别查阅。[^design][^gain][^method]

| 样品 | 有机层和腔体 | 反射腔模 | ASE 阈值（μJ/cm²） | ASE 峰／FWHM |
| --- | --- | ---: | ---: | --- |
| A | 100 nm，玻璃上的裸波导 | — | 66.1 | 509／7.2 nm |
| B | 115 nm，平面双 DBR | 496 nm | 3.62 | 500／2.2 nm |
| C | 130 nm，平面双 DBR | 515 nm | 2.82 | 517／1.85 nm |
| D | 145 nm，平面双 DBR | 531 nm | 3.93 | 534／1.8 nm |

A 的变条长法近阈净增益约 13.0 cm⁻¹，沿未泵区衰减给传播损失约 19.6 cm⁻¹。用约 30% 模场限制因子反推材料增益约 97.8 cm⁻¹，截面和粒子数近似值给理论约 360 cm⁻¹。B 为玻璃／底 TiO₂/SiO₂ DBR（31 层）／有机层／顶 ZnS/MgF₂ DBR（9 层），在 496 nm 的反射模宽约 2.4 nm，对应 Q 约 207。B 的 3.2 ns 衰减与无腔 7.2 ns 推得寿命比 2.25。作者将物理变化与腔反馈、模体积及 Purcell 增强联系起来。[^design][^gain][^b]

B 的阈值证据来自输出非线性增长、谱宽约 2.7→2.2 nm，以及远场角宽 31.1°→16.3°。持续受光时，B 的 ASE 强度 T50 为 123 min，A 在 3 min 内下降到一半。Fig. 4b 为室温空气下、各自略高于阈值的连续泵浦曝光，T50 的观测对象为 ASE 强度。不同腔厚观察到三个离散峰 500、517、534 nm，作者据此讨论可通过腔厚进行调谐。这里记录的是三个光泵样品。[^b][^stability][^cd]

## 相关研究

- [[tang-2024-czbnph-lasing|双苯基 CzBNPh 的二阶 DFB 激光]] 与 [[tsagaantsooj-2025-czbn-lasing|叔丁基和苯基 CzBN 的 ASE／DFB]] 是 Refs. 17、18。其激光器分别采用 DFB 光栅，本篇采用 Fabry–Pérot 平面微腔来比较实测 ASE。[^prep][^refs]
- [[liu-2022-tph-bn|mCz-BN 的原始材料和 OLED 对照]] 是 Ref. 20。按 Fig. 1a 与前作 Scheme 1 对应结构，前作电激发寿命和本篇光泵 ASE 稳定性分别解读。[^design][^refs]


## 光学增益专题入口

[[organic-laser-evidence|光学增益与阈值专题]] 连接本研究与光泵ASE、DFB原始研究。实测光谱／器件与电泵阈值模型按原实验和模拟设置分别阅读。

## 来源信息

[^prep]: Bin Wang 等，*J. Mater. Chem. C* 14（2026），15076–15084。[RSC 正式版](https://doi.org/10.1039/d6tc00341a) · [电子页 1，题录](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=1) · [电子页 2，设计、光物理和引文](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=2)。本次未取得补充 PDF 原件，转述值沿主文页定位。
[^design]: 同文，[电子页 3，Fig. 1、波导结果和DBR配置](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=3)。
[^gain]: 同文，[电子页 4，Fig. 2、波导阈值和增益](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=4)。
[^b]: 同文，[电子页 5，Fig. 3、样品B的阈值/反射/瞬态](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=5)。
[^stability]: 同文，[电子页 6，Fig. 4、发散角和ASE光泵稳定性](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=6)。
[^cd]: 同文，[电子页 7，Fig. 5、样品C/D](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=7)。
[^method]: 同文，[电子页 8，名义体积分数及光泵方法](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=8)。
[^refs]: 同文，[电子页 9，Refs. 17、18、20](/moegirl-demo/raw-assets/papers/wang-2026-mczbn-microcavity.pdf#page=9)。
