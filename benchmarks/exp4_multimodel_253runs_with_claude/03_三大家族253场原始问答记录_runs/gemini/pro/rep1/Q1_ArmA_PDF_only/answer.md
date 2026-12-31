以下基于当前授权通道（Arm A：原始 PDF 文献库 `literature.sqlite3` 及 `http://127.0.0.1:4624/research-pdf?id=<file_id>` 原文核验）中可直接查证的配对实验体系、表格与公式，从**激发态循环动力学**、**化学键稳定性与成环拓扑**及**跨场景反向筛选与双通道鉴别**三个层面系统作答。文中凡涉文献数据均标明 `file_id` 与 PDF 电子页码/表号；对当前通道未收录或原始 PDF 未披露的底层细分参数均如实标注“当前通道未记载该项”。

---

### 一、微观 $k_{\text{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离及代数可辨识性陷阱

#### 1.1 典型重原子配对体系定量汇总

| 配对体系（基质/口径） | $\Delta E_{\text{ST}}$ (eV) | $\Phi_{\text{PL}}$ / $\Phi_{\text{PF}}$ / $\Phi_{\text{DF}}$ (%) | $\tau_{\text{PF}}$ (ns) / $\tau_{\text{DF}}$ ($\mu$s) | $k_r^S$ ($\text{s}^{-1}$) | $k_{\text{IC}}$ ($\text{s}^{-1}$) | $k_{\text{ISC}}$ ($\text{s}^{-1}$) | $k_{\text{RISC}}$ ($\text{s}^{-1}$) | $k_{\text{RISC}}$ 倍增 / $\tau_{\text{DF}}$ 缩短 | 直接 OLED 关键指标 | 出处 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **MR**（10 wt% DPEPO） | 0.13（甲苯0.14） | 75 / 70 / 5 | 4.6 / 39 | $1.5\times10^8$ | $5.0\times10^7$ | $1.6\times10^7$ | $2.8\times10^4$ | 基准 | $\text{EQE}_{\max}=16\%$，$L_{\max}=732\text{ cd m}^{-2}$，$\lambda_{\text{EL}}=456\text{ nm}$ | `0e468db24001309fe67d` p.4 Table 2–3, p.6 Table 4 |
| **Cl-MR**（10 wt% DPEPO） | 0.13（甲苯0.14） | 85 / 51 / 34 | 4.1 / 17 | $1.2\times10^8$ | $2.2\times10^7$ | $9.8\times10^7$ | $9.8\times10^4$ | **3.5× / 2.29×** | $\text{EQE}_{\max}=17\%$，$L_{\max}=209\text{ cd m}^{-2}$，$\lambda_{\text{EL}}=472\text{ nm}$ | 同上 |
| **Br-MR**（10 wt% DPEPO；器件为 **20 wt%**） | 0.13（甲苯0.14） | 76 / 13 / 63 | 1.0 / 9.9 | $1.3\times10^8$ | $4.1\times10^7$ | $8.3\times10^8$ | $5.9\times10^5$ | **21.1× / 3.94×** | $\text{EQE}_{\max}=4.2\%$，$L_{\max}=10.3\text{ cd m}^{-2}$，$\lambda_{\text{EL}}=476\text{ nm}$ | 同上（注¹） |
| **tBTCzBN**（3 wt% PhCzBCz） | 0.15 | 86 / 38\* / 48 | 2.5 / 8.5 | $1.7\times10^8$ | 当前通道未记载 | $k_{\text{ISC}}/k_{\text{RISC}}=808$ | $2.6\times10^5$ | 基准 | FOM $k_r^S K_{\text{eq}}=1.8\times10^5\text{ s}^{-1}$；$\text{EQE}_{\max/1000}=35.1\%/26.2\%$ | `2a8a81975f8312607fde` p.1, p.11–12 Table 1, p.16 |
| **tSeCzBN**（3 wt% PhCzBCz） | 0.16 | 82 / 10\* / 72 | 1.6 / 1.7 | $7.7\times10^7$（p.11作$7.9\times10^7$） | 当前通道未记载 | $k_{\text{ISC}}/k_{\text{RISC}}=131$ | $3.9\times10^6$ | **15.0× / 5.00×**（FOM仅2.17×） | FOM $k_r^S K_{\text{eq}}=3.9\times10^5\text{ s}^{-1}$；$\text{EQE}_{\max/1000}=37.1\%/31.7\%$ | 同上 |
| **BN-XTO**（5 wt% DMIC-TRZ） | 0.08 | 93 / 54\* / 39 | 7.1 / 57.1 | $7.6\times10^7$ | $k_{\text{nr}}^S=5.7\times10^6$ | $5.9\times10^7$ | $3.0\times10^4$ | 基准 | $\text{EQE}_{\max/1000}=37.2\%/18.6\%$，$L_{\max}=87\,077\text{ cd m}^{-2}$ | `6b264a18a201b1befbba` p.4 Table 1, p.5–6 |
| **BN-STO**（5 wt% DMIC-TRZ） | 0.13 | 96 / 31\* / 65 | 5.4 / 25.3 | $5.7\times10^7$ | $k_{\text{nr}}^S=2.4\times10^6$ | $1.25\times10^8$ | $1.2\times10^5$ | **4.0× / 2.26×** | $\text{EQE}_{\max/100/1000}=40.1\%/39.0\%/28.1\%$，$L_{\max}=93\,313\text{ cd m}^{-2}$ | 同上 |
| **BNSSe**（1 wt% DMIC-TRZ） | 0.17（综述p.6；另文p.7作0.12） | 99 / 未记载 / 未记载 | 3.0 / 12.7 | $4.3\times10^7$ | 未记载 | $2.90\times10^8$ | $6.0\times10^5$ | 较2PTZBN($1.9\times10^5$)提3.16× | $\text{EQE}_{\max/1000/10000}=35.7\%/32.0\%/18.9\%$ | `2989b98a286aaa27dcbc` p.4–5; `03a7adb902e2eb056495` p.6 Table 1; `2a8a81975f8312607fde` p.5, p.11 |
| **BNSeSe**（1 wt% DMIC-TRZ） | 0.17（综述p.6；另文p.7作0.14） | 100 / 未记载 / 未记载 | 1.9 / 9.9 | $2.6\times10^7$ | 未记载 | $4.90\times10^8$ | $2.0\times10^6$ | **较BNSSe提3.33×，较2PTZBN提10.5×，而$\tau_{\text{DF}}$仅缩短1.28×（对BNSSe）/1.63×（对综述2PTZBN 16.1 $\mu$s）** | $\text{EQE}_{\max/1000/10000}=36.8\%/34.0\%/21.9\%$ | 同上（注²） |
| **BN-S**（4 wt% PhCzBCz） | 0.07 | 100（空气99） / 未记载 | 5.2 / 11.5 | 未记载 | 未记载 | 未记载 | $2.5\times10^5$ | 较BCzBN($1.4\times10^4$, $\tau_{\text{DF}}=122\ \mu$s)提17.9× / 缩短10.6× | $\text{EQE}_{\max/100/1000}=43.1\%/40.2\%/24.8\%$（42.7%滚降） | `56b520c52f8156b82991` p.6 Table 1, p.8 Table 2 |
| **BN-Se**（4 wt% PhCzBCz） | 0.06 | 98（空气96） / 未记载 | 2.2 / 3.5 | 未记载 | 未记载 | 未记载 | $7.2\times10^5$ | 较BN-S提2.88× / 缩短3.29×（较BCzBN提**51.4×**） | $\text{EQE}_{\max/100/1000}=36.9\%/36.7\%/31.8\%$（13.8%滚降） | 同上 |
| **CzBS → CzBSe**（综述转引，1 wt% mCBP） | 0.11 → 0.12 | 99 → 98 | 4.5/36.0 → 0.7/17.0 | 未记载（另文引$k_r^S=5\times10^5\text{ s}^{-1}$） | 未记载 | $1.9\times10^8$ → $1.10\times10^9$ | $2.2\times10^5$ → $1.8\times10^8$ | **818× / 仅2.12×** | $\text{EQE}_{\max}=23.1\% \to 23.9\%$ | `03a7adb902e2eb056495` p.6 Table 1; `811db9d6426c89dbb0d5` p.13; `2a8a81975f8312607fde` p.5（注³） |
| **DBNTBN → DBNSeBN**（3 wt% p-PhBCzPh） | 0.13 → 0.13 | 94 → 90 | 当前通道未记载 | 未记载 | 未记载 | 未记载 | $1.3\times10^5$ → $1.11\times10^7$ | **85.4×** | $\text{EQE}_{\max}=31.6\% \to 31.3\%$ | `f76548dd34dd85b38431` p.22 Table 4 |
| **pSeXBNO → 1pSeXBN → pSeXBN**（1 wt% PhCzBCz） | 0.14 → 0.11 → 0.06 | 95(0.6/94.4) → 97(0.9/96.1) → 98(0.8/97.2) | 0.76/20.0 → 1.12/7.4 → 1.33/2.4 | $8.3\to7.8\to6.3\times10^6$ | 未记载 | $1.3\to0.89\to0.75\times10^9$ | $7.5\to15.0\to48.0\times10^6$ | **6.4× / 8.33×**（注：$\Delta E_{\text{ST}}$同步收窄至0.06 eV） | 蒸镀 $\text{EQE}_{\max/1000}=30.1\%/26.3\%$（1 wt% pSeXBN） | `02e58e9e388567cd27bf` p.5 Table 1, p.6 Fig. 3, p.8 Table 2 |

