# 硼氮多重共振（MR-TADF）发光分子中重原子修饰的动力学背离、成环拓扑寿命分化与跨场景反向筛选

> **证据通道与口径声明**：本文全部定量数据与结论仅依据 **Arm B（Wiki 知识库词条 + `desk8.sqlite3` 结构化检索台）** 只读核查整理，每处均标注 Wiki `slug`、脚注号 `[^N]` 或结构化 `record_id`（`wiki:...`／`xlsx:...`）。凡当前授权通道未收录的底层细分参数，均如实注明“当前通道未记载该项”，不做外推猜测。

---

## 一、微观 $k_{\text{RISC}}$ 跃升与宏观延迟寿命／荧光产率的背离

### 1.1 同主体配对体系中“速率暴涨而 $\tau_{\text{DF}}$ 仅缩短 2–3 倍”的定量证据

将三组同篇配对体系并列比较，可见微观反向系间窜越速率（$k_{\text{RISC}}$）的增幅与宏观延迟荧光寿命（$\tau_{\text{DF}}$，原文记 $\tau_d$）的缩短倍数存在显著背离（`risc-residence-bottleneck` `[^2][^3][^4]`）：

| 配对体系（箭头指向高 $k_{\text{RISC}}$ 一侧） | 测试介质与口径边界 | $\Delta E_{\text{ST}}$ | $k_{\text{RISC}}$ 变化（倍数） | $\tau_d$ 变化（缩短倍数） | 指定亮度 EQE／峰值 EQE 保留率 | 来源（`slug` + 脚注／`record_id`） |
| --- | --- | --- | --- | --- | --- | --- |
| **DBTBN → DBSeBN**（S → Se） | 3 wt% p-PhBCzPh 薄膜；直接器件同为 3 wt% p-PhBCzPh | 均 **0.13 eV** | $1.3\times10^5 \to 1.11\times10^7\ \text{s}^{-1}$（**85.38×**） | $20.8 \to 8.4\ \mu\text{s}$（**2.48×**） | 1,000 cd/m²：**48.7% → 74.4%**（15.4/31.6 → 23.3/31.3；注：DBSeBN 摘要作 31.6%） | `chen-2025-dbsebn` `[^1][^3]`；`risc-residence-bottleneck` `[^2]`；`wiki:linked8-dbtbn-film-risc`、`wiki:linked8-dbsebn-film-risc` |
| **mPXSe-BN → pPXSe-BN**（Se 连接位点异构） | 动力学为单主体 3 wt% pPhBCzPh 膜；器件为二元混合主体 pPhBCzPh:PO-T2T（1:1）／3 wt%（*另有三元 1 wt% 组达 37.1%，勿混并*） | 0.133 → 0.145 eV（汇编表未单标介质） | $3.70\times10^4 \to 5.62\times10^5\ \text{s}^{-1}$（**15.19×**） | $30.5 \to 10.0\ \mu\text{s}$（**3.05×**） | 10,000 cd/m²：**40.8% → 59.3%**（13.5/33.1 → 18.8/31.7；1,000 cd/m² 为 22.2% → 26.7%） | `chen-2024-pxse-bn` `[^1][^3]`；`risc-residence-bottleneck` `[^3]`；`wiki:ct8-mpxse-bn-film-risc`、`wiki:ct8-ppxse-bn-film-risc`；`xlsx:实验性质:1741`、`1972` |
| **DSBN → DSeBN**（S → Se 稠合） | 动力学为 2 wt% mCP 膜；器件为蒸镀超荧光 mCBP／10 wt% TDBA-Ac／3 wt% 终端 | 当前通道未记载具体数值（磷光峰均为 525 nm） | $1.03\times10^6 \to 1.98\times10^6\ \text{s}^{-1}$（**1.92×**） | $1.36 \to 0.52\ \mu\text{s}$（**2.62×**；*原文结论段误作 0.56 μs，采用表 1／图 2 的 0.52 μs*） | 1,000 cd/m²：**53.9% → 70.9%**（17.28/32.08 → 25.05/35.31） | `jin-2024-dsebn` `[^1][^2][^4]`；`risc-residence-bottleneck` `[^4]`；`wiki:linked8-dsbn-film-risc`、`wiki:linked8-dsebn-film-risc`；`xlsx:实验性质:33593`、`33594` |
| **BNSSe → BNSeSe**（附加参考：双硒替换） | 1 wt% DMIC-TRZ 薄膜（惰性气氛）；直接器件 C／D | 0.12 → 0.14 eV | $6.0\times10^5 \to 2.0\times10^6\ \text{s}^{-1}$（**3.33×**） | $12.7 \to 9.9\ \mu\text{s}$（**1.28×**） | 峰值 35.7% → 36.8%（BNSeSe 器件 D 1,000 cd/m² 为 34.0%） | `hu-2022-bnsese-preprint` `[^1][^3][^4]`；`xlsx:实验性质:19588–19614` |

