下面基于授权的 **Wiki 词条（`<WIKI_ROOT>/page/*.md`）与研究检索台数据库（`desk8.sqlite3`）** 对两个问题进行系统定量解答。每条结论均标注 Wiki `slug` 与脚注号或 `record_id`；对于当前授权通道中未记载或摘录截断的底层细分参数，均如实注明“当前通道未记载该项”，不作猜测或补写。

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1.1 稀甲苯发射峰位移与半峰宽（FWHM）的反向演化（含 `AcB2` 对照）

同一研究组在稀甲苯口径下的单硼与多硼配对实验，以及独立课题组的 `B2 / AcB2 / COB2` 三元对照，清晰展示了“羰基锁定”并非单一方向的调色标签（`carbonyl-shift-reversal` [^1][^2][^3]）：

| 母体 → 锁定产物 | 母核类型 / 溶剂条件 | λ_abs (nm) | λ_em (nm) | 峰位位移 (nm) | 波长 / 能量 FWHM | 来源（Wiki `slug` / `record_id`） |
| --- | --- | ---: | ---: | ---: | --- | --- |
| `BCz-BN` → `CO-BCzBN` | 单硼；甲苯 10⁻⁵ mol/L，298 K | 467 → 453 | 482 → 462 | **−20** | 22 → 16 nm（−6 nm；eV 实测值未记载） | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-bczbn-co-tol-pl`、`wiki:deepblue8-cobczbn-tol-pl`、`xlsx:实验性质:891`–`892` |
| `t-DABNA` → `CO-DABNA` | 单硼；甲苯 10⁻⁵ mol/L，298 K | 444 → 436 | 460 → 445 | **−15** | 23 → 18 nm（−5 nm；eV 实测值未记载） | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-tdabna-co-tol-pl`、`wiki:deepblue8-codabna-tol-pl`、`xlsx:实验性质:893`–`894` |
| `v-DABNAMe` → `CO-v-DABNAMe` | 多硼（双硼，且下方 N-苯基同时换为 N-Mes）；甲苯 1.0×10⁻⁵ M，298 K | 460 → 493 | 468 → 503 | **+35** | 15 → 21 nm（+6 nm）；**0.083 → 0.103 eV** | `zheng-2026-carbonyl-v-dabna` [^2]；`carbonyl-lock-green` [^1]；`wiki:cvl-v-fig3-fw-ev`、`wiki:cvl-co-me-fig3-fw-ev` |
| `v-DABNAMe` → `CO-v-DABNAPh` | 多硼（同上，Me 版甲基再换为苯基）；甲苯 1.0×10⁻⁵ M，298 K | 460 → 498 | 468 → 508 | **+40** | 15 → 21 nm（+6 nm）；**0.083 → 0.099 eV** | `zheng-2026-carbonyl-v-dabna` [^2]；`wiki:cvl-co-ph-sol-pl`、`wiki:cvl-co-ph-fig3-fw-ev` |
| `B2` → `COB2` | 双硼羰基锁定；甲苯 10⁻⁵ M，298 K | 433 → 482 | 455 → 507 | **+52** | 31 → 35 nm（+4 nm）；**0.18 → 0.16 eV** | `chen-2026-cob2` [^2]；`wiki:device8-b2-tol-pl`、`wiki:device8-cob2-tol-pl` 及 Table 1 摘录 |
| `B2` → `AcB2`（非羰基桥对照） | 双硼锁定对照；甲苯 10⁻⁵ M，298 K | 433 → 425 | 455 → 444 | **−11** | 31 → 22 nm（−9 nm）；**0.18 → 0.13 eV** | `chen-2026-cob2` [^2]；`wiki:device8-acb2-tol-pl`、`wiki:device8-acb2-tol-plwidth` 及 Table 1 摘录 |

* **位移反转机理**：在单硼蓝光母核（`BCz-BN`、`t-DABNA`）中，羰基桥主要**削弱外围芳胺的供电子共轭**、抑制外围基团弛豫并拉大光学带隙，从而带来 15–20 nm 蓝移与 5–6 nm 波长收窄（`carbonyl-shift-reversal` [^1][^7]）。而在多硼母核（`v-DABNAMe`、`B2`）中，羰基直接稳定多硼核心的 **LUMO**，使 LUMO 下移幅度显著超过 HOMO 下移幅度，光学带隙收缩，反而造成 35–52 nm 的大幅红移（`carbonyl-shift-reversal` [^2][^3][^7]；`zheng-2026-carbonyl-v-dabna` [^1][^7]）。
* **变量边界提示**：在 `v-DABNAMe → CO-v-DABNAMe` 中，引入两个桥连羰基时下方 N-苯基也同步换成了 N-Mes（`carbonyl-lock-green` [^1]），`CO-v-DABNAPh` 则将 Me 版的甲基换为苯基，因此该系列的光物理与器件变化不能仅归因于羰基单一变量。此外，作为其他体系旁证，`cheng-2024-h-bnco`（`BNCZ → h-BNCO-1`）与 `hu-2025-bno-carbonyl-rigidity`（`BNO → BNDO → BNTO`，甲苯 PL 从 477/20 nm → 489/36 nm 等）也体现了羰基接入方式与刚化程度对色移、线宽的强烈调控。

