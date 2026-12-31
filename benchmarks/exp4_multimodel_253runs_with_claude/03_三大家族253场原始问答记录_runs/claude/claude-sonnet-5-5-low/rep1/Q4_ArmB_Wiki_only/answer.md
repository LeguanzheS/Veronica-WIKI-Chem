# 含硼 MR-TADF 中羰基桥与氧桥的波长和谱宽反转（Arm B：仅用 Wiki）

**证据范围。** 我只查到第 1 问的完整配对数据，第 2 问只查到部分。第 2 问里，“相同外围强给体、稀甲苯峰位重合、硼氧核对硼氮核半峰宽超过两倍”的专门配对，Wiki 通道没有检索到。下面凡是“未记载”的项，都是当前通道没有这项数据。

## 1. 羰基并环：单硼蓝移，多硼红移

### 1.1 配对数据（稀甲苯，10⁻⁵ M，298 K）
出处：`carbonyl-shift-reversal` 的脚注 [^1]–[^3]，对应各论文 Table 1（电子页 6）。

| 母体 → 羰基产物 | PL 峰 / FWHM (nm) | 位移 |
|---|---|---|
| BCz-BN → CO-BCzBN | 482/22 → 462/16 | −20 nm |
| t-DABNA → CO-DABNA | 460/23 → 445/18 | −15 nm |
| v-DABNAMe → CO-v-DABNAMe | 468/15 → 503/21 | +35 nm |
| v-DABNAMe → CO-v-DABNAPh | 468/15 → 508/21 | +40 nm |
| B2 → COB2 | 455/31 → 507/35 | +52 nm |

- 单硼体系两组都蓝移，半峰宽收窄 5–6 nm。
- 多硼体系三组都红移，半峰宽增大。

### 1.2 前线轨道：羰基加在哪里，决定移动方向
出处：`carbonyl-shift-reversal` [^7]，对应 zheng-2026 的电子页 3。

- **多硼 CO-v-DABNA 系列：**
  - LUMO 从 −2.44 eV 降到 −2.97 / −3.03 eV，下降超过 0.5 eV。
  - HOMO 从 −5.07 eV 降到 −5.40 / −5.44 eV，下降约 0.33–0.37 eV。
  - LUMO 稳定得更多，带隙变小，所以红移。
  - 作者的解释是羰基直接稳定了多硼核心的 LUMO（DFT 轨道图仍保持 MR 的交替分布）。
- **单硼 CO-BCzBN / CO-DABNA：**
  - Wiki 的解释是羰基锁定抑制外围基团弛豫，并削弱外围芳胺的供电子共轭，使光学带隙变大，所以蓝移并收窄。
  - 这两个分子的 HOMO/LUMO 具体数值，当前通道未记载。

### 1.3 ΔE_ST、k_r 与 k_RISC
出处：`carbonyl-shift-reversal` 与 zheng-2026 页面的表格（电子页 6，Table 1；电子页 4–5，Figure 1）。

- **多硼羰基化：**
  - 77 K 光谱起始的 ΔE_ST：v-DABNAMe 26 meV，CO-v-DABNAMe 14 meV，CO-v-DABNAPh 15 meV。羰基化后减小。
  - SCS-CC2 计算的 ΔE_ST 为 0.037 / 0.031 / 0.034 eV。
  - S₁–T₁ SOC 几乎不变，CO-v-DABNAPh 与母体同为 0.028 cm⁻¹。
  - S₁–T₃ SOC 从 0.134 升到 0.456 / 0.552 cm⁻¹。
  - 作者提出 T₂–T₁ 能隙较小，加上高三重态耦合与部分 n–π* 混合，共同促进 RISC。
  - PhCzBCz 膜（1 wt%）的 k_RISC 为 2.3 → 5.2 / 5.8 ×10⁵ s⁻¹。
  - DMIC-TRZ 膜的 k_RISC 为 5.6 → 8.4 / 9.1 ×10⁵ s⁻¹。
  - PLQY 为 92 → 98–99%。
  - 瞬态荧光寿命 τp 为 4.6 → 6.3 / 6.0 ns，延迟寿命 τd 为 5.4 → 4.5 / 4.7 μs。
  - 由此可粗略估计辐射速率变化不大。k_r 的数值，当前通道未记载。
- **COB2：**
  - SF3-TRZ 3 wt% 膜的 k_RISC 为 1.7×10⁶ s⁻¹，延迟寿命 0.8 μs。
  - 作者结合计算把速率提升与 T₂ 通道联系起来（`chen-2026-cob2`，电子页 6、8）。
- **单硼 CO-BCzBN / CO-DABNA：**
  - 当前通道未记载 ΔE_ST、k_r、k_RISC 和 T₂/T₃ SOC 的数值。
  - 只能引用 Wiki 的结论：高亮度工作仍需要 4TCzBN 或 3Cz2BN 敏化层。

### 1.4 器件：为什么单硼要敏化，多硼可以二元直接器件
出处：[^4]（zheng-2025，电子页 7，Table 2）和 [^5]（zheng-2026，电子页 9，Table 2）。

