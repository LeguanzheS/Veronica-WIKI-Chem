# 重原子修饰 MR-TADF 分子的动力学、化学稳定性与跨场景筛选

**核心结论：重原子能够同时加速正向 ISC 和反向 RISC，但器件真正受益的程度取决于激子逃离自旋循环的概率、逃逸后的辐射分支，以及分子承受长期激发的化学稳定性。** 当应用场景从直接 OLED 转向双组分 TTA-UC 时，激子的理想去向发生改变，因而同一种重原子效应可以产生相反的材料筛选结果。

以下采用 Arm C 取证方式，先通过 Wiki 专题和论文页定位，再回查原始 PDF。电子页码均从 PDF 第一页起算。表中倍数及百分比保留率为根据原表计算的结果。

---

# 一、为什么 \(k_{\mathrm{RISC}}\) 提升近百倍，延迟寿命却只缩短两三倍？

## 1.1 三组配对实验揭示的动力学背离

### 第一组：DBTBN → DBSeBN，RISC 提升 85 倍

Chen 等在相同的 **3 wt% p-PhBCzPh 掺杂薄膜**中比较了硫、硒类似物。这是非常有说服力的一组配对，因为两者的实验 \(\Delta E_{\mathrm{ST}}\) 均为 0.13 eV。

| 光物理参数 | DBTBN | DBSeBN |
|---|---:|---:|
| PL 峰位 | 482 nm | 478 nm |
| FWHM | 23 nm | 23 nm |
| \(\Delta E_{\mathrm{ST}}\) | 0.13 eV | 0.13 eV |
| \(\tau_{\mathrm{PF}}\) | 3.5 ns | 0.7 ns |
| \(\tau_{\mathrm{DF}}\) | 20.8 μs | 8.4 μs |
| \(\Phi_{\mathrm{PF}}\) | 33% | 1% |
| \(\Phi_{\mathrm{DF}}\) | 61% | 89% |
| 总 PLQY | 94% | 90% |
| \(k_r^S\) | \(9.4\times10^7\ \mathrm{s^{-1}}\) | \(1.3\times10^7\ \mathrm{s^{-1}}\) |
| \(k_{\mathrm{ISC}}\) | \(1.9\times10^8\ \mathrm{s^{-1}}\) | \(1.34\times10^9\ \mathrm{s^{-1}}\) |
| \(k_{\mathrm{RISC}}\) | \(1.3\times10^5\ \mathrm{s^{-1}}\) | \(1.11\times10^7\ \mathrm{s^{-1}}\) |

由原表可得：

- \(k_{\mathrm{RISC}}\) 提升 **85.38 倍**。
- \(k_{\mathrm{ISC}}\) 同时提升 **7.05 倍**。
- \(k_r^S\) 降低至原来的 13.8%。
- 延迟寿命仅缩短 **2.48 倍**。
- 总 PLQY 甚至下降了 4 个百分点。

因此，硒引起的显著变化是荧光输出路径从瞬时发光向延迟发光转移。尤其是 DBSeBN，首次进入单重态后直接产生光子的概率已非常低。

**出处**：Wiki `risc-residence-bottleneck`、`chen-2025-dbsebn` [^1]；原文 `chen-2025-dbsebn.pdf#page=4`，Fig. 3、Table 1。

### 第二组：mPXSe-BN → pPXSe-BN，RISC 提升 15 倍

这组是含硒基团连接位置异构对照，两者均在 **3 wt% pPhBCzPh 薄膜**中测量。

| 参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| \(\tau_{\mathrm{PF}}\) | 6.9 ns | 2.7 ns |
| \(\tau_{\mathrm{DF}}\) | 30.5 μs | 10.0 μs |
| \(\Phi_{\mathrm{PF}}\) | 77% | 17% |
| \(\Phi_{\mathrm{DF}}\) | 20% | 78% |
| PLQY | 97% | 95% |
| \(k_r^S\) | \(1.11\times10^8\) | \(6.19\times10^7\) |
| \(k_{\mathrm{ISC}}\) | \(3.33\times10^7\) | \(3.09\times10^8\) |
| \(k_{\mathrm{RISC}}\) | \(3.70\times10^4\) | \(5.62\times10^5\) |
| \(k_{\mathrm{nr}}^T\) | \(4.25\times10^3\) | \(6.01\times10^3\) |
| RISC 拟合活化能 | 134 meV | 151 meV |

速率单位均为 \(\mathrm{s^{-1}}\)。

这里 \(k_{\mathrm{RISC}}\) 提升 **15.19 倍**，而 \(k_{\mathrm{ISC}}\) 提升 9.28 倍，延迟寿命只缩短 **3.05 倍**。同时，高 RISC 一侧的拟合活化能反而较高，说明不能将速率改善全部归因于热激活能垒降低。

该组的活化能来自变温 Arrhenius 拟合，应与光谱测得的 \(\Delta E_{\mathrm{ST}}\) 分开记录。

**出处**：Wiki `chen-2024-pxse-bn` [^1]、`risc-residence-bottleneck`；原文 `chen-2024-pxse-bn.pdf#page=5`，Table 1 及变温动力学讨论。

### 第三组：BCzS-G → BCzSe-G，独立的硫硒稠环对照

Zhang 等进一步给出了 **3 wt% DMIC-TRZ 膜**和脱氧甲苯溶液两个环境中的数据。

| 薄膜参数 | BCzS-G | BCzSe-G |
|---|---:|---:|
| \(\Delta E_{\mathrm{ST}}\) | 0.17 eV | 0.17 eV |
| PLQY | 99% | 99% |
| \(\Phi_p/\Phi_d\) | 35% / 64% | 0.9% / 98% |
| \(\tau_p\) | 5.2 ns | 2.1 ns |
| \(\tau_d\) | 32 μs | 12 μs |
| \(k_r\) | \(5.0\times10^7\) | \(5.0\times10^6\) |
| \(k_{\mathrm{ISC}}\) | \(9.0\times10^7\) | \(4.9\times10^8\) |
| \(k_{\mathrm{RISC}}\) | \(1.2\times10^5\) | \(9.8\times10^6\) |

速率单位为 \(\mathrm{s^{-1}}\)。

薄膜中 RISC 提升 **81.67 倍**，延迟寿命仅缩短 **2.67 倍**，总 PLQY 完全持平。

在 \(10^{-5}\) M 脱氧甲苯中，二者 \(k_{\mathrm{RISC}}\) 分别为 \(8.0\times10^4\) 和 \(1.52\times10^7\ \mathrm{s^{-1}}\)，相差 190 倍，而 \(\tau_d\) 仅由 56 缩短到 19 μs。

