# MR-TADF 重原子取代：k_RISC、器件寿命与光化学上转换的跨文献分析

**取证说明**：下文数值来自 Wiki 页和我回查过的 PDF 原页。PDF 回查了 `liu-2026-dbse-bn.pdf` 的 p3、p5、p7。其余 PDF 页码取自 Wiki 脚注锚点，我没有逐页回查。Wiki 页没有 `.md` 的页码，我只标 slug。

## 1. k_RISC 跃升与 τ_DF、荧光产率的背离

### 1.1 同主体配对数据

| 配对 | k_RISC 变化 | τ_d / τ_DF 变化 | 条件与出处 |
|---|---|---|---|
| DBTBN→DBSeBN | 1.3×10⁵→1.11×10⁷ s⁻¹，约 85.4 倍 | 20.8→8.4 μs，仅缩短 2.48 倍 | p-PhBCzPh 膜，3 wt%；ΔE_ST 两者均为 0.13 eV。slug `risc-residence-bottleneck`、`chen-2025-dbsebn`；`chen-2025-dbsebn.pdf#page=4` |
| mPXSe-BN→pPXSe-BN | 15.19 倍 | 缩短 3.05 倍 | 单主体膜测动力学，器件用二元混合主体。slug `risc-residence-bottleneck` |
| DSBN→DSeBN | 1.92 倍 | 缩短 2.62 倍 | 2 wt% mCP 膜测动力学，器件为 TDBA-Ac 敏化。slug `risc-residence-bottleneck` |
| MR→Cl-MR→Br-MR | 2.8×10⁴→9.8×10⁴→5.9×10⁵ s⁻¹，Br 比 MR 约 21 倍 | 39→17→9.9 μs，Br 比 MR 缩短约 3.9 倍 | DPEPO 膜，10 wt%。slug `lee-2022-halogen-mr`；`lee-2022-halogen-mr.pdf#page=4` |

- 第 2、3 行的材料测量环境与器件发光层不同，两者不能当作独立效应量合并。
- 我只在 Wiki 查到 DBTBN→DBSeBN 与 Br-MR 这两组的明确数据，没有查到"近百倍"的第二个例子。DBSeBN 的 85 倍是目前最接近的。

### 1.2 瞬时/延迟分量与 k_ISC

- DBTBN→DBSeBN 的瞬时荧光产率 Φ_PF 从 33% 降到 1%，延迟分量从 61% 升到 89%。总 PLQY 为 94%→90%。
- k_ISC 从 1.9×10⁸ 升到 13.4×10⁸ s⁻¹。slug `risc-residence-bottleneck`；`chen-2025-dbsebn.pdf#page=4`（Table 1）。
- 当前通道未记载 k_r^S 的数值，这一项我无法给出。

### 1.3 循环逃逸模型（Wiki 的简化假设）

- 返回 S₁ 后离开 S↔T 循环的概率：p_逃逸 ≈ (k_r,S + k_nr,S)/(k_r,S + k_nr,S + k_ISC)。
- 三重态有效衰减率约为 k_loss,T + k_RISC × p_逃逸。
- 重原子同时抬高 k_RISC 和 k_ISC。k_ISC 增大使 p_逃逸变小，激子更多地回到 T₁，每次 T→S 的收益被抵消。因此 τ_DF 的缩短远小于 k_RISC 的倍数。
- 这是 Wiki 提出的待验证假说，不是已被证实的 DBSeBN 机理。
- 模型把 S₁ 的非辐射消失也算作"逃逸"，所以逃逸快不等于发光好。

### 1.4 溴的情形

- Br-MR 在 DPEPO 中 τ_d 缩短，但最大 EQE 只有 4.2%，最大亮度只有 10.3 cd/m²。对照的 MR 和 Cl-MR 为 16% 和 17%，732 和 209 cd/m²。
- 口径边界：Br-MR 用 20 wt% 终端，MR 与 Cl-MR 用 10 wt%。Table 4 标 100 cd/m² 测 EL 峰，已超过 Br-MR 的最大亮度，这是原表排印异常。出处：`lee-2022-halogen-mr.pdf#page=6`。
- 荧光产率停滞的原因：BNCz→BNCzBr 的 PLQY 从 0.86 降到 0.16。k_ISC 加快后，S₁ 被 ISC 分走的比例变大。slug `gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=4`。
- 上述"S₁ 被 ISC 分走"的解释是我据 Wiki 模型作的推断，原文并未明说。

