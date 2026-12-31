以下基于 **Wiki 知识网络（`mr-tadf` 页面与 `desk8.sqlite3`）与对应原始 PDF 电子页码回查**，分三个层面系统回答含硼多重共振（MR-TADF）骨架亲电硼化分流、空间位阻关环/后期双硼化扩环的效率–寿命权衡，以及后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛。所有结论均同步标注 Wiki `slug` 与回查核实的 PDF 文件名、`#page=N` 及图表号；对当前授权通道中确实未收录的底层细分数值（如仅存于 SI 或未提取的图像内数值），均如实注明“当前通道未记载该项”。

---

## 一、同一前体的反应条件分流与非经典断键硼化

### 1.1 大环芳胺前体 `ACCz` 的试剂/温度翻转：腔内 C–H 硼化 vs 外围非经典 C–Me 断键硼化

Keshri、Nomura 与 Yasuda 以同一咔唑基官能化氮杂杯[3]芳烃（azacalix[3]arene）大环前体 **`ACCz`**（经 3 步 Pd 催化 C–N 交叉偶联制得，总产率约 30%）作为共用底物，通过更换三卤化硼试剂种类与调控温度，彻底翻转了“腔内”与“外围”硼化的区域选择性，并以单晶 XRD 确证了两种位置异构体 **`in-B-ACCz`** 与 **`ex-B-ACCz`**（出处：Wiki `keshri-2025-accz`、`regioselective-borylation`；PDF `keshri-2025-accz.pdf#page=2` Fig. 1 与 `#page=6` Experimental Section）。

| 目标产物 | 硼化试剂与当量 | 溶剂与反应条件（第一步 / 碱处理第二步） | 产率分布（分离产率） | 成键位置与晶体构象 |
| --- | --- | --- | --- | --- |
| **`in-B-ACCz`**（腔内） | `BBr3`（3 mL, 30 mmol，**~30 equiv.**；相对 `ACCz` 850 mg, 1.03 mmol） | 1,2-二氯苯（12 mL；注：原文 p.2 误拼为 *1,2-dichlorobanzene*，p.6 为 *1,2-dichlorobenzene*），密封高压管，**220 °C, 24 h** / 0 °C 加 *i*-Pr2NEt（5 mL），**130 °C, 15 h** | **`in-B-ACCz` 17%**（145 mg）；若降至 **160 °C**，腔内硼化**完全不进行**，未获 `in-B-ACCz` | 三条腔内 C–H 转化为 C–B，构成近平面的硼中心 4,8,12-三氮杂三角烯核，外围 Mes 与 Cz 显著扭曲 |
| **`ex-B-ACCz`**（外围） | `BI3`（3.8 g, 9.74 mmol，**2 equiv.**；相对 `ACCz` 4.00 g, 4.87 mmol） | 1,2,4-三氯苯（25 mL），Schlenk 管，**160 °C, 24 h** / 0 °C 加 *i*-Pr2NEt（10 mL），**室温, 4 h** | **`ex-B-ACCz` 29%**（1.15 g）+ 仅痕量 **`in-B-ACCz` ≈1%** | 硼嵌入外围咔唑基与大环苯环间；腔内 3 个氢原子位阻拥挤导致高度扭曲构象（C1–H 与 C2–H 同向朝上，C3–H 朝下） |

- **非经典碳–碳断键成键机理（C–Me 脱甲基亲电硼化）**：
  - `in-B-ACCz` 经经典串联硼杂 Friedel–Crafts 反应，将腔内 3 个 C–H 键转化为 3 个 C–B 键（HRMS `C59H53BN4`，理论/实测 `828.43 / 828.43`）。
  - `ex-B-ACCz` 则经历了**非经典的亲电 C–Me 断键硼杂 Friedel–Crafts 成环路径**：外围第一步硼化生成含 **`–BI2`** 基团的中间体，其足够高的亲电性驱动了相邻均三甲苯基（Mes）的**邻位脱甲基化（*ortho*-demethylation）**，伴随 C–Me 键断裂形成新 C–B 键（HRMS `C58H51BN4`，理论/实测 `814.42 / 814.41`，较 `in-B-ACCz` 净少 `CH2` 单元，定量证实了其中 1 处 C–B 键是以脱除甲基碳–碳键而非脱氢的方式建立）（出处：`keshri-2025-accz`；`keshri-2025-accz.pdf#page=2, #page=6`）。
- **构象翻转与前线轨道调控边界**：
  - DFT 构象分析显示 `ACCz` 存在两个热力学近简并的基态构象——局域极小值 **A** 与全局极小值 **B**，能量差仅 **1.24 kJ mol⁻¹**，A→B 翻转活化能仅 **7.75 kJ mol⁻¹**，在反应温度下处于热平衡共存。**构象 B** 的 HOMO 主要集中于腔内氨基邻位（利于腔内硼化），而**构象 A** 的 HOMO 最大分布转至外围咔唑基邻位（利于外围硼化）。但作者明确声明：仅从部分硼化中间体的相对吉布斯自由能（SI Figs. S6–S7）**尚难以单独完整解释**该独特的区域选择性翻转（注：Fig. 2 中图形标注的具体 SOC 矩阵元数值与 SI 中间体能量数值，当前通道 PDF 文本层未提取出/未收录，标记为“当前通道未记载该项”）（出处：`keshri-2025-accz`；`keshri-2025-accz.pdf#page=3` Fig. 2）。

