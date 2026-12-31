# 蓝光 MR-TADF OLED 降解机理、寿命预测指标与氘代同位素效应的跨文献核验分析

基于 Wiki 知识网络与原始 PDF 原页回查（Arm C 协同取证），近年机理实验与跨文献氘代对照研究表明：**在 1,4-氮硼（1,4-azaborine）蓝光多重共振 TADF（MR-TADF）发射体体系中，器件工作寿命瓶颈并非主要由延迟荧光寿命 τ_DF、k_RISC、效率滚降或单色光光解稳定性决定，而是由空穴俘获产生的自由基阳离子（正极化子 M•⁺）引发的分子内氧化脱氢环化主导**；因此模型体系氘代后仅表现出微弱的**二级动力学同位素效应（secondary KIE，计算值 1.1）**。这一机理结论与其他文献中报道的 1.7×–7.15× 氘代寿命增益并不矛盾，但在跨文献整合时必须严格区分**作用位点、骨架与降解路径差异、次级薄膜物性效应**，并剥离**器件架构、初始亮度、衰减终点与亮度加速外推口径**。

---

## 一、 激子动力学／光解稳定性与器件实测寿命（LT95）的脱钩及主导降解机制

### 1. 同架构器件中 τ_DF、k_RISC、效率滚降与 LT95 的全面脱钩

Jhun 等（*Nature Communications* 2025, 16:392）在同一套器件架构（1.5 wt% 发射体共蒸于体积比 6:4 的 HT:ET 双极混合主体中，EML 40 nm，恒流驱动实测）下系统对比了四种 1,4-氮硼蓝光 MR-TADF 发射体及其外围氘代类似物 **1D**（Wiki：`jhun-2025-degradation`；PDF：`jhun-2025-degradation.pdf#page=2–3`，Tables 1–2）：
- **1**：5,9-bis(4-biphenyl)-2,12-diphenyl-5,9-diaza-13b-boranaphtho[3,2,1-de]anthracene；
- **2**：ν-DABNA；
- **3**：5,9-bis(4-biphenyl)-7-*N*-(2-biphenyl)-*N*-(4-biphenyl)amino-2,12-diphenyl-5,9-diaza-13b-boranaphtho[3,2,1-de]anthracene；
- **4**：*t*-DABNA。

*注（原 PDF 内部口径核查）*：`jhun-2025-degradation.pdf#page=2` 正文将阴极注入层写作 `LiQ (9 nm)`，而 `#page=10` Methods 写作 `1 nm-thick LiQ layer`，存在原文笔误，引用时保留原状注记。

下表汇总了 2 wt% PMMA 膜光物理（300 K）、THF 溶液光解量子产率（Φ_deg）、氧化大体积电解法拉第降解产率（FY_ox）以及同架构 OLED 实测寿命（LT95，均非外推）：

| 化合物 | λ_em (nm)ᵃ | Φ_PL (%)ᵃ | τ_PF (ns)ᵃ | **τ_DF (μs)ᵃ** | **k_RISC (10⁵ s⁻¹)ᵃ** | ΔE_ST (eV)ᵃ | E_ox (V vs SCE)ᵇ | **Φ_deg (%)ᶜ** | **FY_ox (%)ᵈ** | EQE_max / 1,000 (%)ᵉ | J@1,000 (mA cm⁻²)ᵉ | **LT95@1,000 cd m⁻² (h)ᵉ** | **LT95@5 mA cm⁻² (h)ᵉ** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | 471 | 96 | 11 | **78** | **1.8** | 0.27 | 0.98 | **0.29** | **37** | 25.1 / 12.3 | 7.00 | **4.3** | **5.4** |
| **2 (ν-DABNA)** | 467 | 98 | 6 | **3.8** | **6.2** | 0.11 | 0.92 | **0.92** | **46** | 23.7 / 17.4 | 5.75 | **3.2** | **3.3** |
| **3** | 461 | 98 | 7 | **28** | **4.1** | 0.21 | 0.97 | **0.68** | **59** | 26.7 / 16.8 | 6.53 | **2.9** | **3.3** |
| **4 (*t*-DABNA)** | 459 | 100 | 5 | **111** | **1.1** | 0.25 | 0.90 | **0.22** | **79** | 22.5 / 5.8 | 20.0 | **0.60** | **2.6** |
| **1D** (≈80% D)ᶠ | 473 | 94 | 10 | **62** | **1.5** | 0.24 | 0.95 | **0.18** | **30** | 23.1→24.0 (0.01 mA cm⁻²)ᵍ | — | **≈4.3 (+~20%)ᵍ** | 当前通道未记载 |