### 1.2 双硼母核非羰基锁定对照（`B2 → AcB2`）的光谱与器件变化

> **口径与结构诚信边界**：在当前授权通道中，`AcB2`（`WIKI-9C0CA71EE90AFD27F391`）处于 `structure_pending`（`has_smiles = 0`），`chen-2026-cob2.md` 及 `desk8.sqlite3` 未显式记载其桥连原子的具体化学名（如“饱和亚甲基桥 / -CMe₂- / 丙酮缩合桥”等字样均未出现在授权通道文本中）。以下仅严格报告 `desk8.sqlite3` 中已记录的 `B2 → AcB2` 实验对照数据：

* **稀甲苯光物理（10⁻⁵ M, 298 K）**（`chen-2026-cob2` [^2] 及 `record.extra` Table 1 摘录）：`B2 → AcB2` 使 λ_abs 从 433 nm 蓝移至 425 nm、λ_em 从 **455 nm 蓝移至 444 nm（−11 nm）**，FWHM 从 **31 nm（0.18 eV）显著收窄至 22 nm（0.13 eV）**，S₁ / T₁ 分别从 2.73 / 2.56 eV 抬升至 2.79 / 2.60 eV，E_g 从 **2.73 eV 增至 2.79 eV（+0.06 eV）**，HOMO / LUMO 分别从 **−5.09 / −2.36 eV** 变为 **−5.04 / −2.25 eV**（HOMO 上移 +0.05 eV，LUMO 上移 +0.11 eV）；然而单三重态能隙 **ΔE_ST 不降反升，由 0.17 eV 增至 0.19 eV（+0.02 eV）**。
* **直接器件（mCP / 2 wt%）**（`chen-2026-cob2` [^5]；`wiki:device8-b2-*`、`wiki:device8-acb2-*` 及 Table 2 摘录）：
  * `B2`：EL **464 nm / 39 nm（0.23 eV）**，CIE (0.15, 0.15)，L_max 2,797 cd/m²，CE 14.2 cd/A，PE 9.7 lm/W，EQE_max / EQE_1000 = **11.2% / 3.5%**（1,000 cd/m² 相对滚降 **68.8%**）。
  * `AcB2`：EL **454 nm / 29 nm（0.19 eV）**，CIE (0.14, 0.09)，L_max 5,282 cd/m²，CE 8.6 cd/A，PE 6.4 lm/W，EQE_max / EQE_1000 = **10.1% / 2.7%**（相对滚降 **73.3%**）。
* **对比含义**：与 `B2` 相比，`AcB2` 虽然在几何锁定后实现了约 10–11 nm 蓝移与 9–10 nm 谱宽收窄（EL 29 nm < 30 nm），但 ΔE_ST 反而扩大至 0.19 eV，器件峰值效率与高亮度效率均未改善甚至略降，与引入羰基后的 `COB2`（ΔE_ST 降至 **0.10 eV**，k_RISC 达 **1.7×10⁶ s⁻¹**，EQE_max / EQE_1000 跃升至 **37.3% / 27.6%**）形成鲜明对比。关于 `AcB2` 与 `B2` 在 `chen-2026-cob2` 同口径薄膜下的 k_r、k_RISC 与 τ_d 数值，**当前通道未记载该项**（注：跨文献汇编 `hagai-risc-extended` 中有 `B2` 的 `RISC 速率 = 41,000 s⁻¹` [`xlsx:实验性质:23378`]，但缺失介质条件，不可与 `chen-2026-cob2` 的 SF3-TRZ / 3 wt% 薄膜直接混比）。

### 1.3 前线轨道（HOMO/LUMO）、ΔE_ST、动力学速率与高阶三重态 SOC 通道定量对比

