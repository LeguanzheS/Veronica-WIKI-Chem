本回答严格基于实验通道 Arm B（`<WIKI_ROOT>/page/*.md` 与只读结构化数据库 `desk8.sqlite3`）中的可核查词条与结构化记录作答，所有引用均标注 Wiki `slug` 与对应脚注号（如 `[^2]`）及/或 `record_id`；未在当前通道收录的底层细分参数均明确注明“当前通道未记载该项”，严禁外推编造。

---

### 一、微观 k_RISC 跃升与宏观延迟寿命/荧光产率的背离

#### 1.1 多组同主体/同篇配对数据呈现“速率跃升 vs 寿命缓慢缩短”

在多重共振热活化延迟荧光（MR-TADF）分子中，重原子取代或空间位置调整可显著增强自旋–轨道耦合（SOC），使表观反向系间窜越速率常数 k_RISC 跃升十余倍至近百倍，但实测延迟荧光寿命 τ_DF（原表常记作 τ_d）通常仅缩短 2–4 倍。下表汇总了当前通道中可严格核查的五组同篇配对体系（其中前三组由专题页 `risc-residence-bottleneck` 直接对标审计，`hu-2022-bnsese-preprint` 与 `lee-2022-halogen-mr` 由结构化数据库与论文词条补齐）：

| 同篇配对体系（低 → 高 k_RISC） | 介质与 ΔE_ST | k_RISC 变化（倍数） | τ_DF 缩短（倍数） | PLQY 及分量变化 | 器件指定亮度 EQE 保持率 / 备注 | 出处 |
|---|---|---|---|---|---|---|
| **DBTBN → DBSeBN**（S → Se 稠环嵌入） | 3 wt% p-PhBCzPh；ΔE_ST 均为 **0.13 eV** | 1.3×10⁵ → 1.11×10⁷ s⁻¹（**85.38×**） | 20.8 → 8.4 μs（**2.48×**） | PLQY: **94% → 90%**；Φ_PF: **33% → 1%**；Φ_DF: **61% → 89%**；k_ISC: **1.9×10⁸ → 13.4×10⁸ s⁻¹**（**7.05×**） | 3 wt% 直接器件：1,000 cd/m² 处 EQE/峰值由 **15.4%/31.6%（48.7%）** 升至 **23.3%/31.3%（74.4%）**；10,000 cd/m² 为 8.6%（DBSeBN） | `chen-2025-dbsebn`[^1][^3]；`risc-residence-bottleneck`[^2]；`wiki:linked8-dbtbn-film-risc`、`wiki:linked8-dbsebn-film-risc` |
| **mPXSe-BN → pPXSe-BN**（外围 Se 位点异构） | 动力学测 3 wt% pPhBCzPh；ΔE_ST（数据库汇编，条件未发布）：0.133 vs 0.145 eV | 3.70×10⁴ → 5.62×10⁵ s⁻¹（**15.19×**） | 30.5 → 10.0 μs（**3.05×**） | PLQY: **97% → 95%** | 二元主体 pPhBCzPh:PO-T2T（1:1）3 wt% 器件：10,000 cd/m² 处 EQE/峰值由 **13.5%/33.1%（40.8%）** 升至 **18.8%/31.7%（59.3%）**（注意薄膜与器件主体不同） | `chen-2024-pxse-bn`[^1][^3]；`risc-residence-bottleneck`[^3]；`wiki:ct8-mpxse-bn-film-risc`、`wiki:ct8-ppxse-bn-film-risc`、`xlsx:实验性质:1741/1972` |
| **DSBN → DSeBN**（S → Se 稠合） | 动力学测 2 wt% mCP（ΔE_ST 当前通道未记载） | 1.03×10⁶ → 1.98×10⁶ s⁻¹（**1.92×**） | 1.36 → 0.52 μs（**2.62×**；注：原文结论段误写 0.56 μs，Wiki 采表 1 与 Fig. 2 的 0.52 μs） | PLQY: **93% → 95%**（甲苯 95% → 98%） | mCBP/10 wt% TDBA-Ac/3 wt% 蒸镀敏化器件：1,000 cd/m² 处 EQE/峰值由 **17.28%/32.08%（53.9%）** 升至 **25.05%/35.31%（70.9%）**（注意薄膜与器件架构不同） | `jin-2024-dsebn`[^1][^2][^4]；`risc-residence-bottleneck`[^4]；`wiki:linked8-dsbn-film-risc`、`wiki:linked8-dsebn-film-risc` |
| **PBN → 2PTz-BN → BNSSe → BNSeSe**（母体 → S → S/Se → Se/Se 六元环） | 1 wt% DMIC-TRZ；ΔE_ST: **0.15 → 0.13 → 0.12 → 0.14 eV** | 4.3×10⁴ → 1.9×10⁵ → 6.0×10⁵ → 2.0×10⁶ s⁻¹（PBN→BNSeSe **46.51×**；2PTz-BN→BNSeSe **10.53×**） | 38.1 → 20.7 → 12.7 → 9.9 μs（PBN→BNSeSe **3.85×**；2PTz-BN→BNSeSe **2.09×**） | PLQY: **0.71 → 0.91 → 0.99 → 1.00**；Φ_DF: **0.28 → 0.68 → 0.86 → 0.95**；k_r^S: **8.2×10⁷ → 4.5×10⁷ → 4.3×10⁷ → 2.6×10⁷ s⁻¹**；k_ISC: **7.5×10⁷ → 1.5×10⁸ → 2.9×10⁸ → 4.9×10⁸ s⁻¹** | Research Square v1 直接器件 A–D：1,000 cd/m² 处 EQE 由 **24.0% → 29.5% → 32.0% → 34.0%**（峰值 30.7% → 34.6% → 35.7% → 36.8%）；LT50 却由 **158 → 5.6 → 4.8 → 4.1 h** 骤降 | `hu-2022-bnsese-preprint`[^1][^3]；`xlsx:实验性质:19549`–`19620`（注：原文为 Research Square v1 预印本） |
| **MR → Cl-MR → Br-MR**（H → Cl → Br 卤素取代） | 10 wt% DPEPO 膜（薄膜 ΔE_ST 当前通道未记载；数据库中 Cl-MR/Br-MR 另录未注明条件值 0.13 eV 与甲苯值 140 meV） | 2.8×10⁴ → 9.8×10⁴ → 5.9×10⁵ s⁻¹（Cl/MR **3.50×**；Br/MR **21.07×**；Br/Cl **6.02×**） | 39 → 17 → 9.9 μs（MR/Cl **2.29×**；MR/Br **3.94×**） | 膜 PLQY: **75% → 85% → 76%**（Br-MR 相对 Cl-MR 下降、相对 MR 几乎停滞） | **严重背离/崩塌**：Table 4 最大 EQE 为 **16% → 17% → 4.2%**，最大亮度 L_max 由 **732 → 209 → 10.3 cd/m²**；须注意 Br-MR 器件掺量改为 **20%**（前两者 10 wt%），且 Table 4 存在 EQE 亮度单位排印异常及“100 cd/m² 光谱条件超过 Br-MR 最大亮度 10.3 cd/m²”的原表异常 | `lee-2022-halogen-mr`[^1][^2][^4]；`halogen-mr-upconversion-vs-oled`[^1][^5]；`wiki:early8-mr-film-risc`、`wiki:early8-cl-mr-film-risc`、`wiki:early8-br-mr-film-risc`、`wiki:early8-mr-eqe`、`wiki:early8-cl-mr-eqe`、`wiki:early8-br-mr-eqe`、`xlsx:实验性质:820/825/876/881` |

