以下回答严格基于本实验通道（Arm A：原始 PDF 与 `literature.sqlite3` 文本检索，并通过 `http://127.0.0.1:4624/research-pdf?id=<file_id>` 使用 `pymupdf` 逐页回查）核实的文献内容整理。凡当前 PDF 文本层未收录、位于嵌入式位图内或仅载于未收录的 Supporting Information（SI）中的细分参数，均逐一如实注明“当前通道未记载该项 / 文本层未提取到”。

---

## 一、同一前体的反应条件分流与非经典断键硼化

### 1. 大环芳胺前体 `ACCz`：试剂与温度翻转“腔内 C–H 硼化”与“外围硼化”
- **出处**：`dd36c32bf73f3d868fc8`（*Adv. Optical Mater.* 2025, 13, 2501193；Keshri, Nomura, Yasuda，“Interior and Exterior Boron Doping in Functional Azacalixarenes Triggering Narrowband Delayed Fluorescence”），PDF 电子页码 P1–P6 及 Table 1。
- **共同前体**：咔唑基修饰氮杂杯[3]芳烃 `ACCz`，经三步连续 Pd 催化 C–N 交叉偶联合成，总产率约 30%（P2）。
- **条件分流与区域选择性彻底翻转（P2）**：
  | 反应路线 | 硼化试剂与当量 | 温度 / 介质 | 目标产物与分离产率 | 副产物 / 对照结果 |
  | :--- | :--- | :--- | :--- | :--- |
  | **腔内 C–H 硼化** | $\text{BBr}_3$（约 30 equiv.），后经 Hünig 碱（$i\text{-Pr}_2\text{NEt}$）处理 | **220 °C**，密闭耐压釜，1,2-二氯苯（原文拼作 `1,2-dichlorobanzene`） | **`in-B-ACCz`：17%** | 若降至 **160 °C**，腔内硼化**完全不发生**，未得 `in-B-ACCz` |
  | **外围硼化** | **$\text{BI}_3$（2 equiv.）** | **160 °C**（注：正文未列明该步具体溶剂与反应时间，详见未收录的 SI） | **`ex-B-ACCz`：29%** | **`in-B-ACCz` 仅 ≈1%**（选择性彻底翻转） |
  - 机理上，用 $\text{BBr}_3$ 在 220 °C 下进行的一步（one-shot）腔内硼化通过串联 bora-Friedel–Crafts 反应，将腔内 3 个 C–H 键依次转化为 3 个 C–B 键，构成硼中心 4,8,12-三氮杂三角烯近平面骨架；而在 160 °C 下因腔内空间位阻拥挤、对亲电试剂反应活性低，反应停滞（P2）。
- **强亲电 $\text{BI}_3$ 诱导外围成环的非经典碳–碳断键成键机理（P2–P3）**：
  - 外围成环并非经典 C–H 亲电取代，而是经历**非经典的亲电 C–Me bora-Friedel–Crafts 路线（邻位去甲基化，ortho-demethylation of the adjacent mesityl group）**。
  - 具体而言，外围硼化初始步骤生成的含 **`-BI2`** 基团中间体具备极高亲电性，促使相邻均三甲苯基（mesityl）的邻位甲基发生分子内硼化伴随去甲基化——即通过**芳基碳–甲基碳（C–Me）键断裂并形成新 C–B 键**，完成外围六元环硼氮稠合，形成 `ex-B-ACCz`（P2）。
  - 构象–前线轨道协同调控（P3）：DFT 构象分析显示 `ACCz` 存在两个热平衡共存的稳定构象——局域极小 **conformer A** 与全局极小 **conformer B**（能量差仅 **1.24 kJ mol⁻¹**，A→B 翻转活化能 **7.75 kJ mol⁻¹**）。**conformer B** 的 HOMO 主要富集于腔内氨基邻位，利于腔内硼化；**conformer A** 的 HOMO 则最大化分布于外侧咔唑基邻位，有利于外围硼化。但原文同时指出，仅从部分硼化中间体的相对 Gibbs 自由能角度，仍难以完全定量解释该区域选择性（P3）。
  - 单晶构型差异（P2–P3）：`in-B-ACCz` 的硼中心 4,8,12-三氮杂三角烯核心近乎平面；而 `ex-B-ACCz` 因腔内保留的 3 个氢原子拥挤排斥，呈现高度扭曲构象（C1–H 与 C2–H 同向朝上，C3–H 朝下）。