| 体系 | 器件 | 峰值 / 1,000 cd/m² EQE |
|---|---|---|
| CO-BCzBN | PhCzBCz + 35 wt% 4TCzBN 敏化 | 37.9% / 26.7% |
| CO-DABNA | PhCzBCz + 15 wt% 3Cz2BN 敏化 | 22.8% / 9.3% |
| CO-v-DABNAMe | DMIC-TRZ 1 wt% 二元直接器件 | 35.3% / 34.1% |
| CO-v-DABNAPh | 同上 | 36.2% / 34.8% |
| COB2 | SF3-TRZ 3 wt% 直接器件 | 37.3% / 27.6% |

- 母体 v-DABNAMe 的同类直接器件为 27.0% / 21.6%。
- CO-v-DABNAMe 在 1,000 cd/m² 下的相对滚降为 3.4–3.9%，与母体相比 EQE 在该亮度下高出 12.5 个百分点。
- 这与上面的数据一致：多硼羰基化后 ΔE_ST 减小，k_RISC 提高到约 10⁵–10⁶ s⁻¹，三重态能被及时回收。
- 单硼羰基分子在无敏化时滚降剧烈，Wiki 只给出“需要敏化层”的结论，没有给出直接器件的滚降数据。把原因归为 RISC 不足，是我的推断，不是数据直接给出的。
- 三篇论文的主体（PhCzBCz、DMIC-TRZ、SF3-TRZ）和掺量（1 wt%、3 wt%）各不相同，Wiki 明确提醒跨文献比较效率时要先看各自母体–产物的差值。

### 1.5 能量尺度带宽与溶剂致变色
出处：`carbonyl-shift-reversal` 的脚注 [^2]，以及 `zheng-2026-carbonyl-v-dabna` 的 Figure 3（电子页 7）。

- 能量单位的带宽：v-DABNAMe 0.083 eV，CO-v-DABNAMe 0.103 eV，CO-v-DABNAPh 0.099 eV。
- 所以 nm 半峰宽的增大（15 → 21 nm）有一部分来自波长变长。但换算成能量后，带宽仍然增大了约 0.016–0.020 eV，不是单纯的换算假象。
- 溶剂致变色：当前通道未记载。
- 薄膜与器件中的展宽（`carbonyl-lock-green`，[^2][^3]）：
  - DMIC-TRZ 膜 PL 峰值 475 → 516 nm，半峰宽 20 → 26 nm。
  - 直接器件 EL 峰值 476 → 516 nm，半峰宽 25 → 26 nm。
  - PL 展宽 6 nm，EL 仅展宽 1 nm，所以 PL 的展宽不会等幅传到 EL。
  - CO-v-DABNAMe 的下方 N 取代基同时从 N-苯基换成了 N-Mes。因此单靠羰基一个变量，不能解释全部变化。
  - 寿命样品（另制）的 LT50 从 19 h 增到 80 h，不能与最高效率拼成同一条器件记录。

### 1.6 饱和亚甲基桥对双硼母核的几何平面化对照
Wiki 里我查到了 `carbonyl-shift-reversal`、`carbonyl-lock-green` 和 COB2 页面。其中有 B2 和 AcB2 的稀甲苯数据：

| 分子 | 稀甲苯 PL 峰 / FWHM |
|---|---|
| B2 | 455 nm / 31 nm |
| AcB2 | 444 nm / 22 nm |
| COB2 | 507 nm / 35 nm |

- AcB2 的结构在我读到的页面里没有说明。我不确定它就是亚甲基桥对照。
- 所以亚甲基桥对双硼母核的光谱与动力学影响，当前通道未明确记载。以上只能作为参考，不能当作结论。

## 2. 硼氧核对硼氮核的谱宽分叉与 <30 nm 条件

### 2.1 没有查到的部分
- “相同外围强给体、稀甲苯峰位几乎重合、半峰宽相差两倍以上、ΔE_ST / k_RISC 悬殊分叉”这种专门配对，当前通道没有明确记载。
- 我只能给出相近的间接证据，它们的变量并不完全受控：

| 配对 | 数据 | 出处 |
|---|---|---|
| TIC-BO vs TIC-BNO | 稀甲苯 PL 424/40 nm vs 463/27 nm；薄膜 RISC 约 1.1×10⁴ vs 2.46×10⁵ s⁻¹；器件 EL 428/43 nm vs 476/38 nm，峰值 EQE 20.50% vs 34.58% | `he-2024-tic-bo`，Adv. Mater. 2024 |
| CzBNBO vs CzBNNO | k_RISC 2.45×10⁵ vs 7.02×10⁵ s⁻¹；直接 OLED 峰值 EQE 30.9% vs 32.7% | `li-2026-czbno-heterocycle` |
| NBO-BTC vs NBN-BTC | 1 wt% 时峰值 EQE 25.8% vs 38.9%；10 wt% 时 32.6% vs 27.8%。排序随掺量反转 | `btc-dual-donor-concentration`，电子页 8，表 2 |