需要特别注意，该论文明确采用针对超快 RISC 发射体的专门动力学模型，指出常规近似已不适用。因此，其速率不能无条件代入其他论文的简化反推公式。

**出处**：Wiki `zhang-2026-selenophene` [^1]、`selenium-peripheral-bridge-selenophene`；原文 `zhang-2026-selenophene.pdf#page=5`，Table 1；`#page=6`，动力学模型说明。

---

## 1.2 定量解释：单次 RISC 与整个激子的有效驻留时间

考虑一个最简的 \(S_1\leftrightarrow T_1\) 动力学模型。

令单重态总衰减速率为

\[
k_S=k_r^S+k_{\mathrm{nr}}^S+k_{\mathrm{ISC}}
\]

每次激子回到 \(S_1\) 后，有三个竞争分支：

\[
p_r=\frac{k_r^S}{k_S}
\]

\[
p_{\mathrm{nr}}=\frac{k_{\mathrm{nr}}^S}{k_S}
\]

\[
p_{\mathrm{ISC}}=\frac{k_{\mathrm{ISC}}}{k_S}
\]

因此，激子真正离开自旋循环的概率为

\[
\boxed{
p_{\mathrm{esc}}=1-p_{\mathrm{ISC}}
=\frac{k_r^S+k_{\mathrm{nr}}^S}{k_S}
}
\]

在单重态快速达到准稳态、低激发密度、忽略高阶激子湮灭时，

\[
\boxed{
\frac{1}{\tau_{\mathrm{DF}}}
\approx k_{\mathrm{loss}}^T+
k_{\mathrm{RISC}}p_{\mathrm{esc}}
}
\]

这意味着，决定延迟寿命的是每单位时间成功逃离循环的有效速率。即使 RISC 非常快，若返回 \(S_1\) 后绝大多数激子立即再次 ISC，仍然需要多次循环才能完成最终衰减。

此外，逃逸还包括非辐射损失，因此延迟寿命缩短也可能伴随 PLQY 降低。

**模型依据**：Wiki `risc-residence-bottleneck`，循环逃逸模型及其适用限制；配对原始数据见 `chen-2025-dbsebn.pdf#page=4`、`chen-2024-pxse-bn.pdf#page=5`、`lee-2022-halogen-mr.pdf#page=4`。

### 用配对数据说明抵消效应

若暂时忽略单重态非辐射衰减，用

\[
p_{\mathrm{esc}}\approx
\frac{k_r^S}{k_r^S+k_{\mathrm{ISC}}}
\]

进行数量级估算：

| 分子 | 估算逃逸概率 | \(k_{\mathrm{RISC}}p_{\mathrm{esc}}\)，s⁻¹ | 实测 \(1/\tau_d\)，s⁻¹ |
|---|---:|---:|---:|
| DBTBN | 33.10% | \(4.30\times10^4\) | \(4.81\times10^4\) |
| DBSeBN | 0.961% | \(1.07\times10^5\) | \(1.19\times10^5\) |
| mPXSe-BN | 76.92% | \(2.85\times10^4\) | \(3.28\times10^4\) |
| pPXSe-BN | 16.69% | \(9.38\times10^4\) | \(1.00\times10^5\) |

DBTBN → DBSeBN 的表观 RISC 提速约 85 倍，但上述近似逃逸概率下降约 34 倍，两项相乘后净改善约 2.48 倍。

对于 PXSe-BN 异构体，进一步加入原表的 \(k_{\mathrm{nr}}^T\)，得到：

\[
k_{\mathrm{eff,m}}\approx
2.85\times10^4+4.25\times10^3
=3.27\times10^4\ \mathrm{s^{-1}}
\]

\[
k_{\mathrm{eff,p}}\approx
9.38\times10^4+6.01\times10^3
=9.98\times10^4\ \mathrm{s^{-1}}
\]

分别对应约 30.6 和 10.0 μs。

上述结果展示了循环抵消模型的数值合理性，但其独立证明力度受到后文所述参数依赖的限制。

**出处**：Wiki `risc-residence-bottleneck`、`chen-2025-dbsebn`、`chen-2024-pxse-bn`；原文 `chen-2025-dbsebn.pdf#page=4`，Table 1；`chen-2024-pxse-bn.pdf#page=5`，Table 1。逃逸概率及有效速率为本文计算。

---

## 1.3 卤素原表直接展示了循环分支的变化

Lee 与 Hong 的 MR、Cl-MR、Br-MR 系列提供了更直接的证据。原文不仅给出速率，还列出了每次单重态衰减的辐射、内转换和 ISC 分支。

**测量条件为 10 wt% DPEPO 掺杂薄膜。**

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 薄膜 \(\Delta E_{\mathrm{ST}}\) | 0.13 eV | 0.13 eV | 0.13 eV |
| PLQY | 75% | 85% | 76% |
| \(\Phi_{\mathrm{PF}}\) | 70% | 51% | 13% |
| \(\Phi_{\mathrm{DF}}\) | 5% | 34% | 63% |
| \(\tau_{\mathrm{PF}}\) | 4.6 ns | 4.1 ns | 1.0 ns |
| \(\tau_{\mathrm{DF}}\) | 39 μs | 17 μs | 9.9 μs |
| \(k_r^S\)，s⁻¹ | \(1.5\times10^8\) | \(1.2\times10^8\) | \(1.3\times10^8\) |
| \(k_{\mathrm{IC}}\)，s⁻¹ | \(5.0\times10^7\) | \(2.2\times10^7\) | \(4.1\times10^7\) |
| \(k_{\mathrm{ISC}}\)，s⁻¹ | \(1.6\times10^7\) | \(9.8\times10^7\) | \(8.3\times10^8\) |
| \(k_{\mathrm{RISC}}\)，s⁻¹ | \(2.8\times10^4\) | \(9.8\times10^4\) | \(5.9\times10^5\) |

原表的分支概率更加关键：

| 单重态竞争过程 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 辐射 \(\Phi_r^S\) | 70% | 51% | 13% |
| 内转换 \(\Phi_{\mathrm{IC}}\) | 23% | 9% | 4% |
| 正向 ISC \(\Phi_{\mathrm{ISC}}\) | 7% | 40% | 83% |
| 逃逸概率 \(1-\Phi_{\mathrm{ISC}}\) | 93% | 60% | 17% |
| 原表 \(\Phi_{\mathrm{ISC}}^2\) | 0.55% | 16% | 69% |

**出处**：Wiki `lee-2022-halogen-mr` [^1][^2]、`halogen-mr-upconversion-vs-oled`；原文 `lee-2022-halogen-mr.pdf#page=4`，Tables 2–3；`#page=5`，分支概率讨论。