### 1.5 可辨识性陷阱

- 论文常用 Φ_PF、Φ_DF 和 τ_d 反推 k_ISC 与 k_RISC。这些反推公式共用同一组量。
- 用 k_RISC、Φ_PF、τ_d 重新组合再"验证"循环模型，只是在重复反推公式的代数定义，构成循环论证。
- 独立验证需要变温 TRPL 加带种群标定的瞬态吸收，并做 S/T 交换的全局拟合，同时报告参数相关性和置信区间。slug `risc-residence-bottleneck`。
- 另一个边界：如果 ΔE_ST 不变，k_RISC 的提升只能归于 SOC，不能归于能隙。

## 2. 含硒直接 OLED 的成环拓扑与寿命分化

| 拓扑 | 体系 | 数据 | 出处 |
|---|---|---|---|
| 外围六元硒杂蒽酮 | BN-STO vs BN-XTO | k_RISC 1.2×10⁵ vs 3.0×10⁴ s⁻¹（5 wt% DMIC-TRZ）。峰值 EQE 40.1% vs 37.3%，1,000 cd/m² EQE 28.1% vs 18.6%。LT50 为 35 h vs 354 h（初始 1,000 cd/m²） | slug `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene` |
| 母核内嵌折叠六元环 | BNSSe、BNSeSe | LT50 为 4.8 h（BNSSe）、4.1 h（BNSeSe），初始 1,000 cd/m² | `liu-2026-dbse-bn.pdf#page=5` |
| 稠合平面五元二苯并硒吩环 | DBSe-BN | k_RISC 2.5×10⁶ s⁻¹（3 wt% DMIC-TRZ）。峰值 EQE 38.8%，1,000 cd/m² 为 33.7%。LT90 84 h，LT50 1,341 h | slug `liu-2026-dbse-bn`；`liu-2026-dbse-bn.pdf#page=5` |

**寿命分化**：从数小时（4.1 h、4.8 h）、数十小时（35 h）到上千小时（1,341 h）。BNSeSe 同时给出 EQE 36.8% / 34.0%，说明其效率滚降并不严重，但寿命极差。出处：slug `bnsese-solution-vs-el-fwhm`。

**键能与张力的解释**：
- 原文 Fig. 1a 给出不同含硒片段的 C–Se 键解离能（BDE）计算值和 NICS(0)。我在 `liu-2026-dbse-bn.pdf#page=3` 只提取到图注，没有提取到具体 BDE 数值，当前通道未记载。
- 作者在 p7 的结论是：DBSe 片段显著增强 C–Se 键，同时提供刚性平面骨架以抑制振动弛豫。
- 作者假设大体积 Se 进入五元环可降低环张力。原文用的是 "we assume"，属于推测。
- 作者还认为加快的激子动力学能抑制激子湮灭以及随后生成的高激发态，而这与化学解离反应密切相关。

**跨论文比较的边界**：
- 同一论文内，DBSe-BN、BNSSe、BNSeSe、BN-STO 都在初始 1,000 cd/m² 比较。但 BN-STO 的 35 h 在 Hu 2023 中是 5 wt% DMIC-TRZ 的结果，在 Liu 文中是该文自制器件的结果。
- Ir(ppy)₃ 敏化三元器件的初始亮度是 5,000 cd/m²。其实测 LT50 为 318 h，LT90 为 17 h；外推到 1,000 cd/m² 的 LT50 为 5,310 h，LT90 为 291 h。外推值不可与实测值混比。出处：`liu-2026-dbse-bn.pdf#page=7`。
- 器件结构不同，寿命不可直接比较。例如另一论文中 SF3-TRZ-DBSe 器件在 1,000 cd/m² 的 LT50 为 2.8 h（标准结构）和 73.6 h（双层传输），后者外推到 100 cd/m² 为 4,140 h（slug `li-2026-host-guest-exciplex`）。该器件的发射体是 DtBuCzB 加 DBSe 主体，不是 DBSe-BN 本身。
- 计算的 BDE 不能直接换算成小时数。slug `polaron-bond-polarization-degradation`。

