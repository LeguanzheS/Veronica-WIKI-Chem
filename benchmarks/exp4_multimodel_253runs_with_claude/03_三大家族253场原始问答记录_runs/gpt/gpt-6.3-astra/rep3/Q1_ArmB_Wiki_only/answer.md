# 重原子修饰 MR-TADF 的动力学、化学稳定性与跨场景筛选

**核心结论是，重原子增强自旋轨道耦合（SOC）后，会同时改变正向 ISC、反向 RISC、单重态辐射竞争以及分子的化学稳定性。** 因此，单独以 \(k_{\mathrm{RISC}}\) 排序，既不能可靠预测延迟荧光寿命，也不能可靠预测 OLED 的效率、运行寿命或光化学上转换性能。

以下严格采用 Arm B 的 Wiki 词条及 `desk8.sqlite3` 只读记录。引用使用 **Wiki slug＋脚注号**或**结构化 record_id**。文中自行计算的倍率、分支概率与模型推导均单独说明。

---

# 一、为什么微观 \(k_{\mathrm{RISC}}\) 跃升，宏观延迟寿命却改善有限？

## 1.1 三组配对实验证明，RISC 提速倍数与延迟寿命缩短倍数并不相等

### 第一组：DBTBN → DBSeBN，硫替换为硒

这是最能说明问题的一组同主体、同浓度配对实验。

测量条件为 **3 wt% 发射体掺杂于 p-PhBCzPh 薄膜**。

| 光物理参数 | DBTBN | DBSeBN |
|---|---:|---:|
| PL 峰值 | 482 nm | 478 nm |
| FWHM | 23 nm | 23 nm |
| \(\Delta E_{\mathrm{ST}}\) | 0.13 eV | 0.13 eV |
| 瞬时寿命 \(\tau_{\mathrm{PF}}\) | 3.5 ns | 0.7 ns |
| 延迟寿命 \(\tau_{\mathrm{DF}}\) | 20.8 μs | 8.4 μs |
| 瞬时荧光产率 \(\Phi_{\mathrm{PF}}\) | 33% | 1% |
| 延迟荧光产率 \(\Phi_{\mathrm{DF}}\) | 61% | 89% |
| 总 PLQY | 94% | 90% |
| \(k_r^S\) | \(9.4\times10^7\) s⁻¹ | \(1.3\times10^7\) s⁻¹ |
| \(k_{\mathrm{ISC}}\) | \(1.9\times10^8\) s⁻¹ | \(1.34\times10^9\) s⁻¹ |
| \(k_{\mathrm{RISC}}\) | \(1.3\times10^5\) s⁻¹ | \(1.11\times10^7\) s⁻¹ |

出处：`chen-2025-dbsebn` [^1]；`risc-residence-bottleneck` [^2]；record_id `wiki:linked8-dbtbn-film-plqy`、`wiki:linked8-dbsebn-film-plqy` 的表格摘录。辐射速率的量级同时可由 \(\Phi_{\mathrm{PF}}/\tau_{\mathrm{PF}}\) 交叉检查，舍入后略有差异。

由此计算：

- \(k_{\mathrm{RISC}}\) 提升 **85.38 倍**；
- \(k_{\mathrm{ISC}}\) 同步提升 **7.05 倍**；
- \(k_r^S\) 降至原来的约 **13.8%**；
- \(\tau_{\mathrm{DF}}\) 仅缩短 **2.48 倍**；
- 总 PLQY 反而下降了 4 个百分点。

最值得注意的是，瞬时荧光损失了32个百分点，延迟荧光只补回28个百分点。硒取代极大改变了激子所经过的路径，但没有提高最终光子产额。

直接 OLED 的结果也体现了这种差异。

| 3 wt% 直接器件 | DBTBN | DBSeBN |
|---|---:|---:|
| 峰值 EQE | 31.6% | 31.3% |
| EQE@1,000 cd/m² | 15.4% | 23.3% |
| 高亮效率保留率 | 48.7% | 74.4% |

因此，这组硒取代的主要器件收益体现为高亮度滚降缓解，峰值 EQE 基本不变。这里采用论文词条记录的正文表格值，DBSeBN 的摘要另有31.6%的表述。

出处：`chen-2025-dbsebn` [^3][^4]；`risc-residence-bottleneck` [^2]。

---

### 第二组：mPXSe-BN → pPXSe-BN，改变含硒基团连接位置

这组实验控制了重原子种类，可以进一步说明**重原子连接位点和电子结构同样重要**。

测量条件为 **3 wt% pPhBCzPh 掺杂膜**。

| 参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| \(\tau_{\mathrm{PF}}\) | 6.9 ns | 2.7 ns |
| \(\tau_{\mathrm{DF}}\) | 30.5 μs | 10.0 μs |
| \(\Phi_{\mathrm{PF}}\) | 77% | 17% |
| \(\Phi_{\mathrm{DF}}\) | 20% | 78% |
| PLQY | 97% | 95% |
| \(k_r^S\) | \(1.11\times10^8\) s⁻¹ | \(6.19\times10^7\) s⁻¹ |
| \(k_{\mathrm{ISC}}\) | \(3.33\times10^7\) s⁻¹ | \(3.09\times10^8\) s⁻¹ |
| \(k_{\mathrm{RISC}}\) | \(3.70\times10^4\) s⁻¹ | \(5.62\times10^5\) s⁻¹ |

出处：`chen-2024-pxse-bn` [^1]；`risc-residence-bottleneck` [^3]；record_id `wiki:ct8-mpxse-bn-film-risc`、`wiki:ct8-ppxse-bn-film-risc`、`wiki:ct8-mpxse-bn-film-plqy`、`wiki:ct8-ppxse-bn-film-plqy`。

计算得到：

- \(k_{\mathrm{RISC}}\) 增加 **15.19 倍**；
- \(k_{\mathrm{ISC}}\) 增加 **9.28 倍**；
- 延迟寿命仅缩短 **3.05 倍**；
- PLQY 从97%微降至95%。

结构化汇编另记载两者的 \(\Delta E_{\mathrm{ST}}\) 为0.133、0.145 eV，但相应记录未独立标明测量环境，因此不将它们强行认作上述薄膜的同条件数据。