### 2. 内/外硼化位置异构体的光谱半峰宽（nm vs eV）与 $k_{\text{RISC}}$ 反差
根据 `dd36c32bf73f3d868fc8` **Table 1（P4）**（测量口径：脱氧甲苯溶液 $10^{-5}\text{ M}$，瞬态 PL 测定温度 300 K；$\Delta E_{\text{ST}}$ 由荧光与低温磷光峰位差估算；$k_{\text{RISC}} = \Phi_{\text{d}} / (k_{\text{ISC}} \tau_{\text{p}} \tau_{\text{d}} \Phi_{\text{p}})$）：

| 化合物 | $\lambda_{\text{abs}}$ [nm] | $\lambda_{\text{PL}}$ [nm] | FWHM [nm / eV] | $\Phi_{\text{PL}}$ / $\Phi_{\text{p}}$ / $\Phi_{\text{d}}$ [%] | $\tau_{\text{p}}$ [ns] / $\tau_{\text{d}}$ [$\mu$s] | $k_{\text{r}}$ / $k_{\text{ISC}}$ [$10^7\text{ s}^{-1}$] | $k_{\text{RISC}}$ [$10^5\text{ s}^{-1}$] | $\Delta E_{\text{ST}}$ [eV] |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`ACCz`（前体）** | 342 | 395 | **50 / 0.39** | 10 / 10 / ≈0 | 2.8 / – | 3.6 / – | – | 0.53 |
| **`in-B-ACCz`（腔内）** | 380 | 394（紫光） | **20 / 0.16** | 37 / 35 / 2 | 3.5 / 37 | 2.9 / 5.5 | **0.02**（$2\times 10^3\text{ s}^{-1}$） | 0.17 |
| **`ex-B-ACCz`（外围）** | 410, 440 | 463（蓝光） | **30 / 0.17** | 97 / 32 / 65 | 3.5 / 22 | 2.6 / 5.8 | **1.4** | 0.13 |

- **FWHM 在 nm 与 eV 口径下的显著反差**：按波长口径，`ex-B-ACCz`（**30 nm**）比 `in-B-ACCz`（**20 nm**）宽出 **10 nm（+50%）**；但换算至能量口径后，两者几乎相当（**0.17 eV vs 0.16 eV**，仅差 **0.01 eV**）。这是因为 `ex-B-ACCz` 发光峰较 `in-B-ACCz` 红移 69 nm（463 nm vs 394 nm），按 $\Delta E \propto \Delta\lambda / \lambda^2$ 关系，相近的振动耦合能量带宽在长波端被几何放大为更宽的 nm 值。
- **$k_{\text{RISC}}$ 倍数反差**：按 Table 1 数值计算，`ex-B-ACCz` 的 $k_{\text{RISC}}$（$1.4 \times 10^5\text{ s}^{-1}$）是 `in-B-ACCz`（$0.02 \times 10^5\text{ s}^{-1}$）的 **70 倍**（正文 P5 表述为“高出一个数量级以上”），同时 $\Phi_{\text{d}}$ 由 2% 跃升至 65%、$\Phi_{\text{PL}}$ 由 37% 升至 97%。作者归因于 `ex-B-ACCz` 更小的 $\Delta E_{\text{ST}}$（0.13 vs 0.17 eV）以及扭曲氮杂杯[3]芳烃参与电子跃迁所带来的更大自旋轨道耦合（SOC）（注：Fig. 2b,c 中具体 SOC 数值位于位图内，当前通道文本层未提取到）。
- **器件表现（P5）**：`2 wt%-ex-B-ACCz: mCBP` 无敏化直接 OLED 在 100 cd m⁻² 下测得 $\lambda_{\text{EL}} = 466\text{ nm}$、FWHM = **33 nm**、CIE = (0.12, 0.11)、$\text{EQE}_{\max} = 23.1\%$（100 / 1000 cd m⁻² 下为 20.9% / 13.0%）。

