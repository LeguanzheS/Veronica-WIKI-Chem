---
page_id: li-2024-cp-mr-tadf-thesis.md
title: 李文静学位论文中的三种 CP-MR-TADF 分子设计
description: 按章节定位设计、计算和图表，核对与三篇期刊论文的对应及第五章的能级差异。
aliases:
- 李文静 2024
- 圆偏振多重共振型热活化延迟荧光材料的理论研究及分子设计
- 南京邮电大学 CP-MR-TADF 学位论文
keywords:
- 学位论文
- CP-MR-TADF
- 圆偏振光致发光
- 参与式手性微扰
- QAO
- '[2.2]对环芳烷'
- 理论计算
kind: entry
legacy_kind: paper
---

# 李文静学位论文中的三种 CP-MR-TADF 分子设计


李文静于 2024 年 5 月向南京邮电大学提交理学硕士学位论文《圆偏振多重共振型热活化延迟荧光材料的理论研究及分子设计》，导师为吕文珍、李平。文件共 93 个电子页。本页的“电子页”从 PDF 首页计数，电子页 9 对应印刷正文第 1 页，正文及参考文献印刷页为电子页减 8。学位论文的研究章节以量子化学计算为主体，实验基准追溯原期刊文献。[^cover][^methods]

## 章节与图表地图

| 内容 | 电子页 | 图表与可核内容 |
| --- | --- | --- |
| 题录和摘要 | 1–8 | 封面、英文题录、双语摘要、目录 |
| 第一章 绪论 | 9–30 | 图 1.1–1.7（电子页 10–19），TADF 过程、MR 分子与振动；图 1.8–1.15（电子页 21–29），圆偏振及轴、螺旋、中心和平面手性案例 |
| 第二章 理论基础与计算方法 | 31–37 | §2.1 薛定谔方程、第一性原理、DFT/TD-DFT；§2.2（电子页 35–37）RMSD、电荷密度差、NTO、SOC |
| 第三章 参与式手性微扰 | 38–52 | 表 3.1–3.2（40–41）泛函与结构，表 3.3（44）吸收／发射，表 3.4（48）CPL 与质心距，表 3.5（51）振子强度和辐射速率；图 3.1–3.13 的设计、结构、光谱及 SOC（39–50） |
| 第四章 QAO 外围结构 | 53–66 | 表 4.1–4.4（55–58）泛函、几何和外围轨道，表 4.5（59）发射，表 4.6–4.7（62–63）CPL、速率与 FM；图 4.1–4.10（54–65），极性、位阻扫描及 SOC |
| 第五章 [2.2]对环芳烷 | 67–81 | 表 5.1（69）泛函，表 5.2（70）基态／激发态几何，表 5.3–5.4（73）发射，表 5.5（78）偶极方向；图 5.1–5.14（69–80），其中图 5.12–5.14（79–80）为稠合新结构、重组能和 SOC |
| 第六章与参考文献 | 82–93 | 电子页 82–84 总结三条路径及筛选展望，85–93 为编号 [1]–[158] 的参考文献 |

## 第三章 参与式手性微扰

研究比较三种连接模式（对位 PhCN、间位 PhCN、无 PhCN）及 OBN、BNA、BAM、CAI、PhCAI 五类手性单元。作者以 p-BN-OBN 的甲苯吸收作泛函基准，选用 B3LYP／6-31G(d,p)；质心距由 Multiwfn 分析，SOC 由 ORCA 计算，重组能和荧光辐射速率用 MOMAP。表 3.3 的 p-BN-OBN 模拟 PL 为 488 nm，文中引述的原实验为 493 nm。表 3.4 中同一参照的模拟 g_PL 为 9.16 × 10⁻⁵，引述的实验约为 9.0 × 10⁻⁴。[^c3method][^c3spectra][^c3cpl]

BAM 系列的模拟 g_PL 按对位、间位和无 PhCN 为 2.27 × 10⁻⁴、1.53 × 10⁻³、2.69 × 10⁻³，质心距为 9.98、8.69、6.95 Å，夹角 θμ,m 为 89.3°、83.9°、70.9°。表 3.5 给出对应的计算 k_r 为 8.20 × 10⁶、2.49 × 10⁷、1.44 × 10⁷ s⁻¹。增加 g_PL 的取代方式同时改变跃迁偶极与辐射速率。电子页 39 出现 g_EL 的概述，实际模型结果按表 3.4 的 g_PL 标识。[^c3method][^c3cpl][^c3rates]

本章对应 [[li-2023-chiral-perturbation|Ping Li 等的 J. Mater. Chem. C 期刊论文]]。学位表 3.2、3.4 对应期刊正文表 1、2，学位表 3.3、3.5 对应该文补充表 S2、S4。实验基准可追溯 [[xu-2021-chiral-obn|Xu 等的 OBN 轴手性发射体]]。[^c3journal][^obnexp]