*测量口径备注*：ᵃ2 wt% PMMA 薄膜、300 K、积分球绝对 Φ_PL；ᵇAr 饱和 THF（1.0 mM 客体，0.10 M TBAPF₆），CV（0.1 V s⁻¹）/DPV（4 mV s⁻¹）；ᶜAr 饱和 25 mL THF（100 μM），450 nm 单色光照射（q = 4.0×10⁻⁸ einstein s⁻¹），HPLC 定量；ᵈ氧化大体积电解，HPLC 定量残余浓度（注：原 PDF `#page=5` Fig. 3b 图注写 `100 μM` 且电位为 `1.04 V (1,4), 1.01 V (2), 0.98 V (3)`，而 `#page=11` Methods 写 `200 µM` 且电位为 `1.04 V (1,3), 1.01 V (2), 0.98 V (4)`，两处标注不一致）；ᵉ器件实测值，EML 1.5 wt% 掺杂、λ_EL = 474/474/465/462 nm、CIE(0.11,0.17)/(0.11,0.15)/(0.13,0.11)/(0.13,0.10)；ᶠ`1D` 为 **1** 的外围联苯部分氘代类似物（C₅₄H₁₀D₂₇BN₂）；ᵍ`1D` 的 LT95 为 Fig. 7f 同批对比结果，正文仅给出“约 4.3 h，较对照 1 提高约 20%”，未印出 Fig. 7f 同批 **1** 的具体小时数，不可直接以 Table 2 的 4.3 h 充当 Fig. 7f 分母。（出处：Wiki `jhun-2025-degradation`；PDF `jhun-2025-degradation.pdf#page=3` Table 1–2，`#page=5` Fig. 3，`#page=8–11` Fig. 7 & Methods。）

从实测排序可见，**传统激子动力学参数与器件 LT95 明确脱钩**：
1. **τ_DF 与 k_RISC 无法预测 LT95**：τ_DF 最短（3.8 μs）、k_RISC 最快（6.2×10⁵ s⁻¹）、1,000 cd m⁻² 下 EQE 滚降最小（23.7%→17.4%）的 **2 (ν-DABNA)**，其 LT95（3.2 h @ 1,000 cd m⁻²；3.3 h @ 5 mA cm⁻²）反而**短于** τ_DF 长达 78 μs、k_RISC 仅 1.8×10⁵ s⁻¹、滚降幅度明显更大（25.1%→12.3%）的 **1**（4.3 h / 5.4 h）。（`jhun-2025-degradation.pdf#page=3–4`）
2. **效率滚降轮廓无法预测 LT95**：**1** 与 **3** 滚降较显著，LT95（4.3、2.9 h）仍与滚降最小的 **2**（3.2 h）可比；而 **4** 滚降轮廓与 **1、3** 近似，其 LT95 却骤降至 **0.60 h**（@ 1,000 cd m⁻²；注：因 **4** 效率低需 20.0 mA cm⁻² 才达到 1,000 cd m⁻²，改为固定 5 mA cm⁻² 时 LT95 升至 2.6 h，但仍为四者最短）。（`jhun-2025-degradation.pdf#page=3–4`）
3. **跨材料系列佐证（非 MR 的传统 D–A 蓝光 TADF）**：Mamada 等在 20 wt% mCBP 中比较了四种同构筑单元的蓝光 D–A TADF 分子（Wiki：`mamada-blue-tadf-durability`；PDF：`mamada-blue-tadf-durability.pdf#page=8, #page=11` Table 1）：**2Cz2PhCz2BN**（τ_d = 4.1 μs, k_RISC = 5.9×10⁵ s⁻¹, S₁/T₁ = 2.93/2.80 eV, **LT95 = 0.3 h**）、**4PhCz2BN**（τ_d = 1.6 μs, k_RISC = 20×10⁵ s⁻¹, 2.84/2.80 eV, **LT95 = 1.3 h**）、**HDT-1**（τ_d = 2.9 μs, k_RISC = 16×10⁵ s⁻¹, 2.79/2.73 eV, **LT95 = 29 h**）、**3Cz2DPhCzBN**（τ_d = 5.7 μs, k_RISC = 11×10⁵ s⁻¹, 2.75/2.64 eV, **LT95 = 200 h**）。同样呈现出 τ_d 最短、k_RISC 最快者寿命极短，而 τ_d 最长者寿命最高（作者提示其与 S₁/T₁ 激子能量相关，但须注明此系列为 D–A 蓝光分子，不同于 1,4-氮硼 MR-TADF）。

### 2. 溶液单色光光解量子产率（Φ_deg）同样无法预测 LT95