### 3. 含溴稠环吲哚咔唑前体 `IDCz-Br` 与相关大环单/双硼分流对照
- **含溴稠环吲哚咔唑前体 `IDCz-Br` 的一锅温度分流**：
  - **出处**：`4c78f84718fa722ceaae`（*Angew. Chem. Int. Ed.* 2026, 65, e6875427；Lee, Yang, Yasuda，“One Molecular Platform, Three Distinct Narrowband Organoboron TADF Emitters: A Divergent One-Pot Strategy From Green to Red”），P1–P4、P6（Table 1）、P8（Table 2）。
  - 同一 5,11-二氢吲哚并[3,2-*b*]咔唑前体 `IDCz-Br` 经卤锂交换、与过量 **$\text{BBr}_3$** 反应及一锅串联硼化关环，利用竞争性的单硼化与双硼化路径同时生成绿、黄、红三种 MR-TADF 发光体：**`BN-G`**、**`BN-Y`**、**`BN-R`**（其中 `BN-Y` 与 `BN-R` 为后期路径分叉形成的区域异构体；正文全篇仅使用 $\text{BBr}_3$，未更换 $\text{BCl}_3$/$\text{BI}_3$；溶剂与 $\text{BBr}_3$ 当量在 P2 指引见未收录的 SI）。
  - **温度分流产率（P2）**：当反应温度从 **165 °C 降至 135 °C** 时：
    - `BN-G` 分离产率由 **15% 升至 27%**；
    - `BN-Y` 分离产率由 **10% 降至 8%**；
    - `BN-R` 分离产率由 **6% 降至 1%**。
  - **光物理要点（Table 1, P6；脱氧甲苯溶液 $10^{-5}\text{ M}$）**：`BN-G`（$\lambda_{\text{PL}}=516\text{ nm}$, FWHM = **20 nm / 92 meV**, $\Phi_{\text{PL}}\approx 100\%$, $\Delta E_{\text{ST}}=0.24\text{ eV}$, $k_{\text{RISC}}=3.3\times 10^3\text{ s}^{-1}$）、`BN-Y`（538 nm, **19 nm / 81 meV**, 97%, 0.18 eV, $17\times 10^3\text{ s}^{-1}$）、`BN-R`（594 nm, **22 nm / 76 meV**, 98%, 0.22 eV, $5.2\times 10^3\text{ s}^{-1}$）。（口径提示：Table 1 列头单位标为 `10^3 s^-1`，经表注公式代回实算分别为 $1.12, 20.4, 3.50\times 10^3\text{ s}^{-1}$，同属 $10^3\text{–}10^4\text{ s}^{-1}$；但 P3 正文概述为 `$10^4\text{–}10^5\text{ s}^{-1}$`，存在量级表述差异，特此注明。此外，`BN-G`/`BN-Y`/`BN-R` 各自精确硼原子数仅在 Fig. 1 位图中呈现，正文未逐一写明哪个为单硼哪个为双硼。）
- **其他佐证文献**：
  - 在 `c4c8487db7b874520736`（*Adv. Optical Mater.* 2026, 22, e71298；P3）中，氮杂杯[3]芳烃 `ACCz3` 用 **5 equiv. $\text{BI}_3$（*tert*-butylbenzene，130 °C）** 经 $i\text{-Pr}_2\text{NEt}$ 淬灭，一步逐步硼化得到单硼产物 **`B1-ACCz3`（5%）** 与双硼产物 **`B2-ACCz3`（27%）**。
  - 在 `9cb8a3f69d4e575a9a04`（“Chlorine-Enabled Double Borylation Strategy for π-Extended MR-TADF Emitters”）中，200 °C 下使用 $\text{BBr}_3$ 因反应活性较低无法生成目标双硼产物 `W-DABNA-Cl`，改用 $\text{BI}_3$ 方可实现氯导向双硼化。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 1. 外围位阻调控桥连双硼骨架的内/外向（endo/exo）关环与螺旋手性
