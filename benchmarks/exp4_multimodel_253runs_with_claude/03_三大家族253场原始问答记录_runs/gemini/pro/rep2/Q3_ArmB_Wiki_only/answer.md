> **实验通道声明（Arm B：Wiki 知识库 + 研究检索台 `desk8.sqlite3` 只读证据）**
> 本回答全部数据与结论均严格取自授权 Wiki 词条（`<WIKI_ROOT>/page/*.md`，共 1,369 篇）及研究检索台数据库（`<WIKI_ROOT>/special/mr-tadf/research/research-lab/desk8.sqlite3` 中 `page`、`chunk`、`record`、`link`、`mention` 等表）。未访问任何原始 PDF。凡在当前 Wiki 通道中确实未收录的底层合成条件、反应机理或计算参数，均明确标注为**“当前通道未记载该项”**，不作推测或编造。

---

## 一、同一前体的反应条件分流与非经典断键硼化

当前 Wiki 通道就“同一前体的一锅/分流硼化”收录了**含溴稠环吲哚咔唑前体（IDCz-Br）**的完整温度分流、光谱（同时含 nm 与 meV/eV）及器件数据，并收录了**大环氮杂杯芳烃前体（ACCz）**的内/外硼化归属及单组器件数据，另有两篇共同前体温度调控多硼化对照文献。就**三卤化硼试剂切换翻转区域选择性、非经典碳–碳断键成键机理及 in-B-ACCz/ex-B-ACCz 的双单位带宽与 $k_{\text{RISC}}$ 对比**等底层细分项，当前通道存在明确缺口，以下逐一分述。

### 1.1 IDCz-Br 一锅分流硼化：温度调控产物比例与 nm/eV 带宽及 $k_{\text{RISC}}$ 反差

- **反应与温度分流产率**（来源：`lee-2026-bn-gyr-one-pot` `[^2]`；`divergent-synthesis` `[^1]`；DOI：`10.1002/anie.6875427`）：
  - 含溴吲哚咔唑前体 **IDCz-Br** 经一锅锂化、硼化及关环，同时分流得到单硼产物 **BN-G** 与两种双硼区域异构体 **BN-Y**、**BN-R**（消歧：此处 BN-R 为 Lee 等 2026 年双硼分子，不同于 `cai-2023-bn-r` 的同名分子）。
  - **135 °C** 分离产率：**BN-G 27%**、**BN-Y 8%**、**BN-R 1%**。
  - **165 °C** 分离产率：**BN-G 15%**、**BN-Y 10%**、**BN-R 6%**。
  - 温度从 135 °C 升至 165 °C 时，单硼 BN-G 显著下降（−12 个百分点），而双硼 BN-Y（+2 个百分点）和螺旋双硼 BN-R（+5 个百分点）上升；计算支持“外侧先反应、中心 IDCz 后期分流形成两种双硼异构体”的可能路径，但单硼 BN-G 是否确为后续反应中间体，仍需额外路径证据（`late-stage-borylation` `[^2]`）。
  - 单晶代表二面角：**BN-G 21.4°**、**BN-Y 18.8°**；**BN-R** 含一对方向相反的螺旋单元，代表二面角为 **±15.2°**（`lee-2026-bn-gyr-one-pot` `[^2]`–`[^4]`）。

- **光物理、nm vs meV/eV 带宽与 $k_{\text{RISC}}$ 对照**（来源：`lee-2026-bn-gyr-one-pot` `[^3]`–`[^5]` 及 `desk8.sqlite3` 记录 `wiki:lee-bngyr-*`；口径：脱氧甲苯 $10^{-5}\ \text{M}$ ／ Film A: 1 wt% mCBP ／ Film B: 1 wt% DMIC-Trz；$k_{\text{RISC}}$ 为原表 Table 1 模型估计值）：