### 1.2 内外硼化位置异构体的 FWHM（nm vs eV）与 $k_{\mathrm{RISC}}$ 倍数反差

按 Table 1 在**脱氧甲苯溶液（$10^{-5}$ M）**中的统一测量口径（出处：`keshri-2025-accz`；`keshri-2025-accz.pdf#page=4` Table 1、`#page=5` Fig. 4）：

| 化合物（口径：脱氧甲苯 $10^{-5}$ M） | $\lambda_{\mathrm{abs}}$ (nm) | $\lambda_{\mathrm{PL}}$ (nm) | FWHM (nm / **eV**) | $\Phi_{\mathrm{PL}}$ / $\Phi_p$ / $\Phi_d$ (%) | $\tau_p$ (ns) / $\tau_d$ ($\mu$s) | $k_r$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{ISC}}$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{RISC}}$ ($10^5\text{ s}^{-1}$) | $\Delta E_{\mathrm{ST}}$ (eV) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`ACCz`**（前体对照） | 342 | 395 | 50 / **0.39** | 10 / 10 / ≈0 | 2.8 / – | 3.6 | – | – | 0.53 |
| **`in-B-ACCz`**（腔内） | 380 | 394（紫光） | **20 / 0.16** | 37 / 35 / 2 | 3.5 / 37 | 2.9 | 5.5 | **0.02** ($2.0\times 10^3\text{ s}^{-1}$) | 0.17 |
| **`ex-B-ACCz`**（外围） | 410, 440 | 463（蓝光） | **30 / 0.17** | 97 / 32 / 65 | 3.5 / 22 | 2.6 | 5.8 | **1.4** ($1.4\times 10^5\text{ s}^{-1}$) | 0.13 |

1. **波长单位（nm）与能量单位（eV）的显著反差**：若仅以波长带宽比较，外围硼化的 `ex-B-ACCz`（**30 nm**）比腔内硼化的 `in-B-ACCz`（**20 nm**）宽了 **1.5 倍（+10 nm）**，看似谱纯度明显退化；但换算至能量尺度后，两者实际上几乎完全相当——**0.17 eV vs 0.16 eV**（仅差 **0.01 eV**，约 6%），核心物理原因在于 `ex-B-ACCz` 发光峰从紫光 **394 nm** 红移至蓝光 **463 nm**（由 $\Delta E \approx (hc/\lambda^2)\Delta\lambda$ 可知，长波端同等能量展宽对应更大的波长跨度）。
2. **$k_{\mathrm{RISC}}$ 的数量级反差**：按 Table 1 报告值计算，`ex-B-ACCz` 的 **$k_{\mathrm{RISC}} = 1.4\times 10^5\text{ s}^{-1}$** 是 `in-B-ACCz`（**$0.02\times 10^5\text{ s}^{-1}$**）的 **70 倍**（高出超过 1 个数量级），同时驱动延迟荧光量子产率 $\Phi_d$ 从 **2%** 跃升至 **65%**、总 $\Phi_{\mathrm{PL}}$ 从 **37%** 提升至 **97%**（`in-B-ACCz` 因 $\Delta E_{\mathrm{ST}}=0.17$ eV 偏大而发生严重三重态非辐射失活）。作为延伸结果，作者仅对 `ex-B-ACCz` 制作了无敏化直接蓝光 OLED（2 wt% `ex-B-ACCz:mCBP`），实现 EL **466 nm / 33 nm**（@100 cd m⁻²），CIE **(0.12, 0.11)**，$\mathrm{EQE}_{\max}$ = **23.1%**，@100 / @1,000 cd m⁻² 分别为 **20.9% / 13.0%**（`keshri-2025-accz.pdf#page=5`；`in-B-ACCz` 器件数据当前通道未记载）。

### 1.3 含溴稠环吲哚咔唑前体 `IDCz-Br` 的一锅温度分流硼化

Lee、Yang 与 Yasuda 在含溴 5,11-二氢吲哚[3,2-*b*]咔唑前体 **`IDCz-Br`** 的一锅锂化–过量 `BBr3` 硼化–关环反应中，实现了单硼绿光 **`BN-G`** 与双硼区域异构体黄光 **`BN-Y`**、红光 **`BN-R`**（注：此 `BN-R` 指 Lee 等 2026 双硼分子，须与 Cai 等 2023 同名分子区分）的同步分流制备（出处：`lee-2026-bn-gyr-one-pot`、`late-stage-borylation`；`lee-2026-bn-gyr-one-pot.pdf#page=2, #page=4, #page=5, #page=6, #page=8`）。

- **温度调控单硼/双硼分流产率**：
  - **165 °C**：单硼 `BN-G` **15%**，双硼 `BN-Y` **10%**，双硼 `BN-R` **6%**。
  - **135 °C**：单硼 `BN-G` 升至 **27%**（+12%），双硼 `BN-Y` 降至 **8%**，双硼 `BN-R` 骤降至 **1%**。
  - 机理上，卤素–锂交换物种与过量 `BBr3` 生成双硼化中间体 `Int-1` 后，第一步与随后的分子内亲电成键优先发生于外侧三苯胺位点（`Int-2`），直至后期在中心 IDCz 核上分叉生成能量相近的 `Int-8` 与 `Int-9`，分别演化为 `BN-Y` 与 `BN-R`（另一种假设产物 `BN-X` 计算更不稳定，未检出）。**当前通道边界说明**：具体锂化试剂、碱、溶剂名称及 `BBr3` 精确当量仅载于 SI，主文 PDF 未列出（当前通道未记载该项）。
