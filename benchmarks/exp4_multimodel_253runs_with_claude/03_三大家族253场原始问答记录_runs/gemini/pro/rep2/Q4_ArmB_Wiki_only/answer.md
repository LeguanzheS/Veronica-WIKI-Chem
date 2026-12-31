以下回答严格基于 **Arm B 授权数据源**（`<WIKI_ROOT>/page/*.md` 与只读检索台数据库 `desk8.sqlite3`）检索核实的证据整理，按问题分小节系统阐述；凡当前通道未收录或摘录截断的底层细分参数，均明确标注“当前通道未记载该项”或“待核原表表头”，不作猜测或补值。

---

## 总览结论

“羰基并环平面化锁定”与“氧桥替换芳胺氮桥（硼氧/氧硼氮核）”均不能被视为单一方向的蓝移或窄化标签。跨文献配对数据表明：
1. **羰基并环的方向反转**取决于羰基接入位置及母核电子结构：在单硼蓝光母核（`BCz-BN`、`t-DABNA`）上并入羰基锁，稀甲苯 PL 峰蓝移 **15–20 nm**、FWHM 收窄 **5–6 nm**，但 $\Delta E_{\mathrm{ST}}$ 反而扩大至 `0.22 eV`、$k_{\mathrm{RISC}}$ 滞留在 `10⁴ s⁻¹` 量级，导致无敏化直接 OLED 高亮度效率严重滚降，必须依赖 TADF 敏化层；在多硼母核（`v-DABNAMe`、`B2`）上并入羰基锁，则因 LUMO 稳定下移幅度远大于 HOMO、带隙净收窄，使稀甲苯 PL 峰大幅红移 **35–52 nm**、$\Delta E_{\mathrm{ST}}$ 显著下降并打通高阶三重态（`T₂`/`T₃`）SOC 通道，将 $k_{\mathrm{RISC}}$ 推高至 `10⁵–10⁶ s⁻¹` 量级，从而在**无敏化二元直接器件**中同时实现高效率与极低滚降。此外，由于 $E=hc/\lambda$ 的非线性换算，多硼羰基化产物虽然波长带宽（nm）增大，其能量尺度带宽（eV）增幅远小于 nm 增幅，甚至**不增反降**。
2. **硼氧（BO）/氧硼氮（O–B–N）与硼氮（BN）的谱宽及动力学分叉**源于氧桥/弱受体是否诱发长程电荷转移（LRCT）以及固态极化与分子间堆积展宽：在相同外围强给体（`SAC`）且甲苯发射峰完全重合于 `478 nm` 的控制变量对照中，BO 核心半峰宽达 BN 核心的 **2.65 倍**（`53 nm` 对 `20 nm`）、$\Delta E_{\mathrm{ST}}$ 相差 **7.25 倍**（`0.58` 对 `0.08 eV`）、估算 $k_{\mathrm{RISC}}$ 慢逾一个数量级。要在引入氧或羰基的同时将深蓝 EL FWHM 严格锁定在 **`<30 nm`** 并兼顾高效率，拓扑上必须抑制独立扭曲给体与弱氧受体间的 LRCT 和固态堆积，将 O/C=O 嵌入刚性全稠合 MR 共轭网格或配合位阻屏蔽、共价协同共振及低极性主体匹配。

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1.1 同组稀甲苯口径下的反向波长位移与对照体系