| 发射体 | PL 峰（nm） | PL FWHM（nm） | PL FWHM（meV / eV） | PLQY（%） | $\tau_d$（μs） | $k_{\text{RISC}}$（$\text{s}^{-1}$） | 计算总 HR 因子 |
|---|---|---|---|---|---|---|---|
| **BN-G** | 516 / 517 / 519 | 20 / 22 / 24 | 92 / 101 / 110 meV（0.092 / 0.101 / 0.110 eV） | ≈100 / 96 / 98 | 463 / 368 / 291 | $3.3\times10^3$ / $4.1\times10^3$ / $3.4\times10^3$ | 2.24 |
| **BN-Y** | 538 / 542 / 540 | 19 / 24 / 24 | 81 / 96 / 99 meV（0.081 / 0.096 / 0.099 eV） | 97 / ≈100 / 99 | 116 / 137 / 114 | $1.7\times10^4$ / $1.3\times10^4$ / $2.0\times10^4$ | 1.57 |
| **BN-R（Lee 2026）** | 594 / 601 / 600 | 22 / 25 / 25 | 76 / 86 / 86 meV（0.076 / 0.086 / 0.086 eV） | 98 / 98 / 97 | 327 / 200 / 272 | $5.2\times10^3$ / $7.5\times10^3$ / $8.3\times10^3$ | 1.49 |

  *对应 `record_id`（`desk8.sqlite3`）：BN-G `wiki:lee-bngyr-g-{tol,a,b}-{p,h,M,y,r}`；BN-Y `wiki:lee-bngyr-y-{tol,a,b}-{p,h,M,y,r}`；BN-R `wiki:lee-bngyr-r-{tol,a,b}-{p,h,M,y,r}`。*
  - **单位反差**：按波长（nm）计，红光 **BN-R** 在三种介质中最宽（22 / 25 / 25 nm）；但换算至能量尺度（meV/eV）后反倒最窄（甲苯 **76 meV**，薄膜 **86 meV**，显著低于 BN-G 的 **92 / 101 / 110 meV** 与 BN-Y 的 **81 / 96 / 99 meV**），与其总 Huang–Rhys 因子从 2.24（BN-G）降至 1.57（BN-Y）和 1.49（BN-R）一致（`lee-2026-bn-gyr-one-pot` `[^4]``[^5]`）。
  - **$k_{\text{RISC}}$ 倍数与口径勘误**：依据 Table 1 实列数值计算，双硼区域异构体 **BN-Y** 的 $k_{\text{RISC}}$ 在甲苯 / mCBP / DMIC-Trz 中分别为 **BN-G** 的约 **5.2 倍 / 3.2 倍 / 5.9 倍**，亦为 **BN-R** 的约 **3.3 倍 / 1.7 倍 / 2.4 倍**。需注意原文正文将 $k_{\text{RISC}}$ 量级笼统概括为 $10^4\text{–}10^5\ \text{s}^{-1}$，但 Table 1 九行实际范围为 $3.3\times10^3\text{–}2.0\times10^4\ \text{s}^{-1}$（`lee-2026-bn-gyr-one-pot` `[^3]`–`[^5]`）。
  - **配套直接发光 OLED 数据**（20 nm 发光层、1 wt% 终端；EL 谱对应 1,000 cd/m²；`lee-2026-bn-gyr-one-pot` `[^6]``[^7]`，`wiki:lee-bngyr-*-{a,b}-el-*`）：
    - Film A（mCBP，$V_{\text{on}}$ = 3.8–3.9 V，**LT50 初始亮度 200 cd/m²**）：BN-G 516 nm / 21 nm（97 meV），$\text{EQE}_{\max}$ 30.9%（@100: 22.6%、@1,000: 10.9%），LT50 36 h；BN-Y 541 nm / 22 nm（93 meV），35.3%（27.0% / 14.5%），LT50 43 h；BN-R 601 nm / 25 nm（86 meV），34.0%（23.7% / 12.2%），LT50 38 h。
    - Film B（DMIC-Trz，$V_{\text{on}}$ = 2.6 V，**LT50 初始亮度 1,000 cd/m²**）：BN-G 519 nm / 24 nm（110 meV），$\text{EQE}_{\max}$ 27.2%（20.0% / 10.4%），LT50 1,101 h；BN-Y 541 nm / 24 nm（100 meV），31.1%（28.6% / 20.4%），LT50 2,478 h；BN-R 600 nm / 25 nm（87 meV），30.3%（23.1% / 11.0%），LT50 1,561 h。
    - 寿命同时受初始亮度（200 vs 1,000 cd/m²）与发光层后电子传输层（mSiTrz vs DMIC-Trz）影响，不可直接跨套比较。
  - **三卤化硼试剂条件**：当前通道未记载该一锅反应中更换三卤化硼试剂种类（如 $\text{BCl}_3$/$\text{BBr}_3$/$\text{BI}_3$）的对照实验或具体试剂当量。