*(注：在 `chen-2025-dbsebn` 中，DBSeBN 峰值 EQE 正文表 2 为 31.3%，期刊摘要概括为 31.6%，此处保留原位置差异 [`risc-residence-bottleneck`[^2]]。另补证：在红光嵌入体系 `pu-2026-tfsebn-red`[^7][^8] 中，tFSBN → tFSeBN 的 77 K 实验 ΔE_ST 为 0.06 → 0.08 eV，k_RISC 升 **23.30 倍**（3.21×10⁴ → 7.48×10⁵ s⁻¹），τ_DF 缩短 **9.62 倍**（43.59 → 4.53 μs），延迟占比从 29% 升至 70% 而膜 PLQY 维持 98%，说明不同骨架下 k_RISC 与 τ_DF 缩短倍数之比并非普适常数。)*

---

#### 1.2 激发态循环动力学解释：S₁↔T₁ 逃逸概率与分支比抵消机制

引入重原子会同时放大**双向**自旋翻转耦合（即不仅推高 k_RISC，也推高正向系间窜越速率 k_ISC），同时常伴随单重态辐射衰减速率 k_r^S 下降及瞬时荧光寿命 τ_p 缩短。因此，“**激子跨过一次 T₁ → S₁ 势垒**”（微观 k_RISC）与“**激子最终离开 S₁↔T₁ 循环实现衰减/发光**”（宏观 1/τ_DF）是完全不同的物理事件（`risc-residence-bottleneck`[^2]）。

依据 `risc-residence-bottleneck` 给出的两能级 S₁↔T₁ 准稳态简化模型：

- **单次返回 S₁ 后的循环逃逸概率**：
  $$p_{\text{逃逸}} \approx \frac{k_r^S + k_{nr}^S}{k_r^S + k_{nr}^S + k_{\text{ISC}}}$$
  （注：此定义将单重态非辐射失活 k_nr^S 一并计入“逃逸”，因此“逃逸更快”不自动等价于“发光效率更高”。）
- **三重态有效衰减速率（宏观延迟寿命倒数）**：
  $$\frac{1}{\tau_{\text{DF}}} = k_d \approx k_{\text{损失},T} + k_{\text{RISC}} \cdot p_{\text{逃逸}}$$

用当前通道中两组定量最完整的重原子配对体系核算该抵消效应：

1. **DBTBN → DBSeBN（85.38× 微观提速 vs 2.48× 宏观缩短）**：
   - 虽然表列 k_RISC 由 1.3×10⁵ 跃升 85.38 倍至 1.11×10⁷ s⁻¹，但同时 k_ISC 由 1.9×10⁸ 增至 13.4×10⁸ s⁻¹（放大 **7.05 倍**），瞬时荧光分量 Φ_PF 由 **33%** 骤降至 **1%**（占总 PLQY 比例由 35.1% 跌至 1.1%），延迟分量 Φ_DF 由 **61%** 升至 **89%**（占总 PLQY 比例由 64.9% 飙升至 98.9%），总 PLQY 从 94% 微降至 90%（`chen-2025-dbsebn`[^1]；`risc-residence-bottleneck`[^2]）。
   - 当前通道未单独记载 DBTBN/DBSeBN 的 k_r^S、k_nr^S 与 τ_p 原始数值（见下文数据边界）。若在 k_nr^T ≈ 0 的近似下以 Φ_PF / PLQY 估算单次逃逸概率（仅作量级核算，须受下节可辨识性警告约束），DBTBN 与 DBSeBN 的 p_逃逸 分别约为 **35.1%**（平均循环 ≈ 2.8 次）与 **1.11%**（平均循环 ≈ **90 次**），**逃逸概率骤降约 31.6 倍**！微观 k_RISC 的 85.4 倍增益被约 31.6 倍的回流抵消后，乘积 k_RISC · p_逃逸 仅从 4.56×10⁴ 增至 1.23×10⁵ s⁻¹（**2.70 倍**），与实测 1/τ_DF 从 4.81×10⁴ 增至 1.19×10⁵ s⁻¹（**2.48 倍**）同量级吻合。

2. **PBN → 2PTz-BN → BNSSe → BNSeSe（完整四步速率表量化）**：
   该预印本系列在 `desk8.sqlite3`（`xlsx:实验性质:19549`–`19614`）中完整记录了 k_r^S、k_nr^S、k_ISC、k_RISC、τ_p 与 τ_d，可直接代入 p_逃逸 = (k_r^S + k_nr^S)/(k_r^S + k_nr^S + k_ISC) 计算：

   | 分子 | τ_p (ns) | τ_d (μs) | k_r^S (s⁻¹) | k_nr^S (s⁻¹) | k_ISC (s⁻¹) | k_RISC (s⁻¹) | 计算 p_逃逸 (%) | 平均循环次数 (1/p_逃逸) | k_RISC · p_逃逸 (s⁻¹) | 实测 1/τ_d (s⁻¹) |
   |---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
   | **PBN** | 5.2 | 38.1 | 8.2×10⁷ | 3.4×10⁷ | 7.5×10⁷ | 4.3×10⁴ | **60.73%** | 1.6 | 2.61×10⁴ | 2.63×10⁴ |
   | **2PTz-BN** | 5.1 | 20.7 | 4.5×10⁷ | 4.5×10⁶ | 1.5×10⁸ | 1.9×10⁵ | **24.81%** | 4.0 | 4.71×10⁴ | 4.83×10⁴ |
   | **BNSSe** | 3.0 | 12.7 | 4.3×10⁷ | 4.3×10⁵ | 2.9×10⁸ | 6.0×10⁵ | **13.03%** | 7.7 | 7.82×10⁴ | 7.87×10⁴ |
   | **BNSeSe** | 1.9 | 9.9 | 2.6×10⁷ | 2.6×10⁴ | 4.9×10⁸ | 2.0×10⁶ | **5.04%** | **19.8** | 1.01×10⁵ | 1.01×10⁵ |

   从 **2PTz-BN → BNSeSe**，k_RISC 放大 **10.53 倍**，但 **k_r^S 降至 0.58 倍**（相对母体 PBN 更降至 **0.32 倍**）、**k_ISC 飙升 3.27 倍**（相对 PBN 飙升 **6.53 倍**），p_逃逸 从 24.81% 跌至 5.04%（降至 **0.20 倍**），最终 τ_d 仅缩短 **2.09 倍**（20.7 → 9.9 μs）！由于单重态辐射速度放慢且 k_ISC 主导竞争，光物理表现表现为“**更快进入循环、也更快返回循环**”，延迟占比 Φ_DF/PLQY 被推至 **95%**（`xlsx:实验性质:19604–19605`）。