出处：record_id `xlsx:实验性质:1741`、`xlsx:实验性质:1972`。

其直接发光器件采用 **pPhBCzPh/PO-T2T = 1:1 混合主体、3 wt% 发射体**。

| 器件参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| 峰值 EQE | 33.1% | 31.7% |
| EQE@1,000 cd/m² | 22.2% | 26.7% |
| EQE@10,000 cd/m² | 13.5% | 18.8% |
| 10,000 cd/m² 效率保留率 | 40.8% | 59.3% |

另一个峰值37.1%的 pPXSe-BN 器件采用三元主体和1 wt%掺量，不能混入上述配对。

出处：`chen-2024-pxse-bn` [^1][^3]；`risc-residence-bottleneck` [^3]。

---

## 1.2 第三组：MR → Cl-MR → Br-MR，溴取代导致直接 OLED 严重失效

Lee 等的卤素系列提供了更强的反例。

光物理测试统一采用 **DPEPO 主体、10 wt% 掺杂膜**。

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| \(\Delta E_{\mathrm{ST}}\)，薄膜 | 0.13 eV | 0.13 eV | 0.13 eV |
| \(\Delta E_{\mathrm{ST}}\)，甲苯 | 0.14 eV | 0.14 eV | 0.14 eV |
| \(\tau_{\mathrm{DF}}\) | 39 μs | 17 μs | 9.9 μs |
| 总 PLQY | 75% | 85% | 76% |
| \(\Phi_{\mathrm{PF}}\) | 70% | 51% | 13% |
| \(\Phi_{\mathrm{DF}}\) | 5% | 34% | 63% |
| \(k_{\mathrm{RISC}}\) | \(2.8\times10^4\) s⁻¹ | \(9.8\times10^4\) s⁻¹ | \(5.9\times10^5\) s⁻¹ |

出处：`lee-2022-halogen-mr` [^1][^2]；record_id `wiki:early8-mr-film-pl`、`wiki:early8-cl-mr-film-plqy`、`wiki:early8-br-mr-film-plqy`、`wiki:early8-br-mr-film-risc`。

由 MR 到 Br-MR：

- \(k_{\mathrm{RISC}}\) 增大 **21.07 倍**；
- 延迟寿命缩短 **3.94 倍**；
- 瞬时产率下降57个百分点；
- 延迟产率增加58个百分点；
- 总 PLQY 仅从75%升至76%。

换言之，溴几乎只是把原本可以迅速发出的光子重新分配到延迟通道。

结构化表格摘录还给出 Cl-MR、Br-MR 的瞬时寿命分别为4.1、1.0 ns。据此独立计算：

\[
k_r^S\simeq\frac{\Phi_{\mathrm{PF}}}{\tau_{\mathrm{PF}}}
\]

分别约为 \(1.24\times10^8\) 和 \(1.30\times10^8\ \mathrm{s^{-1}}\)。两者辐射速率接近，但 Br-MR 的瞬时发光分支显著下降，说明其竞争消失通道大幅增强。

相应表格摘录中的 ISC 数字为9.8、83，结合寿命及分支关系与 \(9.8\times10^7\)、\(8.3\times10^8\ \mathrm{s^{-1}}\) 的量级相符。由于当前摘录没有完整保留该列表头，以上 ISC 倍率属于量纲交叉判断，不能当作独立核实的完整表头读数。

出处：record_id `wiki:early8-cl-mr-film-risc`、`wiki:early8-br-mr-film-risc`。

### 直接 OLED 的崩塌更为明显

| 器件参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 发射体掺量 | 10 wt% | 10 wt% | 20 wt% |
| EL 峰值 | 456 nm | 472 nm | 476 nm |
| 峰值 EQE | 16% | 17% | 4.2% |
| 最大亮度 | 732 cd/m² | 209 cd/m² | 10.3 cd/m² |

出处：`lee-2022-halogen-mr` [^4]；`halogen-mr-upconversion-vs-oled` [^1][^5]。

Br-MR 相对 MR 的峰值 EQE 下降 **73.75%**，最大亮度下降约 **98.6%**，后者相差约71倍。

这里必须保留两个实验边界：

1. Br-MR 器件改为20 wt%掺量，不能把全部器件差异归因于溴的本征 SOC。
2. 原表统一标注在100 cd/m²测量 EL 峰位，但 Br-MR 最大亮度只有10.3 cd/m²，存在明显表注异常。

出处：`lee-2022-halogen-mr` [^4]。

---

## 1.3 循环逃逸概率才是理解寿命的关键

考虑简化的 \(S_1\rightleftarrows T_1\) 动力学。

令

\[
K_S=k_r^S+k_{nr}^S+k_{\mathrm{ISC}}
\]

则单重态的三个竞争分支为

\[
p_r=\frac{k_r^S}{K_S},\qquad
p_{nr}=\frac{k_{nr}^S}{K_S},\qquad
p_{\mathrm{ISC}}=\frac{k_{\mathrm{ISC}}}{K_S}.
\]

从 \(T_1\) 经 RISC 返回 \(S_1\) 后，真正离开自旋循环的概率为

\[
\boxed{
p_{\mathrm{esc}}=
\frac{k_r^S+k_{nr}^S}
{k_r^S+k_{nr}^S+k_{\mathrm{ISC}}}
=1-p_{\mathrm{ISC}}
}
\]

当单重态弛豫远快于三重态演化，采用准稳态近似可得

\[
\boxed{
\frac{1}{\tau_{\mathrm{DF}}}
\simeq k_{\mathrm{loss}}^T+
k_{\mathrm{RISC}}p_{\mathrm{esc}}
}
\]

其中 \(k_{\mathrm{loss}}^T\) 包含三重态其他消失路径。

**每次 RISC 只意味着激子返回了单重态，随后仍可能经 ISC 再次进入三重态。** 如果正向 ISC 同样大幅增强，激子会经历更多次往返。

模型出处：`risc-residence-bottleneck` [^2][^3][^5]，其中的循环逃逸概率专题讨论。

### 用 DBTBN/DBSeBN 进行定量估算