### 1.2 大环芳胺前体 ACCz 的内外硼化位置异构（及同库温度分流对照）

- **ACCz 已记载事实**（来源：`keshri-2025-accz` `[^1]`–`[^3]`；`divergent-synthesis` `[^2]``[^3]`；`regioselective-borylation` `[^1]`；DOI：`10.1002/adom.202501193`）：
  - Keshri、Nomura 与 Yasuda 以同一大环氮杂杯芳烃前体 **ACCz** 制备两个位置异构的硼发射体，并通过单晶结构核实内硼化产物 **in-B-ACCz** 与外硼化产物 **ex-B-ACCz**。
  - 器件数据仅记录了 **2 wt% ex-B-ACCz 掺杂 mCBP** 的直接器件：EL 峰 **466 nm**、FWHM **33 nm**、$\text{EQE}_{\max}$ **23.1%**，100 cd/m² 时 **20.9%**，1,000 cd/m² 时 **13.0%**（`wiki:accz-2wt-peak`, `wiki:accz-2wt-width`, `wiki:accz-2wt-max`, `wiki:accz-2wt-eqe100`, `wiki:accz-2wt-eqe1000`）。

- **同库其他共同前体温度调控多硼化对照（注意不可混淆为 ACCz 数据）**：
  - **吲哚咔唑前体 + $\text{BBr}_3$ 一锅硼化**（`yang-2026-bntph-borylation` `[^3]``[^4]`，DOI：`10.1007/s11426-025-3341-4`）：共同前体 2 以 $\text{BBr}_3$ 进行一锅硼化，160 °C 主产单硼 **1BNTPh**（6 位硼化），180 °C 时双硼 **2BNTPh** 比例升高，200 °C 主产三硼 **3BNTPh**；原文正文未给出各温度产物分布百分比。
  - **末端咔唑梯形前体一锅硼化**（`gupta-2026-b2n3-b3n3` `[^5]``[^6]`，DOI：`10.1002/ceur.70376`）：共同前体在 **130 °C** 条件提高 **B2N3** 分离产率（甲苯 PL 441 / 32 nm），在 **190 °C** 条件优先分离到 **B3N3**（甲苯 PL 427 / 25 nm）；当前通道未记载各自具体分离产率百分比和具体三卤化硼试剂。
  - 另须消歧：`keshri-accz3-macrocycles`（`B1-ACCz3` / `B2-ACCz3`，DOI：`10.1002/adom.71298`）为另一组氮杂杯芳烃效率反转研究（EL 460/30 nm vs 475/26 nm），`keshri-2026-yellow`（`ch-TABNA`，DOI：`10.1002/adom.72024`）为双硼空腔嵌入研究，均不属于 ACCz 的 in/ex 内外硼化异构对。

### 1.3 第一层面在当前通道的未记载项（诚实边界）