- **出处**：ChemRxiv 预印本 `4ca9935a1e6c23d6d1cd`（2025-10-20；Fan, Liu, Zhang, Duan，“Steric/electronic effect-guided site-selective synthesis of di-boron embedded BN-MR-TADF molecules for narrowband high-efficiency OLEDs”），P1、P6–P7、P10–P13、P19–P20；正式发表版 `ba9d98ee37f5102df12d`（*Angew. Chem. Int. Ed.* 2026, 65, e8856021；Fan, Liu, Xiao et al.，“Precise Multi-Site Borylation Engineering of Indolo[2,3-c]Carbazole-Bridged Narrowband MR-TADF Emitters”），P1、P3、P6–P8（Table 1 & Table 2）。
- **骨架与反应条件**：以 **indolo[2,3-*c*]carbazole (`23cIC`)** 作为多位点桥连双硼母核，在无水二甲苯（`ba9d98ee` P3）中经 $\text{BBr}_3$ 硼化、0 °C 加 18 equiv. Hünig 碱、135 °C 搅拌 12 h 完成串联 Friedel–Crafts 关环（`4ca9935a` P6）。
- **位阻驱动的动力学–热力学竞争翻转（`4ca9935a` P6–P7, P10–P13；`ba9d98ee` P3）**：
  - **第一步取代**：由电子效应（ESP 与双描述符）主导，动力学上优先进攻电荷密度更高的 `23cIC` **中心苯环**（`ba9d98ee` P3）。
  - **第二步关环分流**（由关键中间体连接硼/咔唑苯环与 `23cIC` 的 C–N 单键旋转方向决定；向**侧苯环**旋转生成不对称 **`exo` 异构体**，向**中心苯环**旋转生成 $C_2$ 对称、拥挤度更高的 **`endo` 异构体**）：
    1. **`Tbu-exo` 与 `Ad-exo`**（无外围 $R_2$ 位阻基团时）：旋转向侧苯环位阻更小，**动力学与热力学双重占优**，排他性生成绿色 `exo` 产物。
    2. **`Tbu-tph-exo`**（$R_1 = \text{tert-butyl}$，$R_2 = \text{3,5-di-tert-butylphenyl}$）：向侧苯环旋转时，$R_2$ 与已成环 N–B–N 片段上 `tBu` 的排斥略高于向中心环旋转，故 `Tbu-tph-exo` 不具动力学优势；但其单点能显著低于 `Tbu-tph-endo`，反应受**热力学主导**，主产物仍为 `Tbu-tph-exo`（TLC 仅见痕量黄色 `endo` 斑点）。（注：`4ca9935a` P7 将 `Tbu-tph-exo`、`Ad-exo` 与 `Tbu-exo` 三者总分离产率范围合并报道为 **52%–73%**，未单列各自精确产率。）
    3. **`Ad-tph-endo` / `Ad-tph-exo`**（$R_1 = \text{adamantan-1-yl}$ 大位阻 1-金刚烷基，$R_2 = \text{3,5-di-tert-butylphenyl}$）：1-金刚烷基将外旋排斥急剧放大，动力学选择性彻底倾向内向关环，反应转为**动力学主导**，分离得**黄色 $C_2$ 对称 `Ad-tph-endo`（46%）** 与**绿色副产物 `Ad-tph-exo`（11%）**（`4ca9935a` P6）。（诚实注记：`4ca9935a` Fig. 2 与 Fig. 3 中具体的 ΔG/势能曲线数值嵌入于位图，当前通道文本层未提取到；另外 P13 末尾有一处原文措辞“although the single-point energy of Ad-tph-exo is still higher than that of Ad-tph-endo”，与前文“exo 为热力学产物”语义相悖，属预印本文字笔误风险，此处不擅自改写。）
