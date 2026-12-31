# 重原子修饰 MR-TADF 的三重权衡：自旋循环、化学稳定性与应用场景

**核心结论是，重原子增强 SOC 后，可能同时加速正向 ISC 和反向 RISC，而最终应用性能还取决于激子能否有效逃离自旋循环、分子能否承受长期电激发，以及应用是否需要将三重态转移给另一种分子。** 因此，单独按照 \(k_{\mathrm{RISC}}\) 排序，既可能误判 OLED 的滚降和寿命，也可能漏掉优秀的光化学上转换敏化剂。

以下数据先由 Wiki 专题页和论文页定位，再回查原始 PDF 电子页。表中倍数、保留率及分支概率为根据原表重新计算的结果，另行区分实测、反推与理论计算值。

---

# 一、为什么 \(k_{\mathrm{RISC}}\) 提升近百倍，延迟寿命却只缩短两三倍？

## 1.1 三组配对实验揭示微观速率与宏观寿命的背离

### （1）DBTBN → DBSeBN：最典型的 85 倍与 2.48 倍背离

Chen 等在相同 **3 wt% p-PhBCzPh 掺杂薄膜**中比较硫、硒类似物，原文 Table 1 给出了完整的动力学参数。

| 参数 | DBTBN | DBSeBN | 变化 |
|---|---:|---:|---:|
| \(\Delta E_{\mathrm{ST}}\)（eV） | 0.13 | 0.13 | 不变 |
| \(\tau_{\mathrm{PF}}\)（ns） | 3.5 | 0.7 | 缩短 5 倍 |
| \(\tau_{\mathrm{DF}}\)（μs） | 20.8 | 8.4 | 缩短 2.48 倍 |
| \(\Phi_{\mathrm{PF}}\) | 33% | 1% | 降低 32 个百分点 |
| \(\Phi_{\mathrm{DF}}\) | 61% | 89% | 增加 28 个百分点 |
| 总 PLQY | 94% | 90% | 略降 |
| \(k_r^S\)（s⁻¹） | \(9.4\times10^7\) | \(1.3\times10^7\) | 降低约 7.23 倍 |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(1.9\times10^8\) | \(1.34\times10^9\) | 提高 7.05 倍 |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(1.3\times10^5\) | \(1.11\times10^7\) | 提高 85.38 倍 |
| \(k_d\)（s⁻¹） | \(4.8\times10^4\) | \(1.19\times10^5\) | 提高 2.48 倍 |

**关键观察**：DBSeBN 的延迟荧光占总荧光的 \(89/90=98.9\%\)，但其总 PLQY 反而低于 DBTBN。硒取代几乎消除了第一次到达 S₁ 时的直接辐射机会，大部分激子需要经过三重态循环才能发光。

**出处**：Wiki `risc-residence-bottleneck` [^2]、`chen-2025-dbsebn`；`chen-2025-dbsebn.pdf#page=4`，Table 1、Figure 3。

### （2）mPXSe-BN → pPXSe-BN：相同硒元素，不同连接位置也能产生同类现象

两者均含硒，区别在于 PXSe 的连接位置。动力学测试均为 **3 wt% pPhBCzPh 膜**。