经对全部 1,369 篇 Wiki 词条及 `desk8.sqlite3`（`record` 49,989 条、`chunk` 3,887 段、`page.fulltext`）检索 `BBr3`、`BCl3`、`BI3`、`断键`、`in-B-ACCz`、`ex-B-ACCz` 等关键词，确认以下细分内容**当前通道未记载该项**：
1. 更换三卤化硼试剂种类（$\text{BCl}_3$ / $\text{BBr}_3$ / $\text{BI}_3$）翻转 ACCz“腔内碳–氢硼化”与“外围硼化”区域选择性的具体试剂组合、温度与分离产率；
2. 强亲电三卤化硼诱导外围成环的**非经典碳–碳断键成键机理**（断键位点、重排中间体、反应途径及计算能垒）；
3. **in-B-ACCz** 与 **ex-B-ACCz** 各自的 PL 峰位、波长单位（nm）与能量单位（eV/meV）半峰宽精确值（`keshri-2025-accz` 仅定性表述“掺杂膜测试列出不同的 PL 峰和带宽”）；
4. **in-B-ACCz** 与 **ex-B-ACCz** 的延迟寿命、$k_{\text{RISC}}$ 具体数值与倍数反差，以及 in-B-ACCz 的器件性能。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 2.1 桥连双硼骨架的内/外向异构关环与螺旋手性（23cIC 及 32b/23c 系列）

- **23cIC 多位点硼化：exo 绿光与 endo 螺旋圆偏振黄光**（来源：`fan-2026-23cic-borylation` `[^1]`–`[^6]`；`regioselective-borylation` `[^2]`；`desk8.sqlite3` `wiki:next2-*`；DOI：`10.1002/anie.8856021`）：
  - **构型调控与混杂因素边界**：以 **indolo[2,3-c]carbazole（23cIC）** 为桥接单元，借助电子效应与空间位阻控制多位点硼化关环方向，得到外向 **Tbu-exo**（exo 构型）和内向 **Ad-tph-endo**（endo 构型；进一步拆分得到 **(P)-** 与 **(M)-Ad-tph-endo** 一对螺旋对映体）。`regioselective-borylation` `[^2]` 特别提示：对比 Tbu-exo 与 Ad-tph-endo 时，外围取代基亦同步改变，因此光谱差异不能全部归因于关环方向本身。
  - **溶液光物理**（$1\times10^{-5}\ \text{M}$ 甲苯，298 K，Table 1）：
    - **Tbu-exo**：PL **524 nm** / FWHM **20 nm**；通氮 PLQY **95%**（充氧 **66%**，`wiki:next2-tbu-o2-plqy`）；$\tau_d$ **116 μs**；估算 $k_{\text{RISC}}$ **$1.50\times10^4\ \text{s}^{-1}$**（`wiki:next2-tbu-n2-fit-risc`）。
    - **Ad-tph-endo**：PL **566 nm** / FWHM **25 nm**；通氮 PLQY **95%**（充氧 **75%**，`wiki:next2-ad-o2-plqy`）；$\tau_d$ **228 μs**；估算 $k_{\text{RISC}}$ **$6.15\times10^3\ \text{s}^{-1}$**（`wiki:next2-ad-n2-fit-risc`；Tbu-exo 约为其 2.44 倍）。
    - *测量口径冲突说明*：Table 1 表注将瞬时寿命实验标为充氧甲苯，而正文将瞬态实验描述为通氮处理；Wiki 从表注并保留该差异。
  - **圆偏振光学与器件指标**：
    - 溶液光致 CPL（$1\times10^{-5}\ \text{M}$ 甲苯）：**(P)/(M)-Ad-tph-endo** 的 $g_{\text{lum}}$ 分别为 **+3.60×10⁻³** 与 **−3.61×10⁻³**（`fan-2026-23cic-borylation` `[^2]`）。
    - 真空蒸镀磷光敏化器件（DMIC-TRZ 主体、1 wt% 终端；1,000 cd/m² 光谱，`wiki:next2-*`）：
      - **(P)-Ad-tph-endo**（12 wt% PO-01）：EL **568 nm / 33 nm**；$\text{EQE}_{\max}$ **30.8%**、@1,000 **28.3%**、@10,000 **24.8%**；$|g_{\text{EL}}|$ **1.0×10⁻³**。
      - **(M)-Ad-tph-endo**（12 wt% PO-01）：EL **568 nm / 33 nm**；$\text{EQE}_{\max}$ **29.8%**、@1,000 **27.9%**、@10,000 **24.2%**；$|g_{\text{EL}}|$ **0.9×10⁻³**。
      - *光谱峰位口径区分*：正文所报 CPEL 峰位为 **587 nm**，须与 Table 2 的总 EL 峰 **568 nm** 分开读取（`fan-2026-23cic-borylation` `[^5]``[^6]`）。
      - **Tbu-exo**（12 wt% $\text{Ir(ppy)}_2(\text{acac})$）：EL **530 nm / 27 nm**；$\text{EQE}_{\max}$ **30.4%**、@1,000 **29.3%**、@10,000 **21.0%**。
    - 独立溶液加工顶发射器件（**0.5% Tbu-exo**，1,000 cd/m²）：EL **532 nm / 21 nm**，CIE **(0.21, 0.75)**，最大电流效率 **200.9 cd/A**、@1,000 **200.8 cd/A**、@10,000 **173.8 cd/A**（Table 2；同页正文另作 173.6 cd/A）。
  - *未记载项*：当前通道未记载 `fan-2026-23cic-borylation` 中外围取代基调控关环方向的具体试剂/温度/分离产率、位阻取代基全名展开及器件运行寿命（LT80/LT90）。

