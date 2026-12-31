# 硼氮 MR-TADF 分子重原子修饰的动力学、化学稳定性与应用筛选

重原子修饰的效果需要从三个相互关联的层面评价。

- **激发态动力学层面**，SOC 增强可以同时加快 ISC 和 RISC。激子返回单重态后再次进入三重态的概率也可能增大，从而抵消部分 RISC 提速带来的有效寿命收益。
- **化学稳定性层面**，C–Se、C–Br 键的稳定性及其成环拓扑会影响长期电驱动条件下的分子降解。
- **应用层面**，直接 OLED 要求激子最终在发射体上高效率地辐射复合，而 TTA-UC 光敏剂要求尽可能高效地生成并向其他分子输送三重态激子。两种应用可以产生相反的材料排序。

以下数值采用 Wiki 定位后回查原始 PDF 的方式取证。页码均为 PDF 电子页码。

# 一、微观 \(k_{\mathrm{RISC}}\) 跃升与宏观延迟寿命、荧光产率的背离

## 1.1 同主体配对体系的定量证据

### （1）DBTBN → DBSeBN：RISC 提高 85.4 倍，延迟寿命仅缩短 2.48 倍

Chen 等于 2025 年报道了五元含硫、含硒杂环稠合的 MR-TADF 分子。在相同的 **3 wt% p-PhBCzPh 掺杂薄膜**中，测量与反推结果如下。