- **螺旋手性锁定与构型稳定性（`ba9d98ee` P1, P3, P6–P8）**：
  - `Ad-tph-endo` 形成高度扭曲的 **`[7]helicene` 螺旋骨架**，手性 HPLC 拆分获得 **`(P)-`**（纯度 99.8%，ee = **99.6%**）与 **`(M)-Ad-tph-endo`**（纯度 99.7%，ee = **99.3%**）。
  - 外围大位阻抑制构型翻转，消旋（构型反转）Gibbs 自由能垒高达 **90.0 kcal/mol**（P6）。在 **250 °C、$1.3 \times 10^{-4}\text{ Pa}$** 真空蒸镀后回收样品仍保持 >99.5% 纯度，ee 维持 **99.3% (`P`) 与 99.2% (`M`)**，未见明显消旋（P6）。
  - **手性发光与器件（`ba9d98ee` Table 1–2, P6–P8）**：甲苯溶液 ($10^{-5}\text{ M}$) 中，`Tbu-exo` 为 $\lambda_{\text{em}} = 524\text{ nm}$、FWHM = **20 nm**、$\Phi_{\text{PL}}(\text{N}_2) = 95\%$、$\Delta E_{\text{ST}} = 0.27\text{ eV}$、$k_{\text{RISC}} = 1.50\times 10^4\text{ s}^{-1}$；`Ad-tph-endo` 为 $\lambda_{\text{em}} = 566\text{ nm}$、FWHM = **25 nm**、$\Phi_{\text{PL}}(\text{N}_2) = 95\%$、$\Delta E_{\text{ST}} = 0.25\text{ eV}$、$k_{\text{RISC}} = 0.615\times 10^4\text{ s}^{-1}$。CPL 不对称因子 **$g_{\text{lum}} = +3.60\times 10^{-3}$ (`P`) / $-3.61\times 10^{-3}$ (`M`)**；以 `DMIC-TRZ: 12 wt% PO-01: 1 wt% (P/M)-Ad-tph-endo` 制备的蒸镀器件在 1000 cd m⁻² 下 $\lambda_{\text{em}} = 568\text{ nm}$、FWHM = 33 nm、CIE = (0.504, 0.492)、$\text{EQE}_{\max/1000/10000}$ = **30.8% / 28.3% / 24.8% (`P`)** 与 **29.8% / 27.9% / 24.2% (`M`)**，峰值波长处 **$g_{\text{EL}} = 1.0\times 10^{-3}$ (`P`) / $0.9\times 10^{-3}$ (`M`)**。（预印本 `4ca9935a` Table 1 另报道 `Tbu-exo` 溶液加工顶发射器件在 25 mA cm⁻² 下 $\text{LT95} = 26\text{ h}$，并在 5000 cd m⁻² 下给出 Table 1 值 `653 h` / P20 正文值 `563 h`——两处数值不一致且正式版 Table 2 未列该寿命项，特此标注。）

### 2. 既有二硼母核后期直接双硼化扩环及深蓝效率–LT80 寿命权衡
- **出处**：`6ceae849e72a482c79ae`（*Nat. Commun.* 2025, 16, 8867；Hao, Ochi, Tanaka, Mamada, Naveen, Kondo, Kondo, Hatakeyama，“Late-stage direct double borylation of B/N-based multi-resonance framework enables high-performance ultra-narrowband deep-blue organic light-emitting diodes”），P1–P7（Table 1 & Table 2）。
- **位阻保护与可移除氯导向扩环策略（P3–P4）**：
  - 在前体 `3` 中引入 **Me 和 Mes 基团作为位阻保护**以封闭副反应位点，并以 **Cl 原子作为可移除对位导向基**；经化学计量 $\text{BI}_3$ 一步双硼化得 `ν-DABNA-M-Cl`（产率 **40%**），再经 $\text{NiCl}_2(\text{dppe})$ 与 $\text{NaBH}_4$ 还原脱氯再生 C–H 键得二硼母核 **`ν-DABNA-M`**（产率 **90%**）。
  - 最后对 `ν-DABNA-M` 实施后期直接双硼化（$\text{BI}_3$ 亲电硼化，随后用 **`Mes-MgBr`** 淬灭），精准在 HOMO 分布位点导入两个额外 B–Mes 单元，制得 **`ν-DABNA-M-B-Mes`**（产率 **48%**；注：正文 P4 未记载该最终步骤的 $\text{BI}_3$ 当量、溶剂与反应温度，当前通道未收录 SI）。
  - 与单纯 π 扩环导致红移（如 NOBNacene）不同，在 HOMO 位点引入 B–Mes 既扩展共轭又**提高跃迁能实现蓝移**，同时增强跃迁偶极矩、水平偶极取向及热/键稳定性（$T_{\text{d}}$：455 °C vs 443 °C；P4），并大幅减小 $S_0/S_1$ RMSD（0.095 Å vs `ν-DABNA-core` 的 0.149 Å）及放大 SOC（SCS-CC2/def2-TZVP：$\langle S_1|\hat{H}_{\text{SOC}}|T_1\rangle$ 为 **0.646 vs 0.005 cm⁻¹**，$\langle S_1|\hat{H}_{\text{SOC}}|T_2\rangle$ 为 **0.576 vs 0.049 cm⁻¹**；P4）。
