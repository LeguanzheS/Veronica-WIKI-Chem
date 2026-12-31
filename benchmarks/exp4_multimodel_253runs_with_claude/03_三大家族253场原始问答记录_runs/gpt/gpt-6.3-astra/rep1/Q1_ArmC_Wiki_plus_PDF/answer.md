# 硼氮 MR-TADF 重原子工程的动力学、化学稳定性与跨场景筛选

## 一、核心结论

综合 Wiki 的跨论文配对关系及原始 PDF 回查，可以将重原子工程的影响归纳为三个相互关联、但必须分别评价的过程。

1. **自旋转换加快，不保证激子以同样倍数离开发光循环。** 重原子同时强化 ISC 和 RISC，可能使激子在 \(S_1\leftrightarrow T_1\) 之间反复往返。DBTBN→DBSeBN 的 \(k_{\rm RISC}\) 提高 **85.38 倍**，延迟寿命却仅缩短 **2.48 倍**。
2. **高亮度效率滚降与长期化学稳定性可以完全分离。** 含硒直接 OLED 在 \(1000\ \mathrm{cd\,m^{-2}}\) 下的实测 LT50，可以从 BNSeSe 的 **4.1 h**，跨越 BN-STO 的 **35 h**，达到五元环 DBSe-BN 的 **1341 h**。成环方式及 C–Se 键的稳定性至关重要。
3. **OLED 发射体与 TTA-UC 光敏剂的筛选目标不同。** BNCz 溴代后自身 PLQY 从 **86% 降至 16%**，但与 TIPS-Nph 配合的归一化上转换量子产率却从 **1.7% 升至 12.5%**。在后一场景中，高效生成并输出三重态才是光敏剂的核心功能。

下文将论文原表报告值、由原表重新计算的比值，以及需要进一步验证的机理解释加以区分。

---

# 二、为什么微观 \(k_{\rm RISC}\) 的跃升没有等比例转化为延迟寿命缩短？

## 2.1 三组同环境配对实验

### 第一组：DBTBN → DBSeBN，硫替换为硒

这是最直接的一组证据。两种材料均以 **3 wt% 掺杂于 p-PhBCzPh 主体**，且原表给出相同的 \(\Delta E_{\rm ST}\)。

| 光物理参数 | DBTBN | DBSeBN | 变化 |
|---|---:|---:|---:|
| \(\Delta E_{\rm ST}\) / eV | 0.13 | 0.13 | 不变 |
| \(\tau_{\rm PF}\) / ns | 3.5 | 0.7 | 缩短 5 倍 |
| \(\tau_{\rm DF}\) / μs | 20.8 | 8.4 | 缩短 2.48 倍 |
| \(\Phi_{\rm PF}\) | 33% | 1% | 大幅下降 |
| \(\Phi_{\rm DF}\) | 61% | 89% | 上升 |
| \(\Phi_{\rm PL}\) | 94% | 90% | 下降 4 个百分点 |
| \(k_r^S\) / s⁻¹ | \(9.4\times10^7\) | \(1.3\times10^7\) | 降至 13.8% |
| \(k_{\rm ISC}\) / s⁻¹ | \(1.9\times10^8\) | \(1.34\times10^9\) | 提高 7.05 倍 |
| \(k_{\rm RISC}\) / s⁻¹ | \(1.3\times10^5\) | \(1.11\times10^7\) | **提高 85.38 倍** |
| \(k_d\) / s⁻¹ | \(4.8\times10^4\) | \(1.19\times10^5\) | 提高约 2.48 倍 |

这里最重要的深层信息是，硒代后 \(k_r^S\) 明显下降，而 \(k_{\rm ISC}\) 显著提高，导致直接从单重态辐射离开的机会急剧减少。

DBSeBN 虽然具有极快的三重态回收速率，但每回到一次 \(S_1\)，又极容易重新进入 \(T_1\)。最终只有 1% 的激子通过瞬时荧光释放，89% 通过延迟过程释放。

**出处：** Wiki `risc-residence-bottleneck` [^2]、`chen-2025-dbsebn`；原始 PDF `chen-2025-dbsebn.pdf#page=4`，Table 1。

### 第二组：mPXSe-BN → pPXSe-BN，改变硒杂环的连接位置

这组配对尤其有价值，因为两者均含硒，说明**重原子的位置和轨道参与方式**本身就能显著改变自旋分支。

光物理测量均为 **3 wt% pPhBCzPh 薄膜**。

| 参数 | mPXSe-BN | pPXSe-BN |
|---|---:|---:|
| \(\tau_{\rm PF}\) / ns | 6.9 | 2.7 |
| \(\tau_{\rm DF}\) / μs | 30.5 | 10.0 |
| \(\Phi_{\rm PF}\) | 77% | 17% |
| \(\Phi_{\rm DF}\) | 20% | 78% |
| \(\Phi_{\rm PL}\) | 97% | 95% |
| \(k_r^S\) / s⁻¹ | \(1.11\times10^8\) | \(6.19\times10^7\) |
| \(k_{\rm ISC}\) / s⁻¹ | \(3.33\times10^7\) | \(3.09\times10^8\) |
| \(k_{\rm RISC}\) / s⁻¹ | \(3.70\times10^4\) | \(5.62\times10^5\) |
| \(k_{\rm nr}^{T}\) / s⁻¹ | \(4.25\times10^3\) | \(6.01\times10^3\) |

由原表计算：

- \(k_{\rm RISC}\) 提高 **15.19 倍**；
- \(k_{\rm ISC}\) 提高 **9.28 倍**；
- \(\tau_{\rm DF}\) 仅缩短 **3.05 倍**；
- 总 PLQY 下降 2 个百分点。

同样出现明显的瞬时荧光向延迟荧光转移，而且三重态非辐射速率也没有同步降低。

原文另报告两者相近的 0.15 eV 能隙，但该数值不能未经区分地当作 Table 1 中的同膜独立测量列。

**出处：** Wiki `risc-residence-bottleneck` [^3]、`chen-2024-pxse-bn`；PDF `chen-2024-pxse-bn.pdf#page=3`、`#page=4`、`#page=5` Table 1。

### 第三组：BCzS-G → BCzSe-G，平面稠合硫吩/硒吩配对

Zhang 等的体系提供了另一组几乎等能隙、近百倍速率提升的独立材料对照。以下仅采用 **3 wt% DMIC-TRZ 薄膜**列。

| 参数 | BCzS-G | BCzSe-G |
|---|---:|---:|
| PL 峰 / nm | 524 | 525 |
| FWHM / nm、eV | 29 / 0.13 | 29 / 0.13 |
| \(\Delta E_{\rm ST}\) / eV | 0.17 | 0.17 |
| PLQY | 99% | 99% |
| \(\Phi_p\) | 35% | 0.9% |
| \(\Phi_d\) | 64% | 98% |
| \(\tau_p\) / ns | 5.2 | 2.1 |
| \(\tau_d\) / μs | 32 | 12 |
| \(k_r\) / s⁻¹ | \(5.0\times10^7\) | \(5.0\times10^6\) |
| \(k_{\rm ISC}\) / s⁻¹ | \(9.0\times10^7\) | \(4.9\times10^8\) |
| \(k_{\rm RISC}\) / s⁻¹ | \(1.2\times10^5\) | \(9.8\times10^6\) |