- **单晶扭转、光物理（含单位与正文/表格差异核查）与直接器件**：
  - 单晶 C1–C2–B1–C3 二面角：`BN-G` 为 **21.4°**，`BN-Y` 为 **18.8°**（两者均为 $(P)/(M)$ 消旋堆积）；`BN-R` 为内消旋双螺旋，含一对反向螺旋单元（**±15.2°**）。
  - 脱氧甲苯（$10^{-5}$ M）中 `BN-G` / `BN-Y` / `BN-R` 的 $\lambda_{\mathrm{PL}}$ 与 FWHM（nm / meV）分别为 **516 nm（20 nm / 92 meV）**、**538 nm（19 nm / 81 meV）**、**594 nm（22 nm / 76 meV）**，计算总 Huang–Rhys 因子 $\Sigma S_i$ 从 **2.24** 依次降至 **1.57** 和 **1.49**；1 wt% `mCBP`（Film A）与 1 wt% `DMIC-Trz`（Film B）膜下 $\Phi_{\mathrm{PL}}$ 均达 96%–≈100%、FWHM ≤25 nm。**口径核查**：正文笼统概括 $k_{\mathrm{RISC}}$ 为 $10^4\text{–}10^5\text{ s}^{-1}$，但 Table 1 九行实测值为 **$3.3\times 10^3\text{–}2.0\times 10^4\text{ s}^{-1}$**（如脱氧甲苯为 3.3 / 17 / 5.2 × 10³ s⁻¹）。
  - 直接 OLED 寿命（此处指标为 **LT50** 而非 LT80，且两组起始亮度不同）：`mCBP` 组（Film A，$V_{\mathrm{on}}=3.8\text{–}3.9$ V）$\mathrm{EQE}_{\max}$ = **30.9% / 35.3% / 34.0%**（@1,000 cd m⁻² 为 10.9% / 14.5% / 12.2%），**LT50 @ $L_0=200\text{ cd m}^{-2}$ = 36 / 43 / 38 h**；双极 `DMIC-Trz` 组（Film B，$V_{\mathrm{on}}=2.6$ V）$\mathrm{EQE}_{\max}$ = **27.2% / 31.1% / 30.3%**（@1,000 cd m⁻² 为 10.4% / 20.4% / 11.0%），**LT50 @ $L_0=1,000\text{ cd m}^{-2}$ = 1,101 / 2,478 / 1,561 h**（`lee-2026-bn-gyr-one-pot.pdf#page=6, #page=8` Table 1–2）。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 2.1 `23cIC` 桥连双硼骨架的内/外向异构关环与螺旋手性调控

Fan 等（清华大学段炼、张东东团队）首次以 **indolo[2,3-*c*]carbazole（`23cIC`）** 作为多氮桥接单元连接两个硼发光核，在无水二甲苯的一锅串联 Friedel–Crafts 硼化中，利用电子效应与外围空间位阻实现了 *exo* 与 *endo* 双硼异构关环的精准切换（出处：`fan-2026-23cic-borylation`、`regioselective-borylation`；`fan-2026-23cic-borylation.pdf#page=2–8`）。

- **位阻引导的关环方向反转**：
  - DFT、静电势（ESP）与双描述符计算表明，**第一步硼化**在动力学上优先进攻负电荷密度最高的 `23cIC` **中心苯环**。
  - **第二步硼化**出现明显位阻分流：
    - 当外围取代基位阻较小（叔丁基体系 **`Tbu-exo`**）时，第二个硼化基团向**侧边苯环**旋转关环（*exo* 构型）同时兼具**热力学与动力学双重优势**（规避空间位阻，且避免进攻吸电子硼原子的邻位），得到无对称性（$C_1$，NMR 信号数约翻倍）的绿光分子 **`Tbu-exo`**。
    - 当外围引入超大位阻取代基 **`R1 = adamantan-1-yl`（1-金刚烷基）** 与 **`R2 = 3,5-di-tert-butylphenyl`（3,5-二叔丁基苯基）** 时，剧烈空间排斥翻转了第二步选择性，使两个硼原子同时键合在中心苯环互为邻位的 **`Ad-tph-endo`** 成为**动力学优势主产物**，构筑出 **$C_2$ 对称**的扭曲硼氮 **[7]螺烯（[7]helicene）**骨架，单晶螺旋扭转角高达 **42.1°**（`fan-2026-23cic-borylation.pdf#page=3`）。
  - *（边界提示：该 PDF 正文未给出 `Tbu-exo` 与 `Ad-tph-endo` 的分离产率及具体硼化试剂当量/温度，均导向 SI，当前通道未记载该项；同时需注意两者外围取代基亦不相同，光谱差异不能 100% 归因于关环方向。）*
