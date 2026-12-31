# 重原子取代（Se、Cl、Br）对 MR-TADF 的影响：k_RISC 与寿命背离、含硒 OLED 寿命分化、TTA-UC 反向筛选

**证据范围（Arm B）。** 本回答只使用 Wiki 词条和 desk8 检索台。出处写法：Wiki `slug` + 脚注号 `[^n]`，或 desk8 的 `record_id`。凡 Wiki 未记载的内容，我都明确标出。凡我用 Wiki 数值自行推算的内容，也都标出。

## 1. k_RISC 跃升与延迟寿命、荧光产率的背离

### 1.1 同篇配对数据（k_RISC 与 τ_d 的比值）

| 配对（来源） | 测量条件 | ΔE_ST | k_RISC 倍数 | τ_d 缩短倍数 |
|---|---|---|---|---|
| DBTBN→DBSeBN（`chen-2025-dbsebn` [^1]；`risc-residence-bottleneck` [^2]） | p-PhBCzPh／3 wt% 膜 | 均为 0.13 eV | 1.3×10⁵ → 1.11×10⁷ s⁻¹，约 85.4 倍 | τ_d 20.8 → 8.4 μs，仅 2.48 倍 |
| mPXSe-BN→pPXSe-BN（`chen-2024-pxse-bn` [^1]） | pPhBCzPh／3 wt% 膜 | 0.133 与 0.145 eV（desk8 `xlsx:实验性质:1741`、`:1972`） | 3.70×10⁴ → 5.62×10⁵ s⁻¹，15.19 倍 | τ_d 30.5 → 10.0 μs，3.05 倍 |
| MR→Cl-MR→Br-MR（`lee-2022-halogen-mr` [^1]） | DPEPO／10 wt% 膜 | Cl-MR、Br-MR 均为 0.13 eV（desk8 `xlsx:实验性质:820`、`:876`） | 2.8×10⁴ → 9.8×10⁴ → 5.9×10⁵ s⁻¹，Br 相对 MR 约 21 倍 | τ_d 39 → 17 → 9.9 μs；Br 相对 MR 约 3.9 倍，略超 2–3 倍 |
| DSBN→DSeBN（`jin-2024-dsebn`，desk8） | mCP／2 wt% 膜 | 该页未记载 | 1.03×10⁶ → 1.98×10⁶ s⁻¹，仅 1.92 倍 | τ_d 缩短 2.62 倍（`risc-residence-bottleneck` 表） |

- 前三行 k_RISC 提升 15–85 倍，而 τ_d 只缩短 2.5–4 倍。
- 第四行是反例：k_RISC 只增 1.9 倍，τ_d 却缩短 2.6 倍。所以"k_RISC 倍数 = 寿命倍数"从来不是通则。
- `risc-residence-bottleneck` 明确区分了两件事：跨过一次 T→S，和激子最终逃离 S↔T 循环。后者才决定有效驻留。
- 该页只称这是"需独立验证的假设"，并不是已证实的机理。

### 1.2 瞬时/延迟分量与 k_ISC（DBTBN→DBSeBN）

Wiki 记载：

- 瞬时荧光产率 Φ_PF 由 33% 降到 1%。
- 延迟荧光产率 Φ_DF 由 61% 升到 89%。
- 总 PLQY 由 94% 降到 90%。
- k_ISC 由 1.9×10⁸ 升到 13.4×10⁸ s⁻¹（约 7 倍）。
- 出处：`risc-residence-bottleneck` [^2]，`chen-2025-dbsebn.pdf#page=4`。

结论：硒不只加快了 T→S，也同时加快了 S→T。

### 1.3 循环逃逸概率的定量解释

`risc-residence-bottleneck` 给出简化模型：

- p逃逸 ≈ (k_r,S + k_nr,S)/(k_r,S + k_nr,S + k_ISC)。
- 三重态有效衰减率 ≈ k_loss,T + k_RISC × p逃逸。
- 模型假设：单重态准稳态、只有一组 S/T、不含高位态、迁移和非指数动力学。

**以下推算是我用 Wiki 数值算的，不是原文报道。** 假设 k_loss,T≈0，且衰减为单指数：

