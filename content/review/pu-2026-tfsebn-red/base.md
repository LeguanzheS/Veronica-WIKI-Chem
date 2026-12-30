---
page_id: pu-2026-tfsebn-red.md
kind: entry
title: tFSeBN 的硒嵌入红光发射与双角色敏化 OLED
description: 分开记录 tFSeBN 的 10,000 cd/m² 直接器件、含 tFSeBN 的 RBNO2 纯红敏化器件，以及 FSeBN 晶体代理。
aliases:
- Yexuan Pu 2026
- tFBN
- tFSBN
- tFSeBN
- FSeBN
- RBNO2
- 10.1038/s41377-026-02220-w
keywords:
- 硒嵌入
- 硫
- 红光 OLED
- DMIC-TRZ
- RISC
- 高亮度
- 超荧光
- 晶体代理
legacy_kind: paper
---

# tFSeBN 的硒嵌入红光发射与双角色敏化 OLED


Pu 等在 tFBN 骨架上分别嵌入硫、硒，所得 tFSBN 和 tFSeBN 在稀甲苯发射 621 和 607 nm。tFSeBN 的 1 wt% 直接器件在 10,000 cd/m² 保持 25.6% EQE，CIE 为 (0.64, 0.36)。用 tFSeBN 另作敏化剂并以 RBNO2 为末端时，获得 CIE (0.70, 0.30) 和最高 28.5% 的峰值 EQE。两组对应不同器件配方。[^scope][^direct][^hf]

## 化合物身份、构型与计算

单晶材料为 tFBN、tFSBN 和 FSeBN。作者未获得目标 tFSeBN 单晶，转而测量少两个叔丁基的 FSeBN，用它作为含硒骨架的构型参照。Fig. S13 给两个含硒实体的溶液光谱对照。Fig. 2a 中硫和硒晶体的代表平面二面角为 178.1° 和 171.9°，含硒晶体 MPP 为 0.28 Å。tFSeBN 膜和器件仍使用实际目标发光体。[^crystal]

| 发光体 | 计算 S₁–T₁ / S₁–T₂ SOC（cm⁻¹，Fig. 2c） | TD-DFT ΔE_ST（eV） | SCS-CC2 ΔE_ST（eV） | 77 K 实验 ΔE_ST（eV） |
|---|---|---:|---:|---:|
| tFBN | 0.04 / 0.03 | 0.39 | 0.10 | 0.12 |
| tFSBN | 0.07 / 0.07 | 0.32 | 0.10 | 0.06 |
| tFSeBN | 0.16 / 1.41 | 0.31 | 0.09 | 0.08 |

对 tFBN，正文把两通道写为 0.03／0.04 cm⁻¹，顺序与 Fig. 2c 的蓝、红图例不同，两处分别保留。对 tFSeBN，计算的高通道 SOC 和较小的实验 ΔE_ST 支持作者的快 RISC 解释。SI 的折叠／平面 PTZ、PSeZ 模型用来解释构型对轨道对称性的影响，其计算值不作为 tFSeBN 实测速率。[^theory]

## 溶液与 1 wt% DMIC-TRZ 膜

| 发光体 | 298 K 甲苯吸收／PL／FWHM（nm） | 膜 PL（nm） | 膜 PLQY | 膜 τPF／τDF（ns／μs） | 膜 k_RISC（s⁻¹） |
|---|---:|---:|---:|---:|---:|
| tFBN | 493 / 508 / 25 | 509 | 95% | 11.96 / 127.3 | 9.0 × 10³ |
| tFSBN | 579 / 621 / 56 | 622 | 98% | 17.97 / 43.59 | 3.21 × 10⁴ |
| tFSeBN | 569 / 607 / 48 | 611 | 98% | 5.57 / 4.53 | 7.48 × 10⁵ |

甲苯浓度为 1 × 10⁻⁵ M，冻相能量来自 77 K 荧光和磷光谱起始边。薄膜速率按作者使用的瞬态和发光量子效率模型推得。作者观察到三者的延迟分量随嵌入重原子变大，正文给 13%、29%、70%。这些是瞬时和延迟分量的分配，绝对 PLQY 另列。tFSBN、tFSeBN 的温度依赖衰减在补图 S20。[^pl][^film]

## 直接器件与浓度系列