因此：

\[
\frac{k_{\rm RISC,Se}}{k_{\rm RISC,S}}=81.67
\]

\[
\frac{\tau_{d,S}}{\tau_{d,Se}}=2.67
\]

尽管 \(k_{\rm RISC}\) 提高约 82 倍，单重态辐射速率下降一个数量级，瞬时荧光分量降至不足 1%，总 PLQY 则仍为 99%。

这证明高 PLQY 可以与极小的瞬时荧光分支共存，也说明高 PLQY 本身不足以判断激子经历了多少次自旋循环。

**出处：** Wiki `zhang-2026-selenophene`、`selenium-peripheral-bridge-selenophene` [^3]；PDF `zhang-2026-selenophene.pdf#page=5` Table 1、`#page=6`。原表将溶液与薄膜分列，以上没有混用溶液的 \(1.52\times10^7\ \mathrm{s^{-1}}\) 等数值。

---

## 2.2 循环逃逸概率解释了为什么 \(1/k_{\rm RISC}\neq\tau_{\rm DF}\)

考虑简化的单重态和三重态二能级动力学：

\[
\frac{dS}{dt}
=-(k_r^S+k_{\rm nr}^S+k_{\rm ISC})S
+k_{\rm RISC}T
\]

\[
\frac{dT}{dt}
=k_{\rm ISC}S
-(k_{\rm RISC}+k_{\rm loss}^T)T
\]

定义

\[
K_S=k_r^S+k_{\rm nr}^S+k_{\rm ISC}
\]

每一次三重态经 RISC 回到单重态后，有三种竞争结局：

- 辐射发光，概率 \(p_r=k_r^S/K_S\)；
- 单重态非辐射损失，概率 \(p_{\rm nr}=k_{\rm nr}^S/K_S\)；
- 再次 ISC 回到三重态，概率 \(p_{\rm ISC}=k_{\rm ISC}/K_S\)。

于是离开自旋循环的概率为

\[
\boxed{
p_{\rm esc}=1-p_{\rm ISC}
=\frac{k_r^S+k_{\rm nr}^S}{K_S}
}
\]

在单重态弛豫远快于三重态且低激发密度的准稳态条件下，

\[
\boxed{
\frac{1}{\tau_{\rm DF}}
\simeq k_{\rm loss}^T+
k_{\rm RISC}p_{\rm esc}
}
\]

因此真正控制延迟荧光衰减的量，还包括每次回到 \(S_1\) 后的逃逸概率。

### 用 DBTBN/DBSeBN 做数量级检验

暂时忽略单重态非辐射项，用原表的 \(k_r^S\) 和 \(k_{\rm ISC}\) 估算辐射竞争分支：

\[
p_r^*=\frac{k_r^S}{k_r^S+k_{\rm ISC}}
\]

| 材料 | \(p_r^*\) | \(k_{\rm RISC}p_r^*\) / s⁻¹ | 实际 \(1/\tau_d\) / s⁻¹ |
|---|---:|---:|---:|
| DBTBN | 33.10% | \(4.30\times10^4\) | \(4.81\times10^4\) |
| DBSeBN | 0.961% | \(1.07\times10^5\) | \(1.19\times10^5\) |

两种材料的辐射竞争概率相差约 **34.5 倍**，抵消了很大一部分 85.38 倍的 RISC 提升。

\[
85.38\times\frac{0.00961}{0.331}
\approx2.48
\]

这与延迟寿命缩短倍数非常接近。

同理，mPXSe-BN 和 pPXSe-BN 的上述辐射竞争概率分别约为 76.9% 和 16.7%，于是

\[
15.19\times\frac{0.167}{0.769}
\approx3.30
\]

与实际约 3.05 倍处于同一量级。

**必须强调，以上为使用论文表列速率重新计算的模型示意，不能作为独立机理证明。** 辐射分支也不等于完整逃逸概率，因为单重态非辐射过程同样可以终止循环，却不会贡献荧光。

**出处：** Wiki `risc-residence-bottleneck` 的“自旋循环的逃逸概率”“反推参数的自我验证”专题，[^2][^3]；PDF `chen-2025-dbsebn.pdf#page=4` Table 1、`chen-2024-pxse-bn.pdf#page=5` Table 1。

---

## 2.3 必须警惕的可辨识性陷阱：利用反推参数自我验证

这里最容易产生一个看似非常漂亮的伪发现。

不少 TADF 研究没有直接独立测得全部微观速率，而是从瞬时和延迟寿命、PLQY 及荧光分量反推出这些速率。

例如 Zou 等论文明确列出：

\[
k_p=1/\tau_p,\qquad k_d=1/\tau_d
\]

\[
k_r^S=\Phi_pk_p+\Phi_dk_d
\simeq\Phi_pk_p
\]

\[
k_{\rm nr}^S=
\frac{1-\Phi_{\rm PL}}{\Phi_{\rm PL}}k_r^S
\]

\[
k_{\rm ISC}=k_p-k_r^S-k_{\rm nr}^S
\]

\[
k_{\rm RISC}
=\frac{k_pk_d\Phi_d}{k_{\rm ISC}\Phi_p}
\]

**出处：** Wiki `zou-2024-psezbn`；PDF `zou-2024-psezbn.pdf#page=15`，Equations 1–6。

在这些近似下，由于

\[
\Phi_{\rm PL}=\Phi_p+\Phi_d
\]

能够直接推导出

\[
p_{\rm esc}\simeq\frac{\Phi_p}{\Phi_{\rm PL}}
\]

以及

\[
k_{\rm RISC}\simeq
k_d\frac{\Phi_{\rm PL}}{\Phi_p}
\]

因而

\[
k_{\rm RISC}p_{\rm esc}\simeq k_d
\]

这意味着，如果先从 \(\tau_d\)、\(\Phi_p\)、\(\Phi_d\) 计算 \(k_{\rm RISC}\)，再用同一批参数构造 \(p_{\rm esc}\)，最终复现 \(1/\tau_d\)，可能只是对应速率定义的代数恒等关系。

**真正需要独立验证的是以下问题。**

- 三重态实际布居及其衰减是否符合该循环模型；
- 单重态和三重态非辐射通道是否被正确分离；
- 是否存在高位三重态、振动耦合、构象异质性或迁移；
- 电激发条件下是否引入额外的 TTA、TPA 和载流子失衡。

可优先采用独立瞬态吸收测量、温度依赖动力学、不同激发密度下的联合拟合，以及直接监测三重态布居的实验进行验证。

因此，循环部分抵消具有明确的物理合理性和数据支持，但其具体贡献比例尚不能仅凭上述反推表格唯一确定。

**出处：** Wiki `risc-residence-bottleneck`；PDF `zou-2024-psezbn.pdf#page=15`、`chen-2025-dbsebn.pdf#page=4`、`chen-2024-pxse-bn.pdf#page=5`。

---

# 三、卤素配对体系为什么出现寿命缩短、PLQY 停滞及直接 OLED 崩塌？

