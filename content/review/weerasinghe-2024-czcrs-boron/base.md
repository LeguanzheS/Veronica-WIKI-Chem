---
page_id: weerasinghe-2024-czcrs-boron.md
kind: entry
title: Weerasinghe 2024 · 咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF
description: 比较不对称单硼和对称双硼咔唑稠合发射体，追踪甲苯、mCBP 薄膜、mCP OLED 及 DTA 前作之间的条件差异。
aliases:
- 1B-CzCrs
- 2B-CzCrs
- CzCrs
- Weerasinghe 2024 PCCP
keywords:
- MR-TADF
- 咔唑稠合
- 非对称
- 深蓝 OLED
- mCBP
- mCP
- RISC
legacy_kind: paper
---

# Weerasinghe 2024 · 咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF


Weerasinghe 等用咔唑稠合改造单硼与双硼框架，对照刚性、延迟发光和蓝绿光器件。薄膜光物理采用 mCBP，器件主体为 mCP，取向参数 Θ 按原文定义阅读。[^identity][^spectra]

## 用咔唑改造单硼与双硼框架

Fig. 1 的 1B-CzCrs 为不对称单硼框架，2B-CzCrs 为对称双硼框架。研究将 [[chan-2022-dtacrs|Chan 2022 的 1B-/2B-DTACrs]] 中的芳胺单元换成稠合咔唑，增加刚性。两种咔唑稠合物在 mCBP 膜都有可辨的延迟发光。上一研究中的 1B-DTACrs 缺少 TADF，2B-DTACrs 的原报动力学和器件配方从旧文查阅。[^identity][^calc][^spectra][^table1][^references2]

## 同一发射体在甲苯和 mCBP 中的表现

| 发射体 | 甲苯 PL / FWHM（nm） | N₂／空气下甲苯 PLQY | 77 K 甲苯能隙（eV） | 5 wt% mCBP 膜 PL / FWHM（nm） | 膜 PLQY / τDF | 膜 k_RISC |
|---|---:|---:|---:|---:|---:|---:|
| 1B-CzCrs | 446 / 24 | 96 / 63% | 0.21 | 451 / 28 | 67% / 0.33 ms | 3.36×10³ s⁻¹ |
| 2B-CzCrs | 441 / 19 | 94 / 55% | 0.24 | 449 / 28 | 59% / 2.98 ms | 0.41×10³ s⁻¹ |

甲苯浓度为 1.0×10⁻⁵ mol/L。量子产率的积分球激发 310 nm，条纹相机的瞬时寿命激发 355 nm。稀甲苯衰减只报告短组分；毫秒级延迟寿命来自 5 wt% mCBP 膜。Table 1 的薄膜速率按引文方法拟合，并采用延迟发光无磷光贡献的近似。1B-CzCrs 在引言写 25 nm，主文后段与 Table 1 均为 24 nm，差异各留出处。[^identity][^spectra][^table1][^references2]

计算有三个不同口径。Fig. 1 的 SCS-ADC(2)/cc-pVDZ 激发态几何给 S₁–T₁ 为 0.16/0.17 eV；主文随 PBE0 气相 SOC 讨论还写 0.33/0.40 eV，并同时给出 S₁–T₂ 为 0.12/0.08 eV。温变薄膜数据估出的 RISC 与 ISC 活化能差是 65.9/19.9 meV。Table 1 的 0.21/0.24 eV 来自低温光谱起始差。以上对应不同观测或计算口径。[^calc][^spectra][^soc][^table1]

| 观测或计算 | 1B-CzCrs | 2B-CzCrs |
|---|---:|---:|
| 气相 S₁–T₁ SOC（cm⁻¹） | 0.1187 | 0.0592 |
| 气相 S₁–T₂ SOC（cm⁻¹） | 0.0995 | 0.060 |
| 薄膜拟合有效 SOC（cm⁻¹），假设 k_nr^S=0 | 0.0181 | 0.0029 |
| 薄膜拟合有效 SOC（cm⁻¹），假设 k_nr^T=0 | 0.0173 | 0.0027 |