其他配对细节与边界：
- **DBTBN／DBSeBN** 的薄膜 PL 峰分别为 482／478 nm（FWHM 均为 23 nm），直接器件 EL 峰（1,000 cd/m² 测）为 481／480 nm（FWHM 为 23.9／23.7 nm）；100 cd/m² 下 EQE 为 23.6%／27.5%，DBSeBN 在 10,000 cd/m² 下仍达 8.6%（`chen-2025-dbsebn` `[^1][^3]`；`wiki:linked8-dbtbn-*`、`wiki:linked8-dbsebn-*`）。另作敏化剂驱动 1 wt% NT-2B 时 10,000 cd/m² EQE 达 16.2%–16.6%（EL 514 nm／19.7 nm），DBSeBN／PO-01 白光器件表 2 峰值为 25.3%（正文 25.4%）（`chen-2025-dbsebn` `[^4]`）。
- **mPXSe-BN／pPXSe-BN** 薄膜 PLQY 分别为 97%／95%，二元 3 wt% 器件 EL FWHM（10 mA/cm²）为 32／33 nm（`wiki:ct8-mpxse-bn-film-plqy`、`wiki:ct8-ppxse-bn-film-plqy`、`wiki:ct8-mpxse-bn-binary-width`、`wiki:ct8-ppxse-bn-binary-width`）。三元混合主体（pPhBCzPh:PO-T2T:DspiroAc-TRZ = 5:2:3）1 wt% pPXSe-BN 达到峰值 37.1%、1,000 cd/m² 30.2%、10,000 cd/m² 20.4%（EL 496 nm／29 nm），因同时改变了主体与掺杂比例，不可并入二元配对因果（`chen-2024-pxse-bn` `[^1][^3]`；`wiki:ct8-ppxse-bn-ternary-*`）。
- **DSBN／DSeBN** 在 2 wt% mCP 膜 PL 分别为 481／482 nm（FWHM 均为 18 nm，PLQY 为 93%／95%）；在溶液加工直接器件与 TDBA-Ac 敏化器件中峰值 EQE 亦分别由 23.5% → 28.6%、26.8% → 31.3%（`jin-2024-dsebn` `[^1][^4]`；`wiki:linked8-dsbn-*`、`wiki:linked8-dsebn-*`）。

### 1.2 溴取代体系中“$\tau_{\text{DF}}$ 缩短但 PLQY 停滞、直接 EL 效率与最大亮度崩塌”的实验证据

1. **MR → Cl-MR → Br-MR 系列**（`lee-2022-halogen-mr` `[^1][^2][^4]`；`halogen-mr-upconversion-vs-oled` `[^1][^5]`；`wiki:early8-*`）：
   - **10 wt% DPEPO 薄膜**：PL 峰为 456 → 474 → 474 nm（甲苯 $10^{-5}\ \text{M}$：447 → 460 → 460 nm），PL FWHM 膜均 36 nm（甲苯均 27 nm）。汇编库记载 Cl-MR 与 Br-MR 的 $\Delta E_{\text{ST}}$ 均为 0.13 eV（`xlsx:实验性质:820`、`876`；甲苯口径 140 meV，`xlsx:实验性质:825`、`881`；MR 的 $\Delta E_{\text{ST}}$ 当前通道未单列）。
   - **速率与量子产率**：$\tau_d$ 由 **39 μs → 17 μs → 9.9 μs**（MR→Br-MR 缩短 **3.94 倍**）；$k_{\text{RISC}}$ 由 **$2.8\times10^4 \to 9.8\times10^4 \to 5.9\times10^5\ \text{s}^{-1}$**（MR→Br-MR 提升 **21.1 倍**，Cl→Br 提升 **6.0 倍**）；但膜总 PLQY 为 **75% → 85% → 76%**（Br-MR 相对 Cl-MR 回落，相对 MR 几乎停滞）。
   - **直接蓝光 OLED（Table 4）**：最大 EQE 为 **16% → 17% → 4.2%**（Br-MR 相对 Cl-MR 暴跌 **75.3%**），最大亮度 $L_{\max}$ 由 **732 → 209 → 10.3 cd/m²**（Br-MR 相对 MR 暴跌 **71.1 倍**，相对 Cl-MR 暴跌 **20.3 倍**），EL 峰／FWHM 为 456/30 nm → 472/30 nm → 476/39 nm。
   - **口径与排印警示**：MR 与 Cl-MR 采用 **10 wt%** 掺杂，Br-MR 改用 **20%** 掺杂（非严格同浓度配对）；此外 Table 4 的 EQE 表注亮度单位存在排印异常，且 EL 峰位统一标为“100 cd/m²”已超过 Br-MR 自身 $L_{\max}$（10.3 cd/m²），跨表引用须保留异常说明（`lee-2022-halogen-mr` `[^2][^4]`）。
   - *底层速率缺项声明*：MR／Cl-MR／Br-MR 的 $\Phi_{\text{PF}}$、$\Phi_{\text{DF}}$、$\tau_p$、$k_r^S$、$k_{\text{ISC}}$ 及 $k_{nr}^S$／$k_{nr}^T$：**当前通道未记载该项**。

2. **其他溴化辅助对照**：
   - **对环芳烷 PCP-tCzBN → 拟间位／拟邻位溴代（预印本）**：$k_{\text{RISC}}$ 由 $2.8\times10^4$ 升至 $4.1\times10^4$（拟间位）与 $5.3\times10^4\ \text{s}^{-1}$ （拟邻位），光谱接近母体，但器件峰值 EQE 反降且滚降未缓解；作者提出电驱动下 **C–Br 键稳定性**可能影响器件表现（`xu-preprint-pcp-bromine` `[^1][^2]`；`paracyclophane-dikta-bromine-risc` `[^2]`）。
   - **溴代 DiKTa 系列**：1 wt% mCP 膜中，Mes3DiKTa → dBr-tBu-DiKTa → Br3DiKTa（tBr-DiKTa）的 $k_{\text{RISC}}$ 由 **$3.1\times10^3 \to 19.3\times10^3 \to 197\times10^3\ \text{s}^{-1}$**（提升 **63.5 倍**），但通氮 PLQY 同步从 **90% → 82% → 61%**（0.1 wt% Zeonex 膜更从 **53% → 26% → 23%**）；3.5 wt% mCP 直接器件中 Mes3DiKTa 与 dBr-tBu-DiKTa 峰值 EQE 为 21.6% vs 21.2%，约 500 cd/m² 即交叉跌至 6%（`miranda-2024-br-dikta`，`wiki:carbon8-*`）。