| 量 | DBTBN | DBSeBN |
|---|---|---|
| 有效衰减率 1/τ_d | 1/20.8 μs ≈ 4.8×10⁴ s⁻¹ | 1/8.4 μs ≈ 1.19×10⁵ s⁻¹ |
| 隐含 p逃逸 = (1/τ_d)/k_RISC | ≈ 0.37 | ≈ 0.011 |
| 单重态总衰减率 k_S ≈ k_ISC/(1−p) | ≈ 3×10⁸ s⁻¹ | ≈ 1.35×10⁹ s⁻¹ |
| k_r,S ≈ Φ_PF × k_S | ≈ 1×10⁸ s⁻¹ | ≲ 1.4×10⁷ s⁻¹（Φ_PF 只给整数 1%，为上限量级） |

解读：

- Se 取代后，每次回到 S1 只有约 1% 的激子会辐射或猝灭离开，约 99% 又被 ISC 送回 T1。
- k_RISC 增大 85 倍，被逃逸概率下降约 35 倍抵消了大部分。有效驻留只快 2.5 倍。
- 推算还暗示 k_r,S 下降约 7 倍。Wiki 没有直接记载 k_r,S，当前通道未记载。

PXSe 配对用同一思路：k_RISC 比值 15.19，τ_d 比值 3.05，隐含 p逃逸 比值约 0.20。DSBN/DSeBN 则隐含比值约 1.4，没有抵消，这是不同的情形。

### 1.4 溴取代的"τ_DF 缩短但荧光产率停滞、EL 崩塌"

Br-MR 的数据（`lee-2022-halogen-mr` [^1][^4]；desk8）：

- 薄膜 PLQY：MR 75%、Cl-MR 85%、Br-MR 76%（`wiki:early8-mr-film-plqy`、`early8-cl-mr-film-plqy`、`early8-br-mr-film-plqy`）。
- 器件最大 EQE：16%、17%、4.2%。
- 最大亮度：732、209、10.3 cd/m²。
- 溴器件掺量为 20%，另两个为 10 wt%。
- Table 4 把 EL 峰统一标在 100 cd/m² 测量，这已超过 Br-MR 的最大亮度。这是原表排印异常，Wiki 已保留。

解读：

- Br-MR 在膜里的 PLQY 并不低，但电驱动下 EQE 和亮度崩塌。
- 因此崩塌不能由光致产率解释，只能归到电驱动过程。
- Lee 页没有给出机理。
- 同类的对环芳烷溴代预印本（`xu-preprint-pcp-bromine` [^1]、`paracyclophane-dikta-bromine-risc`）给出线索：未溴化对照、拟间位 Br、拟邻位 Br 的 k_RISC 为 2.8、4.1、5.3×10⁴ s⁻¹。含溴器件峰值 EQE 反而降低，高亮度滚降没有改善。作者把这归因于 C–Br 弱键的稳定性。这只是作者提出的候选解释，Wiki 同时注明该文只是预印本。

### 1.5 可辨识性陷阱

- 表观 k_RISC 通常由 τ_d、Φ_PF、Φ_DF（有时还有 k_ISC）反推。这些输入会同时进入速率公式和"循环抵消"的检验。
- 用 p逃逸 与 k_RISC 的乘积去"验证"寿命，会重现公式的定义，不构成独立证明。
- 这些量不独立：k_ISC、Φ_PF、k_r,S 通过 Φ_PF = k_r,S/k_S 相互绑定，k_S 又含 k_ISC。
- 不同论文的速率估算近似不可默认相同（`risc-residence-bottleneck` [^5]，Song 的 Table 1 脚注）。Wiki 没有逐条抽取各文的具体公式，所以每篇的反推公式当前通道未记载。
- Wiki 建议的独立约束：
  - 温度依赖 TRPL。
  - 带布居标定的瞬态吸收（TA），做 S/T 全局拟合并报告参数相关与置信区间。
  - 2×2（S/Se × 两个位点）的同骨架对照。
- ΔE_ST 数值只有 2–3 位有效数字。"基本不变"是在报告精度内成立。