MR → Br-MR 的结果十分直观：

\[
\frac{k_{\mathrm{RISC,Br}}}{k_{\mathrm{RISC,MR}}}
=\frac{5.9\times10^5}{2.8\times10^4}
=21.07
\]

但每次回到单重态后的逃逸概率从 93% 降至 17%。于是

\[
21.07\times\frac{0.17}{0.93}=3.85
\]

与延迟寿命缩短倍数

\[
\frac{39}{9.9}=3.94
\]

相近。

另一项非常重要的检验是总荧光产率。若近似认为没有三重态损失，经过无限次自旋循环，最终辐射概率为几何级数：

\[
\Phi_{\mathrm{PL}}
\approx p_r(1+p_{\mathrm{ISC}}+p_{\mathrm{ISC}}^2+\cdots)
=\frac{p_r}{1-p_{\mathrm{ISC}}}
\]

于是：

- MR：\(0.70/0.93=75.3\%\)；
- Cl-MR：\(0.51/0.60=85.0\%\)；
- Br-MR：\(0.13/0.17=76.5\%\)。

这解释了为什么 Br-MR 虽然具有较短的 \(\tau_{\mathrm{DF}}\) 和较大的延迟荧光分量，总 PLQY 却基本回到未取代 MR 的水平。

特别值得注意的是，Br-MR 的 \(k_r^S\) 仍有 \(1.3\times10^8\ \mathrm{s^{-1}}\)。其瞬时荧光下降主要来自极快的正向 ISC 抢占单重态布居。

---

## 1.4 必须警惕的陷阱：参数代数依赖与动力学不可辨识性

上述计算与实测寿命如此接近，**不能因此宣称已经独立证明了循环抵消机制**。

许多 MR-TADF 论文采用类似的反推关系。在忽略单重态内转换等近似下，

\[
k_p=\frac{1}{\tau_p},\qquad
k_d=\frac{1}{\tau_d}
\]

\[
k_r^S=k_p\Phi_p
\]

\[
k_{\mathrm{ISC}}\approx k_p(1-\Phi_p)
\]

\[
k_{\mathrm{RISC}}\approx
\frac{k_pk_d\Phi_d}{k_{\mathrm{ISC}}\Phi_p}
\]

因而

\[
k_{\mathrm{RISC}}\approx
\frac{k_d\Phi_d}{(1-\Phi_p)\Phi_p}
\]

如果又用同一组数据计算

\[
p_{\mathrm{esc}}\approx\Phi_p
\]

那么

\[
k_{\mathrm{RISC}}p_{\mathrm{esc}}
\approx k_d\frac{\Phi_d}{1-\Phi_p}
\]

当 PLQY 接近 1 时，\(\Phi_d\approx1-\Phi_p\)，等式自然趋近 \(k_d\)。若 \(k_{\mathrm{nr}}^T\) 又由剩余项计算出来，甚至会出现严格的代数闭合。

这类闭合主要验证反推公式的内部一致性。尤其当 \(\Phi_p\) 只有 1% 左右，其测量误差和舍入误差会经分母显著放大，造成极大的表观 \(k_{\mathrm{RISC}}\) 差异。

上述反推形式可在勾昊东论文的动力学公式中直接核查。不同研究采用的公式和忽略项未必相同，不能假定所有论文均使用相同算法。

**出处**：Wiki `risc-residence-bottleneck` 中“反推参数的自我验证”部分、`gou-bnczbr-upconversion-thesis`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=54`，Table 3.4、式（3-2）至（3-3）；另见 `zhang-2026-selenophene.pdf#page=6` 的超快 RISC 模型限制。

要进行独立验证，建议采用变温时间分辨 PL、经布居标定的瞬态吸收、独立的三重态产率测量及多激发密度全局拟合，同时报告参数协方差和置信区间。

---

# 二、为什么重原子能改善高亮度滚降，却可能严重损害直接 OLED 的运行寿命？

## 2.1 先看溴代物：光物理改善未能转化为电致发光性能

Lee 等的直接器件结果如下。

| 器件参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 发光层掺杂量 | 10 wt% | 10 wt% | 20 wt% |
| \(V_{\mathrm{on}}\) | 4.0 V | 4.2 V | 5.0 V |
| EL 峰位 | 456 nm | 472 nm | 476 nm |
| EL FWHM | 30 nm | 30 nm | 39 nm |
| 最大 EQE | 16% | 17% | 4.2% |
| 最大亮度 | 732 cd/m² | 209 cd/m² | 10.3 cd/m² |
| BDE-1 | 4.82 eV | 3.97 eV | 3.13 eV |
| BDE-2 | 4.82 eV | 3.93 eV | 3.07 eV |
| BDE-3 | 4.83 eV | 3.96 eV | 3.11 eV |

**出处**：Wiki `lee-2022-halogen-mr` [^2][^4]、`halogen-mr-upconversion-vs-oled`；原文 `lee-2022-halogen-mr.pdf#page=5`，器件结构及 BDE 计算方法；`#page=6`，Table 4。

Br-MR 的最大亮度只有母体的约 1/71，最大 EQE 也下降约 74%。作者为改善其极低亮度，已将掺杂浓度提高至 20%。

这里出现了两个层面的损失：

1. **自旋循环损失**：正向 ISC 占据 83% 的单重态分支，总 PLQY 未能超过 Cl-MR。
2. **化学键稳定性损失**：计算均裂 BDE 从 C–H 的约 4.82 eV，降至 C–Cl 的约 3.95 eV，再降至 C–Br 的约 3.10 eV。Br-MR 薄膜的 \(S_1\) 为 2.71 eV，最低 C–Br BDE 仅高出约 0.36 eV。电驱动产生的高激发态及激子相互作用进一步增加断键风险。

BDE 分析支持弱键导致器件劣化的解释，但不能将单一 BDE 数值直接等同于器件实际断键速率。

**原表异常**：Table 4 的 EL 峰位脚注统一写为在 100 cd/m² 测定，但 Br-MR 最大亮度只有 10.3 cd/m²。这一内部矛盾应保留，不能宣称 Br-MR 实际达到了 100 cd/m²。该表也未提供可用于比较的 LT50，当前通道未记载该项。

---

## 2.2 含硒成环拓扑决定了截然不同的效率—寿命组合

以下优先比较直接发光器件，所有 LT50 均取初始亮度 \(L_0=1000\ \mathrm{cd/m^2}\) 的实测值。