- 在 Ar 饱和 THF、450 nm 单色光照射下（Eq. 1），**1–4** 的光解量子产率 Φ_deg **全部低于 1%**：**4 (0.22%) < 1 (0.29%) < 3 (0.68%) < 2 (0.92%)**（`jhun-2025-degradation.pdf#page=3` Table 1，`#page=4, #page=11`）。
- 该排序与器件 LT95（1 > 2 > 3 > 4）**完全脱钩甚至部分倒置**：光解最“稳定”的 **4**（0.22%）器件寿命最短（0.60 h），而光解最“不稳定”的 **2**（0.92%）器件寿命排第二（3.2 h）；且 k_RISC 与 Φ_deg 或 LT95 均无相关性。
- **超荧光敏化体系的同类印证**：Moon/You 等（与 Jhun 2025 同团队）在 TBRb 荧光终端的 TAF-OLED 研究中（Wiki：`polaron-2024-sensitizer-aging`；PDF：`polaron-2024-sensitizer-aging.pdf#page=7` Table 1，`#page=8–9`），测得所有敏化剂单重态光解量子产率 Φ₁ 同样极低：**DABNA-1 (0.39%)、DABNA-2 (0.29%)、4CzIPN (0.50%)、DMAC-DPS (0.70%)、DMAC-TRZ (0.25%)**（对比荧光终端 TBRb 的 Φ₁ = 2.3%、敏化三重态 Φ₃ = 12%），远低于其电化学氧化降解产率。
- **必须划清的体系边界（防止过度外推）**：上述“光解脱钩”结论严格针对 **1,4-氮硼（B–N）型 MR-TADF 与固态器件老化语境**。对于 **羰基型（N/C=O）MR-TADF**，Si 等（*Angew. Chem. Int. Ed.* 2026, 65:e2490607）已证实如 `tDiKTa-GCz`（k_RISC = 1.37×10⁶ s⁻¹）在脱气甲苯中确实会发生由三重态激发态触发的溶剂→羰基氢原子转移（HAT）快速光降解，空气下则被抑制（Wiki：`si-2026-photodegradation`；PDF：`si-2026-photodegradation.pdf#page=1`）。

### 3. 真正决定寿命排序的带电活性物种与可定量预测的电化学指标

- **主导活性物种**：**一电子氧化态的自由基阳离子（M•⁺，即正极化子 positive polaron）**，而非中性激子或自由基阴离子。基于 LUMO 能级判断，1,4-氮硼 MR-TADF 在该主体体系中为电子散射体（故未开展还原电解），而相对于 HT 主体具有 **0.4–0.5 eV 的空穴俘获驱动力**；器件理想因子 `η = [(k_BT/q)·(∂ln J/∂V)]⁻¹` 均 **> 2**，且单载流子器件中仅空穴器件（HOD）随发射体显著变化、电子器件（EOD）无显著变化，确认空穴俘获排序为 **2 > 4 ~ 3 > 1**（`jhun-2025-degradation.pdf#page=4`）。在 `polaron-2024-sensitizer-aging.pdf#page=8` 中，20 wt% DABNA-1 的 HOD（10 V）内俘获空穴通量更占总空穴通量的 **67%**。
- **定量预测器件寿命排序的电化学指标**：**氧化大体积电解的法拉第降解产率（Faradaic yield, FY_ox）**（每转移一摩尔电子所降解的客体分子比例，比 Φ_deg 高出约**两个数量级**，见 `jhun-2025-degradation.pdf#page=4, #page=11` Eq. 2）：
  - **Jhun 2025（MR-TADF 直接器件）**：**FY_ox** 由低到高严格为 **1 (37%) < 2 (46%) < 3 (59%) < 4 (79%)**，与实测 LT95 由长到短（**4.3 h > 3.2 h > 2.9 h > 0.60 h** @ 1,000 cd m⁻²；**5.4 h > 3.3 h ≈ 3.3 h > 2.6 h** @ 5 mA cm⁻²）呈清晰的**单调负线性相关**（Fig. 3d，`jhun-2025-degradation.pdf#page=3, #page=5`）。在准一级动力学 `rate = k·[D•⁺] = exp(−Ea/k_BT)·[D•⁺]` 框架下，**1** 兼有最低 FY_ox 与最低正极化子密度；DFT 数值分析进一步显示副产物 [M–H]⁺ 生成量对环化能垒 **ΔG‡_cyc** 的依赖强于对 [M•⁺] 初始浓度的依赖（`#page=7`）。
  - **Moon/You 2024（TAF 超荧光敏化剂）**：**FY_ox** 同样主导敏化器件寿命——**DABNA-1 (82%)、DABNA-2 (75%)、DMAC-DPS (88%)、DMAC-TRZ (73%)**（均远高于 TBRb 的 FY_ox = 2.1% 和 FY_red = 15%），而长寿命敏化剂 **4CzIPN** 的 FY_ox 仅 **6.0%**（FY_red = 12% < TBRb 的 15%），解释了仅 4CzIPN 能延长 TBRb 器件寿命而其余敏化剂反而缩短寿命的现象（Wiki：`polaron-2024-sensitizer-aging`；PDF：`polaron-2024-sensitizer-aging.pdf#page=7` Table 1，`#page=8–9`）。
  - *条件边界提醒*：氧化阳离子路径不能直接套用于所有器件层或电极性——如双三嗪电子传输/阻挡层研究（Wiki：`kiriyama-mestrz2-degradation`）检验电子电流与激子协同，阴离子键能研究（Wiki：`jhun-2025-degradation` 内引 `dcz-anion-ebl`）分析带负电弱键，须按载流子极性与所在功能层分别论证。