- **同团队互补体系：螺芴刚化双硼 32b-exo / 23c-endo / 32b-endo**（来源：`fan-2026-spirofluorene-32b-23c` `[^1]`–`[^6]`；`oled-stability`；`desk8.sqlite3` `wiki:next5-*`；DOI：`10.1002/anie.5708575`）：
  - 室温 $1\times10^{-5}\ \text{M}$ 甲苯 PL（按 32b-exo / 23c-endo / 32b-endo）：**524/17 nm、541/19 nm、565/19 nm**；通氮 PLQY **95% / 94% / 94%**；$\tau_d$ **24.1 / 48.0 / 32.7 μs**；$k_{\text{RISC}}$ **$5.3\times10^4$ / $2.6\times10^4$ / $4.2\times10^4\ \text{s}^{-1}$**。
  - 1 wt% DMIC-TRZ 敏化器件（分别配 8 wt% $\text{Ir(ppy)}_2(\text{acac})$、10 wt% $\text{Ir(mppy)}_3$、10 wt% PO-01；1,000 cd/m²）：EL **530/22、546/25、573/26 nm**；$\text{EQE}_{\max}$ **32.5%、36.2%、31.3%**；@50,000 cd/m² **27.0%、30.1%**（摘要 30.2%）、**21.9%**。
  - 寿命（**终点为 LT90，不可与 LT80 混比**）：**23c-endo** 的 $\text{Ir(mppy)}_3$ 敏化器件在初始 **10,000 cd/m²** 下实测 **LT90 = 242 h**，按指数 **1.70** 外推至初始 **1,000 cd/m²** 得 **12,128 h**（`fan-2026-spirofluorene-32b-23c` `[^5]``[^6]`）。
  - *未记载项*：当前通道未记载该系列关环的合成产率及位阻选择性反应机理细节。

### 2.2 既有二硼母核后期直接双硼化扩环（ν-DABNA-M → ν-DABNA-M-B-Mes）：效率–寿命权衡

Hao 等（*Nature Communications* 16, 2025, 8867；DOI：`10.1038/s41467-025-63908-y`）对二硼母核 **ν-DABNA-M** 实施后期直接双硼化得到 **ν-DABNA-M-B-Mes**，实现了 **10 nm 深蓝移**并保持 **16 nm** 超窄带，但在**无敏化直接 OLED** 与 **PtON-TBBI 磷光敏化 OLED** 中呈现截然不同的效率滚降与 LT80 响应（来源：`hao-2025-late-borylation` `[^1]`–`[^3]`；`late-stage-borylation` `[^1]`；`oled-stability`；`desk8.sqlite3` 记录 `wiki:hao-d1/d2/d3-*` 及其 Table 2 原文 excerpt）：