- TIC-BO / TIC-BNO 的主体和掺杂比例不同，峰位也不重合，不是严格的控制变量对照。
- 氧桥硼骨架在高掺量下谱带易展宽。`near-uv-loading-czp2po-boid` 的摘要称，部分氧桥硼骨架从 1 wt% 升到 10 wt% 时红移 11–29 nm，并展宽超过 60 nm，而膦氧骨架仍为 384 nm / 32 nm。
- 对“为何硼氧核谱宽加倍”，Wiki 没有给出机理。我的推测（未经 Wiki 证实）是氧桥核较刚性但振动耦合与电荷转移成分不同，请不要把它当作数据结论。

### 2.2 能把 EL 半峰宽锁在 30 nm 以内的策略（Wiki 中查到的实例）
1. **外围位阻屏蔽（包覆）：**
   - EnBOBO（大环包覆）：敏化器件 2 wt% 下 EL 451 nm / 28 nm，峰值 EQE 33.0%。未包覆的 OMeBOBO 为 464 / 33 nm，25.1%。
   - 换成 TDBA-SPQ 主体后，两者的半峰宽为 34 和 32 nm，EQE 为 34.9% 和 34.5%，差距消失。所以包覆的收益依赖主体和架构（`holdsworth-2026-enbobo`，电子页 7，Table 2）。
   - o-2O-DtCzBN：邻位双苯氧基，20 wt% 膜 PLQY 82.3%，系列器件的 EL 半峰宽恒定为 27 nm（`dtczbn-2026-orthogonal-phenoxy`）。
   - 邻位甲基重新分配：三档掺量下 EL 半峰宽稳定在 22 nm（`methyl-count-width`）。
   - 概括：优良的正交护盾能让 10–100 wt% 器件的 EL 半峰宽保持在 21–27 nm，但峰值 EQE 在高浓度下仍会回落三至五成（`peripheral-torsion-phenoxy-terphenyl-blue`）。
2. **羰基与氮的组合：**
   - BN-CO 的 EL 为 465 / 21 nm，敏化器件峰值 EQE 33.5%，10,000 cd/m² 下 7.5%。
   - BN-CN 的 EL 为 550 / 36 nm，EQE 38.0% 和 36.2%。
   - 这里羰基使蓝光达到 21 nm，但高亮度滚降严重（`fan-preprint-bnco-bncn`，电子页 15，Table 2；预印本）。
3. **无硼羰基氮核加双螺锁定：**
   - DAO 骨架两侧引入第二重螺环，核心氮键角和被推平到 360°，甲苯半峰宽从 21 nm 压缩到 13 nm。
   - 把螺环杂原子由氧换成硫，宽度仍为 13 nm（`bis-spiro-dao-oxygen-sulfur`）。
   - 这个体系不含硼，只能作旁证。
4. **氧/硫外围替换：** para-O-BN 与 para-S-BN 在稀甲苯里分别为 463 / 18 nm 和 464 / 19 nm，三元膜为 467 / 20 nm 和 469 / 21 nm。二元膜 k_RISC 从 2.10×10⁵ 升到 6.00×10⁵ s⁻¹（约 2.86 倍），延迟寿命 22.22 → 14.94 μs（`oxygen-sulfur-risc-width`，电子页 6，Table 1）。核心氧保留，只换外围氧，光谱宽度几乎不变，但 RISC 提高。

### 2.3 能从上述数据归纳的结构准则
这是我根据以上数据做的归纳，不是文献原话：
- 在引入氧桥或羰基的同时，要靠外围给体的正交位阻、环状包覆或双螺锁定抑制振动耦合与聚集展宽。
- 同时要确保 RISC 不被削弱。办法是保留小 ΔE_ST，或借高阶三重态通道提高 k_RISC（例如多硼羰基体系的 S₁–T₃ SOC 和 T₂ 通道）。
- 并且要在同一主体、同一掺量下做配对验证。Wiki 反复提示，主体和敏化架构一变，谱宽和效率的排序就可能改变（EnBOBO 的主体依赖、NBO/NBN-BTC 的浓度反转都是例子）。

## 3. 证据边界汇总
- 当前通道未记载：
  - 单硼羰基分子的 HOMO/LUMO 数值。
  - 单硼羰基分子的 ΔE_ST、k_r、k_RISC 和 T₂/T₃ SOC 数值。
  - 溶剂致变色数据。
  - 亚甲基桥对双硼母核的明确对照。
  - 严格匹配的 BO 对 BN 的两倍以上谱宽配对。
- 所有数值均来自 Wiki 页面转录，我没有核对原 PDF。各条出处的页码见上文。

主要 Wiki slug：`carbonyl-shift-reversal`、`carbonyl-lock-green`、`oxygen-sulfur-risc-width`、`holdsworth-2026-enbobo`、`fan-preprint-bnco-bncn`、`he-2024-tic-bo`、`li-2026-czbno-heterocycle`、`btc-dual-donor-concentration`、`dtczbn-2026-orthogonal-phenoxy`。