### 1.3 基于 $\Phi_{\text{PF}}/\Phi_{\text{DF}}$、$k_r^S$、$k_{\text{ISC}}$ 与 $S_1 \leftrightarrow T_1$ 循环逃逸概率的定量解释

在单重态快速达到准稳态且仅考虑单组 $S_1$／$T_1$ 的简化模型下（`risc-residence-bottleneck`），激子由 $T_1$ 返回 $S_1$ 后**离开自旋循环**的概率（分支比）为：
$$p_{\text{逃逸}} \approx \frac{k_r^S + k_{nr}^S}{k_r^S + k_{nr}^S + k_{\text{ISC}}}, \qquad \frac{1}{\tau_d} \approx k_{\text{损失},T} + k_{\text{RISC}} \cdot p_{\text{逃逸}}$$

*重要物理辨析*：上式把单重态非辐射失活 $k_{nr}^S$ 也计入“逃逸”，因此“逃逸快”并不自动等于“发光好”；最终荧光总效率还受限于单重态发光分支比 $\frac{k_r^S}{k_r^S + k_{nr}^S}$ 及 $T_1$ 态的非辐射损失 $k_{\text{损失},T}$。

两组含完整相关通道参数的实证：
1. **DBTBN → DBSeBN（瞬时／延迟分量逆转 + $k_{\text{ISC}}$ 激增）**（`chen-2025-dbsebn` `[^1]`；`risc-residence-bottleneck` `[^2]`）：
   - $\Phi_{\text{PF}}$ 从 **33% 骤降至 1%**，$\Phi_{\text{DF}}$ 从 **61% 升至 89%**，总 PLQY 由 **94% 微降至 90%**；
   - $k_{\text{ISC}}$ 从 **$1.9\times10^8$ 激增至 $13.4\times10^8\ \text{s}^{-1}$（提升 7.05 倍）**。
   - **定量含义**：重原子取代并非单独抬高 $k_{\text{RISC}}$ 而保持其余通道不变；激子每跨过一次 $T_1 \to S_1$，在极快的 $k_{\text{ISC}}$ 支配下大概率立刻再回流 $T_1$（体现为 $\Phi_{\text{PF}}$ 几乎归零、绝大多数光子必须经过延迟循环），使宏观 $\tau_d$ 的缩短幅度远小于微观 $k_{\text{RISC}}$ 的 85.4 倍跃升。*（DBTBN／DBSeBN 的 $k_r^S$、$k_{nr}^S$、$\tau_p$ 具体数值：当前通道未记载该项。）*

2. **BNSSe → BNSeSe（Arm B 实录含 $k_r^S$ 与 $k_{\text{ISC}}$ 的双通道变化）**（`hu-2022-bnsese-preprint` `[^1]`；`xlsx:实验性质:19586–19614`）：
   - 1 wt% DMIC-TRZ 膜中，引入第二个硒原子使 $k_{\text{RISC}}$ 由 $6.0\times10^5$ 增至 $2.0\times10^6\ \text{s}^{-1}$（**3.33×**）；
   - 同时 **$k_{\text{ISC}}$ 由 $2.9\times10^8$ 增至 $4.9\times10^8\ \text{s}^{-1}$（1.69×）**，且**单重态辐射速率 $k_r$ 由 $4.3\times10^7$ 降至 $2.6\times10^7\ \text{s}^{-1}$（0.60×，下降 39.5%）**，$k_{nr}$ 为 $4.3\times10^5 \to 2.6\times10^4\ \text{s}^{-1}$，$\tau_p$ 由 3.0 ns 缩至 1.9 ns，延迟发光比例 $\Phi_{\text{DF}}$ 由 0.86 增至 0.95（总 PLQY 0.99 → 1.00）。
   - **基于原文表列参数的代数重算**（*注：此演示同时揭示下文 1.4 节的可辨识性陷阱，非独立机理证明！*）：
     - BNSSe：$p_{\text{逃逸}} = \frac{4.3\times10^7 + 4.3\times10^5}{4.3\times10^7 + 4.3\times10^5 + 2.9\times10^8} \approx \mathbf{13.0\%}$，$k_{\text{RISC}}\cdot p_{\text{逃逸}} \approx 7.82\times10^4\ \text{s}^{-1}$（倒数 **12.8 μs** vs 表录 12.7 μs）；
     - BNSeSe：$p_{\text{逃逸}} = \frac{2.6\times10^7 + 2.6\times10^4}{2.6\times10^7 + 2.6\times10^4 + 4.9\times10^8} \approx \mathbf{5.04\%}$，$k_{\text{RISC}}\cdot p_{\text{逃逸}} \approx 1.01\times10^5\ \text{s}^{-1}$（倒数 **9.91 μs** vs 表录 9.9 μs）。
   - 正是 $p_{\text{逃逸}}$ 由 13.0% 塌缩至 5.04%（下降约 2.58 倍），把 3.33 倍的 $k_{\text{RISC}}$ 涨幅几乎抵消，最终仅换来 $\tau_d$ 缩短 1.28 倍！

3. **非辐射通道同步抬升的理论警示**：张兰硕士论文计算表明，由 m-NBS 改至 m-NBSe 时，计算 $k_{\text{RISC}}$ 提高约 49 倍（$2.17\times10^4 \to 1.07\times10^6\ \text{s}^{-1}$），但**非辐射速率亦增至 5 倍**（$7.24\times10^8 \to 3.62\times10^9\ \text{s}^{-1}$；p-NBSe 两项为 $6.36\times10^5$ 与 $8.32\times10^9\ \text{s}^{-1}$）（`zhang-nbx-thesis` `[^4]`）。这解释了重原子（尤其溴代）时宏观 PLQY 停滞甚至下跌、以及在电驱动下激发态循环滞留叠加弱 C–Br 键不稳定导致 OLED 效率与亮度崩塌的协同风险。