| 器件编号与发光模式 | 终端 / 敏化剂配方 | EL 峰 / FWHM（nm，@1,000 cd/m²） | CIE (x, y) / $V_{\text{on}}$ | $\text{EQE}_{\max}$ / @1,000 / @10,000（%） | **LT80 实测值（条件）** | **LT80 外推值（条件）** |
|---|---|---|---|---|---|---|
| **TADF-D1**（无敏化直接） | 1 wt% **ν-DABNA-M**（mCBP 与 DOBNA-Tol） | **477 / 16** | (0.10, 0.16) / 3.3 V | **33.0** / **16.5** / —（excerpt 另含 @10/100: 29.5%/23.7%） | **67 h**（初始 **100 cd/m²**，直接实测） | — |
| **TADF-D2**（无敏化直接） | 1 wt% **ν-DABNA-M-B-Mes**（mCBP 与 DOBNA-Tol） | **467 / 16** | (0.12, 0.09) / 3.4 V | **32.0** / **18.2** / —（excerpt 另含 @10/100: 31.1%/25.4%） | **15 h**（初始 **100 cd/m²**，直接实测） | — |
| **PSF-D3**（Pt 配合物敏化） | 1 wt% **ν-DABNA-M-B-Mes** + **13 wt% PtON-TBBI**（PSF-D3 具体主体比例当前通道未单列） | **467 / 17** | (0.12, 0.12) / 2.5 V | **25.6** / **23.7** / **20.2** | **16 h**（初始 **1,000 cd/m²**，直接实测） | **1,010 h**（外推至 **100 cd/m²**，加速指数 **1.8**） |

*对应 `record_id`（`desk8.sqlite3`）：`wiki:hao-d1-{peak,width,eqe,q1000,lt80}`、`wiki:hao-d2-{peak,width,eqe,q1000,lt80}`、`wiki:hao-d3-{peak,width,eqe,q1000,measured-q10000,measured-lt80,projected-lt80}`。*

- **核心对比与实测/外推严格区分**：
  1. **无敏化直接器件（同口径实测，100 cd/m²）**：后期双硼化使 EL 从 477 nm 蓝移 10 nm 至 467 nm（FWHM 保持 16 nm，1,000 cd/m² 下 EQE 从 16.5% 升至 18.2%），峰值 EQE 微降（33.0% → 32.0%），但 **LT80（@100 cd/m² 实测）从 67 h 骤降至 15 h**（仅为母体的 **22.4%**，缩短约 **4.5 倍**）。
  2. **铂配合物敏化器件（必须区分 1,000 cd/m² 实测与 100 cd/m² 外推）**：改用 **13 wt% PtON-TBBI** 敏化后，开启电压由 3.4 V 降至 **2.5 V**，带宽仅微增 1 nm（16 → 17 nm），峰值 EQE 低于直接器件（25.6% vs 32.0%），但滚降显著受抑，1,000 cd/m² 下 EQE 升至 **23.7%**（10,000 cd/m² 仍维持 **20.2%**）。寿命方面：**直接在初始 1,000 cd/m² 下实测的 LT80 为 16 h**（与无敏化器件在 100 cd/m² 下测得的 15 h 数值相近，但初始亮度高出一个数量级）；按亮度加速公式与指数 **$n = 1.8$**（$16\times(1000/100)^{1.8}\approx 1,009.5\ \text{h}$，原文取 **1,010 h**）外推至 **100 cd/m²** 得到 **1,010 h**（若与实测口径并列比较，分别约为 TADF-D2 实测 15 h 的 **~67 倍**、母体 TADF-D1 实测 67 h 的 **~15 倍**，但必须注明这是**外推值 vs 实测值**）。
  3. **excerpt 中的电子能级线索与跨研究警示**：`wiki:hao-d3-measured-lt80` 摘录提及 ν-DABNA-M-B-Mes 具有较低的 HOMO 能级（"low-lying HOMO level"）。跨文献对照时须区分寿命终点与敏化剂用量，例如同用 PtON-TBBI 的 `tirupati-2025-cz-dabna` 采用 12 wt% PtON-TBBI 敏化 1 wt% tBu-Cz-DABNA（EL 464/27 nm，$\text{EQE}_{\max}$ 28.5%，@1,000: 23.5%），其 DPFAn TTA 器件寿命终点为 **LT90**（1,000 cd/m² 实测 81 h），不可与 Hao 等的 LT80 直接混比。
  4. **未记载项**：当前通道未记载 `hao-2025-late-borylation` 后期双硼化步骤的具体硼化试剂、反应温度/产率、外围位阻取代基如何引导骨架延伸的合成机理细节，亦未记载母体 ν-DABNA-M 在相同 PtON-TBBI 敏化体系下的对照器件及 ν-DABNA-M/ν-DABNA-M-B-Mes 的溶液光物理数据。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