## 2. 含硒 OLED 的成环拓扑与运行寿命

### 2.1 三种拓扑的数据

| 拓扑 | 分子 | k_RISC | EQE（峰值／1,000 cd/m²） | 实测 LT50（初始 1,000 cd/m²） | 来源 |
|---|---|---|---|---|---|
| 外围六元含硒酮环（硒杂蒽酮） | BN-STO（Se）／BN-XTO（O） | 1.2×10⁵／3.0×10⁴ s⁻¹，5 wt% DMIC-TRZ 膜 | 40.1%／28.1%；对照 37.3%／18.6% | 35 h；氧对照 354 h | `hu-2023-bnsto` [^1][^2]；`selenium-peripheral-bridge-selenophene` [^1][^5] |
| 母核内嵌六元含硒环 | BNSeSe；BNSSe | 2.0×10⁶；6.0×10⁵ s⁻¹，1 wt% DMIC-TRZ 膜 | BNSeSe 36.8%／34.0%，EL 512／48 nm | BNSeSe 4.1 h；BNSSe 4.8 h | `hu-2022-bnsese-preprint` [^1][^3]；`bnsese-solution-vs-el-fwhm`；desk8 LT50 记录（Hu 2022 SI Table 8） |
| 稠合平面五元二苯并硒吩 | DBSe-BN | 2.5×10⁶ s⁻¹，3 wt% DMIC-TRZ 膜 | 38.8%／33.7%，EL 517／24 nm | 1,341 h（LT90 84 h） | `liu-2026-dbse-bn` [^3]；desk8 `wiki:liu-dbse-bn-binary-lt50` |

- LT50 跨三个量级：4.1 h、35 h、1,341 h。
- **效率滚降不是区分因素。** 按上表数值，1,000 cd/m² 相对峰值的保持率为：BNSeSe 约 92%，DBSe-BN 约 87%，BN-STO 约 70%，BN-XTO 约 50%。这些是我自己算的比例。
- 寿命最长的是五元稠环 DBSe-BN；k_RISC 最高的是 BNSeSe 和 DBSe-BN，二者寿命却相差约 300 倍。所以 k_RISC 并不决定寿命。
- DBSe-BN 敏化器件（3:7:90 Ir(ppy)₃/DMIC-TRZ，初始 5,000 cd/m²）：
  - 实测 LT50 为 318 h，LT90 为 17 h。
  - 外推到 1,000 cd/m² 的 LT50 为 5,310 h，LT90 为 291 h。
  - 这是外推值，不可与前面的实测值并列。

### 2.2 键解离能与成环张力：Wiki 记载了什么

- **键解离能（BDE）：当前通道未记载。** 我在 desk8 的 record 和 chunk 里查过，没有任何含硒分子的碳–硒或碳–杂原子 BDE，无论基态还是激发态。
- Wiki 里的 BDE 都是其他体系的 C–N 键，且都是计算值：
  - DCZ 电子阻挡层阴离子态：1.861、1.893、1.627 eV（`dcz-anion-ebl` [^2]）。
  - ν-DABNA 的 ④ 键：阴离子态 1.43 eV，T1 态 0.61 eV（`jun-2026-vdabna-host-degradation`）。
  - Wiki 明确提醒：计算键能不能直接换算成小时数。
- 能给出的定量支持有限：
  - `selenium-peripheral-bridge-selenophene` 只给定性解释：较长的 C–Se 键诱导扭曲位阻，外围 C–Se 键在长期电驱动下化学脆弱。
  - `bnsese-solution-vs-el-fwhm` 的结论：成环几何刚性决定固态 EL 线宽，五元稠环把 EL FWHM 从 48 nm 压到 24 nm。
  - `ge-2026-qao-heavy-atom-sites`（纯计算，无器件）：
    - 湾位嵌入 SeQ：S0→S1 的 RMSD 为 0.24 Å，重组能 0.320 eV，SOC 78.45 cm⁻¹。表头符号与单位在原表不一致，Wiki 保留原值。
    - 螺环离核 SSeQ：RMSD 0.01 Å，重组能 0.150 eV，SOC 0.13 cm⁻¹。
    - 近邻 FSeQ：SOC 3.24 cm⁻¹。
    - 嵌入式带来强 SOC，同时带来大结构弛豫。这解释"快 RISC、宽谱"，不是寿命。
  - 晶体 C–Se 键长的例子来自另一类分子（`keshri-2024-sebse` [^3]）：M 型 C–Se 为 1.88–1.94 Å，P 型外侧约 2.00–2.03 Å、内侧约 1.71–1.80 Å。该页未给出任何器件寿命，不能用它推断上述三个分子的寿命。
