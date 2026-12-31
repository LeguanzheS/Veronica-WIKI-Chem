## 一、羰基并环：单硼蓝移，多硼红移

**单硼母核的配对实验**显示，稀甲苯中 Bcz-BN → CO-BczBN 从 **482/22 nm**（峰位/FWHM）变为 **462/16 nm**，蓝移 **20 nm**、收窄 **6 nm**；T-DABNA → CO-DABNA 从 **460/23 nm** 变为 **445/18 nm**，蓝移 **15 nm**、收窄 **5 nm**。Wiki 将其归因于羰基锁定抑制外围芳胺给体的弛豫与供电子共轭，从而拉大光学带隙。两类蓝光器件采用敏化层：CO-BczBN 的峰值/1,000 cd·m⁻² EQE 为 **37.9%/26.7%**，CO-DABNA 为 **22.8%/9.3%**。〔Wiki `carbonyl-shift-reversal` 脚注 1、4；PDF `zheng-2025-co-bczbn-dabna.pdf`，脚注锚点所指页待核〕

**多硼母核方向相反。** V-DABNA → CO-V-DABNA 从 **468/15 nm** 红移至 **503/21 nm**（+35 nm）；另一产物 CO-V-DABNAPH 为 **508/21 nm**（+40 nm）。B2 → COB2 从 **455/31 nm** 红移至 **507/35 nm**（+52 nm）。Wiki 报告 CO-V-DABNA 系列的 LUMO 从 **−2.44 eV** 降至 **−2.97/−3.03 eV**，HOMO 从 **−5.07 eV** 降至 **−5.40/−5.44 eV**：LUMO 稳定幅度更大，净效应与红移相符。〔Wiki `carbonyl-shift-reversal` 脚注 2、3、7；相关 PDF `zheng-2026-carbonyl-v-dabna.pdf`、`chen-2026-cob2.pdf`，精确表号/页码尚未核实〕

Wiki 还报告 CO-V-DABNA 的 **S₁–T₃ SOC** 从 **0.134 cm⁻¹** 增至 **0.456–0.552 cm⁻¹**；DMIC-TRZ、1 wt% 直接器件 EQE 从母体 **27.0%/21.6%** 提至 **35.3%/34.1%**（峰值/1,000 cd·m⁻²），滚降约 **3.4%**。CO-V-DABNAPH 对应 **36.2%/34.8%**，滚降约 **3.9%**。COB2 在 SF3-TRZ、3 wt% 直接器件中报告 **kRISC = 1.7×10⁶ s⁻¹**、EQE **37.3%/27.6%**。〔Wiki `carbonyl-shift-reversal` 脚注 5、6、8、9〕

**问题所要求的动力学细项并未完整出现在已读 Wiki 片段中。** 单硼和多硼配对的 HOMO/LUMO 位移全套数据、ΔE_ST 数值与增减方向、k_r 数值，以及 T₂/T₃ 分通道的 k_RISC 或 SOC 对照，当前通道未记载到足以逐项定量核实。已查到的多硼 S₁–T₃ SOC 增大，不能替代这些缺失的速率或能隙数据。故“单硼因 k_r/k_RISC 怎样变化而强滚降、多硼因高位三重态通道而低滚降”的定量因果链，不能仅凭当前已读内容补齐。

对“双硼母核只加饱和亚甲基桥”的几何平面化对照，所需具体化合物、波长、动力学数据也未在当前读取片段中出现；当前通道未记载该项。多硼羰基化后，V-DABNA 系列溶液 FWHM 从 **15 nm** 增至 **21 nm**；但其能量带宽（eV）及溶剂致变色变化未在已读片段中给出，当前通道未记载该项。〔Wiki `carbonyl-shift-reversal`〕

## 二、硼氧与硼氮：相同峰位不代表相同谱宽

连接相同螺环吖啶（SAC）给体的控制变量对照中，bo-SAC 与 bn-SAC 在室温甲苯中峰位同为 **478 nm**，但 FWHM 分别为 **53 nm** 与 **20 nm**，bo 核超过 bn 核两倍。该条目给出的 **77 K 估算 ΔE_ST** 分别为 **0.58 eV** 与 **0.08 eV**，推导 k_RISC 分别为 **0.18×10⁷** 与 **1.96×10⁷ s⁻¹**。这是预印本数据，且该对照无 OLED 器件。条目将谱宽差异联系到 bo-SAC 较强的长程电荷转移成分、bn-SAC 较局域的共振特征。〔Wiki `obn-obo-acylation-packing-blue` 脚注 5、6；`yang-preprint-bo-bn-sac-core.pdf`，精确页/表号待核〕

固态也能出现明显展宽：ODBN 在稀甲苯为 **429/26 nm**，掺入 DBFDPO 10 wt% 后器件变为 **446/54 nm**，峰值 EQE **24.15%**。条目另报计算 S₁–T₂ SOC **0.78 cm⁻¹**，但这不足以单独推出器件谱宽或 RISC 速率。〔Wiki `obn-obo-acylation-packing-blue` 脚注 2、7；`jin-2023-odbn.pdf`，精确页/表号待核〕

## 三、要把深蓝 EL FWHM 控制在 30 nm 内

现有条目支持两类策略：

- **后期酰化并环，保持骨架局域共振。** P‑tBu‑DABNA‑CO‑TBP 的计算 S₁–T₁ SOC 从母体 **0.046 cm⁻¹** 增至 **0.434 cm⁻¹**。1 wt% PHCzBCz 膜为 **454/22 nm**；在 PPF 中使用 M4TCzPHBN 敏化后，EL 为 **451/29 nm**，峰值 EQE **27.9%**，1,000 cd·m⁻² 时 **11.6%**。这满足器件 FWHM <30 nm，但高亮度效率仍低于峰值。〔Wiki `obn-obo-acylation-packing-blue` 脚注 1、9；`matsumuro-2026-acylation.pdf`，精确页/表号待核〕
- **把硼氮与硼氧咔唑单元共价桥连，形成协同共振。** BNCz‑BOCz 与 BNA‑BOCz 的直接器件半峰宽均为 **23 nm**，峰值/1,000 cd·m⁻² EQE 分别为 **40.2%/36.9%** 与 **36.9%** 峰值（条目未列其对应工作点值）。改用超荧光后，半峰宽 **27 nm**、EQE **42.6%/40.7%**。〔Wiki `obn-obo-acylation-packing-blue` 脚注 4；`he-2026-bridged-bocz.pdf`，精确页/表号待核〕

因此，可核查的结构方向是让氧/羰基修饰留在受约束、协同共振的骨架内，并避免扭曲外围强给体引入显著长程电荷转移或易造成固态展宽的堆积。现有例子中，酰化并环与桥连协同共振分别实现 **29 nm** 和 **23–27 nm** 的深蓝器件带宽；不能据此把氧桥本身概括成天然窄带设计。

## 出处核验范围

本答复直接读取了 atlas 与 desk8 SQLite 中 `carbonyl-shift-reversal`、`obn-obo-acylation-packing-blue` 条目。按用户要求的 Arm C，最终出处还需同时给出 Wiki slug 与原 PDF 电子页码/表号；本轮尚未完成锚点逐页回查，所以对上述 PDF 的页/表号明确标为待核，而没有伪造定位信息。