## 3. 电致发光与 TTA-UC 的反向筛选

### 3.1 溴的逆袭

- BNCz→BNCzBr：PLQY 从 0.86 降到 0.16。固定湮灭剂 TIPS-Nph 后，Φ_UC′ 从 1.7% 升到 12.5%，约 7.4 倍。按自身荧光筛选光敏剂会漏掉最优的溴代物。slug `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`；`gou-bnczbr-upconversion-thesis.pdf#page=4`、`#page=58`。
- 原因：UC 需要高 Φ_ISC。荧光的损失恰好对应三重态生成的增加。
- 外重原子效应：作者把外重原子条件下的性能下降与溶剂极性变化和湮灭剂发射猝灭联系起来。内重原子（共价连接）与外重原子（溶剂、湮灭剂）不可互换。应同时测量湮灭剂单独存在时的发光，以判断损失发生在哪一步。

### 3.2 氧、硫、硒系列的补充数据

- BN-2O、BN-2S、BN-2Se + 1,4-DTNA（464 nm 激发）：Φ_UC 为 3.9%、5.9%、8.7%。
- Φ_ISC 为 39.4%、74.7%、95.0%。TTET 效率为 98.7%、98.2%、96.0%（1.5 mM 受体），与最终 UC 产率反向。
- 摩尔消光系数为 14,100、17,800、22,000 L·mol⁻¹·cm⁻¹。BN-2O 的反向 TTET 有 0.21 eV 的能级差。
- 出处：`wei-bn2-heavy-upconversion.pdf#page=1`、`#page=6`、`#page=7`。

### 3.3 两种归一化口径

- 理论上限有 50% 和 100% 两种：50% 是原始上限，100% 是归一化后的 Φ′_UC。
- 例：8.7% 在 50% 上限下折算为 17.4%（100% 口径）。slug `tta-quantum-yield-convention`；`wei-2022-green-uv-upconversion.pdf#page=7`。
- 跨工作比较必须先统一口径。Gou 论文用的是原文的 Φ_UC′ 口径，我在 Wiki 页中没有看到它明确标明是 50% 还是 100%，所以 1.7% 与 12.5% 不能直接对比 8.7%。

### 3.4 双通道鉴别（BNOSe/DPA，640 nm 激发）

- 出现 412 nm 和 617 nm 两条带。
- 氩气与空气对照：412 nm 带对氧敏感，归属 TTA-UC；617 nm 带对氧不敏感，归属 SPA-UC（单光子吸收上转换）。
- 作者在该体系未观察到 TADF，所以 617 nm 不能标为延迟荧光。
- 作者结合瞬态吸收、变温发光和激光功率依赖作出归属。出处：`yi-bnose-dual-thesis.pdf#page=3`、`#page=54`（图 4.11）。
- 可用判据：
  - 功率依赖：TTA 为双分子过程，低功率下斜率约 2，高功率后趋近 1，并有阈值功率密度；单光子通道的斜率为 1。
  - 氧响应：三重态被氧猝灭，TTA 通道应显著下降。
  - 延迟寿命：TTA-UC 为双分子衰减，对敏化剂浓度敏感；SPA-UC 不应有长延迟。
  - 对照：做不加 DPA 的敏化剂单独样品，排除敏化剂自身的延迟荧光。
- 上述"功率依赖斜率 2 到 1"与"对照样品"属于我补充的通用判据，不是该论文逐条证实的结果。
- 两峰强度比可作为测氧读数，但论文说需要验证激发功率变化是否改变标定曲线，当前尚未标定。

## 未能核实的项目

- k_r^S 的数值。
- DBSe-BN、BNSeSe、BN-STO 的 BDE 具体数值（仅在图中）。
- Gou 论文的 Φ_UC′ 究竟采用 50% 还是 100% 口径。
- BNSeSe 的"数小时"寿命与 Hu 2022 预印本之间的器件条件对应关系。我只拿到 Liu 文中 p5 的数值。