---
page_id: risc-evidence.md
title: 薄膜 RISC 速率与器件证据
aliases:
  - 薄膜 RISC
  - 快速 RISC
  - k_RISC
  - 反向系间窜越速率
  - 延迟发光寿命
keywords:
  - RISC
  - 延迟发光
  - 重原子
  - 位阻
  - 器件滚降
---

# 薄膜 RISC 速率与器件证据

## 简介

::: wiki-intro
薄膜中的 RISC 速率通常由瞬态发光、不同发光分量的量子产率和动力学模型估算。读数时要同时查主体、浓度、温度和拟合口径。[[dabna-risc|DABNA-1 的多态路径]]给出了理论布居模型的一个例子，下面则从实验掺杂膜出发，追踪与后续 OLED 数据的关联。
:::

::: wiki-infobox
- 研究对象：薄膜与器件
- 对照内容：反向系间窜越速率与高亮度效率
:::

[[su-2025-mr-soc-review|自旋轨道耦合综述]] 按杂原子、构型与激发态讨论 MR 的耦合路径；[[aarti-2025-hyperfluorescence-review|超荧光综述]] 将敏化剂动力学连接到终端发射体和器件。两篇的个别表格引文问题在论文页标出，并沿已核原始文献建立引用关系。

[[lee-2026-dbn-chalcogen-bridges|DBN-H／O／S]] 固定 SiDBFCz／1 wt% 膜，分别给出寿命、PLQY 和模型估算速率；表中谱峰与起始位置能隙分列。[[hou-2025-tdabna-substituents|t-DABNA 对位取代]] 固定 5 wt% PhCzBCz 膜，原始 Figure 3 与正文的计算能隙归属有差异，实验薄膜记录不与计算值合并。

[[liu-2026-bn-pt|BN-Pt 配位系列]] 固定 2 wt% SiTrzCz2 膜，分别保留 τd、量子产率和模型速率；BN-Pt4 的更快 k_RISC 同时伴随更长 τd，不能单按延迟寿命倒数排序。[[lee-2026-bn-gyr-one-pot|BN-G／Y／R]] 的正文概括量级与 Table 1 不一致，结构化记录采用表格原值和对应主体。

[[zheng-2026-carbonyl-v-dabna|CO-v-DABNAMe／Ph]] 的 PhCzBCz 与 DMIC-TRZ 各为 1 wt%，薄膜速率按主体分组。[[xing-2024-bncz-npo-nps-preprint|BNCz-NPO／NPS 两个版本]] 的部分溶液 k_ISC、k_nr 已修订，版本导读逐项指向原表，勿混用两版字段。

[[tian-2026-bn-os-ss-so|BN-OS／SS／SO]] 固定1 wt% PhCzBCz膜，BN-SO的S₁–T₁ SOC最高却有最慢k_RISC，计算耦合与实验模型速率分别记录。[[song-2026-anthracene-tsct|蒽桥／氘代系列]] 固定3 wt% BH02膜，氘代后的两对k_RISC均低于各自未氘代体；TTU和TADF器件另分配方。

[[hou-2026-me-tdabna-sf-preprint|Me-t-DABNA-SF]] 的3 wt% PhCzBCz膜与外加敏化膜分别记录。[[xiao-2026-dbtpbn-preprint|DBTPBN异构体]] 的5 wt% 2,6-DCzPPy膜保留表头ns／μs；原文同段将瞬时和延迟两值都写成μs，数据采用表头与图轴交叉核对的单位。

## 同一研究内可直接核对的结构对照

[[min-2025-idcz-b|Cz-B 的逐级吲哚融合]] 分列 mCBP 和 oCBP:mCBP-CN 两种 1 wt% 膜。[[huang-2026-dabna-tp-dipxz|DABNA-TP-DiPXZ]] 的 PPF 速率采用 3、6、9 wt% 的逐档数据，补充 Table S4 为直接来源。

[[fu-2026-cbn-auxiliary|CBN-A／C／P]] 固定 3 wt% PhCzBCz 薄膜，CBN-C 在 Table 1 有较高的 k_RISC，却有三者中较低的 PLQY。正文与表格的速率差异在论文页注明，器件另以直接和敏化两种配方查看。