## 第四章 QAO 外围基团与位阻

以 QAO-PhCz 为实验参照，在羰基／氮 MR 核与外围之间设置苯环，比较 Cz、DMCz、DPA、Az、DMAC 供电子组及 QL、TRZ、NT、TTR、BPCN 吸电子组。PBE0 用于计算基态、激发态性质，较高交换比例的 M06-2X 用来对照部分供电子组跃迁特性。四个进一步考察的位阻基团为甲基、叔丁基、三氟甲基及三氰基甲基。表 4.5 的普通候选重组能多数为 0.15–0.38 eV，QAO-PhDPA 和 QAO-PhAz 分别为 3.05、1.11 eV。[^c4model][^c4em]

QAO-PhCz 的计算 g_PL 为 5.06 × 10⁻³，论文引述实验为 1.10 × 10⁻³。学位论文用 FM = g_PL × PLQY 比较模型，在此速率近似中以 k_r／(k_r + k_nr) 估计 PLQY。QAO-PhAz 的 g_PL 为 7.62 × 10⁻³、FM 为 2.88 × 10⁻⁸，QAO-PhTRZ 的 g_PL 为 2.81 × 10⁻³、FM 为 2.35 × 10⁻³。位阻修饰模型中，QAO-PhDMCz-CF₃ 的模拟 g_PL 为 5.83 × 10⁻³、FM 为 5.56 × 10⁻³，Fig. 4.10 给出重组能 0.34 eV。[^c4em][^c4pol][^c4fm]

本章对应 [[li-2023-qao-peripheral|Wenjing Li 等的 J. Mater. Chem. C 期刊论文]]。学位表 4.3、4.6 对应期刊表 1、2，学位表 4.5、4.7 对应该文补充表 S3、S4。[^c4journal]

## 第五章 对环芳烷手性桥

根据 [[liao-2023-czp-cp|Liao 等的 Czp-tBuCzB／Czp-POAB 实验]]，作者定义 Czp-BN 和 Czp-BNO 两种计算参照，比较 BN 与 BNO 核分别接入 13 种 pCp 桥或改型桥的发射。B3LYP 与 PBE0 在吸收波长和 HOMO 基准上各有适用性。表 5.2 完整并列 S₀、S₁ 的桥接键长和二面角。从 Czp-BN 的 22.9°／9.6° 到 DMACp-BN 的 34.4°／2.3°，以及 BNO 系列的 PXZp-BNO 48.9°／18.2°，均可直接核对优化构型变化。[^c5model][^c5geom]

表 5.3–5.4 的 BN 和 BNO 系列各有 13 行。例如 PXZp-BN 的计算发射为 661.7 nm，振子强度 0.016，重组能 5.71 eV；PXZp-BNO 为 665.1 nm、0.018、2.06 eV。表 5.5 列出电、磁跃迁偶极矩的主方向，作者用其与计算夹角解释 CPL。较强的电荷转移可使夹角有利于增大 g_PL，同时可能增加结构弛豫和谱带展宽。[^c5em][^c5cpl]

作者把 pCp 桥稠合进 MR 核边缘，再建模 R-pCpBN、R-pCpBNO、R-pCpBNS、R-pCpBNSe。图 5.12–5.13 的重组能分别为 0.35、0.21、0.22、0.22 eV。后两者模拟 g_PL 超过 2 × 10⁻³，正式论文的补充表 S5 分别列 2.20 × 10⁻³ 和 2.08 × 10⁻³。第四章的 FM、第五章的 g_PL 和原实验器件的 g_EL 各有独立条件。[^c5fused][^c5journal]

本章对应 Li 等在 *J. Phys. Chem. Lett.* 发表的对环芳烷理论研究。学位表 5.1 对应期刊补充表 S2，表 5.3–5.4 对应 S3–S4，振子强度与重组能相符，期刊发射波长采用整数。学位表 5.5 的主方向对应补充表 S6。以下差异按两版图的标注保留。[^c5em][^c5journal][^c5risc]

| 比较字段 | 学位图 5.14，电子页 80 | 期刊 Fig. 6／补充 Fig. S13，电子页 11 |
| --- | --- | --- |
| R-pCpBN 的 S₁ 能量及图列通道 | 2.78 eV，5 条 | 3.08 eV，3 条 |
| R-pCpBNO 的 S₁ 能量 | 2.68 eV | 2.92 eV |
| R-pCpBN 与 R-pCpBNO 的 k_r | 6.89、4.19 × 10⁷ s⁻¹ | 6.89、4.19 × 10⁷ s⁻¹ |
| R-Czp-BNO 的候选通道数 | 4 条 | 正文 Fig. 6 对应段写 2 条 |

候选通道来自能隙阈值和 SOC 模拟，通道数及 k_r 不应当作实测 k_RISC、PLQY 或器件性能。现有论文页的配方、亮度、寿命和 g_EL 数据继续以实验原文为准。[^c5risc][^c5journal]