> \*表中 $\Phi_{\text{PF}}=\Phi_{\text{PL}}-\Phi_{\text{DF}}$ 由原文总产率与延迟分量相减得出。  
> **注¹（字体与转录口径核查）**：`0e468db24001309fe67d` Table 3 原始 PDF 经 PyMuPDF 字体字典核验，`tDF` 单位为 `AdvPi1` 符号字体 `m`+`s`，即 **$\mu$s**（而非文本抽取误转的 ms）；`F`（`AdvPi2`）即 $\Phi$，`\x04`（`AdvP4C4E74`）即 $\times$。另该文 Table 4 脚注 `EQEmax at 1 cd m^-1` 为原文排印笔误（应为 $\text{cd m}^{-2}$）；且综述 `03a7adb902e2eb056495` p.6 Table 1 将 Cl-MR/Br-MR 的 $k_{\text{ISC}}$ 转录为 $19.0/110.0\times10^7\text{ s}^{-1}$，与原始研究 `0e468db24001309fe67d` Table 3（$9.8/83\times10^7\text{ s}^{-1}$）存在差异，本文以原始研究数据为准。  
> **注²（跨口径说明）**：`2PXZBN`/`2PTZBN` 在 `2989b98a286aaa27dcbc` p.4 预印本未打印独立 Table 1（$\Phi_{\text{PL}}$ 为 71%/91%，`2a8a81975f8312607fde` p.5 引 `2PTZBN` 的 $k_{\text{RISC}}=1.9\times10^5\text{ s}^{-1}$；而 `03a7adb902e2eb056495` p.6 Table 1 所列 `2PTZBN` 为另一文献 [16] 体系，$\tau_{\text{DF}}=16.1\ \mu\text{s}$、$k_{\text{RISC}}=2.76\times10^5\text{ s}^{-1}$、$\Phi_{\text{PL}}=80\%$），切勿混作同一测量批次。  
> **注³（`CzBSe` 数据边界）**：Yasuda 原始论文（*Angew. Chem. Int. Ed.* 2022, 61, e202205684）未收录于当前 PDF 通道，`CzBS/CzBSe` 数据来自通道内多篇二次文献（`03a7adb902e2eb056495` p.6 Table 1 与 `811db9d6426c89dbb0d5` p.13）；其所列 $k_{\text{ISC}}=1.10\times10^9\text{ s}^{-1}$ 与 $\tau_{\text{PF}}=0.7\text{ ns}$（$k_p=1.43\times10^9\text{ s}^{-1}$）若按三态公式推算无法直接对应 $k_{\text{RISC}}/k_{\text{DF}}=3060$，因缺少原始论文 $\Phi_{\text{PF}}/\Phi_{\text{DF}}$ 数值，此处如实标注“当前通道未记载原始 $\Phi_{\text{PF}}/\Phi_{\text{DF}}$ 拆分”。

---

#### 1.2 动力学机理：为何 $k_{\text{RISC}}$ 飙升而 $\tau_{\text{DF}}$ 缩短有限、$\Phi_{\text{PL}}$ 停滞？

重原子（Se、Cl、Br）在 $\Delta E_{\text{ST}}$ 几乎不变的情况下，通过增大自旋轨道耦合矩阵元 $\langle S_n|\hat{H}_{\text{SOC}}|T_m\rangle$ **同时**放大 $k_{\text{RISC}}$ 与 $k_{\text{ISC}}$，形成如下三层定量后果：

1. **逃逸概率（分支比）压低导致“$S_1 \leftrightarrow T_1$ 反复空转”，抵消 $k_{\text{RISC}}$ 增益**：  
   从 $T_1$ 经 RISC 返回 $S_1$ 的激子，并不能保证立即辐射发光，而是面临三条竞争出口：辐射衰减 $\Phi_r^S = k_r^S/(k_r^S+k_{\text{IC}}+k_{\text{ISC}})$、内转换 $\Phi_{\text{IC}} = k_{\text{IC}}/(k_r^S+k_{\text{IC}}+k_{\text{ISC}})$ 与**再次 ISC 跌回 $T_1$** 的分支比 $\Phi_{\text{ISC}} = k_{\text{ISC}}/(k_r^S+k_{\text{IC}}+k_{\text{ISC}})$。单次 $S_1$ 循环的有效逃逸概率为 $p_{\text{esc}} = 1 - \Phi_{\text{ISC}} = \frac{k_r^S+k_{\text{IC}}}{k_r^S+k_{\text{IC}}+k_{\text{ISC}}}$，在 $k_{\text{nr}}^T\approx 0$ 且 $k_p \gg k_d$ 的准稳态下，宏观延迟衰减速率常数满足：
   $$k_{\text{DF}} = \frac{1}{\tau_{\text{DF}}} \approx k_{\text{RISC}}(1 - \Phi_{\text{ISC}})$$
   平均循环次数 $\langle N\rangle = (1 - \Phi_{\text{ISC}})^{-1}$。以 **MR / Cl-MR / Br-MR**（`0e468db24001309fe67d` p.4–5 Table 3）逐项验算：
   - **MR**：$\Phi_r^S=70\%$，$\Phi_{\text{IC}}=23\%$，$\Phi_{\text{ISC}}=7\%$；单次逃逸率 $93\%$（$\langle N\rangle=1.08$）；返回后各通道乘积为 $\Phi_r^S\Phi_{\text{ISC}}=5\%$、$\Phi_{\text{IC}}\Phi_{\text{ISC}}=1.7\%$、**二次返回 $T_1$ 的 $\Phi_{\text{ISC}}^2=0.55\%$**。
   - **Cl-MR**：$k_{\text{ISC}}$ 增至 6.13×（$1.6\to9.8\times10^7\text{ s}^{-1}$），$\Phi_{\text{ISC}}$ 升至 $40\%$，逃逸率降至 $60\%$（**降低 1.55×**，$\langle N\rangle=1.67$）；$k_{\text{RISC}}$ 提升 **3.50×**，但被逃逸率下降抵消后 $k_{\text{DF}}$ 仅增 $3.50/1.55\approx2.26\times$（$\tau_{\text{DF}}$：$39\to17\ \mu\text{s}$，缩短 **2.29×**）。返回分支中发光 20%（较 MR 增 4×）、IC 3.6%（增 2.1×）、回落 $T_1$ **16%**（增 **29×**）。
   - **Br-MR**：$k_r^S$（$1.3\times10^8\text{ s}^{-1}$）和 $k_{\text{IC}}$（$4.1\times10^7\text{ s}^{-1}$）几乎停滞，而 $k_{\text{ISC}}$ 猛增至 **51.9×**（$8.3\times10^8\text{ s}^{-1}$），$\Phi_{\text{ISC}}$ 暴涨至 **83%**，单次逃逸率骤降至 **17%**（**降低 5.47×**，$\langle N\rangle=5.88$）！因此，尽管 $k_{\text{RISC}}$ 提升 **21.1×**（$2.8\to59\times10^4\text{ s}^{-1}$），$\tau_{\text{DF}}$ 仅缩短 **3.94×**（$39\to9.9\ \mu\text{s}$）。更为极端的是，从 $T_1$ 返回 $S_1$ 的激子中，仅 **11%**（$\Phi_r^S\Phi_{\text{ISC}}$，增 2.2×）辐射发光、**3.4%**（增 2×）发生 IC，而高达 **69%**（$\Phi_{\text{ISC}}^2$，较 MR 暴增 **125×**）重新跌回 $T_1$——激发态被“困在循环里”。

   这一机制在含硒体系中同样被 **FOM（品质因数）** 框架证实（`2a8a81975f8312607fde` p.5 Eq. 3, p.11–12 Table 1）：$k_{\text{ISC}}$ 同步加快会压低平衡常数 $K_{\text{eq}} = k_{\text{RISC}}/k_{\text{ISC}}$ 与辐射速率 $k_r^S$（如 **tBTCzBN → tSeCzBN**，$k_r^S$ 由 $1.7\times10^8$ 降至 $7.7\times10^7\text{ s}^{-1}$，**DCz-BSeN** 的 $k_{\text{ISC}}=1.4\times10^9\text{ s}^{-1}$ 超出 $k_{\text{RISC}}=8.8\times10^6\text{ s}^{-1}$ 百倍以上且 $k_r^S$ 仅 $5.3\times10^6\text{ s}^{-1}$，导致 1000 $\text{cd m}^{-2}$ 效率滚降达 43%）；因此尽管 **tSeCzBN** 的 $k_{\text{RISC}}$ 提升 **15.0×**，其决定滚降的 FOM $k_r^S K_{\text{eq}}$ 仅提升 **2.17×**（$1.8\to3.9\times10^5\text{ s}^{-1}$）。