- 本通道**未记载**：
  - BNSeSe 的折叠角。
  - 三者在同一架构下的 BDE 对照。
- 因此"BDE 与张力定量解释三个数量级寿命差"在当前通道无法定量完成，只能到定性层面。

### 2.3 跨论文比较的边界

- 掺杂浓度不同：BN-STO 与 BN-XTO 为 5 wt%，BNSeSe 为 1 wt%，DBSe-BN 为 3 wt%。
- 主体都是 DMIC-TRZ，但传输层堆栈在 Wiki 里没有逐一记录。
- 初始亮度：三项实测 LT50 均为 1,000 cd/m²，但 DBSe-BN 的 5,310 h 是外推值。
- LT50 与 LT90 的终点不同，不可混比。
- Wiki 指出 Liu 2026 在自己的架构下制备了对照器件（`liu-2026-dbse-bn` [^4]），这些对照器件的数值当前通道未记载。最严谨的做法是使用这组同架构数据。
- BN-STO 与 BN-XTO 是氧/硒严格配对（同浓度、同主体、同亮度），可信度最高。
- `selenium-peripheral-bridge-selenophene` 还提示：跨表引用要排查十倍单位换算和亮度表注笔误。

## 3. 电致发光与 TTA-UC 的反向筛选，以及双通道鉴别

### 3.1 溴在 OLED 与 TTA-UC 中的反向表现

`halogen-mr-upconversion-vs-oled` [^2][^5][^6]、`gou-bnczbr-upconversion-thesis` [^3][^4]：

| 场景 | 数据 |
|---|---|
| 直接 OLED（Br-MR，DPEPO／20%） | 最大 EQE 4.2%，最大亮度 10.3 cd/m²，见第 1.4 节 |
| 光敏剂 PLQY（BNCz → BNCzBr） | 0.86 → 0.16 |
| 固定湮灭剂 TIPS-Nph 的上转换产率 Φ′_UC（第三章原文口径） | 1.7% → 12.5%，约 7 倍 |

- 逻辑：TTA-UC 需要高 ISC 产率和长三重态寿命，不需要单分子发光。自身荧光越低，往往意味着 ISC 越高。
- 氧/硫/硒系列提供了对应的 Φ_ISC 数据（`wei-bn2-heavy-upconversion` [^1][^3]；`tta-quantum-yield-convention` [^2][^3][^5]）：

| 项 | BN-2O | BN-2S | BN-2Se |
|---|---|---|---|
| Φ_ISC | 39.4% | 74.7% | 95.0% |
| 三重态能量转移效率（受体 1.5 mmol/L） | 98.7% | 98.2% | 96.0% |
| Φ_UC（50% 上限口径） | 3.9% | 5.9% | 8.7% |
| 阈值功率密度 I_th（mW/cm²） | 15 | 6.2 | 1.7 |
| 摩尔消光系数（L·mol⁻¹·cm⁻¹） | 14,100 | 17,800 | 22,000 |

- 能量转移效率与最终产率反向，排序由 Φ_ISC 和吸光决定。
- BN-2O 与 1,4-DTNA 的三重态能级差仅 0.21 eV，存在反向能量转移损耗。
- 因此按敏化剂自身 PLQY 筛选，会漏掉最优溴代物。

### 3.2 两种理论上限归一化口径