| 薄膜和材料 | k_RISC（s⁻¹） | 相应器件证据 |
| --- | --- | --- |
| DMIC-TRZ／3 wt%，CzO-BN → CzS-BN | 3.3 × 10⁵ → 5.10 × 10⁶ | 同主体和浓度，10,000 cd/m² 的 EQE 从 12.4% 到 25.2%。[^1] |
| SiCzCz／SiTrzCz2（2:1）／1.5 wt%，BBCz-1Te → BBCz-2Te | 3.2 × 10⁵ → 2.8 × 10⁶ | 同一混合主体，10,000 cd/m² 的 EQE 为 10.0% 和 25.4%。[^2] |
| 2,6-DCzPPy／2 wt%，DiKTaSe → tBuCz-DiKTaSe | 9.97 × 10⁴ → 1.65 × 10⁵ | 同主体和浓度，1,000 cd/m² 的 EQE 分别为 6.5% 和 10.2%。[^3] |
| p-PhBCzPh／3 wt%，DBTBN → DBSeBN | 1.3 × 10⁵ → 1.11 × 10⁷ | 同主体和浓度的直接器件，1,000 cd/m² 的 EQE 由 15.4% 到 23.3%。[^4] |
| PhCzBCz／1 wt%，pSeXBNO → 1pSeXBN → pSeXBN | 7.5 × 10⁶ → 1.50 × 10⁷ → 4.80 × 10⁷ | 同主体和浓度的溶液加工器件，1,000 cd/m² 的 EQE 为 1.8%、12.5%、18.4%。[^5] |
| DMIC-TRZ／1 wt% 薄膜，BCzBNSS-1／BCzBNSS-2／BCzBNSSe | 1.2 × 10⁵／1.1 × 10⁵／2.0 × 10⁶ | 对应绿光器件在 10,000 cd/m² 时的 EQE 为 17.0%、17.5%、25.6%。[^6] |

## 从速率估算追到效率

[[cheng-2025-tbo-4b|tBO-4B]] 的真空沉积掺杂膜给出 4.23 × 10⁶ s⁻¹ 的拟合值，论文还对照了两种制备方式的取向与器件数据。[[jin-2024-idad-bncz|IDAD-BNCz 与 TIDAD-BNCz]] 的薄膜速率来自 1 wt% 掺杂膜，直接器件使用 3–20 wt%。沿同一论文的两个表分开核对即可查到各样品的条件。

[[fan-2026-bczbn-phosphorus|BCzBN-PO 和 BCzBN-PS]] 在 PPF／2 wt% 薄膜中给出 1.0 × 10⁵ 和 7.1 × 10⁵ s⁻¹，器件端提供同一主体下的直接和敏化比较。[[saxena-2025-hf-alignment|超荧光的分子间态能级模型]] 用单载流子和 EQE 测量讨论 2PTZBN 体系中的分子间态损失。原始器件数据与动力学模拟都有原文入口。

[[zhang-2024-dmac-se-model|BN-DMAC 的硫硒替换计算]] 用六个分子的同口径预测比较结构。实验值与计算值可分别沿脚注核对。[[hu-2022-tpxzbn|TPXZBN 的薄膜瞬态]] 则需结合正文和 Fig. 3 校验寿命单位。

[[miranda-2024-br-dikta|溴代 DiKTa 的 Zeonex／mCP 对照]] 可查看两个掺杂量的拟合速率。原文讨论了单体、聚集体与激基复合物的叠加，数据表为 mCP 记录保留拟合条件。

[[luo-2024-risc-review|Luo 等的 RISC 加速策略综述]] 将含硫的 2PTZBN 与 BSBS-N1、含硒的 BN-STO 按重原子设计串联，并可回到各自光谱和瞬态实验。

可在 [[spectral-evidence|光物理数据]] 按材料名和 `k_RISC` 筛选，再到 [[oled-evidence|器件数据]] 用发射体和亮度找对应记录。器件 EQE 同时受电荷平衡、取向、光取出和猝灭影响。

[[chen-2024-pxse-bn|pPXSe-BN／mPXSe-BN]] 的 RISC 速率来自 pPhBCzPh 单主体膜，直接器件用含 PO-T2T 的混合主体。[[meng-2023-boicz|1TICz／1BOICz／2BOICz]] 则在相同 mCPBC／20 wt% 条件下保留了薄膜速率、器件亮度和寿命证据。

[[hua-2021-2ptzbn-preprint|2PXZBN／2PTZBN 的早期氧硫桥实验]]对每种发射体均给出甲苯和混合主体薄膜速率。[[jiang-2023-fast-risc-review|Jiang 等的快速 RISC 综述]]收录了该研究，也可沿综述比较其他硫族和金配位案例。

