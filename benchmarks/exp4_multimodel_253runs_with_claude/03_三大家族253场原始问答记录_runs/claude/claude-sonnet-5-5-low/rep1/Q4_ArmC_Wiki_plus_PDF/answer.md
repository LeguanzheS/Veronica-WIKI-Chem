# 羰基桥与氧桥在含硼 MR-TADF 中的位移和线宽反转（Arm C：Wiki + PDF 回查）

**核实范围：** 我在 PDF 原页上直接核对了三处：`zheng-2025-co-bczbn-dabna.pdf#page=6`、`chen-2026-cob2.pdf#page=6` 和 `yang-preprint-bo-bn-sac-core.pdf#page=33`。其余数值来自 Wiki 页面，其脚注指向的 PDF 页码我这次没有逐页回查，下文每处都标明。

## 1. 羰基并环：单硼蓝移，多硼红移

### 1.1 配对数据

稀甲苯、10⁻⁵ M、298 K，λem 与 FWHM 单位为 nm。

| 母体 → 羰基产物 | λem / FWHM | 位移 | 出处 |
|---|---|---|---|
| BCz-BN → CO-BCzBN | 482/22 → 462/16 | −20 | zheng-2025-co-bczbn-dabna.pdf#page=6，Table 1（已核实） |
| t-DABNA → CO-DABNA | 460/23 → 445/18 | −15 | 同上（已核实） |
| v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh | 468/15 → 503/21、508/21 | +35、+40 | Wiki `zheng-2026-carbonyl-v-dabna`，脚注 2，对应 zheng-2026-carbonyl-v-dabna.pdf#page=6（Wiki 转引，未回查） |
| B2 → COB2 | 455/31 → 507/35 | +52 | chen-2026-cob2.pdf#page=6（已核实 507 nm/35 nm） |

### 1.2 前线轨道：为什么符号相反

**单硼（BCz-BN、t-DABNA）：**
- 羰基桥并入外围芳胺供体，主要削弱供电子共轭并抑制外围弛豫，使带隙变宽，所以蓝移并窄化。
- 这一机理来自 Wiki 页 `carbonyl-shift-reversal` 的归纳。当前通道没有记载单硼体系 HOMO/LUMO 的具体移动量，我不给数值。

**多硼（CO-v-DABNA 系列）：**
- 实测 HOMO 从 −5.07 eV 降至 −5.40/−5.44 eV，下降约 0.33–0.37 eV。
- LUMO 从 −2.44 eV 降至 −2.97/−3.03 eV，下降约 0.53–0.59 eV。
- LUMO 稳定幅度大于 HOMO，带隙变窄，所以红移。
- 出处：Wiki `zheng-2026-carbonyl-v-dabna`，脚注 7，对应 zheng-2026-carbonyl-v-dabna.pdf#page=3。HOMO 来自 CV，LUMO 由吸收起始光学带隙推得，二者口径不同。
- `chen-2026-cob2.pdf#page=6` 已核实：COB2 在己烷中 481 nm、在 DMF 中 570 nm，红移 89 nm，作者认为这源于羰基的强吸电子性带来中等程度的长程电荷转移（LRCT）。

### 1.3 ΔE_ST、k_r 与 k_RISC

**单硼（PhCzBCz 中 1 wt% 薄膜，已核实）：**

| 分子 | ΔE_ST | k_r | k_RISC |
|---|---|---|---|
| BCz-BN | 0.16 eV | 10.2×10⁷ s⁻¹ | 1.4×10⁴ s⁻¹ |
| CO-BCzBN | 0.22 eV | 23.5×10⁷ s⁻¹ | 1.6×10⁴ s⁻¹ |
| t-DABNA | 0.18 eV | 6.0×10⁷ s⁻¹ | 2.1×10⁴ s⁻¹ |
| CO-DABNA | 0.22 eV | 24.6×10⁷ s⁻¹ | 3.9×10⁴ s⁻¹ |

- 羰基化使 ΔE_ST 增大，k_r 提高 2.4–4 倍，但 k_RISC 仍只有 10⁴ s⁻¹ 量级。
- 延迟寿命长，分别为 65.9 μs 和 31.2 μs，三重态在高亮度下大量堆积，滚降因此剧烈。
- 实际工作中需要敏化层，Wiki `carbonyl-shift-reversal` 脚注 4 对应 zheng-2025-co-bczbn-dabna.pdf#page=7（Wiki 转引）：
  - CO-BCzBN：PhCzBCz + 35 wt% 4TCzBN，EQE 37.9%/26.7%（峰值/1,000 cd/m²）。
  - CO-DABNA：PhCzBCz + 15 wt% 3Cz2BN，EQE 22.8%/9.3%。