## 3.1 MR、Cl-MR、Br-MR 的严格同膜对照

Lee 与 Hong 的研究给出了非常完整的三分支动力学数据。三种材料的光物理测量均采用 **10 wt% DPEPO 掺杂薄膜**。

| 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 薄膜 PL 峰 / nm | 456 | 474 | 474 |
| 薄膜 FWHM / nm | 36 | 36 | 36 |
| 薄膜 \(\Delta E_{\rm ST}\) / eV | 0.13 | 0.13 | 0.13 |
| \(\tau_{\rm PF}\) / ns | 4.6 | 4.1 | 1.0 |
| \(\tau_{\rm DF}\) / μs | 39 | 17 | 9.9 |
| 总 PLQY | 75% | 85% | 76% |
| \(\Phi_{\rm PF}\) | 70% | 51% | 13% |
| \(\Phi_{\rm DF}\) | 5% | 34% | 63% |
| \(k_r^S\) / s⁻¹ | \(1.5\times10^8\) | \(1.2\times10^8\) | \(1.3\times10^8\) |
| \(k_{\rm IC}\) / s⁻¹ | \(5.0\times10^7\) | \(2.2\times10^7\) | \(4.1\times10^7\) |
| \(k_{\rm ISC}\) / s⁻¹ | \(1.6\times10^7\) | \(9.8\times10^7\) | \(8.3\times10^8\) |
| \(k_{\rm RISC}\) / s⁻¹ | \(2.8\times10^4\) | \(9.8\times10^4\) | \(5.9\times10^5\) |

从 MR 到 Br-MR：

- \(k_{\rm RISC}\) 提高 **21.07 倍**；
- \(k_{\rm ISC}\) 提高 **51.88 倍**；
- \(\tau_{\rm DF}\) 缩短 **3.94 倍**；
- 总 PLQY 仅由 75% 变为 76%，基本停滞；
- 相对于 Cl-MR，Br-MR 的总 PLQY 反而下降 9 个百分点。

这里 \(k_r^S\) 仍在 \(10^8\ \mathrm{s^{-1}}\) 量级，因此主要矛盾更加清晰，即正向 ISC 对单重态辐射分支的强烈竞争。

**出处：** Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled` [^1]；PDF `lee-2022-halogen-mr.pdf#page=4`，Tables 2、3。

## 3.2 原表直接给出的分支概率

Lee 等的 Table 3 还提供了常被仅摘录 \(k_{\rm RISC}\) 的摘要遗漏的深层列。

| 分支 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| \(\Phi_r^S\) | 70% | 51% | 13% |
| \(\Phi_{\rm IC}\) | 23% | 9% | 4% |
| \(\Phi_{\rm ISC}\) | 7% | 40% | 83% |
| \(\Phi_r^S\Phi_{\rm ISC}\) | 5% | 20% | 11% |
| \(\Phi_{\rm IC}\Phi_{\rm ISC}\) | 1.7% | 3.6% | 3.4% |
| \(\Phi_{\rm ISC}^2\) | 0.55% | 16% | 69% |

Br-MR 每次处于单重态时：

- 只有 13% 的辐射分支；
- 4% 的内转换损失分支；
- 高达 83% 的重新 ISC 分支。

其循环逃逸概率约为

\[
p_{\rm esc}=13\%+4\%=17\%
\]

按原表的分支近似计算：

| 材料 | \(p_{\rm esc}\) | \(k_{\rm RISC}p_{\rm esc}\) / s⁻¹ | 对应寿命 / μs |
|---|---:|---:|---:|
| MR | 93% | \(2.604\times10^4\) | 38.4 |
| Cl-MR | 60% | \(5.88\times10^4\) | 17.0 |
| Br-MR | 17% | \(1.003\times10^5\) | 9.97 |

与报告的 39、17、9.9 μs 高度吻合。

在进一步假设三重态无额外损失、能够全部返回 \(S_1\) 的理想极限下，总辐射概率为几何级数：

\[
\Phi_{\rm PL}\approx
\frac{\Phi_r^S}{1-\Phi_{\rm ISC}}
\]

得到 MR 约 75.3%、Cl-MR 85.0%、Br-MR 76.5%，与原表 75%、85%、76% 相符。

这揭示了 Br-MR 的特点：虽然形成更多三重态并加速了回收，但不断重复的单重态竞争使其最终荧光收益基本停滞。同样，这种数值复现受前述代数依赖约束。

**出处：** Wiki `lee-2022-halogen-mr`；PDF `lee-2022-halogen-mr.pdf#page=4` Table 3、`#page=5` 分支讨论。

## 3.3 为什么直接 OLED 的损失远大于薄膜 PLQY 的损失？

| 直接 OLED 参数 | MR | Cl-MR | Br-MR |
|---|---:|---:|---:|
| 发射体掺杂量 | 10 wt% | 10 wt% | 20 wt% |
| 开启电压 / V | 4.0 | 4.2 | 5.0 |
| EL 峰 / nm | 456 | 472 | 476 |
| EL FWHM / nm | 30 | 30 | 39 |
| 最大 EQE | 16% | 17% | **4.2%** |
| \(L_{\max}\) / cd·m⁻² | 732 | 209 | **10.3** |
| BDE-1 / eV | 4.82 | 3.97 | 3.13 |
| BDE-2 / eV | 4.82 | 3.93 | 3.07 |
| BDE-3 / eV | 4.83 | 3.96 | 3.11 |

Br-MR 相对于 MR：

- 最大 EQE 损失 **73.75%**；
- 最大亮度降低约 **71 倍**。

而两者薄膜 PLQY 只相差 1 个百分点。因此，仅凭激发态循环还不能解释这种电致发光灾难。

原论文给出的关键解释是碳–卤素键的化学脆弱性：

\[
E_{\rm BDE}(\mathrm{C-H})\approx4.8\ \mathrm{eV}
\]

\[
E_{\rm BDE}(\mathrm{C-Cl})\approx3.9\ \mathrm{eV}
\]

\[
E_{\rm BDE}(\mathrm{C-Br})\approx3.1\ \mathrm{eV}
\]

其中最弱 C–Br 键仅约 3.07 eV，已经接近该分子的电子激发能量尺度。电驱动产生的高能激子、载流子及其相互作用可能加速弱键断裂、形成缺陷和猝灭中心，使有效发光面积和亮度快速下降。

作者通过优化结构和焓变计算得到这些 BDE。该结果支持弱键降解解释，但并未直接测得每个器件的断键反应速率。

另有两个比较边界：

1. Br-MR 直接器件采用 20 wt%，光物理表为 10 wt%，不能视作完全相同浓度下的器件因果对照。
2. Table 4 脚注统一将 EL 峰标作在 \(100\ \mathrm{cd\,m^{-2}}\) 测量，而 Br-MR 最大亮度仅 \(10.3\ \mathrm{cd\,m^{-2}}\)。这是原表内部不一致，不能把 476 nm 无条件标注为已在 100 cd/m² 实测。