| 成环拓扑 | 直接发射体 | EQEmax | EQE₁₀₀₀ | EQE₁₀₀₀₀ | 实测 LT50 |
|---|---|---:|---:|---:|---:|
| 折叠六元吩硒嗪 | BNSSe | 35.7% | 32.0% | 18.9% | 4.8 h |
| 折叠六元吩硒嗪 | BNSeSe | 36.8% | 34.0% | 21.9% | 4.1 h |
| 外围六元氧杂蒽酮对照 | BN-XTO | 37.3% | 18.6% | — | 354 h |
| 外围六元硒杂蒽酮 | BN-STO | 40.1% | 28.1% | — | 35 h |
| 平面稠合五元二苯并硒吩 | DBSe-BN | 38.8% | 33.7% | — | 1,341 h |

表中“—”表示当前所核原表没有列出该亮度档的明确数值。

**出处**：

- Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`；原文 `hu-2022-bnsese-preprint.pdf#page=4`、`#page=5`，Table 2，器件 C、D。
- Wiki `hu-2023-bnsto` [^1][^2]；原文 `hu-2023-bnsto.pdf#page=5`，Table 2；`#page=6`，运行寿命与 TBDE。
- Wiki `liu-2026-dbse-bn`；原文 `liu-2026-dbse-bn.pdf#page=5`、`#page=6` Fig. 4、`#page=7` Table 2。

### A. 外围六元硒杂蒽酮：BN-XTO → BN-STO

这是严格的氧硒直接配对，使用 **5 wt% DMIC-TRZ** 薄膜及相应直接器件。

| 参数 | BN-XTO | BN-STO |
|---|---:|---:|
| \(\Delta E_{\mathrm{ST}}\) | 0.08 eV | 0.13 eV |
| PLQY | 93% | 96% |
| \(\Phi_{\mathrm{TADF}}\) | 39% | 65% |
| \(\tau_{\mathrm{DF}}\) | 57.1 μs | 25.3 μs |
| \(k_r^S\) | \(7.6\times10^7\) | \(5.7\times10^7\) |
| \(k_{\mathrm{nr}}^S\) | \(5.7\times10^6\) | \(2.4\times10^6\) |
| \(k_{\mathrm{ISC}}\) | \(5.9\times10^7\) | \(1.25\times10^8\) |
| \(k_{\mathrm{RISC}}\) | \(3.0\times10^4\) | \(1.2\times10^5\) |
| EQE₁₀₀₀ / EQEmax | 49.9% | 70.1% |
| LT50 | 354 h | 35 h |

速率单位为 \(\mathrm{s^{-1}}\)。

这里的硒取代使能隙增大了 0.05 eV，RISC 仍加快 4 倍，高亮效率显著改善。然而，运行寿命缩短约 **10.1 倍**。

原文给出了特别重要的三重激发态键解离能计算：

| 分子 | 两个 C–杂原子键的 TBDE |
|---|---|
| BN-XTO，C–O | 2.272、1.815 eV |
| BN-STO，C–Se | 1.584、1.178 eV |

相应键的 TBDE 分别下降 0.688 和 0.637 eV。该对照说明，三重态驻留改善与三重态化学稳定性可以沿两个不同方向变化。

**出处**：Wiki `hu-2023-bnsto` [^1][^2][^4]、`selenium-peripheral-bridge-selenophene`；原文 `hu-2023-bnsto.pdf#page=4`，Table 1；`#page=5`，Table 2；`#page=6`，TBDE 及 Fig. S23、Table S10 的正文讨论。

### B. 内嵌折叠六元吩硒嗪：BNSSe、BNSeSe

Hu 等预印本中的 BNSSe 与 BNSeSe 在 **1 wt% DMIC-TRZ** 薄膜中，表观 RISC 分别达到 \(6.0\times10^5\) 和 \(2.0\times10^6\ \mathrm{s^{-1}}\)。

BNSeSe 直接绿光器件 D 表现尤其突出：

- EL 峰位 512 nm，FWHM 48 nm；
- 峰值 EQE 36.8%；
- 1,000、5,000、10,000 cd/m² 下分别为 34.0%、26.9%、21.9%；
- 1,000 cd/m² 下保留峰值效率的 92.4%；
- LT50 却只有 **4.1 h**。

后续 BN-STO 论文给出了同一讨论框架下的 TBDE：

| 分子 | C–Se 三重态键解离能 |
|---|---|
| BNSSe | 0.631、0.994 eV |
| BNSeSe | 0.619、0.983 eV |
| BN-STO | 1.584、1.178 eV |

折叠吩硒嗪体系中最弱键的 TBDE 甚至低于 0.65 eV。相较于相对平面的硒杂蒽酮结构，其构象与键的激发态稳定性更加不利。这与 BN-STO 的 LT50 分别达到 BNSSe、BNSeSe 的约 7.3 和 8.5 倍相吻合。

**出处**：Wiki `hu-2022-bnsese-preprint`、`hu-2023-bnsto`、`bnsese-solution-vs-el-fwhm`；原文 `hu-2022-bnsese-preprint.pdf#page=4`、`#page=5`，Table 2；`hu-2023-bnsto.pdf#page=6`，三组 TBDE 与寿命对比。

这里的 BNSeSe 数据采用本地 Research Square v1。其 48 nm 是器件 EL FWHM，不能用后续文献所述溶液谱宽直接覆盖。

### C. 同一吩硒嗪单元的位置异构也能造成巨大差异

Zou 等的 PSeZBN1 与 PSeZBN2 进一步说明，六元含硒环的性能还受到连接位置和电子态性质影响。

5 wt% DMIC-TRZ 直接器件的结果为：

| 参数 | PSeZBN1 | PSeZBN2 |
|---|---:|---:|
| EL 峰位 | 475 nm | 517 nm |
| 最大亮度 | 22,900 cd/m² | 159,300 cd/m² |
| EQEmax | 34.8% | 29.5% |
| EQE₁₀₀₀ | 22.8% | 29.0% |
| EQE₁₀₀₀₀ | 6.8% | 25.1% |

该论文另报告初始亮度 1,000 cd/m² 的 LT50 分别为 **0.3 h 和 41.0 h**，相差约 137 倍。PSeZBN2 的 \(k_{\mathrm{RISC}}\) 达 \(2.2\times10^6\ \mathrm{s^{-1}}\)。

这表明即使保留同类含硒单元，位置异构仍能显著改变高亮效率和寿命。二者发光颜色相差较大，不能将全部差异归于成环张力。

Table 2 的高亮效率采用列标题及器件正文的 25.1%@10,000 cd/m²。原表脚注存在亮度重复，讨论段另出现 25.4%，因此需要保留口径说明。