暂忽略单重态非辐射损失，令

\[
p_{\mathrm{esc}}\approx
\frac{k_r^S}{k_r^S+k_{\mathrm{ISC}}}.
\]

| 自行计算的量 | DBTBN | DBSeBN |
|---|---:|---:|
| 单次辐射逃逸概率 | 33.10% | 0.961% |
| 再次进入三重态的概率 | 66.90% | 99.04% |
| 理想平均返回次数 \(1/p_{\mathrm{esc}}\) | 3.02 | 104.08 |
| \(k_{\mathrm{RISC}}p_{\mathrm{esc}}\) | \(4.30\times10^4\) s⁻¹ | \(1.07\times10^5\) s⁻¹ |
| 实际 \(1/\tau_{\mathrm{DF}}\) | \(4.81\times10^4\) s⁻¹ | \(1.19\times10^5\) s⁻¹ |

因此，分支模型估计的有效衰减速率提升为

\[
85.38\times\frac{0.00961}{0.3310}
\approx2.48.
\]

它与实验寿命比 \(20.8/8.4=2.48\) 高度一致。

这里的平均返回次数是忽略其他损失的几何分布模型结果，并非直接测量的分子循环次数。

数据出处：`risc-residence-bottleneck` [^2]；record_id `wiki:linked8-dbtbn-film-plqy`、`wiki:linked8-dbsebn-film-plqy`。

### mPXSe-BN/pPXSe-BN 同样体现循环抵消

采用相同近似：

\[
p_{\mathrm{esc},m}\approx
\frac{11.1}{11.1+3.33}=0.769
\]

\[
p_{\mathrm{esc},p}\approx
\frac{6.19}{6.19+30.9}=0.167.
\]

因此，

\[
15.19\times\frac{0.167}{0.769}
\approx3.30.
\]

实验延迟寿命比为3.05。两者趋势和量级接近，剩余差异可以受到三重态非辐射损失、参数舍入以及动力学近似的影响。

出处：`risc-residence-bottleneck` [^3]；record_id `wiki:ct8-mpxse-bn-film-risc`、`wiki:ct8-ppxse-bn-film-risc`。

---

## 1.4 必须警惕参数代数依赖造成的“伪验证”

上述计算与实验吻合得非常好，但**这种吻合不能作为循环抵消机制已经获得独立实验证明的依据**。

原因在于，许多 MR-TADF 工作的 \(k_{\mathrm{ISC}}\)、\(k_{\mathrm{RISC}}\)、\(k_r^S\) 都由同一组寿命与量子产率反推。

例如，在常见的简化近似下：

\[
k_r^S=\frac{\Phi_{\mathrm{PF}}}{\tau_{\mathrm{PF}}},
\]

\[
k_{\mathrm{ISC}}\approx
\frac{1-\Phi_{\mathrm{PF}}}{\tau_{\mathrm{PF}}},
\]

\[
k_{\mathrm{RISC}}\approx
\frac{\Phi_{\mathrm{DF}}}
{\tau_{\mathrm{DF}}\Phi_{\mathrm{PF}}
(1-\Phi_{\mathrm{PF}})}.
\]

此时

\[
p_{\mathrm{esc}}\approx\Phi_{\mathrm{PF}},
\]

再代回便得到

\[
k_{\mathrm{RISC}}p_{\mathrm{esc}}
\approx
\frac{1}{\tau_{\mathrm{DF}}}
\frac{\Phi_{\mathrm{DF}}}{1-\Phi_{\mathrm{PF}}}.
\]

当总 PLQY 接近1时，

\[
\Phi_{\mathrm{DF}}\approx1-\Phi_{\mathrm{PF}},
\]

自然得到

\[
k_{\mathrm{RISC}}p_{\mathrm{esc}}
\approx \tau_{\mathrm{DF}}^{-1}.
\]

这说明，即使重算结果完美重现寿命，也可能仅仅重现了反演公式本身。上述公式用于展示一种常见近似下的代数依赖，不假定所有论文使用完全相同的反演方法。

出处：`risc-residence-bottleneck` [^2][^3][^4][^5]。

要真正解决可辨识性问题，应当引入独立观测：

- 温度依赖时间分辨光致发光（TRPL）；
- 具有激发态种群标定的瞬态吸收（TA）；
- 对单重态与三重态交换进行全局动力学拟合；
- 报告参数相关性、置信区间及替代模型；
- 在同一骨架内开展 S/Se 与连接位点的二维配对对照。

这些措施才能区分真实的循环回流、非辐射损失、高位三重态参与和反演近似造成的表观趋势。

出处：`risc-residence-bottleneck` [^2]–[^5]及该词条的实验验证建议。

---

# 二、含硒成环拓扑如何造成数小时至上千小时的 OLED 寿命分化？

## 2.1 三类结构的直接器件对照

以下尽量统一在初始亮度 \(L_0=1,000\ \mathrm{cd/m^2}\) 的 LT50 口径下比较。

| 结构类型 | 发射体 | 薄膜 \(k_{\mathrm{RISC}}\)（s⁻¹） | 峰值 EQE | EQE@1,000 cd/m² | EQE@10,000 cd/m² | LT50 |
|---|---|---:|---:|---:|---:|---:|
| 外围氧杂蒽酮 | BN-XTO | \(3.0\times10^4\) | 37.3% | 18.6% | — | 354 h |
| 外围六元硒杂蒽酮 | BN-STO | \(1.2\times10^5\) | 40.1% | 28.1% | — | 35 h |
| 母核六元混合硫硒环 | BNSSe | \(6.0\times10^5\) | 35.7% | 32.0% | 18.9% | 4.8 h |
| 母核六元双硒环 | BNSeSe | \(2.0\times10^6\) | 36.8% | 34.0% | 21.9% | 4.1 h |
| 五元二苯并硒吩稠环 | DBSe-BN | \(2.5\times10^6\) | 38.8% | 33.7% | — | **1,341 h** |

“—”表示当前通道未记载该项，不能理解为零。

出处：