- **螺旋手性锁死与圆偏振光电性能**：
  - 巨大外围位阻使 `(P/M)-Ad-tph-endo` 构型翻转过渡态高度扭曲拥挤，计算外消旋化吉布斯自由能垒高达 **90.0 kcal/mol**（`fan-2026-23cic-borylation.pdf#page=6` Fig. 3e）。手性 HPLC 拆分纯度达 99.8% $(P)$ / 99.7% $(M)$，初始 ***ee* = 99.6% / 99.3%**；在模拟真空蒸镀（**250 °C, $1.3\times 10^{-4}$ Pa**）后，残留样品纯度仍 >99.5%，***ee* = 99.3% / 99.2%**，确认无显著热消旋。
  - 溶液（$1\times 10^{-5}$ M 甲苯）CPL 不对称因子 **$g_{\mathrm{lum}}$ = $+3.60\times 10^{-3}$ $(P)$ / $-3.61\times 10^{-3}$ $(M)$**；磷光敏化蒸镀黄光 CP-OLED（`DMIC-TRZ: 12 wt% PO-01: 1 wt% emitter`）在 1,000 cd m⁻² 下给出 **568 nm / 33 nm**（正文 p.7 另述 CPEL 峰位为 587 nm，存在原文差异须保留注记），$\mathrm{EQE}_{\max}$ / @1,000 / @10,000 cd m⁻² 为 **30.8% / 28.3% / 24.8%** $(P)$ 与 **29.8% / 27.9% / 24.2%** $(M)$，$L_{\max}$ 达 **$3.04\times 10^5$ / $2.91\times 10^5\text{ cd m}^{-2}$**，峰位 **$g_{\mathrm{EL}}$ = $1.0\times 10^{-3}$ $(P)$ / $0.9\times 10^{-3}$ $(M)$**。
  - **关键光物理与口径警示**（Table 1，`#page=6`；甲苯 $1\times 10^{-5}$ M, 298 K）：`Tbu-exo` 为 524 nm / 20 nm，$\Phi_{\mathrm{PL}}(\mathrm{N}_2/\mathrm{O}_2) = 95\% / 66\%$，$\tau_p = 5.86$ ns，$\tau_d = 116\ \mu$s，$k_r = 1.71\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}} = 1.50\times 10^4\text{ s}^{-1}$，$\Delta E_{\mathrm{ST}} = 0.27$ eV；`Ad-tph-endo` 为 566 nm / 25 nm，$\Phi_{\mathrm{PL}}(\mathrm{N}_2/\mathrm{O}_2) = 95\% / 75\%$，$\tau_p = 5.75$ ns，$\tau_d = 228\ \mu$s，$k_r = 1.74\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}} = 6.15\times 10^3\text{ s}^{-1}$，$\Delta E_{\mathrm{ST}} = 0.25$ eV（**口径差异**：表注 `e` 将 $\tau_p$ 标为充氧甲苯，而正文将瞬态测试描述为脱氧甲苯）。`Tbu-exo` 蒸镀敏化绿光器件（`DMIC-TRZ: 12 wt% Ir(ppy)2acac: 1 wt%`）达 530 nm / 27 nm，EQE **30.4% / 29.3% / 21.0%**；0.5 wt% 溶液加工顶发射器件达 **532 nm / 21 nm**，CIE **(0.21, 0.75)**，CE = **200.9 / 200.8 / 173.8 cd A⁻¹**（Table 2；正文写 173.6 cd A⁻¹）。**该文当前通道未记载器件工作寿命（LT80/LT50）数据。**
  - *（另注：同团队关联研究 `fan-2026-spirofluorene-32b-23c` 将螺芴刚化单元稠合至吲哚咔唑制得 `32b-exo`、`23c-endo`、`32b-endo`，其 `23c-endo`/`Ir(mppy)3` 器件在 10,000 cd m⁻² 实测 LT90 = 242 h 并以指数 1.70 外推至 1,000 cd m⁻²，但其研究口径为 LT90 及 Ir 敏化，不与下述 `ν-DABNA` 后期双硼化 Pt 敏化 LT80 体系混同。）*

### 2.2 既有二硼母核的后期直接双硼化扩环：`ν-DABNA-M` $\to$ `ν-DABNA-M-B-Mes`

Hao 等在二硼母核 `ν-DABNA-M` 上实现了后期直接双硼化扩环，得到四硼全共振深蓝超窄带发射体 **`ν-DABNA-M-B-Mes`**（出处：`hao-2025-late-borylation`、`late-stage-borylation`；`hao-2025-late-borylation.pdf#page=2–7`）。

- **外围位阻取代基与可移除导向基的协同扩环**：
  - 在前体 **3**（由 **1** 与 **2** 经 Buchwald–Hartwig 偶联制得，产率 **82%**）中策略性引入 **Mes（均三甲苯基）与 Me（甲基）**，以空间位阻**屏蔽并抑制不期望位点的后期副硼化**；同时预置 **Cl 原子作可移除的对位导向基**，用化学计量 **`BI3`** 一锅双硼化得到 **`ν-DABNA-M-Cl`（产率 40%）**，继而以 **`NiCl2(dppe)/NaBH4`** 还原脱氯再生 C–H 键得母体 **`ν-DABNA-M`（产率 90%）**。
  - 最后对既有二硼母核 `ν-DABNA-M` 原 Cl 邻位的高位阻 HOMO 分布位点实施**后期直接双硼化**（**`BI3` 亲电硼化 + `Mes-MgBr` 淬灭**），以 **48% 分离产率**获得 **`ν-DABNA-M-B-Mes`**（注：该步具体反应温度、时间及 `BI3`/`Mes-MgBr` 确切当量仅在 SI 中，当前通道正文 PDF 未记载该项）。
  - 不同于单纯 π 扩展导致红移的 NOBNacene，将两个 Mes–B 精准植入 HOMO 位点使计算（SCS-CC2/def2-TZVP：`ν-DABNA-core` $\to$ `ν-DABNA-B-Mes`）S0–S1 跃迁能由 **3.07 eV 微升至 3.09 eV**（实现深蓝移），跃迁偶极矩 $\mu$ 由 **6.65 D 增至 9.48 D**，振子强度 $f$ 由 **0.4470 增至 0.8425**，自旋轨道耦合 $\langle S_1|\hat{H}_{\mathrm{SOC}}|T_1\rangle$ 由 **0.005 跃升至 0.646 cm⁻¹**、$\langle S_1|\hat{H}_{\mathrm{SOC}}|T_2\rangle$ 由 **0.049 跃升至 0.576 cm⁻¹**，S0–S1 结构弛豫 RMSD 从 **0.149 Å 降至 0.095 Å**，且热分解温度 $T_d$ 从 **443 °C 升至 455 °C**、C–N/C–B 键离解能（BDE）均增强。