*mPXSe-BN／pPXSe-BN 与 DSBN／DSeBN 的 $\Phi_{\text{PF}}$、$\Phi_{\text{DF}}$、$\tau_p$、$k_r^S$、$k_{\text{ISC}}$ 具体数值：当前通道未记载该项。*

### 1.4 警惕“用表观反推速率验证循环抵消模型”的参数代数依赖（可辨识性）陷阱

如 `risc-residence-bottleneck` 与 `song-2024-icz-bncz-rolloff` `[^5]` 明确警示：
1. **循环论证／伪发现风险**：绝大多数实验论文（如 `song-2024-icz-bncz-rolloff` Table 1 脚注给出的标准速率估算式）并非直接测得基元速率 $(k_r^S, k_{\text{ISC}}, k_{\text{RISC}})$，而是从宏观观测值 $(\Phi_{\text{PF}}, \Phi_{\text{DF}}, \tau_p, \tau_d)$ 在双态稳态近似下**代数反推**得到。若再把反推所得速率重新组合代回 $k_{\text{eff}}^T \approx k_{\text{RISC}}\cdot p_{\text{逃逸}}$，得到“与实测 $\tau_d$ 高度吻合”的结果（如 1.3 节对 BNSSe／BNSeSe 算出的 12.8 vs 12.7 μs 与 9.91 vs 9.9 μs），实质上**可能只是重现了反推公式自身的代数恒等定义**，不可当作“循环抵消机理已被独立证实”的证据。
2. **模型外通道与介质混淆**：简化双态模型未包含高位三重态（如 `shizu-2024-rate-prediction` 对 BNSeSe 的布居动力学计算表明，$T_2$ 路径对总 RISC 的贡献高达 **$1.4\times10^6\ \text{s}^{-1}$**，占计算总速率 **$1.5\times10^6\ \text{s}^{-1}$** 的绝大部分，实验估计为 $2.0\times10^6\ \text{s}^{-1}$；`wiki:shizu-rate-bnsese-path`、`wiki:shizu-rate-bnsese-calc`）、固态介质差异（`li-heavy-atom-phase` `[^3]` 显示 BNSSe／BNSeSe 在固相模型下 $k_{\text{RISC}}$ 相近［$1.07\times10^7$ vs $1.06\times10^7\ \text{s}^{-1}$］，甲苯中却相差十余倍［$3.04\times10^5$ vs $4.79\times10^6\ \text{s}^{-1}$］）、非指数衰减、激子迁移以及器件极化子／电荷过程。
3. **统计样本禁忌与独立验证方案**：不可把三组同篇配对拆成六个独立样本做回归显著性检验或拟合“普适饱和值”。独立检验必须开展**温度依赖时间分辨光致发光（TRPL）+ 经布居标定的瞬态吸收（TA）全局拟合**，显式报告参数相关性矩阵与置信区间（`risc-residence-bottleneck`）。

---

## 二、含硒直接发光 OLED 的成环拓扑与运行寿命分化

### 2.1 三类成环拓扑直接发光器件的高亮度滚降与工作寿命对比

按硒原子的成环拓扑整理 Arm B 当前通道收录的全部含硒直接发光 OLED 寿命及关键对照体系：

| 成环拓扑与代表体系 | 薄膜 $k_{\text{RISC}}$（介质） | 直接 OLED 配方与 EL 峰／FWHM | EQE 峰值／1,000／10,000 cd/m² | 工作寿命（**实测 vs 外推，终点，初始亮度 $L_0$**） | 来源（`slug` + 脚注／`record_id`） |
| --- | --- | --- | --- | --- | --- |
| **外围六元含硒酮环（硒杂蒽酮）**：**BN-STO**（对比氧对照 **BN-XTO**） | 5 wt% DMIC-TRZ：$1.2\times10^5$（对照 $3.0\times10^4\ \text{s}^{-1}$）；PLQY 96% vs 93% | 5 wt% DMIC-TRZ 直接发光（*1 wt% + 25 wt% 5TBuCzBN 敏化组另列：39.8%／34.0%*） | **40.1%／28.1%／—**（对照 BN-XTO：**37.3%／18.6%／—**） | **LT50 = 35 h**（实测，1,000 cd/m²）vs 氧对照 **LT50 = 354 h**（骤降 **10.1×**） | `hu-2023-bnsto` `[^1][^2][^4]`；`wiki:hu-bnsto-sto-5-lt50`、`wiki:hu-bnsto-xto-5-lt50`；`xlsx:实验性质:25439`、`25442` |
| **母核内嵌六元含硒环**：**BNSSe／BNSeSe** | 1 wt% DMIC-TRZ：$6.0\times10^5$／$2.0\times10^6\ \text{s}^{-1}$；PLQY 99%／100% | 1 wt% DMIC-TRZ 直接发光（器件 C／D）；BNSeSe 器件 D EL **512 nm／48 nm**（*注意区别于更正稿的溶液 PL FWHM = 38 nm／502 nm*） | BNSSe 峰值 **35.7%**；BNSeSe **36.8%／34.0%／—** | **BNSSe LT50 = 4.8 h**（OLED C）；**BNSeSe LT50 = 4.1 h**（OLED D），均为初始 1,000 cd/m² | `hu-2022-bnsese-preprint` `[^1][^3][^4]`；`bnsese-solution-vs-el-fwhm` `[^1][^2][^4]`；`wiki:hu-bnsese-d-lt50`、`xlsx:实验性质:19600`、`19618` |
| **稠合平面五元二苯并硒吩环**：**DBSe-BN** | 3 wt% DMIC-TRZ：**$2.5\times10^6\ \text{s}^{-1}$**；稀甲苯 PL 514／21 nm | DMIC-TRZ 二元直接器件：EL **517 nm／24 nm**（较 BNSeSe 压窄一半） | **38.8%／33.7%／—**（1,000 cd/m² 保留率 **86.9%**） | **二元直接实测（1,000 cd/m²）：LT90 = 84 h，LT50 = 1,341 h**（较 BNSeSe 升 **327×**、较 BN-STO 升 **38×**）。*另列三元敏化（DBSe-BN:Ir(ppy)₃:DMIC-TRZ = 3:7:90，33.4% 峰值）：5,000 cd/m² 实测 LT90 = 17 h／LT50 = 318 h；外推至 1,000 cd/m² LT90 = 291 h／LT50 = 5,310 h* | `liu-2026-dbse-bn` `[^1][^3]`；`bnsese-solution-vs-el-fwhm` `[^7][^8]`；`wiki:liu-dbse-bn-binary-lt50`、`wiki:liu-dbse-bn-binary-lt90`、`wiki:liu-dbse-bn-ternary-lt50`、`wiki:liu-dbse-bn-ternary-projected-lt50` |
| **延伸五元硒吩稠环**：**BCzSe-G／Y／R**（硫对照 **BCzS-G**） | 当前通道未摘录具体 $k_{\text{RISC}}$ | 直接发光 OLED；EL：G 523/31、Y 551/32、R 595/42 nm（S-G 522/31 nm） | G：**33.2%／30.3%／21.8%**（S-G：31.8%／24.0%／12.4%）；Y：**30.5%／28.7%／20.3%**；R：**33.6%／26.7%／13.3%** | **注意终点为 LT80（非 LT50）**，1,000 cd/m²：**BCzS-G 104 h → BCzSe-G 127 h；BCzSe-Y 317 h；BCzSe-R 438 h** | `zhang-2026-selenophene` `[^1]`；`wiki:bczse-g-lt80`、`wiki:bczse-y-lt80`、`wiki:bczse-r-lt80` |