- `hu-2023-bnsto` [^1][^2]；record_id `wiki:hu-bnsto-xto-5-lt50`、`wiki:hu-bnsto-sto-5-lt50`。
- `hu-2022-bnsese-preprint` [^1][^3][^4]；record_id `xlsx:实验性质:19597`–`19600`、`xlsx:实验性质:19615`–`19618`。
- `liu-2026-dbse-bn` [^1][^3]；record_id `wiki:liu-dbse-bn-binary-lt50`。

注意，**DBSeBN 和 DBSe-BN 是不同化合物**。前者为第一节的478 nm材料，后者为这里的517 nm绿色直接器件材料。

---

## 2.2 外围六元硒杂蒽酮：高亮滚降改善，寿命降低约一个数量级

Hu 等的 BN-XTO/BN-STO 是比较干净的 O/Se 同浓度配对。

- 薄膜主体为 DMIC-TRZ；
- 发射体掺量均为5 wt%；
- 直接器件的 LT50 初始亮度均为1,000 cd/m²。

| 指标 | BN-XTO | BN-STO |
|---|---:|---:|
| \(k_{\mathrm{RISC}}\) | \(3.0\times10^4\) s⁻¹ | \(1.2\times10^5\) s⁻¹ |
| EL | 516 nm | 517 nm |
| EL FWHM | 34 nm | 34 nm |
| 峰值 EQE | 37.3% | 40.1% |
| EQE@1,000 cd/m² | 18.6% | 28.1% |
| EQE 保留率 | 49.9% | 70.1% |
| 实测 LT50 | 354 h | 35 h |

出处：`hu-2023-bnsto` [^1][^2]；`selenium-peripheral-bridge-selenophene` [^1][^5]；record_id `wiki:hu-bnsto-sto-5-lt50`、`wiki:hu-bnsto-xto-5-lt50`。

引入硒使 RISC 加快4倍，高亮 EQE 增加9.5个百分点，但寿命只有氧对照的9.89%，即缩短约10.1倍。

这组结果清晰体现了两种效应的竞争：

- 较快的三重态清空过程有利于降低高激子密度下的湮灭损失；
- 外围 C–Se 键的化学脆弱性可能增加长期电驱动下的不可逆降解。

Wiki 对该体系也明确指出含硒外围键的稳定性风险。不过，仅凭寿命差异尚不能独立证明具体断键路径。

出处：`selenium-peripheral-bridge-selenophene` [^1][^5]。

另一个 BN-STO 器件采用1 wt%终端发射体，并加入25 wt% 5TBuCzBN 敏化剂，其1,000 cd/m² EQE 为34.0%，峰值39.8%。它不能替代上述5 wt%直接器件的数据。

出处：`hu-2023-bnsto` [^4]。

---

## 2.3 母核内嵌折叠六元含硒环：极低滚降与极短运行寿命并存

Hu 等的 BNSSe、BNSeSe 系列尤其具有代表性。

薄膜条件为 **1 wt% DMIC-TRZ，惰性气氛**。

| 参数 | BNSSe | BNSeSe |
|---|---:|---:|
| \(\Delta E_{\mathrm{ST}}\) | 0.12 eV | 0.14 eV |
| \(\tau_{\mathrm{PF}}\) | 3.0 ns | 1.9 ns |
| \(\tau_{\mathrm{DF}}\) | 12.7 μs | 9.9 μs |
| 总 PLQY | 99% | 100% |
| 延迟荧光产率 | 86% | 95% |
| \(k_r^S\) | \(4.3\times10^7\) s⁻¹ | \(2.6\times10^7\) s⁻¹ |
| \(k_{\mathrm{ISC}}\) | \(2.9\times10^8\) s⁻¹ | \(4.9\times10^8\) s⁻¹ |
| \(k_{\mathrm{RISC}}\) | \(6.0\times10^5\) s⁻¹ | \(2.0\times10^6\) s⁻¹ |

出处：`hu-2022-bnsese-preprint` [^1]；record_id `xlsx:实验性质:19585`–`19596`、`xlsx:实验性质:19603`–`19614`。

这组数据再次体现循环抵消。RISC 加快3.33倍，但延迟寿命仅缩短1.28倍，同时单重态辐射速率下降、ISC 增强。

直接器件的结果如下：

| 器件 | 2PTz-BN | BNSSe，C | BNSeSe，D |
|---|---:|---:|---:|
| 峰值 EQE | 34.6% | 35.7% | 36.8% |
| EQE@1,000 cd/m² | 29.5% | 32.0% | 34.0% |
| EQE@10,000 cd/m² | 15.6% | 18.9% | 21.9% |
| LT50@初始1,000 cd/m² | 5.6 h | 4.8 h | 4.1 h |

出处：record_id `xlsx:实验性质:19579`–`19582`、`xlsx:实验性质:19597`–`19600`、`xlsx:实验性质:19615`–`19618`；`hu-2022-bnsese-preprint` [^3][^4]。

BNSeSe 的1,000 cd/m²效率保留率高达92.4%，在10,000 cd/m²仍保留59.5%，但是 LT50 仅4.1 h。

从结构化学角度，折叠六元含硒环中的较长 C–Se 键、非平面构型、激发态几何弛豫和可能的环张力释放，为不可逆断键提供了需要重点检验的路径。快速 RISC 可以减少三重态占据时间，却无法保证每一次激发循环都具有足够低的化学损坏概率。

这里采用 Wiki 收录的 Research Square v1 器件编号。BNSeSe 的 D 器件为1 wt%直接发射体，其 EL 为512 nm、FWHM 为48 nm。E 器件则使用25 wt% BNSeSe 敏化1 wt% BN3，不能把 E 的40.5%峰值 EQE 归给直接发光的 BNSeSe。

出处：`hu-2022-bnsese-preprint` [^3][^4]；`bnsese-solution-vs-el-fwhm` [^1][^4]。

---

## 2.4 平面五元二苯并硒吩稠环：DBSe-BN 实现上千小时寿命

Liu 等的 DBSe-BN 将硒嵌入二苯并硒吩五元稠环，提供了与前述六元环不同的结构路线。