[[li-2023-czacpy-hosts|DPAC-PCN 的主体对照]] 固定 10 wt% 终端，3CzAcPy、9CzAcPy 和 mCP 给出不同的薄膜速率。[[liu-2024-tricomponent-exciplex|三组分激基复合物]] 可对照掺杂终端前后的薄膜寿命与窄带器件。

## 计算通道与薄膜测量

[[xiong-2024-obnpo|o-BNPO／BNPO]] 在相同 PhCzBCz／8 wt% 膜中比较瞬态和取向，另算 T₁→S₁ 与 T₂→S₁ 两条通道。[[keruckiene-2024-dg7|DG7]] 的高溶液 PLQY 与弱薄膜延迟发光说明，可结合主体环境和高位三重态检查能隙的作用。计算读数见 [[theoretical-evidence|计算能隙和跃迁速率]]。

## 本批文献关联

[[xu-2026-qoptz-qoad-exciplex|QOPTZ／QOAD]] 的薄膜速率与 [[wang-2025-carbonyl-blue-thesis|学位稿]] 有精度及数值差异，见 [[publication-variants|报告对照表]]。[[huang-2026-dabna-cn-pxz|DABNA-CN/PXZ]] 的长程与短程电荷转移按作者态归属登记，勿与器件敏化效率混用。

## 后续更正与测量口径

[[ge-2026-heavy-atom-correction|正式图1更正]] 将引用速率数量级从误标的10⁻⁴–10⁻⁶改为10⁴–10⁶ s⁻¹。更正图中的BNSeSe、SSeQ和Se-SFBN是既有文献对照，不作为独立新测量重复入表；它们的介质与方法仍需回原始研究核对。

## 更正原文与硫桥异构体

[[ge-2026-qao-heavy-atom-sites|重原子位点原研究]] 已与 [[ge-2026-heavy-atom-correction|正式图1更正]] 双向连接，历史引用值不重复作为新观测。Table 1的SOC平方符号与所印单位存在不一致，逐行保留说明。[[liu-2026-teczbn-sulfur-isomers|TECzBN]] 的1,2异构体k_RISC原印指数与“约五倍”的同段表述不一致，见 [[publication-variants|报告对照]]；缺少SI时不倒推正确指数。

## 硫位置及螺环位点系列

[[chen-2025-tczbt-regioisomers|tDPABT／tCzBT]] 与 [[liu-2026-teczbn-sulfur-isomers|TECzBN]] 都考察硫的相对位置，态对、主体及浓度按各文保留。[[li-2025-sfx-bn|SFX-2BN／SFX-3BN]] 从外围螺环位点进入发光膜动力学。速率、延迟寿命和PLQY以相应介质及出处成组查看，主表与正文异值见 [[publication-variants|报告对照]]。

## 近能态模型与二元薄膜速率

[[jin-2024-nbo-saf|NBO–SAF]] 分开计算态通道、未注明单位的SI SOC数值及6 wt%膜动力学；单一SOC数字不能替代整套RISC证据。[[wang-2026-4tczbncn|4TCzBNCN]] 的二元薄膜k_RISC与三元发光层中游离4TCzBN的FRET参数分别保存。

## 共同母体与不同膜条件

[[li-2024-th-bn|Th-BN]] 的1 wt% mCBP膜实验速率与理论逐通道及加权结果分别保存。[[gan-2026-pendulum-bn|O桥系列]] 的1 wt% PhCzBCz膜有另一组母体及目标材料速率。[[li-2026-btc-bfc-blue|BTC／BFC]] 保留膜寿命、三重态非辐射速率的表文异值；[[cai-2026-mr-isomer-connectivity|MR连接异构体]] 的S6具名行与主文次序也分别定位。

## 主客体、独立片段与不同薄膜基准

[[xu-2024-pcp-dikta|PCP／Czp-DiKTa]] 的2 wt% 26DCzPPy膜与引用的1.5 wt% mCP中DiKTa基准不是同一组条件。[[chen-2024-dtczbn-cnbt|DtCzBN-CNBT]] 的完整分子、独立片段和物理共混分开。[[zhang-2026-spirobn-dexter|螺芴系列]] 的SI速率按原列保留，主文／SI的主体标注或公式关系不一致处见 [[publication-variants|报告对照]]。

## 硒、外围杂环与引文数据

