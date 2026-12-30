---
page_id: hu-2025-bno-carbonyl-rigidity.md
kind: entry
title: BNO、BNDO、BNTO 的逐步羰基刚化与 OLED 运行寿命
description: 对比三种发光体的单晶、计算态耦合、甲苯光物理及共主体直接／敏化器件的 LT70。
aliases:
- Yu Mei Hu 2025
- BNO
- BNDO
- BNTO
- 5TCzBN
- 10.1002/adma.202510828
keywords:
- 羰基锁定
- 酰化
- 单晶
- SCS-CC2
- 激基复合物主体
- TADF 敏化
- LT70
legacy_kind: paper
---

# BNO、BNDO、BNTO 的逐步羰基刚化与 OLED 运行寿命


Hu 等从 BNCz 系列出发，以羰基连接程度调节硼氮骨架与 acridinone 片段的相对位置。单晶二面角从 BNO 的 84.6° 降至 BNTO 的 5.8°。在 SiCzCz／SiTrzCz2 共主体的直接器件中，BNDO 的 LT70 为 151.6 h，BNTO 为 66.5 h；采用 5TCzBN 敏化后分别为 567.6 h 和 502.8 h。上述寿命均以 1,000 cd/m² 为初始亮度。[^xtal][^life]

## 刚化及计算态耦合

| 发光体 | 单晶片段二面角 | S₀/S₁ 几何 RMSD（Å） | 计算总 Huang–Rhys 因子 | SCS-CC2 S₁／T₁／T₂（eV） | 计算 S₁–T₁／S₁–T₂ SOC（cm⁻¹） |
|---|---:|---:|---:|---:|---:|
| BNO | 84.6° | 0.191 | 4.0 | 3.05 / 2.92 / 3.35 | 0.066 / 0.059 |
| BNDO | 32.3° | 0.101 | 3.5 | 3.06 / 3.02 / 3.11 | 0.372 / 1.161 |
| BNTO | 5.8° | 0.050 | 2.4 | 3.16 / 2.90 / 3.14 | 0.896 / 0.195 |

Fig. 2 与计算正文把羰基桥连与更低几何偏移、低频扭转模式受抑及电子态性质变化联系起来。总 Huang–Rhys 因子递减，作者同时描述更硬的含羰基振动抬升重组能。对于 BNTO，计算 S₁–T₁ 为 0.26 eV，S₁–T₂ 约 0.02 eV，后者可参与 RISC。Fig. 2c 将 BNTO 的 S₂ 标为 3.11 eV、S₁ 标为 3.16 eV，图示能序待补表核。理论章节对 BNDO、BNTO 各给 k_RISC 9.34 × 10⁶、1.36 × 10⁴ s⁻¹，结论的 BNTO 甲苯动力学估计为 6.6 × 10⁵ s⁻¹。[^calc][^kinetics]

## 甲苯、掺杂膜与粉末

| 发光体 | 298 K 甲苯 PL 峰／FWHM（nm） | 77 K 甲苯 S₁／T₁／ΔE_ST（eV） | 甲苯延迟寿命（μs） | 1 wt% mCBP 膜／粉末 PL 峰（nm） |
|---|---:|---:|---:|---:|
| BNO | 477 / 20 | 2.68 / 2.63 / 0.05 | 12 | 476 / 519 |
| BNDO | 489 / 36 | 2.75 / 2.68 / 0.07 | 2 | 507 / 607 |
| BNTO | 483 / 37 | 2.67 / 2.60 / 0.07 | 2.0（拟合图） | 487 / 542 |

298 K 甲苯 PLQY 主文只给系列的 85–100%。溶剂从正己烷换到二氯甲烷，PL 峰红移依次为 14、41、23 nm，作者据此比较发光态的电荷转移成分。甲苯中 BNTO 的瞬时寿命在拟合图明列 5.0 ns。正文另给 BNTO 1.9 μs 延迟寿命，Fig. 3e 内标 2.0 μs，图注的 e/f 描述与图中实际面板错位。引言对 BNTO 甲苯峰写 480 nm，光物理逐材料正文写 483 nm。上表的 mCBP／粉末值取电子页 7 明列的配对值，其中 BNO 476 nm 低于同页前文汇总的 483–507 nm 薄膜峰范围下限。[^pl][^film]

## 直接与敏化 OLED

先用 mCBP 的 1、3 wt% 系列初筛，正文报告 BNO／BNDO／BNTO 的代表峰值 EQE 为 18.6%／21.3%／19.7%，完整逐浓度表指向 SI Table S23。随后改为 SiCzCz／SiTrzCz2 激基复合物共主体。共主体的直接组发光层为 1 wt% 发光体、66 wt% SiCzCz、33 wt% SiTrzCz2（24 nm）。Fig. 4a 及 Table 1 标明另外两组采用 5 wt% 5TCzBN，TADF 敏化剂与 MR 末端在同一发光层。[^film][^plots][^life]