### 3.1 当前通道已记载的后期酰化合成产物、SOC 与器件结果

- **Matsumuro 等（2026）DABNA 后期区域选择性酰化**（来源：`matsumuro-2026-acylation` `[^1]`–`[^3]`；`obn-obo-acylation-packing-blue` `[^1]``[^9]`；DOI：`10.1002/anie.2809640`）：
  - 研究对硼基多重共振骨架 **p-tBu-DABNA** 实施后期区域选择性酰化，再由酰化中间体进一步构建羰基稠环深蓝发光体（如 **p-tBu-DABNA-CO-TBP**）。
  - **计算 $S_1\text{–}T_1$ 自旋轨道耦合（SOC）**：母体 **p-tBu-DABNA** 为 **0.046 cm⁻¹**，酰化衍生物 **p-tBu-DABNA-CO** 增至 **0.367 cm⁻¹**（约母体的 8.0 倍），羰基稠环产物 **p-tBu-DABNA-CO-TBP** 达 **0.434 cm⁻¹**（约母体的 9.4 倍，Wiki 概括为“放大近十倍”）（`matsumuro-2026-acylation` `[^1]`）。
  - **薄膜 PL 与敏化 OLED 数据**（`matsumuro-2026-acylation` `[^3]`；`desk8.sqlite3` `wiki:matsumuro-acylated-*`，注：数据库中标记 `state=unlocated`，源于原图 Fig. 8 与正文数值未形成近邻共现）：
    - **1 wt% PhCzBCz 薄膜 PL**：峰位 **454 nm** / FWHM **22 nm**。
    - **PPF 主体 / m4TCzPhBN 敏化超荧光 OLED**：EL 峰 **451 nm** / FWHM **29 nm**；$\text{EQE}_{\max}$ **27.9%**、@100 cd/m² **19.6%**（`wiki:matsumuro-acylated-100`）、@1,000 cd/m² **11.6%**（`wiki:matsumuro-acylated-1000`）。

- **同专题相关氧桥 / 羰基对照文献（仅光物理与器件，无上述合成条件细节）**：
  - `obn-obo-acylation-packing-blue` 汇总了氧桥（O–B–N / O–B–O）替换与后期酰化深蓝体系的谱宽分化：例如 `jin-2023-odbn`（不对称 O–B–N 核 ODBN，计算 SOC **0.78 cm⁻¹**，但 10 wt% DBFDPO 器件展宽至 **446 / 54 nm**，EQE 24.15%）；`he-2026-bridged-bocz`（BNCz-BOCz / BNA-BOCz 直接器件 ~455 nm / 23 nm，EQE 40.2% / 36.9%）。
  - `hu-2025-bno-carbonyl-rigidity`（BNO / BNDO / BNTO 逐步羰基刚化，单晶二面角 84.6° → 32.3° → 5.8°，SCS-CC2 $S_1\text{–}T_1$ SOC 0.066 → 0.372 → 0.896 cm⁻¹）与 `zheng-2025-co-bczbn-dabna`（CO-BCzBN / CO-DABNA）同样侧重电子结构与器件性能对比。