| 化合物（口径） | HOMO / LUMO (eV) | ΔE_ST | PLQY (%) | τ_p (ns) / τ_d (μs) | k_r (10⁷ s⁻¹) | k_ISC (10⁷ s⁻¹) / k_nr (10⁶ s⁻¹) | k_RISC (s⁻¹) | 计算 SOC (cm⁻¹) | 来源 |
| --- | --- | --- | ---: | --- | ---: | --- | --- | --- | --- |
| `BCz-BN`（1 wt% PhCzBCz, 298 K, N₂） | 当前通道未记载 | **0.16 eV**† | 91 | 6.8 / 100.4 | 10.2 | 3.8 / 7.7 | **1.4×10⁴** | 当前通道未记载 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-bczbn-co-*` |
| `CO-BCzBN`（同上） | 当前通道未记载 | **0.22 eV**†（↑） | 97 | 4.0 / 65.9 | **23.5**（2.30×） | 1.1 / 7.2 | **1.6×10⁴**（1.14×） | 当前通道未记载 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-cobczbn-*` |
| `t-DABNA`（同上） | 当前通道未记载 | **0.18 eV**† | 88 | 7.5 / 93.7 | 6.0 | 6.5 / 8.2 | **2.1×10⁴** | 当前通道未记载 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-tdabna-co-*` |
| `CO-DABNA`（同上） | 当前通道未记载 | **0.22 eV**†（↑） | 93 | 3.1 / 31.2 | **24.6**（4.10×） | 5.8 / 1.8 | **3.9×10⁴**（1.86×） | 当前通道未记载 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-codabna-*` |
| `v-DABNAMe`（1 wt% PhCzBCz, 298 K, N₂） | −5.07 / −2.44 | **26 meV**（计算 0.037 eV） | 92 | 4.6 / 5.4 | 16.1 | 4.3 / 14.0 | **2.3×10⁵** | S₁–T₁: **0.028**；S₁–T₃: **0.134** | `zheng-2026-carbonyl-v-dabna` [^1][^2][^6][^7]；`wiki:cvl-v-*` |
| `CO-v-DABNAMe`（1 wt% PhCzBCz） | −5.40（−0.33）/ −2.97（−0.53） | **14 meV**（↓；计算 0.031 eV） | 98 | 6.3 / 4.5 | **6.7**（0.42×） | 9.0 / 1.4 | **5.2×10⁵**（2.26×） | S₁–T₃: **0.456**（3.40×） | 同上；`wiki:cvl-co-me-*` |
| `CO-v-DABNAPh`（1 wt% PhCzBCz） | −5.44（−0.37）/ −3.03（−0.59） | **15 meV**（↓；计算 0.034 eV） | 99 | 6.0 / 4.7 | **6.1**（0.38×） | 10.5 / 0.6 | **5.8×10⁵**（2.52×） | S₁–T₁: **0.028**；S₁–T₃: **0.552**（4.12×） | 同上；`wiki:cvl-co-ph-*` |
| 同上 3 者换 1 wt% DMIC-TRZ 膜 | 同上 | 同上 | 92 / 99 / 99 | 未单列 | 未单列 | 未单列 | **5.6 / 8.4 / 9.1 ×10⁵** | 同上 | `zheng-2026-carbonyl-v-dabna` [^6]；`wiki:cvl-*-dmic-krisc` |
| `B2` / `AcB2` / `COB2` | `B2`: −5.09 / −2.36；`AcB2`: −5.04 / −2.25；`COB2`: 当前通道摘录截断未载全 | **0.17 → 0.19 → 0.10 eV**（`COB2` ↓） | `COB2`: **97**（SF3-TRZ / 3 wt%） | `COB2`: τ_d = **0.8 μs**（其余未单列） | 当前通道未记载 | 当前通道未记载 | `COB2`: **1.7×10⁶**（SF3-TRZ / 3 wt%） | 文中关联 **T₂ 通道**，具体 cm⁻¹ 值未记载 | `chen-2026-cob2` [^1][^3]；`wiki:device8-cob2-film-*` 及 Table 1 摘录 |

* † **摘录口径校验说明**：`zheng-2025-co-bczbn-dabna` 与 `zheng-2026-carbonyl-v-dabna` 中部分 `k_r`、`k_ISC`、`k_nr`、`τ_p`、`τ_d` 与单硼 `ΔE_ST` 数值取自 `desk8.sqlite3` 中 `record.extra` 保留的原文 Table 1 数值串摘录，因摘录截断了部分列标题文字，这里按单重态总衰减速率守恒 $1/\tau_p \approx k_r + k_{nr} + k_{\mathrm{ISC}}$ 逐一核对确认数量级与列序自洽（例：`BCz-BN` $10.2+0.77+3.8=14.77\times10^7\ \mathrm{s}^{-1}$ vs $1/6.8\ \mathrm{ns}=14.71\times10^7\ \mathrm{s}^{-1}$；`CO-BCzBN` $23.5+0.72+1.1=25.32\times10^7$ vs $1/4.0\ \mathrm{ns}=25.00\times10^7$；`CO-v-DABNAMe` $6.7+0.14+9.0=15.84\times10^7$ vs $1/6.3\ \mathrm{ns}=15.87\times10^7$；`CO-v-DABNAPh` $6.1+0.06+10.5=16.66\times10^7$ vs $1/6.0\ \mathrm{ns}=16.67\times10^7$）。`CO-v-DABNAMe` 的 HOMO 由无水二氯甲烷 CV 测得，LUMO 由吸收起始光学能隙推得；ΔE_ST（26/14/15 meV）为 77 K 荧光与磷光起始能之差（`zheng-2026-carbonyl-v-dabna` [^1][^2]）。
* **高阶三重态 SOC 通道的决定性差异**：
  * 在 `CO-v-DABNAMe / CO-v-DABNAPh` 中，**S₁–T₁ SOC 完全未变**（`CO-v-DABNAPh` 与 `v-DABNAMe` 同为 0.028 cm⁻¹），真正剧烈放大的是 **S₁–T₃ SOC（0.134 → 0.456 / 0.552 cm⁻¹，增幅 3.4–4.1 倍）**；结合羰基氧附近差分密度及较小的计算 T₂–T₁ 能隙，作者提出部分 n–π* 混合与高阶三重态参与共同加速 RISC（`zheng-2026-carbonyl-v-dabna` [^7]；S₁–T₂ 的精确 SOC 数值当前通道未记载）。
  * 在 `COB2` 中，正文同样结合计算将其 `1.7×10⁶ s⁻¹` 的高速 k_RISC 归因于 **T₂ 通道**与增强的自旋轨道耦合（`chen-2026-cob2` [^1]）。
  * 旁证：`cheng-2024-h-bnco` 中 `h-BNCO-1`（k_RISC = 1.79×10⁵ s⁻¹）亦联系 **T₂→S₁** 通道；`hu-2025-bno-carbonyl-rigidity` 中 `BNO → BNDO → BNTO` 的 SCS-CC2 计算 S₁–T₂ SOC 为 0.059 → **1.161** → 0.195 cm⁻¹、S₁–T₁ SOC 为 0.066 → 0.372 → **0.896 cm⁻¹**。
  * 反观单硼 `p-tBu-DABNA → p-tBu-DABNA-CO → p-tBu-DABNA-CO-TBP`（`matsumuro-2026-acylation` [^1]），尽管计算 **S₁–T₁ SOC** 放大近十倍（0.046 → 0.367 → **0.434 cm⁻¹**），仍需 `m4TCzPhBN` 敏化层辅助实现深蓝超荧光器件（见第二节）。