- **光物理对比（Table 1, P5；1 wt% 掺杂 PMMA 膜）**：
  - `ν-DABNA-M` → `ν-DABNA-M-B-Mes`：$\lambda_{\max}$ 从 **473 nm 深蓝移至 463 nm**（−10 nm），FWHM 从 **17 nm 窄化至 16 nm**，$\Delta E_{\text{ST}}$ 从 **117 降至 109 meV**，$\Phi$ 为 **0.92 → 0.93**（$\Phi_{\text{TADF}}$：0.165 → 0.272），$\tau_{\text{F}}$ 为 **4.60 → 2.60 ns**，$\tau_{\text{TADF}}$ 为 **10.0 → 6.90 $\mu$s**，$k_{\text{F}}$ 从 **$1.64\times 10^8$ 升至 $2.57\times 10^8\text{ s}^{-1}$**，$k_{\text{ISC}}$ 从 **$3.89\times 10^7$ 升至 $11.4\times 10^7\text{ s}^{-1}$**，$k_{\text{RISC}}$ 从 **$1.22\times 10^5$ 升至 $2.05\times 10^5\text{ s}^{-1}$**。
- **直接 OLED 与铂配合物磷光敏化 OLED 的工作寿命（LT80）反差（Table 2, P6；正文 P7）**：

| 器件编号与类型 | 发光层核心组成 | $\lambda_{\text{EL}}$ [nm]（@1000 cd m⁻²） | FWHM [nm] | CIE $(x, y)$ | $V_{\text{on}}$ [V] | $\text{EQE}_{\max / 1000 / 10000}$ [%] | $\text{LT80}$ 口径与数值 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`TADF-D1`（无敏化直接）** | 1 wt% `ν-DABNA-M` | 477（2.60 eV） | 16 | (0.10, 0.16) | 3.3 | 33.0 / 16.5 / – | **67 h**（**直接实测** @ $100\text{ cd m}^{-2}$） |
| **`TADF-D2`（无敏化直接）** | 1 wt% `ν-DABNA-M-B-Mes` | **467（2.65 eV）** | **16** | **(0.12, 0.09)** | 3.4 | 32.0 / 18.2 / – | **15 h**（**直接实测** @ $100\text{ cd m}^{-2}$） |
| **`PSF-D3`（Pt 磷光敏化）** | **13 wt% `PtON-TBBI`** + 1 wt% `ν-DABNA-M-B-Mes` | 467 | 17（96 meV） | (0.12, 0.12) | **2.5** | 25.6 / 23.7 / **20.2** | **16 h**（**直接实测** @ **$1000\text{ cd m}^{-2}$**）；<br>**1010 h**（**亮度加速外推** @ $100\text{ cd m}^{-2}$，$n=1.8$） |

  - **核心权衡与严格口径区分**：
    1. **无敏化直接 TADF-OLED（同口径直接实测对比）**：后期双硼化虽保持超高 $\text{EQE}_{\max}$（32.0%）并将色坐标逼近 NTSC 纯蓝标准（CIE $y=0.09$），但直接实测 $\text{LT80@100 cd m}^{-2}$ 却从 `TADF-D1` 的 **67 h 剧降至 `TADF-D2` 的 15 h**（缩短约 **77.6% / 约 4.5 倍**）。作者归因于深蓝移后**光子能量升高（2.65 eV vs 2.60 eV）加速了器件降解**（P7）。
    2. **铂配合物磷光敏化 PSF-OLED（严格区分直接实测与加速外推）**：引入 `PtON-TBBI`（13 wt%）敏化剂后，借助 `ν-DABNA-M-B-Mes` 的强吸收（$\log\varepsilon = 5.46$）与较低 HOMO 抑制空穴俘获，效率滚降大幅压低（1000 / 10000 cd m⁻² 滚降仅 7% 与 21%），**直接实测获得 $\text{LT80@1000 cd m}^{-2} = 16\text{ h}$**。论文中的 **“LT80 > 1000 h @ 100 cd m⁻²（精确估算值 1010 h）”并非在 100 cd m⁻² 下直接实测**，而是采用经验亮度加速公式：
       $$\text{LT80@100 cd m}^{-2} = \text{LT80@1000 cd m}^{-2} \times \left(\frac{1000\text{ cd m}^{-2}}{100\text{ cd m}^{-2}}\right)^n$$
       其中**假设加速因子 $n = 1.8$**（借用文献中以 `ν-DABNA` 为终端发光体的 PSF 器件数值），由实测 $16\text{ h}$ 外推得 $16 \times 10^{1.8} = 1009.5 \approx \mathbf{1010\text{ h}}$（P6 Table 2 脚注 g 与 P7）。此外，文中提及的 `ν-DABNA-M` PSF 对照器件数据载于未收录的 SI Fig. 24，因此当前通道无法给出同一 PSF 架构下扩环前后的 LT80 直接对比值。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