3. **Br-MR 中“τ_DF 缩短，但 PLQY 停滞、EL 效率与亮度崩塌”的多重竞争解释**：
   - 在 `lee-2022-halogen-mr` 中，H → Cl → Br 使 τ_DF 由 **39 → 17 → 9.9 μs**，k_RISC 由 **2.8×10⁴ → 9.8×10⁴ → 5.9×10⁵ s⁻¹**（21.07×），但膜 PLQY 仅 **75% → 85% → 76%**，并未随 k_RISC 同步趋近 100%（`lee-2022-halogen-mr`[^1]；`wiki:early8-br-mr-film-plqy`）。当前通道**未记载** `MR/Cl-MR/Br-MR` 的 k_r^S、k_nr^S、k_ISC、Φ_PF、Φ_DF 与 τ_p 细项，无法直接代入计算其 p_逃逸；但结合 `延迟荧光寿命` 与 `concentration-rate-paradox` 的双通道警示，τ_DF 缩短本身同时包含“有效回收加速”与“非辐射损失 k_损失,T/k_nr^S 加速”两类贡献。
   - 在直接电致发光器件中，Br-MR 的最大 EQE 从 16%（MR）、17%（Cl-MR）**暴跌至 4.2%**，L_max 从 732（MR）、209（Cl-MR）**崩塌至 10.3 cd/m²**（`lee-2022-halogen-mr`[^4]）。结合 `xu-preprint-pcp-bromine`[^1] 与 `paracyclophane-dikta-bromine-risc`[^2] 中拟邻位/拟间位溴代 PCP-tCzBN 的同类现象（k_RISC 由 2.8×10⁴ 提至 4.1×10⁴/5.3×10⁴ s⁻¹，但峰值 EQE 反降且滚降未缓解，作者指出 **C–Br 键稳定性风险**），电致发光崩塌不可仅归因于静态 PLQY，还必须叠加：① 器件高掺量差异（Br-MR 改用 **20%** 掺杂，前两者 10 wt%，`lee-2022-halogen-mr`[^2]）；② 重原子增强的非辐射/三重态猝灭通道；③ 电驱动极化子或高能激子环境下 C–Br 弱键化学不稳定导致的退化/猝灭缺陷；以及 ④ 原表 4 本身的测量/排印异常（`lee-2022-halogen-mr`[^4]）。

---

#### 1.3 参数代数依赖（可辨识性）陷阱与独立验证方案

**核心警示：绝不可用论文表列的反推速率常数去“证明”循环抵消模型！**

如上表 `PBN → 2PTz-BN → BNSSe → BNSeSe` 所示，计算得到的 `k_RISC · p_逃逸` 与实测 `1/τ_d` 几乎分毫不差（误差仅 **0.1%–2.5%**：如 BNSeSe 为 1.009×10⁵ vs 1.010×10⁵ s⁻¹）。然而，这一高度一致**并不是对“S₁↔T₁ 循环抵消机理”的独立实验验证，而是典型的代数循环自证（可辨识性陷阱）**（`risc-residence-bottleneck`[^2][^5]）：

1. **反推公式的同源耦合**：绝大多数 MR-TADF 论文并非直接测得单态–三重态双向微观跃迁，而是将同一组宏观观测量（Φ_PF、Φ_DF、τ_p、τ_d）代入稳态近似公式反演出 k_r^S、k_ISC、k_RISC（且不同论文的估算式和近似条件并不相同，如 `risc-residence-bottleneck` 专门引述 `song-2024-icz-bncz-rolloff`[^5] Table 1 脚注及 `gao-czb-interchromophore`[^6][^7] 中未通过复算的 Np-2CzB 数据作为警示对照）。若反演公式本就隐含 $k_d \approx k_{\text{RISC}} \cdot (k_r^S + k_{nr}^S)/(k_r^S + k_{nr}^S + k_{\text{ISC}})$ 或 $k_{\text{RISC}} \approx (\Phi_{\text{DF}}/\Phi_{\text{PF}})\cdot k_d$ 等约束，将反推出来的 k_RISC、k_ISC、Φ_PF、τ_d 重新相乘核对，只是在**重现计算定义本身**，而非独立证据。
2. **隐藏参数与非独立样本风险**：标准两能级反演忽略高位态（T₂/T_n 通道）、激子迁移、非指数衰减及器件电荷注入/极化子过程；同时在 `concentration-rate-paradox`[^2] 中（BCzBN 1→30 wt%：k_RISC 升 6.50×、τ_d 缩短 7.88×，但 PLQY 降至 51.6%、FWHM +27 nm），当 k_损失,T 上升时表观 τ_d 缩短同样会被模型误计为表观 k_RISC 升高。因此 `risc-residence-bottleneck` 明确指出：**不应将表格的四列量视作四份独立证据，也不得把三组配对当成六个独立样本做回归显著性检验或拟合普适饱和值**。
3. **可证伪的独立验证实验方案**：针对 DBTBN/DBSeBN 等背离最剧烈的配对，需开展**温度依赖瞬态 PL（TRPL）+ 经种群标定的瞬态吸收（TA）**，直接独立观测 T₁/S₁ 布居演化并作全局拟合，显式报告参数相关系数与置信区间；同时在固定主体、掺量、膜厚与层序的条件下扫描电流与脉冲宽度，同步记录 EQE、瞬态 EL 与发光区位移；或在同骨架内构建“S/Se × 双位点”2×2 正交对照，才能严格分离真实 ISC 回流、T₁ 损失与模型反演假象（`risc-residence-bottleneck`）。

---

### 二、含硒直接发光 OLED 的成环拓扑、化学键稳定性与运行寿命分化

#### 2.1 三类典型含硒成环拓扑的效率–滚降–寿命悬殊分化

将硒原子以不同成环拓扑接入 MR-TADF 骨架后，直接发光 OLED 在高亮度效率滚降与运行寿命上呈现跨越**两个至三个数量级**（约 4 h → 35 h → 1,341 h）的悬殊分化：