共同层序为 ITO／TAPC 50／TCTA 10／发光层 30／TmPyPB 35／LiF 1／Al 100（nm）。发光层为 DMIC-TRZ／1–10 wt% 单一发光体。表列 CIE 和 Fig. 4 的 EL 光谱在 100 cd/m²，对每个器件另保留分亮度档的 EQE。[^direct][^si-dev]

| 发光体 | 末端 wt% | EL 峰／FWHM（nm） | V_on（V） | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） | EQE 峰值／100／1,000／10,000 cd/m²（%） | CIE (x, y) |
|---|---:|---:|---:|---:|---:|---:|---|
| tFBN | 1 | 508 / 29 | 2.7 | 51,440 | 83.7 / 93.9 | 26.7 / 22.5 / 12.4 / 6.5 | (0.14, 0.70) |
| tFBN | 3 | 512 / 30 | 2.7 | 49,050 | 91.7 / 102.9 | 28.9 / 25.3 / 13.8 / 5.8 | (0.15, 0.71) |
| tFBN | 5 | 512 / 30 | 2.7 | 46,260 | 81.4 / 91.3 | 25.0 / 22.4 / 11.6 / 4.4 | (0.16, 0.71) |
| tFBN | 10 | 512 / 30 | 2.7 | 31,670 | 76.0 / 85.3 | 24.5 / 21.2 / 9.3 / 3.3 | (0.17, 0.71) |
| tFSBN | 1 | 620 / 59 | 2.6 | 33,820 | 41.9 / 48.7 | 35.2 / 28.9 / 22.5 / 9.3 | (0.67, 0.33) |
| tFSBN | 3 | 628 / 60 | 2.6 | 23,890 | 34.1 / 39.3 | 34.5 / 25.9 / 13.5 / 5.2 | (0.67, 0.32) |
| tFSBN | 5 | 632 / 60 | 2.7 | 6,998 | 27.6 / 30.9 | 30.4 / 20.9 / 7.6 / — | (0.68, 0.32) |
| tFSBN | 10 | 632 / 61 | 2.7 | 6,708 | 25.2 / 28.4 | 28.6 / 20.7 / 7.4 / — | (0.68, 0.32) |
| tFSeBN | 1 | 608 / 57 | 3.1 | 98,710 | 55.9 / 53.2 | 34.7 / 33.4 / 31.0 / 25.6 | (0.64, 0.36) |
| tFSeBN | 3 | 612 / 58 | 3.1 | 56,640 | 47.5 / 43.0 | 32.6 / 30.6 / 26.7 / 23.1 | (0.65, 0.35) |
| tFSeBN | 5 | 616 / 58 | 3.1 | 34,730 | 38.2 / 35.3 | 27.4 / 24.7 / 20.6 / 14.6 | (0.65, 0.35) |
| tFSeBN | 10 | 620 / 60 | 3.1 | 22,530 | 29.8 / 27.6 | 23.3 / 21.6 / 17.5 / 10.5 | (0.66, 0.34) |

三种 1 wt% 行见主文 Table 2，其余行见 SI Tables S7–S9。tFSeBN／1 wt% 组的相对滚降在 1,000 和 10,000 cd/m² 为 10.7% 和 26.2%。光谱随电压的稳定性见 Fig. S21，文章未给运行寿命。[^direct][^si-dev][^film]

## tFSeBN 作为敏化剂

保持相同器件层序，发光层改为 DMIC-TRZ／1 wt% RBNO2，并对照 0、15 和 25 wt% 的 tFSeBN。RBNO2 是已报道的终端发光体。作者根据吸收和发射重叠、低终端浓度以及分子位阻讨论能量转移。Fig. S25 的 EL 光谱分解给出 RBNO2 对总面积的约 97% 贡献。该面积比例来自拟合图，不作绝对转移效率。[^hf][^rbno]

| tFSeBN 敏化剂 wt% | EL 峰／FWHM（nm） | V_on（V） | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） | EQE 峰值／100／1,000 cd/m²（%） | CIE (x, y) |
|---|---:|---:|---:|---:|---:|---:|
| 0 | 648 / 47 | 3.8 | 2,826 | 3.4 / 2.2 | 7.8 / 2.8 / 2.6 | (0.69, 0.29) |
| 15 | 648 / 48 | 3.3 | 9,393 | 14.9 / 13.6 | 28.5 / 25.3 / 19.5 | (0.70, 0.30) |
| 25 | 648 / 48 | 3.1 | 15,240 | 12.1 / 11.1 | 22.9 / 21.2 / 17.6 | (0.70, 0.30) |