| 测量项目 | DBSe-BN |
|---|---:|
| 298 K、\(10^{-5}\) M 稀甲苯 PL | 514 nm |
| 稀甲苯 PL FWHM | 21 nm |
| 3 wt% DMIC-TRZ 膜 \(k_{\mathrm{RISC}}\) | \(2.5\times10^6\) s⁻¹ |
| 直接 OLED EL | 517 nm |
| 直接 OLED EL FWHM | 24 nm |
| 峰值 EQE | 38.8% |
| EQE@100 cd/m² | 37.4% |
| EQE@1,000 cd/m² | 33.7% |
| 实测 LT90@初始1,000 cd/m² | 84 h |
| 实测 LT50@初始1,000 cd/m² | **1,341 h** |

出处：`liu-2026-dbse-bn` [^1][^3]；record_id `wiki:liu-dbse-bn-sol-peak`、`wiki:liu-dbse-bn-sol-width`、`wiki:liu-dbse-bn-binary-a`、`wiki:liu-dbse-bn-binary-b`、`wiki:liu-dbse-bn-binary-lt90`、`wiki:liu-dbse-bn-binary-lt50`。

以跨论文报告值计算：

- 相对 BNSeSe 的4.1 h，LT50 长约 **327倍**；
- 相对 BN-STO 的35 h，长约 **38.3倍**；
- 相对 BN-XTO 的354 h，长约 **3.79倍**。

尤其值得注意，DBSe-BN 和 BNSeSe 的 \(k_{\mathrm{RISC}}\) 分别为 \(2.5\times10^6\) 和 \(2.0\times10^6\ \mathrm{s^{-1}}\)，仅相差1.25倍，LT50 却相差两个数量级以上。

这支持一个重要的结构设计认识：五元稠环所提供的平面性、刚性和对局部构象变化的限制，有望降低激发态重排和开环降解风险，同时保留硒对 SOC 的促进作用。

不过，327倍是跨论文器件结果的比值，不能直接视为纯粹由五元环取代六元环产生的因果效应量。

出处：`liu-2026-dbse-bn` [^3][^4]；`bnsese-solution-vs-el-fwhm` [^7][^8]。

### 直接器件与敏化器件的寿命必须分开

| DBSe-BN 器件 | 初始亮度 | LT90 | LT50 | 数据性质 |
|---|---:|---:|---:|---|
| DMIC-TRZ 二元直接器件 | 1,000 cd/m² | 84 h | 1,341 h | 实测 |
| 加入 Ir(ppy)₃ 的三元敏化器件 | 5,000 cd/m² | 17 h | 318 h | 实测 |
| 同一敏化器件换算至低亮度 | 1,000 cd/m² | 291 h | 5,310 h | 外推 |

三元发光层为 DBSe-BN/Ir(ppy)₃/DMIC-TRZ = 3:7:90，EL 为518 nm/25 nm，峰值 EQE 为33.4%。

**5,310 h 既不能写成直接器件寿命，也不能写成初始1,000 cd/m²下的实测寿命。**

出处：`liu-2026-dbse-bn` [^3]；record_id `wiki:liu-dbse-bn-ternary-lt50`、`wiki:liu-dbse-bn-ternary-projected-lt50`、`wiki:liu-dbse-bn-ternary-projected-lt90`。

---

## 2.5 键解离能、环张力与寿命的关系

### 可以核查的定量键能证据

前述卤素体系的器件表同时记录了三种键解离能计算值。结构化摘录能够核查的部分如下，单位为 eV。

| 分子 | BDE-1 | BDE-2 | BDE-3 |
|---|---:|---:|---:|
| MR | 4.82 | 4.82 | 4.83 |
| Cl-MR | 3.97 | 3.93 | 3.96 |
| Br-MR | 3.13 | 当前通道未记载该项 | 当前通道未记载该项 |

出处：record_id `wiki:early8-mr-el`、`wiki:early8-cl-mr-eqe`、`wiki:early8-br-mr-eqe`；`lee-2022-halogen-mr` [^4]。

已显示的第一列从4.82降至3.13 eV，降低1.69 eV，说明重卤素取代伴随着显著的弱键风险。这与 Br-MR 直接器件最大亮度和效率恶化的方向一致。

由于当前记录中的表头脚注不完整，不能进一步把上述每一列强行指定为某个具体电荷态或激发态的键解离能。

### 含硒结构的证据边界

对于题目要求的 BN-XTO/BN-STO、BNSeSe、DBSe-BN 的具体 \(S_0\)、\(S_1\) 或 \(T_1\) 态 C–O、C–S、C–Se 键解离能，以及各自的定量环张力能，**当前通道未记载该项**。

因此，可以提出以下物理化学解释，但不能补造具体 BDE 数值：

1. 外围含硒六元酮环需要关注较弱 C–Se 键引发的降解。
2. 折叠六元含硒环需要关注激发态构型变化以及断键后的应变释放。
3. 平面五元稠环可通过结构刚化和稠合约束，降低大幅几何重排的可能性。
4. 不能仅由基态中性分子的 BDE 推断所有 OLED 降解过程，还需要比较激发态、自由基离子态及实际降解产物。

相应结构与寿命依据：`selenium-peripheral-bridge-selenophene` [^1][^5]；`liu-2026-dbse-bn` [^1][^3][^4]；`bnsese-solution-vs-el-fwhm` [^7][^8]。

### 另一个稠合硒吩系列的支持证据

Zhang 等的 BCzS-G/BCzSe-G 同文对照进一步显示，合理硒吩稠合可以同时改善高亮效率和运行稳定性。

| 直接 OLED | BCzS-G | BCzSe-G |
|---|---:|---:|
| EL | 522 nm | 523 nm |
| FWHM | 31 nm | 31 nm |
| 峰值 EQE | 31.8% | 33.2% |
| EQE@1,000 cd/m² | 24.0% | 30.3% |
| EQE@10,000 cd/m² | 12.4% | 21.8% |
| LT80@初始1,000 cd/m² | 104 h | 127 h |

出处：`zhang-2026-selenophene` [^1]；record_id `wiki:bczs-g-max`、`wiki:bczs-g-q10000`、`wiki:bczs-g-lt80`、`wiki:bczse-g-max`、`wiki:bczse-g-q10000`、`wiki:bczse-g-lt80`。