| 参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| \(\Delta E_{\mathrm{ST}}\)（eV） | 0.15 | 0.15 |
| RISC 活化能（meV） | 134 | 151 |
| \(\tau_{\mathrm{PF}}\)（ns） | 6.9 | 2.7 |
| \(\tau_{\mathrm{DF}}\)（μs） | 30.5 | 10.0 |
| \(\Phi_{\mathrm{PF}}/\Phi_{\mathrm{DF}}\) | 77% / 20% | 17% / 78% |
| 总 PLQY | 97% | 95% |
| \(k_r^S\)（s⁻¹） | \(1.11\times10^8\) | \(6.19\times10^7\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(3.33\times10^7\) | \(3.09\times10^8\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(3.70\times10^4\) | \(5.62\times10^5\) |
| \(k_{\mathrm{nr}}^T\)（s⁻¹） | \(4.25\times10^3\) | \(6.01\times10^3\) |

这里 \(k_{\mathrm{RISC}}\) 提高 **15.19 倍**，但 \(\tau_{\mathrm{DF}}\) 仅缩短 **3.05 倍**，同时 \(k_{\mathrm{ISC}}\) 提高 9.28 倍。

尤其值得注意的是，pPXSe-BN 的 RISC 活化能还略高。原文将其更快的 RISC 与 Se 参与轨道分布、更强的重原子效应及高位三重态参与联系起来。因此，不能将所有 RISC 增强都归因于缩小 \(\Delta E_{\mathrm{ST}}\)。

**出处**：Wiki `risc-residence-bottleneck` [^3]、`chen-2024-pxse-bn`；`chen-2024-pxse-bn.pdf#page=3`、`#page=4` Figure 2、`#page=5` Table 1 及活化能讨论。

### （3）氧、硫、硒逐步替换：2PXZBN → 2PTZBN → BNSSe → BNSeSe

Hu 等在 **1 wt% DMIC-TRZ 膜**中给出了另一条连续证据链。

| 分子 | \(\Delta E_{\mathrm{ST}}\)（eV） | PLQY / \(\Phi_{\mathrm{TADF}}\) | \(\tau_{\mathrm{DF}}\)（μs） | \(k_r^S\)（10⁷ s⁻¹） | \(k_{\mathrm{ISC}}\)（10⁸ s⁻¹） | \(k_{\mathrm{RISC}}\)（10⁶ s⁻¹） |
|---|---:|---:|---:|---:|---:|---:|
| 2PXZBN | 0.15 | 71% / 28% | 38.1 | 8.2 | 0.75 | 0.043 |
| 2PTZBN | 0.13 | 91% / 68% | 20.7 | 4.5 | 1.5 | 0.19 |
| BNSSe | 0.12 | 99% / 86% | 12.7 | 4.3 | 2.9 | 0.60 |
| BNSeSe | 0.14 | 100% / 95% | 9.9 | 2.6 | 4.9 | 2.0 |

从 2PTZBN 到 BNSeSe，\(k_{\mathrm{RISC}}\) 提高 10.53 倍，延迟寿命仅缩短 2.09 倍。从 2PXZBN 到 BNSeSe，两个倍数分别为 46.51 和 3.85。

这一系列还说明，重原子引起的 ISC 增强并不必然降低总 PLQY。如果其他损失受到有效控制，多轮循环仍然能够获得接近 100% 的总荧光产率。

**出处**：Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`；`hu-2022-bnsese-preprint.pdf#page=3`，Table 1。

---

## 1.2 用 S₁↔T₁ 循环逃逸概率解释倍数抵消

考虑低激发密度下的简化两态动力学，定义

\[
K_S=k_r^S+k_{\mathrm{nr}}^S+k_{\mathrm{ISC}}
\]

激子每次回到 S₁ 后，存在三种主要分支：

\[
p_r=\frac{k_r^S}{K_S},\qquad
p_{\mathrm{nr}}=\frac{k_{\mathrm{nr}}^S}{K_S},\qquad
p_{\mathrm{ISC}}=\frac{k_{\mathrm{ISC}}}{K_S}
\]

其中，离开 S₁↔T₁ 循环的概率为

\[
p_{\mathrm{esc}}=1-p_{\mathrm{ISC}}
=\frac{k_r^S+k_{\mathrm{nr}}^S}{K_S}
\]

若单重态弛豫远快于三重态布居变化，可作准稳态近似：

\[
\boxed{
\frac{1}{\tau_{\mathrm{DF}}}
\approx k_{\mathrm{loss}}^T+
k_{\mathrm{RISC}}p_{\mathrm{esc}}
}
\]

这里 \(k_{\mathrm{loss}}^T\) 代表独立的三重态损失通道。

其物理意义是，一次 RISC 成功只代表激子从 T₁ 回到 S₁。若返回 S₁ 后立即再次 ISC，激子仍会留在循环内。

### 用 DBTBN／DBSeBN 做数量级估算

暂忽略单重态非辐射损失，以辐射和 ISC 两项估算：

\[
p_{\mathrm{esc}}^{*}
=\frac{k_r^S}{k_r^S+k_{\mathrm{ISC}}}
\]

| 估算量 | DBTBN | DBSeBN |
|---|---:|---:|
| \(p_{\mathrm{esc}}^{*}\) | 33.10% | 0.961% |
| 再次 ISC 的概率 | 66.90% | 99.039% |
| 理想化平均尝试次数 \(1/p_{\mathrm{esc}}^{*}\) | 3.02 | 104.08 |
| \(k_{\mathrm{RISC}}p_{\mathrm{esc}}^{*}\)（s⁻¹） | \(4.30\times10^4\) | \(1.07\times10^5\) |
| 对应估算寿命（μs） | 23.24 | 9.38 |
| 原表实测寿命（μs） | 20.8 | 8.4 |

于是，约 85.38 倍的反向跃迁加速，受到约 34.45 倍的逃逸概率下降抵消：

\[
85.38\times\frac{0.00961}{0.3310}
\approx2.48
\]

这可以解释为何宏观延迟衰减只加快约 2.5 倍。

对于 mPXSe-BN → pPXSe-BN，采用同一近似，逃逸概率由约 76.9% 降至 16.7%，使得 15.19 倍的 RISC 加速折算为约 3.30 倍的有效加速，与实测 3.05 倍处于同一数量级。

**注意**：上表平均尝试次数是忽略其他损失的几何分布估算，并非直接观测到单个激子循环了 104 次。非辐射损失同样属于逃逸，因此寿命缩短也可能伴随发光损失。

**出处**：Wiki `risc-residence-bottleneck` [^2][^3]；`chen-2025-dbsebn.pdf#page=4` Table 1、`chen-2024-pxse-bn.pdf#page=5` Table 1。概率与乘积为本文根据原表推算。

---

## 1.3 溴取代的反例：延迟寿命大幅缩短，PLQY 停滞，OLED 性能崩塌

Lee 等的 MR／Cl-MR／Br-MR 系列提供了明确的分支比和化学稳定性证据。

### 同主体薄膜光物理

测试条件为 **10 wt% DPEPO 掺杂膜**。

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 膜中 \(\Delta E_{\mathrm{ST}}\)（eV） | 0.13 | 0.13 | 0.13 |
| \(\tau_{\mathrm{PF}}\)（ns） | 4.6 | 4.1 | 1.0 |
| \(\tau_{\mathrm{DF}}\)（μs） | 39 | 17 | 9.9 |
| \(\Phi_{\mathrm{PF}}\) | 70% | 51% | 13% |
| \(\Phi_{\mathrm{DF}}\) | 5% | 34% | 63% |
| 总 PLQY | 75% | 85% | 76% |
| \(k_r^S\)（10⁸ s⁻¹） | 1.5 | 1.2 | 1.3 |
| \(k_{\mathrm{IC}}\)（10⁷ s⁻¹） | 5.0 | 2.2 | 4.1 |
| \(k_{\mathrm{ISC}}\)（10⁷ s⁻¹） | 1.6 | 9.8 | 83 |
| \(k_{\mathrm{RISC}}\)（10⁴ s⁻¹） | 2.8 | 9.8 | 59 |
| 辐射分支 | 70% | 51% | 13% |
| IC 分支 | 23% | 9% | 4% |
| ISC 分支 | 7% | 40% | 83% |
| \(\Phi_{\mathrm{ISC}}^2\) | 0.55% | 16% | 69% |

**出处**：Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled` [^1]；`lee-2022-halogen-mr.pdf#page=4`，Tables 2–3、Figure 3。

从 MR 到 Br-MR：

- \(k_{\mathrm{RISC}}\) 增加 **21.07 倍**。
- \(k_{\mathrm{ISC}}\) 增加 **51.88 倍**。
- \(\tau_{\mathrm{DF}}\) 缩短 **3.94 倍**。
- 瞬时荧光损失 57 个百分点，延迟荧光补回 58 个百分点，总 PLQY 仅由 75% 变为 76%。

Br-MR 的 \(k_r^S\) 仍有 \(1.3\times10^8\ \mathrm{s^{-1}}\)，但 \(k_{\mathrm{ISC}}\) 已达到 \(8.3\times10^8\ \mathrm{s^{-1}}\)，导致首次辐射分支仅余 13%。

直接使用原表分支比：

\[
p_{\mathrm{esc}}=(0.93,\ 0.60,\ 0.17)
\]

可得

\[
k_{\mathrm{RISC}}p_{\mathrm{esc}}
=(2.604,\ 5.88,\ 10.03)\times10^4\ \mathrm{s^{-1}}
\]

所对应的寿命分别为 38.4、17.0 和 9.97 μs，与原表 39、17、9.9 μs 高度接近。

在理想化三重态全部返回、仅 S₁ 存在竞争损失的条件下：

\[
\Phi_{\mathrm{PL}}\approx
\frac{p_r}{1-p_{\mathrm{ISC}}}
\]

分别得到 75.3%、85.0%、76.5%。这也解释了为什么溴代物尽管具有更强的延迟发光，总产率却没有继续提高。

**出处**：Wiki `lee-2022-halogen-mr`；`lee-2022-halogen-mr.pdf#page=4` Table 3、`#page=5` 动力学讨论。上述乘积和产率为原表分支重算。

### 直接 OLED 的表现

| 分子 | 器件掺量 | 最大 EQE | 最大亮度（cd/m²） | 三个位点计算 BDE（eV） |
|---|---:|---:|---:|---|
| MR | 10 wt% | 16% | 732 | 4.82 / 4.82 / 4.83 |
| Cl-MR | 10 wt% | 17% | 209 | 3.97 / 3.93 / 3.96 |
| Br-MR | 20 wt% | 4.2% | 10.3 | 3.13 / 3.07 / 3.11 |

Br-MR 相对 MR 的最大亮度降低约 **71 倍**，最大 EQE 降低约 74%。

原文以均裂反应焓计算 C–H、C–Cl、C–Br 的键解离能。Br-MR 的 C–Br 键仅约 3.1 eV，与其约 2.71 eV 的薄膜 S₁ 能量相距较近。作者认为，高电压下积累的高能激子可能促进 C–Br 断裂，造成持续的亮度衰减和器件失效。

这是一项基于计算 BDE 和器件退化的机制解释，尚不能等同于直接检测到了全部断键产物。

还有两项原表边界需要保留：

1. Br-MR 因亮度极低，器件掺量提高至 20%，无法视为严格同掺量器件对照。
2. Table 4 将 EL 峰统一标为在 100 cd/m² 下测量，但 Br-MR 的 \(L_{\max}\) 仅为 10.3 cd/m²，存在明显表注矛盾。

**出处**：Wiki `halogen-mr-upconversion-vs-oled` [^1][^5]、`lee-2022-halogen-mr`；`lee-2022-halogen-mr.pdf#page=5` Figure 4、`#page=6` Table 4。

---

## 1.4 必须警惕的可辨识性陷阱：用反推参数自我验证

以上数值的一致性支持循环模型作为解释框架，但尚不足以独立证明该机制。

许多 TADF 论文根据相同的一组实验观测量反推多个速率。例如 Song 等在 Table 1 脚注明确列出：

\[
k_{\mathrm{RISC}}
=\frac{\Phi_d}
{(1-\Phi_p)\tau_d\Phi_p}
\]

在常见简化下还有

\[
k_r^S=\frac{\Phi_p}{\tau_p},
\qquad
k_{\mathrm{ISC}}=\frac{1-\Phi_p}{\tau_p}
\]

代入即可得到

\[
\frac{k_r^S}{k_r^S+k_{\mathrm{ISC}}}=\Phi_p
\]

以及

\[
k_{\mathrm{RISC}}p_{\mathrm{esc}}
=\frac{\Phi_d}{(1-\Phi_p)\tau_d}
\]

当总 PLQY 接近 1，且 \(\Phi_d\approx1-\Phi_p\) 时，上式天然接近 \(1/\tau_d\)。

因此，**将由 \(\tau_d\)、\(\Phi_p\)、\(\Phi_d\) 反推的 \(k_{\mathrm{RISC}}\) 与同源数据计算的逃逸概率相乘，再用它预测原来的 \(\tau_d\)，很容易形成代数循环论证。**

不同论文对 \(k_{\mathrm{IC}}\)、三重态非辐射损失及 RISC 效率的假设还可能不同，不能未经核对便套用同一反演公式。

更有说服力的验证应联合使用：

- 变温 TRPL 和有绝对布居标定的瞬态吸收；
- 独立约束 S₁、T₁ 的生成、返回和损失；
- 全局拟合并报告参数协方差、置信区间；
- 在相同主体与电荷结构中进一步开展激发密度依赖和瞬态 EL 测试。

**出处**：Wiki `risc-residence-bottleneck` [^5]、`song-2024-icz-bncz-rolloff`；`song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注 j；另见 `gou-bnczbr-upconversion-thesis.pdf#page=54` Table 3.4、式（3-2）至（3-3）。

---

# 二、含硒成环拓扑为何使 OLED 寿命从数小时分化至上千小时？

## 2.1 直接发光器件的横向比较

以下仅将**直接发光器件**列入主表。LT50 均取初始亮度 \(L_0=1000\ \mathrm{cd/m^2}\) 的实测半亮度寿命。

滚降率按下式统一重算：

\[
R_{1000}=1-\frac{\mathrm{EQE}_{1000}}{\mathrm{EQE}_{\max}}
\]

| 拓扑与分子 | 主体及掺量 | EQEmax | EQE₁₀₀₀ | 相对滚降 | 实测 LT50 |
|---|---|---:|---:|---:|---:|
| 六元含氧环 2PXZBN | 1% DMIC-TRZ | 30.7% | 24.0% | 21.8% | 158 h |
| 六元含硫环 2PTZBN | 1% DMIC-TRZ | 34.6% | 29.5% | 14.7% | 5.6 h |
| 折叠六元环 BNSSe | 1% DMIC-TRZ | 35.7% | 32.0% | 10.4% | **4.8 h** |
| 折叠六元环 BNSeSe | 1% DMIC-TRZ | 36.8% | 34.0% | 7.6% | **4.1 h** |
| 外围氧杂蒽酮 BN-XTO | 5% DMIC-TRZ | 37.3% | 18.6% | 50.1% | 354 h |
| 外围硒杂蒽酮 BN-STO | 5% DMIC-TRZ | 40.1% | 28.1% | 29.9% | **35 h** |
| 稠合五元二苯并硒吩 DBSe-BN | DMIC-TRZ 二元直接器件 | 38.8% | 33.7% | 13.1% | **1341 h** |

**逐组出处：**

- Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`；`hu-2022-bnsese-preprint.pdf#page=4` 寿命正文、`#page=5` Table 2，器件 A–D。
- Wiki `selenium-peripheral-bridge-selenophene` [^1][^5]、`hu-2023-bnsto`；`hu-2023-bnsto.pdf#page=5` Table 2、`#page=6`。
- Wiki `liu-2026-dbse-bn` [^1][^3]；`liu-2026-dbse-bn.pdf#page=5`、`#page=6` Figures 3–4、`#page=7` Table 2。

这里最有意义的现象是：

- BNSeSe 在 1000 cd/m² 仍保持 34.0% EQE，在 10000 cd/m² 仍达到 21.9%，但 LT50 仅有 4.1 h。
- DBSe-BN 在 1000 cd/m² 达到相近的 33.7% EQE，实测 LT50 却达到 1341 h。
- 二者寿命相差约 **327 倍**。

这说明高亮度瞬时效率与累积运行稳定性可以严重分离。前者主要反映当下的激子利用和湮灭竞争，后者还累积了大量激发循环中低概率发生的不可逆化学损伤。

需要指出，Hu 预印本摘要中的部分滚降百分数与 Table 2 的直接器件数值不能完全对应。上表统一采用 Table 2 原始 EQE 重算。

---

## 2.2 外围六元硒杂蒽酮：动力学改善与寿命下降同时发生

BN-XTO／BN-STO 是严格的同主体、同浓度氧硒配对。

### 5 wt% DMIC-TRZ 薄膜数据

| 参数 | BN-XTO | BN-STO |
|---|---:|---:|
| \(\Delta E_{\mathrm{ST}}\)（eV） | 0.08 | 0.13 |
| 总 PLQY | 93% | 96% |
| \(\Phi_{\mathrm{TADF}}\) | 39% | 65% |
| \(\tau_{\mathrm{PF}}\)（ns） | 7.1 | 5.4 |
| \(\tau_{\mathrm{DF}}\)（μs） | 57.1 | 25.3 |
| \(k_r^S\)（s⁻¹） | \(7.6\times10^7\) | \(5.7\times10^7\) |
| \(k_{\mathrm{nr}}^S\)（s⁻¹） | \(5.7\times10^6\) | \(2.4\times10^6\) |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(5.9\times10^7\) | \(1.25\times10^8\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(3.0\times10^4\) | \(1.2\times10^5\) |

尽管 \(\Delta E_{\mathrm{ST}}\) 增加 0.05 eV，硒代物的 \(k_{\mathrm{RISC}}\) 仍提高 4 倍，\(\tau_{\mathrm{DF}}\) 缩短约 2.26 倍。

器件 EQE₁₀₀₀ 从 18.6% 提高至 28.1%，但 LT50 从 354 h 降至 35 h，损失约 90.1%。

**出处**：Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；`hu-2023-bnsto.pdf#page=4` Table 1、`#page=5` Table 2、`#page=6`。

### 深层原因：三重态键解离能 TBDE

Hu 等进一步计算了激发三重态下的碳–杂原子键解离能。

| 分子 | 相关键和结构 | 两个计算 TBDE（eV） |
|---|---|---|
| BN-XTO | 外围 C–O | 2.272 / 1.815 |
| BN-STO | 平面硒杂蒽酮 C–Se | 1.584 / 1.178 |
| BNSSe | 折叠吩硒嗪 C–Se | 0.631 / 0.994 |
| BNSeSe | 折叠吩硒嗪 C–Se | 0.619 / 0.983 |

由此可以得到清晰的相对趋势：

\[
\text{BN-XTO}>\text{BN-STO}>
\text{BNSSe}\approx\text{BNSeSe}
\]

对应最低 TBDE 从 1.815 eV 降至 1.178 eV，再降至约 0.62 eV。外围较平面的硒杂蒽酮能够部分改善 C–Se 的激发态稳定性，因此 BN-STO 的 35 h 分别约为 BNSSe 和 BNSeSe 的 7.3、8.5 倍。

但其 C–Se 键仍然弱于氧对照，长期电驱动的寿命损失依然显著。

**出处**：Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；`hu-2023-bnsto.pdf#page=6`，正文引用 Figure S23、Table S10 并明确列出上述 TBDE。

---

## 2.3 稠合平面五元二苯并硒吩：化学稳定性的结构性改善

Liu 等的 DBSe-BN 将 Se 纳入刚性稠合五元芳香环，改变了硒的局部键合环境。

原文给出不同含硒结构单元的计算 C–Se BDE：

| 含硒单元 | 成环特征 | 计算 BDE（kJ/mol） | 换算约值（eV/键） |
|---|---|---:|---:|
| PSeZ | 六元吩硒嗪 | 126.4 | 1.31 |
| BSe | 六元含硒结构 | 169.1 | 1.75 |
| STO | 六元硒杂蒽酮 | 166.9 | 1.73 |
| DBSe | 五元二苯并硒吩 | **277.9** | **2.88** |

换算采用 \(1\ \mathrm{eV/键}\approx96.485\ \mathrm{kJ/mol}\)。

DBSe 的 C–Se BDE 约为 PSeZ 的 2.20 倍、STO 的 1.67 倍。原文将其归因于五元稠环形成刚性、平面的芳香 π 电子结构，并提出大半径 Se 嵌入五元环可能有助于缓解局部成环张力。

**这里必须区分两套热化学口径**：Liu 的结构单元 BDE 与 Hu 的整分子激发三重态 TBDE 有不同的计算对象和电子态定义，即使换算成相同单位，也不宜直接混合拟合寿命。

**出处**：Wiki `liu-2026-dbse-bn`；`liu-2026-dbse-bn.pdf#page=2`，BDE 讨论及 Table S2 引述；`#page=7`，芳香性、环张力与稳定性讨论。

DBSe-BN 同时保留了优良光物理性质：

- 298 K、\(10^{-5}\) M 甲苯溶液，PL 峰 514 nm，FWHM 21 nm。
- 3 wt% DMIC-TRZ 膜，PLQY 99%，\(\tau_p=3.6\) ns，\(\tau_d=14.3\) μs，\(k_{\mathrm{RISC}}=2.5\times10^6\ \mathrm{s^{-1}}\)。
- 二元直接器件 EL 峰 517 nm，FWHM 为 **24 nm／111 meV**，最大 EQE 38.8%。

这表明通过局部成环拓扑优化，可以在保留重原子增强自旋转换能力的同时，显著提升抗化学降解能力。

**出处**：Wiki `liu-2026-dbse-bn` [^1][^3]；`liu-2026-dbse-bn.pdf#page=5` Table 1、`#page=6` Figure 3、`#page=7` Table 2。

### 拓扑也不能简化为“五元环必优于六元环”

同属含吩硒嗪结构的 PSeZBN1 和 PSeZBN2，在初始 1000 cd/m² 下，直接器件的 LT50 就分别只有 **0.3 h 和 41.0 h**，相差约 137 倍。

这说明连接位置、电子态分布、构象和局部化学环境同样重要。环元数只能用于提出结构假设，不能独立决定寿命。

**出处**：Wiki `zou-2024-psezbn`、`selenium-peripheral-bridge-selenophene`；`zou-2024-psezbn.pdf#page=10`，Figure S28 对应的运行稳定性正文。

---

## 2.4 跨论文寿命比较的四个条件边界

### 第一，直接器件与敏化器件必须分开

DBSe-BN 的原文 Figure 4 特别适合说明这一问题。

| 器件 | 初始亮度（cd/m²） | LT90 | LT50 | 数据性质 |
|---|---:|---:|---:|---|
| DBSe-BN 二元直接器件 | 1000 | 84 h | 1341 h | 实测 |
| DBSe-BN／Ir(ppy)₃／DMIC-TRZ＝3:7:90 | 5000 | 17 h | 318 h | 实测 |
| 上述 Ir 敏化器件折算至 1000 | 1000 | 291 h | 5310 h | 外推 |

作者采用亮度加速因子 \(n=1.75\)：

\[
LT(L_2)=LT(L_1)
\left(\frac{L_1}{L_2}\right)^n
\]

因此

\[
318\times5^{1.75}\approx5317\ \mathrm h
\]

对应论文报告的约 5310 h。**不能将 5310 h 写成 DBSe-BN 直接发光器件的实测 LT50。**

**出处**：Wiki `liu-2026-dbse-bn` [^3]；`liu-2026-dbse-bn.pdf#page=6` Figure 4a–b、`#page=7` Table 2 及外推说明。

### 第二，LT90、LT95 和 LT50 不能互换

LT90 指亮度保留到初始值的 90%，LT50 指保留到 50%。除非给出退化模型或完整衰减曲线，否则不能通过一个固定比例换算。

### 第三，同为 1000 cd/m² 也不等于相同激子生成条件

不同发光波长、光视效率、EQE、载流子平衡、复合区宽度和掺杂浓度会改变达到同一视觉亮度所需的电流和激子密度。因此，1341 h 与 4.1 h 的差距是重要器件证据，但不能全部归因于单个 C–Se BDE 的改变。

### 第四，不能混淆光谱单位与测量环境

例如 BNSeSe 的溶液荧光 FWHM 更正值为 38 nm，而预印本直接器件 D 的 EL FWHM 为 48 nm。DBSe-BN 的 21 nm 是稀溶液 PL，24 nm／111 meV 才是对应器件 EL 的两种带宽表示。以 nm 表示的宽度还会受中心波长影响。

**出处**：Wiki `bnsese-solution-vs-el-fwhm`、`liu-2026-dbse-bn`；`hu-2022-bnsese-preprint.pdf#page=4`、`#page=5` Table 2；`liu-2026-dbse-bn.pdf#page=5` Table 1、`#page=7` Table 2。BNSeSe 溶液更正值由该 Wiki 更正条目定位，本次原页回查重点为直接器件表。

---

# 三、为什么溴代物在直接 OLED 中表现恶劣，却能成为优秀的 TTA-UC 光敏剂？

## 3.1 应用目标发生了根本变化

直接 OLED 希望激子最终在发光分子上高效辐射，并要求分子能够经受长期电荷注入、激子积累及高能激发。

双组分 TTA-UC 则将光敏剂 PS 和湮灭剂 A 的任务分开：

\[
{}^1PS^* \xrightarrow{\mathrm{ISC}} {}^3PS^*
\]

\[
{}^3PS^*+A
\xrightarrow{\mathrm{TTET}}
PS+{}^3A^*
\]

\[
2{}^3A^*
\xrightarrow{\mathrm{TTA}}
{}^1A^*+A
\]

\[
{}^1A^*\rightarrow A+h\nu_{\mathrm{UC}}
\]

光敏剂自身荧光与产生可转移三重态之间存在竞争。若引入 Br 后，荧光损失主要转化成有效 ISC，并且三重态能够转移给湮灭剂，那么低 PLQY 光敏剂反而可能更有价值。

---

## 3.2 BNCz／BNCzBr：自身 PLQY 暴跌，上转换效率提高 7.35 倍

勾昊东硕士论文第三章给出了直接的分子配对实验。

### 光敏剂与上转换体系的完整比较

| 参数 | BNCz | BNCzBr |
|---|---:|---:|
| 摩尔消光系数（L·mol⁻¹·cm⁻¹） | \(1.87\times10^4\) | \(2.15\times10^4\) |
| 光敏剂自身 PLQY | 0.86 | 0.16 |
| \(\Phi_{\mathrm{PF}}\) | 0.46 | 0.01 |
| \(\Phi_{\mathrm{DF}}\) | 0.40 | 0.15 |
| \(\tau_{\mathrm{PF}}\)（ns） | 6.3 | 1.0 |
| \(\tau_{\mathrm{DF}}\)（μs） | 43.1 | 48.2 |
| \(k_{\mathrm{ISC}}\)（s⁻¹） | \(8.6\times10^7\) | \(9.93\times10^8\) |
| \(k_{\mathrm{RISC}}\)（s⁻¹） | \(1.2\times10^5\) | \(8.2\times10^5\) |
| \(k_r\)（s⁻¹） | \(7.3\times10^7\) | \(0.7\times10^7\) |
| 估算 \(\Phi_{\mathrm{ISC}}\) | 0.54 | 0.99 |
| 单线态氧产率 \(\Phi_\Delta\) | 0.68 | 0.84 |
| S₁/T₁/\(\Delta E_{\mathrm{ST}}\)（eV） | 2.57/2.43/0.14 | 2.61/2.45/0.16 |
| TIPS-Nph 延迟发光寿命（ms） | 0.2 | 1.0 |
| \(I_{\mathrm{th}}\)（mW/cm²） | 60.3 | 9.8 |
| \(\Phi'_{\mathrm{UC}}\)，100% 上限 | **1.7%** | **12.5%** |

测试条件为室温脱氧甲苯、450 nm 激发，光敏剂固定为 \(10^{-5}\) M。两组使用相同湮灭剂 TIPS-Nph，但分别采用优化浓度 **0.8 mM 和 1.0 mM**，不能说两组湮灭剂浓度完全相同。

**出处**：Wiki `gou-bnczbr-upconversion-thesis` [^3][^4]、`halogen-mr-upconversion-vs-oled`；`gou-bnczbr-upconversion-thesis.pdf#page=4`、`#page=52` Table 3.3 及 Figure 3.6、`#page=53` Figure 3.7、`#page=54` Table 3.4、`#page=56` Figure 3.10、`#page=58`。

### 逆袭的动力学解释

溴化后：

- 光敏剂 PLQY 降低约 **81.4%**。
- \(k_{\mathrm{ISC}}\) 增大约 **11.55 倍**。
- 估算 ISC 效率由 54% 提高至 99%。
- 上转换阈值降低约 **6.15 倍**。
- 归一化上转换产率提高 **7.35 倍**。

值得注意的是，这里 \(k_{\mathrm{RISC}}\) 虽增加约 6.83 倍，光敏剂延迟寿命却由 43.1 μs 增至 48.2 μs，再次说明速率与有效驻留时间不能简单取倒数。

加入 TIPS-Nph 后，光敏剂的延迟发射被完全猝灭。TIPS-Nph 本身在 450 nm 下不显示对应吸收，却能在双组分体系的 373 nm 监测到长寿命延迟发射，支持分子间 TTET 和后续 TTA。

估算的 \(\Phi_{\mathrm{ISC}}\) 仍受到反演假设影响。由于 0.99/0.54 仅约 1.83，不能仅以 ISC 效率的线性提升解释全部 7.35 倍增益，还应考虑吸收、三重态转移、湮灭剂激发态动力学及阈值的共同作用。

**出处**：Wiki `gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=52` 至 `#page=56`，Tables 3.3–3.4、Figures 3.6–3.10。

还应明确，前面的 Br-MR 和这里的 BNCzBr 属于两组不同的分子研究。跨场景反向筛选由两组配对实验共同说明，并非同一支 Br-MR 样品直接转用后获得 12.5%。

---

## 3.3 内重原子效应与外重原子效应并不等价

内重原子效应通过共价引入 Br 调节光敏剂自身的 SOC 和 ISC。外重原子效应还可能同时改变溶剂极性、吸收特性及湮灭剂荧光。

勾昊东论文比较了甲苯、氯苯、1,2,4-三氯苯和溴苯：

| 溶剂变化 | 实验观察 |
|---|---|
| 甲苯 | BNCzBr/TIPS-Nph 的 \(\Phi'_{\mathrm{UC}}=12.5\%\) |
| 氯苯 | TIPS-Nph 单独荧光增加，但体系 \(\Phi'_{\mathrm{UC}}\) 降至 8.9% |
| 1,2,4-三氯苯 | TIPS-Nph 荧光明显猝灭 |
| 溴苯 | TIPS-Nph 荧光明显猝灭 |

氯苯中 BNCzBr 的摩尔消光系数从 \(2.15\times10^4\) 降至 \(1.81\times10^4\ \mathrm{L\,mol^{-1}\,cm^{-1}}\)，\(\Phi_\Delta\) 从 0.84 降至 0.71。作者将其与溶剂极性变化联系起来。

所以，外加重原子溶剂可能同时削弱敏化剂的有效三重态供给或终端湮灭剂的发光，不能预期简单复制共价溴化的收益。

**出处**：Wiki `gou-bnczbr-upconversion-thesis` [^4]；`gou-bnczbr-upconversion-thesis.pdf#page=56` 至 `#page=58`，Figures 3.11–3.12 及第三章小结。

---

## 3.4 跨论文比较必须统一上转换量子产率的理论上限

TTA-UC 理想情况下需要两个低能吸收光子产生一个高能发射光子，因此有两种常用约定。

| 口径 | 定义 | 理论上限 |
|---|---|---:|
| 原始光子产率 \(\Phi_{\mathrm{UC}}\) | \(N_{\mathrm{UC}}/N_{\mathrm{abs}}\) | 50% |
| 归一化产率 \(\Phi'_{\mathrm{UC}}\) | \(2N_{\mathrm{UC}}/N_{\mathrm{abs}}\) | 100% |

二者满足

\[
\boxed{\Phi'_{\mathrm{UC}}=2\Phi_{\mathrm{UC}}}
\]

### 以两套重原子体系为例统一换算

| 光敏剂／湮灭剂 | 激发波长 | 原文产率 | 50% 上限口径 | 100% 上限口径 |
|---|---:|---:|---:|---:|
| BNCz/TIPS-Nph | 450 nm | 1.7%（100%） | 0.85% | 1.7% |
| BNCzBr/TIPS-Nph | 450 nm | 12.5%（100%） | 6.25% | 12.5% |
| BN-2O/1,4-DTNA | 464 nm | 3.9%（50%） | 3.9% | 7.8% |
| BN-2S/1,4-DTNA | 464 nm | 5.9%（50%） | 5.9% | 11.8% |
| BN-2Se/1,4-DTNA | 464 nm | 8.7%（50%） | 8.7% | 17.4% |

若直接比较原文的 12.5% 和 8.7%，会得到相反的排序。统一归一化后，BN-2Se/1,4-DTNA 的 17.4% 高于 BNCzBr/TIPS-Nph 的 12.5%，但两者的激发波长、湮灭剂及测试浓度仍不同。

**出处**：Wiki `tta-quantum-yield-convention` [^2][^3][^5]、`gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=4`、`#page=56`；`wei-bn2-heavy-upconversion.pdf#page=1` 摘要明确标注最大值 50%、`#page=6` Figure 4、`#page=7` Figure 5。

### BN-2O／BN-2S／BN-2Se 进一步说明 TTET 效率也不能单独排序

测试采用氩饱和邻二甲苯、464 nm 激发、光敏剂 0.1 mmol/L、1,4-DTNA 1.5 mmol/L。

| 光敏剂 | \(\Phi_{\mathrm{ISC}}\) | \(\Phi_{\mathrm{TTET}}\) | \(\Phi_{\mathrm{UC}}\)（50% 上限） | \(I_{\mathrm{th}}\)（mW/cm²） |
|---|---:|---:|---:|---:|
| BN-2O | 39.4% | 98.7% | 3.9% | 15 |
| BN-2S | 74.7% | 98.2% | 5.9% | 6.2 |
| BN-2Se | 95.0% | 96.0% | 8.7% | 1.7 |

BN-2Se 的 TTET 效率反而略低，但 ISC 效率最高，最终上转换产率最高、阈值最低。论文还报告三者三重态寿命均超过 10 μs。

这说明光敏剂筛选需要共同考虑消光系数、ISC、三重态寿命、TTET、受体湮灭与受体荧光。

这里采用期刊论文的 8.7% 和 6.2 mW/cm²。易凯学位论文第五章小结另列 8.2% 和 6.7 mW/cm²，应保留版本差异，不能混录。

**出处**：Wiki `wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention`；`wei-bn2-heavy-upconversion.pdf#page=1`、`#page=6`、`#page=7`；版本对照 `yi-bnose-dual-thesis.pdf#page=55`。

---

# 四、640 nm 激发 BNOSe/DPA 时，如何严格区分双上转换带？

易凯硕士论文第四章研究了含硒 BNOSe 与 DPA 的双通道上转换。

在 **脱氧邻二甲苯、BNOSe 0.02 mM、DPA 0.9 mM、640 nm 激发**下，同时观察到：

- **412 nm 蓝紫光**，归属于双分子 TTA-UC。
- **617 nm 红橙光**，归属于单光子吸收上转换 SPA-UC。

两者均呈反斯托克斯发射，来源却不同。

**出处**：Wiki `yi-bnose-dual-thesis` [^3][^4]、`halogen-mr-upconversion-vs-oled`；`yi-bnose-dual-thesis.pdf#page=50` Figure 4.6、`#page=51` Figure 4.7、`#page=54` Figure 4.11。

## 4.1 第一重判据：能级与时间分辨荧光排除 BNOSe 自身的 TADF

BNOSe 的基础光物理数据为：

- 吸收峰约 594 nm。
- 荧光峰 617 nm，对应 2.01 eV。
- 低温磷光峰 710 nm，对应 1.75 eV。
- 基于荧光和磷光峰能量估算的间隔约 0.26 eV。

论文在氩气环境下未观察到 BNOSe 的延迟荧光。Figure 4.5 的 TRPL 测量采用 0.01 mM BNOSe、470 nm 激发。

因此，尽管 BNOSe 具有 MR 骨架并能够生成三重态，其 617 nm 发射不能仅凭材料类别或温度响应就归为 TADF。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=49` 至 `#page=50`，Figures 4.4–4.5。

## 4.2 第二重判据：瞬态吸收直接追踪 BNOSe → DPA 的三重态转移

532 nm 激发的瞬态吸收实验给出了以下证据：

| 实验量 | 观测值及归属 |
|---|---|
| BNOSe 单独存在的三重态寿命 | 约 18 μs |
| BNOSe 正吸收带 | 380、460、650 nm |
| 基态漂白带 | 约 580 nm |
| 加入 DPA 后新吸收带 | 425、455 nm |
| 660 nm 敏化剂信号衰减 | 2.4 μs |
| 455 nm 受体信号增长 | 2.2 μs |
| 双分子猝灭常数 \(k_q\) | \(4.9\times10^9\ \mathrm{M^{-1}s^{-1}}\) |
| DPA 0.9 mM 时的 TTET 效率 | 85% |

BNOSe 的 T₁ 为 1.75 eV，DPA 的 T₁ 为 1.72–1.76 eV，具有接近共振的三重态能量匹配。

敏化剂三重态信号消失和受体三重态信号增长的时间常数分别为 2.4 和 2.2 μs，这是能够发生分子间 TTET 的直接动力学证据，为 412 nm 的 TTA-UC 归属提供基础。

注意瞬态吸收实验使用 **532 nm** 激发，图注中 BNOSe 为 0.01 mM。双带稳态上转换及功率实验采用 **640 nm** 激发、0.02 mM BNOSe，两者承担不同的机制验证功能。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=51` 至 `#page=52`，Figures 4.7–4.9。

## 4.3 第三重判据：分别测量两条发射带的激光功率依赖

定义双对数斜率

\[
n=\frac{d\log I_{\mathrm{UC}}}{d\log I_{\mathrm{exc}}}
\]

双分子 TTA 在低功率下通常具有接近二次的依赖，高功率下随着湮灭占主导逐渐接近一次依赖。单光子 SPA 在未饱和范围内通常接近一次依赖。

| 发射带 | 实测双对数斜率 | 判定 |
|---|---|---|
| 412 nm | 低功率 2.08，随后降至 1.68 | 支持双分子 TTA |
| 617 nm | 全功率范围约 1.06 | 支持单光子 SPA |

重要的实验限制是 BNOSe 在 640 nm 吸收较弱，激光器最大功率不足以使 412 nm 通道完全进入斜率约 1 的高功率区。

所以只能报告 **2.08 → 1.68 的实测趋势**。完整线性转折及对应精确 \(I_{\mathrm{th}}\)，当前通道未记载该项，原文也明确指出因设备限制未能测得。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=51` Figure 4.7e–f、`#page=52` 功率依赖讨论、`#page=55` 展望。

## 4.4 第四重判据：变温发光验证 617 nm 的振动热带吸收

论文进一步研究 BNOSe 在 190–300 K 的 SPA 发射，发现温度升高时 617 nm 发光增强。

其机制为基态较高振动态的热布居增加，允许分子吸收能量稍低的单个光子而进入 S₁，随后产生正常的 S₁→S₀ 辐射。

Arrhenius 拟合采用

\[
I\propto A\exp\left(-\frac{E_a}{k_BT}\right)
\]

得到：

\[
E_a=0.06\ \mathrm{eV}
\]

而激发光和发射光的能量差为

\[
E_{617}-E_{640}
\approx2.01-1.94
=0.07\ \mathrm{eV}
\]

二者非常接近，支持热布居辅助的单光子反斯托克斯发射。

这项变温实验的图注明确为 **BNOSe 0.02 mM、甲苯溶剂**。正文对变温测试和活化能分别提及空气与 N₂ 饱和条件，应保留该实验描述差异，不能将其全部混同于邻二甲苯中的双组分测试。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=52` 至 `#page=53`，Figure 4.10a–b。

## 4.5 第五重判据：氧响应提供同一样品内的选择性对照

640 nm 激发下，分别比较 Ar 和空气条件：

| 发射带 | Ar 条件 | 空气条件 | 机制意义 |
|---|---|---|---|
| 412 nm | 强发射 | 被完全猝灭 | 依赖长寿命三重态的 TTA-UC |
| 617 nm | 明显发射 | 几乎不变 | 支持不依赖三重态的 SPA-UC |

氧能够猝灭三重态并切断 TTET/TTA 链条，因此短波带在空气中消失。617 nm 带基本保持不变，与其单光子振动热带吸收机制一致。

需要强调，氧敏感本身也可能出现在 TADF 等其他依赖三重态的过程中。只有联合 TA、功率依赖、受体信号、变温结果及 TRPL，才能更加严格地完成归属。

**出处**：Wiki `yi-bnose-dual-thesis` [^4]、`halogen-mr-upconversion-vs-oled`；`yi-bnose-dual-thesis.pdf#page=53` 至 `#page=54`，Figure 4.11 及第四章小结。

### 双通道最终鉴别矩阵

| 判据 | 412 nm 通道 | 617 nm 通道 |
|---|---|---|
| 发光来源 | DPA 受体 | BNOSe 本身 |
| 所需光子 | 两个低能光子参与 | 单光子 |
| 是否需要分子间 TTET | 需要 | 无需 |
| 功率斜率 | 2.08 → 1.68 | 1.06 |
| 氧响应 | 完全猝灭 | 几乎不变 |
| 热激活证据 | 三重态生成及转移 | \(E_a=0.06\) eV，匹配约 0.07 eV 能量差 |
| 是否应归为 BNOSe 自身 TADF | 否 | 否 |
| 最终归属 | **TTA-UC** | **SPA-UC** |

两条发射带的强度比还具有比率型氧传感的潜力，但论文仅将其作为后续研究方向，未建立可直接使用的完整氧浓度标定关系。

**出处**：Wiki `yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=49` 至 `#page=55`，Figures 4.4–4.11。

---

# 五、综合结论与分子筛选准则

上述配对结果可以归纳为三个层次。

| 筛选层面 | 容易产生误判的单一指标 | 应联合考察的指标 |
|---|---|---|
| 激发态循环 | 最大化 \(k_{\mathrm{RISC}}\) | \(k_r^S\)、\(k_{\mathrm{ISC}}\)、PF/DF 分量、循环逃逸概率、独立测得的三重态驻留 |
| 直接 OLED | 最大化峰值 EQE 或缩短 \(\tau_{\mathrm{DF}}\) | 指定亮度 EQE、滚降、BDE/TBDE、成环刚性、同初始亮度实测 LT50 |
| TTA-UC 光敏剂 | 最大化敏化剂自身 PLQY | 吸收、ISC、三重态寿命、TTET、湮灭剂发光、阈值和统一口径的 \(\Phi_{\mathrm{UC}}\) |
| 双通道光谱 | 仅凭反斯托克斯发射或升温增强判断 | 氧响应、功率斜率、瞬态吸收、受体对照、变温活化能及时间分辨发光 |

最终，三个最具代表性的数量级对照是：

1. **DBTBN → DBSeBN**：反向窜越加快 85.38 倍，延迟寿命仅缩短 2.48 倍，反映正反向自旋循环的竞争。
2. **BNSeSe → BN-STO → DBSe-BN**：实测 LT50 从 4.1 h 到 35 h，再到 1341 h，揭示成环拓扑与 C–Se 化学稳定性的重要性。
3. **BNCz → BNCzBr**：自身 PLQY 从 0.86 降至 0.16，归一化上转换产率却从 1.7% 增至 12.5%，体现终端发光分子与三重态光敏剂具有不同的筛选目标。

**重原子设计的真正优化对象，是特定应用中激子的最终去向及其伴随的化学损伤概率。** 只有把自旋转换、循环逃逸、化学键稳定性和能量转移放入同一分析框架，才能解释这些看似矛盾的实验结果。