**出处：** Wiki `halogen-mr-upconversion-vs-oled` [^1][^5]、`lee-2022-halogen-mr`；PDF `lee-2022-halogen-mr.pdf#page=5` Figure 4e 及 BDE 讨论、`#page=6` Table 4。

---

# 四、硒的成环拓扑如何决定直接 OLED 的运行寿命？

## 4.1 跨论文直接器件性能矩阵

下表将寿命终点和效率测量亮度分开。除特别注明外，寿命初始亮度均为 \(1000\ \mathrm{cd\,m^{-2}}\)。

| 成环方式 | 发射体 | 峰值 EQE | EQE@1000 | EQE@10000 | 实测运行寿命 |
|---|---|---:|---:|---:|---:|
| 外围六元氧杂蒽酮 | BN-XTO | 37.3% | 18.6% | — | LT50 354 h |
| 外围六元硒杂蒽酮 | BN-STO | 40.1% | 28.1% | — | LT50 35 h |
| 母核嵌入六元含硫/硒环 | BNSSe | 35.7% | 32.0% | 18.9% | LT50 4.8 h |
| 母核嵌入六元双硒环 | BNSeSe | 36.8% | 34.0% | 21.9% | LT50 4.1 h |
| 稠合平面五元二苯并硒吩 | DBSe-BN | 38.8% | 33.7% | — | **LT50 1341 h** |
| 稠合五元硫吩对照 | BCzS-G | 31.8% | 24.0% | 12.4% | LT80 104 h |
| 稠合五元硒吩 | BCzSe-G | 33.2% | 30.3% | 21.8% | LT80 127 h |
| 稠合五元硒吩 | BCzSe-R | 33.6% | 26.7% | 13.3% | LT80 438 h |

表中“—”表示此处未取得相应亮度的可核实原表值，不作插值。

**出处：**

- Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene` [^1][^5]；PDF `hu-2023-bnsto.pdf#page=5` Table 2、`#page=6`。
- Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`；PDF `hu-2022-bnsese-preprint.pdf#page=4`、`#page=5` Table 2。
- Wiki `liu-2026-dbse-bn`、`bnsese-solution-vs-el-fwhm` [^7][^8]；PDF `liu-2026-dbse-bn.pdf#page=5`、`#page=7` Table 2。
- Wiki `zhang-2026-selenophene`；PDF `zhang-2026-selenophene.pdf#page=6`、`#page=7` Table 2。

---

## 4.2 外围六元硒杂蒽酮：高亮度改善，寿命损失约一个数量级

Hu 等的 BN-XTO/BN-STO 是非常清楚的同研究氧–硒配对。

在 **5 wt% DMIC-TRZ** 薄膜中：

| 参数 | BN-XTO | BN-STO |
|---|---:|---:|
| \(S_1\) / eV | 2.47 | 2.47 |
| \(T_1\) / eV | 2.39 | 2.34 |
| \(\Delta E_{\rm ST}\) / eV | 0.08 | 0.13 |
| PLQY | 93% | 96% |
| \(\Phi_{\rm TADF}\) | 39% | 65% |
| \(\tau_{\rm PF}\) / ns | 7.1 | 5.4 |
| \(\tau_{\rm DF}\) / μs | 57.1 | 25.3 |
| \(k_r^S\) / s⁻¹ | \(7.6\times10^7\) | \(5.7\times10^7\) |
| \(k_{\rm nr}^S\) / s⁻¹ | \(5.7\times10^6\) | \(2.4\times10^6\) |
| \(k_{\rm ISC}\) / s⁻¹ | \(5.9\times10^7\) | \(1.25\times10^8\) |
| \(k_{\rm RISC}\) / s⁻¹ | \(3.0\times10^4\) | \(1.2\times10^5\) |

这里甚至出现 \(\Delta E_{\rm ST}\) 增大而 RISC 加快的现象，体现了自旋轨道耦合等因素的重要性。

5 wt% 直接器件的相对效率滚降按

\[
R_{1000}=1-\frac{\mathrm{EQE}_{1000}}
{\mathrm{EQE}_{\max}}
\]

计算：

- BN-XTO 为 **50.1%**；
- BN-STO 为 **29.9%**。

但是，

\[
\frac{\mathrm{LT50}_{\rm XTO}}
{\mathrm{LT50}_{\rm STO}}
=\frac{354}{35}=10.11
\]

即硒代带来的高亮度效率改善，伴随着约十倍的运行寿命损失。

论文给出的三重态键解离能 TBDE 如下。

| 发射体 | 键类型 | 第一处 TBDE / eV | 第二处 TBDE / eV |
|---|---|---:|---:|
| BN-XTO | C–O | 2.272 | 1.815 |
| BN-STO | C–Se | 1.584 | 1.178 |

两个位置的解离能分别降低 0.688 和 0.637 eV。这为激发态 C–Se 键更脆弱提供了定量依据。

**出处：** Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；PDF `hu-2023-bnsto.pdf#page=4` Table 1、`#page=5` Table 2、`#page=6`，正文引用 Figure S23、Table S10 并明确给出上述 TBDE。

需要特别排除的是，该文另有 **1 wt% BN-STO 加 25 wt% 5TBuCzBN** 的敏化器件，EQE@1000 达到 34.0%，EQE@5000 达到 23.4%。这些效率不能与 5 wt% 直接器件的 35 h 寿命拼接为同一器件记录。

---

## 4.3 母核内嵌折叠六元含硒环：效率滚降很小，寿命却仅数小时

Hu 等 BNSSe、BNSeSe 系列原始预印本提供了直接证据。

在该研究的直接发光器件系列中：

| 器件 | 发射体 | 峰值 EQE | EQE@1000 | EQE@5000 | EQE@10000 | LT50 |
|---|---|---:|---:|---:|---:|---:|
| A | 2PXZBN | 30.7% | 24.0% | 15.8% | 11.6% | 158 h |
| B | 2PTZBN | 34.6% | 29.5% | 20.1% | 15.4% | 5.6 h |
| C | BNSSe | 35.7% | 32.0% | 24.0% | 18.9% | 4.8 h |
| D | BNSeSe | 36.8% | 34.0% | 26.9% | 21.9% | 4.1 h |

尤其是 BNSeSe：

\[
R_{1000}=1-\frac{34.0}{36.8}=7.61\%
\]

因此，它在 1000 cd/m² 仍能保留约 92.4% 的峰值效率，却只有 4.1 h 的 LT50。

后续 BN-STO 论文在同一 TBDE 分析框架中又给出：

| 发射体 | C–Se TBDE-1 / eV | C–Se TBDE-2 / eV |
|---|---:|---:|
| BNSSe | 0.631 | 0.994 |
| BNSeSe | 0.619 | 0.983 |
| BN-STO | 1.584 | 1.178 |

最弱 C–Se 键的三重态解离能，从 BN-STO 的 1.178 eV 降至 BNSeSe 的 0.619 eV。

相应的直接器件寿命之比为：

\[
35/4.8=7.29
\]

\[
35/4.1=8.54
\]

这说明外围含硒酮环虽然仍存在稳定性代价，但相对于这些母核内嵌含硒六元环，其激发态键稳定性已经明显改善。