### 1.4 敏化依赖反转：直接 OLED vs 超荧光（HF）器件定量对比

* **单硼羰基化分子——高 `k_r` 难抵 `ΔE_ST` 扩大与 `k_RISC` 迟缓，必须依赖敏化层**（`zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-cobczbn-*`、`wiki:deepblue8-codabna-*`）：

| 发射体 / 器件架构 | 发光层配方 | EL 峰 / FWHM (nm) | CIE (x, y) | EQE_max / 100 / 1,000 cd/m² (%) | 1,000 cd/m² 相对滚降 |
| --- | --- | --- | --- | --- | ---: |
| `CO-BCzBN` 直接 | 单主体 / 1 wt% | 466 / 23 | (0.125, 0.105) | **35.1 / 18.0 / 7.0** | **80.1%** |
| `CO-BCzBN` 超荧光 (HF) | PhCzBCz / 35 wt% `4TCzBN` / 1 wt% | 465 / 27 | (0.133, 0.141) | **37.9 / 35.0 / 26.7** | **29.6%** |
| `CO-DABNA` 直接 | 单主体 / 3 wt% | 449 / 21 | (0.144, 0.064) | **8.3 / 2.0 / —**（原表破折号） | 当前口径无法计算 |
| `CO-DABNA` 超荧光 (HF) | PhCzBCz / 15 wt% `3Cz2BN` / 3 wt% | 449 / 22 | (0.146, 0.078) | **22.8 / 14.5 / 9.3** | **59.2%** |

  * **物理逻辑**：`CO-BCzBN` 与 `CO-DABNA` 引入羰基后虽然把辐射速率 $k_r$ 推高至 `23.5×10⁷` / `24.6×10⁷ s⁻¹`、PLQY 升至 97% / 93%，但 **ΔE_ST 反而从 0.16 / 0.18 eV 扩大到 0.22 eV**，致使 **k_RISC 仍滞留在 1.6×10⁴ / 3.9×10⁴ s⁻¹、延迟寿命 τ_d 长达 65.9 / 31.2 μs**。无敏化直接器件在高亮度下发生严重三重态积聚与湮灭，`CO-BCzBN` 的 EQE 从峰值 35.1% 骤降至 1,000 cd/m² 的 7.0%。改用 `4TCzBN` 或 `3Cz2BN` 敏化层承担快速 RISC 与能量传递后，1,000 cd/m² EQE 大幅提升（`CO-BCzBN` +19.7 个百分点至 26.7%），代价是 EL 半峰宽由 23 nm 略展宽至 27 nm。

* **多硼羰基化分子——二元无敏化直接器件即可实现高效率与极低滚降**（`zheng-2026-carbonyl-v-dabna` [^3][^6][^8]；`chen-2026-cob2` [^5][^6]）：