这里的终点是 **LT80**，即亮度衰减到初值的80%，不能与前面的 LT50 直接排序。

此外，跨论文还需要控制发光层厚度、主体、掺杂比例、载流子平衡、器件堆栈、驱动电流密度和光谱。即使初始亮度相同，不同颜色和出光效率也可能对应不同的激子生成密度。

出处：`oled-stability`；`risc-residence-bottleneck` [^2]–[^4]。

---

# 三、为什么 OLED 中表现恶劣的溴取代，在 TTA-UC 中反而表现优异？

## 3.1 两种应用需要优化不同的激发态分支

直接 OLED 希望电生成的激子最终在发射体上发生高概率的辐射跃迁：

\[
T_1\xrightarrow{\mathrm{RISC}}S_1
\xrightarrow{k_r^S}S_0+h\nu.
\]

如果返回 \(S_1\) 后再次 ISC 的概率过大，或者存在弱键断裂、极化子猝灭等损失，提高 RISC 就未必能提高器件效率。

双组分 TTA-UC 光敏剂的任务则是吸光并向湮灭剂输送三重态：

\[
{}^1S^*
\xrightarrow{\mathrm{ISC}}
{}^3S^*
\]

\[
{}^3S^*+A
\xrightarrow{\mathrm{TTET}}
S+{}^3A^*
\]

\[
{}^3A^*+{}^3A^*
\xrightarrow{\mathrm{TTA}}
{}^1A^*+A
\]

\[
{}^1A^*\rightarrow A+h\nu_{\mathrm{UC}}.
\]

其中 \(S\) 为敏化剂，\(A\) 为湮灭剂。

所以，在 TTA-UC 中，敏化剂自身的荧光可以成为与 ISC 竞争的损失通道。只要被抑制的荧光有效转化为能够传递的三重态，就可能提高整体上转换产率。

出处：`halogen-mr-upconversion-vs-oled` [^1][^2][^6]；`tta-quantum-yield-convention` [^1][^2][^3]。

---

## 3.2 BNCz → BNCzBr，自身荧光暴跌而上转换量子产率提高7.35倍

勾昊东的论文采用固定湮灭剂 **TIPS-Nph**，比较 BNCz 与 BNCzBr 两种光敏剂。