- TTA-UC 至少需要两个低能光子才能产生一个高能光子。
- 口径一：保留 50% 上限，记作 Φ_UC ≤ 50%。
- 口径二：乘以 2，上限归一为 100%，记作 Φ′_UC = 2Φ_UC。
- 例：BN-2Se 的 8.7%（50% 口径）折算为 17.4%（100% 口径）。BN-2Cz 的 8.6% 是 100% 口径（517 nm 激发）。BNS 为 50% 口径（721 nm 激发），Φ_UC 为 1.5% 与 2.9%。
- 口径不对齐会带来整整 2 倍的系统偏差。
- 比较时还需同时固定：激发波长、敏化剂与湮灭剂浓度、除氧方式、I_th。
- BNCzBr 的 12.5% 标的是 Φ′_UC（原文口径，对应 100% 上限）。该条记录对应的敏化剂/湮灭剂浓度、激发波长和除氧条件，我没有在 Wiki 页或 desk8 中查到，当前通道未记载。

### 3.3 外重原子效应

- 论文把溴化后性能下降的部分与溶剂极性变化和湮灭剂发射猝灭联系起来（`gou-bnczbr-upconversion-thesis` [^4]）。
- 应同时测湮灭剂单独存在时的发光，才能分辨损失发生在哪一步。
- 内重原子（分子内 Br/Se）是通过 Φ_ISC 起作用；外重原子（溶剂/环境）可能猝灭湮灭剂荧光，两者不能互换。

### 3.4 640 nm 激发下的双上转换带：如何区分

数据来自 `yi-bnose-dual-thesis` [^3][^4]（BNOSe/DPA，易凯硕士论文，p.3、p.54）：

| 发射带 | 归属 | 氧响应 |
|---|---|---|
| 412 nm | TTA-UC（双分子湮灭） | 敏感 |
| 617 nm | SPA-UC（单光子吸收上转换） | 不敏感 |

- 论文结合瞬态吸收、变温发光、激光功率依赖和氩气/空气对照（图 4.11）给出归属。
- 该体系未观察到 TADF，所以 617 nm 不能标成延迟荧光。
- 两峰强度比可作为候选的氧读数，但需先验证激发功率变化是否改变标定曲线。

Wiki 记载的判据：

1. 氧响应。
2. 瞬态吸收。
3. 变温发光。
4. 激光功率依赖。
5. 单独测湮灭剂发光（排除介质效应）。

其余判据是我的建议，Wiki 没有逐项记载：

- 功率依赖的斜率变化（二次→线性）与 I_th。
- 单组分对照：只有敏化剂、只有湮灭剂。
- 延迟寿命和氧猝灭的对应关系。
- 激发谱。

具体的功率依赖斜率数值，当前通道未记载。

## 4. 综合结论

1. 重原子同时提高 k_RISC 和 k_ISC，并可能降低 k_r,S。循环逃逸概率下降，大部分 k_RISC 增益被抵消，τ_d 因而只缩短 2–4 倍。DBSeBN 的推算 p逃逸 从约 0.37 降到约 0.01，这是我的推算，不是原文报道。
2. 表观 k_RISC 由共享输入反推，用它验证循环抵消存在可辨识性陷阱。需要独立的温度依赖 TRPL 和 TA 约束。
3. 含硒 OLED 的寿命差异主要由拓扑和刚性决定，不由 k_RISC 或高亮度效率保持率决定。LT50 的梯度为 4.1 h（内嵌六元）、35 h（外围六元）、1,341 h（五元稠环）。BDE 的定量支持在本通道缺失，如实说明。
4. 溴在 OLED 里是负资产，在 TTA-UC 里因高 ISC 成为优势。比较上转换产率必须先对齐 50% 与 100% 口径。
5. 双带体系用氧响应、功率依赖、瞬态吸收和变温发光区分 TTA-UC 与 SPA-UC，再用对照实验排除假阳性延迟荧光。

**主要出处汇总：** `risc-residence-bottleneck`、`chen-2025-dbsebn`、`chen-2024-pxse-bn`、`lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`、`xu-preprint-pcp-bromine`、`hu-2023-bnsto`、`hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`、`liu-2026-dbse-bn`、`ge-2026-qao-heavy-atom-sites`、`gou-bnczbr-upconversion-thesis`、`wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention`、`yi-bnose-dual-thesis`。