| 发射体 / 器件架构 | 发光层配方（主体 / 掺量） | EL 峰 / FWHM (nm) | CIE (x, y) | EQE_max / 1,000 cd/m² (%) | 相对滚降 | 另制寿命器件（1,000 cd/m² 实测，独立构型！） |
| --- | --- | --- | --- | --- | ---: | --- |
| `v-DABNAMe` 二元直接 | DMIC-TRZ / 1 wt%（30 nm） | 476 / 25 | (0.12, 0.28) | 27.0 / 21.6 | 20.0% | LT50 = **19 h**（EQE 17.1% / 13.5%） |
| `CO-v-DABNAMe` 二元直接 | DMIC-TRZ / 1 wt%（30 nm） | **516 / 26** | (0.18, 0.72) | **35.3 / 34.1**（CE 123.0 cd/A, PE 111.4 lm/W @1k） | **3.4%** | LT50 = **80 h**（EQE 27.6% / 25.8%） |
| `CO-v-DABNAPh` 二元直接 | DMIC-TRZ / 1 wt%（30 nm） | **520 / 26** | (0.19, 0.73) | **36.2 / 34.8**（CE 125.5 cd/A, PE 119.0 lm/W @1k） | **3.9%** | LT50 = **94 h**（EQE 29.6% / 28.0%） |
| `COB2` 直接 | SF3-TRZ / 3 wt% | **532 / 47**（0.19 eV） | (0.31, 0.65) | **37.3 / 27.6**（CE 147.9 cd/A, PE 140.1 lm/W） | **26.0%** | 另制敏化器件 LT95 ≈ **214 h**（Fig. S38） |

  * **物理逻辑**：多硼羰基化同时压小 **ΔE_ST（14–15 meV 或 0.10 eV）** 并打开 **T₃ / T₂ 高阶三重态 SOC 通道**，将 **k_RISC** 推升至 `5.2–5.8×10⁵ s⁻¹`（PhCzBCz）、`8.4–9.1×10⁵ s⁻¹`（DMIC-TRZ，高于对照 `5.6×10⁵ s⁻¹`）乃至 `1.7×10⁶ s⁻¹`（SF3-TRZ，`τ_d = 0.8 μs`），叠加近 100% PLQY（97%–99%）、更快 $k_{\mathrm{ISC}}$（9.0–10.5×10⁷ s⁻¹）与 **83%–85%** 的水平发射偶极比例（`CO-v-DABNAMe/Ph`；DMIC-TRZ→发射体计算光谱重叠 FRET 效率 61.6% / 67.4% / 68.1%），从而无需额外 TADF 敏化剂即可在二元直接器件中高效循环三重态并将滚降压低至 3.4%–3.9%（`CO-v-DABNA` 系列）。
  * **口径边界提醒**：① `zheng-2026-carbonyl-v-dabna` 的 LT50（19/80/94 h）与 `chen-2026-cob2` 的 LT95（≈214 h）均来自**另制寿命器件**（前者主文未完整列出主体、掺量及层序，后者为敏化架构），不可与效率器件的最高 EQE 拼为同一条器件记录；② 跨论文比较 `PhCzBCz`、`DMIC-TRZ`、`SF3-TRZ` 与 `mCP` 器件时，主体与掺量（1 / 2 / 3 wt%）各不相同，不可脱离各自对照直接横排（`carbonyl-shift-reversal`）；③ `CO-v-DABNAMe` 相对 `v-DABNAMe` 在 1 wt% DMIC-TRZ 薄膜中 PL FWHM 展宽 6 nm（20 → 26 nm），但直接器件 EL FWHM 仅增 1 nm（25 → 26 nm），PL 展宽并未等幅传递到 EL（`carbonyl-lock-green` [^2][^3]）。

### 1.5 多硼羰基化分子的能量尺度（eV）带宽与溶剂致变色行为

* **能量尺度（eV）带宽呈现两类不同情况，须严格按实测 eV 区分**（依据 $\Delta E \approx (hc/\lambda^2)\Delta\lambda$，大幅红移本身会放大相同能量宽度对应的 nm 宽度）：
  1. **表观 nm 展宽、本征 eV 反而变窄（`B2 → COB2`）**：甲苯 PL 从 `B2` 的 **31 nm / 0.18 eV** 变为 `COB2` 的 **35 nm / 0.16 eV**（波长 +4 nm，能量 **−0.02 eV**）；器件 EL 从 `B2`（mCP / 2 wt%）的 **39 nm / 0.23 eV** 变为 `COB2`（SF3-TRZ / 3 wt%）的 **47 nm / 0.19 eV**（波长 +8 nm，能量反而 **−0.04 eV**）（`chen-2026-cob2` Table 1–2 摘录）。这说明 `COB2` 的波长半峰宽增加主要源自 52–68 nm 红移导致的 $\lambda^2$ 尺度换算效应，其本征能量带宽并未展宽。
  2. **表观 nm 展宽且本征 eV 也真实增大（`v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`）**：`zheng-2026-carbonyl-v-dabna` Figure 3 直接标注的稀甲苯能量带宽由 `v-DABNAMe` 的 **0.083 eV**（15 nm）增至 **`CO-v-DABNAMe` 的 0.103 eV（+0.020 eV，+24%）** 与 **`CO-v-DABNAPh` 的 0.099 eV（+0.016 eV，+19%）**（`wiki:cvl-v-fig3-fw-ev`、`wiki:cvl-co-me-fig3-fw-ev`、`wiki:cvl-co-ph-fig3-fw-ev`）。即除红移换算外，羰基引入后的部分 n–π* 混合及振电子耦合亦带来了可观的本征能量展宽。
  * *(补充边界：单硼 `BCz-BN → CO-BCzBN` 与 `t-DABNA → CO-DABNA` 的 eV 带宽当前通道未直接记载，仅按 $1239.84/(\lambda - \Delta\lambda/2) - 1239.84/(\lambda + \Delta\lambda/2)$ 近似折算分别约 0.117 → 0.093 eV 和 0.135 → 0.113 eV，属于换算参考而非原文实测值。)*
