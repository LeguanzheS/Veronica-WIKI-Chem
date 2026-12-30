---
page_id: fu-2025-diqao-triplet-intermediate.md
kind: entry
title: anti-/syn-DIQAO：羰基 MR 的 T₂ 中间态与温变自旋翻转
description: 结合低温时间分辨发射、瞬态吸收、200–300 K 动力学和器件测试，核对 T₂ 归属和寿命外推。
aliases:
- Yan Fu
- Ning Zhuang
- anti-DIQAO
- syn-DIQAO
- T2
- 4CzIPN
- Cz-XT
- '100126'
keywords:
- 羰基
- 旋转对称性
- 自旋翻转
- 高位三线态
- TRES
- 瞬态吸收
- MR-TADF
- TADF 敏化
- 寿命外推
legacy_kind: paper
---

# anti-/syn-DIQAO：羰基 MR 的 T₂ 中间态与温变自旋翻转


Fu 等比较 C₂h 的 anti-DIQAO 和 C₂v 的 syn-DIQAO；在 anti 样品的低温时间分辨发射中，将两组长寿命峰分别指认为 T₂、T₁。室温两者的 k_RISC 都在 10² s⁻¹ 量级。论文另以 4CzIPN 敏化取得 32.6% 的绿色 OLED 峰值 EQE。

## 构型、晶体与光物理条件