- **出处**：`a62220da31f1be513569`（*Angew. Chem. Int. Ed.* 2026, 65, e2809640；Matsumuro, Hayakawa, Okano, Hatakeyama，“Regioselective Acylation for the Versatile Synthesis of Carbonyl-Functionalized Boron-Based Multiple Resonance Emitters”），P1–P7（其中模型底物 `p-tBu-DABNA-NH` 源自该课题组前作 `61507668d89d2f7cbfaf` 的选择性 C–N 键断裂策略）。

### 1. 反常最优反应条件（模型反应：`p-tBu-DABNA-NH` + 苯甲酰氯，120 °C，18 h）
1. **酰化试剂要求（必须为高亲电性酰氯）**：
   - 使用**苯甲酰氯**（及各类卤代/芳杂环/乃至非芳族环己烷甲酰氯）可高效高选择性发生 C–C 酰化（P2, P4）。
   - 若在最优条件（避光、120 °C）下改用**苯甲酸（benzoic acid）、苯甲酸甲酯（methyl benzoate ester）或苯甲酸酐（benzoic anhydride）**，则**完全观测不到目标 C–C 酰化产物**（P2）。
   - **DFT 依据**（B3LYP-D3BJ/6-31+G(d)，溶剂效应 SMD = *o*-xylene；P3）：苯甲酰氯与 `DABNA-NH` 先形成 C–C 距 3.18 Å 的 π-配合物，再经芳正离子型（arenium ion-type）过渡态（成键 C–C 距 1.593 Å）关环，活化自由能仅 **$\Delta G^\ddagger = 21.6\text{ kcal mol}^{-1}$**；而苯甲酸与苯甲酸甲酯对应过渡态能垒骤升至 **65.0 kcal/mol** 与 **64.2 kcal mol⁻¹**（苯甲酸酐的数值未在正文文字中列出，当前通道未提取到 Fig. 4b 位图内数据）。
2. **反常避光要求（室内光有害）**：
   - 在**室内荧光灯光照（ambient fluorescent light）**下，120 °C、18 h 仅得到 **87%** 产率（回收 **11%** 原料）。
   - 仅切换至**避光条件（dark）**，目标 C–C 酰化产率即提高至 **99%**（P2）。作者指出该避光增产效应可重复观测，推测**室内光照激发 MR 底物可能触发电子转移（electron-transfer）过程，从而促进竞争副反应**，但确切机制尚待进一步确认（P2）。
3. **反常无路易斯酸催化剂要求（加入 $\text{AlCl}_3$ 适得其反）**：
   - 不同于传统 Friedel–Crafts 酰化必须依赖路易斯酸，本反应**无需任何路易斯酸催化剂**即可高效、专一地发生 C–C 成键（P2–P3）。
   - 若按传统做法加入 **$\text{AlCl}_3$** 活化苯甲酰氯，虽可在室温下反应，但**仅获中等产率（only moderate yields），并伴随大量多种副产物（multiple byproducts）**；增加 $\text{AlCl}_3$ 用量亦不能改善反应效率（P3）。