2. **总荧光产率 $\Phi_{\text{PL}}$ 停滞而 $\Phi_{\text{PF}}/\Phi_{\text{DF}}$ 重分配**：  
   在 $\Phi_{\text{RISC}}=1$（$k_{\text{nr}}^T=0$）下，无穷几何级数求和给出的总荧光量子产率为：
   $$\Phi_{\text{PL}} = \Phi_{\text{PF}} + \Phi_{\text{DF}} = \Phi_r^S \sum_{n=0}^{\infty} \Phi_{\text{ISC}}^n = \frac{\Phi_r^S}{1 - \Phi_{\text{ISC}}} = \frac{k_r^S}{k_r^S + k_{\text{IC}}}$$
   可见 **$k_{\text{ISC}}$ 在总产率中被完全消去**，$\Phi_{\text{PL}}$ 仅取决于单重态辐射/内转换分支比 $k_r^S/k_{\text{IC}}$：
   - MR：$1.5/(1.5+0.50)=75.0\%$（实测 **75%**）；
   - Cl-MR：因 $k_{\text{IC}}$ 反而下降（$5.0\to2.2\times10^7\text{ s}^{-1}$），$1.2/(1.2+0.22)=84.5\%$（实测 **85%**，提升 10%）；
   - Br-MR：虽 $\tau_{\text{DF}}$ 大幅缩短、$\Phi_{\text{DF}}$ 由 5% 飙升至 63%，但 $k_r^S/k_{\text{IC}}$ 未改善（$1.3/(1.3+0.41)=76.0\%$，实测 **76%**），同时 $\Phi_{\text{PF}}$ 由 70% 塌缩至 13%，纯粹发生**瞬时向延迟的内部重分配**而无总产率净收益（`0e468db24001309fe67d` p.4–5 Table 2–3）。

3. **Br-MR 直接电致发光效率与最大亮度严重崩塌的叠加原因**：  
   除了上述高循环次数（5.88×）延长激子在易猝灭/易解离态上的有效暴露时间外，决定性化学原因是 **C–Br 键极弱**（`0e468db24001309fe67d` p.5–6 Table 4）：同构体三个取代位点的均裂键解离能（BDE）计算显示，**MR** 的 C–H 键为 **4.82–4.83 eV**，**Cl-MR** 的 C–Cl 键降至 **3.93–3.97 eV**，**Br-MR** 的 C–Br 键骤降至 **3.07–3.13 eV**，已十分接近其自身单重态激发能（$S_1=2.71\text{ eV}$［膜］/$2.79\text{ eV}$［甲苯］）。尽管 Br-MR 热分解温度 $T_d$ 高达 $420^\circ\text{C}$（Cl-MR 为 $450^\circ\text{C}$，MR 为 $384^\circ\text{C}$），但在 OLED $\ge 5.0\text{ V}$ 电激发下，高能激子与高密度反复循环极易触发 C–Br 均裂降解（且器件亮度随测量时间持续衰减）；即使将 Br-MR 掺杂浓度加倍至 **20 wt%**（MR/Cl-MR 为 10 wt%），仍仅得 $\text{EQE}_{\max}=4.2\%$、$L_{\max}=10.3\text{ cd m}^{-2}$、FWHM 由 30 nm 展宽至 39 nm。Cl-MR 虽在低电压下取得 $\text{EQE}_{\max}=17\%$（优于 MR 的 16%），但高电压下亦因 C–Cl 键较弱导致严重滚降与 $L_{\max}=209\text{ cd m}^{-2}$（低于 MR 的 $732\text{ cd m}^{-2}$）。（注：另在 `5d23bee87bfc39ee615a` p.5–7 中，外围溴代 DiKTa 体系 dBr-tBu-DiKTa、tBr-DiKTa 亦显示溴原子会增加分子平面性并诱发聚集发光成分，进一步复杂化衰减动力学。）

---

#### 1.3 用表观反推速率验证循环抵消模型时的参数代数依赖（可辨识性）陷阱

> **通道边界声明**：当前 PDF 通道中未见文献直接以“参数可辨识性（identifiability）”术语展开方法学批判，文献普遍直接引用 Masui/Adachi（2013）与 Hirata（2015）等人在 $k_{\text{nr}}^T \approx 0$（$\Phi_{\text{RISC}}=1$）前提下的反推方程（如 `0e468db24001309fe67d` p.5 引 Ref. [28]；`b914c796a35ec47149d9` p.54 Eq. 3-2/3-3；`fb2e1292a327f1480246` p.8 提及该近似仅在 $k_{\text{nr}}^S\approx 0$ 或 $k_{\text{nr}}^T\approx 0$ 时合理）。但严格审视该反推公式即可揭示显著的**代数恒等循环论证与不可辨识陷阱**：

1. **代数恒等自证（同义反复 / Collinearity Trap）**：  
   从 4 个常规实验观测量 $(\tau_{\text{PF}}, \tau_{\text{DF}}, \Phi_{\text{PF}}, \Phi_{\text{DF}})$ 出发，在假设 $\Phi_{\text{RISC}}=1$（即 $k_{\text{nr}}^T=k_p^T=0$）时，标准反推公式给出：
   $$k_p = \frac{1}{\tau_{\text{PF}}},\quad k_d = \frac{1}{\tau_{\text{DF}}},\quad \Phi_{\text{ISC}} = \frac{\Phi_{\text{DF}}}{\Phi_{\text{PF}}+\Phi_{\text{DF}}} = \frac{\Phi_{\text{DF}}}{\Phi_{\text{PL}}}$$
   $$k_{\text{RISC}}^{\text{app}} = \frac{\Phi_{\text{DF}}}{\Phi_{\text{PF}}} \cdot \frac{k_p k_d}{k_{\text{ISC}}} = \frac{\Phi_{\text{DF}}}{\Phi_{\text{PF}}\Phi_{\text{ISC}}} k_d = \frac{\Phi_{\text{PL}}}{\Phi_{\text{PF}}} k_d \equiv \frac{k_d}{1 - \Phi_{\text{ISC}}}$$
   逐项验算 `0e468db24001309fe67d` Table 3 可见：
   - **MR**：$k_{\text{RISC}}/k_{\text{DF}}=2.8/2.56=1.09$，而 $(1-\Phi_{\text{ISC}})^{-1}=1/0.93=1.08$；
   - **Cl-MR**：$k_{\text{RISC}}/k_{\text{DF}}=9.8/5.88=1.67$，而 $(1-\Phi_{\text{ISC}})^{-1}=1/0.60=1.67$；
   - **Br-MR**：$k_{\text{RISC}}/k_{\text{DF}}=59/10.1=5.84$，而 $(1-\Phi_{\text{ISC}})^{-1}=1/0.17=5.88$。

   这证明：$k_{\text{RISC}}^{\text{app}}$ 与 $(1-\Phi_{\text{ISC}})$ **并非独立测量值**，二者被同一组 $(\Phi_{\text{PF}},\Phi_{\text{DF}},\tau_{\text{DF}})$ 锁死在恒等式 $k_{\text{RISC}}^{\text{app}}/k_{\text{DF}} \equiv \Phi_{\text{PL}}/\Phi_{\text{PF}} \equiv (1-\Phi_{\text{ISC}})^{-1}$ 上。若再将反推出的 $k_{\text{RISC}}^{\text{app}}$ 代入 $k_{\text{DF}}\approx k_{\text{RISC}}(1-\Phi_{\text{ISC}})$ 来“验证”重原子引起的循环抵消，本质上只是**用假设本身检验了假设本身**（循环论证）。
