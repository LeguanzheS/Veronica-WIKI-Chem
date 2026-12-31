以下基于 Arm C（Wiki 知识网络 + 原始 PDF 原页回查）协同核证，按三个层面系统回答各代表性研究中的合成区域选择性机理、关键数值、测量口径边界及器件效率–寿命权衡。所有数值均已与对应 PDF 原页逐项核对；主文未附带的 Supporting Information（SI）或仅存于位图内的未转录数值，均如实注明“当前通道未记载该项”。

---

## 一、同一前体的反应条件分流与非经典断键硼化

### 1.1 大环芳胺前体 `ACCz` 的试剂/温度区域选择性翻转与非经典 C–Me 断键成环
**出处**：Wiki `keshri-2025-accz`、`regioselective-borylation`；PDF `keshri-2025-accz.pdf`（DOI: `10.1002/adom.202501193`），`#page=2–6`、Fig. 1–2、Table 1、Experimental Section。

Keshri、Nomura 与 Yasuda（2025）通过三次 Pd 催化 C–N 交叉偶联以约 30% 总产率制备氮杂杯[3]芳烃大环前体 **`ACCz`**。在同一前体的一步（one-shot）亲电硼化中，更换三卤化硼种类、溶剂及反应温度可**彻底翻转“腔内 C–H 硼化”与“外围硼化”的区域选择性**：

| 反应路径与目标产物 | 硼化试剂与当量 | 溶剂与反应器 | 温度 / 时间及碱淬灭条件 | 分离产率 | 选择性结果 |
|---|---|---|---|---|---|
| **腔内硼化** `in-B-ACCz` | **BBr₃**（正文标 `∼30 equiv.`；实验部分为 `3 mL, 30 mmol` 对 `ACCz 850 mg, 1.03 mmol`，约 29.1 equiv.） | 1,2-二氯苯（12 mL），密封耐压釜 | **220 °C / 24 h**；0 °C 缓加 *i*-Pr₂NEt（5 mL）后 **130 °C / 15 h** | **17%**（145 mg，白色固体） | 腔内 3 个 C–H 键串联傅克硼化，生成硼中心 4,8,12-三氮杂三角烯骨架 |
| **低温对照**（BBr₃） | BBr₃ | 同上体系（正文描述“通常 160 °C”） | **160 °C** | **未生成 `in-B-ACCz`** | 腔内位阻拥挤导致在温和温度下对亲电试剂反应性不足 |
| **外围硼化** `ex-B-ACCz` | **BI₃**（正文标 `2 equiv.`；实验部分为 `3.8 g, 9.74 mmol` 对 `ACCz 4.00 g, 4.87 mmol`，严格 2.0 equiv.） | **1,2,4-三氯苯**（25 mL），Schlenk 管 | **160 °C / 24 h**；0 °C 缓加 *i*-Pr₂NEt（10 mL，原文实验部分排印 `10 ML`）后 **室温 / 4 h** | **29%**（1.15 g，黄色固体）；伴随 `in-B-ACCz` **≈1%** | 区域选择性彻底翻转至外围咔唑–均三甲苯一侧 |

*注：原文正文 `#page=2` 未提及外围硼化更换了溶剂（1,2,4-三氯苯）及室温淬灭条件，此细节系回查 `#page=6` Experimental Section 补齐。*

#### （1）非经典的碳–碳断键成键机理（外围硼化）
- 不同于腔内 `in-B-ACCz` 经历传统三个 C–H 键的串联硼–傅克（bora-Friedel–Crafts）反应，`ex-B-ACCz` 的外围关环经历了**非经典的亲电 C–Me 断键硼–傅克路线（non-classical electrophilic C–Me bora-Friedel–Crafts route）**（`keshri-2025-accz.pdf#page=2`）。
- 具体步骤为：反应初期先形成含 **`–BI₂` 基团**的中间体；由于 `–BI₂` 具有足够高的亲电性，在 160 °C 下诱发分子内亲电进攻并伴随邻近均三甲苯基（mesityl）的**邻位脱甲基（*ortho*-demethylation）**——即发生芳环 **C(sp²)–CH₃ 碳–碳单键断裂与新的 C–B 键形成**，最终关环得到 `ex-B-ACCz`（`#page=2–3`，Fig. 1b、Fig. 2a）。单晶 X 射线衍射证实 `in-B-ACCz` 中心 4,8,12-三氮杂三角烯近乎平面，而 `ex-B-ACCz` 腔内三个氢原子存在明显排斥（C1–H 与 C2–H 朝上，C3–H 朝下），导致大环高度扭曲（`#page=2`）。
- DFT 构象分析表明 `ACCz` 存在能量差仅 **1.24 kJ mol⁻¹** 的局部极小构象 **A** 与全局极小构象 **B**，A→B 构象翻转活化能仅 **7.75 kJ mol⁻¹**（`#page=3`）：构象 **B** 的 HOMO 电子密度主要分布在腔内氨基邻位（利于腔内硼化），构象 **A** 的 HOMO 则集中于外侧咔唑邻位（利于外围硼化）。但作者明确说明，仅比较部分硼化中间体的相对 Gibbs 自由能难以充分解释该独特的区域选择性；关于 C–Me 断键过渡态能垒与脱甲基副产物定量数据，主文未附 SI，**当前通道未记载该项**。