| 含硒成环拓扑类别 | 代表分子（及同文对照） | 发光层配方与测试模式 | k_RISC (s⁻¹) | EL 峰 / FWHM | 峰值 EQE → 1,000 cd/m²（保持率） | 10,000 cd/m² EQE | 运行寿命（标明终点/初始亮度/实测或外推） | 出处 |
|---|---|---|---|---|---|---|---|---|
| **① 母核内嵌折叠六元吩硒嗪环**（及同系列对照） | **PBN**（无 S/Se） | DMIC-TRZ / 1 wt% 直接（OLED A） | 4.3×10⁴ | 517 / 49 nm | 30.7% → 24.0%（78.2%） | 11.6% | **LT50 = 158 h**（1,000 cd/m²，实测） | `hu-2022-bnsese-preprint`；`xlsx:实验性质:19557–19566` |
| 同上 | **2PTz-BN**（吩噻嗪 S/S） | DMIC-TRZ / 1 wt% 直接（OLED B） | 1.9×10⁵ | 520 / 52 nm | 34.6% → 29.5%（85.3%） | 15.4% | **LT50 = 5.6 h**（1,000 cd/m²，实测） | `xlsx:实验性质:19575–19584` |
| 同上 | **BNSSe**（混合 S/Se） | DMIC-TRZ / 1 wt% 直接（OLED C） | 6.0×10⁵ | 515 / 50 nm | 35.7% → 32.0%（89.6%） | 18.9% | **LT50 = 4.8 h**（1,000 cd/m²，实测） | `xlsx:实验性质:19593–19602` |
| 同上 | **BNSeSe**（双吩硒嗪 Se/Se；六元含硒环） | DMIC-TRZ / 1 wt% 直接（OLED D） | 2.0×10⁶ | 512 / **48 nm** *(注)* | 36.8% → 34.0%（92.4%） | 21.9% | **LT50 = 4.1 h**（1,000 cd/m²，实测） | `hu-2022-bnsese-preprint`[^1][^3]；`wiki:hu-bnsese-d-lt50`、`xlsx:实验性质:19611–19620` |
| *(敏化对比)* | BNSeSe 25 wt% 敏化 **BN3** 1 wt% | DMIC-TRZ（OLED E vs 无敏化 F） | — | FWHM 40 nm | E: 40.5% → 32.4%；F: 38.7% → 20.4% | E: 23.3%；F: 9.4% | E: **LT50 = 51 h**（1,000 cd/m²） | `hu-2022-bnsese-preprint`[^4]；`wiki:hu-bn3-e-lt50` |
| **② 外围六元含硒酮（硒杂蒽酮）环** | **BN-XTO**（氧对照） | DMIC-TRZ / 5 wt% 直接 | 3.0×10⁴ | 516 / 34 nm | 37.3% → 18.6%（49.9%） | — | **LT50 = 354 h**（1,000 cd/m²，实测） | `hu-2023-bnsto`[^1][^2]；`wiki:hu-bnsto-xto-5-lt50` |
| 同上 | **BN-STO**（外围硒杂蒽酮） | DMIC-TRZ / 5 wt% 直接 | 1.2×10⁵（4.0×） | 517 / 34 nm | 40.1% → 28.1%（70.1%） | — | **LT50 = 35 h**（1,000 cd/m²，实测；降至氧对照的 **9.89%**） | `hu-2023-bnsto`[^1][^2]；`selenium-peripheral-bridge-selenophene`[^1][^5]；`wiki:hu-bnsto-sto-5-lt50` |
| *(敏化对比)* | BN-STO 1 wt% + 25 wt% 5TBuCzBN | 74% DMIC-TRZ（超荧光） | — | 511 / 32 nm | 39.8% → 34.0%（对比 1% 无敏化 38.4% → 26.5%） | 5,000 cd/m²: 23.4% | 当前通道未记载 LT50 | `hu-2023-bnsto`[^4]；`wiki:hu-bnsto-sto-hf-1000` |
| **③ 稠合平面五元二苯并硒吩环** | **DBSe-BN** | DMIC-TRZ / 直接发光（二元） | 2.5×10⁶（3 wt% 膜） | 517 / 24 nm | 38.8% → **33.7%**（86.9%，滚降 13.1%） | — | **实测 LT90 = 84 h，LT50 = 1,341 h**（1,000 cd/m²） | `liu-2026-dbse-bn`[^1][^3]；`wiki:liu-dbse-bn-binary-lt50`、`wiki:liu-dbse-bn-binary-lt90` |
| *(磷光敏化扩展)* | DBSe-BN / Ir(ppy)₃ / DMIC-TRZ (3:7:90) | 磷光敏化（三元） | — | 518 / 25 nm | 33.4% → 30.5% | — | **实测 LT90 = 17 h，LT50 = 318 h**（**5,000 cd/m²**）；**外推 LT90 = 291 h，LT50 = 5,310 h**（1,000 cd/m²） | `liu-2026-dbse-bn`[^3]；`wiki:liu-dbse-bn-ternary-lt50`、`wiki:liu-dbse-bn-ternary-projected-lt50` |
| **③ 延伸：五元稠合硒吩其他体系** | **BCzBNSS-1 / BCzBNSS-2 / BCzBNSSe** | DMIC-TRZ / 1 wt% 直接 | BCzBNSSe 膜 2.0×10⁶（BCzBNSS-2 1.1×10⁵） | BCzBNSSe: 520 / 27 nm（CIE y 0.72） | BCzBNSSe: 31.3% → **31.2%**（99.7%） | **25.6%**（81.8%） | **LT90 = 186 / 277 / 282 h**（1,000 cd/m²，**非 LT50**） | `cheng-2026-bczbnss`[^2][^4][^5]；`wiki:stack8-bczbnsse-lt90` |
| 同上 | **BCzS-G → BCzSe-G / Y / R**（硒吩稠合） | 直接发光（主体/掺量见原文，当前通道未列） | — | G: 523/31 nm；R: 595/42 nm | S-G: 31.8%→24.0%；Se-G: 33.2%→**30.3%**；Se-R: 33.6%→26.7% | S-G 12.4%；Se-G **21.8%** | **LT80（非 LT50）**：S-G **104 h** → Se-G **127 h**（1.22×）；Se-Y **317 h**；Se-R **438 h**（1,000 cd/m²） | `zhang-2026-selenophene`[^1]；`wiki:bczse-g-lt80`、`wiki:bczs-g-lt80`、`wiki:bczse-y-lt80`、`wiki:bczse-r-lt80` |
| *(其他拓扑对照)* | **PSeZBN2**（吩硒嗪位点异构） | DMIC-TRZ / 5 wt% 直接 | 2.2×10⁶ | 517 nm | 29.5%（峰值） | **25.1%** *(讨论段另写 25.4%，表注误印 1,000)* | 当前通道未记载 LT50 | `zou-2024-psezbn`[^1][^3]；`selenium-peripheral-bridge-selenophene`[^2][^6] |