### 4. 分子内化学反应路径与副产物对载流子传输的影响

1. **排除单分子直接断键**：DFT 计算表明，自具有芳环间反键特征的 HOMO 移去一个电子形成 M•⁺ 后，键级升高、分子内 **C–C 单键反而增强**，因此单分子均裂不太可能是主降解路径（`jhun-2025-degradation.pdf#page=4–5`）。
2. **实验确证氧化脱氢环化产物**：
   - 正离子 ESI-MS 在 **4** 的电解液中检出 *m/z* = **810.51 amu** 的 `[4 − 2H]` 特征峰（与理论同位素分布吻合，新鲜样品无此峰）；¹H NMR（300 MHz, CD₂Cl₂）出现非对称芳环新峰，与**独立合成的环化副产物 4′** 一致（`jhun-2025-degradation.pdf#page=4, #page=6` Fig. 4a–b）。
   - 多位点分子 **2 (ν-DABNA)** 检出**单环化、双环化、三环化与四环化**副产物（`#page=4`）。
   - 光谱电化学（1.04 V vs SCE）与 FeCl₃ 化学氧化 **4** 均产生 **500–700 nm 宽吸收带**，与 **4′** 在 0.80 V vs SCE 氧化谱完全一致，锁定环化产物自由基阳离子中间体（`#page=4, #page=6` Fig. 4c–e）。
3. **DFT 反应机理（B3LYP-D3/Def2-TZVP//Def2-SVP，ε = 5.101，`jhun-2025-degradation.pdf#page=5–8` Figs. 5–6, Table 3）**：
   - **决速步（RDS）——分子内自由基环化（A → A-TS → B）**：氧化态 1,4-氮硼核环（core ring）自由基加成至邻近中性悬挂芳环（pendant ring），模型体系 **M** 中 A-TS = **37.42 kcal mol⁻¹**、中间体 B = **31.78 kcal mol⁻¹**。此步使正电荷保留在核环、自旋密度转移至悬挂环，从而激活桥头 C–H 键。
   - **1–4 实算环化能垒与 FY_ox 严格对应（Table 3，`#page=8`）**：
     - **ΔG‡_cyc**：**1 = 38.56 > 2 = 37.19 > 3 = 36.61 > 4 = 35.00 kcal mol⁻¹**；
     - **ΔG_cyc**：**1 = 31.50、2 = 34.29、3 = 30.09、4 = 27.57 kcal mol⁻¹**。
     - 自旋定域度（Mulliken spin density）遵循 **2 < 1 ~ 3 < 4**（**2** 在双并核上 π-共轭最广泛，**4** 最定域）；**3** 的二芳基氨基稳定了核环正电荷，降低环化能垒（注：Table 3 数值差 38.56 − 36.61 = 1.95 kcal mol⁻¹，正文 `#page=7` 叙述为 `2.7 kcal mol⁻¹`，两处原文数字略异，如实并列注明）。
   - **后续不可逆脱氢芳构化路径比较（模型体系 M）**：
     - path a（中性 Host 去质子化）：C′-TS1 = **46.42 kcal mol⁻¹**（生成 [M–H]•, 40.35 kcal mol⁻¹）——偏高；
     - path b（中性 Host 的 HAT）：C′-TS2 = **54.40 kcal mol⁻¹**（生成 [M–H]⁺, 32.99 kcal mol⁻¹）——偏高；
     - path d（Host•⁺ 向 M•⁺ 加氢生成 MH⁺）：能垒 **53.1 kcal mol⁻¹**（`#page=6` 正文；Fig. 5 标注 `~47 kcal/mol`），且未检出产物——不利；
     - **path c（主路径，与氧化态 Host•⁺ 反应）**：加合物 C（23.76 kcal mol⁻¹）→ **C-TS（26.16 kcal mol⁻¹，步垒仅 2.4 kcal mol⁻¹）**发生几乎无能垒且高度放热的不可逆自由基偶联 HAT，生成闭壳层 [M–H]⁺ + [HostH]⁺（**−4.62 kcal mol⁻¹**）；随后经加合物 E（−3.83 kcal mol⁻¹）→ E-TS（4.84 kcal mol⁻¹，步垒 **8.7 kcal mol⁻¹**）去质子化至 F（−10.30 kcal mol⁻¹），最终生成净脱氢环化产物 **[M–2H]**（总 ΔG = **−9.60 kcal mol⁻¹**）。
4. **副产物（4′）对器件载流子传输的真实影响——不是激子猝灭剂，而是空穴陷阱！**
   - 独立合成的 **4′** 发射光谱相对 **4** 仅轻微红移 **30 nm**，且仍保持**强发光（robust emission）**；**1–4** 器件老化至 LT80 和 LT50 时 EL 光谱均几乎保持不变，排除了副产物通过猝灭激子或充当非辐射复合中心直接致衰的传统假设（`jhun-2025-degradation.pdf#page=7`）。
   - **4′ 的 HOMO 比母体 4 更浅（shallower HOMO）**，在发光层中形成**电荷（空穴）载流子陷阱**，导致器件工作过程中电流密度逐步下降、驱动电压持续上升（电压爬升趋势与 LT95 及 FY_ox 粗略相关），进而引起亮度、功率效率和 EQE 衰退（`jhun-2025-degradation.pdf#page=7–8`）。