**出处**：Wiki `zou-2024-psezbn` [^1][^3]；原文 `zou-2024-psezbn.pdf#page=10`，Table 1 及 LT50 正文；`#page=12`，Table 2；`#page=13`，讨论。

### D. 稠合五元二苯并硒吩：DBSe-BN 实现上千小时 LT50

Liu 等将硒嵌入刚性、平面、芳香性的二苯并硒吩五元环，获得 DBSe-BN。

其主要参数为：

| 参数 | DBSe-BN |
|---|---:|
| 298 K、\(10^{-5}\) M 甲苯 PL | 514 nm |
| 溶液 FWHM | 21 nm |
| 溶液 \(\Delta E_{\mathrm{ST}}\) | 0.15 eV |
| 3 wt% DMIC-TRZ 膜 PLQY | 99% |
| \(\tau_p/\tau_d\) | 3.6 ns / 14.3 μs |
| \(k_r\) | \(2.8\times10^8\ \mathrm{s^{-1}}\) |
| \(k_{\mathrm{RISC}}\) | \(2.5\times10^6\ \mathrm{s^{-1}}\) |
| 直接器件 EL | 517 nm |
| EL FWHM | 24 nm / 111 meV |
| EQEmax / EQE₁₀₀ / EQE₁₀₀₀ | 38.8% / 37.4% / 33.7% |
| 实测 LT50，1,000 cd/m² | **1,341 h** |

论文对不同含硒结构单元给出了计算 C–Se BDE：

| 结构单元 | C–Se BDE，kJ/mol | 换算为 eV/键 |
|---|---:|---:|
| PSeZ | 126.4 | 1.31 |
| BSe | 169.1 | 1.75 |
| STO | 166.9 | 1.73 |
| DBSe | **277.9** | **2.88** |

DBSe 的 C–Se BDE 达到 PSeZ 的约 2.20 倍、STO 的约 1.67 倍。

作者提出的结构解释包括：

- 五元杂芳环形成刚性、平面共轭结构，提高 C–Se 键稳定性；
- 相对较大的 Se 原子接入五元环可能减小成环张力；
- 刚性骨架减少不利振动弛豫；
- 快速激子动力学降低激子湮灭及后续高激发态生成，减少化学解离机会。

这里的环张力降低是作者提出的结构解释。当前通道未记载独立的环张力能数值，不能将 BDE 差值直接当成环张力差值。

**出处**：Wiki `liu-2026-dbse-bn`、`bnsese-solution-vs-el-fwhm`；原文 `liu-2026-dbse-bn.pdf#page=2`，结构单元 BDE；`#page=3`，Fig. 1；`#page=5`，Table 1；`#page=6`，Figs. 3–4；`#page=7`，Table 2 及结构稳定性讨论。

---

## 2.3 跨论文比较寿命时必须守住的四个边界

### ① LT50、LT80、LT90 不能混排

例如 Zhang 等的非敏化 BCzSe-G 器件：

| 参数 | BCzS-G | BCzSe-G |
|---|---:|---:|
| EQEmax | 31.8% | 33.2% |
| EQE₁₀₀₀ | 24.0% | 30.3% |
| EQE₁₀₀₀₀ | 12.4% | 21.8% |
| 1,000 cd/m² 滚降 | 24.5% | 8.7% |
| 10,000 cd/m² 滚降 | 61.0% | 34.3% |
| LT80，初始 1,000 cd/m² | 104 h | 127 h |

该论文整个含硒系列报告的 LT80 为 127–438 h。这些数据不能直接与 DBSe-BN 的 1,341 h LT50 做寿命倍数比较。

**出处**：Wiki `zhang-2026-selenophene` [^1]；原文 `zhang-2026-selenophene.pdf#page=6`、`#page=7`，Table 2。

### ② 实测寿命必须与外推寿命分开

DBSe-BN 原文中还存在另一组数字：

| 器件 | 初始亮度 | 寿命 |
|---|---:|---:|
| 二元直接发光 | 1,000 cd/m² | 实测 LT50 = 1,341 h |
| Ir(ppy)₃ 三元敏化 | 5,000 cd/m² | 实测 LT90 = 17 h，LT50 = 318 h |
| Ir(ppy)₃ 三元敏化 | 1,000 cd/m² | 外推 LT50 = 5,310 h |

最后一个数值采用加速因子 \(n=1.75\)：

\[
318\times(5000/1000)^{1.75}\approx5316\ \mathrm{h}
\]

论文报告为 5,310 h。不能将其写成直接器件实测寿命。

**出处**：Wiki `liu-2026-dbse-bn`；原文 `liu-2026-dbse-bn.pdf#page=7`，Table 2、脚注 c 及外推说明。

### ③ 直接发光与敏化发光必须分列

例如 BN-STO 的 5 wt% 直接器件 EQEmax 为 40.1%，EQE₁₀₀₀ 为 28.1%。另一组 1 wt% BN-STO 加入 25 wt% 5TBuCzBN 后，EQE₁₀₀₀ 达 34.0%，属于敏化体系。

同理，BNSeSe 作为 25 wt% 敏化剂、BN3 作为 1 wt% 终端发射体的黄色器件 E，其 40.5% 峰值效率也不能归入 BNSeSe 直接绿光器件。

**出处**：Wiki `hu-2023-bnsto` [^4]、`hu-2022-bnsese-preprint`；原文 `hu-2023-bnsto.pdf#page=6`；`hu-2022-bnsese-preprint.pdf#page=5`，Table 2。

### ④ 两种键能定义不能直接拼成统一标尺

Hu 等给出的是具体发光分子的**三重激发态键解离能 TBDE**，Liu 等给出的是不同含硒结构单元的计算 BDE。即使统一换算成 eV，电子态、结构模型及计算基准仍有差别。

因此，可以根据同篇比较判断相对稳定性趋势，无法据此建立普适的“每提升 0.1 eV，寿命增加多少倍”的经验公式。

同样，在不同主体、掺杂浓度、器件堆栈、发光颜色及电流密度下，相同 cd/m² 也不保证具有相同的激子生成率。

---

# 三、为什么溴代在直接 OLED 中不利，却能使 TTA-UC 效率逆袭？

## 3.1 两种应用需要的激子去向不同

直接 OLED 希望激子最终在发射体自身完成辐射衰减。双组分 TTA-UC 则希望光敏剂吸光后尽快产生三重态，并转移到湮灭剂：

\[
S_{\mathrm{PS}}^*
\xrightarrow{\mathrm{ISC}}
T_{\mathrm{PS}}^*
\]

