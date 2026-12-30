---
page_id: wang-2026-ddobdikta.md
title: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED
aliases:
  - DDOBDiKTa
  - 10.1002/anie.9957319
keywords:
  - 硼–羰基杂化
  - DOBNA
  - DiKTa
  - 无重原子
  - RISC
  - 蓝光 OLED
  - 26DCzPPy
  - 动力学滚降 FOM
---

# DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED

## 简介

::: wiki-intro
Wang 等将DiKTa与两个DOBNA片段扩展为DDOBDiKTa，研究三重态通道、溶液和薄膜动力学及蓝光OLED。正式稿与预印本共享的数据只登记一次，新增温变证据另作定位。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/anie.9957319[^2]
- 原文篇幅：11 页（PDF）[^2]
:::

## 分子与单晶

DDOBDiKTa 以 DiKTa 型片段为中心，与两个 DOBNA 型片段构成对称的扩展共轭结构。前作 DOBDiKTa 为不对称混合核。本研究由 DOBNANH₂ 经四步得到目标化合物，总收率 16%；氮气 TGA 5% 失重温度 487 °C。对于慢挥发得到的邻二氯苯/甲醇晶体，三份独立分子的 DiKTa 区扭角为 44.47(12)°、48.79(12)°、44.11(13)°。ABB 堆积单元中 DOBNA 片段的芳环质心距为 3.399–3.723 Å；链间的 π⋯π 接触为 3.678–3.897 Å，C=O⋯π 为 3.083 Å。Figure 1 与晶体/TGA 结果[^3] · Figure 2 结构与合成[^4] · Figure S25 TGA[^5] · Figure S37 三个独立分子[^6] · Figures S38–S39 晶体接触[^7]