0 wt% 行是 RBNO2 直接对照。15 wt% 的峰值和 1,000 cd/m² EQE 为 28.5% 和 19.5%，25 wt% 的最大亮度更高、峰值 EQE 为 22.9%。Table 3 没列 10,000 cd/m² EQE，因此本文标题的 25.6% 只对应 tFSeBN 的 1 wt% 直接器件。[^direct][^hf]

## 与其他论文的关系

- [[lee-2026-bn-gyr-one-pot|Lee 的 BN-G／BN-Y／BN-R 研究]]在电子页 10 引用本篇 DOI。两篇的红光材料分别来自分流硼化和在共振骨架中嵌入硒的设计。[^later]
- [[wang-2026-bs-bond|B–S 键多重共振材料]]在电子页 8 直接引用本篇，两种硫／硒参与方式和研究配方各自独立。[^later]
- [[ge-2026-qao-heavy-atom-sites|QAO 的重原子空间位置研究]]提供另一种有机骨架的理论对照。可比较重原子位置与几何对 SOC 的影响，实验膜速率与器件数据仍以本篇各配方为准。[^theory][^qao]

## 来源信息

Yexuan Pu、Xinliang Cai、Chenglong Li 等，Light: Science & Applications 15（2026），191。以下按 10 页本地正式版电子页。[正式论文 DOI](https://doi.org/10.1038/s41377-026-02220-w) · [本地原文](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=1) · [本地 SI](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=1) · [PMC 开放 SI](https://pmc-oa-opendata.s3.amazonaws.com/PMC13062009.1/41377_2026_2220_MOESM1_ESM.pdf)。

[^scope]: [电子页 1，摘要](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=1) · [电子页 2，两个器件角色](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=2)。
[^crystal]: [电子页 2，晶体替代说明](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=2) · [电子页 4，Fig. 2a](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=4) · [SI 电子页 20–21，Tables S2–S4](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=20) · [tFBN 存档](https://doi.org/10.5517/ccdc.csd.cc2nwmqx) · [tFSBN 存档](https://doi.org/10.5517/ccdc.csd.cc2nwnmv) · [FSeBN 存档](https://doi.org/10.5517/ccdc.csd.cc2nwmry)。CIF 入口由 CCDC 转至登录页，本地资料为论文和 SI。
[^theory]: [电子页 4，Fig. 2 及正文 SOC 异文](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=4) · [SI 电子页 11–12，Figs. S13–S15](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=11) · [SI 电子页 22，Table S5](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=22)。
[^pl]: [电子页 3，Table 1](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=3) · [电子页 5，Fig. 3 和薄膜峰](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=5)。
[^film]: [电子页 6，薄膜动力学、实验层序和滚降](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=6) · [SI 电子页 14–15，Figs. S18–S21](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=14)。
[^direct]: [电子页 7，直接器件 Fig. 4 和 Table 2](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=7)。
[^si-dev]: [SI 电子页 24，Table S7](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=24) · [SI 电子页 25，Tables S8/S9](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=25)。
[^hf]: [电子页 6，HF 发光层及对照](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=6) · [电子页 8，Fig. 6](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=8) · [电子页 9，Table 3](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=9)。
[^rbno]: [SI 电子页 18，Fig. S25](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red-si.pdf#page=18) · [电子页 10，参考文献 25](/moegirl-demo/raw-assets/papers/pu-2026-tfsebn-red.pdf#page=10) · [RBNO2 原始论文](https://doi.org/10.1039/d3mh00800b)。
[^later]: [Lee 等电子页 10，引用 DOI](/moegirl-demo/raw-assets/papers/lee-2026-bn-gyr-one-pot.pdf#page=10) · [Wang 等电子页 8，引用 DOI](/moegirl-demo/raw-assets/papers/wang-2026-bs-bond.pdf#page=8)。
[^qao]: [Ge 等电子页 6，Table 1 与重原子位置](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=6) · [电子页 7，空间近邻解释](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=7)。