| 参数 | DBTBN | DBSeBN |
|---|---:|---:|
| PL 峰位（nm） | 482 | 478 |
| FWHM（nm） | 23 | 23 |
| \(\Delta E_{\mathrm{ST}}\)（eV） | 0.13 | 0.13 |
| \(\tau_{\mathrm{PF}}\)（ns） | 3.5 | 0.7 |
| \(\tau_{\mathrm{DF}}\)（μs） | 20.8 | 8.4 |
| \(\Phi_{\mathrm{PF}}\) | 33% | 1% |
| \(\Phi_{\mathrm{DF}}\) | 61% | 89% |
| 总 PLQY | 94% | 90% |
| \(k_r^S\)（s⁻¹） | \(9.4\times10^7\) | \(1.3\times10^7\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(1.9\times10^8\) | \(1.34\times10^9\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(1.3\times10^5\) | \(1.11\times10^7\) |
| \(k_d\)（s⁻¹） | \(4.8\times10^4\) | \(1.19\times10^5\) |

由原表计算可得到：

- \(k_{\mathrm{RISC}}\) 增大 **85.38 倍**。
- \(k_{\mathrm{ISC}}\) 同时增大 **7.05 倍**。
- \(k_r^S\) 下降至原来的 **13.8%**。
- 延迟寿命仅缩短 **2.48 倍**。
- 延迟荧光占总荧光比例由 \(61/94=64.9\%\) 增至 \(89/90=98.9\%\)。

这说明 DBSeBN 的激子动力学高度依赖反复的自旋转换。虽然三重态返回单重态的速度极快，但每次回到单重态后，直接产生光子的概率显著降低。

**出处**：Wiki `chen-2025-dbsebn`、`risc-residence-bottleneck`；[chen-2025-dbsebn.pdf#page=4，Table 1、Fig. 3](<WIKI_ROOT>/raw/imports/papers/chen-2025-dbsebn.pdf#page=4)。

### （2）mPXSe-BN → pPXSe-BN：硒连接位置调控导致类似的循环动力学

这一组是相同含硒单元的连接位置异构体。在 **3 wt% pPhBCzPh 薄膜**中：

| 参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| \(\tau_{\mathrm{PF}}\)（ns） | 6.9 | 2.7 |
| \(\tau_{\mathrm{DF}}\)（μs） | 30.5 | 10.0 |
| \(\Phi_{\mathrm{PF}}\) | 77% | 17% |
| \(\Phi_{\mathrm{DF}}\) | 20% | 78% |
| PLQY | 97% | 95% |
| \(k_r^S\)（s⁻¹） | \(1.11\times10^8\) | \(6.19\times10^7\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(3.33\times10^7\) | \(3.09\times10^8\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(3.70\times10^4\) | \(5.62\times10^5\) |
| \(k_{nr}^T\)（s⁻¹） | \(4.25\times10^3\) | \(6.01\times10^3\) |
| RISC 拟合活化能（meV） | 134 | 151 |
| 计算的 \(S_1-T_4\) SOC（cm⁻¹） | 0.90 | 3.06 |

\(k_{\mathrm{RISC}}\) 增大 **15.19 倍**，\(k_{\mathrm{ISC}}\) 增大 **9.28 倍**，延迟寿命缩短 **3.05 倍**。

值得注意的是，pPXSe-BN 的 RISC 活化能甚至更高。计算显示其 \(S_1-T_4\) SOC 明显增强，说明高位三重态及硒原子轨道参与程度可以成为速率提升的重要来源。

**出处**：Wiki `chen-2024-pxse-bn`、`risc-residence-bottleneck`；[chen-2024-pxse-bn.pdf#page=5，Table 1](<WIKI_ROOT>/raw/imports/papers/chen-2024-pxse-bn.pdf#page=5)。

### （3）DSBN → DSeBN：硒替换并非总会产生强烈的循环抵消

Jin 等的硫硒稠合体系提供另一组边界条件。在 **2 wt% mCP 薄膜**中：

| 参数 | DSBN | DSeBN |
|---|---:|---:|
| \(\tau_{\mathrm{PF}}\)（ns） | 1.59 | 0.74 |
| \(\tau_{\mathrm{DF}}\)（μs） | 1.36 | 0.52 |
| 总 PLQY | 93% | 95% |
| 延迟荧光量子产率 | 74% | 84% |
| \(k_r^S\)（s⁻¹） | \(1.19\times10^8\) | \(1.49\times10^8\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(4.18\times10^8\) | \(1.13\times10^9\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(1.03\times10^6\) | \(1.98\times10^6\) |
| \(\Delta E_{\mathrm{ST}}\)（eV） | 0.10 | 0.09 |

其中 \(\Delta E_{\mathrm{ST}}\) 来自 77 K、\(10^{-5}\) mol/L 稀甲苯光谱的起始位置，其他寿命和速率来自掺杂膜。

该组中 RISC 提速 **1.92 倍**，延迟寿命缩短 **2.62 倍**，且单重态辐射速率仍有提升。这表明循环抵消程度取决于具体骨架和全部竞争速率。

DSeBN 原文结论段另写 0.56 μs，本处采用 Table 1 与 Fig. 2 对应的 0.52 μs。

**出处**：Wiki `jin-2024-dsebn`；[jin-2024-dsebn.pdf#page=3，Table 1](<WIKI_ROOT>/raw/imports/papers/jin-2024-dsebn.pdf#page=3)。

## 1.2 S₁↔T₁ 循环逃逸模型

考虑以下简化的一阶激发态动力学网络。

```mermaid
flowchart LR
    T["T₁"] -->|kRISC| S["S₁"]
    S -->|kISC| T
    S -->|kr,S| P["S₀ + 光子"]
    S -->|knr,S| N["S₀ 非辐射损失"]
    T -->|knr,T| N
```

定义单重态总衰减速率

\[
K_S=k_r^S+k_{nr}^S+k_{\mathrm{ISC}}
\]

单重态返回三重态的分支概率为

\[
p_{\mathrm{ISC}}=\frac{k_{\mathrm{ISC}}}{K_S}
\]

每次 RISC 后离开自旋循环的总概率为

\[
p_{\mathrm{escape}}
=\frac{k_r^S+k_{nr}^S}{K_S}
=1-p_{\mathrm{ISC}}
\]

其中辐射逃逸概率为

\[
p_r=\frac{k_r^S}{K_S}
\]

在单重态快速达到准稳态的近似下，三重态布居的有效衰减速率为

\[
\boxed{
k_{\mathrm{eff}}
\simeq k_{nr}^T+k_{\mathrm{RISC}}p_{\mathrm{escape}}
}
\]

因此，

\[
\tau_{\mathrm{DF}}\simeq
\frac{1}{k_{nr}^T+k_{\mathrm{RISC}}p_{\mathrm{escape}}}
\]

微观 RISC 速率的倒数是一次 \(T\rightarrow S\) 转换的特征时间。延迟荧光寿命则反映激子经历多次转换后最终消失的时间尺度。

### 用实验配对数据计算逃逸概率

在暂时忽略单重态非辐射衰减的近似下，

\[
p_{\mathrm{escape}}\approx
\frac{k_r^S}{k_r^S+k_{\mathrm{ISC}}}
\]

| 分子 | 估算逃逸概率 | \(k_{\mathrm{RISC}}p_{\mathrm{escape}}\)（s⁻¹） |
|---|---:|---:|
| DBTBN | 33.1% | \(4.30\times10^4\) |
| DBSeBN | 0.96% | \(1.07\times10^5\) |
| mPXSe-BN | 76.9% | \(2.85\times10^4\) |
| pPXSe-BN | 16.7% | \(9.38\times10^4\) |

DBTBN→DBSeBN 的微观 RISC 提升 85.4 倍，但模型中有效辐射逃逸通量只提高约 **2.49 倍**。

mPXSe-BN→pPXSe-BN 则只提高约 **3.29 倍**。计入原表的 \(k_{nr}^T\) 后，得到约 \(3.27\times10^4\) 和 \(9.98\times10^4\) s⁻¹，与相应延迟衰减率处于一致范围。

这两组结果揭示了高 SOC 分子中的动力学权衡：提速 RISC 的同时，ISC 回流增强及辐射分支减弱会降低每次自旋循环的逃逸概率。

**数据出处**：Wiki `risc-residence-bottleneck`；`chen-2025-dbsebn.pdf#page=4` Table 1、`chen-2024-pxse-bn.pdf#page=5` Table 1。以上概率与乘积为根据原表重新计算的模型估计值。

## 1.3 可辨识性陷阱：为什么上述数值吻合不能作为独立的机制证明？

在常用的简化 TADF 参数反演方法中，有近似关系

\[
k_r^S=\frac{\Phi_{\mathrm{PF}}}{\tau_{\mathrm{PF}}}
\]

若忽略单重态非辐射衰减，则

\[
k_{\mathrm{ISC}}
\simeq\frac{1-\Phi_{\mathrm{PF}}}{\tau_{\mathrm{PF}}}
\]

某类同时使用延迟与瞬时荧光量子产率的表观 RISC 估算式为

\[
k_{\mathrm{RISC}}
\simeq
\frac{1}{\tau_{\mathrm{DF}}}
\frac{\Phi_{\mathrm{DF}}}
{\Phi_{\mathrm{PF}}(1-\Phi_{\mathrm{PF}})}
\]

若再将这些反推参数代回逃逸模型，就会得到

\[
k_{\mathrm{RISC}}p_r
\simeq
\frac{1}{\tau_{\mathrm{DF}}}
\frac{\Phi_{\mathrm{DF}}}{1-\Phi_{\mathrm{PF}}}
\]

当总 PLQY 接近 100% 时，

\[
\Phi_{\mathrm{DF}}\simeq 1-\Phi_{\mathrm{PF}}
\]

于是

\[
k_{\mathrm{RISC}}p_r\simeq\frac{1}{\tau_{\mathrm{DF}}}
\]

这种吻合在相当程度上源于参数反演公式本身的代数约束。多个表列速率共享同一套寿命与量子产率观测量。

因此，循环逃逸模型能够解释现象，但需要独立实验约束其物理真实性，例如结合绝对三重态布居标定的瞬态吸收、温度依赖 TRPL，以及包含高位三重态和非辐射通道的全局动力学拟合。

**出处**：Wiki `risc-residence-bottleneck` 的参数可辨识性专题；`chen-2025-dbsebn.pdf#page=4`、`chen-2024-pxse-bn.pdf#page=5`、`jin-2024-dsebn.pdf#page=3` 的量子产率与表观动力学参数。

---

## 1.4 溴取代：延迟寿命缩短，直接 OLED 性能却严重崩塌

Lee 与 Hong 对 MR、Cl-MR、Br-MR 进行了同主体实验，薄膜均为 **10 wt% DPEPO，厚度 50 nm**。

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 薄膜 \(\Delta E_{\mathrm{ST}}\)（eV） | 0.13 | 0.13 | 0.13 |
| \(\tau_{\mathrm{PF}}\)（ns） | 4.6 | 4.1 | 1.0 |
| \(\tau_{\mathrm{DF}}\)（μs） | 39 | 17 | 9.9 |
| \(\Phi_{\mathrm{PF}}\) | 70% | 51% | 13% |
| \(\Phi_{\mathrm{DF}}\) | 5% | 34% | 63% |
| 总 PLQY | 75% | 85% | 76% |
| \(k_r^S\)（s⁻¹） | \(1.5\times10^8\) | \(1.2\times10^8\) | \(1.3\times10^8\) |
| \(k_{\mathrm{IC}}\)（s⁻¹） | \(5.0\times10^7\) | \(2.2\times10^7\) | \(4.1\times10^7\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(1.6\times10^7\) | \(9.8\times10^7\) | \(8.3\times10^8\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(2.8\times10^4\) | \(9.8\times10^4\) | \(5.9\times10^5\) |
| 单重态 ISC 分支 | 7% | 40% | 83% |
| 单重态辐射分支 | 70% | 51% | 13% |
| 单重态内转换分支 | 23% | 9% | 4% |

原表给出的连续两次 ISC 分支乘积分别约为 0.55%、16%、69%。Br-MR 中激子反复进入自旋循环的趋势十分明显。

从 MR 到 Br-MR：

- RISC 提速约 **21.1 倍**。
- ISC 提速约 **51.9 倍**。
- 延迟寿命缩短约 **3.94 倍**。
- 总 PLQY 仅由 75% 变为 76%。

Br-MR 的迟发组分增加了 58 个百分点，主要补偿了瞬时荧光的损失。

**出处**：Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`；[lee-2022-halogen-mr.pdf#page=4，Tables 2–3](<WIKI_ROOT>/raw/imports/papers/lee-2022-halogen-mr.pdf#page=4)。

### OLED 性能及碳–卤素键稳定性

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 直接器件发射体浓度 | 10 wt% | 10 wt% | 20% |
| 最大 EQE | 16% | 17% | 4.2% |
| 最大亮度（cd/m²） | 732 | 209 | 10.3 |
| 启亮电压（V） | 4.0 | 4.2 | 5.0 |
| 位点 1 键解离能（eV） | 4.82 | 3.97 | 3.13 |
| 位点 2 键解离能（eV） | 4.82 | 3.93 | 3.07 |
| 位点 3 键解离能（eV） | 4.83 | 3.96 | 3.11 |

键解离能为作者基于优化结构均裂焓变计算的结果，分别对应 C–H、C–Cl、C–Br。

Br-MR 的 C–Br 键解离能最低，约为 3.1 eV，已接近其约 2.71 eV 的薄膜单重态能量尺度。作者据此提出，高电压下的高能激子积累可能促进 C–Br 键断裂。

与此同时，Br-MR 最大亮度相对 MR 降低约 **71 倍**，峰值 EQE 降低约 **3.81 倍**。这远超过薄膜 PLQY 的差异，说明需要考虑电驱动下的额外损失与化学降解。

该文 Br-MR 器件掺量与另外两组不同，Table 4 还统一标注在 100 cd/m² 测量 EL 峰位，超过 Br-MR 的最大亮度。以上保留原表数据及其条件限制。

**出处**：Wiki `lee-2022-halogen-mr`；[lee-2022-halogen-mr.pdf#page=5，Fig. 4 与键解离讨论](<WIKI_ROOT>/raw/imports/papers/lee-2022-halogen-mr.pdf#page=5)、`lee-2022-halogen-mr.pdf#page=6` Table 4。

# 二、含硒直接 OLED 的成环拓扑与运行寿命分化

## 2.1 外围六元硒杂蒽酮环：BN-STO 与 BN-XTO

Hu 等对外围硒杂蒽酮（BN-STO）与氧杂蒽酮（BN-XTO）进行了同主体、同浓度配对。

| 参数 | BN-XTO | BN-STO |
|---|---:|---:|
| 薄膜主体 | DMIC-TRZ | DMIC-TRZ |
| 掺杂浓度 | 5 wt% | 5 wt% |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(3.0\times10^4\) | \(1.2\times10^5\) |
| 直接 OLED 峰值 EQE | 37.3% | 40.1% |
| 100 cd/m² EQE | 34.1% | 39.0% |
| 1,000 cd/m² EQE | 18.6% | 28.1% |
| 最大亮度（cd/m²） | 87,077 | 93,313 |
| 实测 LT50（h） | 354 | 35 |
| 三重态键解离能 TBDE（eV） | 2.272、1.815 | 1.584、1.178 |

LT50 均以 **1,000 cd/m² 为初始亮度**，定义为亮度衰减至初始值 50% 所需时间。

在这一严格配对中，硒取代使高亮度 EQE 保留率由 49.9% 增至 70.1%，但器件寿命降低约 **10.1 倍**。计算的两处三重态键解离能分别下降 0.688 eV 和 0.637 eV。

由此可见，增强 SOC 能缓解三重态积累引起的效率滚降，较弱的 C–Se 键仍会使长期运行稳定性受损。

**出处**：Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；[hu-2023-bnsto.pdf#page=5，Table 2](<WIKI_ROOT>/raw/imports/papers/hu-2023-bnsto.pdf#page=5)、`hu-2023-bnsto.pdf#page=6`，三重态键解离能讨论。

## 2.2 母核内嵌折叠六元吩硒嗪环：BNSSe、BNSeSe 与位置异构体

Hu 等的 BN-STO 论文进一步引用了此前内嵌折叠吩硒嗪单元的器件结果，并在相同的计算研究中比较其键稳定性。

| 分子 | 硒单元拓扑 | C–Se TBDE（eV） | LT50（h） |
|---|---|---:|---:|
| BNSSe | 折叠六元含硒环 | 0.631、0.994 | 4.8 |
| BNSeSe | 折叠六元含硒环 | 0.619、0.983 | 4.1 |
| BN-STO | 外围平面硒杂蒽酮 | 1.584、1.178 | 35 |

外围 BN-STO 的 LT50 分别是前两种材料的 **7.3 倍和 8.5 倍**。折叠六元环的构象及激发后键稳定性差异与这种寿命分化相符。

BNSSe 和 BNSeSe 的寿命数据在本次取证中来自 Hu 论文的跨工作转引，原始器件的完整层结构及老化条件尚未逐项回查。

**出处**：Wiki `hu-2023-bnsto`、`hu-2022-bnsese-preprint`；`hu-2023-bnsto.pdf#page=6`，TBDE、LT50 及成环结构比较。

### PSeZBN1 与 PSeZBN2：位置异构导致寿命相差两个数量级

Zou 等报道的 PSeZBN1、PSeZBN2 进一步说明含硒单元的接入位置具有显著影响。

| 分子 | 实测 LT50，初始 1,000 cd/m² |
|---|---:|
| PSeZBN1 | 0.3 h |
| PSeZBN2 | 41.0 h |

寿命相差约 **137 倍**。

PSeZBN2 的 \(k_{\mathrm{RISC}}\) 达到 \(2.2\times10^6\) s⁻¹，其 **5 wt% DMIC-TRZ 直接发光器件**具有以下性能：

- EL 峰位 517 nm。
- 峰值 EQE 29.5%。
- 10,000 cd/m² 时 EQE 25.1%。
- 高亮度 EQE 保留率约 85.1%。

原文另有 25 wt% PSeZBN2 敏化 1 wt% DtCzB-DPTRZ 的器件，在 10,000 cd/m² 达到 21.0% EQE，属于另一种发光角色和器件结构。

PSeZBN1、PSeZBN2 的具体逐键解离能在本次回查中未完全提取，当前通道未能核实该项精确数值。

**出处**：Wiki `zou-2024-psezbn`；`zou-2024-psezbn.pdf#page=10` Table 1 及寿命正文、`zou-2024-psezbn.pdf#page=12` Table 2、`zou-2024-psezbn.pdf#page=13` Table 3。

## 2.3 稠合刚性五元二苯并硒吩环

五元硒吩稠合可以增强骨架刚性、限制构象弛豫，兼顾重原子 SOC 效应和窄带发光。

### DBTBN 与 DBSeBN 的直接器件

| 参数 | DBTBN | DBSeBN |
|---|---:|---:|
| 峰值 EQE | 31.6% | 31.3% |
| 1,000 cd/m² 时 EQE | 15.4% | 23.3% |
| 1,000 cd/m² EQE 保留率 | 48.7% | 74.4% |

两者均为 3 wt% 直接发光器件。结合前述 85.4 倍的 RISC 速率增益，可以观察到高亮度效率改善，但改善幅度受完整循环动力学制约。

**出处**：Wiki `chen-2025-dbsebn`；`chen-2025-dbsebn.pdf#page=4` Table 1、`chen-2025-dbsebn.pdf#page=6` Table 2。

### BCzSe-G、BCzSe-Y、BCzSe-R：五元硒吩稠合的长寿命直接发光器件

| 发射体 | EL 峰（nm） | FWHM（nm/eV） | 峰值 EQE | EQE@1,000 cd/m² | EQE@10,000 cd/m² | 实测 LT80（h） |
|---|---:|---:|---:|---:|---:|---:|
| BCzS-G | 522 | 31/0.14 | 31.8% | 24.0% | 12.4% | 104 |
| BCzSe-G | 523 | 31/0.14 | 33.2% | 30.3% | 21.8% | 127 |
| BCzSe-Y | 551 | 32/0.13 | 30.5% | 28.7% | 20.3% | 317 |
| BCzSe-R | 595 | 42/0.15 | 33.6% | 26.7% | 13.3% | 438 |

所有器件均属于非额外敏化的直接 TADF-OLED，寿命测试的初始亮度为 1,000 cd/m²。

绿光硫硒配对中，10,000 cd/m² 的效率滚降由 61.0% 降至 34.3%，LT80 从 104 h 提升至 127 h。该系列显示五元稠环硒拓扑能够同时实现较低滚降和数百小时的实测稳定工作。

**出处**：Wiki `zhang-2026-selenophene`；[zhang-2026-selenophene.pdf#page=7，Table 2、Fig. 4](<WIKI_ROOT>/raw/imports/papers/zhang-2026-selenophene.pdf#page=7)。

**关于题目所述上千小时 LT50**：目前已核实的 BCzSe 系列原表寿命终点为 LT80。本次回查尚未核实对应五元稠环体系达到上千小时的实测 LT50，以及相应的逐键基态或三重态 BDE 数值。因此不能将 127–438 h 的 LT80 改写成千小时级实测 LT50。

## 2.4 跨论文比较寿命的条件边界

上述结果已经建立了数小时、数十小时及数百小时的实际工作寿命分化。完整的跨论文寿命比较至少应统一以下条件。

| 比较维度 | 必须核对的条件 |
|---|---|
| 寿命终点 | LT50、LT80、LT95 |
| 初始亮度 | 例如 1,000 cd/m² 或 100 cd/m² |
| 测量方式 | 直接老化实测、加速老化、经验外推 |
| 发光角色 | 直接发光、TADF 敏化、磷光敏化 |
| 发光层 | 主体、混合比例、掺量、膜厚 |
| 发光颜色 | 相同亮度时不同波长对应的光子通量及激子生成率 |
| 化学稳定性指标 | 基态 BDE、三重态 TBDE、带电态键解离能 |
| 电驱动工况 | 电流密度、电压、载流子平衡及封装状态 |

尤其需要避免直接比较基态 BDE 与三重态 TBDE，以及将经验加速关系

\[
LT(L_0)\propto L_0^{-n}
\]

外推得到的寿命视作实际运行到该终点的测量值。

# 三、直接电致发光与 TTA-UC 的反向筛选及双通道鉴别

## 3.1 BNCz → BNCzBr：自身荧光降低，光化学上转换效率提高七倍

勾昊东 2024 年硕士论文给出了固定湮灭剂 TIPS-Nph 的溴化配对结果。

| 参数 | BNCz | BNCzBr |
|---|---:|---:|
| 光敏剂自身 PLQY | 86% | 16% |
| \(\Phi'_{\mathrm{UC}}\) | 1.7% | 12.5% |
| 阈值激发功率密度（mW/cm²） | 60.3 | 9.8 |

上转换测量条件为脱氧甲苯溶液、450 nm 激发，量子产率采用吖啶黄标准参考测量，理论上限归一至 100%。

作者还报道：

- BNCzBr 的 ISC 效率约 100%。
- 单线态氧生成量子产率 \(\Phi_\Delta=0.84\)。
- TIPS-Nph 的延迟发光寿命可达到 1.0 ms。

自身 PLQY 降低至母体的约 18.6%，上转换量子产率却提高 **7.35 倍**，阈值功率密度降低约 **6.15 倍**。

\(\Phi_\Delta\) 可作为三重态生成能力的实验表征，其具体数值还受到氧能量转移效率影响。

**出处**：Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`；`gou-bnczbr-upconversion-thesis.pdf#page=4` 摘要、[gou-bnczbr-upconversion-thesis.pdf#page=56，Fig. 3.10](<WIKI_ROOT>/raw/imports/papers/gou-bnczbr-upconversion-thesis.pdf#page=56)、`gou-bnczbr-upconversion-thesis.pdf#page=58` 第三章总结。

### 两种应用的激子利用目标

```mermaid
flowchart TD
    A["光敏剂/发射体 S₁"] -->|ISC| B["T₁"]
    B -->|直接 OLED：RISC| A
    A --> C["直接荧光"]
    B -->|TTA-UC：TTET| D["湮灭剂 T₁"]
    D --> E["两个湮灭剂三重态发生 TTA"]
    E --> F["湮灭剂 S₁"]
    F --> G["上转换荧光"]
```

在 TTA-UC 中，敏化剂三重态态能合适时，快速 ISC 可以提高向湮灭剂输送三重态的能力。同时，敏化剂自身的辐射与 RISC 会与 TTET 形成竞争。

可将主要分支写成

\[
\Phi_{\mathrm{TTET}}
\simeq
\frac{k_{\mathrm{ET}}[A]}
{k_{\mathrm{ET}}[A]+k_{\mathrm{RISC}}+k_{nr}^T+k_q[O_2]+\cdots}
\]

因此，TTA-UC 敏化剂筛选需要综合考虑吸光系数、ISC 效率、三重态寿命、能级匹配、TTET 以及湮灭剂自身的发光效率。

## 3.2 氧、硫、硒系列及量子产率归一化

Wiki `wei-bn2-heavy-upconversion` 记录了 Wei 等以 1,4-DTNA 为湮灭剂的系列结果。

| 参数 | BN-2O | BN-2S | BN-2Se |
|---|---:|---:|---:|
| ISC 效率 | 39.4% | 74.7% | 95.0% |
| TTET 效率 | 98.7% | 98.2% | 96.0% |
| \(\Phi_{\mathrm{UC}}\) | 3.9% | 5.9% | 8.7% |
| 阈值功率密度（mW/cm²） | 15 | 6.2 | 1.7 |

TTET 效率对应 1.5 mmol/L 湮灭剂浓度，量子产率采用理论上限 50% 的口径。

该系列中 TTET 效率略微下降，ISC 效率及最终上转换产率仍持续上升。这与敏化剂三重态生成能力改善的解释相符。

该组数值来自 Wiki 已核对的扫描件记录，本次尚未完成对应 PDF 表格图像的独立复核。

**出处**：Wiki `wei-bn2-heavy-upconversion` 脚注 1、3，原件锚点 `wei-bn2-heavy-upconversion.pdf#page=1`、`wei-bn2-heavy-upconversion.pdf#page=6` Fig. 4。

### 两种量子产率定义

TTA-UC 至少需要两个低能光子生成一个高能光子。

物理光子计数口径为

\[
\Phi_{\mathrm{UC}}
=
\frac{N_{\mathrm{UC}}}{N_{\mathrm{abs}}}
\le 50\%
\]

归一至 100% 理论上限的口径为

\[
\Phi'_{\mathrm{UC}}=2\Phi_{\mathrm{UC}}\le100\%
\]

统一口径后：

| 体系 | 50% 上限口径 | 100% 上限口径 |
|---|---:|---:|
| BNCz/TIPS-Nph | 0.85% | 1.7% |
| BNCzBr/TIPS-Nph | 6.25% | 12.5% |
| BN-2Se/1,4-DTNA | 8.7% | 17.4% |

右、左两列之间的换算仅为归一化处理。不同体系的激发波长、浓度、吸收及激发功率仍然影响实际比较。

**出处**：Wiki `tta-quantum-yield-convention`、`gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=4` 明确采用 100% 上限。

## 3.3 内重原子与外重原子效应的差异

BNCzBr 将溴引入敏化剂内部，能够直接增强其分子内 SOC。

外重原子溶剂则会改变敏化剂和湮灭剂共同所处的环境。勾昊东论文报道以下结果：

- 1,2,4-三氯苯和溴苯明显猝灭 TIPS-Nph 的荧光。
- 氯苯中 TIPS-Nph 荧光有所增强，但整个 BNCzBr/TIPS-Nph 上转换体系的归一化量子产率由甲苯中的 12.5% 降至 **8.9%**。
- 氯苯中 BNCzBr 的摩尔消光系数降至 \(1.81\times10^4\) L·mol⁻¹·cm⁻¹，\(\Phi_\Delta\) 降至 0.71。

作者将这种下降与溶剂极性变化及湮灭剂荧光猝灭联系起来。分子内重原子效应的收益不能直接外推至含重原子溶剂。

**出处**：Wiki `gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=56`、[gou-bnczbr-upconversion-thesis.pdf#page=57，Figs. 3.11–3.12](<WIKI_ROOT>/raw/imports/papers/gou-bnczbr-upconversion-thesis.pdf#page=57)、`gou-bnczbr-upconversion-thesis.pdf#page=58`。

---

## 3.4 BNOSe/DPA 的双上转换发射通道鉴别

易凯 2024 年硕士论文报道了含硒敏化剂 BNOSe 与 9,10-二苯基蒽（DPA）的双组分体系。

在脱氧 1,2-二甲苯中，浓度为

\[
[\mathrm{BNOSe}]=0.02\ \mathrm{mmol/L}
\]

\[
[\mathrm{DPA}]=0.9\ \mathrm{mmol/L}
\]

使用 **640 nm（1.94 eV）** 红光激发时，观测到 412 nm 和 617 nm 两条上转换发射带。

| 判据 | 412 nm 发射带 | 617 nm 发射带 |
|---|---|---|
| 发射光子能量 | 3.01 eV | 2.01 eV |
| 反斯托克斯能量 | 1.07 eV | 0.07 eV |
| 发射分子 | DPA | BNOSe |
| 光强双对数斜率 | 2.08 → 1.68 | 1.06 |
| 空气响应 | 完全猝灭 | 基本不变 |
| 主要机制 | TTA-UC | SPA-UC |

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=50` Fig. 4.6、`yi-bnose-dual-thesis.pdf#page=51` Fig. 4.7、`yi-bnose-dual-thesis.pdf#page=52`。

### 判据一：上转换强度对激发功率的依赖

TTA 通道的三重态动力学可表示为

\[
\frac{d[T]}{dt}=G-k_T[T]-2k_{\mathrm{TTA}}[T]^2
\]

在低激发功率、一级衰减主导时，

\[
I_{\mathrm{TTA}}\propto[T]^2\propto P^2
\]

当 TTA 消耗占主导时，

\[
I_{\mathrm{TTA}}\propto P
\]

实验中，412 nm 发射的双对数斜率由 2.08 降至 1.68，符合进入二次至一次依赖的过渡区域。由于 640 nm 处吸收较弱，实验激光功率范围不足以覆盖完整的一次区。

617 nm 发射在所测功率范围内斜率始终约 1.06，支持单光子吸收上转换机制。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=52`，Fig. 4.7(e–f) 的功率依赖讨论。

### 判据二：瞬态吸收证明真实的分子间三重态传递

使用 532 nm 激发的瞬态吸收实验中，BNOSe 表现出：

- 约 580 nm 的基态漂白。
- 380、460、650 nm 的三重态激发态吸收。
- 约 18 μs 的三重态衰减寿命。

加入 0.9 mmol/L DPA 后，BNOSe 三重态吸收迅速猝灭，同时出现归属于 DPA 三重态的 425、455 nm 新吸收带。

| 瞬态过程 | 实测时间 |
|---|---:|
| BNOSe 660 nm 吸收衰减 | 2.4 μs |
| DPA 455 nm 吸收增长 | 2.2 μs |
| DPA 三重态衰减 | 213 μs |

Stern–Volmer 分析给出的双分子三重态猝灭速率为

\[
k_q=4.9\times10^9\ \mathrm{M^{-1}s^{-1}}
\]

0.9 mmol/L DPA 条件下，论文报告的 TTET 效率为 85%。

敏化剂布居衰减与湮灭剂布居同步增长，构成 412 nm TTA 通道的重要独立实验依据。

**出处**：Wiki `yi-bnose-dual-thesis`；[yi-bnose-dual-thesis.pdf#page=51，瞬态吸收与 Stern–Volmer 分析](<WIKI_ROOT>/raw/imports/papers/yi-bnose-dual-thesis.pdf#page=51)。

### 判据三：SPA-UC 的振动态热布居与活化能

617 nm SPA-UC 可由基态热布居的高振动态吸收 640 nm 光子而产生。

在 190–300 K 的变温实验中，其发射强度随温度升高而增强。按照 Arrhenius 关系拟合：

\[
I_{\mathrm{SPA}}\propto
\exp\left(-\frac{E_a}{k_BT}\right)
\]

论文得到的活化能为

\[
E_a=0.06\ \mathrm{eV}
\]

与激发光子和 617 nm 发射光子的能量差

\[
2.01-1.94=0.07\ \mathrm{eV}
\]

接近。

该变温实验的 Fig. 4.10 标注 BNOSe 浓度为 0.02 mmol/L，溶剂为甲苯。光谱变温讨论采用空气条件，Arrhenius 活化能测定正文则标注 N₂ 饱和条件，应分别保留。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=53` Fig. 4.10。

### 判据四：氧响应提供双通道的选择性鉴别

在氩气保护条件下，两条上转换发射带均存在。切换至空气条件后：

- 412 nm TTA-UC 完全猝灭。
- 617 nm SPA-UC 强度基本保持。

前者依赖氧敏感的三重态布居，后者可经热布居振动态直接进入单重态产生荧光。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=53`、[yi-bnose-dual-thesis.pdf#page=54，Fig. 4.11](<WIKI_ROOT>/raw/imports/papers/yi-bnose-dual-thesis.pdf#page=54)。

### 判据五：排除将 617 nm SPA-UC 误认为 TADF

BNOSe 的自身光物理数据为：

| 参数 | 测量值 |
|---|---:|
| 吸收峰 | 594 nm（2.09 eV） |
| 摩尔消光系数 | \(5.2\times10^4\) M⁻¹·cm⁻¹ |
| 荧光峰 | 617 nm（2.01 eV） |
| 77 K 磷光峰 | 710 nm（1.75 eV） |
| 荧光与磷光峰能量差 | 0.26 eV |

在 0.01 mmol/L BNOSe、470 nm 激发的时间分辨 PL 测量中，即使在氩气气氛下也未观察到延迟荧光。

0.26 eV 的峰位能量差、延迟荧光缺失、氧不敏感、近一次功率关系以及 0.06 eV 热活化能共同支持 617 nm 的 SPA-UC 归属。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=49` Fig. 4.4、`yi-bnose-dual-thesis.pdf#page=50` Fig. 4.5、`yi-bnose-dual-thesis.pdf#page=53` Fig. 4.10。

# 四、综合结论

| 分子筛选目标 | 优先评价参数 | 典型实验结果 |
|---|---|---|
| 直接 MR-TADF OLED | 有效激子衰减速率、PLQY、辐射分支、高亮 EQE | DBSeBN 的 RISC 提高 85.4 倍，延迟寿命仅缩短 2.48 倍 |
| 长寿命直接 OLED | C–杂原子键稳定性、成环拓扑、激发态及带电态稳定性 | BN-STO 高亮效率改善，但 LT50 从氧对照的 354 h 降至 35 h |
| TTA-UC 光敏剂 | ISC 产率、有效三重态寿命、TTET、吸收及湮灭剂荧光 | BNCzBr 自身 PLQY 从 86% 降至 16%，上转换产率从 1.7% 增至 12.5% |
| 双机制上转换 | 功率依赖、瞬态吸收、变温、氧响应、TRPL | BNOSe/DPA 分别产生 412 nm TTA-UC 和 617 nm SPA-UC |

重原子增强自旋转换后，材料的最终性能取决于激子离开自旋循环的方式、分子结构承受长期激发的能力，以及应用是否需要将三重态能量转移至其他分子。单独最大化 \(k_{\mathrm{RISC}}\) 无法同时优化这些目标。

**取证完成度说明**：以上主要动力学表列数据、卤素键解离能、BN-STO 三重态键解离能，以及 BNOSe 双通道实验均已回查原始 PDF。五元硒吩稠合体系的千小时级实测 LT50、对应成环张力及逐键 BDE，以及 BN-2O/2S/2Se 扫描件的独立图表复核仍未完成，因此相关部分保留明确的证据边界。