2. **欠定反演与重原子通道泄漏偏差**：  
   真实三态动力学包含 5 个独立速率常数 $(k_r^S, k_{\text{nr}}^S, k_{\text{ISC}}, k_{\text{RISC}}, k_{\text{nr}}^T+k_r^T)$，而常规瞬态荧光仅提供 4 个观测量，方程天然欠定。对于含 Se/Br 的强 SOC 体系，室温磷光（RTP）或三重态非辐射失活不再可忽略（例如 `2a8a81975f8312607fde` p.11 在 **tSeCzBN** 的 3 wt% PhCzBCz 膜中已明确观察到 ~580 nm 的室温磷光肩峰）。强制令 $\Phi_{\text{RISC}}=1$ 会把未计入的 $k_{\text{nr}}^T$ 与 $k_r^T$ 误差全部吸收进 $k_{\text{RISC}}^{\text{app}}$ 和 $k_{\text{ISC}}^{\text{app}}$ 中。
3. **小分母噪声放大**：  
   当重原子使 $\Phi_{\text{PF}}$ 急剧压低（如 **pSeXBN** 中 $\Phi_{\text{PF}}=0.8\%$，或 **CzBSe** 中 $\tau_{\text{PF}}=0.7\text{ ns}$ 接近仪器响应极限）时，反推式中的比值 $\Phi_{\text{PL}}/\Phi_{\text{PF}}$ 或 $\Phi_{\text{DF}}/\Phi_{\text{PF}}$ 对极微小的光谱分离误差、散射光或聚集体成分（如 `5d23bee87bfc39ee615a` p.5–7）高度敏感，易导致表观 $k_{\text{RISC}}^{\text{app}}$ 被虚高放大至 $10^7\text{–}10^8\text{ s}^{-1}$ 量级。
4. **破除简并的独立实验手段**：  
   应结合不依赖 TRPL 反推公式的直接动力学测量，如飞秒/纳秒瞬态吸收（fs-TA/ns-TA）直接测定 ISC 时间常数（如 `02e58e9e388567cd27bf` p.6 测得 **pSeXBNO / 1pSeXBN / pSeXBN** 的 $\tau_{\text{ISC}}$ 为 **168 / 403 / 447 ps**）与三重态寿命 $\tau_T$（如 `fe9cb5394315fe49ca15` p.5），或独立滴定 $\Phi_\Delta/\Phi_{\text{ISC}}$。

---

### 二、含硒直接发光 OLED 的成环拓扑、键解离能与运行寿命悬殊分化

#### 2.1 三类典型含硒成环拓扑的结构—化学键—器件性能对照

| 成环拓扑类型 | 代表分子 | 芳香性 NICS(0)（片段） | 基态 C–Se BDE ($\text{kJ mol}^{-1}$) / 三重态 TBDE (eV) | 几何构型/重组能/FWHM | $k_{\text{RISC}}$ ($\text{s}^{-1}$) | 直接发光 OLED $\text{EQE}_{\max/100/1000}$ (%) & 滚降 | 实测工作寿命（$L_0$ 与指标口径） | 出处 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **母核内嵌折叠六元吩硒嗪环**（PSeZ） | **BNSSe** | **$-0.06$**（PSeZ，非芳香性） | BDE：**126.4**；TBDE：**0.631 / 0.994 eV** | 原子半径大引发折叠扭曲；FWHM 39 nm（膜）/50 nm（EL） | $6.0\times10^5$ | **35.7 / 未单独列 / 32.0**（10 000 $\text{cd m}^{-2}$ 为 18.9%） | **$\text{LT}_{50}=4.8\text{ h}$**（@ $1000\text{ cd m}^{-2}$，DMIC-TRZ 二元 EML） | `e112c88102df02a4da65` p.2, p.5; `6b264a18a201b1befbba` p.6; `2989b98a286aaa27dcbc` p.5 |
| **母核内嵌双折叠六元吩硒嗪环**（2×PSeZ） | **BNSeSe** | **$-0.06$**（PSeZ） | BDE：**126.4**；TBDE：**0.619 / 0.983 eV** | 重组能 $\lambda=\mathbf{2908\text{ cm}^{-1}}$（HR 总因子 $S=7.79$，文本作 DBSeSe）；FWHM 38 nm（膜）/48 nm（EL） | $2.0\times10^6$ | **36.8 / 未单独列 / 34.0**（10 000 $\text{cd m}^{-2}$ 为 21.9%） | **$\text{LT}_{50}=4.1\text{ h}$**（@ $1000\text{ cd m}^{-2}$，DMIC-TRZ 二元 EML） | 同上；`e112c88102df02a4da65` p.4–5 |
| **外围六元含硒酮环**（selenoxanthone，STO） | **BN-STO**（对比 **BN-XTO**） | **$+1.19$**（STO，非芳香性；对照 BSe：$+0.38$） | BDE：**166.9**（BSe: 169.1）；TBDE：**1.584 / 1.178 eV**（对照 BN-XTO C–O：**2.272 / 1.815 eV**） | 平面性优于 PSeZ，但 $\lambda=\mathbf{2297\text{ cm}^{-1}}$（$S=35.39$）；FWHM 29 nm（甲苯）/34 nm（EL） | $1.2\times10^5$（XTO: $3.0\times10^4$） | **40.1 / 39.0 / 28.1**（XTO: 37.2 / — / 18.6；HF 器件 39.8/—/34.0） | **$\text{LT}_{50}=35\text{ h}$**（@ $1000\text{ cd m}^{-2}$；对照 **BN-XTO：354 h**）；HF 器件 LT50 当前通道未记载 | `6b264a18a201b1befbba` p.4–6 Table 1; `e112c88102df02a4da65` p.2, p.4; `f76548dd34dd85b38431` p.20 |
| **外围取代/并环苯并硒吩对照** | **BN-Se**（对比 **BN-S**） | 当前通道未记载 | 当前通道未记载 | FWHM 22 nm（甲苯）/28 nm（EL） | $7.2\times10^5$（BN-S: $2.5\times10^5$） | **36.9 / 36.7 / 31.8**（滚降 **13.8%**；BN-S: 43.1/40.2/24.8，滚降 42.7%） | **$\text{LT}_{50}=5.23\text{ h}$**（@ $1000\text{ cd m}^{-2}$，4 wt% PhCzBCz；**BN-S：10.0 h**） | `56b520c52f8156b82991` p.6 Table 1, p.8 Table 2, p.9; `f76548dd34dd85b38431` p.20 |
| **稠合平面五元二苯并硒吩环**（DBSe，Clar $\pi$-六隅体） | **DBSe-BN** | **$-6.87$**（典型芳香性五元 $\pi$-六隅体） | 基态 BDE：**277.9**（较 PSeZ 高 151.5，较 STO 高 111.0 $\text{kJ mol}^{-1}$）；TBDE 当前通道未记载 | 单晶五元环内角和 **$540^\circ$**（理想平面）；$\lambda=\mathbf{1316\text{ cm}^{-1}}$（$S=4.50$）；FWHM 21 nm（甲苯）/23 nm（膜）/24 nm（EL） | $2.5\times10^6$（$E_a^{\text{RISC}}=149\text{ meV}$） | **二元**：**38.8 / 37.4 / 33.7**（滚降 13.1%；10 000 $\text{cd m}^{-2}$ 维持 **25.5%**）；**三元敏化**：33.4 / 32.7 / 30.5 | **二元实测 $\text{LT}_{50}=1341\text{ h}$**（@ $1000\text{ cd m}^{-2}$）；**三元实测 $\text{LT}_{50}=318\text{ h}$**（$\text{LT}_{90}=17\text{ h}$ @ $5000\text{ cd m}^{-2}$），按 $n=1.75$ **外推 $\text{LT}_{50}=5310\text{ h}$**（@ $1000\text{ cd m}^{-2}$） | `e112c88102df02a4da65` p.1–2, p.4–5 Table 1, p.7 Table 2; `f76548dd34dd85b38431` p.20 |
| **稠合苯并硒吩并咔唑对照** | **tSeCzBN**（对比 **tBTCzBN** / **DtBuCzB**） | 当前通道未记载 | 当前通道未记载 | FWHM 26 nm（甲苯）/39 nm（膜含 RTP）/32 nm（EL） | $3.9\times10^6$（tBTCzBN: $2.6\times10^5$） | 二元 **37.1 / — / 31.7**；HF **21.7 / — / 19.2**（滚降 11.5%） | **HF 实测 $\text{LT}_{80}=107.0\text{ h}$**（@ $1000\text{ cd m}^{-2}$；tBTCzBN **128.3 h**，DtBuCzB **41.2 h**）；二元 $\text{LT}_{50}$ 未记载 | `2a8a81975f8312607fde` p.1, p.12 Table 1, p.15–16 |
| **外围双六元硒代呫吨酮并环** | **pSeXBN**（对照 **pSeXBNO**） | 当前通道未记载 | 当前通道未记载 | FWHM 21 nm（甲苯）/27 nm（膜）/28 nm（EL，1 wt%） | $4.8\times10^7$ | 蒸镀 5 wt% **32.3 / 31.2 / 28.7**（1 wt%: 30.1/29.6/26.3） | **当前通道未记载该项**（原文未报道 LT50） | `02e58e9e388567cd27bf` p.5 Table 1, p.8 Table 2 |