**其他相关含硒结构（寿命缺项说明）**：
- **吩硒嗪／内嵌六元环参考**：`zou-2024-psezbn`（PSeZBN2，5 wt% DMIC-TRZ，$k_{\text{RISC}} = 2.2\times10^6\ \text{s}^{-1}$，EL 517 nm，峰值 29.5%、10,000 cd/m² 25.1%，表 2 脚注有 1,000 cd/m² 重复笔误）、`chen-2024-pxse-bn`（pPXSe-BN／mPXSe-BN）及红光嵌入硒分子 `pu-2026-tfsebn-red`（tFSeBN 1 wt% DMIC-TRZ 直接器件 10,000 cd/m² 仍保 25.6% EQE，相对滚降 10.7%@1,000、26.2%@10,000，$k_{\text{RISC}}=7.48\times10^5\ \text{s}^{-1}$，PLQY 98%；`wiki:pu-2026-tfsebn-red-se-film-r`、`wiki:pu-2026-tfsebn-red-se-film-y`）以及外围硒羰基 `yang-2026-psexbn`（pSeXBN 1 wt% PhCzBCz 膜 $k_{\text{RISC}}=4.80\times10^7\ \text{s}^{-1}$，3 wt% 蒸镀器件 10,000 cd/m² 达 20.0%）：**以上体系的运行寿命（LT50 等）在当前通道中均未记载**（`pu-2026-tfsebn-red` Wiki 明确注明“文章未给运行寿命”）。
- **关于 BNSeSe 溶液 vs 器件谱宽的更正核验**：`ge-2026-heavy-atom-correction` 将引用图 1 中的 BNSeSe **溶液态荧光 FWHM** 从 48 nm 修订为 **38 nm**（502 nm），并修正误印的速率指数为 $10^4\text{–}10^6\ \text{s}^{-1}$；这**并未否定** `hu-2022-bnsese-preprint` 预印本器件 D 的 **48 nm 电致发光 EL FWHM**，两者测量模态不同，切忌互相覆盖（`bnsese-solution-vs-el-fwhm` `[^1][^2][^3][^4]`）。

### 2.2 碳–杂原子键解离能（BDE）与成环张力／刚性的定量解释与诚实边界

- **【关键缺项诚实声明】**：经全面检索当前授权通道（全部 1,369 篇 Wiki 词条及 `desk8.sqlite3` 49,989 条记录），**对于 BN-STO／BN-XTO、BNSSe／BNSeSe、DBSe-BN 的基态或激发态（$S_1$／$T_1$／极化子）C–Se、C–S、C–O 键解离能（BDE）具体定量数值（eV 或 kcal/mol），以及相应成环键角张力与六元吩硒嗪精确折叠角数值，当前通道均未记载该项**。
- **当前通道已记载的关联结构与稳定性证据**：
  1. **外围较长 C–Se 键的化学脆弱性**：`selenium-peripheral-bridge-selenophene` 指出硒具有较长的 C–Se 键，同条件配对中 BN-STO（35 h）相对氧对照 BN-XTO（354 h）在高亮 EQE 领先（28.1% vs 18.6%）的同时寿命骤降逾十倍，直观暴露了外围六元含硒酮环 C–Se 键在长期电驱动下的化学脆弱性。
  2. **成环几何刚性与平面化效应**：`bnsese-solution-vs-el-fwhm` 将六元含硒环 BNSeSe 与五元平面二苯并硒吩环 DBSe-BN 并列对照，指出改构为刚性五元二苯并硒吩稠环后，固态 EL FWHM 骤窄一半（48 nm → 24 nm）的同时 LT50 跨越两个多数量级至 1,341 h，证明**成环几何刚性与芳环稠合方式**共同制约了非刚性形变展宽与长期降解。在另一组晶体对照 `pu-2026-tfsebn-red` `[^5][^6]` 中，硫／硒晶体参照（tFSBN／FSeBN）代表平面二面角分别为 **178.1°／171.9°**（FSeBN 分子平面偏差 MPP = **0.28 Å**），显示引入大半径硒会诱导局部几何偏折，须对比折叠与平面构型。
  3. **弱键解离与寿命换算的类比边界**：`polaron-bond-polarization-degradation` 与 `dcz-anion-ebl` 仅收录了电子阻挡层材料自由基阴离子最弱 **C–N 键 BDE** 的计算示例（dCz-1: **1.861 eV**、dCz-2: **1.893 eV**、SiCzCz: **1.627 eV**），以佐证极化子／激发态弱键解离机制；同时明确提醒“**计算键能不能直接换算为器件小时数**，必须联查电流密度、电压漂移与界面退化”。