学位表5.2的104条几何记录与期刊主文Table 1逐项相同。本地只有学位PDF，故在计算表保留一套共同结果并注明双出处，不称为学位独有或独立计算；期刊表文本通过网页核对，未取得本地主文PDF，不填写其页码。图5.14的9条异值进入 [[publication-variants|报告对照表]]；期刊比较图未列的3条保持学位来源与缺项说明。其他参数沿章节地图查询。

## 来源信息

[^cover]: 李文静，南京邮电大学理学硕士学位论文（2024 年 5 月）· [电子页 1，中文封面](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=1) · [电子页 2，英文封面](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=2) · [电子页 7，目录](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=7)。
[^methods]: 学位论文 · [电子页 26，CP-MR-TADF 绪论](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=26) · [电子页 31，理论基础](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=31) · [电子页 35，计算分析方法](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=35) · [电子页 82，总结](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=82)。
[^c3method]: 学位论文 · [电子页 39，图 3.1](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=39) · [电子页 40，表 3.1](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=40) · [电子页 41，表 3.2](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=41)。
[^c3spectra]: 学位论文 · [电子页 44，表 3.3、图 3.5](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=44) · [电子页 46，图 3.7](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=46)。
[^c3cpl]: 学位论文 · [电子页 47，图 3.9](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=47) · [电子页 48，表 3.4、图 3.10](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=48)。
[^c3rates]: 学位论文 · [电子页 50，图 3.12 和 3.13](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=50) · [电子页 51，表 3.5](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=51)。
[^c3journal]: Ping Li 等，*J. Mater. Chem. C* 11（2023），4033–4041 · [期刊 DOI](https://doi.org/10.1039/d2tc05229f) · [电子页 3，表 1](/moegirl-demo/raw-assets/papers/li-2023-chiral-perturbation.pdf#page=3) · [电子页 6，表 2](/moegirl-demo/raw-assets/papers/li-2023-chiral-perturbation.pdf#page=6)。
[^obnexp]: 学位论文 · [电子页 27，图 1.13](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=27) · [电子页 91，引文 110](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=91) · [Xu 等实验 DOI](https://doi.org/10.1002/adma.202100652)。
[^c4model]: 学位论文 · [电子页 54，图 4.1](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=54) · [电子页 55，表 4.1–4.2](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=55) · [电子页 56，表 4.3](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=56) · [电子页 58，表 4.4](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=58)。
[^c4em]: 学位论文 · [电子页 59，表 4.5 和图 4.5](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=59) · [电子页 60，重组能和 CPL 基线](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=60)。
[^c4pol]: 学位论文 · [电子页 62，表 4.6、位阻扫描](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=62) · [电子页 63，表 4.7](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=63)。
[^c4fm]: 学位论文 · [电子页 64，FM 定义与 SOC](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=64) · [电子页 65，图 4.10](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=65)。
[^c4journal]: Wenjing Li 等，*J. Mater. Chem. C* 11（2023），11876–11884 · [期刊 DOI](https://doi.org/10.1039/d3tc02191b) · [电子页 3，表 1](/moegirl-demo/raw-assets/papers/li-2023-qao-peripheral.pdf#page=3) · [电子页 5，表 2](/moegirl-demo/raw-assets/papers/li-2023-qao-peripheral.pdf#page=5) · [电子页 7，图 8 和 FM](/moegirl-demo/raw-assets/papers/li-2023-qao-peripheral.pdf#page=7)。
[^c5model]: 学位论文 · [电子页 67，原实验引文](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=67) · [电子页 69，图 5.1 和表 5.1](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=69) · [电子页 91，引文 116](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=91)。
[^c5geom]: 学位论文 · [电子页 70，表 5.2](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=70) · [电子页 71，图 5.2 与 RMSD](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=71)。
[^c5em]: 学位论文 · [电子页 73，表 5.3–5.4](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=73) · [电子页 74，图 5.5–5.6](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=74)。
[^c5cpl]: 学位论文 · [电子页 75，图 5.7](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=75) · [电子页 78，表 5.5 和图 5.11](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=78)。
[^c5fused]: 学位论文 · [电子页 79，图 5.12–5.13](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=79)。
[^c5risc]: 学位论文 · [电子页 80，图 5.14 与通道正文](/moegirl-demo/raw-assets/papers/li-2024-cp-mr-tadf-thesis.pdf#page=80)。
[^c5journal]: Ping Li、Wenjing Li 等，*J. Phys. Chem. Lett.* 16（2025），340–348 · [期刊 DOI](https://doi.org/10.1021/acs.jpclett.4c03115) · [期刊官方补充信息](https://doi.org/10.1021/acs.jpclett.4c03115.s001)，Fig. S13 在补充电子页 11，表 S2–S6 在补充电子页 14–17。