### 3.2 第三层面在当前通道的未记载项（严守诚实边界）

经全面检索 `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`、`hu-2025-bno-carbonyl-rigidity`、`zheng-2025-co-bczbn-dabna` 等词条以及 `desk8.sqlite3` 全库（以 `Fukui`、`福井`、`室内光`、`避光`、`暗处`、`路易斯酸`、`AlCl3`、`aroyl`、`O–B–N`、`O–B–O` 等检索 `page.fulltext`、`chunk` 与 `record`），**均无命中记录**。因此，以下底层合成条件与量子化学机理在**当前通道均未记载该项**，严禁猜填：
1. 最优后期无催化剂区域选择性酰化所需的**具体酰化试剂种类**（及不同酰化试剂的筛选对比）；
2. **光照环境要求**（如避光/暗室反应 vs 暴露于室内光下分别引发的具体后果与副产物/产率变化）；
3. **传统路易斯酸催化剂（如 $\text{AlCl}_3$ 等）** 加入后的具体反常后果（失活、络合、多酰化、分解或产率变化）；
4. 将母核氮桥原子**逐个替换为氧原子**（N→O）时，对应的**具体反应温度与分离产率断崖式变化数值**；
5. 上述杂原子替换门槛所对应的**前线轨道（HOMO/LUMO）分布/能级数值**及**亲核位点福井函数（Fukui 函数 $f^-$）**计算结果。

---

## 四、证据覆盖度汇总表（Arm B 核验边界）

| 研究层面 | 代表性 Wiki 词条（`slug`）与核心 `record_id` | 已查证核心内容 | 当前通道明确缺项 |
|---|---|---|---|
| **1. 一锅分流与内外硼化** | `lee-2026-bn-gyr-one-pot`（`wiki:lee-bngyr-*`）、`keshri-2025-accz`（`wiki:accz-2wt-*`）、`yang-2026-bntph-borylation`、`gupta-2026-b2n3-b3n3` | IDCz-Br 135/165 °C 分流产率；BN-G/Y/R 双单位 FWHM（nm 与 meV/eV）、$k_{\text{RISC}}$ 与两套 OLED；ex-B-ACCz 2 wt% 器件 | 三卤化硼试剂（$\text{BCl}_3$/$\text{BBr}_3$/$\text{BI}_3$）翻转选择性细节；非经典 C–C 断键成键机理；in/ex-B-ACCz 的 PL/FWHM(nm,eV)/$k_{\text{RISC}}$ 精确数值 |
| **2. 位阻关环与后期双硼化权衡** | `fan-2026-23cic-borylation`（`wiki:next2-*`）、`fan-2026-spirofluorene-32b-23c`（`wiki:next5-*`）、`hao-2025-late-borylation`（`wiki:hao-d1/d2/d3-*`） | Tbu-exo vs (P)/(M)-Ad-tph-endo 的光谱、CPL/CPEL 与敏化器件；ν-DABNA-M-B-Mes 直接 LT80（15 vs 67 h @100 cd/m² 实测）与 PtON-TBBI 敏化 LT80（16 h @1,000 cd/m² 实测，1,010 h @100 cd/m² $n=1.8$ 外推） | 23cIC 与 ν-DABNA-M-B-Mes 的关环/扩环反应试剂、温度与分离产率；PSF-D3 主体比例与母体敏化对照；外围取代基全称及构象导向能垒 |
| **3. 后期无催化剂酰化与电子门槛** | `matsumuro-2026-acylation`（`wiki:matsumuro-acylated-*`）、`obn-obo-acylation-packing-blue` | p-tBu-DABNA / -CO / -CO-TBP 的 $S_1\text{–}T_1$ SOC（0.046 → 0.367 → 0.434 cm⁻¹）；PhCzBCz 薄膜 PL 与 PPF/m4TCzPhBN 敏化器件 | 最优酰化试剂、避光/室内光后果、路易斯酸催化剂效应；N→O 逐个替换的温度/产率断崖数据；HOMO 与 Fukui 函数数值 |