* **溶剂致变色行为（solvatochromism）**：
  * **明确数据边界**：经检索 `desk8.sqlite3` 全部 `record.conditions` 以及 `solvent-shift.md`、`zheng-2026-carbonyl-v-dabna.md`、`chen-2026-cob2.md`、`zheng-2025-co-bczbn-dabna.md`，**当前通道未记载上述单硼/多硼羰基化分子在多极性溶剂系列（如正己烷、环己烷、DCM、THF、乙腈等）中的溶剂致变色位移值或偶极矩拟合结果**。
  * 可核实的仅有**稀甲苯 → 固态极性主体薄膜 / EL 的介质位移对照**：`v-DABNAMe` / `CO-v-DABNAMe` / `CO-v-DABNAPh` 从稀甲苯 → 1 wt% PhCzBCz → 1 wt% DMIC-TRZ 的发射峰依次为 `468 → 474 → 475 nm`（**+7 nm**）、`503 → 515 → 516 nm`（**+13 nm**）、`508 → 519 → 520 nm`（**+12 nm**）（`zheng-2026-carbonyl-v-dabna` [^2][^6]）；`B2` / `AcB2` / `COB2` 从稀甲苯 PL → 直接器件 EL 分别为 `455 → 464 nm`（**+9 nm**）、`444 → 454 nm`（**+10 nm**）、`507 → 532 nm`（**+25 nm**）（`chen-2026-cob2` [^2][^5]）。多硼羰基化产物在更极性环境/更高掺量（尤其 `COB2` 在 3 wt% SF3-TRZ 中）下呈现更显著的固态红移倾向，但严格的“多溶剂致变色定量斜率”当前通道未记载该项。

---

## 二、硼氧核对硼氮核的谱宽分叉与 <30 nm 深蓝窄带拓扑条件

### 2.1 控制变量对照（相同外围强给体、同波长 478 nm）：BO 核 vs BN 核

当前知识库中最干净的控制变量对照来自 `yang-preprint-bo-bn-sac-core`（**版本边界**：SSRN 7070492 预印本，未经同行评审，且**无 OLED 器件数据**，另测的氟离子滴定检测限 1.49×10⁻⁷ / 4.39×10⁻⁸ M 不可混淆为电致发光性能）与专题 `obn-obo-acylation-packing-blue` [^5][^6]。该研究将完全相同的强给体螺环吖啶（SAC）分别连接到 BO 与 BN 受体核心：

| 指标（室温甲苯 / 估算动力学） | `BO-SAC`（BO 核） | `BN-SAC`（BN 核） | 差异倍数 / 机理含义 | 来源 |
| --- | ---: | ---: | --- | --- |
| λ_abs / λ_em (nm) | **377 / 478** | **464 / 478** | **同为 478 nm**，但斯托克斯位移为 **101 nm vs 14 nm**（7.2×） | `yang-preprint-bo-bn-sac-core` [^4] Table 1 摘录 |
| PL FWHM (nm) | **53** | **20** | **2.65×**（超过两倍展宽！） | `wiki:yang-preprint-bo-sac-fwhm`、`wiki:yang-preprint-bn-sac-fwhm` |
| ΔE_ST (eV，77 K 起始边估算) | **0.58** | **0.08** | **7.25×** | `yang-preprint-bo-bn-sac-core` [^4] Table 1 摘录 |
| PLQY (%) | 59 | 68 | `BO-SAC` 偏低 | Table 1 摘录 |
| τ_p (ns) / τ_d (μs) | 2.87 / 2.03 | 2.52 / 1.02 | `BO-SAC` 延迟寿命翻倍 | Table 1 摘录 |
| 推导 k_RISC (s⁻¹) | **0.18×10⁷**（1.8×10⁶） | **1.96×10⁷** | `BN-SAC` 快 **10.9×** | `wiki:yang-preprint-bo-sac-krisc`、`wiki:yang-preprint-bn-sac-krisc` |

* **物理本质**：用强电负性氧桥替换芳胺氮桥后，核心内部的交替共振给受能力被削弱，导致硼氧单元相对于外围强给体（SAC）呈现出更强的受体拉电子属性，激发态由短程局域电荷转移（SRCT / MR，对应 `BN-SAC` 仅 14 nm 的斯托克斯位移和 20 nm 窄带）滑向**长程电荷转移（LRCT，对应 `BO-SAC` 高达 101 nm 的斯托克斯位移、53 nm 宽谱和 0.58 eV 大能隙）**（`yang-preprint-bo-bn-sac-core` [^2][^4]；`obn-obo-acylation-packing-blue` [^5]）。*(补充旁证：跨骨架的 `he-2024-tic-bo` 中 `TIC-BO` vs `TIC-BNO` 同样呈现类似趋势：`TIC-BO` 甲苯 424/40 nm、ΔE_ST 0.26 eV、PLQY 42.0%、CzSi/4 wt% 膜 433/45 nm、k_RISC `1.1×10⁴ s⁻¹`、EL 428/43 nm、EQE_max 20.50%；`TIC-BNO` 甲苯 463/27 nm、ΔE_ST 0.19 eV、PLQY 73.5%、mCPBC/3 wt% 膜 478/41 nm、k_RISC `2.46×10⁵ s⁻¹`、EL 476/38 nm、EQE_max 34.58%——但须注意二者骨架、薄膜主体及掺量均不同。)*

### 2.2 固态掺杂器件中的硼氧 / 氧硼氮展宽与堆积效应

进入固态掺杂膜与 OLED 器件后，氧桥或 O–B–N 分子除了本征 LRCT 展宽外，还极易因固态极化与分子间电荷转移堆积出现 >40–55 nm 的大幅展宽（`obn-obo-acylation-packing-blue` [^2][^3][^7][^8]）：

