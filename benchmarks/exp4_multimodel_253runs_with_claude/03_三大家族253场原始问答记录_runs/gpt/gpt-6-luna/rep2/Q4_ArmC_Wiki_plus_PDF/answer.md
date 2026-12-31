## 1. 羰基并环：蓝移与红移反转

决定色移方向的关键不是“刚性化”本身，而是羰基接入后主要改变了哪一部分电子结构。单硼体系中，羰基锁定削弱外围芳胺给体共轭、扩大光学带隙；多硼体系中，羰基更显著地稳定核心 LUMO，净效应转为红移。[carbonyl-shift-reversal，脚注 1–3；原文献见下表]

| 配对体系 | 稀甲苯 PL 峰/FWHM（nm） | 位移 | 器件表现 |
|---|---:|---:|---|
| BCz-BN → CO-BCzBN | 482/22 → 462/16 | −20 nm | PhCzBCz 主体、35 wt% 4TCzBN 敏化：EQE 37.9%（峰值）/26.7%（1,000 cd/m²） |
| t-DABNA → CO-DABNA | 460/23 → 445/18 | −15 nm | PhCzBCz 主体、15 wt% 3Cz2BN 敏化：EQE 22.8%/9.3% |
| v-DABNAMe → CO-v-DABNAMe | 468/15 → 503/21 | +35 nm | DMIC-TRZ、1 wt% 直接器件：EQE 27.0%/21.6% → 35.3%/34.1% |
| v-DABNAMe → CO-v-DABNAPh | 468/15 → 508/21 | +40 nm | 同为 DMIC-TRZ、1 wt%：EQE 36.2%/34.8% |
| B2 → COB2 | 455/31 → 507/35 | +52 nm | SF3-TRZ、3 wt% 直接器件：\(k_\mathrm{RISC}=1.7\times10^6\ \mathrm{s^{-1}}\)，EQE 37.3%/27.6% |

来源：单硼光谱 [carbonyl-shift-reversal，脚注 1；zheng-2025-co-bczbn-dabna.pdf#page=6，Table 1]；多硼光谱 [脚注 2；zheng-2026-carbonyl-v-dabna.pdf#page=6，Table 1]、[脚注 3；chen-2026-cob2.pdf#page=6，Table 1]；器件 [脚注 4–6；三篇 PDF 分别 #page=7 Table 2、#page=9 Table 2、#page=8 Table 2]。

多硼 CO-v-DABNA 的实测能级变化支持 LUMO 稳定主导：HOMO 从 −5.07 eV 到 −5.40/−5.44 eV；LUMO 从 −2.44 eV 到 −2.97/−3.03 eV，LUMO 下移超过 0.5 eV，幅度大于 HOMO 的约 0.33–0.37 eV，净结果是红移。其计算 \(S_1-T_3\) 自旋轨道耦合从 0.134 cm⁻¹ 增至 0.456–0.552 cm⁻¹；DMIC-TRZ 直接器件在 1,000 cd/m² 的效率滚降仅 3.4%–3.9%。[carbonyl-shift-reversal，脚注 7–9；zheng-2026-carbonyl-v-dabna.pdf#page=3（能级）、#page=4 Figure 1、#page=5]

但当前 Wiki 摘要没有列出单硼配对的 HOMO/LUMO 数值、两类体系各自完整的 \(\Delta E_\mathrm{ST}\) 配对值及 \(k_r\) 数值；这些量不能从波长位移反推。关于“单硼羰基化必须依赖敏化”的证据边界也应谨慎：Wiki 所列的是敏化器件结果，支持其高亮度表现依赖敏化架构，但未给出这里所需的完整无敏化器件动力学对照。相同地，现有摘要给出多硼的 \(S_1-T_3\) SOC 与 \(k_\mathrm{RISC}\)，没有逐一列出 \(T_2\) 通道矩阵元或完整 \(k_r\) 对照，故不能将它们补写成已核实数值。

双硼 B2 的饱和亚甲基桥对照是 AcB2：原表来源确认该分子与 B2、COB2 同列比较，但当前 Wiki 摘要没有摘录 AcB2 的光谱和动力学数值。其精确变化在当前通道未记载，不能据“平面化”预设色移方向。[carbonyl-shift-reversal，脚注 3；chen-2026-cob2.pdf#page=6，Table 1]

对多硼羰基化体系，波长 FWHM 从 15 增至 21 nm（CO-v-DABNA）或从 31 增至 35 nm（COB2），峰位也移向更长波长。Wiki 未给出相应能量尺度 FWHM（eV）及溶剂致变色的配对数值，不能仅凭 nm 带宽推定 eV 带宽或溶剂响应。

## 2. 硼氧与硼氮：谱宽分叉和窄带拓扑条件

相同螺环吖啶（SAC）给体分别连接 BO、BN 核的控制实验中，室温甲苯 PL 峰都为 478 nm，但 BO-SAC 的 FWHM 为 53 nm，BN-SAC 为 20 nm；77 K 估算 \(\Delta E_\mathrm{ST}\) 分别为 0.58 和 0.08 eV，推导 \(k_\mathrm{RISC}\) 分别为 \(0.18\times10^7\) 和 \(1.96\times10^7\ \mathrm{s^{-1}}\)。作者将 BO-SAC 较宽谱带归因于更强的长程电荷转移成分，而 BN-SAC 保持短程局域共振。该预印本没有 OLED 器件数据。[obn-obo-acylation-packing-blue，脚注 5；yang-preprint-bo-bn-sac-core.pdf#page=33，补充 Table 1]

固态掺杂也可能放大谱宽：ODBN 在稀甲苯为 429/26 nm，掺入 DBFDPO 10 wt% 后器件为 446/54 nm，EQE 24.15%；对照 OBN、NBN 的 EQE 分别为 15.7%、23.02%。这说明溶液窄带并不保证器件窄带，固态极化和堆积会改变发射谱形。[同页，脚注 2、7；jin-2023-odbn.pdf#page=3、#page=5]

要在含氧或羰基设计中维持深蓝 EL FWHM <30 nm并兼顾效率，现有对照支持两类拓扑策略：

- **在既有 DABNA 共振骨架上区域选择性后期酰化并环**：p-tBu-DABNA-CO-TBP 的计算 \(S_1-T_1\) SOC 从母体 0.046 增至 0.434 cm⁻¹；1 wt% PhCzBCz 膜为 454/22 nm，PPF 中经 m4TCzPhBN 敏化的器件为 451/29 nm，EQE 27.9%，1,000 cd/m² 为 11.6%。[脚注 1、9；matsumuro-2026-acylation.pdf#page=7、#page=6]
- **把硼氮单元与硼氧咔唑共价融合，形成桥连协同共振**：BNCz-BOCz、BNA-BOCz 直接器件 FWHM 为 23 nm，EQE 40.2%、36.9%；超荧光器件为 27 nm，EQE 42.6%、40.7%。[脚注 4；he-2026-bridged-bocz.pdf#page=8，Table 2]

这些例子共同表明，拓扑上要约束氧或羰基与外围给体的耦合，保留局域多重共振特征，避免独立扭曲给体引入显著长程 CT；同时应检查固态掺杂后的 EL 谱宽，而不能只用稀溶液 PL 判定窄带。具体到任意新结构，这些是由配对案例支持的设计准则，并非保证 <30 nm 的普适定律。