#### （2）内外硼化位置异构体的 nm vs eV 半峰宽对比与 $k_{\mathrm{RISC}}$ 倍数反差
**测量口径**：10⁻⁵ M 脱氧甲苯溶液，300 K 稳态/瞬态光物理（Table 1，`keshri-2025-accz.pdf#page=4`）；`ΔE_ST` 由荧光与低温磷光峰位估得；动力学常数公式为 $k_r = \Phi_p/\tau_p$、$k_{\mathrm{ISC}} = (1-\Phi_p)/\tau_p$、$k_{\mathrm{RISC}} = \Phi_d/(k_{\mathrm{ISC}}\tau_p\tau_d\Phi_p)$。

| 分子 | $\lambda_{\mathrm{abs}}$ (nm) | $\lambda_{\mathrm{PL}}$ (nm) | FWHM（nm / eV） | $\Phi_{\mathrm{PL}}$ / $\Phi_p$ / $\Phi_d$ (%) | $\tau_p$ (ns) / $\tau_d$ (μs) | $k_r$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{ISC}}$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{RISC}}$ ($10^5\text{ s}^{-1}$) | $\Delta E_{\mathrm{ST}}$ (eV) |
|---|---|---|---|---|---|---|---|---|---|
| `ACCz`（前体） | 342 | 395 | 50 / 0.39 | 10 / 10 / ≈0 | 2.8 / – | 3.6 | – | – | 0.53 |
| **`in-B-ACCz`** | 380 | **394**（紫光） | **20 / 0.16** | 37 / 35 / 2 | 3.5 / 37 | 2.9 | 5.5 | **0.02**（$2.0\times 10^3\text{ s}^{-1}$） | 0.17 |
| **`ex-B-ACCz`** | 410, 440 | **463**（蓝光） | **30 / 0.17** | **97** / 32 / **65** | 3.5 / 22 | 2.6 | 5.8 | **1.4**（$1.4\times 10^5\text{ s}^{-1}$） | 0.13 |

- **nm vs eV 谱宽反差**：若仅以**波长单位（nm）**评判，蓝光 `ex-B-ACCz`（**30 nm**）似乎比紫光 `in-B-ACCz`（**20 nm**）宽出 **50%**（+10 nm）；但换算到物理上更可比的**能量单位（eV）**后，两者谱宽几乎完全相当（**0.17 eV 对 0.16 eV**，仅差 0.01 eV），这是因发射峰红移 69 nm（394 → 463 nm）所致（$\Delta E \propto \Delta\lambda/\lambda^2$）（`keshri-2025-accz.pdf#page=4`，Table 1）。
- **$k_{\mathrm{RISC}}$ 倍数反差**：`ex-B-ACCz` 的 **$k_{\mathrm{RISC}}$（$1.4\times 10^5\text{ s}^{-1}$）是 `in-B-ACCz`（$0.02\times 10^5\text{ s}^{-1}$）的 70 倍**，延迟荧光份额 $\Phi_d$ 从 2% 跃升至 65%，总 $\Phi_{\mathrm{PL}}$ 从 37% 提升至 97%（`#page=4–5`）。作者归因于扭曲氮杂杯[3]芳烃单元参与电子跃迁从而增大自旋轨道耦合（SOC），同时 $\Delta E_{\mathrm{ST}}$ 由 0.17 eV 降至 0.13 eV（注：B3LYP/DZP 计算的 SOC 具体数值仅绘于 Fig. 2b–c 位图中，正文未转录具体数字，故不予猜测）。
- **器件补充口径**：`ex-B-ACCz` 在 `2 wt% : mCBP`（30 nm）无敏化蒸镀 OLED（`ITO/HAT-CN/TAPC/mMCP/EML/PPF/B3PyPB/Liq/Al`）中，$\lambda_{\mathrm{EL}} = 466\text{ nm}$、FWHM = **33 nm**、CIE `(0.12, 0.11)`，峰值 / 100 / 1,000 cd m⁻² EQE 分别为 **23.1% / 20.9% / 13.0%**（`keshri-2025-accz.pdf#page=5`，Fig. 4）。`in-B-ACCz` 未报告 OLED 器件。

### 1.2 含溴稠环吲哚咔唑前体 `IDCz-Br` 的一锅温度分流硼化
**出处**：Wiki `lee-2026-bn-gyr-one-pot`、`late-stage-borylation`；PDF `lee-2026-bn-gyr-one-pot.pdf`（DOI: `10.1002/anie.6875427`），`#page=2–4, 6–8`、Fig. 1–2、Table 1–2。

Lee 等（2026）对 `5,11-dihydroindolo[3,2-b]carbazole` 基含溴前体 **`IDCz-Br`** 进行一锅“锂化–过量 BBr₃ 硼化–关环”，并行分流得到单硼 **`BN-G`** 与两个双硼区域异构体 **`BN-Y`、`BN-R`**（注：此处 `BN-R` 特指 Lee 等 2026 的双硼异构体）。

