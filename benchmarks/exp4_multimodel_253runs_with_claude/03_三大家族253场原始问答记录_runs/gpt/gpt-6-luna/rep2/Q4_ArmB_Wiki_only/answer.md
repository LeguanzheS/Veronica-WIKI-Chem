## 1. 羰基并环：色移方向取决于它改动了哪个电子态

**单硼蓝光母核中，羰基化使发射蓝移、谱带变窄。** BCz-BN → CO-BCzBN 的稀甲苯峰从 482 nm 移至 462 nm（−20 nm），FWHM 从 32 nm 收窄至 26 nm；t-DABNA → CO-DABNA 从 460 nm 移至 445 nm（−15 nm），FWHM 从 33 nm 收窄至 28 nm。羰基并环抑制外围给体的共轭，使跃迁能隙增大。两组器件采用敏化层：BCzBN 系列 EQE 为 37.9%（峰值）/ 26.7%（1,000 cd·m⁻²），DABNA 系列为 22.8% / 9.3%。[carbonyl-shift-reversal，脚注 1、4]

**多硼母核上方向反转。** v-DABNAMe → CO-v-DABNAMe 从 468 nm 红移至 503 nm（+35 nm），FWHM 从 15 nm 增至 21 nm；苯基版本 CO-v-DABNAPh 为 508 nm（+40 nm），FWHM 21 nm。B2 → COB2 从 455 nm 红移至 507 nm（+52 nm），FWHM 从 21 nm 增至 25 nm。这里羰基显著稳定多硼核心的最低未占轨道，LUMO 下移超过 HOMO 的变化，净效应是带隙缩小而红移。[carbonyl-shift-reversal，脚注 1–3、6]

计算/电化学数据给出的多硼 v-DABNA 例子中，LUMO 从 −2.44 eV 降至 −4.97 / −5.03 eV（约 −2.53 / −2.59 eV）；HOMO 从 −5.07 eV 移至 −5.40 / −5.44 eV（约 −0.33 / −0.37 eV）。因此 HOMO/LUMO 的相对移动解释了红移。资料还报告 S₁–T₁ 自旋轨道耦合由 0.134 增至 0.456–0.552 cm⁻¹，支持高阶三重态参与 RISC；但这里**没有给出可直接对照的单硼、多硼逐一 ΔE_ST、k_r 与 k_RISC 数值表**，不能据此补写各分子的定量增减。[carbonyl-shift-reversal，脚注 7–9]

多硼羰基器件在无敏化二元器件中仍表现出高效率：CO-v-DABNAMe / CO-v-DABNAPh 的直接器件 EQE 分别为 35.3% / 36.2%，对应滚降数据见原词条；COB2/SF3-TRZ（3 wt%）报告 k_RISC = 1.7 × 10⁶ s⁻¹、EQE 37.3%，1,000 cd·m⁻² 时为 27.6%。相较之下，单硼蓝光羰基体系使用敏化层。此差异与多硼体系的核心轨道稳定和更强自旋轨道耦合相符，但器件主体与掺量不同，不能把效率差异完全归因于羰基结构。[carbonyl-shift-reversal，脚注 4–6]

对多硼羰基产物，谱带增宽伴随能量带宽变小：CO-v-DABNAMe 的 503 nm / 21 nm 对应约 **0.103 eV**；CO-v-DABNAPh 的 508 nm / 21 nm 对应约 **0.101 eV**（按 ΔE ≈ 1240·FWHM/λ² 换算）。原词条明确记录羰基化后的溶剂致变色与敏化依赖讨论，但没有给出一套足以跨全部体系比较的完整溶剂序列数值，故不能外推统一趋势。[carbonyl-shift-reversal，脚注 2、5]

作为纯几何平面化对照，Hu 系列 BNO → BNDO → BNTO 的二面角由 84.6° 降至 32.3°、5.8°；甲苯峰为 477、489、483 nm，延迟寿命约 12、2、2 μs。平面化本身没有保证蓝移，且不是单纯亚甲基桥对双硼母核的配对实验。**该指定对照当前通道未记载。**[hu-2025-bno-carbonyl-rigidity，脚注 1、4–6]

## 2. 硼氧与硼氮：谱宽由激发态局域性和器件环境共同决定

在外围 SAC 给体相同的 BO-SAC / BN-SAC 对照中，室温甲苯峰均为 478 nm，但 FWHM 分别为 53 nm 和 20 nm；77 K 估算 ΔE_ST 分别为 0.58 eV 和 0.08 eV。词条据拟合给出的 k_RISC 约为 0.18 × 10⁶ 与 1.96 × 10⁶ s⁻¹。也就是说，峰位重合不代表激发态性质相同：BO 核心对应更强长程电荷转移成分和更宽谱带，BN 核心则保留较局域共振特征。[obn-obo-acylation-packing-blue，脚注 5–6]

固态还会进一步放大差异。ODBN 在稀甲苯为 429 nm / 16 nm，掺入 10 wt% DBFDPO 器件后为 446 nm / 24 nm，EQE 24.15%；说明溶液窄带不能直接代表器件带宽。其他氧桥例子也显示拓扑和堆积很关键：3TBO 与 5TBO 在 PPT 30 wt% 中均发 484 nm，但峰值 EQE 为 17.3% / 26.2%；BO-pMeCz 在 435 nm / 25 nm 取得 31.75% 峰值 EQE。[obn-obo-acylation-packing-blue，脚注 2–3、7–8]

## 3. 将深蓝 EL 控制在 30 nm 内的拓扑策略

关键是避免氧/羰基引入后形成长程、易受环境影响的给受体电荷转移态；同时可用刚性融合或桥连共振来增强自旋耦合。

- **DABNA 后期区域选择性酰化并环：** p-tBu-DABNA-CO-TBP 的计算 SOC 从母体 0.046 增至 0.434 cm⁻¹；1 wt% PhCzBCz 薄膜为 454 nm / 12 nm，敏化器件为 451 nm / 9 nm、峰值 EQE 27.9%。[obn-obo-acylation-packing-blue，脚注 1、9]
- **BN 与 BOCz 桥连协同共振：** BNCz-BOCz、BNA-BOCz 直接器件约 455 nm，FWHM 23 nm，EQE 40.2% / 36.9%；超荧光版本为 27 nm、EQE 42.6% / 40.7%。[obn-obo-acylation-packing-blue，脚注 4]

这些例子说明氧桥/羰基并非天然窄带或宽带标签；外围给体连接方式、共振拓扑、是否形成长程 CT，以及固态堆积共同决定谱宽与效率。

**出处说明：**以上为 Arm B Wiki-only 取证，引用格式为 Wiki slug + 脚注号。原词条的脚注链接含原始 PDF 路径；本回答未打开或读取 PDF。