> 注：`e112c88102df02a4da65` p.4 正文将 DBSe-BN 溶液态 `S1` 与 `T1` 数值写反（印作 “2.40 and 2.55 eV”），实际 $S_1=2.55\text{ eV}$、$T_1=2.40\text{ eV}$、$\Delta E_{\text{ST}}=0.15\text{ eV}$。

#### 2.2 键解离能、芳香性与成环张力的定量机理解释

1. **从小分子几小时 → 数十小时（PSeZ → STO）**：  
   在 **BNSSe / BNSeSe** 中，大原子半径的 Se 强行嵌入六元 **PSeZ** 环，导致非芳香性（$\text{NICS}(0)=-0.06$）与严重蝶形折叠扭曲。其基态 C–Se BDE 低至 **126.4 $\text{kJ mol}^{-1}$**，更致命的是三重激发态键解离能（TBDE）仅 **0.631/0.994 eV（BNSSe）** 与 **0.619/0.983 eV（BNSeSe）**，远远低于器件工作激子能量（~2.4 eV），因而虽然 $k_{\text{RISC}}$ 高达 $10^6\text{ s}^{-1}$、高亮度滚降优异，实测 $\text{LT}_{50}$ 仍塌缩至 **4.8 h** 与 **4.1 h**（`6b264a18a201b1befbba` p.6；`e112c88102df02a4da65` p.2）。  
   改将 Se 置于外围平面化的六元 **selenoxanthone（STO）** 环（**BN-STO**）后，虽仍非芳香（$\text{NICS}(0)=+1.19$），但刚性平面构象将基态 C–Se BDE 提高至 **166.9 $\text{kJ mol}^{-1}$**（+32%），TBDE 提升至 **1.584/1.178 eV**（最低断键能垒近乎翻倍），实测 $\text{LT}_{50}$ 因此跃升至 **35 h**（分别为 BNSSe/BNSeSe 的 **7.3× / 8.5×**）；但仍因 C–Se 弱于对照 **BN-XTO** 中的 C–O 键（TBDE **2.272/1.815 eV**），寿命不及 BN-XTO（**354 h**）的十分之一（`6b264a18a201b1befbba` p.6）。类似地，在 **BN-Se vs BN-S** 对照中，虽 BN-Se 滚降远优于 BN-S（13.8% vs 42.7%），$\text{LT}_{50}$ 却由 **10.0 h** 降至 **5.23 h**（`56b520c52f8156b82991` p.8–9）。

2. **从数十小时 → 上千小时量级（STO → DBSe 五元芳香六隅体）**：  
   **DBSe-BN**（`e112c88102df02a4da65` p.2, p.4–5, p.7）打破了六元含硒环非芳香性的先天限制，将 Se 稠合进平面五元**二苯并硒吩（DBSe）**单元，按 Clar 规则构筑了真正的芳香 $\pi$-六隅体：
   - **芳香性剧增**：$\text{NICS}(0)$ 从 $+1.19$（STO）、$+0.38$（BSe）、$-0.06$（PSeZ）骤转为强芳香性的 **$-6.87$**；
   - **化学键显著强化**：基态 C–Se BDE 跃升至 **277.9 $\text{kJ mol}^{-1}$**（为 PSeZ 的 **2.20×**、STO 的 **1.67×**），50 圈循环伏安（CV）氧化还原高度可逆；
   - **成环张力释放与刚性增强**：单晶显示五元含硒环内角和为 **$540^\circ$**，与理想平面五边形完全一致，证明大半径 Se 在五元环内显著降低骨架扭曲与成环张力；总重组能 $\lambda$ 从 BNSeSe 的 **2908 $\text{cm}^{-1}$**、BN-STO 的 **2297 $\text{cm}^{-1}$** 骤降至 **1316 $\text{cm}^{-1}$**（Huang–Rhys 总因子 $S$ 由 7.79/35.39 降至 **4.50**），既将发光 FWHM 压窄至 **21 nm（甲苯）/24 nm（EL）**，又抑制了高能振动耦合与激发态解离；
   - **动力学协同**：保持 $k_{\text{RISC}}=2.5\times10^6\text{ s}^{-1}$、$k_r^S=2.8\times10^8\text{ s}^{-1}$ 与 $\Phi_{\text{PL}}=99\%$（$\Phi_{\text{DF}}=96.2\%$），减少三重态累积与双分子湮灭产生高能解离态的概率，最终使二元直接发光 OLED 实测 $\text{LT}_{50}$ 达到 **1341 h**（@ $1000\text{ cd m}^{-2}$），是 BNSSe/BNSeSe/BN-STO 的 **279× / 327× / 38.3×**！进一步在 **DBSe-BN : Ir(ppy)$_3$ : DMIC-TRZ = 3:7:90** 磷光敏化三元体系中，实测高亮度 $L_0=5000\text{ cd m}^{-2}$ 下 $\text{LT}_{50}=318\text{ h}$（$\text{LT}_{90}=17\text{ h}$），采用经验加速方程 $L_0^n\cdot\text{LT}_{50}=\text{const}$ 并取 $n=1.75$ 外推至 $1000\text{ cd m}^{-2}$ 得 **5310 h**。

#### 2.3 跨论文比较运行寿命时的器件条件边界