**多硼（出处 Wiki `zheng-2026-carbonyl-v-dabna`，对应 zheng-2026-carbonyl-v-dabna.pdf#page=4–6、9，Wiki 转引）：**
- 77 K 起始法 ΔE_ST 从 26 meV 降至 14/15 meV。SCS-CC2 计算值为 0.037/0.031/0.034 eV。
- S₁–T₃ SOC 从 0.134 cm⁻¹ 升至 0.456/0.552 cm⁻¹，而 S₁–T₁ SOC 同为 0.028 cm⁻¹。这说明提速的主要是高阶三重态通道，并带有部分 n–π* 混合。
- PhCzBCz 中 k_RISC 从 2.3×10⁵ 升至 5.2/5.8×10⁵ s⁻¹。DMIC-TRZ 中从 5.6×10⁵ 升至 8.4/9.1×10⁵ s⁻¹。
- PLQY 为 98–99%。
- DMIC-TRZ 1 wt% 二元直接器件：
  - 峰值 EQE 35.3%（Me）和 36.2%（Ph）。
  - 1,000 cd/m² 时 EQE 为 34.1% 和 34.8%。
  - 相对滚降 3.4% 和 3.9%，而 v-DABNAMe 母体为 20.0%。
  - 水平偶极比例 83% 和 85%。
- 因此多硼羰基化分子无需敏化层。

**B2 体系（chen-2026-cob2.pdf#page=6，已核实）：**
- COB2 的 ΔE_ST 为 0.10 eV。
- 延迟寿命 0.8 μs，k_RISC 为 1.7×10⁶ s⁻¹，PLQY 为 97%，k_r^S 为 4.0×10⁷ s⁻¹。
- 作者的计算认为 COB2 中出现了 B2 和 AcB2 都没有的高效 T₂ 通道。
- 原文提醒：发射能量不同的分子，其 k_RISC 不宜直接比较。
- SF3-TRZ 3 wt% 直接器件：EL 为 532 nm/47 nm，EQE 37.3%/27.6%（Wiki 页 `chen-2026-cob2`，对应 pdf#page=8，转引）。

### 1.4 仅做几何平面化的对照（AcB2）

- AcB2 的 λem 为 444 nm，FWHM 为 22 nm（0.13 eV），相对 B2 的 455/31 nm 蓝移 11 nm 并窄化。
- ΔE_ST 从 0.17 eV 增至 0.19 eV。
- k_RISC 仅 5.6×10⁴ s⁻¹，COB2 比 AcB2 快 30 倍以上。
- 以上均出自 chen-2026-cob2.pdf#page=6，已核实。
- 原文称 AcB2 为 "planarized"，但桥的具体化学式（是否为饱和亚甲基）在我读取的页面中没有明确，我不据此断言。
- 结论：单纯平面化只窄化并轻微蓝移，不加速 RISC。红移和提速来自羰基的电子效应。

### 1.5 线宽：nm 变宽，eV 反而变窄

- COB2：B2 的 31 nm（原文对应 0.18 eV）变为 35 nm（0.16 eV），nm 变宽，eV 变窄（pdf#page=6，已核实）。
- CO-v-DABNA：Fig. 3 标注 0.083/0.103/0.099 eV，对应 v-DABNAMe、CO-v-DABNAMe、CO-v-DABNAPh。该体系 eV 带宽没有变窄，反而增大约 0.016–0.020 eV。
- 因此“nm 增宽、eV 变窄”只在 B2 体系成立，不能推广到 v-DABNA 体系。
- CO-v-DABNAMe 的薄膜（DMIC-TRZ）FWHM 为 20 → 26 nm，直接器件 EL 为 25 → 26 nm（Wiki `carbonyl-lock-green`，对应 pdf#page=7、9）。
- COB2 溶剂致变色明显（+89 nm），LRCT 增强，这是 nm 变宽的物理来源之一。

> [!NOTE]
> 跨论文比较时，主体和掺量不同：PhCzBCz、DMIC-TRZ、SF3-TRZ，以及 1 wt% 和 3 wt%。应先用各自母体–产物的差值比较，再评价滚降。

## 2. 硼氧核与硼氮核的谱宽分叉，以及 <30 nm 深蓝的结构准则

### 2.1 控制变量对照：BO-SAC 与 BN-SAC

已核实：yang-preprint-bo-bn-sac-core.pdf#page=33，Table 1。甲苯中，供体相同（螺环吖啶，SAC）。

| 分子 | λabs | λem | FWHM | ΔE_ST | PLQY | τd | k_r | k_RISC |
|---|---|---|---|---|---|---|---|---|
| BO-SAC | 377 nm | 478 nm | 53 nm | 0.58 eV | 59% | 2.03 μs | 0.80×10⁷ s⁻¹ | 0.18×10⁷ s⁻¹ |
| BN-SAC | 464 nm | 478 nm | 20 nm | 0.08 eV | 68% | 1.02 μs | 1.36×10⁷ s⁻¹ | 1.96×10⁷ s⁻¹ |