---

## 二、 同位素效应级别与跨文献氘代寿命增益的严格对账

### 1. 模型发射体（1 vs 1D）的同位素效应幅度、级别及决速步本质

在 Jhun 等的模型验证实验中（`jhun-2025-degradation.pdf#page=3, #page=8–10`）：
- **取代位置与氘代率**：**1D** 由 *N*¹,*N*¹,*N*³,*N*³-tetrakis([1,1′-biphenyl]-4-yl-*d*₉)-2-chlorobenzene-1,3-diamine 合成，ESI-MS 确定为 C₅₄H₁₀D₂₇BN₂，原文注明氘代率 **~80%**（仅外围联苯取代基部分氘代，`#page=10`）。
- **定量电化学与器件老化幅度**：
  - 氧化电解法拉第产率 **FY_ox**：**1 = 37% → 1D = 30%**（绝对下降约 **7 个百分点**，比值 **37/30 ≈ 1.23**）；单色光光解 Φ_deg：0.29% → 0.18%（`#page=3` Table 1，`#page=8–9` Fig. 7b）。
  - 同架构恒流器件（1,000 cd m⁻²）：0.01 mA cm⁻² 下 EQE 由 **23.1% 略升至 24.0%**，滚降曲线几乎重合；**LT95 约 4.3 h，较同批对照 1 提高约 20%（约 1.2×）**，高于 LT 测量误差（±0.1%）（`#page=8–9` Fig. 7c–f）。
- **同位素效应级别与计算依据**：**二级动力学同位素效应（secondary KIE）**。DFT 计算表明，从 **1** 到 **1D**，决速步环化活化自由能垒 ΔG‡_cyc 的振动校正仅 **0.06 kcal mol⁻¹**，对应理论 **KIE = 1.1**（`#page=8`）。
- **为何未出现显著的一级 KIE**：
  - 显著的一级动力学同位素效应（primary KIE）要求反应的**决速步直接涉及 C–H/C–D 键的断裂或形成**。
  - 在上述氧化脱氢环化机理中，**决速步是分子内自由基环化（A → A-TS → B），成键本质是新 C–C 键的生成（涉及反应碳中心杂化状态改变），而并不直接断裂或形成 C–H/C–D 键**；真正涉及 C–H/C–D 键断裂的氢原子转移（HAT）发生在决速步之后、能垒极低（path c 步垒仅 2.4 kcal mol⁻¹）且高度放热不可逆的步骤中。因此，用 D 替换 H 无法大幅抬高决速步势垒，只能通过次级振动频率/零点能差异产生微弱的**二级 KIE（~1.1–1.2 倍）**。
- *版本演进备注（Arm C 核查发现）*：该研究的 Research Square 第一版预印本（`jhun-2025-degradation-research-square-v1.pdf#page=4, #page=12`）曾将 **1D** 寿命提升归因于“改变氢原子转移（HAT）动力学”；正式发表版（`jhun-2025-degradation.pdf#page=1–2, #page=8`）已明确修正为**决速步分子内 C–C 成键环化的二级 KIE**。合并引用时必须以正式发表版机理表述为准且仅计一次（Wiki：`jhun-2025-degradation`）。

### 2. 与跨文献 1.7×–7.15× 氘代寿命增益是否矛盾？——跨文献实测数据总表

**结论：并不矛盾。** 跨论文出现的 1.1×/1.2× 到 1.7×–7.15×（乃至表面上更高的组合倍数）源自**完全不同的分子母核与主导降解路径、氘代位点与氘代比例、薄膜致密化/非辐射抑制带来的电流降低效应，以及不同的架构与寿命测试/外推口径**。