- **薄膜光物理对比（1 wt% PMMA 膜，Table 1，`#page=5`）**：
  - `ν-DABNA-M` $\to$ `ν-DABNA-M-B-Mes`：$\lambda_{\max}$ 由 **473 nm 蓝移至 463 nm**（−10 nm），FWHM 由 **17 nm 略收窄至 16 nm**，$\Delta E_{\mathrm{ST}}$ 由 **117 meV 降至 109 meV**，$\Phi_{\mathrm{PL}}(\mathrm{N}_2)$ **0.92 $\to$ 0.93**（$\Phi_F: 0.755 \to 0.659$，$\Phi_{\mathrm{TADF}}: 0.165 \to 0.272$），$\tau_F$ **4.60 $\to$ 2.60 ns**，$\tau_{\mathrm{TADF}}$ **10.0 $\to$ 6.90 $\mu$s**，$k_F$ **$1.64\times 10^8 \to 2.57\times 10^8\text{ s}^{-1}$**，$k_{\mathrm{IC}}$ **$1.43\times 10^7 \to 1.90\times 10^7\text{ s}^{-1}$**，$k_{\mathrm{ISC}}$ **$3.89\times 10^7 \to 11.4\times 10^7\text{ s}^{-1}$**，$k_{\mathrm{RISC}}$ **$1.22\times 10^5 \to 2.05\times 10^5\text{ s}^{-1}$**。甲苯吸收峰由 464 nm（$\log\varepsilon=5.14$）蓝移并增强至 456 nm（$\log\varepsilon=5.46$）；在 `mCBP:DOBNA-Tol` 共蒸膜中的水平偶极取向 $\Theta_h$ 由 **80.4% 升至 86.7%**。

### 2.3 无敏化直接 OLED vs `PtON-TBBI` 磷光敏化 OLED 的效率–LT80 截然反差

严格区分**直接实测条件**与**亮度加速外推结果**（出处：`hao-2025-late-borylation`；`hao-2025-late-borylation.pdf#page=6` Table 2 及 `#page=7` 正文）：

| 器件编号与架构（均为 1 wt% 终端发射体） | $V_{\mathrm{on}}$ (V) | $\lambda_{\mathrm{EL}}$ / FWHM (nm) @1,000 cd m⁻² | CIE (x, y) | $\mathrm{EQE}_{\max}$ / @1,000 / @10,000 cd m⁻² (%) | CE / PE (cd A⁻¹ / lm W⁻¹)（峰值 / @1,000） | **LT80 直接实测值（$L_0$）** | **LT80 加速外推值（$L_0$）** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **`TADF-D1`（直接）**：`ν-DABNA-M` 1 wt% / `mCBP:DOBNA-Tol` | 3.3 | 477 / 16 | (0.10, 0.16) | **33.0 / 16.5** / – | 34.2 / 16.9 ；32.6 / 10.6 | **67 h**（**实测 @ $L_0 = 100\text{ cd m}^{-2}$**） | 不适用 |
| **`TADF-D2`（直接）**：`ν-DABNA-M-B-Mes` 1 wt% / `mCBP:DOBNA-Tol` | 3.4 | **467 / 16** | **(0.12, 0.09)** | **32.0 / 18.2** / – *(注1)* | 26.2 / 14.2 ；24.2 / 8.9 | **15 h**（**实测 @ $L_0 = 100\text{ cd m}^{-2}$**） | 不适用 |
| **`PSF-D3`（Pt 敏化）**：**13 wt% `PtON-TBBI`** + `ν-DABNA-M-B-Mes` 1 wt% *(注2)* | **2.5** | **467 / 17**（96 meV） | (0.12, 0.12) | **25.6 / 23.7 / 20.2**（滚降仅 7% / 21%） | 25.6 / 23.2 ；31.2 / 15.8 | **16 h**（**实测 @ $L_0 = 1,000\text{ cd m}^{-2}$**） | **1,010 h**（外推至 $L_0 = 100\text{ cd m}^{-2}$，加速指数 **$n = 1.8$**） |