*(注：关于 BNSeSe 的半峰宽，预印本器件 D 的 **48 nm** 属于 EL 谱宽；`ge-2026-heavy-atom-correction` 将其图 1 中的引用更正为 **38 nm**，后者系溶液测量口径，严禁混淆 [`hu-2022-bnsese-preprint`；`bnsese-solution-vs-el-fwhm`]。)*

**核心分化图景**：
- 几乎所有含硒直接发光分子均成功将 1,000 cd/m² 滚降大幅压低（如 BNSeSe 保持率 92.4%、DBSe-BN 86.9%、BCzSe-G 91.3%、BCzBNSSe 99.7%、BN-STO 70.1% 优于 BN-XTO 的 49.9%）。
- 但**器件运行寿命呈现惊人剪刀差**：母核嵌入折叠六元吩嗪/吩硒嗪环（**2PTz-BN 5.6 h → BNSSe 4.8 h → BNSeSe 4.1 h**，相比无杂原子母体 **PBN 158 h** 塌陷 28–39 倍！）＜ 外围六元硒杂蒽酮环（**BN-STO 35 h**，相比氧对照 **BN-XTO 354 h** 骤降 **10.1 倍**）≪ **稠合平面五元二苯并硒吩环（DBSe-BN 实测 LT50 = 1,341 h，分别为 BN-STO 的 38.3 倍、BNSeSe 预印本的 327.1 倍）**；同样采用五元稠合硒吩/杂环体系的 `BCzBNSSe`（LT90 = 282 h）与 `BCzSe-G`（LT80 = 127 h，反超含硫对照 `BCzS-G` 的 104 h）亦证实了**五元稠合平面拓扑打破了“引入重原子必大幅折损寿命”的宿命**（`cheng-2026-bczbnss`[^4]；`zhang-2026-selenophene`[^1]）。

---

#### 2.2 碳–杂原子键解离能（BDE）与成环张力/刚性的机理解释及数据边界

1. **当前通道对定量键解离能（BDE）与环张力的覆盖边界（如实申报）**：
   - 经全库检索，**针对 BN-STO / BN-XTO、BNSeSe / BNSSe / 2PTz-BN、DBSe-BN、BCzBNSSe 或 Br-MR 的具体基态或激发态（S₁/T₁/阳离子/阴离子）碳–杂原子（C–Se、C–S、C–O、C–Br）定量 BDE 数值（eV、kcal/mol 或 kJ/mol），以及定量成环张力能、BNSeSe/2PTz-BN 精准折叠二面角数值，当前通道未记载该项。**
   - `liu-2026-dbse-bn` 虽明确引用了 `song-2024-phod`（共振与芳香性分析）及 `hu-2022-bnsese-preprint`（正式版）与 `hu-2023-bnsto`，并在作者架构下制备了对照器件，但 **Liu 2026 论文内部重测的对照 LT50 数值以及 BDE/芳香性计算细值，当前通道亦未记载该项**（`liu-2026-dbse-bn`[^4]）。

2. **当前通道可核查的化学脆弱性与构象/刚性定量及定性证据**：
   - **C–Se 与 C–Br 弱键化学脆弱性**：`selenium-peripheral-bridge-selenophene` 依据 BN-XTO（354 h）→ BN-STO（35 h）的严苛同条件配对，明确指出其暴露了“**含硒外围 C–Se 键在长期电驱动下的化学脆弱性**”；同样地，`paracyclophane-dikta-bromine-risc`[^2] 与 `xu-preprint-pcp-bromine`[^1] 将拟邻位/拟间位溴代 PCP-tCzBN 的效率反降归因于电驱动下的 **C–Br 弱键稳定性风险**。
   - **极化子/三重态弱键解离的跨体系方法学参照**（说明 BDE 评估须区分中性/离子/T₁ 态且不能直接换算小时数）：在 `polaron-bond-polarization-degradation`[^2] 中，电子阻挡层 DCz-1/DCz-2/SiCzCz 的自由基阴离子最弱 C–N 键计算 BDE 分别为 **1.861 / 1.893 / 1.627 eV**（`dcz-anion-ebl`）；`jun-2026-vdabna-host-degradation` 采用 B3LYP/6-31G* 分别计算 ν-DABNA 中性、阳离子、阴离子（**1.43 eV**）与 T₁ 态的 BDE；`kori-2025-phpxz-htl-interface` 亦报出空穴传输界面 BFSBF2/4DBFHpB 的阴离子 C–N 键解离能（**1.47 / 1.48 / 1.56 eV**）。但 `polaron-bond-polarization-degradation` 严格警示：**计算键能不能直接线性换算为器件寿命小时数**，必须结合实际电压漂移与退化机理核查。
   - **成环拓扑刚性与折叠/平面构型证据**：
     - 含硫/含硒**六元杂环**倾向发生蝴蝶型**折叠变形**（参考同属六元硫杂环 `liu-2026-teczbn-sulfur-isomers` 中噻蒽环折叠夹角达 **124.6°–132.2°**，S₀–S₁ RMSD 0.0830–0.0948；`pu-2026-tfsebn-red`[^5][^6] 对比了含硫/硒晶体的二面角 **178.1° vs 171.9°**、MPP 0.28 Å，并专门以折叠/平面 PTZ 与 PSeZ 模型阐述构型对轨道对称性的影响；另在非平面五元/六元杂硼体系 `keshri-2024-sebse`[^3] 与 `guven-2024-chalcogen-zbz` 中，SeBSe 螺旋单晶四条 C–Se 键长跨越 **1.71–2.03 Å**，终端芳基平面扭转角达 **+53.7(1)/−52.3(1)°**，显示较大原子半径的硒极易在无刚性共平面锁定时引发几何畸变与键长不对称拉伸）。
     - **从拓扑与电子结构逻辑看**（结合上述三类实测寿命规律）：母核内嵌非芳香、折叠的六元吩硒嗪环（BNSeSe，4.1 h；BNSSe，4.8 h；2PTz-BN，5.6 h）同时承接高比例长驻留三重态与载流子极化子分布，构型柔性且缺少芳香环稳定化，因而一旦以 S/Se 替换母核骨架，寿命即崩塌至数小时；外围六元硒杂蒽酮环（BN-STO，35 h）虽将硒移出 MR 主核并部分缓解，但仍保留较脆弱的外围 C–Se 单键/杂环；而稠合**平面五元二苯并硒吩环**（DBSe-BN，1,341 h；BCzBNSSe，LT90 282 h；BCzSe-G，LT80 127 h）通过五元环芳香共轭稠合提升整体刚性、抑制低频振动与折叠畸变并分散键应力，在保留百万级 k_RISC（2.0–2.5×10⁶ s⁻¹）和极低滚降的同时实现跨数量级的寿命跃升。*(注：此处五元环的具体芳香稳定性指数、C–Se 键长/张力能差值在当前通道中未载具体计算数值，定性机理与定量实测寿命之间仍待原始文献的激发态/自由基态 BDE 表补证。)*