[[keshri-2024-sebse|SeBSe]] 的溶液与膜速率有不同条件，不能用同分子的另一批单晶参数替代动力学样品。[[nie-2026-para-chalcogen-bn|para-O-BN／para-S-BN]] 分开计算SOC、掺杂膜回收与器件寿命。[[sagae-2025-mes-czbn|MesCzBN论文]] 对照材料的部分速率明确转引前作，保留转引标记。

## 共主体薄膜和电泵扫描的边界

[[wang-2025-selenium-exciplex-spinflip|含硒激基复合物]] 的纯共主体膜与ν-DABNA掺杂膜有独立的延迟寿命和RISC，按实际配比查表。[[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2模型]] 的RISC扫描属于计算条件，正文与图的扫描下限差异保留，不能读作器件实测速率。

## 位点、混合CT与构象取样

[[song-2024-icz-bncz-rolloff|ICz对位和间位系列]] 提供同一研究内的薄膜延迟与速率对照；[[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN]] 对计算态通道和实验动力学分别给证据。[[tan-2026-pag-conformer-violet-oled|PAG]] 的QA／QE计算能量、纯膜与掺杂膜RISC不互填。[[kang-2023-tbisicz-color-stability|tBisICz]] 的ms延迟寿命与速率按原表单位读，不能误作μs。

## 低温中间态与介质限定

[[fu-2025-diqao-triplet-intermediate|anti／syn-DIQAO]] 的200–300 K表格保留各自倍率与±项；低温长寿命支路由作者指认为T₂／T₁，室温回收速率另列。[[wang-2026-ddobdikta|DDOBDiKTa]] 的甲苯和两种主体膜速率分别登记，正式版新增58 meV Arrhenius论证。[[si-2026-hap-czbn-heptazine|正己烷聚集]] 的1.6×10⁶ s⁻¹与 [[wang-2025-picz-tfb-tpt|PPF薄膜]] 的受体对照分别保留实际样品。

## 同一骨架的能隙证据和耦合证据

[[walia-2023-small-gap-preprint|DNDK 的早期能隙研究]] 讨论轨道能级与电子相关。[[walia-dndk-soc|后续自旋轨道耦合研究]] 比较扭曲和准平面异构体的组态混合。要验证共轭受阻对 RISC 的作用，应对同一分子分别记录能隙、耦合和速率，避免把两篇研究当作独立的速率测定。DNDK-1 与 DNDK-2 的组态解释[^7]。

::: wiki-sources
[^1]: [[yang-2026-czso-bn|CzO-BN 与 CzS-BN]] · [电子页 5，Table 1](../raw/imports/papers/yang-2026-czso-bn.pdf#page=5) · [电子页 7，Table 2](../raw/imports/papers/yang-2026-czso-bn.pdf#page=7)。
[^2]: [[yang-2026-bbcz-te|BBCz 碲杂环系列]] · [电子页 4，Table 1](../raw/imports/papers/yang-2026-bbcz-te.pdf#page=4) · [电子页 7，Table 2](../raw/imports/papers/yang-2026-bbcz-te.pdf#page=7)。
[^3]: [[wang-2025-diktase|DiKTaSe 系列]] · [电子页 3，Table 1](../raw/imports/papers/wang-2025-diktase.pdf#page=3) · [电子页 8，Table 2](../raw/imports/papers/wang-2025-diktase.pdf#page=8)。
[^4]: [[chen-2025-dbsebn|DBTBN／DBSeBN]] · [电子页 4，Table 1](../raw/imports/papers/chen-2025-dbsebn.pdf#page=4) · [电子页 6，Table 2](../raw/imports/papers/chen-2025-dbsebn.pdf#page=6)。
[^5]: [[yang-2026-psexbn|pSeXBN 系列]] · [电子页 5，Table 1](../raw/imports/papers/yang-2026-psexbn.pdf#page=5) · [电子页 8，Table 2](../raw/imports/papers/yang-2026-psexbn.pdf#page=8)。
[^6]: [[cheng-2026-bczbnss|BCzBNSS／BCzBNSSe]] · [电子页 6，掺杂膜速率与器件结构](../raw/imports/papers/cheng-2026-bczbnss.pdf#page=6) · [电子页 8，Table 2](../raw/imports/papers/cheng-2026-bczbnss.pdf#page=8)。
[^7]: DNDK 异构体的共轭受阻与自旋轨道耦合，[DNDK-1 与 DNDK-2 的组态解释](../raw/imports/papers/walia-dndk-soc.pdf#page=9)，电子页 9。
:::