CCDC 2497380 数据块 `data_DDOBDiKTa` 的 CIF 第 110–126 行列三斜 P−1、Z=6、晶胞 16.8370(3) × 21.7387(4) × 22.6741(4) Å 与 7849.4(2) Å³。SI 的三份独立分子属于同一不对称单元，CIF 的化学式和 SQUEEZE 说明另记录部分溶剂及无序处理。Figure S36 不对称单元[^6] · CCDC 登记[^8] · [晶体 CIF 原件](../raw/imports/papers/wang-2026-ddobdikta-crystal.cif) · [出版社的 CIF ZIP](https://pmc-oa-opendata.s3.amazonaws.com/PMC13573146.1/ANIE-65-e9957319-s001.zip)

## 光物理与动力学

正文的甲苯（10⁻⁵ M）吸收峰为 340、374、420 nm，对应 6.03×10⁴、4.85×10⁴、3.94×10⁴ M⁻¹ cm⁻¹。420 nm 被归为最低能 DiKTa 型 SRCT 带，340 nm 为更强短波吸收。Table 1 的 λAbs 单列 340 nm，脚注却写最低能吸收峰，保留这处归属差异。甲苯 PL 为 438 nm、33 nm FWHM、CIE (0.15, 0.05)；PLQY 脱气时 30%、空气中 9%。表的稳态光谱室温激发 340 nm，瞬态激发 375 nm；溶液型的低温态能来自 77 K 2-MeTHF 玻璃（10⁻⁶ M），按独立介质登记。吸收峰、量子产率与低温态能[^9] · Figure 4，瞬态与低温谱[^10] · Table 1 的介质和激发条件[^11] · Figures S29–S30[^12]

| 稳态/瞬态介质 | PL / FWHM (nm) | S₁ / T₁ / ΔEₛₜ (eV) | PLQY (%) | τp (ns) / τd (μs) | k_ISC (s⁻¹) | k_RISC (s⁻¹) | 单重态辐射速率 (s⁻¹) | 非辐射速率原表值 (s⁻¹) |
|---|---|---|---:|---|---:|---:|---:|---:|
| 甲苯 | 438 / 33 | 2.75 / 2.69 / 0.06 | 30 | 0.77 / 1.54 | 1.26e+9 | 6.43e+6 | 3.67e+7 | 4.68e+5 |
| 1.5 wt% mCP:PPT (1:1) | 451 / 36 | 2.82 / 2.77 / 0.05 | 73 | 1.9 / 1.88 | 4.58e+8 | 3.22e+6 | 5.98e+7 | 1.60e+5 |
| 5 wt% 26DCzPPy | 457 / 41 | 2.80 / 2.75 / 0.05 | 70 | 2.3 / 1.48 | 3.50e+8 | 1.98e+6 | 9.41e+7 | 2.57e+5 |

表中的薄膜 PLQY 使用积分球，甲苯使用相对标准。SI Table S3 的 1/1.5/2/5/10 wt% mCP:PPT（1:1）浓度对应 PLQY 69/73/68/54/35%；S4 的三片 5 wt% 26DCzPPy 分别为 69/70/71%，平均 70%，标准差 1%。Figure 4b 的插图标 2.25 ns，主表将相同浓度与主体的 τp 列为 2.3 ns。Figure 1 的概览把 6.43×10⁶ s⁻¹ 写在接近共主体能级的示意图中，主表明确这个速率来自甲苯。出版社 PMC 在线图文摘要另写 6.34×10⁶；主文、Table 1 和 Table S5 一致列 6.43×10⁶ s⁻¹。Table S6 的本研究概览行将 457 nm 和 3.22 并列且沿用 10⁵ 表头，主表明确 457 nm 对应 26DCzPPy，3.22×10⁶ s⁻¹ 对应 mCP:PPT。Figure 1 示意图[^3] · Figure 4b 插图[^10] · Table 1 各速率介质[^11] · Tables S3–S4[^13] · Table S5 完整数据[^14] · Table S6 概览行[^15] · [PMC 在线图文摘要](https://pmc.ncbi.nlm.nih.gov/articles/PMC13573146/)

动力学由积分瞬态响应和稳态近似求得。Table 1 的非辐射表头标单重态，SI S5 同组数值标三重态，下面只用该表的瞬时/延迟量子产率与衰减速率，没有借此确定非辐射过程的态归属。主表非辐射表头[^11] · Table S5 前的计算式[^16] · Table S5 的非辐射表头及分量[^14]

| 介质 | 瞬时 / 延迟 PLQY (%) | kp (10⁸ s⁻¹) / kd (10⁵ s⁻¹) |
|---|---|---|
| 甲苯 | 3 / 27 | 13.00 / 6.49 |
| 1.5 wt% mCP:PPT (1:1) | 12 / 61 | 5.18 / 5.32 |
| 5 wt% 26DCzPPy | 21 / 49 | 4.44 / 6.76 |

## 模型、矩阵元与变温证据

PBE0/6-31G(d,p) 的轨道能 −5.87/−1.95 eV 与脱气 DCM 的 DPV 估计 −6.04/−2.78 eV 分别记录。DPV 氧化/还原峰电位为 1.70/−1.56 V（vs SCE）；补表使用 V。Figure S34a 的归一化吸收–发射交点为 2.88 eV，物理定义和轨道能隙不同。轨道、电化学与激发态说明[^4] · Figure 3a 轨道[^9] · DPV Table S1[^17] · Figure S34a 吸收/发射交点[^16]

SCS-ADC(2)/cc-pVDZ 预测 S₁/T₁ 3.25/3.03 eV，ΔEₛₜ 0.22 eV，S₂/T₂ 列 3.29/3.14 eV。SCS-CC2/cc-pVDZ 列 S₁/T₁ 3.26/3.11 eV，差 0.15 eV。RI-wPBEPP86/cc-pVDZ 图示 S₁/T₁ 为 3.58/3.51 eV，正文将态标号写反且列 0.07 eV，两处都保留。中间态 SOC 与能量另用优化 T₁ 几何的 PBE0 结果，补图 S28b 的 S₁–T₁、S₁–T₂ 分别 0.79、2.52 cm⁻¹，正文同值，Figure 3b 标的是 0.80、2.46 cm⁻¹。正文的能级与 SOC[^4] · Figure 3b[^9] · Figure S28a–b 方法和能级[^18] · Figure S28 图注[^12]

作者把 S₁ 归为 SRCT，把与羰基有关的较强自旋耦合与 n–π* 特征联系。Figure S28c 的 S₁–T₁ 重组能为 29.9 meV。最初根据 S₁–T₂ 的较大 SOC 提出 T₂ 可能参与，但 5 wt% 26DCzPPy 的变温拟合 RISC 活化能为 58 meV，接近该膜实测 ΔEₛₜ 50 meV，作者据此认为直接 T₁→S₁ 路径更得到该实验支持。理论高位态和实验动力学分别追溯。变温结果与路径讨论[^10] · Figure S28c 重组能[^18] · Figure S34b Arrhenius 拟合[^16]

## 26DCzPPy 直接蒸镀 OLED

器件层为 ITO / HATCN 5 nm / TAPC 45 nm / mCP 5 nm / 20 nm EML（26DCzPPy + DDOBDiKTa） / TmPyPB 45 nm / LiF 1 nm / Al 100 nm。1/2 wt% 的开启约 4 V，5/10 wt% 位于 3.3–3.5 V，正文只给组间范围。Table 2 的 EQE 明确四个亮度条件，未给 EL/CIE 测定亮度；在 5 wt% 器件的最大 23,200 cd/m² 处，主文另报 EQE 5.6%。OLED 层结构与开启范围[^10] · Figure 5 器件谱与效率曲线[^19] · Table 2 和最大亮度实测[^20]

| 发光体 wt% | EQE 峰值 / 100 / 1,000 / 10,000 cd/m² (%) | 最大亮度 (cd/m²) | EL / FWHM (nm) | CIE (x, y) |
|---|---|---:|---|---|
| 1 | 17.6 / 15.3 / 11.5 / — | 9,080 | 462 / 45 | (0.144, 0.158) |
| 2 | 19.4 / 16.1 / 12.3 / — | 7,151 | 463 / 45 | (0.141, 0.170) |
| 5 | 23.0 / 20.4 / 16.7 / 10.0 | 23,200 | 463 / 49 | (0.144, 0.174) |
| 10 | 17.8 / 16.9 / 14.2 / 8.8 | 20,523 | 472 / 55 | (0.154, 0.252) |

5 wt% 的 1,000 cd/m² 时 EQE 为峰值的 72.6%，Table 3 同时列动力学 FOM 原表标度 442。表中的其它材料回各原始文献查询。效率滚降属于亮度变化的器件指标，本篇没有单列运行寿命。Table 3 的保持率和 FOM[^20] · Diesing 的 FOM 定义[^21]

## 文献关联

- [[wu-2023-dobdikta|DOBDiKTa 前作]] 直接提供不对称硼/羰基骨架和薄膜参照。[[cheng-2024-h-bnco|h-BNCO-1]]、[[yang-2024-tczbao|TCzBAO]]、[[zheng-2025-co-bczbn-dabna|羰基锁 CO-BCzBN 与 CO-DABNA]] 是同一硼/羰基设计方向的不同结构。正文明确的前作与比较[^22] · Refs. 11–13、16[^8] · 不对称骨架与动力学前作[^23] · h-BNCO-1[^24] · 单羰基骨架[^25] · 羰基锁对照条件[^26]
- [[weerasinghe-2024-f-doabna|f-DOABNA]] 和 [[cheng-2025-tbo-4b|tBO-4B]] 是其他无重原子快速上转换路线，分别用含氧螺旋扩展和多硼线性扩展。[[hu-2025-bno-carbonyl-rigidity|Hu 的羰基刚性与寿命研究]] 另有运行寿命实验。Ref. 15[^8] · Refs. 18、20[^27] · 螺旋结构[^28] · 多硼线性结构[^29] · 原文骨架及寿命动机[^30]
- [[diesing-2024-rolloff|Diesing 的滚降判据]] 与 [[chen-2026-rolloff|Chen 的滚降动力学研究]] 为动力学器件比较的来源。Wang Ref. 9 中的 Chen 条目使用 ChemRxiv 版 DOI。Ref. 9[^8] · Ref. 24[^27] · FOM 物理背景[^21] · MR 体系的滚降模型[^31]

- [[si-2026-tczbn-trz|Si 的间位三嗪 tCzBN]] 用新增 LRCT T₂ 解释甲苯 RISC 加速。本文的变温膜实验进一步区分了较强 S₁–T₂ 理论 SOC 和实际动力学路径。三嗪 T₂ 和甲苯数据[^32] · 本研究的变温薄膜[^10]

## 正式版与预印本

库存 1264 是同项研究的 ChemRxiv 预印本。1264 电子第 10 页 Table 2 对应本正式版电子第 7 页 Table 1，三介质光物理主数值相同；1264 电子第 13 页 Table 3 对应正式版电子第 9 页 Table 2，四个浓度的器件数据逐行相同。正式版电子第 6 页增加 58 meV Arrhenius 活化能和直接通道的讨论。观测按正式版统一登记。正式版新增变温讨论[^10] · 正式光物理 Table 1[^11] · 正式器件 Table 2[^20] · [ChemRxiv 预印本](https://doi.org/10.26434/chemrxiv-2025-49rr0)

## 同一研究的对照文件

- 同题手稿（PDF，17 页，馆藏编号 1264）[^33]

该研究只计一次。核对图表时请使用各条数据所引文件的页码。

::: wiki-sources
[^1]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[原文](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=1)，电子页 1。
[^2]: Wenrui Wang、Hassan Hafeez、Sen Wu 等，*Angewandte Chemie International Edition* 65, e9957319（2026），2026-07-13 在线发表。正文为 11 页文章编号分页，出版社 SI 原件 44 页，独立 CIF 为出版社 ZIP 内原始 `wwezc1.cif`。[期刊首页](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=1) · [数据与晶体登记](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=10) · [出版社 SI 原件](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=1) · [CIF 原件](../raw/imports/papers/wang-2026-ddobdikta-crystal.cif) · [研究数据 DOI](https://doi.org/10.17630/ec438717-8696-4379-a40c-15aea8efe452) · [出版 DOI](https://doi.org/10.1002/anie.9957319)
[^3]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Figure 1 与晶体/TGA 结果](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=3)，电子页 3。
[^4]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Figure 2 结构与合成](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=4)，电子页 4。
[^5]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Figure S25 TGA](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=28)，电子页 28。
[^6]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Figure S37 三个独立分子](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=38)，电子页 38。
[^7]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Figures S38–S39 晶体接触](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=39)，电子页 39。
[^8]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[CCDC 登记](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=10)，电子页 10。
[^9]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[吸收峰、量子产率与低温态能](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=5)，电子页 5。
[^10]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Figure 4，瞬态与低温谱](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=6)，电子页 6。
[^11]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Table 1 的介质和激发条件](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=7)，电子页 7。
[^12]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Figures S29–S30](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=31)，电子页 31。
[^13]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Tables S3–S4](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=32)，电子页 32。
[^14]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Table S5 完整数据](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=35)，电子页 35。
[^15]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Table S6 概览行](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=37)，电子页 37。
[^16]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Table S5 前的计算式](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=34)，电子页 34。
[^17]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[DPV Table S1](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=29)，电子页 29。
[^18]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（补充材料），[Figure S28a–b 方法和能级](../raw/imports/papers/wang-2026-ddobdikta-si.pdf#page=30)，电子页 30。
[^19]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Figure 5 器件谱与效率曲线](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=8)，电子页 8。
[^20]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Table 2 和最大亮度实测](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=9)，电子页 9。
[^21]: TADF 器件效率滚降的动力学指标，[Diesing 的 FOM 定义](../raw/imports/papers/diesing-2024-rolloff.pdf#page=2)，电子页 2。
[^22]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[正文明确的前作与比较](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=2)，电子页 2。
[^23]: DOBDiKTa 的硼／羰基融合与三种主体，[不对称骨架与动力学前作](../raw/imports/papers/wu-2023-dobdikta.pdf#page=2)，电子页 2。
[^24]: 羰基杂化 h-BNCO-1 的二元绿光发光层，[h-BNCO-1](../raw/imports/papers/cheng-2024-h-bnco.pdf#page=2)，电子页 2。
[^25]: TCZBAC／TCZBAO 的羰基稠合与绿光器件，[单羰基骨架](../raw/imports/papers/yang-2024-tczbao.pdf#page=2)，电子页 2。
[^26]: 羰基锁定的 CO-BCzBN 与 CO-DABNA 蓝光器件，[羰基锁对照条件](../raw/imports/papers/zheng-2025-co-bczbn-dabna.pdf#page=4)，电子页 4。
[^27]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[Refs. 18、20](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=11)，电子页 11。
[^28]: f-DOABNA 的螺旋 B／N／O 骨架与深蓝器件，[螺旋结构](../raw/imports/papers/weerasinghe-2024-f-doabna.pdf#page=2)，电子页 2。
[^29]: tBO-4B 的四硼稠环与湿法、蒸镀深蓝器件，[多硼线性结构](../raw/imports/papers/cheng-2025-tbo-4b.pdf#page=2)，电子页 2。
[^30]: BNO、BNDO、BNTO 的逐步羰基刚化与 OLED 运行寿命，[原文骨架及寿命动机](../raw/imports/papers/hu-2025-bno-carbonyl-rigidity.pdf#page=2)，电子页 2。
[^31]: 含硫与含硒发射体的效率滚降对照，[MR 体系的滚降模型](../raw/imports/papers/chen-2026-rolloff.pdf#page=2)，电子页 2。
[^32]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[三嗪 T₂ 和甲苯数据](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=6)，电子页 6。
[^33]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED（相关文件），[同题手稿（PDF，17 页，馆藏编号 1264）](../raw/imports/papers/wang-2026-ddobdikta-version-1264.pdf#page=1)，电子页 1。
:::