直接横向排列 `4.1 h`、`4.8 h`、`5.23 h`、`35 h`、`107.0 h`、`1341 h` 与 `5310 h` 极易产生误判，必须严格剥离以下边界：
1. **寿命终点指标不可混用**：`BNSSe/BNSeSe/BN-STO/BN-XTO/BN-S/BN-Se/DBSe-BN` 报告的是 **$\text{LT}_{50}$**（衰减至初始亮度 50%），而 `2a8a81975f8312607fde`（p.15–16）对 **tSeCzBN / tBTCzBN / DtBuCzB** 报告的是 **$\text{LT}_{80}$**（衰减至 80%，更严苛的工业指标），二者不可直接数值等价比较。
2. **实测 vs 外推及初始亮度 $L_0$**：**DBSe-BN** 二元器件 **1341 h** 为 $L_0=1000\text{ cd m}^{-2}$ 下实测值；三元器件 **318 h** 为 $L_0=5000\text{ cd m}^{-2}$ 下实测值，而 **5310 h** 是假设加速因子 **$n=1.75$** 的**外推值**（不同材料体系实际 $n$ 值不同，会带来显著外推误差）。
3. **发光层体系（二元直接 vs 三元敏化 HF/PSF）**：引入 **Ir(ppy)$_3$**（`DBSe-BN` 三元，借助其本征稳定性与高效 FRET）或 TADF 敏化剂（`tSeCzBN` HF 器件），大幅缩短了客体分子在三重态的停留时间并改变电荷捕获机制，不能归因于单纯的发光分子本征寿命。
4. **主体材料、掺杂浓度与传输层差异**：`BNSSe/BNSeSe/BN-STO/BN-XTO/DBSe-BN` 均采用双极性 TADF 主体 **DMIC-TRZ**（`HAT-CN/TAPC/TCTA/mCBP/EML/POT2T/ANT-BIZ/Liq/Al` 相近叠层，但客体掺杂浓度分别为 1 wt%、5 wt%、3 wt%），相对可比；但 **`DBSe-BN`** 文中同时说明若切换至更宽带隙、弱 TADF 的 **SiTrzCz2** 主体与不同传输层，寿命仍显著优于 BNSeSe/BN-STO，证明趋势具有跨叠层鲁棒性但绝对小时数会随主体改变（`e112c88102df02a4da65` p.5–7）；而 **`BN-S / BN-Se`** 采用 **4 wt% PhCzBCz**，**`tBTCzBN / tSeCzBN`** 采用 **PhCzBCz** HF 叠层，主体本身的稳定性与能级匹配均参与决定 $\text{LT}_{50}/\text{LT}_{80}$。

---

### 三、电致发光与光化学上转换的反向筛选及双通道鉴别

#### 3.1 为何重原子（尤其溴）在 OLED 表现恶劣，在 TTA-UC 充当光敏剂却能大幅逆袭？

两类场景对激发态分配的要求**方向相反**：直接发光 OLED 要求**高 $\Phi_{\text{PL}}$、低 $k_{\text{ISC}}/k_{\text{RISC}}$、高 $k_r^S$、强化学键（防高电压激子降解）**；而双组分三重态–三重态湮灭上转换（TTA-UC）光敏剂（PS）在低功率光激发下，要求**强吸收（高 $\varepsilon$）、极高 $k_{\text{ISC}}$ 与 $\Phi_{\text{ISC}}\to100\%$、长三重态寿命 $\tau_T$ 以完成扩散碰撞 TTET、低自吸收重叠、以及受抑制的 $S_1\to S_0$ 竞争发射**（即高 $\Phi_{\text{PL}}$ 反而浪费光子！）。

**直接配对定量证据——溴代 BNCzBr vs BNCz**（`b914c796a35ec47149d9` p.49–58, Table 3.3–3.4；脱氧甲苯溶液，450 nm 激发，受体 **TIPS-Nph** 0.8/1.0 mM，实现 Vis-to-UV 上转换，373 nm 发射）：

| 光敏剂 | $\varepsilon_{450\text{ nm}}$ ($\text{L mol}^{-1}\text{ cm}^{-1}$) | $S_1/T_1/\Delta E_{\text{ST}}$ (eV, 77K) | $\Phi_{\text{PL}}$ / $\Phi_p$ / $\Phi_d$ | $\tau_p$ (ns) / $\tau_d$ ($\mu$s) | $k_r$ ($\text{s}^{-1}$) | $k_{\text{ISC}}$ ($\text{s}^{-1}$) | $k_{\text{RISC}}$ ($\text{s}^{-1}$) | $\Phi_{\text{ISC}}$ / $\Phi_\Delta$ | $k_{\text{TTET}}$ ($\text{L mol}^{-1}\text{ s}^{-1}$) | 受体 $\tau_d$ (ms) | $I_{\text{th}}$ ($\text{mW cm}^{-2}$) | $\Phi_{\text{UC}}'$（max=100%） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **BNCz** | $1.87\times10^4$ | 2.57/2.43/0.14 | **0.86** / 0.46 / 0.40 | 6.3 / 43.1 | $7.3\times10^7$ | $8.6\times10^7$ | $1.2\times10^5$ | **0.54 / 0.68** | $3.04\times10^{11}$ | 0.2 | 60.3 | **1.7%** |
| **BNCzBr** | $2.15\times10^4$ | 2.61/2.45/0.16 | **0.16** / 0.01 / 0.15 | 1.0 / 48.2 | $0.7\times10^7$ | **$9.93\times10^8$**（**11.5×**） | $8.2\times10^5$ | **0.99 / 0.84** | $1.18\times10^{11}$ | 1.0 | **9.8**（降 **6.2×**） | **12.5%**（**7.35×**） |

> 注：原文 Table 3.3（p.52）为位图嵌入表格，以上数据逐项核自原文正文（p.49–51, p.55–57）及文本层 Table 3.4（p.54, PyMuPDF 按坐标核验）；且 $\Phi_{\text{ISC}}$ 为忽略单重态非辐射跃迁后的估算值。另外 **BNCzBr** 光谱蓝移后与 TIPS-Nph 发射的重吸收重叠积分面积 $A$ 反而略降（$2.5\to2.3$），也有利于提高上转换产率。

- **反向筛选逻辑一目了然**：引入溴原子后（内部重原子效应 iHAE，计算表明 $S_1\text{–}T_3$ SOCME 由 $0.19\text{ cm}^{-1}$ 跃升至 **$2.86\text{ cm}^{-1}$**），$k_{\text{ISC}}$ 暴涨近 12 倍而 $k_r$ 锐减 10 倍，导致自身 $\Phi_{\text{PL}}$ 从 **0.86 暴跌至 0.16**（若用于 OLED 将灾难性损失光效，再叠加电激发 C–Br 断裂风险）；但转作光敏剂时，**近乎 100% 的激子被高效导入三重态**（$\Phi_{\text{ISC}}$：$0.54\to0.99$；独立单重态氧产率 $\Phi_\Delta$：$0.68\to0.84$），$\Delta E_{\text{ST}}$ 略增（$0.14\to0.16\text{ eV}$）反而有助于减缓 RISC 并维持略长的 $\tau_d$（$43.1\to48.2\ \mu\text{s}$）以驱动 TTET（TIPS-Nph 发射延迟寿命由 0.2 ms 延长至 1.0 ms），最终使阈值强度 $I_{\text{th}}$ 暴降 6.2 倍、$\Phi_{\text{UC}}'$ 逆袭 **7.35 倍**（1.7% → 12.5%）！
- **含硒 MR-TADF 同族递增对照**（**BN-2O / BN-2S / BN-2Se** + **1,4-DTNA**，`fe9cb5394315fe49ca15` p.1, p.5–6；对比 `0a40489d4f8ef82a0d26` p.33, p.55）：随 O → S → Se 原子序数增加，ns-TA 实测 $\Phi_{\text{ISC}}$ 依次升至 **39.4% / 74.7% / 95.0%**（三重态寿命 $\tau_T$ 为 **30.1 / 19.5 / 10.0 $\mu$s**；TTET 效率分别为 **98.7% / 98.2% / 96.0%**），上转换量子产率 $\Phi_{\text{UC}}$（**最大值 50% 口径**）依次提升至 **3.9% / 5.9% / 8.7%**，阈值 $I_{\text{th}}$ 降至 **15 / 6.2 / 1.7 $\text{mW cm}^{-2}$**（BN-2Se 低于该文所列太阳光辐照度 $2.7\text{ mW cm}^{-2}$）。（注：内部口径核查发现，易凯硕论 `0a40489d4f8ef82a0d26` p.55 总结段将 BN-2Se 产率与 BN-2S 阈值分别写作 **8.2%** 与 **6.7 $\text{mW cm}^{-2}$**，而对应期刊论文 `fe9cb5394315fe49ca15` p.1/p.6 明确区分 **BN-2Se/1,4-DTNA = 8.7%** 与前作 **BN-Se/1,4-DTNA = 8.2%**，并给出 BN-2S $I_{\text{th}}=6.2\text{ mW cm}^{-2}$。）