合成经两个芳香二酸异构前体的环化，SI 给 anti/syn 分离收率 97.4% 和 73.3%。syn 小节的产物句写成 anti，按该节标题、前体、路线图和谱图归属 syn，并保留文字异文。anti 晶体由甲苯慢挥发得到，syn 由升华得到。代表面间距为 3.71/3.61 Å。SI 的 CCDC 号为 2262973/2262974。anti 的 Table S1 晶体经验式是 C₃₁H₃₂NO，登记名称明确为甲苯溶剂化晶体，分子式需回看合成质谱和结构图，不能直接用该晶体经验式替代。主文原稿未提供可直接提取的 CIF。[Figure 1](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=3) · [合成和产物异文](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=2) · [晶体登记](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=6) · [anti 的 CCDC 登记元数据](https://api.datacite.org/dois/10.5517/ccdc.csd.cc2fyt4c)。

| 发光体 | DCM 吸收（nm） | 甲苯 PL / FWHM（nm） | 甲苯绝对 PLQY（%） | 5 wt% CBP 膜 PL（nm） / PLQY（%） | 膜 τp / τd（ns / ms） | 膜 k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- | --- |
| anti-DIQAO | 510 | 519 / 27 | 72 | 535 / 62 | 9.7 / 11.3 | 160 |
| syn-DIQAO | 405 | 418 / 38 | 3 | 438 / 3 | 2.4 / 12.7 | 134 |

溶液 PL 为 10⁻⁵ M 甲苯，TAS 另用 10⁻³ M 甲苯，二元 CBP 膜主表数据对应 300 K。两者在氮气 TGA 5% 失重分别为 489/498 °C。CV 氧化和还原起始的 HOMO/LUMO（eV）为 −5.55/−3.19、−6.02/−3.01。syn 在 26DCzPPy 主体的正文 PLQY 为 29%，该数值的试样掺量未在同句重述。26DCzPPy 与 CBP 属于两套独立条件。[光物理 Table 1](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=6) · [CV/TGA](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=7) · [26DCzPPy 条件](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=8)。

## T₂ 归属的光谱证据

- **77 K 薄膜 TRES。** 5 wt% anti-DIQAO:CBP 的 536 nm（84.9 ms）和 615 nm（484.0 ms）分别归属 T₂（2.31 eV）和 T₁（2.02 eV）。300 K 的 535 nm 延迟荧光对应 S₁（2.32 eV）。因此作者给的 S₁–T₁ 和 S₁–T₂ 差为 0.30、0.01 eV。syn 的 492 nm T₁ 磷光在 77/300 K 均观察到，T₂ 磷光未观察到。Figure 2H 独立给出 77 K、490 nm 侦测处的 700.4 ms。[Figure 2–3](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=5) · [Figure 2H](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=4)。
- **低温溶液和颜色切换。** 10⁻⁵ M anti 甲苯样品在 77 K 下、365 nm 激发后，Figure 2I 记录随时间由绿转红。SI Figure S14 改用 280/350 nm 激发做 0–30 ms 门控，支持双态谱归属。官方视频 S1/S2 的画面用于佐证颜色变化，数值依光谱图。主文将视频 S1 配给甲苯溶液，S2 配给掺杂膜。[主文 Figure 2I](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=4) · [SI Figure S14](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=9)。
- **瞬态吸收。** anti 甲苯 TAS 的早期 780 nm、逐渐增强的 700 nm、3 ns 后增强的 650 nm，分别用于推断 S₁、T₂、T₁。900 nm 与咔唑阳离子物种相关。syn 主要呈现 750/600 nm 的变化，按作者归属对应 S₁/T₁。ESA 是激发态增吸收，条件及波长与荧光发射不同。[Figure 4 与 ESA 归属](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=6)。
- **激发态计算。** STEOM-DLPNO-CCSD/cc-pVDZ 给 anti 的 S₁/T₂ 为 2.69/2.64 eV，T₂–T₁ 为 0.64 eV，数值与 TRES 分开。模型提出羰基振动促进 T₁/T₂ 混合，再热激活至 S₁。Figure S19 的构型和振动独立给证。SI 坐标表题标 6-311+G(d,p)，方法文字标 6-31G(d)，均保留原文。坐标位于 SI e16–31。[计算讨论](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=7) · [Figure S19](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=12) · [方法](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=13) · [坐标起页](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=16)。

## 200–300 K 温变动力学

| CBP 二元膜温度（K） | anti τd（ms） | anti k_RISC（10² s⁻¹） | syn τd（ms） | syn k_RISC（10² s⁻¹） |
| --- | --- | --- | --- | --- |
| 300 | 11.3 | 1.60 ± 0.24 | 12.7 | 1.34 ± 0.39 |
| 275 | 11.6 | 2.88 ± 0.21 | 9.7 | 1.34 ± 0.51 |
| 250 | 17.0 | 2.06 ± 0.15 | 6.4 | 1.59 ± 0.77 |
| 225 | 22.0 | 1.02 ± 0.14 | 6.6 | 1.16 ± 0.75 |
| 200 | 51.2 | 0.38 ± 0.07 | 10.6 | 0.85 ± 0.47 |

两组均是 5 wt% CBP 物理薄膜。动力学各列按各表自己的倍率写入，两行 300 K 与主文相同的中心值在主表留一份，SI 按原示保留各自 ± 项和额外速率。SI e13 给出由实验发光量子产率和寿命求速率的方程。原表的 ± 项保留其写法，不额外解释为独立重复的标准差。[Tables S2/S3](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=12) · [计算方法](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=13)。

## 直接器件、TADF 敏化与寿命器件

| EML 配方（质量分数） | EL / FWHM（nm） | 峰值 EQE（%） | 最大亮度（cd/m²） | CIE (x, y) |
| --- | --- | --- | --- | --- |
| 5% anti-DIQAO / CBP | 536 / 34 | 19.6 | 30,740 | (0.361, 0.618) |
| 1% anti-DIQAO / 15% 4CzIPN / CBP | 531 / 37 | 32.6 | 150,500 | (0.303, 0.635) |
| 10% syn-DIQAO / 26DCzPPy | 442 / 50 | 9.9 | 2,297 | (0.164, 0.124) |
| 1% syn-DIQAO / 10% Cz-XT / DPEPO | 441 / 61 | 14.6 | 540 | (0.150, 0.070) |

Table 2 的 CEmax 采用列头、单位 cd/A 和正文的“最大电流效率”；脚注 d 的“最大电流密度”另作异文。两款直接器件与 anti 的 4CzIPN 敏化器件均用 20 nm EML 和 TCTA；syn 敏化支线在 EML 前后使用 mCP 5 nm、DPEPO 5 nm，TmPyPB 为 30 nm。anti 的 83.1% 水平偶极来自 1 wt% anti + 15 wt% 4CzIPN:CBP 薄膜的角分辨 PL 和模拟拟合。补充方法说明计算 EQE 假设朗伯发射，因此保留原测量口径。主表不提供 100 或 1000 cd/m² 的精确 EQE 数字。[Table 2 与 Figure 5](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=7) · [敏化配方](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=8) · [取向](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=15) · [测量方法](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=13)。

另有优化寿命器件，使用 mCBP 中的同一 4CzIPN 和 anti 质量分数，但 EML 增至 30 nm，传输和阻挡层均调整。Figure S25 在初始 5,000 cd/m² 的实线后以虚线延至 50% 亮度，总结报告 177.5 h，性能段四舍五入为 178 h。再采用指数 1.8 从 5,000 换算至 100 cd/m²，得到 202,929 h。两条外推均留在计算入口，未将其并入 Table 2 的 CBP 高效率器件。[主文寿命段](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=8) · [寿命架构](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=15) · [Figure S25](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=16)。

## 相关论文

- [[wu-2022-dikta|DiKTa 系列的 4CzIPN 辅助器件]]和 [[xu-2024-pqcz|Cz-XT 敏化的羰基蓝光]]是两个可直接核对的器件参照，主体、终端、敏化剂质量分数见各自原件。
- [[yu-2023-spiro-qao|螺环 QAO]]比较羰基发光体的结构刚化方案。[[liu-2023-btdmac-xt|低极性 HF 敏化系统]]提供作者引用的敏化背景。
- [[pershin-2019-exchange|MR 底态交换项与激发态计算]]对应正文用于说明计算模型的直接文献引证。


## 羰基稠合与对称性的方法对照

可进入 [[dos-santos-2023-didikta-carbonyl-fusion|dos Santos的四羰基DiDiKTa]] 比较设计与取证方法。DiDiKTa的Figure 1本研究框为四羰基并合结构，DIQAO的Figure 1分子图含两羰基并区分anti／syn对称性。前者的外围布局、晶体与器件，后者的低温三重态支路，各沿自己的原始测量条件阅读。这条关联依据双方结构图和正文建立为方法对照。[DiDiKTa结构与设计](/moegirl-demo/raw-assets/papers/dos-santos-2023-didikta-carbonyl-fusion.pdf#page=3) · [DIQAO分子结构与跃迁示意](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=3) · [DIQAO低温时间分辨发射](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=5)

## 来源信息

Yan Fu、Ning Zhuang 等，*The Innovation Materials* 3（2025），100126。原题 *Deciphering intermediate excited states in spin-flip transition in carbonyl-nitrogen multi-resonance molecule*。[DOI](https://doi.org/10.59717/j.xinn-mater.2025.100126) · [主文首页](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=1)。

已核对正式主文 9 页及出版社 ZIP 内 31 页原生补充 PDF。该 PDF 按 ZIP 内文件原始字节保存。另有两份 MP4 用于定性图像佐证，按原名留在官方补充包。晶体结构继续以 SI 图表和 CCDC 号为索引。[补充 PDF](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate-si.pdf#page=1) · [官方原始补充 ZIP](https://www.the-innovation.org/data/article/export-supplementary?id=2639) · [主文参考文献](/moegirl-demo/raw-assets/papers/fu-2025-diqao-triplet-intermediate.pdf#page=9)。