| 文献（Wiki `slug` / PDF 页码） | 发射体／敏化剂体系与类型 | 氘代位置与比例 | 发光层架构／主体（寿命组） | 初始亮度 L₀ / 驱动口径 | 寿命终点 | **对照 → 氘代值（实测 vs 外推）** | **纯氘代倍数** | 严禁混计的另组数值／口径陷阱 |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| **Jhun 2025**（`jhun-2025-degradation`；`jhun-2025-degradation.pdf#page=3,8–10`） | **1 vs 1D**（蓝光 1,4-氮硼 MR-TADF） | 外围联苯部分氘代（~80% D，C₅₄H₁₀D₂₇BN₂） | 1.5 wt%，HT:ET (6:4) 双极主体，直接器件 | 1,000 cd m⁻²，恒流 | **LT95** | **1D ≈ 4.3 h**（较同批 **1** +~20%，**实测**） | **≈1.2×** | Fig. 7f 未印出同批 **1** 的绝对小时数；FY_ox 37%→30%（1.23×） |
| **Wang 2024**（`wang-2024-deuterated-dbf`；`wang-2024-deuterated-dbf.pdf#page=9–11` Table 3） | **1 → 2 → 3**（绿光 DBF 修饰 BN MR-TADF） | **1** 未氘代；**2** 仅氘代 DBF；**3** DBF+BN 骨架均氘代 | `mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端` | 35 mA cm⁻² 加速测，标 1,000 cd m⁻² | **LT80** | **3.4 h → 5.7 h → 24.3 h**（Table 3ᵃ） | **2/1 = 1.68×；3/1 = 7.15×；3/2 = 4.26×** | **97.1 h** 是 **3** 换用 4-doped 混合主体 `SiCzCz:SiTrzCz2`+`BCFN`/`mSiTrz`/`DPPyA:Liq` 的结果，不可计作氘代增益！ |
| **Quan 2025**（`quan-2025-deuterated-odabna`；`quan-2025-deuterated-odabna.pdf#page=7–8` Table 2, Fig. 6） | **ω′-DABNA vs ω′-DABNA-D**（绿光 MR-TADF） | 部分氘代（同母核） | 二元 `DMIC-TRZ`（0.5 wt%） | 1,000 cd m⁻² | **LT80** | **188 → 321 h（实测）** | **1.71×** | 文内另提轻度氘代 `DBN-NaPh-d/DBN-NaPh` 仅 **1.1×**（底层详表当前通道未记载） |
| **Quan 2025 (PSF)**（同上 `#page=7–8`） | **ω′-DABNA vs ω′-DABNA-D** + Ir(ppy)₃ | 同上 | 加入 Ir(ppy)₃ 磷光敏化（PSF） | **5,000 cd m⁻²**（实测）→ **1,000 cd m⁻²**（**外推, n = 1.7**） | **LT80** | **236 → 394 h（实测）**；外推 **3,641 → 6,078 h** | **1.67×** | 外推绝对值放大 **15.4×**，严禁与二元 188/321 h 实测值混排 |
| **Quan 2026**（`quan-pab-deuteration`；`quan-pab-deuteration.pdf#page=2,4,6` Table 2） | **PAB vs PAB-d**（深蓝 MR-TADF） | 总体氘代率 **93%** [D/(D+H)] | 1 wt% `SiTrzCz₂` 双极主体（非敏化寿命组） | **1,000 cd m⁻²**（实测）→ **100 cd m⁻²**（**外推, n = 1.75**） | **LT50** | **5.8 → 10.2 h（实测）**；外推 **326 → 574 h** | **1.76×**（原文约 1.8×） | 外推放大 **56.2×**；PLQY 87%→95% 测自 `3 wt% PPF` 膜，效率表 `BO5TCz` TSF 亦非寿命架构 |
| **Huang 2023（预印本 RS v1）**（`huang-2023-perdeuteration-preprint`；`huang-2023-perdeuteration-preprint.pdf#page=4,7,9` Table 2） | **5CzBN / D-5CzBN**；**5tCzBN / D-5tCzBN**（D–A 蓝光 TADF） | 全氘代（**99.9 D%**；**92.0 D%**） | `SiCzCz:SiTrzCz2:emitter` (53:27:20 wt%) | 1,000 cd m⁻²，恒流 | **LT80** | 5CzBN：**74 → 210 h**；5tCzBN：**390 → 949 h**（**实测**） | **2.84×**；**2.43×** | `TSF-A` (398 h)、`TSF-B` (**1,365 h**)、`BD-02` 磷光对照 (505 h) 涉及**改用 ν-DABNA 超荧光架构**，非单纯氘代倍数 |
| **Jung 2023**（`jung-2023-deuterated-sensitizer`；`jung-2023-deuterated-sensitizer.pdf#page=4,7–9` Table 3） | **DPA-BO** 系列（D–A TADF 敏化剂） | 供体 10 D (`d-DPA-BO`)；受体 8 D (`DPA-d-BO`)；双氘代 18 D (`d-DPA-d-BO`) | `mCBP`：10 wt% BN3 + 15 wt% 敏化剂（橙黄 572 nm） | 1,000 cd m⁻²（Table 3 注 `projected`） | **LT90** | **12.3 → 15.4 → 19.1 → 23.4 h** | **1.25× / 1.55× / 1.90×** | 相对无敏化 BN3（1.1 h）的 **~20×** 源自 TADF 敏化而非氘代；另 `t-Bu-v-DABNA` 蓝光组 **LT50 = 19.7 → 27.3 h (1.39×)** 存在正文写 `100 cd m⁻²` vs Table 3 表注写 `projected at 1000 cd m⁻²` 的**原文矛盾**！ |
| **BN-pCzPhD 2026**（`bnpczphd-2026-deuterated-donor`；`bnpczphd-2026-deuterated-donor.pdf#page=2–4`） | **BN-pCzPh vs BN-pCzPhD**（绿光 MR-TADF） | 外围对位给体靶向氘代 | 固定 6 wt% 直接绿光器件 | 1,000 cd m⁻² | **LT50** | **1.43 → 3.73 h** | **2.61×** | EQE_max 33.6%→37.6%，但 1,000 cd m⁻² 下仍仅 13.5%→14.7%（无敏化滚降剧烈） |
| **Song 2026**（`oled-stability`；`song-2026-anthracene-tsct.pdf#page=2,7–9`） | **U-NBN-tCz / D-**；**U-OBN-tCz / D-**（蒽桥 TSCT MR-TADF） | 外围/靶向氘代 | `BH02 / 3 wt%` TTU 荧光器件 | 1,000 cd m⁻² | **LT80** | NBN：**24.17 → 93.9±10.0 h**（代表曲线 92.00 h）；OBN：**44.52 → 147.0±12.0 h**（代表曲线 142.77 h） | **3.89×**（单曲线 3.81×）；**3.30×**（单曲线 3.21×） | 严禁与同文另一套 ~20% EQE 的 TADF 效率器件拼接 |
| **Lee 2025**（`lee-2025-dipt-deuterated-sensitizers`；`lee-2025-dipt-deuterated-sensitizers.pdf#page=7`） | **Di-Pt-CH3 (B1)** vs **Di-Pt-CD3 (C1)** vs **Ir(cb)3 (A1)** | NHC 配体甲基 -CH₃ → -CD₃ | 混合主体 PhOLED / PS-TADF（ν-DABNA 终端为 A3/C3） | 1,000 cd m⁻² | 未在已核正文第 7 页标明精确 LTx 符号与小时数 | 正文仅报相对倍数：**C1/B1 = 2.6×**；C1/A1 = 4.7×；C2/A2 ≈ 4× | **2.6×**（纯氘代轴） | 相对 `Ir(cb)3` 的 **4.7× / ~4×** 混入了更换金属敏化剂的效应 |