---

#### 2.3 跨论文比较含硒器件寿命时的条件边界

依据 `oled-stability` 与 `lifetime-extrapolation` 的核心审计规则，**绝不能将 4.1 h、35 h、127 h、282 h、1,341 h 与 5,310 h 直接排在同一张无条件寿命榜上**，跨文对比必须锁定以下边界：

1. **寿命衰减终点不可混读**：`BNSeSe`（4.1 h）、`BN-STO`（35 h）、`DBSe-BN` 二元（1,341 h）报的是 **LT50**；`BCzSe-G`（127 h）与 `BCzS-G`（104 h）报的是 **LT80**；`BCzBNSSe`（282 h）与 `BCzBNSS-1/2`（186/277 h）报的是 **LT90**；`DBSe-BN` 的 LT90 则仅 **84 h**（对比其 LT50 为 1,341 h，两者相差近 16 倍！`liu-2026-dbse-bn`[^3]）。
2. **实测 vs 加速外推及加速指数 n**：`DBSe-BN` 磷光敏化三元器件的 **318 h（LT50）与 17 h（LT90）是初始 5,000 cd/m² 实测值**，而 **5,310 h 与 291 h 是外推至 1,000 cd/m² 的模型估计值**（按数值反算隐含亮度加速指数约为 $n = \ln(5310/318)/\ln(5) \approx 1.75$、$\ln(291/17)/\ln(5) \approx 1.76$，*注：原文献所用精确 n 值当前通道未直引*）。参考 `lifetime-extrapolation`[^1]，外推结果不可当作同等时长实测。
3. **直接发光 vs 敏化架构**：敏化体系往往大幅延长含硒器件寿命（如 `BNSeSe` 从直接器件 **4.1 h** 转为 25 wt% 敏化 **BN3** 后升至 **51 h** [`hu-2022-bnsese-preprint`[^4]]；`DBSe-BN` 引入 Ir(ppy)₃ 后外推 LT50 由 1,341 h 升至 5,310 h），不可与二元直接发光混淆。
4. **掺杂浓度、发光色度与相同 cd/m² 下的激子密度差异**：`BNSeSe` 与 `BCzBNSSe` 掺量为 **1 wt%**，`DBSe-BN` 二元/三元掺量涉及 **3 wt%**，`BN-STO` 直接对比为 **5 wt%**；此外，绿光（512–523 nm）、黄光（551 nm，BCzSe-Y LT80 = 317 h）与红光（595 nm，BCzSe-R LT80 = 438 h）在相同 **1,000 cd/m²** 下因人眼视见函数不同，对应截然不同的电流密度与激子生成率（`risc-residence-bottleneck`；`zhang-2026-selenophene`[^1]）。
5. **器件叠层、主体、封装及文献版本差异**：如不同课题组的电子/空穴传输层、阻挡层、封装状态及恒流/恒压模式可能引入数倍差异；而且 `BNSeSe` 的 4.1 h 与 `BNSSe` 的 4.8 h 均引自 **Research Square v1 预印本**（`hu-2022-bnsese-preprint`），未核对正式版（`10.1038/s41566-022-01083-y`）是否修订。跨文结论必须以**同文同叠层对照**（如 BN-XTO vs BN-STO、PBN vs 2PTz-BN vs BNSSe vs BNSeSe、BCzS-G vs BCzSe-G）为最高置信度依据。

---

### 三、电致发光与光化学上转换的反向筛选及双通道鉴别

#### 3.1 为什么重原子（尤其是溴）修饰在 OLED 与 TTA-UC 中排名相反？

同一重原子引入策略对**直接电致发光（OLED）**与**双组分三重态–三重态湮灭光化学上转换（TTA-UC）光敏剂**提出了截然相反的激子命运要求，导致分子筛选排序完全反转（`halogen-mr-upconversion-vs-oled`）：

| 应用场景 | 目标激子过程 | 重原子（Br / Se）的动力学效应 | 代表配对实验与量化反转 | 出处 |
|---|---|---|---|---|
| **直接发光 OLED** | 抑制三重态驻留并快速通过 **S₁ 辐射发光**；要求**高 PLQY、高 k_r^S、高电化学/键稳定性** | Br 虽把 k_RISC 升 21.07×，但同时增强 ISC/非辐射通道并引入脆弱 **C–Br 键**风险，令 PLQY 停滞且电致发光灾难性崩塌 | **MR → Cl-MR → Br-MR**：最大 EQE **16% → 17% → 4.2%**，L_max **732 → 209 → 10.3 cd/m²**（Br 组掺量 20%）；**PCP-tCzBN → 溴代**：k_RISC 2.8 → 4.1/5.3×10⁴ s⁻¹，但峰值 EQE 反降 | `lee-2022-halogen-mr`[^1][^2][^4]；`xu-preprint-pcp-bromine`[^1]；`halogen-mr-upconversion-vs-oled`[^1][^5] |
| **双组分 TTA-UC 光敏剂** | 最大化 **T₁ 生成产率（Φ_ISC）**并高效传递给湮灭剂（TTET），**自身不必发光**；低自身荧光恰是高 ISC 分流的信号 | 分子内重原子（Br 或 Se）加速 S₁→T₁ 正向 ISC，压低光敏剂自身辐射荧光，把原本浪费在 S₁ 荧光的激子大量导入 T₁ 池 | **BNCz → BNCzBr**（配固定湮灭剂 **TIPS-Nph**）：光敏剂自身 PLQY 从 **0.86 骤降至 0.16**（降至 0.19×），但上转换产率 **Φ_UC′ 从 1.7% 飙升至 12.5%（7.35×）**！ | `gou-bnczbr-upconversion-thesis`[^3][^4]；`halogen-mr-upconversion-vs-oled`[^2][^6] |
| **重硫族（O→S→Se）TTA-UC** | 同上：需联立 Φ_ISC、激发波长消光系数 ε 与反向 TTET 抑制 | 真正决定终产率跃升的不是单步 TTET 效率，而是 **Φ_ISC 与 ε**（及足够大的 ΔT₁ 抑制反向回传） | **BN-2O → BN-2S → BN-2Se**（配 **1,4-DTNA**，464 nm，0.1/1.5 mmol/L 氩饱和邻二甲苯）：**TTET 效率 98.7% > 98.2% > 96.0%（与产率完全反向！）**；而 **Φ_ISC 39.4% < 74.7% < 95.0%**、**ε 14,100 < 17,800 < 22,000 L·mol⁻¹·cm⁻¹**，推动 **Φ_UC（50% 上限）3.9% → 5.9% → 8.7%（2.23×）**，阈值 **I_th 从 15 → 6.2 → 1.7 mW/cm²（降 8.82×）**；且 BN-2O/1,4-DTNA 三重态能隙仅 0.21 eV 导致反向 TTET 损耗 | `wei-bn2-heavy-upconversion`[^1][^3]；`tta-quantum-yield-convention`[^2][^3][^5] |