**出处：** Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`、`hu-2023-bnsto`；PDF `hu-2022-bnsese-preprint.pdf#page=4`、`#page=5` Table 2，以及 `hu-2023-bnsto.pdf#page=6` 的 TBDE 和寿命回顾。

### 同类六元环内部还有显著的位置异构效应

不能把所有吩硒嗪结构一律归为数小时寿命。

Zou 等的 PSeZBN1 与 PSeZBN2 在相同初始亮度下，论文报告：

| 参数 | PSeZBN1 | PSeZBN2 |
|---|---:|---:|
| \(\Delta E_{\rm ST}\) / meV | 164 | 65 |
| PLQY | 98% | 99% |
| \(\tau_p\) / ns | 4.3 | 3.0 |
| \(\tau_d\) / μs | 11.3 | 3.1 |
| \(k_r^S\) / s⁻¹ | \(1.48\times10^8\) | \(4.9\times10^7\) |
| \(k_{\rm ISC}\) / s⁻¹ | \(8.1\times10^7\) | \(2.8\times10^8\) |
| \(k_{\rm RISC}\) / s⁻¹ | \(1.0\times10^5\) | \(2.2\times10^6\) |
| LT50@1000 | 0.3 h | 41.0 h |

PSeZBN2 的 5 wt% 直接发光器件还实现了峰值 29.5%、1000 cd/m² 下 29.0%、10000 cd/m² 下 25.1% 的 EQE。

但原文第 10 页的寿命讨论紧接 1 wt% 器件段落，不能未经核实就把 41 h 指派为上述 5 wt% 最大效率器件的寿命。

这一对异构体说明，成环类别之外还要考虑具体接入位点、电子态性质及激子局域分布。

**出处：** Wiki `zou-2024-psezbn`、`selenium-peripheral-bridge-selenophene` [^2]；PDF `zou-2024-psezbn.pdf#page=10`、`#page=11` Figure 5、`#page=12` 器件表。

---

## 4.4 平面五元二苯并硒吩：为什么能够达到千小时？

Liu 等的 DBSe-BN 提供了一个非常重要的结构设计方向：将硒锁入刚性、平面、具有芳香稳定作用的五元二苯并硒吩结构。

### （1）不同成环单元的 C–Se 键解离能

原论文 Figure 1a 及正文给出的计算结果为：

| 含硒结构单元 | 成环类型 | C–Se BDE / kJ·mol⁻¹ | 折算为 eV/键 |
|---|---|---:|---:|
| PSeZ | 六元吩硒嗪 | 126.4 | 1.31 |
| BSe | 六元含硒单元 | 169.1 | 1.75 |
| STO | 六元硒杂蒽酮 | 166.9 | 1.73 |
| DBSe | 五元二苯并硒吩 | **277.9** | **2.88** |

最后一列为按 \(1\ \mathrm{eV}\approx96.485\ \mathrm{kJ\,mol^{-1}}\) 重新换算。

DBSe 相对于 PSeZ 的 C–Se 键解离能提高了

\[
277.9-126.4=151.5\ \mathrm{kJ\,mol^{-1}}
\]

约为后者的 **2.20 倍**。

需要注意，这里的结构单元 BDE 与 Hu 等工作中的三重态 TBDE 属于不同计算口径。即使都换算成 eV，也不能直接合并成统一的激发态解离能排序。

### （2）为什么五元稠环可能更稳定？

该论文提出的结构解释包括：

- 二苯并硒吩形成更刚性、平面的共轭结构；
- 芳香性及电子离域增强 C–Se 键稳定性；
- 相对于相应折叠六元含硒体系，该五元环接入方式能够缓解相关成环张力；
- 刚性结构减少激发态几何变形，有利于限制解离性构型的形成。

论文报告 DBSe-BN 的 \(S_0/S_1\) 优化结构均方根偏差 RMSD 为 **0.1120 Å**，也支持其较小的激发态构型变化。

这属于特定稠合骨架的结构结论，不能推广成所有五元环都必然比六元环张力更小。

**出处：** Wiki `liu-2026-dbse-bn`、`bnsese-solution-vs-el-fwhm`；PDF `liu-2026-dbse-bn.pdf#page=2`、`#page=3` Figure 1a–b、`#page=7` 成环张力讨论。

### （3）直接器件与敏化器件必须分开

| 参数 | DBSe-BN 二元直接器件 | DBSe-BN 三元敏化器件 |
|---|---:|---:|
| EL 峰 | 517 nm | 518 nm |
| EL FWHM | 24 nm / 111 meV | 25 nm / 117 meV |
| 峰值 EQE | 38.8% | 33.4% |
| EQE@100 | 37.4% | 32.7% |
| EQE@1000 | 33.7% | 30.5% |
| 实测 LT50 | **1341 h** | 318 h |
| 实测初始亮度 | 1000 cd/m² | 5000 cd/m² |

三元敏化发光层配比为：

\[
\mathrm{DBSe\!-\!BN:Ir(ppy)_3:DMIC\!-\!TRZ}
=3:7:90
\]

原文以加速指数 \(n=1.75\) 外推：

\[
LT_{50}(1000)
=318\times(5000/1000)^{1.75}
\approx5310\ \mathrm{h}
\]

因此：

- **1341 h 是二元直接发光器件在 1000 cd/m² 下的实测 LT50。**
- 318 h 是三元敏化器件在 5000 cd/m² 下的实测 LT50。
- 5310 h 是三元敏化器件折算到 1000 cd/m² 的外推值。

将直接器件的 1341 h 与 BNSeSe 的 4.1 h 做描述性比较，相差约 **327 倍**。与 BN-STO 的 35 h 相比，相差约 **38.3 倍**。

**出处：** Wiki `liu-2026-dbse-bn`、`bnsese-solution-vs-el-fwhm` [^7][^8]；PDF `liu-2026-dbse-bn.pdf#page=5`、`#page=7` Table 2 及寿命外推正文。

---

## 4.5 从 BCzSe 系列进一步验证高亮度滚降与寿命终点的区别

Zhang 等的 BCzS-G/BCzSe-G 同系列直接器件表现为：

| 指标 | BCzS-G | BCzSe-G |
|---|---:|---:|
| 峰值 EQE | 31.8% | 33.2% |
| EQE@1000 | 24.0% | 30.3% |
| EQE@10000 | 12.4% | 21.8% |
| 原表滚降@1000 | 24.5% | 8.7% |
| 原表滚降@10000 | 61.0% | 34.3% |
| 最大亮度 / cd·m⁻² | 100000 | 145000 |
| LT80@1000 | 104 h | 127 h |

红光 BCzSe-R 则实现：

- EL 峰 595 nm；
- FWHM 42 nm，即 0.15 eV；
- 峰值 EQE 33.6%；
- EQE@1000 为 26.7%；
- LT80@1000 为 438 h。

这些数据支持稠合硒吩同时改善三重态利用与器件稳定性的方向，但 **LT80 代表亮度剩余 80%，不能直接与 LT50 排名，更不能无衰减模型地换算为 LT50。**

**出处：** Wiki `zhang-2026-selenophene`、`selenium-peripheral-bridge-selenophene`；PDF `zhang-2026-selenophene.pdf#page=7` Table 2，尤其脚注 h、i、l。