#### 3.2 跨工作比较上转换量子产率的两种归一化口径与外重原子效应（eHAE）

1. **两种理论上限归一化口径（差 2 倍，跨论文必核）**：  
   TTA-UC 本质上是“**吸收 2 个低能光子，最多发射 1 个高能光子**”的双光子过程：
   - **绝对口径 $\Phi_{\text{UC}}$（理论最大值 = 50%）**：发射光子数 / 吸收光子数，最大理论极限 0.5（50%）。例如：`fe9cb5394315fe49ca15` p.1（**BN-2Se/1,4-DTNA**：$\Phi_{\text{UC}}=8.7\%$，max = 50%）；`dff367ccd0c98cb16eb2` p.1（NIR-to-Blue **BNS** 体系：$\Phi_{\text{UC}}=2.9\%$，即对应归一化 5.8% 口径，文中另标 upper limit）。
   - **归一化口径 $\Phi_{\text{UC}}' = 2\Phi_{\text{UC}}$（理论最大值 = 100%）**：将 50% 上限乘以 2 归一化至 100%。例如：`b914c796a35ec47149d9` p.4, p.56（**BNCzBr/TIPS-Nph**：$\Phi_{\text{UC}}'=12.5\%$，max = 100%，折算绝对 $\Phi_{\text{UC}}=6.25\%$）；`57cd862ad38bda97f738` p.2（**MR-1 / MR-2 / ICT-1**：$\Phi_{\text{UC}}'=14.0\% / 12.7\% / 0.05\%$，max = 100%）；`0a40489d4f8ef82a0d26` p.45（**BNOSe/DPA**：$\Phi_{\text{TTA-UC}}=19.3\%$ 标注 max = 100%，折算绝对口径为 9.65%）。**注意**：单光子过程的 **SPA-UC**（$\Phi_{\text{SPA-UC}}=13.4\%$）理论上限本就是 100%，二者在同一体系中并列展示时尤需分清物理上限含义。

2. **外重原子效应（eHAE）与内重原子效应（iHAE）的截然不同影响**：  
   在 `b914c796a35ec47149d9` p.4, p.33, p.46, p.56–58 中，**iHAE**（共价键将 Br 接入 MR 骨架 BNCzBr）仅靶向加速光敏剂自身 ISC 而不破坏淹灭剂发光，使 $\Phi_{\text{UC}}'$ 飙升 >7 倍。而当试图通过含重原子溶剂引入 **eHAE**（比较甲苯 Tol、氯苯 ClB、1,2,4-三氯苯 TCB 与溴苯 BrB 对 **BNCzBr/TIPS-Nph** 体系的影响）时，结果**明显有害**：
   - 在含重原子最多的 **TCB** 与 **BrB** 中，外部重原子无选择性地直接**淬灭了湮灭剂 TIPS-Nph 的荧光发射**（加速其非辐射/ISC 失活通道，具体数值因严重淬灭原文未单列 $\Phi_{\text{UC}}'$，当前通道未记载该项）；
   - 即便在尚未淬灭 TIPS-Nph 荧光的 **ClB** 中，由于溶剂极性增大导致光敏剂 **BNCzBr** 的 $\varepsilon_{450}$ 从 $2.15\times10^4$ 降至 **$1.81\times10^4\text{ L mol}^{-1}\text{ cm}^{-1}$**、$\Phi_\Delta$ 从 0.84 降至 **0.71**，体系 $\Phi_{\text{UC}}'$ 仍由甲苯中的 **12.5%** 跌至 **8.9%**（下降 29%）。因此必须审慎避免用重原子溶剂替代分子内定点 iHAE 修饰。

---

#### 3.3 长波红光激发含硒 MR-TADF 体系出现两条上转换发射带的多维鉴别判据

以双硒取代深红光吸收 MR-TADF 分子 **BNOSe** 与经典湮灭剂 **DPA** 构成的脱氧 1,2-二甲苯双组分体系（`0a40489d4f8ef82a0d26` p.45–46, p.49–55）为例：在 **640 nm（1.94 eV）** 深红光激光激发下，光谱同时出现两条反斯托克斯上转换发射带——**412 nm（3.01 eV，蓝光，反斯托克斯位移 $\Delta E_{\text{AS}}=1.07\text{ eV}$，$\Phi_{\text{TTA-UC}}=19.3\%$［max=100%］）** 与 **617 nm（2.01 eV，红橙光，$\Phi_{\text{SPA-UC}}=13.4\%$［max=100%］）**。（注：原文总结段 p.55 笔误写作 $1.05\text{ eV}$，与 p.45/p.50 正文 $3.01-1.94=1.07\text{ eV}$ 差 $0.02\text{ eV}$。）

要严格区分 **双分子三重态–三重态湮灭通道（TTA-UC，412 nm）** 与 **单分子/单光子热布居带吸收反斯托克斯上转换通道（SPA-UC，617 nm，机制源自基态振动能级 $\nu=1\to S_1$ 跃迁，`e7c43550a0e35c818ede` p.1–2）**，并**彻底排除假阳性延迟荧光（TADF/DF）**，须联用以下五维实验判据：

| 鉴别维度 | 412 nm 带（双分子 TTA-UC 通道） | 617 nm 带（单分子/单光子 SPA-UC 通道） | 对“假阳性延迟荧光（TADF）”的排除意义 |
| :--- | :--- | :--- | :--- |
| **1. 激光功率密度双对数斜率**（$I_{\text{UC}}$ vs $P_{\text{exc}}$） | 呈典型的**二次到线性滚降**特征：低功率斜率 **2.08**，随功率增加逐渐转向 **1.68**（因 640 nm 吸收弱，受激光器最大功率限制未完全进入 1.0 线性平台，故 $I_{\text{th}}$ 当前通道未测得） | 全功率范围内保持严格的**单光子线性依赖**，双对数斜率为 **1.06** | 证明 412 nm 为双光子/双激子融合过程，617 nm 为单光子过程；单纯单光子激发态产生的 TADF 不会在低功率下呈现斜率 ~2.0 的二次依赖 |
| **2. 氧气敏感性对比**（Ar vs Air） | 严格受氧淬灭：Ar 下强烈发射，**空气（Air）条件下完全淬灭**（因 $^3\text{BNOSe}^*$ 与 $^3\text{DPA}^*$ 被 $\text{O}_2$ 碰撞淬灭） | **对氧气不敏感**：Ar 与 Air 条件下发射强度几乎无变化（绕过长寿命三重态，直接经 $S_0(\nu=1)\xrightarrow{h\nu} S_1\to S_0$） | TADF 依赖三重态作为激子库，必然对氧气高度敏感；617 nm 空气中不衰减直接排除了 TADF/磷光主导的可能；且 $I_{\text{TTA-UC}}/I_{\text{SPA-UC}}$ 可作比率型氧传感 |
| **3. 变温光谱与 Arrhenius 活化能**（190–300 K） | 不表现为热布居基态振动带单调驱动（主要受扩散黏度与 TTET/TTA 动力学调控） | 空气条件下（190–300 K），**发射强度随温度升高单调增强**（满足玻尔兹曼分布 $I_{\text{SPA-UC}}\propto \exp(-\Delta E_\alpha/k_B T)$）；$\text{N}_2$ 饱和下 Arrhenius 拟合得活化能 **$\Delta E_\alpha = 0.06\text{ eV}$**，与激发能（640 nm, 1.94 eV）到 0–0 发射峰（617 nm, 2.01 eV）之差 **$0.07\text{ eV}$** 高度吻合 | 直接确证 617 nm 上转换能量差源自基态热布居振动态（hot-band absorption），而非三重态热活化上窜至 $S_1$（若为 TADF，活化能应对应 $\Delta E_{\text{ST}}$ 而非光学反斯托克斯差） |
| **4. 纳秒瞬态吸收（ns-TAS）动态证据**（$\lambda_{\text{ex}}=532\text{ nm}$） | 纯 BNOSe（0.01 mM）在 380、460、650 nm 显示 $^3\text{BNOSe}^*$ 吸收（$\tau_T\approx 18\ \mu\text{s}$，GSB 580 nm）。加入 **DPA（0.9 mM）** 后，660 nm 迅速衰减（$\tau_{\text{decay}}=\mathbf{2.4\ \mu\text{s}}$），**同步**在 425/455 nm 生长出属于 $^3\text{DPA}^*$ 的长寿命新吸收（$\tau_{\text{increase}}=\mathbf{2.2\ \mu\text{s}}$，$\tau_{\text{decay}}=\mathbf{213\ \mu\text{s}}$）；Stern–Volmer 拟合双分子猝灭速率 $k_q=\mathbf{4.9\times10^9\text{ M}^{-1}\text{ s}^{-1}}$，$\Phi_{\text{TTET}}=\mathbf{85\%}$ | 不涉及 $^3\text{DPA}^*$ 的生成与分子间 TTET，在仅含 BNOSe（无 DPA）及有氧条件下仍独立存在 | 直接在光谱与动力学时间轴上捕捉“敏化剂 $T_1$ 衰减 = 受体 $T_1$ 生长”的分子间 TTET 铁证，并将 412 nm 明确归属至 DPA 发射（匹配 DPA 荧光光谱） |
| **5. $\Delta E_{\text{ST}}$ 能隙与时间分辨荧光（TR-PL）直接排除 DF** | — | **BNOSe** 室温荧光峰 617 nm（$S_1=2.01\text{ eV}$，Stokes 位移 23 nm），77 K 磷光峰 710 nm（$T_1=1.75\text{ eV}$），**$\Delta E_{\text{ST}}=\mathbf{0.26\text{ eV}}$**（过大，室温难以发生 RISC）；且在 **$\lambda_{\text{ex}}=470\text{ nm}$、Ar 保护下测得的 TR-PL 衰减曲线未观察到任何延迟荧光分量** | 从热力学能隙（0.26 eV）与时间分辨动力学（无 DF 尾迹）双重锁定：该体系**不存在假阳性 TADF/DF 混入**（而对其他 $\Delta E_{\text{ST}}$ 较小的 MR-TADF 光敏剂，更必须以此法配合氧淬灭和功率依赖排查热致延迟荧光与 ASPL 的谱带重叠） |