*注 1*：Table 2 给出 `TADF-D1/D2` $\mathrm{EQE}_{\max}$ 为 33.0% / 32.0%，正文另述 @10/@100/@1,000 cd m⁻² 为 29.5%/23.7%/16.5% 与 31.1%/25.4%/18.2%（正文另将 `PSF-D3`/`TADF-D2` 的 $V_{\mathrm{on}}$ 笔误为“2.5 eV / 3.4 eV”，以 Table 2 的 V 为准）。  
*注 2*：`PSF-D3` 的具体主体化合物名称在正文 PDF 中未直接写出（指向 Supplementary Fig. 17），`ν-DABNA-M` 的 PSF 对照器件仅见 Supplementary Fig. 24，正文未列出其数值，如实记为“当前通道未记载该项”。

- **核心权衡与逆转机理**：
  - 在**无敏化直接 OLED** 中，后期双硼化虽然带来 10 nm 深蓝移、逼近 NTSC 纯蓝标准（CIE y: 0.16 $\to$ 0.09）、维持 16 nm 超窄带并小幅改善 1,000 cd m⁻² 下 EQE（16.5% $\to$ 18.2%），但却付出了**严重的寿命代价**：同在 **$L_0 = 100\text{ cd m}^{-2}$ 直接实测**条件下，LT80 从 **67 h 骤降至 15 h（仅为母体的 22.4%，缩短约 4.5 倍）**。原文归因于发射深蓝移导致的更高光子能量（**2.65 eV vs 2.60 eV**）加速了直接激子复合条件下的降解过程。
  - 切换为 **`PtON-TBBI` 磷光敏化 OLED（PSF-D3）** 后，开启电压骤降至 2.5 V、高亮度滚降被大幅压制（@10,000 cd m⁻² 仍保持 20.2%），虽峰值 EQE 较直接器件有所降低（32.0% $\to$ 25.6%），但工作寿命发生**数量级反转**：在高出 **10 倍初始亮度（$L_0 = 1,000\text{ cd m}^{-2}$）**下直接实测的 LT80 即已达 **16 h**（时长几乎等同于直接器件在 100 cd m⁻² 下的 15 h）；按经验公式 $\mathrm{LT80@100} = \mathrm{LT80@1000} \times (1000/100)^n$ 取经验加速指数 **$n = 1.8$**（引自既往 ν-DABNA 类 PSF 文献 [58,59]）**外推**至 100 cd m⁻² 可达 **1,010 h**（$16 \times 10^{1.8} = 1,009.5\text{ h}$），分别约为无敏化 `TADF-D2`（15 h）的 **67.3 倍**与母体 `TADF-D1`（67 h）的 **15.1 倍**。作者将其归因于扩环后低 HOMO 能级抑制客体空穴捕获及高摩尔消光系数（$\log\varepsilon=5.46$）带来的高效能量转移。需严守口径边界：**1,010 h 系亮度加速外推值（依赖假设 $n=1.8$），并非 100 cd m⁻² 长期实测值**。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

Matsumuro 等在 *Angew. Chem. Int. Ed.*（2026）报道了对硼氮多重共振母核 `p-tBu-DABNA-NH` 的后期直接区域选择性 C–C 芳酰化及后续关环策略（出处：`matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；`matsumuro-2026-acylation.pdf#page=2–7`）。

### 3.1 最优反应的三项反常要求与偏离后果

以 **`p-tBu-DABNA-NH`** 为模型底物（默认反应时间 18 h、温度 120 °C，见 `#page=2–3` Fig. 2 及正文）：

1. **酰化试剂种类——仅高亲电性酰氯有效**：
   - 使用**苯甲酰氯（benzoyl chloride）**及各类取代芳酰氯（耐受 F/Cl/Br/I 卤素，兼容萘/噻吩/苯并噻吩等稠杂芳环）乃至惰性脂肪族**环己烷甲酰氯**均可高产率发生选择性 C–C 酰化。
   - **偏离后果**：在相同最优暗条件（120 °C）下改用**苯甲酸（benzoic acid）、苯甲酸甲酯（methyl benzoate ester）或苯甲酸酐（benzoic anhydride）**时，**完全观测不到任何目标 C–C 酰化产物**。
   - **DFT 能垒佐证**（B3LYP-D3BJ/6-31+G(d), SMD *o*-xylene，`#page=3` Fig. 4a–b）：`DABNA-NH` 与苯甲酰氯经 $\pi$-络合物（$d_{\mathrm{C-C}} = 3.18\text{ \AA}$）形成芳正离子型过渡态（arenium ion-type TS，$d_{\mathrm{C-C}} = 1.593\text{ \AA}$），**C–酰化 $\Delta G^\ddagger = 21.6\text{ kcal mol}^{-1}$**，明显低于竞争性 **N–酰化（酰胺生成）能垒（$\Delta G^\ddagger = 25.3\text{ kcal mol}^{-1}$，高出 3.7 kcal mol⁻¹）**；而改用苯甲酸与苯甲酸甲酯时，C–酰化能垒飙升至 **65.0 kcal mol⁻¹** 与 **64.2 kcal mol⁻¹**，与实验零转化完全吻合。
2. **光照环境——必须严格避光（暗反应显著优于室内光）**：
   - **最优暗反应（dark, 120 °C, 18 h）**：目标 C–C 酰化产率高达 **99%**。
   - **偏离后果（暴露于室内荧光灯 ambient fluorescent light, 120 °C, 18 h, Table S2）**：产率跌至 **87%**（下降 12 个百分点），并伴随 **11% 原料未转化回收**。作者注明该负效应可稳定重现，推测光激发 MR 底物可能诱发电子转移过程从而促进竞争性副反应。