### 小结：寿命比较的条件边界

跨论文归因时至少需要控制以下变量：

1. 发光层是二元直接发光，还是磷光/TADF 敏化的三元结构；
2. 初始亮度、驱动条件及 LT50、LT80、LT90 等寿命终点；
3. 主体、掺杂比例、传输层与激子限制结构；
4. 实测寿命与采用加速因子外推的寿命；
5. BDE 的计算对象、电子态、计算方法及单位；
6. 发光颜色及光视效率，相同 cd/m² 并不必然对应相同激子生成通量。

因而，跨论文数百倍寿命差异与键稳定性排序相吻合，但不能把全部寿命增益唯一归因于一个 C–Se BDE 数字。

---

# 五、为什么重原子在 OLED 和 TTA-UC 中呈现反向筛选？

## 5.1 两种应用对激发态分支的需求不同

直接 OLED 中，发射体承担最终的辐射输出，还需要在长期电荷注入下维持化学稳定。

双组分 TTA-UC 则将功能拆分给光敏剂 PS 和湮灭剂 A：

\[
{}^1\mathrm{PS}+h\nu_{\rm low}
\rightarrow{}^1\mathrm{PS}^{*}
\]

\[
{}^1\mathrm{PS}^{*}
\xrightarrow{\rm ISC}
{}^3\mathrm{PS}^{*}
\]

\[
{}^3\mathrm{PS}^{*}+{}^1\mathrm A
\xrightarrow{\rm TTET}
{}^1\mathrm{PS}+{}^3\mathrm A^{*}
\]

\[
2\,{}^3\mathrm A^{*}
\xrightarrow{\rm TTA}
{}^1\mathrm A^{*}+{}^1\mathrm A
\]

\[
{}^1\mathrm A^{*}
\rightarrow{}^1\mathrm A+h\nu_{\rm high}
\]

最终高能光子由湮灭剂发出。因此，光敏剂自身的强荧光会与三重态生成竞争。

同样，过快的敏化剂 RISC 也可能与向湮灭剂的 TTET 竞争。筛选时需要综合考虑 ISC 产率、三重态寿命及能量匹配、TTET、湮灭剂发光能力和溶剂猝灭。

**出处：** Wiki `halogen-mr-upconversion-vs-oled`、`gou-bnczbr-upconversion-thesis`、`yi-bnose-dual-thesis`；PDF `gou-bnczbr-upconversion-thesis.pdf#page=50–56`、`yi-bnose-dual-thesis.pdf#page=50–52`。

---

## 5.2 BNCz → BNCzBr：自身荧光降低，上转换提高 7.35 倍

勾昊东硕士论文的原始 Table 3.3 给出完整配对结果。