| 指标 | BNCz | BNCzBr |
|---|---:|---:|
| 光敏剂自身 PLQY | 0.86 | 0.16 |
| 相当于百分数 | 86% | 16% |
| 配对 TIPS-Nph 的 \(\Phi'_{\mathrm{UC}}\) | 1.7% | 12.5% |

出处：`gou-bnczbr-upconversion-thesis` [^3][^4]；`halogen-mr-upconversion-vs-oled` [^2][^6]。

换算可得：

\[
\frac{0.16}{0.86}=0.186,
\]

即自身 PLQY 相对下降81.4%。

但

\[
\frac{12.5}{1.7}=7.35,
\]

上转换产率却提高了7.35倍。

这与前述 Br-MR 在直接 OLED 中的结果形成鲜明的跨场景对照。

需要特别说明，Br-MR 与 BNCzBr 是不同骨架的化合物。这里证明的是应用筛选目标的反向性，不能表述为同一分子从 OLED 移入溶液后得到7.35倍提升。

此外，当前通道没有完整记载该组 BNCz/BNCzBr 的逐项 ISC 量子产率、三重态寿命及 TTET 速率，不能直接用 \(1-\mathrm{PLQY}\) 代替 \(\Phi_{\mathrm{ISC}}\)，因为缺失的荧光也可能经内转换等非辐射路径损失。

出处：`gou-bnczbr-upconversion-thesis` [^3][^4]。

---

## 3.3 O/S/Se 定量系列进一步证明关键在于三重态供给

Wei 等比较 BN-2O、BN-2S、BN-2Se，三者均与 **1,4-DTNA** 配对。

实验条件为：

- 464 nm 蓝光激发；
- 敏化剂浓度0.1 mmol/L；
- 受体浓度1.5 mmol/L；
- 氩气饱和邻二甲苯；
- 上转换量子产率采用50%理论上限口径。

| 参数 | BN-2O | BN-2S | BN-2Se |
|---|---:|---:|---:|
| \(\Phi_{\mathrm{ISC}}\) | 39.4% | 74.7% | 95.0% |
| TTET 效率 | 98.7% | 98.2% | 96.0% |
| 激发波长摩尔消光系数，L·mol⁻¹·cm⁻¹ | 14,100 | 17,800 | 22,000 |
| \(\Phi_{\mathrm{UC}}\)，50%上限 | 3.9% | 5.9% | 8.7% |
| \(\Phi'_{\mathrm{UC}}\)，100%上限换算 | 7.8% | 11.8% | 17.4% |
| 阈值功率密度 \(I_{\mathrm{th}}\) | 15 mW/cm² | 6.2 mW/cm² | 1.7 mW/cm² |

出处：`wei-bn2-heavy-upconversion` [^1][^3]；`tta-quantum-yield-convention` [^2][^3][^5]。

这组实验非常有说服力，因为 TTET 效率从98.7%略降至96.0%，最终 UC 产率却从3.9%提升到8.7%。

简单计算一次吸光产生并成功转移三重态的分支乘积：

\[
\Phi_{\mathrm{ISC}}\Phi_{\mathrm{TTET}}
\]

分别为：

- BN-2O：38.9%；
- BN-2S：73.4%；
- BN-2Se：91.2%。

硒体系因而提供了更多有效受体三重态，即使其单次 TTET 效率略低，整体表现仍可更好。

此外，BN-2O 与1,4-DTNA 的三重态能级差仅0.21 eV，存在反向 TTET 损耗风险。三个体系的吸收能力也不同，比较入射功率阈值时必须把消光系数考虑进去。

出处：`tta-quantum-yield-convention` [^2][^3][^5]。

---

## 3.4 跨论文必须统一50%和100%两种理论上限

TTA-UC 理想情况下需要两个低能吸收光子生成一个高能光子。

### 口径一：保留真实光子计量，理论上限50%

\[
\Phi_{\mathrm{UC}}
=
\frac{N_{\mathrm{UC,emitted}}}
{N_{\mathrm{exc,absorbed}}}
\leq 0.5.
\]

### 口径二：乘以2归一，理论上限100%

\[
\Phi'_{\mathrm{UC}}=2\Phi_{\mathrm{UC}}\leq1.
\]

两套数字可以相差整整两倍。

| 体系 | 原文报告 | 原文上限 | 换算至100%上限 |
|---|---:|---:|---:|
| BN-2Cz/1,4-DTNA，517 nm激发 | 8.6% | 100% | 8.6% |
| BN-2Se/1,4-DTNA，464 nm激发 | 8.7% | 50% | 17.4% |
| BNS/perylene，721 nm激发 | 1.5% | 50% | 3.0% |
| BNS/TIPS-BEA，721 nm激发 | 2.9% | 50% | 5.8% |

出处：`tta-quantum-yield-convention` [^1]–[^6]；`wei-bn2-heavy-upconversion` [^1][^3]。

BN-2Cz 的8.6%与 BN-2Se 的8.7%看似接近，统一口径后分别为8.6%和17.4%。但两者激发波长、吸收系数与实验条件不同，仍不能把倍率全部归于重原子。

BNCz/BNCzBr 的1.7%和12.5%保留其论文第三章 \(\Phi'_{\mathrm{UC}}\) 的原始记号。当前条目没有完整展示该论文的归一化公式，故跨论文换算前仍须保留这一口径限制。

出处：`gou-bnczbr-upconversion-thesis` [^4]。

---

## 3.5 内重原子与外重原子效应不能混为一谈

共价引入 Br 或 Se，可以直接改变敏化剂的电子结构和 ISC 分支。

外重原子条件则可能同时影响多个环节：

- 通过分子间作用改变 SOC；
- 改变介质极性和激发态能级；
- 改变扩散控制的 TTET、TTA；
- 猝灭湮灭剂自身的单重态荧光；
- 引入额外的三重态损失。

勾昊东论文的 Wiki 词条明确指出，外重原子条件下上转换性能下降与溶剂极性变化和湮灭剂发射猝灭有关。

因此，不能依据共价溴代获得成功，就推断使用含重原子的溶剂同样会增强 UC。

最低限度应增加湮灭剂单独存在时的 PLQY、寿命及光谱对照，并在相同吸收光子数和氧含量下比较整个体系。

出处：`gou-bnczbr-upconversion-thesis` [^4]；`halogen-mr-upconversion-vs-oled` [^6]。

---

# 四、640 nm 激发 BNOSe/DPA 时，怎样区分两条上转换发射带？

## 4.1 已有实验归属

易凯的论文研究了 **BNOSe/DPA 双组分体系**。

在640 nm激发条件下出现两条发射带。

| 发射峰 | 对应光子能量，计算值 | 氧响应 | 论文归属 |
|---|---:|---|---|
| 412 nm | 3.010 eV | 氧敏感 | TTA-UC |
| 617 nm | 2.010 eV | 氧不敏感 | SPA-UC |
| 激发光640 nm | 1.938 eV | — | 激发源 |

光子能量由 \(E\approx1240/\lambda\) 换算。

论文结合瞬态吸收、变温发光、激光功率依赖以及氩气/空气对照作出归属，并明确报告该体系未观察到 TADF。

出处：`yi-bnose-dual-thesis` [^3][^4]；`halogen-mr-upconversion-vs-oled` [^7]。

两条发射相对激发光的能量提升分别约为：

\[
\Delta E_{412}=3.010-1.938=1.072\ \mathrm{eV},
\]

\[
\Delta E_{617}=2.010-1.938=0.072\ \mathrm{eV}.
\]

617 nm只涉及较小的反斯托克斯能量差，适合进一步检验热辅助单光子吸收上转换；412 nm需要补充超过1 eV的能量，双光子累积过程更为合理。能量关系只能提供必要的物理约束，不能单独完成机制鉴别。

---

## 4.2 应采用多维、相互独立的实验判据

下表将 Wiki 已记录的实际结果与进一步严格鉴别所需的预期判据分开。当前通道没有给出完整的功率拟合斜率、各温度点强度、瞬态吸收特征峰及寿命数值，因此不将理论预期冒充实测结果。

| 判据 | 412 nm，TTA-UC | 617 nm，SPA-UC |
|---|---|---|
| 氩气/空气对照 | 实测氧敏感 | 实测氧不敏感 |
| 低功率激发依赖 | 预期接近二次 | 预期接近一次 |
| 高功率激发依赖 | 预期由二次趋向一次 | 通常保持单光子特征 |
| 湮灭剂浓度依赖 | 依赖 DPA 和受体三重态形成 | 应检验敏化剂单组分时能否保留 |
| 瞬态吸收 | 应有敏化剂三重态向 DPA 转移及受体三重态证据 | 无需经过两个 DPA 三重态的碰撞 |
| 时间分辨发光 | 应与三重态积累和碰撞相关 | 应核查是否主要为瞬时发光 |
| 变温行为 | 受扩散、三重态寿命及能量转移影响 | 检验热辅助吸收及反斯托克斯发光 |
| 对 TADF 的判断 | 双分子延迟发光 | 论文未观察到 TADF |

实际归属出处：`yi-bnose-dual-thesis` [^3][^4]。功率阈值和双光子计量依据：`tta-quantum-yield-convention` [^1]–[^5]。

### 判据一：功率依赖必须覆盖阈值上下

以受体三重态浓度 \(T\) 表示，简化稳态方程为

\[
G=k_TT+2k_{\mathrm{TTA}}T^2.
\]

其中 \(G\) 与吸收激发功率成正比，TTA 发射满足

\[
I_{\mathrm{UC}}\propto k_{\mathrm{TTA}}T^2.
\]

低功率下：

\[
T\propto P,\qquad I_{\mathrm{UC}}\propto P^2.
\]

高功率下：

\[
T\propto P^{1/2},\qquad I_{\mathrm{UC}}\propto P.
\]

因此，必须分别拟合412 nm和617 nm峰的双对数功率曲线。

**只看到高功率区斜率接近1，不能排除 TTA-UC。** 强激发条件下的 TTA 本身就可能进入近线性区间。

相关依据：`tta-quantum-yield-convention` [^1]–[^5]；`yi-bnose-dual-thesis` [^3]。

### 判据二：氧猝灭必须与瞬态吸收联合使用

分子氧能有效猝灭长寿命有机三重态，因此空气中412 nm通道的显著衰减支持三重态参与。

但氧敏感性只能说明氧可影响相关激发态，不能凭此独立证明发生了双分子 TTA。

更严格的瞬态吸收证据应包括：

1. 激发 BNOSe 后形成敏化剂三重态；
2. 加入 DPA 后敏化剂三重态衰减加快；
3. 同时出现可归属 DPA 三重态的瞬态吸收；
4. DPA 三重态积累、衰减与412 nm延迟发光存在动力学联系。

Wiki 记载论文确实结合了 TA 与氧响应开展判断，但上述各步的具体谱峰、拟合常数与转移效率，当前通道未记载该项。

出处：`yi-bnose-dual-thesis` [^3][^4]。

### 判据三：变温增强不能直接判定为 TADF

SPA-UC 和 TADF 都可能表现出热激活特征，但发生热激活的步骤不同。

- SPA-UC 可以涉及热布居的振动态参与单光子吸收，从而产生反斯托克斯发射。
- TADF 则要求已经形成的三重态通过热辅助 RISC 返回单重态。

因此，617 nm带即使随温度上升而增强，也需要证明是否存在与三重态种群相关的延迟分量。

应进一步比较：

- 640 nm长波激发与正常吸收带激发下的发射谱；
- 瞬时与延迟时间窗中的发射谱；
- 不同温度下的寿命和吸收尾；
- 除氧及空气条件下的延迟组分；
- BNOSe 单组分与 BNOSe/DPA 双组分的差异。

易凯论文的最终归属是617 nm为 SPA-UC，且未观察到 TADF。

出处：`yi-bnose-dual-thesis` [^3][^4]。

---

## 4.3 怎样排除假阳性延迟荧光？

存在几个特别容易造成误判的情形。

**第一，TTA 本身就可以产生延迟荧光。**

观察到微秒级延迟发光，并不足以证明存在单分子 TADF。应检验低激发密度下的二次功率关系、受体浓度依赖及三重态双分子消耗行为。

**第二，热激活的反斯托克斯发光也可能随温度增强。**

温度依赖只能说明某个步骤需要热能，无法单独定位该步骤为 RISC。

**第三，氧敏感性同时适用于多种三重态机制。**

需要用受体三重态形成、敏化剂三重态消耗及时间分辨发光建立完整证据链。

**第四，必须排除光学与仪器伪影。**

640 nm激发与617 nm发射仅相差23 nm，应设置溶剂空白、激光散射过滤、单组分对照和仪器响应校正，排除激发光泄漏、杂散光、拉曼散射及激光杂波等干扰。

前三项的实验背景见 `yi-bnose-dual-thesis` [^3][^4]、`halogen-mr-upconversion-vs-oled` [^7]。第四项为针对该波长配置提出的必要控制实验。

另外，论文提出利用412 nm与617 nm的强度比进行氧检测。由于两个通道的功率依赖可能不同，实际标定还需同时控制激发功率、温度和氧浓度。Wiki 明确指出，这一比率法的定量应用仍待验证。

出处：`yi-bnose-dual-thesis` [^4]。

---

# 五、综合结论与分子筛选建议

| 应用目标 | 应优先优化的指标 | 代表性实验警示 |
|---|---|---|
| MR-TADF 分子动力学 | \(k_{\mathrm{RISC}}\)、\(k_{\mathrm{ISC}}\)、\(k_r^S\)、循环逃逸概率及非辐射损失 | DBSeBN 的 RISC 提速85.38倍，延迟寿命只缩短2.48倍 |
| 直接 OLED 高亮效率 | 有效三重态驻留、PLQY、激子湮灭及载流子平衡 | Br-MR 的 RISC 提升21倍，峰值 EQE 却只有4.2% |
| 直接 OLED 运行稳定性 | 成环拓扑、激发态键稳定性、构型刚性及器件堆栈 | BNSeSe 的 LT50 为4.1 h，DBSe-BN 为1,341 h |
| TTA-UC 光敏剂 | 吸收、\(\Phi_{\mathrm{ISC}}\)、TTET、反向转移及三重态寿命 | BNCzBr 自身 PLQY 降至16%，UC 产率升至12.5% |
| 双通道上转换鉴别 | 功率、氧、温度、浓度、TA 与时间分辨光谱 | BNOSe/DPA 的412 nm为 TTA-UC，617 nm为 SPA-UC |

出处依次为 `risc-residence-bottleneck` [^2]、`lee-2022-halogen-mr` [^4]、`hu-2022-bnsese-preprint` [^3]及 `liu-2026-dbse-bn` [^3]、`gou-bnczbr-upconversion-thesis` [^3][^4]、`yi-bnose-dual-thesis` [^3][^4]。

**最终的设计原则可以归纳为三点。**

1. **动力学上，应同时优化自旋转换与循环逃逸。** 极大的表观 \(k_{\mathrm{RISC}}\) 可能被同步增强的 ISC 和减弱的辐射分支抵消。
2. **结构上，应将 SOC 增益与化学耐久性共同设计。** 稠合五元硒吩提供了兼顾快速 RISC、窄带发射和长运行寿命的有力实例。
3. **应用上，应根据激子最终去向选择重原子。** 直接 OLED 需要激子高效、安全地在发射体上辐射消失；TTA-UC 光敏剂则需要高效产生和输出可利用的三重态。这正是溴取代可能在两个应用中获得相反评价的根本原因。

**证据限制：** 本回答严格限于 Arm B。含硒各拓扑逐态 C–Se/C–O 键解离能、定量环张力、BNOSe/DPA 的具体功率拟合斜率与 TA 寿命等底层细分参数，当前通道未记载该项，未使用未经核查的数字填补。上述循环模型的数值吻合也属于基于已有表观参数的重算，不能替代独立动力学验证。