*(补充：在纯氟取代的深蓝 OLED 路线中亦存在类似“峰值/单指标盲区”，例如 `deepblue-2026-4fbn-me` 的 440 nm 器件在 1,000 cd/m² 处发生排名大反转（器件 IV 峰值仅 4.84% 却以 3.20% 反超器件 II 的 12.71%→1.25%），`wu-dfbp-dabna-blue` 的 DFBP-CzDABNA 在 5%→20% 增浓时峰位 460 nm 与 FWHM 33–34 nm 几乎不变但 CIE y 因长波拖尾从 0.084 恶化至 0.133 [`halogen-mr-upconversion-vs-oled`[^3][^4]]。)*

---

#### 3.2 上转换量子产率的两种理论上限归一化口径与外重原子效应差异

1. **50% 原始上限 vs 100% 归一上限（相差整整 2 倍！）**（`tta-quantum-yield-convention`）：
   - **原始双光子口径（Φ_UC ≤ 50%）**：因 TTA-UC 机理上需消耗 **2 个**低能激发光子产生 **1 个**高能上转换发射光子，理论最大量子产率为 **50%**。如 `wei-bn2-heavy-upconversion`（BN-2O/2S/2Se + 1,4-DTNA，464 nm 激发：**3.9% / 5.9% / 8.7%**）与 `li-2023-bns-upconversion`（BNS + perylene/TIPS-BEA，721 nm 激发，10 μM + 210/50 μM 氩饱和甲苯：**1.5% / 2.9%**，反斯托克斯位移 1.01/1.03 eV，I_th 125/165 mW/cm²）均采用该口径（`tta-quantum-yield-convention`[^2][^3][^4][^6]）。
   - **乘 2 归一口径（Φ′_UC = 2 Φ_UC ≤ 100%）**：将最大理论值归一到 **100%**。如同一团队、同一受体 1,4-DTNA 的前作 `wei-2022-green-uv-upconversion`（BN-2Cz + 1,4-DTNA，517 nm 激发，0.01 mM：**Φ′_UC = 8.6%**，0.01→0.1 mM 时 I_th 从 209 降至 15.8 mW/cm²）即采用 100% 归一上限（`tta-quantum-yield-convention`[^1]）。
   - **换算与对比红线**：若将 BN-2Se 的原始值 **8.7%** 折算至 100% 口径，对应 **17.4%**；若不对齐定义直接将 8.7% 与 8.6% 比较，会产生**整整两倍的系统偏差**。此外，即便换算至同口径，仍须同时标明并控制激发波长（464 vs 517 nm）、敏化剂/受体浓度、除氧方式、摩尔消光系数与阈值功率密度 I_th（`wei-bn2-heavy-upconversion`；`tta-quantum-yield-convention`[^1][^2][^3][^5]）。
   - *(诚实边界说明：`gou-bnczbr-upconversion-thesis`[^4] 词条引用第三章原文符号 **Φ_UC′**（1.7% → 12.5%），并特别提醒“比较前还需核对上转换产率的归一化约定”；当前通道未直接收录该学位论文第三章对 Φ_UC′ 定义公式、受体/敏化剂具体浓度、溶剂及 I_th 的详细段落。)*

2. **分子内重原子效应 vs 外重原子效应的本质差异**：
   - 在 `gou-bnczbr-upconversion-thesis`[^4] 中，**分子内**引入溴原子（BNCz → BNCzBr）使上转换产率暴升逾 7 倍；但改为**外重原子条件**（如引入含重原子溶剂/添加剂）时，**上转换性能反而下降**。
   - 作者将其归因于两类副效应：**① 溶剂极性变化**，以及 **② 对湮灭剂（如 TIPS-Nph）自身发射的猝灭**。因此，判断外重原子效应能否替代分子内修饰时，**必须单独测量湮灭剂在对应介质/添加剂中的发光产率与寿命**，以分辨损耗发生在敏化剂 ISC、TTET 还是湮灭剂辐射发光步（`gou-bnczbr-upconversion-thesis`[^4]；`halogen-mr-upconversion-vs-oled`）。*(外重原子添加剂的具体化学名、加入浓度与定量猝灭速率常数在当前通道中未记载。)*

---

#### 3.3 长波红光激发含硒体系双上转换发射带的多维鉴别与假阳性排除

以 `yi-bnose-dual-thesis`（易凯 2024 硕士论文：含硒重原子 **BNOSe + 湮灭剂 DPA**，**640 nm** 红光激发）为实证标杆，体系同时出现 **412 nm** 与 **617 nm** 两条反斯托克斯上转换发射带。严禁未经检验直接把长波反斯托克斯峰归属为热活化延迟荧光（TADF）或第二条 TTA 通道，应采用以下**多维实验判据矩阵**严格甄别：