| 参数 | BNCz | BNCzBr |
|---|---:|---:|
| \(\varepsilon_{450}\) / M⁻¹·cm⁻¹ | \(1.87\times10^4\) | \(2.15\times10^4\) |
| 自身 PLQY | 0.86 | 0.16 |
| 单重态氧产率 \(\Phi_\Delta\) | 0.68 | 0.84 |
| \(S_1\) / eV | 2.57 | 2.61 |
| \(T_1\) / eV | 2.43 | 2.45 |
| \(\Delta E_{\rm ST}\) / eV | 0.14 | 0.16 |
| 原表重叠积分 \(A\) | 2.5 | 2.3 |
| \(\Phi_{\rm ISC}\) | 0.54 | **0.99** |
| 与 TIPS-Nph 配合的 \(\Phi'_{\rm UC}\) | 1.7% | **12.5%** |
| 阈值 \(I_{\rm th}\) / mW·cm⁻² | 60.3 | **9.8** |

实验条件包括：

- 脱氧甲苯溶液；
- 450 nm 激发；
- 光敏剂浓度 \(10^{-5}\ \mathrm M\)；
- 两体系优化后的 TIPS-Nph 浓度分别为 0.8 和 1.0 mM；
- 用吖啶黄作上转换效率参照；
- \(S_1/T_1\) 来自 77 K 稀 2Me-THF 中荧光和磷光光谱峰值估计。

因此该实验固定了湮灭剂种类，但采用各自优化后的浓度，并非两个组分的所有浓度完全一致。

**出处：** Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled` [^2][^6]；PDF `gou-bnczbr-upconversion-thesis.pdf#page=50` Figures 3.2–3.3、`#page=52` Table 3.3、`#page=54`、`#page=56` Figure 3.10、`#page=58`。

### 定量解释

溴代使光敏剂自身的 PLQY 降至原来的

\[
0.16/0.86=18.6\%
\]

同时，ISC 产率提高到 0.99，450 nm 处摩尔消光系数提高约 15%，并获得更高的可用三重态供给。

最终：

\[
\frac{12.5}{1.7}=7.35
\]

归一化上转换量子产率提高 7.35 倍。

\[
\frac{60.3}{9.8}=6.15
\]

阈值激发功率密度降低约 6.15 倍。

论文还报告 BNCzBr/TIPS-Nph 系统中 TIPS-Nph 的延迟寿命达到约 **1.0 ms**，有利于三重态积累和双分子碰撞湮灭。

需要避免两种过度解释：

- 低 PLQY 也可能来自无效内转换，因此不能将 \(1-\Phi_{\rm PL}\) 直接当作 \(\Phi_{\rm ISC}\)。
- ISC 产率由 0.54 到 0.99 仅提高约 1.83 倍，上转换提高 7.35 倍还包含 TTET、三重态积累、双分子湮灭和浓度优化等共同作用。

另外，Br-MR 与 BNCzBr 是不同论文中的不同结构。这里证明的是重原子设计的跨场景筛选逻辑，不能声称同一个 Br-MR 分子已被直接转用于上述 TTA-UC 实验。

---

## 5.3 跨论文比较上转换量子产率，必须统一两种理论上限

TTA-UC 最理想情况下需要两个被吸收的低能光子，才能产生一个高能光子。

### 口径 A：理论上限 50%

\[
\Phi_{\rm UC}
=\frac{N_{\rm emitted,UC}}
{N_{\rm absorbed}}
\]

因此

\[
\Phi_{\rm UC,max}=0.5
\]

### 口径 B：归一化理论上限 100%

\[
\Phi'_{\rm UC}=2\Phi_{\rm UC}
\]

因此

\[
\Phi'_{\rm UC,max}=1
\]

换算后：

| 体系 | 原文报告值 | 50% 上限口径 | 100% 上限口径 |
|---|---:|---:|---:|
| BNCz/TIPS-Nph | 1.7%，归一化 | 0.85% | 1.7% |
| BNCzBr/TIPS-Nph | 12.5%，归一化 | 6.25% | 12.5% |
| BNS/perylene | 1.5%，50% 上限 | 1.5% | 3.0% |
| BNS/TIPS-BEA | 2.9%，50% 上限 | 2.9% | 5.8% |
| BNOSe/DPA 的 TTA 通道 | 19.3%，100% 上限 | 9.65% | 19.3% |

其中 Li 等 BNS 研究为 721 nm 激发，氩饱和甲苯，10 μM BNS 分别配合 210 μM perylene 和 50 μM TIPS-BEA，阈值分别为 125、165 mW/cm²。

这也说明阈值较低不保证饱和量子产率更高。

**出处：**

- Wiki `gou-bnczbr-upconversion-thesis`；PDF `gou-bnczbr-upconversion-thesis.pdf#page=52`、`#page=56`。
- Wiki `li-2023-bns-upconversion`、`upconversion-threshold` [^1][^2]；PDF `li-2023-bns-upconversion.pdf#page=1` 明示 upper limit 50%，`#page=3`、`#page=4`。
- Wiki `yi-bnose-dual-thesis`；PDF `yi-bnose-dual-thesis.pdf#page=45` 明示两种通道的原文上限。

对于后面讨论的单光子 SPA-UC，每次事件只需要一个入射光子，本身具有 100% 的单光子量子产率上限，不能套用 TTA 的乘二换算。

---

## 5.4 外重原子效应为什么可能产生相反影响？

光敏剂分子内共价引入 Br 的内部重原子效应 iHAE，可以有针对性地增强敏化剂 ISC。

含卤溶剂产生的外重原子效应 eHAE 则可能同时影响敏化剂、湮灭剂及各自激发态。

在 BNCzBr/TIPS-Nph 体系中：

| 溶剂 | 观测现象 |
|---|---|
| 甲苯 Tol | 归一化 \(\Phi'_{\rm UC}=12.5\%\) |
| 氯苯 ClB | TIPS-Nph 自身荧光增强，但体系 \(\Phi'_{\rm UC}\) 降至 8.9% |
| 1,2,4-三氯苯 TCB | TIPS-Nph 荧光显著猝灭 |
| 溴苯 BrB | TIPS-Nph 荧光显著猝灭 |

在氯苯中，BNCzBr 的摩尔消光系数降低至

\[
1.81\times10^4\ \mathrm{M^{-1}cm^{-1}}
\]

单重态氧产率从 0.84 降至 0.71。

最终归一化 UC 效率相对损失：

\[
1-\frac{8.9}{12.5}=28.8\%
\]

论文认为溶剂极性等因素也可能参与其中。由此可见，外重原子环境不能简单等同于增强敏化剂内部 ISC 的有效结构修饰。

**出处：** Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled` [^6]；PDF `gou-bnczbr-upconversion-thesis.pdf#page=56`、`#page=57` Figures 3.11–3.12、`#page=58`。

---

# 六、640 nm 激发 BNOSe/DPA 出现两条上转换带，如何严格鉴别？

易凯硕士论文的 BNOSe/DPA 是本问题中最关键的双通道案例。

## 6.1 首先确定发射体和能量收支

实验采用：

- 激发波长 640 nm，即约 1.94 eV；
- BNOSe 浓度 0.02 mM；
- DPA 浓度 0.9 mM；
- 脱氧 1,2-二甲苯溶液。

出现两条发射带：

| 参数 | 蓝紫发射 | 红橙发射 |
|---|---:|---:|
| 发射峰 | 412 nm | 617 nm |
| 发射能量 | 3.01 eV | 2.01 eV |
| 反斯托克斯能量增益 | 1.07 eV | 0.07 eV |
| 对应发光物质 | DPA | BNOSe |
| 机理归属 | TTA-UC | SPA-UC |
| 原文量子产率 | 19.3% | 13.4% |

BNOSe 的特征吸收峰为 594 nm，即 2.09 eV，摩尔消光系数为

\[
5.2\times10^4\ \mathrm{M^{-1}cm^{-1}}
\]

其正常荧光峰正好为 617 nm，说明这条上转换带来自 BNOSe 本身。
412 nm 峰则对应 DPA 的荧光。

这里的 1.07 eV 是光子能量差，而非简单把 \(640-412=228\) nm 当作线性的能量增益。

**出处：** Wiki `yi-bnose-dual-thesis`、`halogen-mr-upconversion-vs-oled` [^7]；PDF `yi-bnose-dual-thesis.pdf#page=45`、`#page=49` Figure 4.4、`#page=50` Figure 4.6。

---

## 6.2 判据一：激发功率依赖，区分双分子和单光子过程

拟合

\[
I_{\rm UC}\propto P^n
\]

在低激发功率下，TTA-UC 需要两个湮灭剂三重态相遇，通常具有近二次依赖。高功率下湮灭占主导，斜率趋近 1。

原始数据如下：

| 发射带 | 实测双对数斜率 | 含义 |
|---|---|---|
| 412 nm | **2.08 → 1.68** | 出现双分子 TTA 的二次向线性过渡 |
| 617 nm | **1.06** | 全测试范围内近单光子线性响应 |

一个重要细节是，BNOSe 在 640 nm 吸收较弱，达到完全线性区所需功率超过了激光器上限。因此该研究实际测得的是 **2.08→1.68**，不能改写成已经完整实测 2→1。

同时，仅观察到斜率约为 1 也不足以独立证明 SPA，因为 TTA 在高激发功率下同样可能呈线性。

**出处：** Wiki `yi-bnose-dual-thesis`；PDF `yi-bnose-dual-thesis.pdf#page=51` Figure 4.7e–f、`#page=52`。

---

## 6.3 判据二：氩气/空气对照，识别三重态参与

分子氧可以有效猝灭有机三重态。

实验结果：

| 实验条件 | 412 nm | 617 nm |
|---|---|---|
| Ar 脱氧 | 强发射 | 强发射 |
| 空气 | 完全猝灭 | 几乎不变 |

因此：

- 412 nm 发射依赖长寿命三重态积累；
- 617 nm 发射对三重态猝灭不敏感，支持直接单光子热辅助过程。

氧响应是该双通道体系中区分两条带的重要证据，但仍需配合瞬态动力学进行归属。

**出处：** Wiki `halogen-mr-upconversion-vs-oled` [^7]、`yi-bnose-dual-thesis`；PDF `yi-bnose-dual-thesis.pdf#page=53`、`#page=54` Figure 4.11。

---

## 6.4 判据三：瞬态吸收直接证明 TTET

这一步可以把“某个发射带具有二次功率响应”进一步落实到具体的三重态传递链条。

### BNOSe 本身

在 532 nm 激发的瞬态吸收实验中：

- BNOSe 三重态寿命约 **18 μs**；
- 580 nm 出现基态漂白；
- 380、460、650 nm 的正吸收带具有相同衰减动力学，对应 \(T_1\rightarrow T_n\) 吸收。

能量匹配方面：

\[
E_T(\mathrm{BNOSe})=1.75\ \mathrm{eV}
\]

\[
E_T(\mathrm{DPA})=1.72\text{–}1.76\ \mathrm{eV}
\]

两者能量接近，有利于 TTET。

### 加入 DPA 后

- BNOSe 的三重态特征吸收被快速猝灭；
- 出现 425、455 nm 长寿命新吸收带；
- 660 nm 的敏化剂信号衰减时间为 **2.4 μs**；
- 455 nm 的受体信号增长时间为 **2.2 μs**。

两者时间尺度相符，说明敏化剂三重态消失与 DPA 三重态生成具有同步关系。

通过 Stern–Volmer 分析，原文还报告：

\[
k_q=4.9\times10^9\ \mathrm{M^{-1}s^{-1}}
\]

在 0.9 mM DPA 下：

\[
\Phi_{\rm TTET}=85\%
\]

这些结果直接支持

\[
{}^3\mathrm{BNOSe}^{*}+\mathrm{DPA}
\rightarrow
\mathrm{BNOSe}+{}^3\mathrm{DPA}^{*}
\]

再结合 412 nm 发射的近二次功率响应，构成 TTA-UC 的较完整证据链。

注意 TAS 采用 532 nm 激发，图注中该项实验的 BNOSe 浓度为 0.01 mM。不能把它与 640 nm、0.02 mM 的稳态 UC 光谱实验混成完全相同的测量条件。

**出处：** Wiki `yi-bnose-dual-thesis`；PDF `yi-bnose-dual-thesis.pdf#page=51` Figures 4.7–4.8、`#page=52` Figure 4.9。

---

## 6.5 判据四：温度依赖与活化能匹配，确认 617 nm 的 SPA-UC

单光子热辅助上转换可以由基态高振动态的热布居实现：

\[
S_0(v=1)+h\nu_{640}
\rightarrow S_1
\rightarrow S_0+h\nu_{617}
\]

论文在约 **190–300 K** 范围研究了 BNOSe 的温度依赖发射，发现随温度升高，617 nm 上转换发射增强。

采用 Arrhenius 关系

\[
I_{\rm SPA}\propto
\exp\left(-\frac{E_a}{k_BT}\right)
\]

拟合得到

\[
E_a=0.06\ \mathrm{eV}
\]

而 640 nm 入射光子与 617 nm 发射光子之间的能量差为

\[
2.01-1.94=0.07\ \mathrm{eV}
\]

两者只差 0.01 eV，支持由基态高振动态提供剩余能量的 SPA-UC 机制。

该温变实验图注采用 0.02 mM BNOSe 的甲苯溶液。正文对温变光谱和活化能分析分别出现空气和氮气饱和条件描述，因此应保留原文条件差异，不能把整组温变数据统一标为脱氧的 BNOSe/DPA 双组分实验。

**出处：** Wiki `yi-bnose-dual-thesis`；PDF `yi-bnose-dual-thesis.pdf#page=52`、`#page=53` Figure 4.10。

---

## 6.6 判据五：排除将热激活上转换误认成 TADF

这是 MR 含硒体系特别容易出现的误判。

BNOSe 具有重原子，存在长寿命三重态，而且 617 nm 发射随温度升高而增强。这三点本身都不足以证明 TADF。

原始论文还给出：

- 正常荧光峰 617 nm，约 2.01 eV；
- 77 K 磷光峰 710 nm，约 1.75 eV；
- 由峰值估计的单三重态能隙为 0.26 eV；
- 氩气环境下的时间分辨 PL 没有观察到延迟荧光分量；
- 常规荧光对空气中的氧不敏感。

其中 TR-PL 使用 BNOSe 浓度 0.01 mM，激发波长 470 nm。

因此，这一体系可以高效形成三重态并将其转移给 DPA，同时没有可观察的自身 TADF。617 nm 热激活信号对应的是基态振动态热布居辅助吸收。

还应区分两个不同能垒：

| 能量尺度 | 数值 | 对应过程 |
|---|---:|---|
| 单三重态能隙 | 0.26 eV | BNOSe 荧光和磷光峰值差 |
| SPA 活化能 | 0.06 eV | 基态高振动态热布居 |
| 光子能量缺口 | 0.07 eV | 640 nm 激发至 617 nm 发射 |

如果将 0.06 eV 直接解释为 RISC 热激活能，就会混淆两套完全不同的物理过程。

**出处：** Wiki `yi-bnose-dual-thesis`、`halogen-mr-upconversion-vs-oled`；PDF `yi-bnose-dual-thesis.pdf#page=49` Figure 4.4、`#page=50` Figure 4.5、`#page=53` Figure 4.10、`#page=54` Figure 4.11。

---

# 七、面向新分子设计的综合筛选建议

基于上述实测配对，可以建立以下分场景筛选框架。

| 筛选指标 | 直接 MR-TADF OLED | 双组分 TTA-UC 光敏剂 |
|---|---|---|
| 自身 PLQY | 需要高 | 可以较低，但须确认损失流向 |
| \(\Phi_{\rm ISC}\) | 与辐射和回收分支共同优化 | 通常希望较高 |
| \(k_r^S\) | 高值有利于及时辐射逃逸 | 过强可能竞争三重态形成 |
| \(k_{\rm RISC}\) | 结合逃逸概率及有效寿命评价 | 需防止与 TTET 过度竞争 |
| 三重态寿命 | 限制高密度下的过度积累 | 应足以支持扩散和能量转移 |
| 化学键稳定性 | 尤其关注激发态和带电态弱键 | 同时关注光稳定性及反应性 |
| 关键终端指标 | 高亮 EQE、滚降、实测 LT50 | \(\Phi_{\rm UC}\)、\(I_{\rm th}\)、TTET 效率 |
| 必要控制实验 | 同主体、同浓度、同亮度、同寿命终点 | 氧响应、功率依赖、TAS、TR-PL、温变 |

综合上述证据，最有价值的设计启示有三条。

**第一，动力学优化应从单独追求 \(k_{\rm RISC}\)，转向联合优化 \(k_{\rm RISC}\)、\(k_{\rm ISC}\)、\(k_r^S\)、有效逃逸概率及实际 \(\tau_{\rm DF}\)。** DBSeBN 和 BCzSe-G 已经证明，近百倍的表观 RISC 提升可能只对应两三倍的有效寿命改善。

**第二，含硒 OLED 应优先考虑能兼顾自旋耦合与化学稳定性的成环方式。** 当前配对证据中，刚性平面五元二苯并硒吩尤其值得关注，其 277.9 kJ/mol 的结构单元 C–Se BDE 和 DBSe-BN 的 1341 h 实测直接器件 LT50，构成了比单独报告百万级 RISC 更有说服力的联合证据。

**第三，重原子造成的强 ISC 分流可以成为另一应用场景的优势。** Br-MR 的直接器件亮度崩塌与 BNCzBr 的上转换效率逆袭，展示了两套不同的分子选择目标。对于含硒红光上转换体系，还必须通过功率斜率、氧响应、三重态转移、温变活化能和时间分辨荧光共同确定机制，才能避免把 SPA-UC 或 TTA-UC 误报为自身 TADF。

---

**取证说明：** 本回答采用指定 Wiki 专题及论文词条定位，并通过 PyMuPDF 回查本地原始 PDF。所指定 Wiki 根目录下未发现 `directory.json`，因此使用 `page/*.md` 和只读 Desk8 数据库定位，未使用外部网页或评测目录。公式推导、倍数、保持率及单位换算均为依据上述原表的重新计算。未独立获得的完整微观速率、断键反应速率、未报告寿命终点及缺失亮度数据，当前通道未记载该项，未以推测值补齐。