---

### 总结：跨场景分子设计边界对照

- **面向直接电致发光 OLED**：必须在增强 SOC（提 $k_{\text{RISC}}$）的同时守住**辐射速率 $k_r^S$ 与 $k_r^S/k_{\text{IC}}$ 平衡**（追求高 FOM $k_r^S K_{\text{eq}}$ 而非孤立追求表观 $k_{\text{RISC}}$），并用**芳香性五元刚性并环（如 DBSe $\text{NICS}(0)=-6.87$，BDE $277.9\text{ kJ mol}^{-1}$）**替代折叠/非芳香六元环或脆弱 C–Br/C–Cl 键，方可兼顾窄谱带、低滚降与千小时级实测 $\text{LT}_{50}$。
- **面向 TTA-UC 光敏剂**：应反向挑选通过**定点分子内重原子效应（iHAE，如 Br/Se）**将 $\Phi_{\text{ISC}}$ 推至 95%–99% 的体系，允许甚至利用其低自身 $\Phi_{\text{PL}}$ 来抑制无益荧光竞争；同时严守 **50% vs 100% 量子产率归一化口径**、避免非选择性 **eHAE 溶剂**猝灭受体发光，并用“功率斜率 + 氧敏感性 + 变温 Arrhenius 活化能 + ns-TAS 同步 TTET + TR-PL/$\Delta E_{\text{ST}}$”五维判据严格拆解双分子湮灭与单光子反斯托克斯通道。

---

### 核查文献索引（Arm A 授权 PDF `literature.sqlite3`）
1. `0e468db24001309fe67d` — Youngnam Lee & Jong-In Hong, *J. Mater. Chem. C*, 2022, 10, 11855–11861（MR / Cl-MR / Br-MR；p.4 Table 2–3, p.5–6 Table 4）。
2. `2a8a81975f8312607fde` — Dongyang Chen et al., 2026（*Beyond The RISC Rate: A Figure of Merit...*, tBTCzBN / tSeCzBN；p.1, p.5 Eq. 3, p.11–12 Table 1, p.15–16）。
3. `56b520c52f8156b82991` — Futong Liu et al., *Angew. Chem. Int. Ed.*, 2025, 64, e202511866（BCzBN / BN-S / BN-Se；p.6 Table 1, p.8 Table 2, p.9）。
4. `6b264a18a201b1befbba` — Yuxuan Hu et al., *Angew. Chem. Int. Ed.*, 2023, 62, e202302478（BN-XTO / BN-STO 及 BNSSe/BNSeSe TBDE 与 $\text{LT}_{50}$ 对比；p.3–6 Table 1）。
5. `2989b98a286aaa27dcbc` — Yu Xuan Hu et al., Research Square preprint of *Nat. Photon.* 2022, 16, 803–810（2PXZBN / 2PTZBN / BNSSe / BNSeSe；p.3–5）。
6. `e112c88102df02a4da65` — Jiahui Liu et al., *Adv. Mater.*, 2026, 38, e13987（DBSe-BN；p.1–2, p.4–5 Table 1, p.7 Table 2）。
7. `02e58e9e388567cd27bf` — Zhihai Yang et al., *Angew. Chem. Int. Ed.*, 2026, 65, e5497802（pSeXBNO / 1pSeXBN / pSeXBN；p.5 Table 1, p.6 fs-TA, p.8 Table 2）。
8. `f76548dd34dd85b38431` — Mengke Li, Zijian Chen & Shi-Jian Su, *Adv. Mater.*, 2026（*Heavy Chalcogen Elements in OLEDs* Review；p.18–22 Table 4）。
9. `03a7adb902e2eb056495` — *Adv. Photonics Res.*, 2025, 6, 2500177（重原子 MR-TADF 综述；p.5–7 Table 1）。
10. `811db9d6426c89dbb0d5` — *High-Performance MR-TADF Emitters* 综述（CzBO/CzBS/CzBSe；p.13–14）。
11. `5d23bee87bfc39ee615a` — Hector Miranda-Salinas et al., *J. Mater. Chem. C*, 2024, 12, 1996–2006（外围溴代 DiKTa 聚集效应；p.5–7）。
12. `fb2e1292a327f1480246` — Masui/Adachi 等人 $k_{\text{nr}}^S/k_{\text{nr}}^T\approx 0$ 近似前提讨论（p.8）。
13. `b914c796a35ec47149d9` — 勾昊东，《多重共振热活化延迟荧光上转换体系的构建及应用研究》，苏州科技大学硕士学位论文，2024（BNCz / BNCzBr / TIPS-Nph 及 eHAE；p.4, p.33, p.46–58 Table 3.3–3.4）。
14. `fe9cb5394315fe49ca15` — 魏亚雄、易凯、段豆豆、许新胜，《高等学校化学学报》，2024，doi:10.7503/cjcu20240282（BN-2O / BN-2S / BN-2Se + 1,4-DTNA；p.1, p.5–6）。
15. `0a40489d4f8ef82a0d26` — 易凯，《重原子掺杂多重共振热活化延迟荧光分子上转换性能研究》，安徽师范大学硕士学位论文，2024（BNOSe/DPA 双通道 SPA-UC + TTA-UC 鉴别；p.33, p.44–56）。
16. `e7c43550a0e35c818ede` — Shintaro Kohata et al., *Angew. Chem. Int. Ed.*（MR-TADF 热布居带吸收 ASPL；p.1–2）。
17. `57cd862ad38bda97f738` — Ye Tian et al., *Adv. Opt. Mater.*（MR-1/MR-2/ICT-1，$\Phi_{\text{UC}}'$ max=100%；p.1–2）。
18. `dff367ccd0c98cb16eb2` — Ji-Kun Li et al., *Angew. Chem. Int. Ed.*（NIR-to-Blue BNS 体系，$\Phi_{\text{UC}}=2.9\%$；p.1）。