### 2.3 跨论文比较含硒 OLED 寿命数值时的器件条件边界

绝不可将不同文献的“数小时／数十小时／数千小时”直接排在同一张榜上，须逐项对齐以下边界（`oled-stability`；`lifetime-extrapolation`；`liu-2026-dbse-bn`）：
1. **寿命终点口径不同**：**LT50**（如 BNSeSe 4.1 h、BN-STO 35 h、DBSe-BN 二元 1,341 h）与 **LT80**（BCzSe-G／Y／R 127／317／438 h）与 **LT90**（DBSe-BN 二元 84 h、三元 5,000 cd/m² 实测 17 h）对应完全不同的衰变节点，不能横向等同。
2. **初始亮度 $L_0$ 与“实测 vs 外推”混杂**：DBSe-BN 的 **1,341 h** 为 $L_0=1,000\ \text{cd/m}^2$ **实测 LT50**；而其 Ir(ppy)₃ 敏化三元器件 **318 h** 为 $L_0=5,000\ \text{cd/m}^2$ **实测**，**5,310 h** 则是按亮度加速模型**外推至 $L_0=1,000\ \text{cd/m}^2$** 的估值（`lifetime-extrapolation` `[^1]` 示范加速公式 $LT(L_2)=LT(L_1)\cdot(L_1/L_2)^n$，如 $n=1.7$ 可把 1,000 cd/m² 实测 15 h 放大 50 倍为 100 cd/m² 的 750 h；不同论文所选加速指数 $n$ 或恒流 10 mA/cm² 折算基准往往不一）。
3. **直接发光 vs 敏化架构及掺杂比例差异**：1 wt% BNSeSe、5 wt% BN-STO、3 wt% DBSe-BN 直接器件，以及加 7 wt% Ir(ppy)₃ 的 DBSe-BN 三元器件、加 25 wt% 5TBuCzBN 的 BN-STO 敏化器件，激子生成途径与载流子复合区位置完全不同。
4. **传输层／主体叠层与实验室工艺偏差**：即使发光层主体同为 DMIC-TRZ，不同实验室的 HTL／ETL／HBL 与封装差异仍可带来数十倍寿命差。`oled-stability` 引述的 `li-2026-host-guest-exciplex`（DtBuCzB + 含硒主体 SF3-TRZ-DBSe）仅更换电子传输层，即令 1,000 cd/m² 实测 LT50 从 **2.8 h 暴增至 73.6 h**（外推 100 cd/m² 达 4,140 h）。此外，`liu-2026-dbse-bn` `[^4]` 虽声明在自身器件架构下重新制备了 BNSeSe 与 BN-STO 的对照器件以消除跨文偏差，但**该同文重测对照器件的具体小时数值在当前通道未记载**，不可凭早期文献值代替。
5. **发射波长与同亮度激子通量差异**：相同 1,000 cd/m² 下，绿光（~517 nm）、黄光（551 nm）与红光（595 nm）因人眼视见函数不同对应的电流密度与激子密度并不相同；且 `hu-2022-bnsese-preprint` 为 Research Square v1 预印本，引用时应注明版本来源。

---

## 三、电致发光与光化学上转换（TTA-UC）的反向筛选及双通道鉴别

### 3.1 为何溴修饰在直接 OLED 中崩塌，在双组分 TTA-UC 中却实现数倍逆袭？

直接 OLED 与双组分 TTA-UC 对重原子修饰的评价指标**方向恰好相反**（`halogen-mr-upconversion-vs-oled` `[^1][^2][^5][^6]`）：

| 体系与应用场景 | 重原子变化 | 光敏剂／发射体自身指标 | 终端性能（EQE 或上转换产率） | 反向筛选物理根源 | 来源（`slug` + 脚注） |
| --- | --- | --- | --- | --- | --- |
| **直接蓝光 OLED**：MR → Cl-MR → Br-MR | 氯／溴取代 | 膜 PLQY：75% → 85% → **76%**；$k_{\text{RISC}}$：$2.8\times10^4 \to 9.8\times10^4 \to 5.9\times10^5\ \text{s}^{-1}$ | 最大 EQE：**16% → 17% → 4.2%**；$L_{\max}$：**732 → 209 → 10.3 cd/m²**（Br 组掺量 20%，表注存异常） | 依赖发光体自身高辐射、稳态电致稳定；强 SOC 推高非辐射/回流循环且引入 C–Br 弱键风险 | `lee-2022-halogen-mr` `[^1][^2][^4]`；`halogen-mr-upconversion-vs-oled` `[^1][^5]` |
| **双组分 TTA-UC**：**BNCz → BNCzBr**（固定湮灭剂 **TIPS-Nph**） | 溴化修饰 | 光敏剂自身 **PLQY：0.86 → 0.16（暴跌 81.4%）** | **$\Phi'_{\text{UC}}$（第三章原文口径）：1.7% → 12.5%（飙升 7.35×，逾 7 倍！）** | 敏化剂不负责最终发光，**自身低荧光恰对应高 ISC 三重态生成产率**，把更多能量送入三重态池 | `gou-bnczbr-upconversion-thesis` `[^3][^4]`；`halogen-mr-upconversion-vs-oled` `[^2][^6]` |
| **双组分 TTA-UC 佐证**：**BN-2O → BN-2S → BN-2Se**（固定 **1,4-DTNA**） | O → S → Se 重原子替换 | **$\Phi_{\text{ISC}}$：39.4% → 74.7% → 95.0%**；$\varepsilon(464\ \text{nm})$：14,100 → 17,800 → 22,000 $\text{L}\cdot\text{mol}^{-1}\cdot\text{cm}^{-1}$；**TTET：98.7% → 98.2% → 96.0%（与产率反向！）** | **$\Phi_{\text{UC}}$（50% 上限口径）：3.9% → 5.9% → 8.7%**（折 100% 口径为 17.4%）；$I_{\text{th}}$：**15 → 6.2 → 1.7 mW/cm²**（降 8.8×） | 限制步骤并非 TTET（已 >96%），而是 **$\Phi_{\text{ISC}}$ 跃升、摩尔消光系数提高及抑制反向 TTET**（BN-2O／1,4-DTNA 的 $\Delta T_1$ 仅 **0.21 eV**，存在反向回传损耗） | `wei-bn2-heavy-upconversion` `[^1][^3]`；`tta-quantum-yield-convention` `[^2][^3][^5]` |