\[
T_{\mathrm{PS}}^*+A
\xrightarrow{\mathrm{TTET}}
\mathrm{PS}+T_A^*
\]

\[
T_A^*+T_A^*
\xrightarrow{\mathrm{TTA}}
S_A^*+A
\]

\[
S_A^*\rightarrow A+h\nu_{\mathrm{UC}}
\]

所以光敏剂自身的高荧光产率可能代表了一条与三重态生成竞争的路径。

若将各因素简化为效率乘积，在物理上限为 50% 的口径下，可写成

\[
\Phi_{\mathrm{UC}}\sim
\frac12\Phi_{\mathrm{ISC}}
\Phi_{\mathrm{TTET}}
\Phi_{\mathrm{TTA}}
f_S\Phi_{\mathrm{F,A}}
\]

其中 \(f_S\) 表示湮灭产生可发光单重态的有效分支。不同论文可能把该因子并入 \(\Phi_{\mathrm{TTA}}\)。

**出处**：Wiki `halogen-mr-upconversion-vs-oled`、`gou-bnczbr-upconversion-thesis`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=52` 至 `#page=56`。

---

## 3.2 BNCz → BNCzBr：自身 PLQY 暴跌，上转换产率提升 7.35 倍

勾昊东硕士论文给出了直接的溴代配对实验。采用脱氧甲苯，以 450 nm 激发，光敏剂浓度 \(10^{-5}\) M，配合湮灭剂 TIPS-Nph。