3. **路易斯酸催化剂——完全无需催化剂（加 `AlCl3` 反而劣化）**：
   - 传统 Friedel–Crafts 酰化通常必须依靠路易斯酸活化酰化试剂，但该反应**在无任何催化剂条件下**即可达到 **99%** 产率与专一区域选择性。
   - **偏离后果（加入传统路易斯酸 `AlCl3`, Table S5）**：尽管反应可在**室温**进行，但**仅获中等产率（moderate yields）并伴随多种副产物（multiple byproducts）**，且**继续增加 `AlCl3` 当量仍无法改善反应效率**。

### 3.2 N $\to$ O 逐个替换引起的温度与产率断崖及前线轨道 / Fukui 函数根源

对比不同母核及普通二芳胺对照在酰氯酰化中的表现（出处：`matsumuro-2026-acylation.pdf#page=3` Fig. 3–4 及 `#page=4` 正文）：

| 底物类型 / 杂原子核心 | 反应温度 | 分离产率与选择性表现 | 机理归属 |
| --- | --- | --- | --- |
| **`p-tBu-DABNA-NH`**（含 *t*-Bu，**B,N,N**） | **120 °C** | **99%**（避光, 18 h），专一 C–C 酰化 | 典型 MR 电子构型 + 供电子 *t*-Bu 抬高亲核性 |
| **`DABNA-NH`**（去 *t*-Bu，仍为 **B,N,N**） | **需升至 150 °C** | 需更高温度方可反应 *(具体产率值仅在图内，文本层未提取出)* | 失去 *t*-Bu 供电子活化 |
| **单氧替换母核（B,O,N）** | **200 °C** | 产率断崖暴跌至 **仅 12%** | 1 个 N 换 O 拉低 HOMO 能级，大幅削弱芳环亲核性 |
| **双氧替换母核 `DOBNA`（B,O,O）** | **200 °C** | **完全无反应（no reaction）** | 2 个 N 换 O 进一步降低 HOMO 能级，彻底丧失反应性 |
| 普通二芳胺（苯胺、二苯胺、咔唑、吩噁嗪，Table S4） | 更低温度 | **排他性生成 N–酰化酰胺产物**，**无 C–C 键形成** | 亲核中心在 N 原子而非芳环碳 |

- **前线轨道（HOMO）根源**：将桥接氮原子逐个替换为电负性更高的氧原子后，体系的 **HOMO 能级逐级显著降低**，导致芳环电子亲核性断崖式衰退，形成由 **120 °C (99%) $\to$ 150 °C $\to$ 200 °C (12%) $\to$ 200 °C (不反应)** 的反应门槛鸿沟。*（边界说明：各母核具体 DFT 计算 HOMO 能量数值与 Fig. 3 中 `DABNA-NH` 的精确产率数字，当前授权 PDF 文本层未收录/未提取出，标记为“当前通道未记载该项”。）*
- **反常 C–区域选择性的凝聚 Fukui 函数（condensed Fukui function）根源**：在 **B3LYP/def2-SVP（isovalue = 0.005）** 理论水平下（Fig. 4c，`#page=3–4`），常规二苯胺、咔唑及吩噁嗪中**最亲核的位点均位于 N 原子**，因此优先进攻酰氯形成酰胺；与之相反，受多重共振电子构型使前线轨道定域在特定原子上的影响，**`DABNA-NH` 中心苯环上氮原子的两个邻位碳原子展现出高于 N–H 氮原子的亲核性**，结合空间位阻效应，共同解释了无催化剂下对 C–C 键形成的压倒性选择性（注：Fig. 4c 图像内具体原子的 Fukui 数值在 PDF 文本层中未提取出，当前通道未记载该项）。

### 3.3 后续分子内关环与羰基引入的 SOC 倍增/深蓝器件验证（补充对照）