| 鉴别维度 | 412 nm 发射带（**双分子 TTA-UC**） | 617 nm 发射带（**单光子吸收上转换 SPA-UC**） | 物理判据与排除假阳性延迟荧光的逻辑 | 出处 |
|---|---|---|---|---|
| **① 氧响应对照（氩气 vs 空气，核心判据）** | **对氧敏感**（通空气/氧后显著猝灭） | **对氧不敏感** | TTA-UC 依赖长寿命扩散态三重态与双分子碰撞，极易被基态三线态氧猝灭；若长波带在空气中不猝灭，可直接排除普通长寿命三重态主导的 TADF 或 TTA，归属非三重态长寿命中间体/单光子过程（SPA-UC）。图 4.11 的氩气/空气对照为关键证据 | `yi-bnose-dual-thesis`[^3][^4]；`halogen-mr-upconversion-vs-oled`[^7] |
| **② 变温发光光谱（排除 TADF 假阳性）** | —（按原文机理综合归属） | 该体系**未观察到 TADF** | 若长波带为 TADF，升高温度应按热活化规律显著增强延迟分量并呈现与 S₁ 对应的寿命/活化能特征；变温实验未检出 TADF，直接排除“617 nm 为假阳性延迟荧光” | `yi-bnose-dual-thesis`[^3]；`halogen-mr-upconversion-vs-oled`[^7] |
| **③ 激光激发功率依赖（斜率判据）** | 双分子过程：低功率区呈二次（斜率 ≈ 2），高功率饱和区趋于线性（斜率 ≈ 1）*(注：一般 TTA 判据)* | 单分子/单光子过程：与激发功率呈线性关系 *(注：BNOSe/DPA 原文的具体拟合斜率数值当前通道未记载)* | 区分双光子/双分子湮灭（TTA-UC）与单光子热辅助/反斯托克斯发射（SPA-UC）；同时若拟利用 **I_412 / I_617 双峰强度比测氧**，必须先标定激发功率变化是否改变比值曲线 | `yi-bnose-dual-thesis`[^3][^4] |
| **④ 瞬态吸收（TA）与时间尺度** | 原文结合 TA 证实三重态物种演化与转移 | 区分瞬态动力学物种 | 验证是否存在敏化剂/湮灭剂三重态特征吸收与衰减关联（*具体 TA 峰位及寿命数值当前通道未记载*） | `yi-bnose-dual-thesis`[^3] |
| **⑤ 介质/湮灭剂单独对照** | 排除溶剂极性与重原子对湮灭剂自身的干扰 | — | 对照 `gou-bnczbr-upconversion-thesis`[^4]，须测定单独 DPA 与单独 BNOSe 在同等溶剂、除氧与 640 nm 激发下的发射背景，防止散射、重吸收或溶剂猝灭导致错误比值 | `yi-bnose-dual-thesis`；`gou-bnczbr-upconversion-thesis`[^4] |

---

### 附：当前通道（Arm B）数据覆盖边界与未记载参数汇总

为严守科学诚实性，以下底层细分参数在当前授权的 Wiki 与 `desk8.sqlite3` 通道中**未记载**，本回答未做任何臆测或插值：
1. `chen-2025-dbsebn`（DBTBN/DBSeBN）：k_r^S、k_nr^S、τ_p 原始数值（正文 p_逃逸 采用 Φ_PF/PLQY 在 k_nr^T=0 近似下的推导估值，并已标明代数依赖风险）。
2. `lee-2022-halogen-mr`（MR/Cl-MR/Br-MR）：k_r^S、k_nr^S、k_ISC、Φ_PF、Φ_DF、τ_p 及 DPEPO 薄膜态 ΔE_ST 原始数值（仅收录甲苯/未注明条件的 Cl-MR 与 Br-MR ΔE_ST 记录 `xlsx:实验性质:820/825/876/881`）。
3. **定量 C–Se、C–S、C–O、C–Br 键解离能（BDE）与环张力能**：针对 BN-STO/BN-XTO、BNSeSe/BNSSe/2PTz-BN、DBSe-BN、BCzBNSSe、Br-MR 与 PCP-Br 的基态/激发态/极化子态定量 BDE 值、BNSeSe 精准折叠二面角，以及 `liu-2026-dbse-bn` 内重测对照器件的精确 LT50 数值与外推加速指数 n 的原文直引值。
4. `zhang-2026-selenophene`（BCzSe-G/Y/R）的具体主体与掺量明细，以及 `hu-2022-bnsese-preprint`（Research Square v1）与 Nature Photonics 正式版（`10.1038/s41566-022-01083-y`）之间 LT50 数值是否修订的核对结果。
5. `gou-bnczbr-upconversion-thesis`（BNCz/BNCzBr）中 Φ_UC′ 的第三章原文归一化定义公式、具体溶液配比、外重原子添加剂种类/定量猝灭参数；`yi-bnose-dual-thesis`（BNOSe/DPA）中 412 nm 与 617 nm 两条发射带的精确功率拟合斜率、TA 峰位与变温寿命数值。

---

### 主要可核查 Wiki 出处索引（Arm B）
- 专题与概念页：`risc-residence-bottleneck`、`selenium-peripheral-bridge-selenophene`、`halogen-mr-upconversion-vs-oled`、`tta-quantum-yield-convention`、`paracyclophane-dikta-bromine-risc`、`concentration-rate-paradox`、`延迟荧光寿命`、`oled-stability`、`lifetime-extrapolation`、`polaron-bond-polarization-degradation`、`heavy-atom-environment`、`bnsese-solution-vs-el-fwhm`
- 论文与学位论文页：`chen-2025-dbsebn`、`chen-2024-pxse-bn`、`jin-2024-dsebn`、`song-2024-icz-bncz-rolloff`、`lee-2022-halogen-mr`、`xu-preprint-pcp-bromine`、`hu-2022-bnsese-preprint`、`hu-2023-bnsto`、`liu-2026-dbse-bn`、`cheng-2026-bczbnss`、`zhang-2026-selenophene`、`zou-2024-psezbn`、`pu-2026-tfsebn-red`、`keshri-2024-sebse`、`guven-2024-chalcogen-zbz`、`liu-2026-teczbn-sulfur-isomers`、`dcz-anion-ebl`、`jun-2026-vdabna-host-degradation`、`kori-2025-phpxz-htl-interface`、`gou-bnczbr-upconversion-thesis`、`yi-bnose-dual-thesis`、`wei-bn2-heavy-upconversion`、`wei-2022-green-uv-upconversion`、`li-2023-bns-upconversion`
- 结构化数据库 `desk8.sqlite3` 关键记录：`wiki:linked8-dbtbn-film-risc`、`wiki:linked8-dbsebn-film-risc`、`wiki:ct8-mpxse-bn-film-risc`、`wiki:ct8-ppxse-bn-film-risc`、`wiki:linked8-dsbn-film-risc`、`wiki:linked8-dsebn-film-risc`、`wiki:early8-mr-film-risc`、`wiki:early8-cl-mr-film-risc`、`wiki:early8-br-mr-film-risc`、`wiki:early8-mr-eqe`、`wiki:early8-cl-mr-eqe`、`wiki:early8-br-mr-eqe`、`wiki:hu-bnsto-sto-5-lt50`、`wiki:hu-bnsto-xto-5-lt50`、`wiki:hu-bnsese-d-lt50`、`wiki:hu-bn3-e-lt50`、`wiki:liu-dbse-bn-binary-lt50`、`wiki:liu-dbse-bn-binary-lt90`、`wiki:liu-dbse-bn-ternary-lt50`、`wiki:liu-dbse-bn-ternary-projected-lt50`、`wiki:liu-dbse-bn-ternary-lt90`、`wiki:liu-dbse-bn-ternary-projected-lt90`、`wiki:stack8-bczbnsse-lt90`、`wiki:bczs-g-lt80`、`wiki:bczse-g-lt80`、`wiki:bczse-y-lt80`、`wiki:bczse-r-lt80`、`xlsx:实验性质:19549`–`19620`、`xlsx:实验性质:820/825/876/881/1741/1972`