| 配对体系（母体 → 产物） | 核类型 | 稀甲苯吸收/PL 峰/FWHM（nm） | PL 峰位位移（nm） | FWHM 变化（nm / eV） | 测量条件与出处（Wiki `slug` + 脚注 / `record_id`） |
|---|---|---:|---:|---:|---|
| `BCz-BN` → `CO-BCzBN` | 单硼 | `467/482/22` → `453/462/16` | **−20**（蓝移） | `−6 nm`（eV 当前通道未载） | 甲苯 `10⁻⁵ mol/L`，298 K；`zheng-2025-co-bczbn-dabna` [^1]，`carbonyl-shift-reversal` [^1]；`wiki:deepblue8-bczbn-co-tol-pl`, `wiki:deepblue8-cobczbn-tol-pl`, `wiki:deepblue8-cobczbn-tol-plwidth` 及 Table 1 摘录 |
| `t-DABNA` → `CO-DABNA` | 单硼 | `444/460/23` → `436/445/18` | **−15**（蓝移） | `−5 nm`（eV 当前通道未载） | 同上；`zheng-2025-co-bczbn-dabna` [^1]，`carbonyl-shift-reversal` [^1]；`wiki:deepblue8-tdabna-co-tol-pl`, `wiki:deepblue8-codabna-tol-pl`, `wiki:deepblue8-codabna-tol-plwidth` |
| `v-DABNAMe` → `CO-v-DABNAMe` | 多硼 | `460/468/15` → `493/503/21` | **+35**（红移） | `+6 nm` / `0.083 → 0.103 eV` | 甲苯 `1.0×10⁻⁵ M`，298 K；MOMAP 模拟 `455/16 → 496/21 nm`；`zheng-2026-carbonyl-v-dabna` [^2][^6][^7]，`carbonyl-shift-reversal` [^2]；`wiki:cvl-v-sol-pl`, `wiki:cvl-co-me-sol-pl`, `wiki:cvl-v-fig3-fw-ev`, `wiki:cvl-co-me-fig3-fw-ev` |
| `v-DABNAMe` → `CO-v-DABNAPh` | 多硼 | `460/468/15` → `498/508/21` | **+40**（红移） | `+6 nm` / `0.083 → 0.099 eV` | 同上；MOMAP 模拟 `455/16 → 506/21 nm`；`zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；`wiki:cvl-co-ph-sol-pl`, `wiki:cvl-co-ph-fig3-fw-ev` |
| `B2` → `COB2` | 双硼/多硼 | `433/455/31` → `482/507/35` | **+52**（红移） | `+4 nm` / **`0.18 → 0.16 eV`** | 甲苯 `10⁻⁵ M`，298 K；`chen-2026-cob2` [^2]，`carbonyl-shift-reversal` [^3]；`wiki:device8-b2-tol-pl`, `wiki:device8-cob2-tol-pl` 及 Table 1 摘录 |
| `B2` → `AcB2`（平面化蓝移对照，**结构待核**） | 双硼/多硼 | `433/455/31` → `425/444/22` | **−11**（蓝移） | `−9 nm` / `0.18 → 0.13 eV` | 甲苯 `10⁻⁵ M`，298 K；`chen-2026-cob2` [^2]；`wiki:device8-acb2-tol-pl`, `wiki:device8-acb2-tol-plwidth` 及 Table 1 摘录 |

**口径与单变量边界提示**：
- 在 `v-DABNAMe → CO-v-DABNAMe` 中，引入两个桥连羰基的同时，下方 N-苯基也更换为 N-Mes，不能把所有性能变动单纯归于羰基单一变量（`carbonyl-lock-green` [^1][^2]；`zheng-2026-carbonyl-v-dabna` [^1]）。单晶显示 `CO-v-DABNAMe` 分子间 $\pi\text{–}\pi$ 距离为 `3.35–4.12 Å`，对照 `v-DABNAMe` 为 `3.90–4.24 Å`（`zheng-2026-carbonyl-v-dabna` [^5]）。
- 其他含羰基杂化对照可印证“并环位点决定谱宽与色移方向”：`yang-2024-tczbao` [^1] 中 `TCZBAC → TCZBAO` 稀甲苯 PL 从 `492 nm / 35 nm` 移至 `507 nm / 30 nm`（`+15 nm` 且收窄 `5 nm`）；而 `hu-2025-bno-carbonyl-rigidity` [^4][^6] 的逐步羰基刚化系列 `BNO → BNDO → BNTO`（单晶片段二面角 `84.6° → 32.3° → 5.8°`）稀甲苯 PL 依次为 `477/20 → 489/36 → 483/37 nm`（先显著红移展宽，再微幅蓝移），说明刚化同时若引入更强的 acridinone CT 特征及更硬振动模式（重组能升高），反而会展宽谱带。

### 1.2 仅用饱和亚甲基桥做单纯几何平面化对照时的光谱与动力学变化

- **诚实数据结构边界（Arm B 核查结果）**：在当前授权 Wiki 与 `desk8.sqlite3` 中，**未直接记载以“饱和亚甲基桥（`–CH₂–` / `–C(CH₃)₂–`）”命名的双硼母核平面化对照**。在 `chen-2026-cob2` 中，与 `B2` 和 `COB2` 并列的蓝移刚化对照分子代号为 **`AcB2`**，但其在 `desk8.sqlite3` 的 `entity` 表中处于 `structure_pending`（`has_smiles = 0`），且词条正文未明确披露 `AcB2` 桥基的具体化学名称，故本通道不能在未经核实的情况下断言 `AcB2` 是否即为饱和亚甲基/异丙叉桥分子。
- **已核实的 `B2 → AcB2` 对照数据**（`chen-2026-cob2` [^2][^5][^6] 及 `record.extra` Table 1/Table 2 摘录）：
  - **光谱与能级**：稀甲苯（`10⁻⁵ M`，298 K）吸收峰 `433 → 425 nm`（`−8 nm`）、PL 峰 `455 → 444 nm`（**蓝移 `−11 nm`**），FWHM 从 `31 nm / 0.18 eV` 大幅收窄至 **`22 nm / 0.13 eV`**；$S_1 / T_1 / \Delta E_{\mathrm{ST}}$ 从 `2.73 / 2.56 / 0.17 eV` 变为 **`2.79 / 2.60 / 0.19 eV`**（能隙微增 **`+0.02 eV`**）；$E_g$ 从 `2.73 → 2.79 eV`（`+0.06 eV`）；HOMO 从 `−5.09 → −5.04 eV`（上移 `0.05 eV`），LUMO 从 `−2.36 → −2.25 eV`（上移 **`0.11 eV`**，LUMO 上移幅度大于 HOMO 导致带隙略增、蓝移）。
  - **动力学**：`AcB2` 与 `B2` 的薄膜 PLQY、$\tau_p$、$\tau_d$、$k_r$、$k_{\mathrm{RISC}}$ 及 SOC 数值在**当前通道未记载该项**。
  - **直接器件对照**（同为 `mCP / 2 wt%` 直接器件）：`B2 → AcB2` 的 EL 峰从 `464 → 454 nm`（`−10 nm`），FWHM 从 `39 nm / 0.23 eV` 收窄至 `29 nm / 0.19 eV`，CIE 从 `(0.15, 0.15)` 移向更深蓝的 `(0.14, 0.09)`；但最大亮度虽由 `2,797 → 5,282 cd/m²` 提升，峰值/1,000 cd/m² EQE 却从 `11.2% / 3.5%` **略降至 `10.1% / 2.7%`**（`wiki:device8-b2-eqe`, `wiki:device8-b2-eqe1000`, `wiki:device8-acb2-eqe`, `wiki:device8-acb2-eqe1000` 及 Table 2 摘录）。
- **另一组纯几何平面化对照佐证**：`tetraboron-2026-core-planarisation` [^1][^3] 对照四硼分子 `BO-4B` 与核心平面化 `c-BO-4B` 时指出，两者瞬时荧光量子产率均保持 `33%`，平面化样品保留了窄带深蓝瞬时荧光，但**延迟荧光则显著减弱**（具体寿命与速率数值当前通道未记载）。这与 `B2 → AcB2` 中 $\Delta E_{\mathrm{ST}}$ 略升、`EQE` 小幅回落的方向一致：缺乏强电子受体拉低 LUMO 与强化 SOC 时，单纯几何刚化虽可蓝移窄化发射，却无助于、甚至不利于三重态上转换。

### 1.3 前线轨道移动幅度、$\Delta E_{\mathrm{ST}}$、$k_r$ 与 $k_{\mathrm{RISC}}$（含高阶 `T₂`/`T₃` SOC）的定量对比

#### (a) HOMO / LUMO 移动幅度与机理
- **单硼 `BCz-BN / t-DABNA` → `CO-BCzBN / CO-DABNA`**：机理总结指出，羰基接入位置主要削弱外围芳胺供电子共轭、抑制外围基团弛豫并拉大光学带隙（`carbonyl-shift-reversal` [^1]）。**数据缺口说明**：这两组单硼分子的具体实验/计算 HOMO、LUMO 绝对值及移动幅度（eV）**当前通道未记载该项**。
- **多硼 `v-DABNAMe` → `CO-v-DABNAMe / CO-v-DABNAPh`**（`zheng-2026-carbonyl-v-dabna` [^1]，无水二氯甲烷 CV 测 HOMO，结合吸收起始光学带隙推算 LUMO）：
  - **HOMO**：`−5.07 eV` → `−5.40 eV`（**−0.33 eV**）/ `−5.44 eV`（**−0.37 eV**）。
  - **LUMO**：`−2.44 eV` → `−2.97 eV`（**−0.53 eV**）/ `−3.03 eV`（**−0.59 eV**）。
  - 净效应：DFT 前线轨道仍保留 MR 交替局域分布，但羰基对 LUMO 的稳定作用（下降逾 `0.5 eV`）显著强于对 HOMO 的稳定作用（下降 `0.33–0.37 eV`），光学带隙净收窄约 `0.20–0.22 eV`，从而驱动 `35–40 nm` 大幅红移（`carbonyl-shift-reversal` [^7]）。
- **双硼 `B2` → `AcB2 / COB2`**（`chen-2026-cob2` 摘录）：`B2` 的 `HOMO / LUMO` 为 `−5.09 / −2.36 eV`（`Eg = 2.73 eV`），`AcB2` 上移至 `−5.04 / −2.25 eV`（`Eg = 2.79 eV`）；`COB2` 的 `S₁/T₁` 分别降至 `2.45 / 2.35 eV`，但其 `Eg / HOMO / LUMO` 数值在 `record.extra` 摘录处截断，**当前通道未完整记载该项**。

#### (b) $\Delta E_{\mathrm{ST}}$ 增减方向、激发态动力学与高阶三重态 SOC 通道

| 化合物 | $\Delta E_{\mathrm{ST}}$（测量口径） | 薄膜主体/掺量（298 K，N₂） | PLQY（%） | $\tau_p$ / $\tau_d$ | 原表摘录速率数值列（注*） | $k_{\mathrm{RISC}}$（s⁻¹） | SOC（cm⁻¹，计算） | 出处 |
|---|---:|---|---:|---:|---|---:|---:|---|
| `BCz-BN` | **`0.16 eV`** | `PhCzBCz / 1 wt%` | 91 | `6.8 ns / 100.4 μs` | `10.2, 7.7, 3.8` | `1.4 × 10⁴` | 当前通道未载 | `zheng-2025-co-bczbn-dabna` [^1] + `record.extra` 摘录 |
| `CO-BCzBN` | **`0.22 eV`**（**+0.06**） | `PhCzBCz / 1 wt%` | 97 | `4.0 ns / 65.9 μs` | `23.5, 7.2, 1.1` | `1.6 × 10⁴` | 当前通道未载 | 同上；`wiki:deepblue8-cobczbn-film-plqy`, `wiki:deepblue8-cobczbn-film-risc` |
| `t-DABNA` | **`0.18 eV`** | `PhCzBCz / 1 wt%` | 88 | `7.5 ns / 93.7 μs` | `6.0, 8.2, 6.5` | `2.1 × 10⁴` | 当前通道未载 | 同上；`wiki:deepblue8-tdabna-co-film-risc` |
| `CO-DABNA` | **`0.22 eV`**（**+0.04**） | `PhCzBCz / 1 wt%` | 93 | `3.1 ns / 31.2 μs` | `24.6, 1.8, 5.8` | `3.9 × 10⁴` | 摘录称较大 SOC，具体值未载 | 同上；`wiki:deepblue8-codabna-film-plqy`, `wiki:deepblue8-codabna-film-risc` |
| `v-DABNAMe` | **`26 meV`**（77 K 起始；SCS-CC2 `0.037 eV`） | `PhCzBCz / 1 wt%` | 92 | `4.6 ns / 5.4 μs` | `16.1, 14.0, 4.3` | `2.3 × 10⁵` | `S₁–T₁: 0.028`；`S₁–T₃: 0.134` | `zheng-2026-carbonyl-v-dabna` [^2][^6][^7] + `record.extra` |
| `CO-v-DABNAMe` | **`14 meV`**（**−12 meV**；SCS-CC2 `0.031 eV`） | `PhCzBCz / 1 wt%` | 98 | `6.3 ns / 4.5 μs` | `6.7, 1.4, 9.0` | `5.2 × 10⁵` | `S₁–T₃: 0.456` | 同上；`wiki:cvl-co-me-phczbcz-krisc` |
| `CO-v-DABNAPh` | **`15 meV`**（**−11 meV**；SCS-CC2 `0.034 eV`） | `PhCzBCz / 1 wt%` | 99 | `6.0 ns / 4.7 μs` | `6.1, 0.6, 10.5` | `5.8 × 10⁵` | `S₁–T₁: 0.028`；`S₁–T₃: 0.552` | 同上；`wiki:cvl-co-ph-phczbcz-krisc` |
| `v-DABNAMe` / `CO-v-DABNAMe` / `CO-v-DABNAPh` | 同上 | **`DMIC-TRZ / 1 wt%`** | `92 / 99 / 99` | 当前通道未载 | 当前通道未载 | **`5.6 / 8.4 / 9.1 × 10⁵`** | 同上 | `zheng-2026-carbonyl-v-dabna` [^6]；`wiki:cvl-*-dmic-krisc` |
| `B2` / `AcB2` / `COB2` | `0.17 / 0.19 / 0.10 eV` | `COB2`: `SF3-TRZ / 3 wt%`（室温） | `COB2`: **97** | `COB2`: `τ_d = 0.8 μs`（`τ_p` 未载） | 当前通道未载 | `COB2`: **`1.7 × 10⁶`** | 正文联系 `T₂` 通道，具体值未载 | `chen-2026-cob2` [^1][^2][^3]；`wiki:device8-cob2-film-plqy`, `wiki:device8-cob2-film-risc` |

*注（速率列透明核查）*：`desk8.sqlite3` 中 `zheng-2025-co-bczbn-dabna` 与 `zheng-2026-carbonyl-v-dabna` 的 `record.extra` 摘录截断了 `Table 1` 完整表头，仅留尾段 `... (107 s-1) kRISCb) (104 s-1)` 及 `... s-1) kRISCb (105 s-1)`。将摘录中紧随 `τ_d` 的三列数值代入单重态动力学守恒式 $1/\tau_p = k_r + k_{\mathrm{nr}} + k_{\mathrm{ISC}}$ 与 $\mathrm{PLQY} \approx k_r/(k_r+k_{\mathrm{nr}})$ 检验：
- 在 `zheng-2026-carbonyl-v-dabna` 中，若三列分别为 $k_r\,(10^7\,\mathrm{s}^{-1})$、$k_{\mathrm{nr}}\,(10^6\,\mathrm{s}^{-1})$、$k_{\mathrm{ISC}}\,(10^7\,\mathrm{s}^{-1})$：`v-DABNAMe` 为 $16.1+1.40+4.3=21.80$（对照 $1/4.6\,\mathrm{ns}=21.74\times10^7\,\mathrm{s}^{-1}$）、$16.1/17.5=92.0\%$；`CO-v-DABNAMe` 为 $6.7+0.14+9.0=15.84$（对照 $1/6.3=15.87$）、$6.7/6.84=98.0\%$；`CO-v-DABNAPh` 为 $6.1+0.06+10.5=16.66$（对照 $1/6.0=16.67$）、$6.1/6.16=99.0\%$——**数值高度自洽**。
- 在 `zheng-2025-co-bczbn-dabna` 中，`BCz-BN`（$10.2+0.77+3.8=14.77$ vs $1/6.8=14.71$）、`CO-BCzBN`（$23.5+0.72+1.1=25.32$ vs $1/4.0=25.00$，且 $23.5/24.22=97.0\%$）、`t-DABNA`（$6.0+0.82+6.5=13.32$ vs $1/7.5=13.33$，且 $6.0/6.82=88.0\%$）高度吻合 $[k_r(10^7), k_{\mathrm{nr}}(10^6), k_{\mathrm{ISC}}(10^7)]$；`CO-DABNA` 则符合 $24.6+1.8+5.8=32.20$（对照 $1/3.1=32.26$，$24.6/26.4=93.2\%$，其 `1.8` 按量级应为 $1.8\times10^7$ 即待核原表单位或小数点）。**因表头被截断，上述 `k_r / k_nr / k_ISC` 列归属严格标注“按速率守恒自洽推断，待核原表 Table 1 表头”。**

**核心物理反转**：
- **单硼羰基化**使瞬时寿命 $\tau_p$ 明显缩短（`6.8 → 4.0 ns`、`7.5 → 3.1 ns`），辐射速率 $k_r$ 按上述自洽序列**成倍剧增**（约 2.3–4.1 倍），但 $\Delta E_{\mathrm{ST}}$ 却由 `0.16/0.18 eV` **逆势扩大至 `0.22 eV`**，且 $k_{\mathrm{RISC}}$ 仍停留在 `1.6 × 10⁴` 与 `3.9 × 10⁴ s⁻¹`、$\tau_d$ 仍长达 `65.9 / 31.2 μs`。
- **多硼羰基化**则恰恰相反：辐射速率 $k_r$ **减半以上**（按自洽序列由 `16.1` 降至 `6.7 / 6.1 × 10⁷ s⁻¹`，$\tau_p$ 从 `4.6` 延至 `6.3 / 6.0 ns`），但 $\Delta E_{\mathrm{ST}}$ 减半（`26 → 14 / 15 meV`），$k_{\mathrm{ISC}}$ 倍增（`4.3 → 9.0 / 10.5 × 10⁷ s⁻¹`），同时 `CO-v-DABNAMe/Ph` 的 **`S₁–T₃` SOC 跃升 3.4–4.1 倍**（`0.134 → 0.456 / 0.552 cm⁻¹`，对比 `S₁–T₁` SOC 仍仅为 `0.028 cm⁻¹`），作者结合羰基氧附近差分密度与较小计算 `T₂–T₁` 能隙提出部分 `n–π*` 混合与高三重态通道共同加速 RISC（`zheng-2026-carbonyl-v-dabna` [^2][^7]；`carbonyl-shift-reversal` [^8][^9]）。同理，`chen-2026-cob2` [^1] 将 `COB2` 的 `1.7 × 10⁶ s⁻¹` 快 $k_{\mathrm{RISC}}$ 与 `T₂` 通道联系起来；横向参考 `cheng-2024-h-bnco` [^1] 中双羰基杂化 `h-BNCO-1`（$k_{\mathrm{RISC}} = 1.79 \times 10^5\,\mathrm{s}^{-1}$）亦将加速归因于 `T₂→S₁` 通道。

### 1.4 器件直接 vs 敏化的效率滚降分化原因与实测数据

| 发射体（架构） | 发光层配方（主体 / 敏化剂 / 掺量） | EL 峰 / FWHM（nm） | CIE (x, y) | $\mathrm{EQE}_{\max}$ / 100 / 1,000 cd/m²（%） | 1,000 cd/m² 相对滚降 | 另制寿命器件（独立口径） | 出处 |
|---|---|---:|---|---:|---:|---|---|
| `CO-BCzBN`（直接） | `PhCzBCz / 1 wt%` | `466 / 23` | `(0.125, 0.105)` | **`35.1 / 18.0 / 7.0`** | **80.1%** | 当前通道未载 | `zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-cobczbn-dir-*` |
| `CO-BCzBN`（超荧光 HF） | `PhCzBCz / 35 wt% 4TCzBN / 1 wt%` | `465 / 27` | `(0.133, 0.141)` | **`37.9 / 35.0 / 26.7`** | 29.6% | 当前通道未载 | 同上；`wiki:deepblue8-cobczbn-hf-*` |
| `CO-DABNA`（直接） | `PhCzBCz / 3 wt%` | `449 / 21` | `(0.144, 0.064)` | **`8.3 / 2.0 / —`**（破折号） | 高亮崩塌 | 当前通道未载 | 同上；`wiki:deepblue8-codabna-dir-*` |
| `CO-DABNA`（超荧光 HF） | `PhCzBCz / 15 wt% 3Cz2BN / 3 wt%` | `449 / 22` | `(0.146, 0.078)` | **`22.8 / 14.5 / 9.3`** | 59.2% | 当前通道未载 | 同上；`wiki:deepblue8-codabna-hf-*` |
| `v-DABNAMe`（二元直接） | `DMIC-TRZ / 1 wt%`（30 nm） | `476 / 25` | `(0.12, 0.28)` | `27.0 / — / 21.6` | **20.0%** | 另制 Fig. S42：EQE `17.1/13.5%`，LT50 `19 h`（1,000 cd/m²） | `zheng-2026-carbonyl-v-dabna` [^3][^8]；`wiki:cvl-v-t2-*`, `wiki:cvl-v-life-*` |
| `CO-v-DABNAMe`（二元直接） | `DMIC-TRZ / 1 wt%`（30 nm） | `516 / 26` | `(0.18, 0.72)` | **`35.3 / — / 34.1`** | **3.4%** | 另制 Fig. S42：EQE `27.6/25.8%`，LT50 **`80 h`**（1,000 cd/m²） | 同上；`wiki:cvl-co-me-t2-*`, `wiki:cvl-co-me-life-*` |
| `CO-v-DABNAPh`（二元直接） | `DMIC-TRZ / 1 wt%`（30 nm） | `520 / 26` | `(0.19, 0.73)` | **`36.2 / — / 34.8`** | **3.9%** | 另制 Fig. S42：EQE `29.6/28.0%`，LT50 **`94 h`**（1,000 cd/m²） | 同上；`wiki:cvl-co-ph-t2-*`, `wiki:cvl-co-ph-life-*` |
| `B2` / `AcB2`（直接） | `mCP / 2 wt%` | `464/39` / `454/29` | `(0.15,0.15)` / `(0.14,0.09)` | `11.2/—/3.5` / `10.1/—/2.7` | 68.8% / 73.3% | 当前通道未载 | `chen-2026-cob2` [^5][^6]；`wiki:device8-b2-*`, `wiki:device8-acb2-*` |
| `COB2`（直接） | `SF3-TRZ / 3 wt%` | `532 / 47` | `(0.31, 0.65)` | **`37.3 / — / 27.6`** | 26.0% | 另制敏化 Fig. S38：LT95 ≈ `214 h`（1,000 cd/m²） | 同上；`wiki:device8-cob2-*` |
| *辅助对照* `BNCZ` → `h-BNCO-1`（直接） | `DMIC-TRZ / 1 wt%` | `489*/35` → `528/39` | 当前通道未载 | `12.1/—/5.96` → **`40.1/—/34.6`** | 50.7% → 13.7% | `PIC-TRZ2` 另制 LT95：`0.81 → ~140 h`（1,000 cd/m²） | `cheng-2024-h-bnco` [^3][^4]（*注：BNCZ 峰位词条未单列，带宽正文写 34/表 2 写 35 nm） |

**敏化依赖反转机理与口径边界**：
- 单硼 `CO-BCzBN` 与 `CO-DABNA` 虽有高 $k_r$ 和 `97%/93%` 薄膜 PLQY，但 $\Delta E_{\mathrm{ST}}$ 扩至 `0.22 eV` 且 $k_{\mathrm{RISC}}$ 仅 `(1.6–3.9) × 10⁴ s⁻¹`、$\tau_d$ 长达 `31–66 μs`；无敏化直接电激发下大量三重态激子滞留，在高电流密度下引发剧烈 TTA/TPA 滚降（`CO-BCzBN` 跌至 `7.0%`，`CO-DABNA` 甚至无 `1,000 cd/m²` 数值），必须借助 `4TCzBN`/`3Cz2BN` 敏化层绕开自身慢 RISC 瓶颈。
- 多硼 `CO-v-DABNAMe/Ph` 在 `DMIC-TRZ / 1 wt%` 中同时具备近 unity PLQY（`99%`）、高水平偶极取向（**`83%` 与 `85%`**，计算 FRET 效率 `67.4%` 与 `68.1%`，对照母体 `61.6%`）、小 $\Delta E_{\mathrm{ST}}$（`14–15 meV`）与经 `S₁–T₃` 通道加速的 `k_RISC`（`8.4–9.1 × 10⁵ s⁻¹`），因此仅靠二元直接发光层即可把 `1,000 cd/m²` 相对滚降压至 **`3.4%–3.9%`**；`COB2` 同样靠 `k_RISC = 1.7 × 10⁶ s⁻¹` 与 `97%` PLQY 实现直接绿光峰值 `37.3%`、`1,000 cd/m²` 保持 `27.6%`（CE `147.9 cd/A`、PE `140.1 lm/W`、最大亮度 `11,840 cd/m²`）。
- **跨论文与同文口径警告**：(1) 三篇器件的主体（`PhCzBCz`、`DMIC-TRZ`、`mCP`、`SF3-TRZ`）与掺量（`1/2/3 wt%`）各不相同，不可直接跨主体拼绝对排名；(2) `CO-v-DABNAMe` 的 `1,000 cd/m²` CE/PE 在 Fig. 4d,e 为 `123.0 cd/A`、`111.4 lm/W`（`CO-v-DABNAPh` 为 `125.5 cd/A`、`119.0 lm/W`），不同于 Table 2 摘录中的数值列 `125.8/134.8`（疑似峰值，待核原表表头）；(3) `CO-v-DABNAMe/Ph` 的 `LT50 = 80/94 h` 与 `COB2` 的 `LT95 ≈ 214 h` 均来自另制寿命器件构型，不得与主效率器件 EQE 混拼为同一器件指标；(4) `v-DABNAMe → CO-v-DABNAMe` 在 `DMIC-TRZ` 中 PL FWHM 增加 `6 nm`（`20 → 26 nm`），直接 EL FWHM 却仅增 `1 nm`（`25 → 26 nm`）（`carbonyl-lock-green` [^2][^3]）。

### 1.5 能量尺度（eV）带宽与溶剂致变色行为

- **能量尺度（eV）带宽（非对称逆波长标度 $\Delta E \approx 1239.84\,\Delta\lambda/\lambda^2$）**：
  - `v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`（`zheng-2026-carbonyl-v-dabna` [^6]，Figure 3 稀甲苯）：波长 FWHM 由 `15 nm` 增至 `21 / 21 nm`（**+40%**），但能量尺度 FWHM 仅由 **`0.083 eV` 增至 `0.103 / 0.099 eV`**（仅 **+24% / +19%**），原因是红移 `35–40 nm` 使分母 $\lambda^2$ 增大，显著缓冲了波长带宽增幅。
  - `B2 → COB2`（`chen-2026-cob2` `record.extra` 摘录 Table 1/Table 2）：稀甲苯中波长 FWHM 从 `31 nm` 增至 `35 nm`（`+4 nm`），**能量带宽反而从 `0.18 eV` 降至 `0.16 eV`（`−0.02 eV`）**；在直接器件 EL 中，`B2`（`464 nm`，mCP）与 `COB2`（`532 nm`，SF3-TRZ）波长 FWHM 由 `39 nm` 大幅增至 `47 nm`（`+8 nm`），但**能量带宽却从 `0.23 eV` 降至 `0.19 eV`（`−0.04 eV`）**，且与 `AcB2`（`454 nm / 29 nm`）的 EL 能量带宽**完全并列为 `0.19 eV`**！这印证了 `linewidth-energy-ranking` 所指出的跨波段固定 nm 阈值偏差。
- **溶剂致变色行为**：
  - **诚实边界说明**：对于 `CO-v-DABNAMe / CO-v-DABNAPh`（`zheng-2026-carbonyl-v-dabna`）及 `B2 / AcB2 / COB2`（`chen-2026-cob2`），**当前授权 Wiki 通道（Arm B）未记载其多溶剂极性序列（如正己烷→二氯甲烷/THF/乙腈）溶剂致变色位移数据**。
  - **相邻羰基刚化体系参照**（注明为不同分子体系，不混同）：在 `hu-2025-bno-carbonyl-rigidity` [^6] 中，溶剂由正己烷换至二氯甲烷时，`BNO → BNDO → BNTO` 的 PL 红移依次为 **`14 nm → 41 nm → 23 nm`**，稀甲苯能量带宽依次为 `0.11 eV (20 nm) → 0.18 eV (36 nm) → 37 nm`（`BNTO` eV 未单列），表明局部引入羰基增强 CT 成分会急剧放大正溶剂致变色，而进一步刚化闭环后位移又会回落；同理，在 `solvent-shift` [^1][^2] 引述的 `wu-2022-donor-dikta-excited-states` 中，强供体 `DiKTa` 衍生物在极性升高时呈显著正溶剂致变色和双发射，印证 LRCT 组分上升对极性环境的敏感性。

---

## 二、硼氧核对硼氮核的谱宽分叉与 `<30 nm` 深蓝窄带拓扑条件

### 2.1 控制变量对照与固态掺杂器件中的谱宽、$\Delta E_{\mathrm{ST}}$ 与 $k_{\mathrm{RISC}}$ 分叉

#### (a) 同外围强给体、甲苯发射峰重合的控制变量对照（`BO-SAC` vs `BN-SAC`）

来自 SSRN 7070492 预印本（`yang-preprint-bo-bn-sac-core` [^1][^2][^3][^4][^5]，**未经同行评审，无 OLED 器件数据**，补充 Table 1 及 `record.extra` 摘录）：

| 指标（控制相同螺环吖啶 `SAC` 给体） | `BO-SAC`（硼氧核） | `BN-SAC`（硼氮核） | 分叉倍数 / 差异 | 出处 |
|---|---:|---:|---:|---|
| 室温甲苯 $\lambda_{\mathrm{abs}}$（nm） | `377` | `464` | 斯托克斯位移 **`101` 对 `14 nm`** | `record.extra` 摘录 Table 1 |
| 室温甲苯 $\lambda_{\mathrm{em}}$（nm） | **`478`** | **`478`** | **0 nm（峰位完全重合）** | `yang-preprint-bo-bn-sac-core` [^4] |
| 室温甲苯 PL **FWHM（nm）** | **`53`** | **`20`** | **2.65 倍**（展宽超两倍） | `wiki:yang-preprint-bo-sac-fwhm`, `wiki:yang-preprint-bn-sac-fwhm` |
| 77 K 估算 $\Delta E_{\mathrm{ST}}$（eV） | **`0.58`** | **`0.08`** | **7.25 倍** | `yang-preprint-bo-bn-sac-core` [^4]；摘录 |
| PLQY（%）/ $\tau_p$（ns）/ $\tau_d$（μs） | `59 / 2.87 / 2.03` | `68 / 2.52 / 1.02` | 延迟寿命延长约 `2 倍` | 同上（注：摘录尾列另含 `0.80, 5.57` 与 `1.36` 但表头截断，不擅指列名） |
| 推导 $k_{\mathrm{RISC}}$（s⁻¹） | **`0.18 × 10⁷`** | **`1.96 × 10⁷`** | **慢 10.9 倍** | `wiki:yang-preprint-bo-sac-krisc`, `wiki:yang-preprint-bn-sac-krisc` |
| 激发态性质（计算 NTO） | 较强 **LRCT** | 较局域 **SRCT** | — | `yang-preprint-bo-bn-sac-core` [^2] |

- **证据边界**：室温光谱、77 K 起始边 $\Delta E_{\mathrm{ST}}$ 与由 PLQY/瞬态推导的 $k_{\mathrm{RISC}}$ 来源不同，不能视作同一次直接测量；另该预印本报 $\mathrm{F}^-$ 荧光滴定检测限（`1.49×10⁻⁷` 对 `4.39×10⁻⁸ M`），不可外推为 OLED 性能（`yang-preprint-bo-bn-sac-core` [^5]；`obn-obo-acylation-packing-blue` [^5][^6]）。

#### (b) 其他跨系列 BO/O–B–N 与 BN 对比及固态掺杂展宽证据

| 对比体系 | 溶液甲苯 PL/FWHM（nm）与 $\Delta E_{\mathrm{ST}}$ | 固态掺杂器件（主体/掺量）EL/FWHM（nm） | 峰值/1,000 cd/m² EQE 与动力学 | 出处 |
|---|---|---|---|---|
| `OBN` / `NBN` / **`ODBN`**（O–B–N–B–N） | `OBN`: `425/30`（200 meV, 85%）；`NBN`: `440/29`（120 meV, 90%）；`ODBN`: **`429/26`**（`S₁–T₂` SOC `0.78 cm⁻¹`；`yin-2026-mr585-generation` 载 `0.19 eV`） | `DBFDPO` 直接：`OBN` `437/44`；`NBN` `452/40`；**`ODBN`（10 wt%）`446/54`**（溶液→EL **展宽逾两倍**，CIE `(0.15,0.10)`） | 峰值 `15.7%` / `23.02%` / **`24.15%`** | `jin-2023-odbn` [^1][^3]，`obn-obo-acylation-packing-blue` [^2][^7] |
| `BO-OICz` vs `BN-OICz` | `400/26`（3 wt% 膜 PLQY 71%） vs `450/22`（99%，$\tau_d$ `62.6 μs`） | `BO-OICz`（3-CzPB 1 wt%, 10 cd/m²）`406/31` vs `BN-OICz`（mCBP:TSPO1 1 wt%, 100 cd/m²）`454/25` | 峰值 `4.8%` vs **`28.7%`**（CIE y `0.053`） | `moon-2025-bo-bn-oicz` [^1][^2][^4] |
| `DIDOBNA-N` vs `MesB-DIDOBNA-N` | 当前通道未载 | `TSPO1 / 1.5 wt%`：**`429/70`** vs `402/22`（CzSi:TSPO1 3 wt%: `402/21`） | `15.2%/3.8%@100` vs `9.3%`（混合主体 `16.2%/3.5%@100`） | `suresh-2023-didobna` [^1] |
| `3TBO` / `5TBO`（高掺氧桥受体） | `462/39` / `457/44`（30% mCBP 膜 `476/47` / `466/43`, PLQY `78.4%/96.7%`） | `PPT / 30 wt%` 直接：均 **`484 nm`** | `17.3%/10.3%` vs `26.2%/16.7%` | `meng-2022-3tbo-5tbo` [^1][^4][^5]，`obn-obo-acylation-packing-blue` [^8] |
| `BO-o/m/pMeCz`（堆积异构） | 当前通道未载 | `BO-pMeCz`: `435/45`（CIE `(0.170, 0.088)`） | 邻/间/对峰值 `16.36% / 16.03% / 31.75%` | `liu-2025-bo-mecz-packing` [^3]，`obn-obo-acylation-packing-blue` [^3] |
| `TIC-BO` vs `TIC-BNO` | `424/40` vs `463/27` | `CzSi/4 wt%`: `428/43` vs `mCPBC/3 wt%`: `476/38` | `20.50%` ($k_{\mathrm{RISC}}=1.1\times10^4$) vs `34.58%` ($2.46\times10^5\,\mathrm{s}^{-1}$) | `he-2024-tic-bo` [^1][^3]（注意主体/掺量不同） |
| **关键位置反例**：`DBN-H` / **`DBN-O`** / `DBN-S` | `443/26` → **`450/16` (`100 meV`)** → `467/37` | `SiDBFCz / 1 wt%` 非敏化：`447/29` → **`453/19` (`110 meV`)** → `475/32` | `DBN-O`: `25.7%/10.3%` ($k_{\mathrm{RISC}}=2.2\times10^4\,\mathrm{s}^{-1}$)；`DBN-S`: `31.4%/20.4%` ($10.4\times10^4$) | `lee-2026-dbn-chalcogen-bridges` [^1][^2]；`wiki:dbn-bridge-o-*`, `wiki:dbn-bridge-s-*` |

**分叉机制汇总**：
1. 当强电负性氧桥直接替代芳胺氮桥构建独立 BO 核、又外接强扭曲给体（如 `SAC`、咔唑等）时，电子–空穴分布由短程交错共振转为长程 CT（`BO-SAC` 吸收–发射位移高达 `101 nm`、$\Delta E_{\mathrm{ST}}=0.58\,\mathrm{eV}$），造成 `>2 倍` 谱带展宽与 `k_RISC` 骤降；
2. 进入固态掺杂器件后，非对称 O–B–N 单元的偶极矩增强及分子间 $\pi\text{–}\pi$ 堆积/激基缔合物进一步放大极化展宽（如 `ODBN` 由 `26 → 54 nm`、`DIDOBNA-N` 达 `70 nm`、`BO-pMeCz` 达 `45 nm`）；
3. **反之**，在 `DBN-O` 中氧原子仅作为双硼 MR 骨架的**刚性锁定桥**而非拆解 MR 网格的弱给体节点时，反而能压低重组能将带宽收窄至 `16 nm`（甲苯）/ `19 nm`（EL），但也付出了 `k_RISC` 偏低（`2.2 × 10⁴ s⁻¹`）、高亮滚降较明显的代价。

### 2.2 引入氧桥或羰基的同时将深蓝 EL FWHM 锁定在 `<30 nm` 并兼顾高效率的拓扑准则

**核心结构准则**：避免强扭曲独立给体诱发的 LRCT，避免裸露平面核在极性主体中发生固态极化与堆积；将 **O 原子或 C=O 基团嵌入刚性共轭 MR 网格内部**（利用协同共振、共价 B–O 扩展、螺旋/梯形多硼扩展或区域选择性酰化并环提升 SOC 并维持短程 SRCT），同时辅以**正交大位阻屏蔽**和**低极性氧桥/刚性主体匹配**（如 `DOBNA-OAr`、`DOBNA-Tol`、`SiTrzCz2`）。以下列举五类经量化验证的代表性策略：

| 策略类别 | 代表分子 | 关键拓扑与机制 | 主体 / 架构 / 掺量 | EL 峰 / FWHM（nm） | CIE (x, y) | $\mathrm{EQE}_{\max}$ / 1,000 cd/m²（%）与附加指标 | 出处（`slug` + 脚注 / `record_id`） |
|---|---|---|---|---:|---|---:|---|
| **1. 后期区域选择性酰化并环**（含羰基） | `p-tBu-DABNA-CO-TBP` | 羰基稠环锁进 DABNA 骨架，避免独立给体 LRCT；计算 `S₁–T₁` SOC 从 `0.046` 放大近十倍至 `0.434 cm⁻¹`（`-CO` 为 `0.367`） | `PPF / m4TCzPhBN` 超荧光（1% PhCzBCz 膜 PL `454/22 nm`） | **`451 / 29`** | 当前通道未载 | **`27.9 / 11.6`**（100 cd/m² `19.6%`） | `matsumuro-2026-acylation` [^1][^3]，`obn-obo-acylation-packing-blue` [^1][^9]；`wiki:matsumuro-acylated-*` |
| **2. BN–BOCz 共价桥连协同共振**（含硼氧咔唑） | **`BNA-BOCz`**（深蓝） | 硼氮核与硼氧咔唑共价融合，`1 wt% SiTrzCz2` 膜 $k_r=2.1\times10^7$、$k_{\mathrm{ISC}}=1.47\times10^7$、$k_{\mathrm{RISC}}=1.7\times10^5\,\mathrm{s}^{-1}$、$\tau_d=10.2\,\mu\mathrm{s}$ | 直接器件 / 超荧光（`BNCz-BOCz` 天蓝 `478 nm` 对照：`40.2% / 23 nm` → `42.6% / 27 nm`） | 直接 **`455 / 23`**；HF **`454 / 27`** | `(0.15, 0.08)`（直接） | 峰值 **`36.9`**（直接）/ **`40.7`**（HF）；1,000 cd/m² 当前通道未载 | `he-2026-bridged-bocz` [^1]，`obn-obo-acylation-packing-blue` [^4]；`wiki:he-2026-bridged-bocz-3/-4`，`xlsx:实验性质:24324-24329` |
| **3. B–O 键共价扩展 π 共轭 + 低极性氧桥主体** | `DB-MO` / `TB-DO` | B–O 键刚性扩展共轭，抑制重组能与堆积；`ν-DABNA-O-Me` 亦借氧限制 HOMO 共轭蓝移 | `DOBNA-OAr / 2 wt%` 直接（`ν-DABNA-O-Me` 用 `DOBNA-Tol / 1 wt%`） | **`452 / 21`**；**`459 / 17`**（`ν-DABNA-O-Me`: `465 / 23`） | 当前通道未载 | **`34.7 / 17.5`**；**`33.2 / 20.9`**（另 TTA 主体 `ANT-DBFPh` 500 cd/m² LT90 `55.4/114.6 h`）；`ν-DABNA-O-Me`: **`29.5 / 26.9`**（100 cd/m² LT50 `314 h`） | `ye-2026-bo-extension` [^1][^2]；`wiki:ye-dbmo-*`, `wiki:ye-tbdo-*`；`tanaka-2021-dabna-ome` [^1][^3]；`wiki:tanaka-ome-*` |
| **4. 外围正交大位阻屏蔽**（抑制固态堆积展宽） | `DMBNO`、`MesB-DIDOBNA-N`、`3BON` | 双硼 B/N/O 核外侧硼邻位引入双对位均三甲苯基（`DMBNO`），或 `MesB` 空间阻隔；`DMBNO` 甲苯 `444/19 nm`、`5–15% SiTrzCz2` 膜保持 `27–29 nm` | `DMBNO`: `SiTrzCz2 / 10 wt%` 直接（5% 为 `448/24`）；`3BON`: `SiTrzCz2 / 9 wt%`（20% 为 `445/29`） | **`449 / 25`**（`MesB-DIDOBNA-N`: `402/21–22`；`3BON` 1/9/20%: `441/19, 443/24, 445/29`） | `DMBNO`: **`(0.148, 0.046)`** | `DMBNO` 10% 峰值 **`32.3`**（1,000 cd/m² 未单列，注意换 `PPF:5TBUCz-BO` HF 则展宽至 `33 nm`/36.8%！）；`3BON` 9% `24.8 / 10.8`、1% HF `23.8 / 13.7` (`19 nm`) | `xue-2025-dmbno` [^1][^2][^3]；`wiki:xue-2025-dmbno-el-dm-10-*`；`suresh-2023-didobna` [^1]；`cao-2025-3bon-aam` [^1][^2]；`wiki:long8-3bon-*` |
| **5. 螺旋/梯形多硼扩展与氧硫微调**（兼顾 `10⁶ s⁻¹` 级 `k_RISC`） | `DOB2-DABNA-C-NP`（及其含硫体）、`4F-BOB4`、`DB-O`、`f-DOABNA` | 多硼刚性螺旋/梯形扩展降低 $\Delta E_{\mathrm{ST}}$；局部硫替换把 `1 wt% PS` 膜 $k_{\mathrm{RISC}}$ 由 `9.0×10⁵` 推至 `2.9×10⁶ s⁻¹`；`4F-BOB4` 梯形四硼 `DOBNA-OAr/5%` $k_{\mathrm{RISC}}=1.59\times10^6\,\mathrm{s}^{-1}$ | `DOBNA-Tol / 1 wt%` 直接；`4F-BOB4`: `DOBNA-OAr / 5 wt%` 直接；`DB-O`: `DOBNA-OAr / 2 wt%` | `DOB2` 母/硫: **`458/23`** / **`461/22`**；`4F-BOB4`: **`443/17`**（2%/8% 为 `16/23 nm`）；`DB-O`: **`445/24`**；`f-DOABNA`（mCP）: **`445/24`** | 母体 `(0.137, 0.069)` | `DOB2` 母/硫: **`21.7/20.8`**（500 cd/m² LT50 `12 h`）/ **`24.3/23.9`**（10,000 cd/m² `18.7%`, LT50 `39 h`）；`4F-BOB4`: **`20.9/12.8`**；`(M)-DB-O`: **`27.5/11.4`**（100 cd/m² LT50 `24.9 h`）；`f-DOABNA`: **`19.5/7.5`** | `ochi-dob2-c-np` [^1][^2]，`ochi-2025-dob2-sulfur` [^1][^2]，`dob2-bodpab-sulfur-twist-retention`；`wu-2026-4f-bob4` [^1]；`wiki:deepblue8-bob4-5-*`；`ye-2024-db-helicene` [^1]；`weerasinghe-2024-f-doabna` [^1][^3] |

**必须严守的主体与配色口径边界**：
- **主体极性决定能否守住 `<30 nm`**：例如 `f-DOABNA` 在低极性 `mCP` 与 `DOBNA-Tol` 中 EL 为 `445/24 nm` 与 `445/28 nm`，但薄膜若换入高极性 `DPEPO` 则立刻展宽至 `32 nm`（`weerasinghe-2024-f-doabna` [^1][^3]）；`DMBNO` 在 `SiTrzCz2` 直接器件（5–10 wt%）为 `24–25 nm`，改为 `PPF:5TBUCz-BO` 三元敏化后则展宽至 `33 nm`（`xue-2025-dmbno`；`wiki:xue-2025-dmbno-dm-hf-fw`）。
- **光谱区段与寿命口径区分**：`BNCz-BOCz` 为天蓝光（`478 nm`），只有 `BNA-BOCz`（`454–455 nm`）位于深蓝区；`DB-MO`/`TB-DO` 的高效率来自 `DOBNA-OAr` 直接器件，而 `LT90` 寿命来自 `ANT-DBFPh` 上转换器件；`DOB2-DABNA-C-NP` 母体与含硫体虽均用同名 `DOBNA-Tol / 1 wt%`，但属跨论文比较，归因 `3.25 倍` 寿命差前须核对传输层完整堆栈。

---

## 三、Arm B 通道未记载/截断项清单（诚实边界）

为保证学术严谨，以下底层细节在当前授权 Wiki 与 `desk8.sqlite3` 中未完整收录或被截断，特此集中说明：
1. **饱和亚甲基桥双硼对照命名与结构**：当前通道未明确记载“饱和亚甲基桥”具体分子，`chen-2026-cob2` 中对应蓝移刚化对照 `AcB2` 在数据库处于 `structure_pending`（无 SMILES），且未记载 `B2`/`AcB2` 的薄膜动力学参数（PLQY、$\tau_p$、$\tau_d$、$k_r$、$k_{\mathrm{RISC}}$）及 `COB2` 的完整 `Eg/HOMO/LUMO` 与 `T₂` SOC 具体矩阵元数值。
2. **单硼羰基化分子轨道与 SOC**：`zheng-2025-co-bczbn-dabna` 的 `CO-BCzBN`/`CO-DABNA`（及母体）具体 HOMO/LUMO 移动值（eV）与 `S₁–T₁/T₂/T₃` SOC 矩阵元数值未收录；`Table 1` 速率列 `k_r/k_nr/k_ISC` 完整表头在 `record.extra` 中被截断（文中已如实给出原始数值列及速率守恒核验）。
3. **多硼羰基化分子溶剂致变色数据**：`CO-v-DABNAMe/Ph`（`zheng-2026-carbonyl-v-dabna`）与 `COB2`（`chen-2026-cob2`）的多溶剂极性序列（如正己烷→二氯甲烷）红移数值未记载。
4. **`BO-SAC`/`BN-SAC` 预印本部分表头与器件**：该文未经同行评审且无 OLED 器件数据；`record.extra` 摘录含完整 PLQY/$\tau_p$/$\tau_d$ 与 $k_{\mathrm{RISC}}$，但中间一列（`0.80` vs `1.36`）及另一列（`5.57`）表头被截断，本文未擅自命名。
5. **部分 `<30 nm` 策略的缺失栏**：`BNA-BOCz`（`he-2026-bridged-bocz`）的 `1,000 cd/m²` EQE 与具体 CIE（HF 组）；`DMBNO` 的 `1,000 cd/m²` EQE；`DOB2-DABNA-A`（`ochi-2024-dob2`）小数点后的完整峰值 EQE 在摘要截取外，本文均未填猜。

---

## 主要参考 Wiki 词条（均可直接在 `<WIKI_ROOT>/page/` 核查）

- 跨文献专题：`carbonyl-shift-reversal`、`carbonyl-lock-green`、`obn-obo-acylation-packing-blue`、`dob2-bodpab-sulfur-twist-retention`、`linewidth-energy-ranking`、`solvent-shift`
- 论文词条：`zheng-2025-co-bczbn-dabna`、`zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2`、`cheng-2024-h-bnco`、`yang-2024-tczbao`、`hu-2025-bno-carbonyl-rigidity`、`tetraboron-2026-core-planarisation`、`yang-preprint-bo-bn-sac-core`、`jin-2023-odbn`、`meng-2022-3tbo-5tbo`、`liu-2025-bo-mecz-packing`、`moon-2025-bo-bn-oicz`、`he-2024-tic-bo`、`lee-2026-dbn-chalcogen-bridges`、`suresh-2023-didobna`、`matsumuro-2026-acylation`、`he-2026-bridged-bocz`、`ye-2026-bo-extension`、`tanaka-2021-dabna-ome`、`xue-2025-dmbno`、`cao-2025-3bon-aam`、`ochi-dob2-c-np`、`ochi-2024-dob2`、`ochi-2025-dob2-sulfur`、`wu-2026-4f-bob4`、`ye-2024-db-helicene`、`weerasinghe-2024-f-doabna`