- 发射峰同为 478 nm，但 BO-SAC 的 FWHM 是 BN-SAC 的 2.65 倍。
- ΔE_ST 相差 0.50 eV，k_RISC 相差约 11 倍。
- 吸收也差异显著：BO-SAC 的 377 nm 吸收远在发射之前，吸收与发射错开 101 nm，说明发射态不是 MR 型局域跃迁，而是带明显电荷转移（CT）的态。
- 这是对本研究问题的直接对照，它只有预印本，且无 OLED 数据（Wiki `obn-obo-acylation-packing-blue`，脚注 5）。
- 机理解释（作者式推断）：O 的电负性强，对 B 的 π 给予弱，核心受体变强，外围强供体与核之间形成长程电荷转移，MR 的交替局域化被破坏，S₁ 与 T₁ 空间分离不充分，因此谱变宽、ΔE_ST 增大。当前通道对 BO-SAC 的轨道分析只有这个定性描述，未记载定量的前线轨道分布。

### 2.2 固态器件中的类似现象（均转引自 Wiki `obn-obo-acylation-packing-blue`，未回查 PDF）

- ODBN（O–B–N–B–N）：甲苯 429/26 nm，器件 446/54 nm，EQE 24.15%（jin-2023-odbn.pdf#page=3、5）。
- 3TBO 与 5TBO：高掺杂、PPT 30 wt%，薄膜带宽 47/43 nm（meng-2022-3tbo-5tbo.pdf#page=4、7）。
- 另有 BO-2Cz 系列：BO-2Cz 的 EL 为 404 nm/31 nm，EQE 7.3%（wang-2026-bo-2cz.pdf#page=5，Wiki 转引）。
  - 己烷中 FWHM 仅 18 nm，膜中 32 nm。
  - 该体系无微秒延迟，机制归于 HLCT 或热激子，而非 TADF。
  - 在 TADF 窄带路线之外，这是又一种“窄带但不靠 RISC”的拓扑。

### 2.3 <30 nm 深蓝的拓扑准则

准则：不要把氧桥或羰基当作独立的强拉电子单元外挂在扭转的强供体上。应让它们嵌入同一个共振骨架，使氧或羰基与 B/N 共享同一 π 体系，避免形成长程电荷转移。同时要保持刚性，并通过 SOC 或高阶三重态通道补偿 ΔE_ST。

**策略 A：DABNA 后期酰化并环（p-tBu-DABNA-CO-TBP）**（Wiki `obn-obo-acylation-packing-blue`，脚注 1、9，对应 matsumuro-2026-acylation.pdf#page=6–7，转引）
- 计算 S₁–T₁ SOC 从 0.046 cm⁻¹ 增至 0.434 cm⁻¹。
- 1 wt% PhCzBCz 膜：454 nm/22 nm。
- PPF 中经 m4TCzPhBN 敏化：EL 451 nm/29 nm，峰值 EQE 27.9%，1,000 cd/m² 时 11.6%。
- 这是敏化器件，不是直接器件，且滚降较大。

**策略 B：BN 与硼氧咔唑共价融合（BNCz-BOCz、BNA-BOCz）**（he-2026-bridged-bocz.pdf#page=8，Wiki 转引）
- 直接器件：约 455 nm，FWHM 23 nm，EQE 40.2%/36.9%。
- 改为超荧光后：FWHM 27 nm，EQE 42.6%/40.7%。
- 氧参与的是桥连共振，线宽仍低于 30 nm。

**对照（羰基/砜桥，<30 nm 但效率较低）：**
- TP-SDO、2TP-SDO：SF3-TRZ 直接器件，EL 464/460 nm，FWHM 26 nm（3 wt%），EQE 15.8%/12.9%。
- 其 k_RISC 仅约 8×10³ s⁻¹，ΔE_ST 为 0.26 eV。
- 说明窄带可以做到，但高效率还需要敏化或 SOC 设计（学位论文 `wang-2025-carbonyl-blue-thesis`，Wiki 页，PDF 未回查）。

**线宽判据汇总：**
1. 外围供体与核之间不应出现大的二面角和长程电荷转移，应有共平面共振连接。
2. 氧或羰基应在刚性稠环内部，抑制低频扭转。
3. 注意 BNO 系列的反例（Wiki `hu-2025-bno-carbonyl-rigidity`，转引）：羰基桥连越多，二面角越小（84.6° → 32.3° → 5.8°），但甲苯 FWHM 反而从 20 nm 增至 36–37 nm，溶剂致变色加强。所以刚性不等于窄带，关键是电荷转移成分。

## 3. 当前通道未记载或不确定的项

- 单硼羰基化体系 HOMO/LUMO 的具体移动量，未记载。
- BO-SAC 的计算轨道和 SOC 数值，未记载。
- AcB2 桥的化学式，未明确。
- 策略 A、B 的 PDF 页我没有回查，其数值来自 Wiki 转引。
- zheng-2026 和 chen-2026 的 Table 2 器件数据，来自 Wiki 转引。