*ᵃWang 2024 原文细节备注*：`wang-2024-deuterated-dbf.pdf#page=9` 正文一处将化合物 **1** 写为 `3.1 h`，紧接着同段又写 `1 (3.4 h)`，Table 3（`#page=11`）实列 **3.4 / 5.7 / 24.3 h**；Table 3 的 EQE 三列中中间列未在表注写明亮度口径。另如 Wiki `targeted-donor-azepine-deuteration` 提示，Chen 2025 中 `tCzPAzBN-d10` 的 LT50 = 86 h（@ 1,000 cd m⁻²）系专门寿命器件堆栈，不能与 40.1% EQE 的 DMACPTC 敏化效率器件混为同一台样品。

### 3. 为何 Jhun 2025 的二级 KIE（~1.1–1.2×）与 1.7×–7.15× 增益在科学上自洽？

1. **氘代位点是否直击反应核心／骨架振动模态**：Jhun 2025 的 **1D** 仅部分氘代外围联苯（~80%），且其氧化环化决速步为 C–C 成键；相比之下，**Wang 2024** 从仅氘代外围 DBF（**1.68×**，与部分外围氘代量级相近）跃升到**同时氘代 1,4-氮硼（BN）母核（7.15×）**，清晰证实了母核核心位点与外围取代位点截然不同的增益幅度。但正如 Wiki `deuteration-lifetime-location` 警示，各研究骨架与配方不同，不能单凭 7.15× vs 1.71× 给氘代位置排普适优先级，必须做同母体、相近氘代比例的位置对照并同步追踪降解产物。
2. **多重 C–D 键累加效应与热力学/动力学路径差异**：在涉及质子/氢原子攫取或高振动态键解离主导的其他骨架中（如 **Jung 2023** 中 10/8/18 个 C–D 键，单个 C–D 键 BDE 仅高 ~0.1 eV 且 C–N 键反而略弱化；**Quan 2026 PAB-d** 的 93% 总体氘代率；**Huang 2023** 的 92.0%–99.9% 全氘代），多重 C–D 键通过降低高振动能级布居、抑制质子攫取及后续加合物形成产生累加稳定效应（`jung-2023-deuterated-sensitizer.pdf#page=4`；`huang-2023-perdeuteration-preprint.pdf#page=2`；`quan-pab-deuteration.pdf#page=3–4`）。
3. **非同位素反应动力学的薄膜与器件级次级耦合收益**：氘代常同步伴随**薄膜堆积致密化、载流子传输平衡改善与 PLQY 提高**——例如 **Wang 2024** 测得薄膜密度随氘代从 **1.206 → 1.216 → 1.325 g cm⁻³** 递增并改善 HOD/EOD 电流平衡（`wang-2024-deuterated-dbf.pdf#page=9–10`）；**Quan 2026 PAB-d** 薄膜 PLQY 从 **87% → 95%**；**Huang 2023** D-5CzBN/D-5tCzBN 的溶液 PLQY 从 **0.75/0.87 → 0.88/0.96**，器件 EQE_max 由 **25.8%/26.0% → 29.0%/29.2%**。高效率意味着相同亮度下所需驱动电流密度 **J** 更低，通过非线性加速关系可直接额外放大工作寿命。