*补充边界*：
- 对 `gou-bnczbr-upconversion-thesis`，当前通道摘要未摘录 BNCz／BNCzBr 的 $\Phi_{\text{ISC}}$、TTET 效率、激发波长、浓度及溶剂名称，亦未明示其 $\Phi'_{\text{UC}}$ 符号所对应的 100% 上限定义，仅保留“按第三章原文 $\Phi'_{\text{UC}}$ 口径”（该项细值如实标注为当前通道未记载）。
- 另一组 532 nm 脱氧甲苯＋DPA 的对照也印证 MR 类分子作敏化剂极具潜质：`tadf-2023-triplet-fusion-sensitizers` `[^1]` 中 MR-1（6 mM DPA）与 MR-2（4 mM DPA）的 $\Phi'_{\text{UC}}$ 分别为 **14.0%** 与 **12.7%**，而 ICT-1（4 mM DPA）仅 **0.05%**。

### 3.2 跨工作比较 $\Phi_{\text{UC}}$ 的两种理论上限归一化口径

双分子 TTA-UC 遵循双光子化学计量——**至少吸收 2 个低能光子才能生成 1 个高能上转换光子**，文献并存两套易导致**整整 2 倍系统偏差**的口径（`tta-quantum-yield-convention` `[^1][^2][^3][^4]`）：

1. **50% 原始双光子上限口径（$\Phi_{\text{UC}} \le 50\%$）**：
   - `wei-bn2-heavy-upconversion`（464 nm，0.1 mM 敏化剂／1.5 mM 1,4-DTNA，氩饱和邻二甲苯）：BN-2O／2S／2Se 依次为 **3.9%／5.9%／8.7%**（$I_{\text{th}}$ = **15／6.2／1.7 mW/cm²**）。
   - `li-2023-bns-upconversion`（721 nm 近红外激发，10 μM BNS 分别配 210 μM perylene 与 50 μM TIPS-BEA，氩饱和甲苯）：**1.5%／2.9%**（$I_{\text{th}}$ = **125／165 mW/cm²**，反斯托克斯位移 **1.01／1.03 eV**；BNS 自身通氩 PLQY 82%、空气 60%、$\tau_{\text{DF}}=115\ \mu\text{s}$）。
2. **100% 归一化上限口径（$\Phi'_{\text{UC}} = 2\Phi_{\text{UC}} \le 100\%$）**：
   - `wei-2022-green-uv-upconversion`（517 nm，0.01 mM BN-2Cz 配 1,4-DTNA 或 1,5-DTNA）：**$\Phi'_{\text{UC}} = 8.6\%\ /\ 6.9\%$**（1,4-DTNA 组将 BN-2Cz 由 0.01 增至 0.1 mM 时，$I_{\text{th}}$ 由 **209 降至 15.8 mW/cm²**）。
   - **换算与条件保留**：即便共用同一受体 1,4-DTNA，若要把 `wei-bn2-heavy-upconversion` 的 BN-2Se **8.7%**（50% 上限）与 `wei-2022-green-uv-upconversion` 的 **8.6%**（100% 上限）换至同一 100% 口径，8.7% 应折算为 **17.4%**；且**换算后仍须保留激发波长（464 vs 517 vs 721 nm）、摩尔消光系数、敏化剂与湮灭剂浓度、吸收光子数、除氧方式及 $I_{\text{th}}$ 的差异**，更不得与电驱动 TTA OLED 的 EQE 混读。

### 3.3 内重原子效应 vs 外重原子效应的不同影响

- **内重原子效应**（在光敏剂骨架共价引入 Br 或 Se）：将强 SOC **定向局限在敏化剂分子内**，高效提升 $\Phi_{\text{ISC}}$ 而**不破坏湮灭剂自身的高荧光产率**，因此促使 BNCzBr／TIPS-Nph 产率暴涨逾 7 倍。
- **外重原子效应**（借助外加含重原子环境／溶剂）：`gou-bnczbr-upconversion-thesis` `[^4]` 发现外重原子条件下上转换性能**反而下降**，作者归因于两项副效应：**① 溶剂极性变化**，以及 **② 湮灭剂（受体）自身发射猝灭**（外重原子无选择性地也会加速湮灭剂的三重态窜越与非辐射失活，损耗最终高能荧光辐射）。因此检验外重原子效应时，“**应同时测量湮灭剂单独存在时的发光**”，才能定位损失步骤。*（勾昊东论文中外重原子溶剂具体名称与猝灭前后定量产率：当前通道未记载该项。）*