| 参数 | BNCz | BNCzBr |
|---|---:|---:|
| 摩尔消光系数，L·mol⁻¹·cm⁻¹ | \(1.87\times10^4\) | \(2.15\times10^4\) |
| \(S_1/T_1\)，eV | 2.57 / 2.43 | 2.61 / 2.45 |
| \(\Delta E_{\mathrm{ST}}\)，eV | 0.14 | 0.16 |
| PLQY | 0.86 | 0.16 |
| \(\Phi_p\) | 0.46 | 0.01 |
| \(\Phi_d\) | 0.40 | 0.15 |
| \(\tau_p\) | 6.3 ns | 1.0 ns |
| \(\tau_d\) | 43.1 μs | 48.2 μs |
| \(k_r\)，s⁻¹ | \(7.3\times10^7\) | \(7.0\times10^6\) |
| \(k_{\mathrm{ISC}}\)，s⁻¹ | \(8.6\times10^7\) | \(9.93\times10^8\) |
| \(k_{\mathrm{RISC}}\)，s⁻¹ | \(1.2\times10^5\) | \(8.2\times10^5\) |
| \(\Phi_{\mathrm{ISC}}\) | 0.54 | 0.99 |
| 单线态氧产率 \(\Phi_\Delta\) | 0.68 | 0.84 |
| \(\Phi'_{\mathrm{UC}}\)，100% 上限 | **1.7%** | **12.5%** |

**出处**：Wiki `gou-bnczbr-upconversion-thesis` [^3][^4]、`halogen-mr-upconversion-vs-oled`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=49`、`#page=50`、`#page=52`，光物理及 UC 汇总表；`#page=54`，Table 3.4；`#page=56`，Fig. 3.10；`#page=58`，第三章小结。

结果非常鲜明：

\[
\frac{12.5}{1.7}=7.35
\]

与此同时：

- 光敏剂自身 PLQY 下降约 81.4%；
- \(k_{\mathrm{ISC}}\) 提升约 11.55 倍；
- \(\Phi_{\mathrm{ISC}}\) 从 54% 升至 99%；
- \(k_r\) 下降约一个数量级；
- 光敏剂本身的延迟寿命还从 43.1 增至 48.2 μs。

最后一点再次说明，RISC 的增加无法直接预测延迟寿命。

### 能量转移的直接证据

TIPS-Nph 的 \(T_1\) 为 2.12 eV，低于 BNCz 与 BNCzBr 的 2.43、2.45 eV，因此二者均具备有利的三重态能量转移条件。

加入 TIPS-Nph 后：

- BNCz 和 BNCzBr 的延迟发光均被完全猝灭；
- TIPS-Nph 在 450 nm 本身无明显吸收，却在 373 nm 出现延迟发光；
- 以两种光敏剂分别敏化时，TIPS-Nph 的延迟寿命为 0.2 和 1.0 ms。

因此，溴代提高三重态供应，并使受体侧具备更有利的三重态积累和湮灭条件。

但 \(\Phi_{\mathrm{ISC}}\) 的增幅仅约 1.83 倍，无法单独解释 7.35 倍的上转换增强。还需要考虑吸收、TTET、受体三重态动力学及湮灭效率等共同作用。单线态氧产率也不能直接替代 \(\Phi_{\mathrm{ISC}}\)。

**出处**：Wiki `gou-bnczbr-upconversion-thesis`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=49`，三重态能级；`#page=53`，Fig. 3.7；`#page=56`，Fig. 3.10。

---

## 3.3 跨工作比较上转换量子产率，必须统一两种理论上限

TTA-UC 理想情况下，每吸收两个光子最多产生一个上转换光子。因此存在两套报告习惯。

| 口径 | 定义 | 理论上限 |
|---|---|---:|
| 实际光子数比 \(\Phi_{\mathrm{UC}}\) | \(N_{\mathrm{UC}}/N_{\mathrm{abs}}\) | 50% |
| 归一产率 \(\Phi'_{\mathrm{UC}}\) | \(2N_{\mathrm{UC}}/N_{\mathrm{abs}}\) | 100% |

换算关系为

\[
\boxed{\Phi'_{\mathrm{UC}}=2\Phi_{\mathrm{UC}}}
\]

例如：

| 光敏剂 / 湮灭剂 | 原文报告 | 统一至 50% 上限 | 统一至 100% 上限 |
|---|---:|---:|---:|
| BNCz / TIPS-Nph | 1.7%，100% 口径 | 0.85% | 1.7% |
| BNCzBr / TIPS-Nph | 12.5%，100% 口径 | 6.25% | 12.5% |
| BN-2Cz / 1,4-DTNA | 8.6%，100% 口径 | 4.30% | 8.6% |
| BN-2Cz / 1,5-DTNA | 6.9%，100% 口径 | 3.45% | 6.9% |
| BN-2O / 1,4-DTNA | 3.9%，50% 口径 | 3.9% | 7.8% |
| BN-2S / 1,4-DTNA | 5.9%，50% 口径 | 5.9% | 11.8% |
| BN-2Se / 1,4-DTNA | 8.7%，50% 口径 | 8.7% | **17.4%** |

其中 BN-2Cz 数据对应 517 nm 激发、0.01 mM 光敏剂。不同体系即使完成口径换算，仍需控制激发波长、光密度、受体浓度及激发功率。

**出处**：

- Wiki `gou-bnczbr-upconversion-thesis`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=4`，摘要明确上限归一至 100%；`#page=52`、`#page=56`。
- Wiki `wei-2022-green-uv-upconversion` [^1]；原文 `wei-2022-green-uv-upconversion.pdf#page=7`，明确 theoretical limit standardized to 100%。
- Wiki `wei-bn2-heavy-upconversion` [^1]；原文 `wei-bn2-heavy-upconversion.pdf#page=1`，扫描原页摘要明确最大值 50%。

魏亚雄等的 O/S/Se 系列还报告：

| 参数 | BN-2O | BN-2S | BN-2Se |
|---|---:|---:|---:|
| \(\Phi_{\mathrm{ISC}}\) | 39.4% | 74.7% | 95.0% |
| 物理上限 50% 的 \(\Phi_{\mathrm{UC}}\) | 3.9% | 5.9% | 8.7% |
| 阈值 \(I_{\mathrm{th}}\)，mW/cm² | 15 | 6.2 | 1.7 |

三者的三重态寿命均超过 10 μs。该组实验进一步支持高 ISC 效率作为光敏剂筛选指标，同时提醒应将弱光阈值和最高量子产率分别记录。

**出处**：Wiki `wei-bn2-heavy-upconversion` [^1]；原文 `wei-bn2-heavy-upconversion.pdf#page=1`，摘要。

---

## 3.4 内重原子效应与外重原子效应可能方向相反

BNCzBr 的溴共价接入光敏剂骨架，属于内重原子效应（iHAE），直接改变光敏剂的自旋动力学。

将体系溶于含重原子的溶剂所产生的外重原子效应（eHAE）则还会影响湮灭剂以及介质中的其他过程。

勾昊东论文发现：

- 1,2,4-三氯苯和溴苯对 TIPS-Nph 荧光产生显著猝灭。
- 氯苯中的 TIPS-Nph 荧光相较甲苯有所增强，但整个 BNCzBr/TIPS-Nph 体系的归一 UC 产率仍由 12.5% 降至 **8.9%**。
- 氯苯中 BNCzBr 的摩尔消光系数下降至 \(1.81\times10^4\ \mathrm{L\,mol^{-1}\,cm^{-1}}\)，\(\Phi_\Delta\) 下降至 0.71。

因此，外部含卤环境会同时改变溶剂极性、吸收、三重态生成及受体发光，不能预期它必然复制共价溴代的正增益。

**出处**：Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`；原文 `gou-bnczbr-upconversion-thesis.pdf#page=56`、`#page=57`，Figs. 3.11–3.12；`#page=58`，第三章小结。

---

# 四、640 nm 激发下同时出现两条上转换带，如何严格鉴别 TTA-UC、SPA-UC 与 TADF？

易凯硕士论文中的 **BNOSe/DPA** 是具有代表性的双通道体系。

在脱氧 1,2-二甲苯中以 640 nm 激发，观察到：

| 发射带 | 光子能量 | 相对激发光的能量增益 | 归属 |
|---|---:|---:|---|
| 412 nm | 3.01 eV | 1.07 eV | DPA 的 TTA-UC |
| 617 nm | 2.01 eV | 0.07 eV | BNOSe 的 SPA-UC |
| 激发光 640 nm | 1.94 eV | — | — |

这里必须同时说明波长和能量。两个峰相对激发光的波长差分别为 228 和 23 nm，能量差则为 1.07 和 0.07 eV，二者不存在简单的线性换算关系。

**出处**：Wiki `yi-bnose-dual-thesis` [^3][^4]、`halogen-mr-upconversion-vs-oled`；原文 `yi-bnose-dual-thesis.pdf#page=50`，Figs. 4.5–4.6。

## 4.1 第一道判据：氧气响应

在氩气条件下，412 nm 和 617 nm 两个发射带都存在。

切换到空气后：

- **412 nm 带完全猝灭**，符合氧气对三重态及三重态湮灭链条的猝灭。
- **617 nm 带几乎不变**，支持该通道不依赖可被氧气有效猝灭的长寿命三重态。

这种差异可以用于区分两条通道，但氧响应本身不足以单独完成机制归属。

**出处**：Wiki `yi-bnose-dual-thesis` [^4]；原文 `yi-bnose-dual-thesis.pdf#page=53`、`#page=54`，Fig. 4.11。

## 4.2 第二道判据：激发功率依赖

以 \([{\rm BNOSe}]=0.02\) mM、\([{\rm DPA}]=0.9\) mM，在 1,2-二甲苯中测定双对数斜率：

\[
I_{\mathrm{UC}}\propto I_{\mathrm{exc}}^n
\]

| 发射带 | 实测幂指数 | 物理含义 |
|---|---|---|
| 412 nm | 2.08 → 1.68 | 低功率近二次，逐渐向高功率线性过渡 |
| 617 nm | 1.06 | 整个测量范围近似一次 |

TTA 需要两个受体三重态相遇，因此低激发密度时呈近二次依赖。随着湮灭成为主要三重态消耗途径，理论上趋向一次。

原文明确指出，BNOSe 在 640 nm 处吸收较弱，激光器最大功率不足以到达完全线性的高功率区。因此只能报告 **2.08 → 1.68 的实测变化**，不能将理论极限 1 写成已测得的斜率。

617 nm 的 1.06 则支持单光子吸收机制。

**出处**：Wiki `yi-bnose-dual-thesis`；原文 `yi-bnose-dual-thesis.pdf#page=51`，Fig. 4.7e–f；`#page=52`，功率依赖讨论。

## 4.3 第三道判据：瞬态吸收直接追踪三重态能量转移

在 532 nm 脉冲激发的纳秒瞬态吸收实验中，使用：

\[
[{\rm BNOSe}]=0.01\ \mathrm{mM},\qquad
[{\rm DPA}]=0.9\ \mathrm{mM}
\]

原文观察到：

| 瞬态吸收证据 | 测量结果 |
|---|---|
| 单独 BNOSe 三重态寿命 | 约 18 μs |
| BNOSe 正吸收带 | 380、460、650 nm |
| 基态漂白 | 580 nm |
| 加入 DPA 后新正吸收带 | 425、455 nm |
| BNOSe 660 nm 衰减 | 2.4 μs |
| DPA 455 nm 上升 | 2.2 μs |
| Stern–Volmer 双分子猝灭常数 | \(4.9\times10^9\ \mathrm{M^{-1}s^{-1}}\) |
| 0.9 mM DPA 时 TTET 效率 | 85% |

BNOSe 的 \(T_1\) 为 1.75 eV，DPA 的 \(T_1\) 为 1.72–1.76 eV，能量接近。

供体三重态信号的衰减与受体三重态信号的上升具有相近时间常数，直接支持了

\[
{}^3\mathrm{BNOSe}^*+\mathrm{DPA}
\rightarrow
\mathrm{BNOSe}+{}^3\mathrm{DPA}^*
\]

这一步与氧敏感性、412 nm 发射光谱匹配、低功率二次依赖结合，构成对 TTA-UC 的较完整证据链。

注意瞬态吸收的泵浦波长为 **532 nm**，双带上转换实验的激发波长为 **640 nm**，两种测量条件必须分开记录。

**出处**：Wiki `yi-bnose-dual-thesis`；原文 `yi-bnose-dual-thesis.pdf#page=51`、`#page=52`，Figs. 4.7–4.9。

## 4.4 第四道判据：变温激活能验证 SPA 热振动吸收

617 nm 通道的关键机制是基态热振动能级上的单光子吸收：

\[
S_0(v=1)+h\nu_{640}
\rightarrow S_1
\rightarrow S_0+h\nu_{617}
\]

作者使用 0.02 mM BNOSe 甲苯溶液，在 190–300 K 范围内研究温度依赖，发现随温度升高，617 nm 上转换发光增强。

按 Arrhenius 关系：

\[
I\propto A\exp\left(-\frac{E_a}{k_BT}\right)
\]

拟合得到

\[
E_a=0.06\ \mathrm{eV}
\]

而 640 nm 激发光与 617 nm 发射之间的能量缺口约为

\[
\Delta E=2.01-1.94=0.07\ \mathrm{eV}
\]

两者非常接近，支持热布居基态振动能级提供反斯托克斯能量差。

原文关于气氛有一处需要保留的细节：温度依赖测量段写为空气条件，活化能拟合段写为 N₂ 饱和条件。引用时宜分别注明。

**出处**：Wiki `yi-bnose-dual-thesis`；原文 `yi-bnose-dual-thesis.pdf#page=52`、`#page=53`，Fig. 4.10。

## 4.5 第五道判据：排除假阳性 TADF

BNOSe 虽然属于含硒 MR 分子，但其在该溶液环境中的长波上转换不能直接归入 TADF。

原始证据包括：

1. 77 K 磷光峰位于 710 nm，对应 1.75 eV。
2. 荧光峰与磷光峰的能量差约 0.26 eV，热激活 RISC 较为困难。
3. 0.01 mM BNOSe、470 nm 激发的时间分辨 PL 在氩气条件下未观察到延迟荧光。
4. 617 nm 带对氧不敏感，功率指数为 1.06。
5. 热激活能 0.06 eV 接近单光子反斯托克斯缺口 0.07 eV，明显小于上述 0.26 eV 的峰间能量差。

因此，尽管 SPA-UC 与 TADF 都可能表现出升温增强，二者的热激活步骤不同。SPA-UC 利用基态热振动布居，TADF 则依赖三重态向单重态的回转。

**出处**：Wiki `yi-bnose-dual-thesis` [^3][^4]；原文 `yi-bnose-dual-thesis.pdf#page=50`，Fig. 4.5；`#page=52`、`#page=53`，Fig. 4.10；`#page=54`，Fig. 4.11。

### 双通道鉴别汇总

| 实验判据 | 412 nm TTA-UC | 617 nm SPA-UC |
|---|---|---|
| 最终发光体 | DPA | BNOSe |
| 光谱匹配 | DPA 荧光 | BNOSe 荧光 |
| 反斯托克斯能量增益 | 1.07 eV | 0.07 eV |
| 空气中表现 | 完全猝灭 | 几乎不变 |
| 功率指数 | 2.08 → 1.68 | 1.06 |
| 三重态证据 | TTET 85%，供受体瞬态信号联动 | 无需三重态回转 |
| 热激活特征 | 双分子三重态动力学 | \(E_a=0.06\) eV |
| 机制判断 | 双分子湮灭上转换 | 单光子热振动辅助上转换 |

进一步严格验证时，还可增加去除 DPA 的单组分对照、受体浓度系列、激光关断后的时间门控光谱及滤光片排杂散光实验。这些属于建议的补充判据，不作为该论文已经完成的全部实测项目。

---

# 五、综合结论：重原子 MR 分子的跨场景筛选准则

| 应用目标 | 优先筛选指标 | 容易导致误判的单一指标 |
|---|---|---|
| 直接 MR-TADF OLED | 总 PLQY、\(k_r^S\)、有效 \(\tau_{\mathrm{DF}}\)、高亮 EQE、键稳定性 | 最大 \(k_{\mathrm{RISC}}\) |
| 长寿命含硒 OLED | 刚性成环拓扑、C–Se BDE/TBDE、同亮度实测 LT50 | 仅凭峰值 EQE 或短寿命 |
| 双组分 TTA-UC 光敏剂 | 吸收、\(\Phi_{\mathrm{ISC}}\)、三重态寿命、TTET、阈值功率 | 光敏剂自身 PLQY |
| 双带上转换机制鉴别 | 氧响应、功率指数、瞬态吸收、变温活化能、时间分辨 PL | 仅凭反斯托克斯发射或升温增强 |

综合这些配对体系，可以得到三条具有实验依据的判断：

**第一，重原子提高了自旋交换速度，同时可能增加循环次数。** DBSeBN 的 85.38 倍 RISC 增强仅对应 2.48 倍延迟寿命改善，BCzSe-G 的 81.67 倍增强也仅对应 2.67 倍改善。应结合正反向速率和辐射分支评价。

**第二，运行稳定性需要独立的化学结构设计。** 折叠六元 BNSeSe 的 LT50 为 4.1 h，外围六元 BN-STO 为 35 h，刚性五元 DBSe-BN 达到 1,341 h。对应的键能及结构计算支持平面稠合、增强 C–Se 键稳定性的设计方向，但跨论文寿命差异不能全部归因于单一结构变量。

**第三，光敏剂和直接发射体具有不同的优化目标。** Br-MR 的直接 OLED 最大亮度只有 10.3 cd/m²，而另一套溴代配对 BNCzBr 在自身 PLQY 下降至 0.16 时，仍能将归一 TTA-UC 产率提高至 12.5%。这两组是不同分子骨架下的互补证据，不能误写为同一个分子在两种器件中的直接切换实验。真正可迁移的规律是根据最终激子去向选择重原子效应，并分别验证动力学、化学稳定性和发光机制。