### 4. 跨论文整合氘代寿命增益倍数时必须严格剥离的四类口径混淆

1. **器件架构、主体与敏化剂变更**：绝不能把换用复合混合主体/新传输层（如 Wang 2024 的 **24.3 h → 97.1 h**）、引入 TADF/磷光敏化（如 Jung 2023 相对无敏化 BN3 的 **~20×**、Huang 2023 TSF-B 的 **1,365 h**）、更换金属配合物中心（如 Lee 2025 相对 Ir(cb)₃ 的 **4.7×**）或分开优化的“效率堆栈 vs 专门寿命堆栈”（如 Quan 2026 的 PPF/BO5TCz vs SiTrzCz₂；Chen 2025 的 tCzPAzBN-d10；Song 2026 的 TADF vs TTU）混算为氘代增益。
2. **初始亮度 L₀ 与驱动电流口径差异**：不同论文起测点横跨 **100、1,000、5,000 cd m⁻²** 或固定电流密度（如 Jhun 2025 中 **4** 在 1,000 cd m⁻² 下 LT95 = 0.60 h 而在 5 mA cm⁻² 下 = 2.6 h），以及单代表曲线 vs 多次重复均值（Song 2026：142.77 h vs 147.0 ± 12.0 h）。同时须核查正文与表注是否一致（如 Jung 2023 蓝光组 LT50 的 `100 cd m⁻²` vs `projected at 1000 cd m⁻²`）。
3. **寿命衰减终点差异（LT95 / LT90 / LT80 / LT50）**：Jhun 2025 采用极早期终点 **LT95**（仅衰减 5%），而大多数氘代研究报 **LT80**、**LT90** 或 **LT50**。随着载流子陷阱（如环化副产物 **4′**）持续累积、电压漂移加剧，不同退化阶段对抑制副反应或改善电荷平衡的敏感度并非恒定；即使两个不同终点的倍数接近（如 PAB-d 的 **1.76× LT50** 与 ω′-DABNA-D 的 **1.71× LT80**），也不能据此认定二者降解路径相同（Wiki：`deuteration-lifetime-location`）。
4. **实测寿命 vs 亮度加速外推口径（及外推指数 n）**：严格区分原位实测与使用 `LT(L_target) = LT(L₀) × (L₀ / L_target)^n` 换算的值。例如 Quan 2025 PSF 用 **`n = 1.7`** 将 5,000 cd m⁻² 实测（236 / 394 h）放大 **15.4×** 外推至 1,000 cd m⁻²（3,641 / 6,078 h）；Quan 2026 PAB 用 **`n = 1.75`** 将 1,000 cd m⁻² 实测（5.8 / 10.2 h）放大 **56.2×** 外推至 100 cd m⁻²（326 / 574 h）。外推虽在同论文内保持比值不变，但会剧烈放大绝对小时数并引入指数假设误差，跨文献比较时必须统一对齐到**同一 L₀、同一 LTx、同为实测**的同条件配对差值。

---

## 三、 当前授权数据源未记载／待核明细汇总
- `jhun-2025-degradation.pdf`：Fig. 7f 中同批对照组 **1** 的精确 LT95 小时数值（仅正文述及 **1D** 约 4.3 h、较 **1** 提升约 20%）、**1D** 在 5 mA cm⁻² 下的 LT95 数值，当前授权正文未记载。
- `quan-2025-deuterated-odabna.pdf` 与 `quan-pab-deuteration.pdf`：文中顺带引用的轻度氘代对比组 `DBN-NaPh-d / DBN-NaPh`（1.1×）之原始实验细节与支持信息 Table S7，当前通道未收录。
- `wang-2024-deuterated-dbf.pdf`：Table 3 中 EQE 三项数据的中间列对应亮度条件，原表注未记载。
- `lee-2025-dipt-deuterated-sensitizers.pdf`：已核正文第 7 页仅给出 1,000 cd m⁻² 下的相对寿命倍数（C1/B1 = 2.6×、C1/A1 = 4.7×、C2/A2 ≈ 4×），未印出精确 LTx 终点符号与绝对小时数，当前通道未记载该项。
- *核心来源索引*：Wiki `oled-stability`、`deuteration-lifetime-location`、`deuteration-isotope`、`targeted-donor-azepine-deuteration`、`jhun-2025-degradation`、`polaron-2024-sensitizer-aging`、`mamada-blue-tadf-durability`、`si-2026-photodegradation`、`wang-2024-deuterated-dbf`、`quan-2025-deuterated-odabna`、`quan-pab-deuteration`、`huang-2023-perdeuteration-preprint`、`jung-2023-deuterated-sensitizer`、`bnpczphd-2026-deuterated-donor`、`lee-2025-dipt-deuterated-sensitizers`；对应核查 PDF 文件与页码锚点均已逐项随文标注。