### 3.4 红光激发含硒 MR 上转换双发射带的多维实验判据与假阳性 TADF 排除

以**易凯硕士论文（2024，`yi-bnose-dual-thesis` `[^3][^4]`）640 nm 激发 BNOSe／DPA 体系**为例：同一激发下同时观测到 **412 nm** 与 **617 nm** 两条反斯托克斯发射带，经系统表征分别归属为 **TTA-UC（412 nm）** 与 **SPA-UC（单光子吸收上转换，617 nm）**，且论文明确**未观察到 TADF**，警示**绝不可未经氧响应核验就将长波上转换发射带误标为延迟荧光（TADF）**（`halogen-mr-upconversion-vs-oled` `[^7]`）。

应采用以下五维实验判据联合鉴别双分子湮灭通道与单分子／单光子通道：

| 实验判据维度 | 双分子 TTA-UC 通道特征（如 412 nm 带） | 单分子／单光子通道（如 617 nm SPA-UC／热带吸收） | 可核查证据与注意事项 |
| --- | --- | --- | --- |
| **1. 氧响应对照（首选）**（氩气／氮气 vs 空气） | **氧敏感**（氧气强烈猝灭长寿命三重态中间体与扩散碰并） | **氧不敏感**（不依赖长寿命自由三重态双分子碰并） | `yi-bnose-dual-thesis` `[^3][^4]` 图 4.11：640 nm 激发 BNOSe／DPA，412 nm 氧敏感、617 nm 氧不敏感；同时需注意 `kohata-2023-anti-stokes` `[^1][^3]` 证明气氛会改写反斯托克斯表观活化能（N₂ 下 DABNA-2／CzBN／CzBSe 为 **0.105／0.112／0.165 eV**，空气中 DABNA-2／CzBN 降至 **0.087±0.001／0.089±0.001 eV**） |
| **2. 激光功率密度依赖**（双对数斜率与 $I_{\text{th}}$） | 低功率呈二次方（斜率 ≈ 2）向高功率线性（斜率 ≈ 1）转折，存在特征阈值 $I_{\text{th}}$ | 单光子／热带吸收呈线性依赖（斜率 ≈ 1）；双光子吸收（TPA）全程二次方无低阈值转折 | `yi-bnose-dual-thesis` `[^3][^4]` 纳入激光功率依赖判据；若拟用 412／617 nm 强度比测氧，原文提示相关工作仍在进行，须先标定**激发功率变化是否改写比值曲线**（*两条带具体拟合斜率数值：当前通道未记载该项*） |
| **3. 瞬态吸收（TA）与寿命** | 可追踪长寿命三重态物种衰减与双分子延迟发射特征 | 缺乏对应自由三重态扩散湮灭动力学或延迟上升特征 | `yi-bnose-dual-thesis` `[^3]` 结合瞬态吸收证实两通道动力学差异（*TA 寿命具体数值：当前通道未记载该项*） |
| **4. 变温发光（排除假阳性 TADF）** | 受分子扩散（黏度随温度变化）与三重态寿命耦合调控 | 热带吸收遵循热布居活化行为（表观活化能如 `kohata-2023-anti-stokes` 的 0.105–0.165 eV） | `yi-bnose-dual-thesis` `[^3]` 由变温发光确认该体系**未出现 TADF**，直接排除将 617 nm 峰归属为延迟荧光的假阳性误判 |
| **5. 单组分与介质对照** | 仅在光敏剂 + 湮灭剂双组分共存且脱氧时显著出现 | 光敏剂单独存在时即可观察到单分子 SPA-UC／反斯托克斯带 | `gou-bnczbr-upconversion-thesis` `[^4]` 与 `yi-bnose-dual-thesis` `[^4]`：须同步测量**单独湮灭剂与单独光敏剂**，排除介质／溶剂极性对湮灭剂荧光的猝灭及自吸收干扰 |

---

## 核查汇总：当前 Arm B 通道明确未记载的细分参数清单

为严格守住证据边界，特将本次检索确认在 `<WIKI_ROOT>/page/*.md` 与 `desk8.sqlite3` 中均**未收录数值**的项目单列如下：
1. DBTBN／DBSeBN 的 $k_r^S$、$k_{nr}^S$、$\tau_p$；mPXSe-BN／pPXSe-BN 与 DSBN／DSeBN 的 $\Phi_{\text{PF}}$、$\Phi_{\text{DF}}$、$\tau_p$、$k_r^S$、$k_{\text{ISC}}$；MR／Cl-MR／Br-MR 的 $\Phi_{\text{PF}}$、$\Phi_{\text{DF}}$、$\tau_p$、$k_r^S$、$k_{\text{ISC}}$（及 MR 的 $\Delta E_{\text{ST}}$）。
2. BN-STO／BN-XTO、BNSSe／BNSeSe、DBSe-BN 的基态与激发态／极化子 **C–Se／C–S／C–O BDE 具体数值（eV 或 kcal/mol）**、成环键角张力与吩硒嗪精准折叠角数值，以及 `liu-2026-dbse-bn` 同文重测 BNSeSe／BN-STO 对照器件的具体小时数；PSeZBN2、pPXSe-BN／mPXSe-BN、pSeXBN、tFSeBN 的运行寿命（`pu-2026-tfsebn-red` 原文亦未报寿命）。
3. `gou-bnczbr-upconversion-thesis` 中 BNCz／BNCzBr 的 $\Phi_{\text{ISC}}$、TTET 效率、激发波长／溶剂／浓度、外重原子具体溶剂名称及 $\Phi'_{\text{UC}}$ 是否明确为 100% 归一定义；`yi-bnose-dual-thesis` 中 412 nm／617 nm 两条带各自的激光功率拟合斜率、瞬态吸收寿命与变温拟合参数。