4. **与常规芳胺的反转对比**：在相同苯甲酰氯条件下，苯胺、二苯胺、咔唑、吩噁嗪等常规芳胺均在较低温度下**专一生成酰胺（N-酰化）产物，完全不发生 C–C 成键**（P3）。对于 `DABNA-NH`，DFT 计算显示 C–C 酰化活化自由能（**21.6 kcal mol⁻¹**）比竞争性 N–酰化（酰胺化）低 **3.7 kcal mol⁻¹**（后者 **$\Delta G^\ddagger = 25.3\text{ kcal mol}^{-1}$**），与无酰胺副产物的实验事实完全一致（P3）。

### 2. 氮桥原子逐个被氧原子取代的断崖式门槛（P2–P3, Fig. 3）
| 底物结构特征 | 反应温度 | 分离产率 / 反应结果 |
| :--- | :--- | :--- |
| **`p-tBu-DABNA-NH`（双氮桥 + *t*Bu）** | **120 °C** | **99%**（避光）/ **87%**（室内光，11% 原料回收） |
| **无 *t*Bu 修饰的 `DABNA-NH` 衍生物** | **150 °C**（需升温） | 可进行反应（具体产率标注于 Fig. 3 位图，当前文本层未提取到） |
| **1 个 N 替换为 O（N,O 杂桥）** | **200 °C** | 活性断崖式下降，**分离产率仅 12%** |
| **2 个 N 均替换为 O（`DOBNA`）** | **200 °C** | **完全不反应（no reaction）** |

### 3. 前线轨道与缩合 Fukui 函数根源（P3–P4）
- **HOMO 能级降低削弱亲核性**：将母核中给电子性氮桥原子逐个替换为电负性更高的氧原子，会导致**HOMO 能级持续下降**，显著削弱芳环体系的**亲核性**，抬高亲电酰化反应能垒，表现为反应温度从 120 °C 飙升至 200 °C 而产率从 99% 断崖跌落至 12% 乃至 0（完全不反应）（P3）。（诚实注记：各底物的具体 HOMO eV 数值未在正文文字中列出，当前通道未收录 SI。）
- **缩合 Fukui 函数（condensed Fukui function，B3LYP/def2-SVP，isovalue = 0.005）揭示亲核位点翻转**：
  - 在常规二芳胺（如二苯胺、咔唑、吩噁嗪）中，最亲核位点集中于 **N 原子**，因而优先发生 N–酰化生成酰胺（P3）。
  - 在 **`DABNA-NH`** 中，独特的 MR 型电子构型使前线轨道原子级局域化：**中心苯环上相对于氮原子邻位的两个碳原子展现出比 N–H 氮原子更强的亲核性**；结合空间位阻效应，与实验上压倒性的 C–C 区域选择性完全吻合（P3–P4）。（注：各原子的具体 condensed Fukui 数值呈现在 Fig. 4c 位图/等值面中，当前通道文本层未提取到。）
- **光物理衍生价值简述（P5, P7）**：经分子内关环构筑羰基稠环 **`p-tBu-DABNA-CO`** 后，相比 `p-tBu-DABNA`，虽然 $\Delta E_{\text{ST}}$ 从 **0.150 eV 增至 0.265 eV**，但羰基轨道参与使 $\langle S_1|\hat{H}_{\text{SOC}}|T_1\rangle$ 由 **0.046 cm⁻¹ 增至 0.367 cm⁻¹**，从而将延迟荧光寿命从 **0.36 ms** 大幅缩短至 **5.26 $\mu$s**，$k_{\text{RISC}}$ 从 **$3.42\times 10^3\text{ s}^{-1}$ 跃升至 $1.93\times 10^5\text{ s}^{-1}$**（约 56 倍）；进一步衍生出的 `p-tBu-DABNA-CO-TBP` 在 `m4TCzPhBN` 敏化 HF-OLED 中实现 $\lambda_{\text{EL}} = 451\text{ nm}$、FWHM = 29 nm、CIE = (0.144, 0.083) 与 $\text{EQE}_{\max} = 27.9\%$。