1. **不对称 O–B–N 与延伸双硼 `ODBN`**（`jin-2023-odbn` [^1][^3]；`wiki:jin-odbn-*`、`xlsx:实验性质:1758–1761, 1798–1807`）：
   * 对称 `NBN`：甲苯 440/29 nm，PLQY 90%，ΔE_ST **120 meV** → DBFDPO 直接器件 EL **452 / 40 nm**，EQE_max **23.02%**。
   * 单硼 `OBN`：甲苯 425/30 nm，PLQY 85%，ΔE_ST **200 meV**（较 `NBN` 大 80 meV）→ EL **437 / 44 nm**，EQE_max 跌至 **15.7%**。
   * 延伸 `ODBN`（O–B–N–B–N）：稀甲苯保持 **429 / 26 nm** 窄带紫蓝光（PLQY 93%，ΔE_ST **190 meV / 0.19 eV**，计算 S₁–T₂ SOC 达 **0.78 cm⁻¹**），但在 **10 wt% DBFDPO** 直接器件中剧烈红移展宽至 **446 / 54 nm（展宽 +28 nm，逾溶液两倍！）**，CIE (0.15, 0.10)，EQE_max 提升至 **24.15%**。
2. **高掺杂氧桥硼受体 `3TBO / 5TBO`**（`meng-2022-3tbo-5tbo` [^1][^2][^5]；`wiki:device8-3tbo-*`、`wiki:device8-5tbo-*`）：
   * `3TBO`：甲苯 462/39 nm → 30 wt% mCBP 膜 476/47 nm（PLQY 78.4%，k_RISC `9.03×10⁴ s⁻¹`）→ 30 wt% PPT 直接器件（PPF 邻接层）EL **484 / 47 nm**，EQE_max / 1,000 = **17.3% / 10.3%**。
   * `5TBO`：甲苯 457/44 nm → 30 wt% mCBP 膜 466/43 nm（PLQY 96.7%，k_RISC `5.89×10⁴ s⁻¹`）→ 30 wt% PPT 直接器件 EL **484 / 57 nm**，EQE_max / 1,000 = **26.2% / 16.7%**。
3. **氧桥堆积异构体 `BO-o/m/pMeCz`**（`liu-2025-bo-mecz-packing` [^3]；`wiki:liu-2025-bo-mecz-packing-eqe-*`、`xlsx:实验性质:763–764, 769–772`）：
   * 甲苯 PL：`BO-oMeCz` 403/23 nm、`BO-mMeCz` 399/25 nm、`BO-pMeCz` 410/36 nm。
   * 器件（Table 2）：对位异构体 `BO-pMeCz` 依托晶体堆积与分子间 CT 取得 **31.75%** 峰值 EQE，但 EL 已展宽至 **435 / 45 nm**（CIE (0.170, 0.088)）；邻/间位异构体 EQE_max 仅 **16.36% / 16.03%**（邻/间位 EL 峰位与 FWHM 当前通道未记载）。

### 2.3 将含氧/羰基深蓝 EL 半峰宽锁定在 <30 nm 并兼顾高效率的拓扑准则与代表性策略

综合 `obn-obo-acylation-packing-blue` 与多篇对照实验，引入氧桥或羰基的同时将深蓝 EL 锁死在 **<30 nm**，分子拓扑必须遵循三条核心准则：
1. **规避“氧核/羰基核 + 独立扭曲外围强给体”的 D–A 构型**，防止激发态滑向 LRCT 或产生大的斯托克斯位移与固态极化展宽；
2. **以共价并环/协同共振方式将氧杂单元或羰基直接嵌入刚性 BN / 多硼 MR 核心**，在守住短程局域共振（SRCT）的同时利用羰基/氧原子放大 SOC、抑制非辐射弛豫或提升水平偶极取向；
3. **配套低掺量（如 1 wt%）与高三线态/低极性匹配主体**（或在单硼羰基体中引入低展宽敏化剂），阻断固态聚集与分子间 CT 展宽。

以下列举 **三类已获定量器件验证的代表性分子策略**（另附单硼羰基蓝光边界对照）：