作者将 1B-CzCrs 较强的耦合与其在咔唑上较多的 T₂ 局域激发成分相连，作为其 mCBP 膜中较快 RISC 的解释。[^calc][^soc]

## 5 wt% mCP 蒸镀 OLED

器件层序为 ITO (100 nm) / HAT-CN (10 nm) / TAPC (30 nm) / mCP (10 nm) / mCP:5 wt% 客体 (20 nm) / PPT (10 nm) / TmPyPB (30 nm) / Liq (2 nm) / Al (100 nm)。Table 2 将启亮及最大 EQE 估算点列作 1 cd/m²。Fig. 4a 另标 EL 光谱在 100 cd/m²。[^table2][^table1]

| 发射体 | 启亮（V） | EQEmax / 100 / 500 cd/m² | EL 峰（nm） | CIE (x,y) |
|---|---:|---:|---:|---|
| 1B-CzCrs | 3.8 | 12.8 / 3.3 / 0.9% | 451 | (0.146, 0.062) |
| 2B-CzCrs | 3.7 | 8.4 / 2.9 / 1.7% | 450 | (0.153, 0.143) |

本研究用相同 mCP/PPT 结构制备的 1B-DTACrs 对照峰值 EQE 为 2.1%。同浓度 mCP 膜的角分辨 PL 给 Θ=0.43/0.50，依文中定义 Θ=0 是水平取向、0.33 是各向同性、1 是竖直取向。原文称两种发射体略偏竖直，估算出光低于 20%，理论 EQE 为 13.3/9.5%。主文 Table 2 未列器件谱宽，低掺量 mCBP 器件的完整读数另指补充资料。[^table2][^orientation]

## 相关研究与补充资料

- [[chan-2022-dtacrs|Chan 2022 的 DTA 框架]] 是 Ref. 11 的直接化学前作，旧器件层序用 DPEPO。[[weerasinghe-2024-f-doabna|Weerasinghe 2024 的 F-DOABNA]] 是 Ref. 8 的深蓝参照，原文比较多个主体。[^identity][^refs1][^references2]
- [[hatakeyama-2016|Hatakeyama 2016 的 DABNA-1]] 是 Ref. 5 的早期单硼 MR 框架。[[cai-2026-mr-isomer-connectivity|Cai 与 Walia 2026 的连接异构体]] 则改变中心环和侧环间的连接，可对照不同结构变量怎样改变色移与延迟过程。[^identity][^calc][^refs1]

RSC 列出 PDF 和 TXT 附件，论文另给 St Andrews 的公开数据集 DOI。当前补件原件和数据 ZIP 均未取得，本页附表号只标识论文给出的位置。[^refs1][^publisher][^open-data]

## 来源信息

Rangani Wathsala Weerasinghe、John Marques dos Santos、Youhei Chitose 等，*Physical Chemistry Chemical Physics* **26** (2024), 21337–21341，DOI `10.1039/d4cp02664k`。

[^identity]: [主文电子页 1（印刷 21337）](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=1)，首面、DOI 和引言。
[^calc]: [主文电子页 2](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=2)，Fig. 1 的基态及激发态计算。
[^spectra]: [主文电子页 2](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=2)，Fig. 2、TGA 和稀溶液方法。
[^table1]: [主文电子页 3](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=3)，Table 1、Figs. 3–4。
[^soc]: [主文电子页 3](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=3)，SOC 与温度依赖动力学。
[^table2]: [主文电子页 4](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=4)，Table 2、PPT 器件及对照。
[^orientation]: [主文电子页 4](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=4)，角分辨 PL 与出光。
[^refs1]: [主文电子页 4](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=4)，Refs. 5、8 和数据可用性。
[^references2]: [主文电子页 5](/moegirl-demo/raw-assets/papers/weerasinghe-2024-czcrs-boron.pdf#page=5)，Refs. 11、15。
[^publisher]: [RSC 出版页](https://doi.org/10.1039/d4cp02664k)。
[^open-data]: [St Andrews 开放数据集记录](https://doi.org/10.17630/2fd8e197-e110-4fe2-ba94-2471629aaa09)。