| 发光体 | 开启电压（V） | EL 峰／半峰宽（nm） | CIE (x, y) | EQE 峰值／100／1,000 cd/m²（%） | 最大亮度（cd/m²） | 最大 CE（cd/A）／PE（lm/W） | LT70（h） |
|---|---:|---:|---|---:|---:|---:|---:|
| BNO | 2.4 | 475 / 23 | (0.10, 0.17) | 12.5 / 8.9 / 6.1 | 19,623 | 13.6 / 5.7 | 24.9 |
| BNDO | 2.4 | 506 / 42 | (0.19, 0.60) | 19.0 / 13.3 / 10.4 | 23,544 | 34.6 / 28.1 | 151.6 |
| BNTO | 2.5 | 489 / 37 | (0.13, 0.42) | 15.9 / 10.7 / 8.2 | 22,372 | 39.6 / 15.8 | 66.5 |
| BNDO＋5TCzBN | 2.4 | 506 / 40 | (0.19, 0.61) | 27.5 / 25.1 / 20.2 | 62,003 | 49.7 / 38.8 | 567.6 |
| BNTO＋5TCzBN | 2.4 | 488 / 36 | (0.13, 0.41) | 19.4 / 18.3 / 14.8 | 51,540 | 40.6 / 16.2 | 502.8 |

均为 Table 1 行数据。CIE 色坐标在 100 cd/m² 记录。LT70 是在实测初始亮度 1,000 cd/m² 下衰减至 70% 的时间，正文说明器件稳定性试验用 5 V 恒压，图 Fig. 4i 给出了五组寿命曲线。正文将 25.1%／18.3% 写进 1,000 cd/m² 档，表中两值属 100 cd/m²，1,000 cd/m² 对应 20.2%／14.8%。BNDO 敏化组寿命正文读 567.7 h，表为 567.6 h。摘要将 489 nm 与 >500 h 同述；原表中 BNTO 直接组为 489 nm 和 66.5 h，敏化组为 488 nm 和 502.8 h。[^plots][^life]

## 与其他论文的关系

- 本文参考文献 13 引用 [[yuan-2019-qao|QAO 的早期稠合羰基研究]]，在吸收段引用它的 QAO 对照。本文的 BNO／BNDO／BNTO 保有 B/N 骨架并引入羰基片段。[^prior]
- [[zheng-2026-carbonyl-v-dabna|Zheng 等的羰基锁定 CO-v-DABNA]]直接引用本文 BNTO 的溶液动力学，采用另一类 B/N 母体。Zheng 的寿命记录是 LT50，本文为 LT70，且发光层与测试体系不同。[^later]
- [[matsumuro-2026-acylation|DABNA 后期羰基引入]]和 [[song-2026-anthracene-tsct|蒽桥 TSCT 发光研究]]也直接引用本文，前者对照后期酰化路线，后者是另一个考察器件发光与稳定性的分子体系。[^later]

## 来源信息

Yu Mei Hu、Maggie Ng、Xiongkai Tang 等，Advanced Materials 37（2025），e10828。[正式论文 DOI](https://doi.org/10.1002/adma.202510828) · [本地首页](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=1)。页位为电子页。Wiley 列出的补充 PDF 为 adma70322-sup-0001-SuppMat.pdf，下载入口返回 403。主文未展开的 Table S19–S24 条件按各自索引留待补充。

[^xtal]: [电子页 3，Fig. 1、合成和引言](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=3) · [电子页 4，二面角与计算图](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=4)。
[^calc]: [电子页 4，Fig. 2 几何、振动与 SOC](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=4) · [电子页 5，§2.2 理论与速率](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=5)。
[^kinetics]: [电子页 3，甲苯 k_RISC](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=3) · [电子页 9，结论](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=9)。
[^pl]: [电子页 5，甲苯峰、PLQY 与溶剂位移](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=5) · [电子页 6，Fig. 3 光谱与拟合](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=6)。
[^film]: [电子页 7，寿命文字、薄膜、粉末、UPS 和初筛 OLED](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=7)。
[^plots]: [电子页 8，Fig. 4 器件架构和寿命曲线](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=8)。
[^life]: [电子页 9，Table 1、5 V 恒压与分档效率异文](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=9) · [电子页 1，摘要](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=1)。
[^prior]: [电子页 5，QAO 吸收对照](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=5) · [电子页 10，参考文献 13](/moegirl-demo/raw-assets/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=10)。
[^later]: [Zheng 等电子页 2，引文 22](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=2) · [Matsumuro 等电子页 9，引文 43](/moegirl-demo/raw-assets/papers/matsumuro-2026-acylation.pdf#page=9) · [Song 等电子页 12，引文 9](/moegirl-demo/raw-assets/papers/song-2026-anthracene-tsct.pdf#page=12)。