| 策略类别 | 代表分子 / 体系 | 拓扑与机理亮点 | 发光层与器件类型 | EL 峰 / FWHM (nm) | CIE (x, y) | EQE_max / 1,000 cd/m² (%) 与寿命 | 来源 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **策略一：DABNA 后期区域选择性酰化并环** | `p-tBu-DABNA-CO-TBP` | 在刚性 MR 核上构建锁死羰基稠环；计算 S₁–T₁ SOC 由 0.046 → 0.367 → **0.434 cm⁻¹**（近 10×）；1 wt% PhCzBCz 膜 PL **454 / 22 nm** | PPF 主体 + `m4TCzPhBN` 敏化（HF） | **451 / 29** | 当前通道未记载 | **27.9% / 11.6%**（100 cd/m² 为 19.6%） | `matsumuro-2026-acylation` [^1]；`wiki:matsumuro-acylated-*` |
| **策略二：BN 核与 BOCz 共价桥连协同共振** | `BNA-BOCz`（深蓝） | 将 BN 核与含氧硼氧咔唑共价融合为协同共振体系；1 wt% SiTrzCz2 膜 τ_p 7.3 ns、Φ_p 58%、τ_d 10.2 μs、Φ_d 40.4%、k_r 2.1×10⁷ s⁻¹、k_RISC 1.7×10⁵ s⁻¹ | 直接 / 超荧光（HF） | **455 / 23**（直接）；**454 / 27**（HF） | (0.15, 0.08)（直接） | **36.9%**（直接）/ **40.7%**（HF）；L_max 20,560 cd/m²（1k EQE 未记载） | `he-2026-bridged-bocz` [^1]；`wiki:he-2026-bridged-bocz-3/4`、`xlsx:实验性质:24322–24329` |
| 同上（天蓝对照） | `BNCz-BOCz`（**偏天蓝**†） | 同上协同共振；1 wt% SiTrzCz2 膜 τ_p 5.1 ns、Φ_p 95.4%、τ_d 38.2 μs、Φ_d 4.3%、k_r 3.8×10⁷ s⁻¹、k_RISC 0.5×10⁵ s⁻¹ | 直接 / 超荧光（HF） | **478 / 23**（直接）；FWHM **27**（HF） | (0.10, 0.21)（直接） | **40.2%**（直接）/ **42.6%**（HF）；L_max 45,910 cd/m²（1k EQE 未记载） | `he-2026-bridged-bocz` [^1]；`wiki:he-2026-bridged-bocz-1/2`、`xlsx:实验性质:24314–24321` |
| **策略三：多硼核定点氧引入 / 螺旋 DOB2 扩展** | `ν-DABNA-O-Me` | 在 `ν-DABNA` 引入氧限制 HOMO 共轭实现蓝移；低掺量抑制堆积 | DOBNA-Tol / 1 wt% | **465 / 23** | 当前通道未记载 | **29.5% / 26.9%**（滚降 8.8%）；100 cd/m² 实测 **LT50 = 314 h** | `tanaka-2021-dabna-ome` [^1][^3]；`wiki:tanaka-ome-*` |
| 同上 | `DOB2-DABNA-A` | 螺旋扩展含氧 DOB2 骨架；PL FWHM 27 nm，超小 ΔE_ST **0.0036 eV**（`xlsx:实验性质:1306`） | DOBNA-Tol / 1 wt% | **452 / 24** | **(0.145, 0.049)** | **24.1% / 21.6%**（滚降 10.4%）；100 cd/m² 实测 **LT50 = 52 h** | `ochi-2024-dob2` [^1][^3]；`wiki:dob2-a-*` |

* † **跨条校核提示**：专题汇总页 `obn-obo-acylation-packing-blue` 文内曾将 `BNCz-BOCz` 与 `BNA-BOCz` 笼统概括为“在 ~455 nm 处以 23 nm 窄带实现 40.2% 与 36.9%”，而检索台 `record.extra` 收录的 `he-2026-bridged-bocz` 原表 Table 2 摘录明确区分：**`BNCz-BOCz` 为 478 nm / 23 nm（CIE (0.10, 0.21)，偏天蓝），`BNA-BOCz` 为 455 nm / 23 nm（CIE (0.15, 0.08)，深蓝）**。此外，前文所述单硼羰基体 `CO-BCzBN`（直接 466/23 nm、HF 465/27 nm，37.9%/26.7%）与 `CO-DABNA`（直接 449/21 nm、HF 449/22 nm，22.8%/9.3%）同样印证了“羰基刚性并环于单硼 MR 核”可锁死 <30 nm 窄带，只是高亮度运行必须依赖超荧光敏化来弥补 `k_RISC` 不足（`zheng-2025-co-bczbn-dabna` [^3]）。

---

### 三、当前通道未记载项汇总（严格边界声明）
1. `zheng-2025-co-bczbn-dabna`：`BCz-BN / CO-BCzBN / t-DABNA / CO-DABNA` 的 HOMO/LUMO 实验或计算值、计算 SOC（S₁–T₁/T₂/T₃）、实测 eV 单位半峰宽及多溶剂致变色数据。
2. `zheng-2026-carbonyl-v-dabna`：S₁–T₂ 精确 SOC 数值、DMIC-TRZ 薄膜的 $k_r / \tau_p / \tau_d$ 分项、另制寿命器件（Fig. S42）的主体/掺量/层序，以及多溶剂致变色系列数据。
3. `chen-2026-cob2`：`AcB2` 的确切化学结构/桥连原子名称（当前状态 `structure_pending`）、`B2` 与 `AcB2` 的同口径薄膜 $k_r / k_{\mathrm{RISC}} / \tau_d$、`COB2` 的完整 HOMO/LUMO 数值（摘录截断于 `E_g 2.4...`）、T₂ 通道精确 SOC (cm⁻¹) 数值及多溶剂致变色数据。
4. `he-2026-bridged-bocz` 与 `liu-2025-bo-mecz-packing`：`BNCz-BOCz / BNA-BOCz` 的 1,000 cd/m² EQE 与超荧光配方细节，以及 `BO-oMeCz / BO-mMeCz` 的器件 EL 峰位与半峰宽。