- **温度分流产率（`#page=2`）**：反应温度由 **165 °C 降至 135 °C** 时，所有三个产物仍可同步生成，但单硼/双硼分流显著改变——单硼 **`BN-G`** 分离产率由 **15% 升至 27%**（+12 个百分点），双硼 **`BN-Y`** 由 **10% 降至 8%**，双硼 **`BN-R`** 由 **6% 降至 1%**（双硼合计由 16% 降至 9%）。（注：具体锂试剂/BBr₃ 当量、溶剂名及反应时间指向 SI，当前通道未记载该项。）
- **后期分流机理（DFT，M06-2X/def2-SVP(SMD=toluene)//def2-TZVP(SMD=toluene)，438 K，`#page=2, 4` Fig. 2）**：卤–锂交换后与过量 BBr₃ 生成二硼化中间体 `Int-1`（与旋转异构体 `Int-1′` 近等能）；第一步分子内亲电 C–B 成键优先落在外侧三苯胺片段（`Int-2`），且随后仍优先在对侧外侧三苯胺成键；直到反应后期在中心 IDCz 核关环时生成能量相近的两个中间体 `Int-8` 与 `Int-9`，方才分流形成区域异构体 `BN-Y` 与 `BN-R`（假想产物 `BN-X` 能量高于两者，与实验未检出一致）。
- **单晶与光物理/器件边界**（`#page=2, 6, 8`）：代表性 C1–C2–B1–C3 扭转角为 `BN-G` **21.4°**、`BN-Y` **18.8°**（外消旋 `(P)/(M)` 堆积），`BN-R` 呈含一对相反螺旋单元的双螺旋构型（**±15.2°**，未见 `(P,P)`/`(M,M)`）。10⁻⁵ M 脱氧甲苯中 `λ_PL` / FWHM（nm / meV）/ $\Phi_{\mathrm{PL}}$ / $k_{\mathrm{RISC}}$（Table 1）：`BN-G` 为 516 / 20（92）/ ≈100% / $3.3\times 10^3\text{ s}^{-1}$；`BN-Y` 为 538 / 19（81）/ 97% / $17\times 10^3\text{ s}^{-1}$；`BN-R` 为 594 / 22（76）/ 98% / $5.2\times 10^3\text{ s}^{-1}$。两套直接蒸镀器件（1 wt%）的实测寿命终点均为 **LT50**（非 LT80）：`mCBP`（Film A，初始 **200 cd m⁻²**）为 36 / 43 / 38 h（EQE$_{\max}$ = 30.9% / 35.3% / 34.0%）；`DMIC-Trz`（Film B，初始 **1,000 cd m⁻²**）为 **1,101 / 2,478 / 1,561 h**（EQE$_{\max}$ = 27.2% / 31.1% / 30.3%，`#page=8` Table 2）。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 2.1 桥连双硼 `23cIC` 骨架的内/外向（*exo*/*endo*）关环与螺旋手性调控
**出处**：Wiki `fan-2026-23cic-borylation`、`regioselective-borylation`；PDF `fan-2026-23cic-borylation.pdf`（DOI: `10.1002/anie.8856021`），`#page=2–8`、Fig. 1–4、Table 1–2；同研究对照预印本 `fan-2026-23cic-borylation-version-0499.pdf`（同一研究仅计一次，仅用于补查系列产率），`#page=6–7, 10–13`。

- **位阻如何决定 *exo*/*endo* 关环方向**：Fan 等（2026）首次以 `5-phenyl-5,8-dihydroindolo[2,3-c]carbazole`（**`23cIC`**）桥连双硼单元，经一锅串联傅克硼化（无水二甲苯；具体投料当量与终温在正式版指向 SI，当前通道未记载该项）构建区域可控异构体：
  - **第一步硼化**：ESP 与双描述符计算表明中心苯环负电荷密度最高，故第一步亲电取代在动力学上优先于 `23cIC` 中心苯环发生（`fan-2026-23cic-borylation.pdf#page=3`）。
  - **第二步关环分流**：当外围取代基位阻较小时（如 `R1 = tert-butyl`，**`Tbu-exo`**），硼原子转向侧苯环形成不对称 **`exo` 构型**同时具有**热力学与动力学双重优势**（`#page=3`；同研究预印本 `0499#page=6–7` 补充披露：`Tbu-exo`、`Tbu-tph-exo`、`Ad-exo` 均独家给出 `exo` 绿光产物，分离产率 **52%–73%**）。而当同时引入大位阻 **`R1 = adamantan-1-yl`（1-金刚烷基）与 `R2 = 3,5-di-tert-butylphenyl`** 时，剧烈空间位阻排斥扭转了路径优势，迫使两个硼原子对称地成键于 `23cIC` 中心苯环邻位（`C2` 对称），使 **`Ad-tph-endo`** 成为**动力学主导产物**（`#page=3`；同研究预印本 `0499#page=6` 补充分离产率为 **`Ad-tph-endo` 46%**、副产物 **`Ad-tph-exo` 11%**）。
  - *比较口径警示*：正如 Wiki `regioselective-borylation` 指出，比较 **`Tbu-exo`** 与 **`Ad-tph-endo`** 时，除了 *exo*/*endo* 关环方向不同，外围基团（无/有 `tph` 及 *t*Bu vs Ad）亦同时变更，故两者光谱红移（甲苯 524 → 566 nm）不能全部归因于关环方向。
- **螺旋手性与消旋能垒**：`Ad-tph-endo` 的 `endo` 闭环构筑了高度扭曲的 **`[7]helicene`（杂七螺烯）骨架**，外围四个金刚烷基与 3,5-二叔丁基苯基产生强烈空间排斥，抑制构象翻转；其对映体翻转（消旋）Gibbs 自由能垒高达 **90.0 kcal/mol**（`#page=6` Fig. 3e），足以在真空蒸镀中维持构型稳定。手性 HPLC 拆分后 `(P)`- 与 `(M)`-`Ad-tph-endo` 纯度达 **99.8% / 99.7%**、`ee` 达 **99.6% / 99.3%**（`#page=3`）。
- **光物理与圆偏振器件口径**：
  - 10⁻⁵ M 甲苯（298 K，`#page=6` Table 1）：`Tbu-exo` 的 $\lambda_{\mathrm{abs}}/\lambda_{\mathrm{em}}$/FWHM = **485 / 524 / 20 nm**，$\Delta E_{\mathrm{ST}} = 0.27\text{ eV}$，$\Phi_{\mathrm{PL}}(\text{N}_2) = \mathbf{95\%}$，$\tau_d = 116\ \mu\text{s}$，$k_r = 1.71\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}} = 1.50\times 10^4\text{ s}^{-1}$；`Ad-tph-endo` 为 **551 / 566 / 25 nm**，$\Delta E_{\mathrm{ST}} = 0.25\text{ eV}$，$\Phi_{\mathrm{PL}}(\text{N}_2) = \mathbf{95\%}$，$\tau_d = 228\ \mu\text{s}$，$k_r = 1.74\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}} = 6.15\times 10^3\text{ s}^{-1}$。（*口径差异提示*：Table 1 脚注 e 将瞬时寿命 $\tau_p$ [5.86 / 5.75 ns] 标为 O₂ 饱和甲苯测定，而正文 `#page=5` 描述瞬态实验为脱氧甲苯，两处标注存在差异。）
  - 10⁻⁵ M 甲苯光致 CPL：`(P)/(M)-Ad-tph-endo` 的 $g_{\mathrm{lum}}$ = **+3.60 × 10⁻³ / −3.61 × 10⁻³**；PO-01 敏化蒸镀器件（`DMIC-TRZ : 12 wt% PO-01 : 1 wt% 终端`）EL 峰 / FWHM = **568 / 33 nm**（1,000 cd m⁻²），CIE `(0.504, 0.492)`，EQE（max / 1,000 / 10,000 cd m⁻²）分别为 `(P)` **30.8% / 28.3% / 24.8%**、`(M)` **29.8% / 27.9% / 24.2%**，正文报告 CPEL 峰位为 **587 nm**（需与 Table 2 总 EL 峰 568 nm 分开读取），$|g_{\mathrm{EL}}|$ = **1.0 × 10⁻³ / 0.9 × 10⁻³**（`#page=7–8` Table 2）。`Tbu-exo` 在 `DMIC-TRZ : 12 wt% Ir(ppy)₂(acac) : 1 wt%` 蒸镀器件中 EL 530 / 27 nm，EQE = **30.4% / 29.3% / 21.0%**；在 0.5% 溶液加工顶发射器件中 1,000 cd m⁻² 下为 532 / 21 nm，CIE `(0.21, 0.75)`，CE = **200.9 / 200.8 / 173.8 cd A⁻¹**（正文同页另写 173.6 cd A⁻¹，此处从 Table 2，`#page=8`）。该文未报告工作寿命（LT）数据。
  - *附注（同团队另一桥连对照）*：Wiki `fan-2026-spirofluorene-32b-23c`（`10.1002/anie.5708575`）报道螺芴刚化 `32b-exo`/`23c-endo`/`32b-endo`，其 `23c-endo` 在 Ir(mppy)₃ 敏化下从初始 10,000 cd m⁻² 实测得 **LT90 = 242 h**，按指数 1.70 外推至 1,000 cd m⁻² 为 **12,128 h**（注意寿命终点为 LT90 而非 LT80，且与下述深蓝后期双硼化不同体系）。

### 2.2 既有二硼母核的后期直接双硼化扩环（`ν-DABNA-M` → `ν-DABNA-M-B-Mes`）及效率–寿命权衡
**出处**：Wiki `hao-2025-late-borylation`、`late-stage-borylation`；PDF `hao-2025-late-borylation.pdf`（DOI: `10.1038/s41467-025-63908-y`），`#page=3–7`、Fig. 2–6、Table 1–2。

#### （1）位阻保护与可移除导向基引导的定向扩环
- Hao 与 Hatakeyama 等（2025）在前体 **3** 中引入 **Me 与 Mes（均三甲苯基）作为位阻保护基**以封堵非期望反应位点，并策略性引入**可移除氯（Cl）导向基**控制一锅化学计量 `BI₃` 双硼化得到 `ν-DABNA-M-Cl`（产率 **40%**）；继以 `NiCl₂(dppe)/NaBH₄` 还原脱氯再生 C–H 位点得母体 **`ν-DABNA-M`**（产率 **90%**）；最终经**后期直接双硼化（`BI₃` 亲电硼化后以 `Mes-MgBr` 淬灭）**，在原 Cl 邻位——即 **HOMO 分布位点**——精准引入两个带 Mes 位阻基的硼原子，得到骨架延伸的 **`ν-DABNA-M-B-Mes`**（产率 **48%**，`hao-2025-late-borylation.pdf#page=4`，Fig. 3）。（注：具体溶剂、反应温度与当量详见 SI，当前通道未记载该项。）
- **反常深蓝移与激发态增益**：不同于单纯 π 扩展而红移的 `NOBNacene`，在 HOMO 位点精准导入 Mes-B 扩展共振骨架后，SCS-CC2/def2-TZVP 计算显示 `S₀→S₁` 跃迁能反而微升（`3.07 → 3.09 eV`），跃迁偶极矩 `μ`（`6.65 → 9.48 D`）与振子强度 `f`（`0.4470 → 0.8425`）大幅增大，`ΔE_ST` 缩小（`43 → 34 meV`），SOC 剧增两个数量级（`⟨S₁|Ĥ_SOC|T₁⟩: 0.005 → 0.646 cm⁻¹`；`⟨S₁|Ĥ_SOC|T₂⟩: 0.049 → 0.576 cm⁻¹`），同时 `S₀–S₁` 几何 RMSD 由 `0.149 Å` 降至 `0.095 Å`（`#page=3–4`）。热稳定性 $T_d$（5% 失重）亦由 **443 °C 升至 455 °C**（`#page=4`），共蒸膜（mCBP:DOBNA-Tol）水平偶极取向因子 $\Theta_h$ 由 **80.4% 提升至 86.7%**（`#page=6`）。
- **1 wt% PMMA 膜光物理对照**（`#page=5` Table 1）：

| 分子 | $\lambda_{\max}$ (nm) | FWHM (nm) | $\Delta E_{\mathrm{ST}}$ (meV) | $\Phi$ / $\Phi_F$ / $\Phi_{\mathrm{TADF}}$ | $\tau_F$ (ns) / $\tau_{\mathrm{TADF}}$ (μs) | $k_F$ ($10^8\text{ s}^{-1}$) | $k_{\mathrm{IC}}$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{ISC}}$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{RISC}}$ ($10^5\text{ s}^{-1}$) |
|---|---|---|---|---|---|---|---|---|---|
| `ν-DABNA-M` | 473 | 17 | 117 | 0.92 / 0.755 / 0.165 | 4.60 / 10.0 | 1.64 | 1.43 | 3.89 | 1.22 |
| **`ν-DABNA-M-B-Mes`** | **463**（蓝移 10 nm） | **16** | **109** | **0.93** / 0.659 / **0.272** | **2.60 / 6.90** | **2.57** | 1.90 | **11.4** | **2.05**（约 1.68×） |

#### （2）无敏化直接 OLED vs Pt(II) 磷光敏化 OLED 的 LT80 反差（严格区分实测与外推）
**出处**：`hao-2025-late-borylation.pdf#page=6–7`，Table 2 及表注 f/g。

- **直接 TADF 器件结构**：`ITO (50)/NPD (35)/TCTA (15)/mCBP (15)/1 wt% emitter : mCBP : DOBNA-Tol (20)/DOBNA-Tol (10)/BPy-TP2 (20)/LiF (1)/Al (100) nm`（`#page=6`）。
- **PSF 敏化器件配置**：13 wt% **`PtON-TBBI`** 敏化剂 + 1 wt% **`ν-DABNA-M-B-Mes`** 终端（完整堆叠层厚详见主文 Fig. 6/SI Fig. 17，正文未逐层写出厚度）。

| 器件编号 | 发光层配置 | $\lambda_{\mathrm{EL}}$ (nm) / FWHM (nm) | CIE `(x, y)` | $V_{\mathrm{on}}$ (V) | EQE（Table 2 max / 1,000 cd m⁻²） | CE / PE（max / 1,000） | **LT80 数值及严格口径边界** |
|---|---|---|---|---|---|---|---|
| **`TADF-D1`**（无敏化） | `ν-DABNA-M` (1%) | 477 / **16** | (0.10, 0.16) | 3.3 | **33.0% / 16.5%** *(正文另报 10/100/1000 cd m⁻²: 29.5/23.7/16.5%)* | 34.2/16.9 cd A⁻¹；32.6/10.6 lm W⁻¹ | **67 h**（**直接实测**，$L_0 = 100\text{ cd m}^{-2}$） |
| **`TADF-D2`**（无敏化） | `ν-DABNA-M-B-Mes` (1%) | **467** / **16** | **(0.12, 0.09)** | 3.4 | **32.0% / 18.2%** *(正文另报 10/100/1000 cd m⁻²: 31.1/25.4/18.2%)* | 26.2/14.2 cd A⁻¹；24.2/8.9 lm W⁻¹ | **15 h**（**直接实测**，$L_0 = 100\text{ cd m}^{-2}$） |
| **`PSF-D3`**（Pt 敏化） | `PtON-TBBI` (13%) + `ν-DABNA-M-B-Mes` (1%) | **467** / **17**（96 meV） | (0.12, 0.12) | 2.5 *(正文 p.7 误印 eV)* | **25.6% / 23.7%** *(10,000 cd m⁻² 仍达 **20.2%**)* | 25.6/23.2 cd A⁻¹；31.2/15.8 lm W⁻¹ | **实测 16 h（$L_0 = 1,000\text{ cd m}^{-2}$）**；**1,010 h 系外推至 $100\text{ cd m}^{-2}$**（假设加速指数 $n = 1.8$） |

**截然不同的寿命响应与严密口径界定**：
1. **无敏化直接 OLED 中“深蓝移伴随寿命骤降”**：后期双硼化虽将 $\lambda_{\mathrm{EL}}$ 蓝移 10 nm（477 → 467 nm，CIE *y* 从 0.16 改善至逼近 NTSC 纯蓝标准的 0.09）、保持 16 nm 超窄带并因高水平取向 $\Theta_h$ 和更快 RISC 将 1,000 cd m⁻² EQE 从 16.5% 提升至 18.2%，但**同一 `100 cd m⁻²` 实测口径下的 LT80 却从 67 h 暴跌至 15 h（缩减 77.6%，缩短 4.47 倍）**。作者将其归因于更深蓝发射对应更高的光子能量（**467 nm / 2.65 eV vs 477 nm / 2.60 eV**）加速了降解（`#page=7`）。
2. **PtON-TBBI 磷光敏化 OLED 中“高亮度滚降与寿命显著反转”**：改用 Pt(II) 磷光敏化后，不仅启亮电压由 3.4 V 骤降至 2.5 V、1,000 / 10,000 cd m⁻² 效率衰减压缩至 7% / 21%（归因于终端低 HOMO 抑制空穴捕获及高效能量转移，终端 $\log\varepsilon = 5.46$），更在 **高出一个数量级的初始亮度（1,000 cd m⁻²）下直接实测获得 LT80 = 16 h**（已略高于无敏化 `TADF-D2` 在 100 cd m⁻² 下的实测 15 h）。
3. **禁止混淆实测与外推**：摘要与 Table 2 中的 **`LT80 = 1,010 h`** 并非 `100 cd m⁻²` 实测值，而是严格按公式
   $$\mathrm{LT80@100\ cd\ m^{-2}} = \mathrm{LT80@1000\ cd\ m^{-2}} \times \left(\frac{1000}{100}\right)^{1.8} = 16 \times 10^{1.8} \approx 1010\text{ h}$$
   外推估算得出，其中加速因子 **`n = 1.8`** 借用前人 `ν-DABNA` PSF 文献假设值（`#page=7`）。此外，母体 `ν-DABNA-M` 的 PSF 对照器件结果仅引用 Supplementary Fig. 24–25，当前通道未附 SI，故无法直接对比母体与扩环体在 PSF 体系下的相对 LT80 倍数。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

**出处**：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；PDF `matsumuro-2026-acylation.pdf`（DOI: `10.1002/anie.2809640`），`#page=2–7`、Fig. 1–8。

Matsumuro 与 Hatakeyama 等（2026）基于此前报道的还原性 C–N 断键制得的 **`p-tBu-DABNA-NH`**（作为模型底物），开发了无需路易斯酸催化剂的高区域选择性后期 C–C 芳酰化方法（标准模型条件：**苯甲酰氯、120 °C、18 h**，后接 Pd 催化分子内偶联构建六元羰基稠环）。

### 3.1 最优反应对酰化试剂、光照环境与路易斯酸催化剂的三项反常要求

1. **酰化试剂种类——仅高亲电酰氯生效，常规羧酸/酯/酸酐完全失活**（`#page=2–3`，Fig. 2、Fig. 4b）：
   - 采用**苯甲酰氯（benzoyl chloride）**在避光、120 °C、18 h 下以 **99% 产率**高选择性生成 **C–C 键芳酰化产物**（无传统二芳胺的 N-酰化酰胺产物）；且底物适用范围可兼容 F/Cl/Br/I、萘/噻吩/苯并噻吩酰氯乃至脂肪族环己烷甲酰氯（`#page=4` Fig. 5）。
   - 更换为**苯甲酸（benzoic acid）、苯甲酸甲酯（methyl benzoate ester）或苯甲酸酐（benzoic anhydride）**，在相同优化条件（避光、120 °C）下**均完全观察不到任何目标 C–C 产物（0%）**（`#page=2`）。
   - **DFT 能垒印证**（B3LYP-D3BJ/6-31+G(d)，SMD = *o*-xylene 单点，`#page=3` Fig. 4a–b）：苯甲酰氯经 π-配合物（反应碳距 3.18 Å）通过芳正离子型过渡态（成键 C–C 距 1.593 Å）的活化自由能仅 **`ΔG‡ = 21.6 kcal mol⁻¹`**（竞争性 N-酰化生成酰胺的 `ΔG‡ = 25.3 kcal mol⁻¹`，高出 3.7 kcal mol⁻¹）；而**苯甲酸**与**苯甲酸酯**的 C–C 酰化活化自由能分别高达 **`65.0 kcal/mol`** 与 **`64.2 kcal mol⁻¹`**，动力学完全受阻。
2. **光照环境——必须避光，暴露于室内光下产率显著回落**（`#page=2`，Fig. 2、Table S2）：
   - **避光（dark）条件下**：苯甲酰氯酰化产率高达 **99%**。
   - **暴露于室内荧光灯（ambient fluorescent light）下**：产率可重复性地降至 **87%**，并伴有 **11% 原料未反应回收**（120 °C, 18 h）。
   - *机理推测边界*：作者明确指出该光效应的确切起源尚不清楚（"exact origin... remains unclear"），推测 MR 底物受光激发可能诱发**电子转移过程（electron-transfer process）**从而促进竞争性副反应，因此后续所有反应均在避光下执行（`#page=2`）。
3. **路易斯酸催化剂——反常地完全不需要，加入 AlCl₃ 反而恶化反应**（`#page=2–3`，Table S5）：
   - 传统傅克（Friedel–Crafts）酰化依赖路易斯酸活化酰化试剂；而该体系**无需任何路易斯酸催化剂**即可在 120 °C 下高选择性、高产率（99%）推进。
   - 当按传统策略**加入 `AlCl₃` 活化苯甲酰氯**时，尽管反应可在**室温**进行，但**仅得中等产率（moderate yields），同时伴生多种副产物（multiple byproducts）**，且**继续增加 `AlCl₃` 用量并不能提高反应效率**（`#page=3`）。（注：Table S5 中 `AlCl₃` 的具体当量与精确产率百分比存于 SI，当前通道未附 SI，**当前通道未记载该项**。）

### 3.2 氮桥原子逐个替换为氧原子的温度–产率断崖式下跌与电子机理根源

#### （1）结构对照：反应温度与分离产率的断崖变化（`#page=3`，Fig. 3 及 Table S4）

| 底物类型 | 桥连杂原子特征 | 反应温度条件 | 反应结果 / 分离产率 |
|---|---|---|---|
| **`p-tBu-DABNA-NH`**（模型基准） | 3 N（含 *t*Bu 供电子基） | **120 °C**（避光，18 h） | **99%**（选择性 C–C 酰化） |
| **`DABNA-NH`**（去 *t*Bu） | 3 N（无 *t*Bu） | 需升至 **150 °C** | 可进行（*注：具体分离产率仅嵌于 Fig. 3 位图中，文本层未提取到数字，当前通道未记载精确值*） |
| **单氧替换衍生物**（1N→1O） | **2 N + 1 O** | **200 °C** | **仅 12%**（分离产率断崖暴跌） |
| **`DOBNA`**（2N→2O） | **1 N + 2 O** | **200 °C** | **完全不反应（no reaction）** |
| 常规二芳胺（苯胺、二苯胺、咔唑、吩噁嗪） | 非 MR 骨架 | 更低温度（Table S4） | **唯一发生 N-酰化生成酰胺**，**无任何 C–C 键形成** |

#### （2）前线轨道（HOMO）与亲核位点（condensed Fukui 函数）根源（`#page=3–4`，Fig. 4c）
- **HOMO 能级门槛根源**：逐个用吸电子能力更强/给电子能力更弱的**氧原子替换氮桥原子**，会逐级**降低芳环体系的 HOMO 能级（lowering of the HOMO energy level）**，直接削弱 π 骨架的亲核性，从而造成亲电 C–C 酰化从 120 °C/99% → 200 °C/12% → 200 °C/完全失活的断崖式门槛（`#page=3`；注：Fig. 3 位图中可能标注的具体 HOMO eV 数值未出现在 PDF 文本层中，当前通道不予猜测）。
- **区域选择性翻转的 Fukui 函数根源**（B3LYP/def2-SVP，isovalue = 0.005，`#page=3–4` Fig. 4c）：
  - 在常规二芳胺（二苯胺、咔唑、吩噁嗪）中，condensed Fukui 函数显示**氮原子是全分子亲核性最强的位点**，因此遇到酰氯立即发生 N-亲核进攻而专一生成酰胺。
  - 而在 **`DABNA-NH`** 独特的 **MR 型电子结构**中，前线轨道严格局域于特定碳原子上，导致**中心苯环相对于氮原子邻位的两个碳原子展现出比 N–H 氮原子更高的亲核性（condensed Fukui 函数更大）**；叠加空间位阻效应，最终逆转了传统二芳胺的化学选择性，实现无催化剂、高区域选择性的 C–C 芳酰化（`#page=3–4`；注：具体原子级 Fukui 数值未印于正文文本中，故仅据原文给出定性排序）。

#### （3）后期闭环与深蓝器件性能闭环（`#page=4–7`，Fig. 6–8）
- **Pd 催化分子内交叉偶联闭环**：邻溴苯基酰化中间体（`Pd₂(dba)₃` 10 mol% / Xantphos 20 mol%）闭环产率 **81%**，溴萘衍生物（Xantphos 30 mol%）**64%**，氯噻吩衍生物（DPEphos 30 mol%）**42%**（`#page=4` Fig. 6）。
- **羰基并环对 SOC 与发光的调控**（1 wt% PhCzBCz 膜，`#page=4–5, 7`）：相较母体 `p-tBu-DABNA`，羰基稠环 **`p-tBu-DABNA-CO`** 蓝移（$\lambda_{\mathrm{PL}}$：**463 → 448 nm**）、窄化（FWHM：**26 → 20 nm**），$\Phi_{\mathrm{PL}}$ 由 0.801 略降至 0.714；尽管 $\Delta E_{\mathrm{ST}}$ 反而从 **0.150 增大至 0.265 eV**，但因计算 $S_1\text{–}T_1$ SOC 从 **0.046 cm⁻¹ 放大至 0.367 cm⁻¹**（约 8 倍），$\tau_d$ 由 **0.36 ms 骤缩至 5.26 μs**，$k_{\mathrm{RISC}}$ 由 **$3.42\times 10^3\text{ s}^{-1}$ 飙升至 $1.93\times 10^5\text{ s}^{-1}$**（约 56 倍；$k_{\mathrm{ISC}}$：$2.79\times 10^7 \to 4.26\times 10^6\text{ s}^{-1}$）。
- **器件验证 `p-tBu-DABNA-CO-TBP`**（经 3 步：酰化 `1o` **92%** → 分子内偶联 `3o` **68%** → Suzuki 偶联 **47%**，`#page=5–7` Fig. 8）：计算 $S_1\text{–}T_1$ SOC 进一步增至 **0.434 cm⁻¹**（较母体放大近 10 倍）；在 1 wt% PhCzBCz 膜中 $\lambda_{\mathrm{PL}} = 454\text{ nm}$、FWHM = **22 nm**、$\Phi = 0.917$、$\Delta E_{\mathrm{ST}} = 0.235\text{ eV}$、$\tau_d = 37.6\ \mu\text{s}$、$k_{\mathrm{ISC}} = 5.33\times 10^7\text{ s}^{-1}$、$k_{\mathrm{RISC}} = 3.08\times 10^4\text{ s}^{-1}$。以 PPF 为主体、`m4TCzPhBN` 为敏化剂的超荧光（HF）器件实现 $\lambda_{\mathrm{EL}} = \mathbf{451\text{ nm}}$、FWHM = **29 nm**、CIE **`(0.144, 0.083)`**，EQE（max / 100 / 1,000 cd m⁻²）为 **27.9% / 19.6% / 11.6%**，CE / PE 为 `22.1/15.8/9.9 cd A⁻¹` 与 `24.2/12.2/5.4 lm W⁻¹`（该文未报告器件工作寿命 LT）。

---

## 核心出处汇总（Wiki `slug` + 回查核实 PDF 文件名与页码）
1. **ACCz 内/外硼化与非经典 C–Me 断键**：Wiki `keshri-2025-accz`、`regioselective-borylation`；PDF `keshri-2025-accz.pdf`（`10.1002/adom.202501193`，`#page=2` Fig. 1 与反应条件、`#page=3` Fig. 2 构象能量、`#page=4` Table 1、`#page=5` Fig. 4 器件、`#page=6` Experimental Section）。
2. **IDCz-Br 一锅温度分流硼化**：Wiki `lee-2026-bn-gyr-one-pot`、`late-stage-borylation`；PDF `lee-2026-bn-gyr-one-pot.pdf`（`10.1002/anie.6875427`，`#page=2` 产率与二面角、`#page=4` Fig. 2 DFT、`#page=6` Table 1、`#page=7–8` Table 2）。
3. **23cIC 位阻引导 *exo*/*endo* 关环与螺旋手性**：Wiki `fan-2026-23cic-borylation`、`regioselective-borylation`；PDF `fan-2026-23cic-borylation.pdf`（`10.1002/anie.8856021`，`#page=2–3`、`#page=5–8` Fig. 3–4 与 Table 1–2）及同研究对照预印本 `fan-2026-23cic-borylation-version-0499.pdf`（`#page=6–7` 系列分离产率）；附注对照 Wiki `fan-2026-spirofluorene-32b-23c`（`10.1002/anie.5708575`）。
4. **后期直接双硼化扩环与直接/敏化 LT80 口径**：Wiki `hao-2025-late-borylation`、`late-stage-borylation`；PDF `hao-2025-late-borylation.pdf`（`10.1038/s41467-025-63908-y`，`#page=3–4` 理论计算与 Fig. 3 合成、`#page=5` Table 1、`#page=6` Table 2 与表注 f/g、`#page=7` 寿命外推公式）。
5. **后期无催化剂区域选择性芳酰化与杂原子门槛**：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；PDF `matsumuro-2026-acylation.pdf`（`10.1002/anie.2809640`，`#page=2` Fig. 2 避光与酰化试剂筛选、`#page=3` Fig. 3–4 路易斯酸/O 替换/DFT/Fukui、`#page=4–5` Fig. 5–7 闭环与 SOC、`#page=6–7` Fig. 8 与 HF 器件）。