- **Pd 催化分子内交叉偶联构建六元稠环**（`#page=4` Fig. 6）：邻溴苯基产物（`Pd2(dba)3` 10 mol% / Xantphos 20 mol%）分离产率 **81%**；邻溴萘基（Xantphos 30 mol%）**64%**；邻氯噻吩基（DPEphos 30 mol%）**42%**。
- **羰基锁定对自旋轨道耦合与 RISC 的强化**（1 wt% `PhCzBCz` 掺杂膜，340 nm 激发，`#page=5, #page=7`）：
  - **`p-tBu-DABNA` $\to$ `p-tBu-DABNA-CO`**：$\lambda_{\mathrm{PL}}$ 由 **463 nm 蓝移至 448 nm**，FWHM 由 **26 nm 窄化至 20 nm**，$\Phi_{\mathrm{PL}}$ 由 **0.801 降至 0.714**；尽管 $\Delta E_{\mathrm{ST}}$ 从 **0.150 eV 增大至 0.265 eV**，但羰基轨道参与使计算 $\langle S_1|\hat{H}_{\mathrm{SOC}}|T_1\rangle$ 从 **0.046 cm⁻¹ 增至 0.367 cm⁻¹（约 8.0 倍）**，驱动 $\tau_d$ 由 **0.36 ms（360 μs）骤缩至 5.26 μs**、$k_{\mathrm{RISC}}$ 由 **$3.42\times 10^3\text{ s}^{-1}$ 飙升至 $1.93\times 10^5\text{ s}^{-1}$（约 56 倍）**。*（原文数据一致性核查：p.5 报告 `kISC` 为 `4.26 × 10^6 s^-1`（CO）vs `2.79 × 10^7 s^-1`（母体），但紧邻文字误写作 “larger”，此处严格保留原始数值并指出该表述偏差。）*
  - **`p-tBu-DABNA-CO-TBP`**（经 `1o` **92%** $\to$ `3o` **68%** $\to$ Suzuki–Miyaura 偶联 `4-tBu-PhB(OH)2`, `PdCl2(Amphos)2` 20 mol%, `K3PO4` 6.0 equiv, 90 °C 得 **47%**）：1 wt% `PhCzBCz` 膜给出 **454 nm / 22 nm**、$\Phi_{\mathrm{PL}} = \mathbf{0.917}$、$\tau_d = 37.6\ \mu$s、$k_{\mathrm{ISC}} = 5.33\times 10^7\text{ s}^{-1}$、$k_{\mathrm{RISC}} = 3.08\times 10^4\text{ s}^{-1}$、$\Delta E_{\mathrm{ST}} = 0.235$ eV、**SOC = 0.434 cm⁻¹（较母体 0.046 cm⁻¹ 放大约 9.4 倍）**；在 **`PPF` 主体 / `m4TCzPhBN` 敏化超荧光 OLED** 中，实现 **451 nm / 29 nm**、CIE **(0.144, 0.083)**、$\mathrm{EQE}_{\max}$ / @100 / @1,000 cd m⁻² = **27.9% / 19.6% / 11.6%**、CE = 22.1 / 15.8 / 9.9 cd A⁻¹、PE = 24.2 / 12.2 / 5.4 lm W⁻¹（`matsumuro-2026-acylation.pdf#page=6` Fig. 8 与 `#page=7` 正文；该文未报道器件工作寿命）。

---

## 核心出处汇总（Wiki `slug` + 回查核实 PDF 电子页码）

1. **大环内外硼化翻转与 C–Me 断键**：Wiki `keshri-2025-accz`、`regioselective-borylation`；PDF `keshri-2025-accz.pdf`（DOI: `10.1002/adom.202501193`），`#page=2`（Fig. 1，合成条件与产率）、`#page=3`（Fig. 2，构象 A/B 能量与 HOMO）、`#page=4`（Table 1，光物理与 nm/eV 带宽）、`#page=5`（Fig. 4，器件）、`#page=6`（Experimental Section，详细投料与 HRMS）。
2. **`IDCz-Br` 一锅温度分流硼化**：Wiki `lee-2026-bn-gyr-one-pot`、`late-stage-borylation`；PDF `lee-2026-bn-gyr-one-pot.pdf`（DOI: `10.1002/anie.6875427`），`#page=2`（165/135 °C 产率、单晶二面角与分流路径）、`#page=4`（Fig. 4，总 HR 因子）、`#page=5`（Film A/B 器件结构）、`#page=6`（Table 1，光物理）、`#page=8`（Table 2，OLED 与 LT50）。
3. **`23cIC` 位阻调控 *exo*/*endo* 关环与螺旋手性**：Wiki `fan-2026-23cic-borylation`、`regioselective-borylation`（另背景注记 `fan-2026-spirofluorene-32b-23c`）；PDF `fan-2026-23cic-borylation.pdf`（DOI: `10.1002/anie.8856021`），`#page=2–3`（合成策略、ESP/位阻机制与 42.1° 单晶扭转角）、`#page=5`（CPL $g_{\mathrm{lum}}$）、`#page=6`（Table 1 与 90.0 kcal/mol 消旋势垒/250 °C *ee* 保持）、`#page=7`（$g_{\mathrm{EL}}$ 与亮度）、`#page=8`（Table 2，蒸镀及溶液加工顶发射器件）。
4. **后期直接双硼化扩环与直接/敏化 LT80 反转**：Wiki `hao-2025-late-borylation`、`late-stage-borylation`；PDF `hao-2025-late-borylation.pdf`（DOI: `10.1038/s41467-025-63908-y`），`#page=3`（SCS-CC2 跃迁能/偶极矩/$f$）、`#page=4`（SOC、RMSD、Mes/Me 屏蔽与 Cl 导向合成路线及产率）、`#page=5`（Table 1，1 wt% PMMA 膜光物理）、`#page=6`（Table 2，TADF 与 PSF 器件参数及 $\Theta_h$）、`#page=7`（PtON-TBBI 实测 LT80@1,000 = 16 h 与 $n=1.8$ 外推 LT80@100 = 1,010 h）。
5. **后期无催化剂避光区域选择性酰化与 N→O 门槛**：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；PDF `matsumuro-2026-acylation.pdf`（DOI: `10.1002/anie.2809640`），`#page=2`（暗反应 99% vs 室内光 87% + 11% 回收、无产物对照）、`#page=3`（`AlCl3` 副作用、Fig. 3 氧替换 12% 与不反应、Fig. 4 DFT 能垒与凝聚 Fukui 函数）、`#page=4`（Fig. 5–6 底物范围与关环产率）、`#page=5`（Fig. 7 光物理、SOC 与 `1o`/`3o`/`CO-TBP` 合成产率）、`#page=6–7`（Fig. 8 与 HF-OLED 器件数据）。