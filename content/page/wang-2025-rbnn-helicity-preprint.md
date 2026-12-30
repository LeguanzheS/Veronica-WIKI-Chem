---
page_id: wang-2025-rbnn-helicity-preprint.md
title: RBNN 双杂螺烯的外围调控与红光圆偏振计算
aliases:
  - Xianjie Wang 2025
  - RBNN 双杂螺烯计算
  - RBNL
  - RBNL1
  - SSRN 5391156
keywords:
  - 计算
  - CP-MR-TADF
  - 双杂螺烯
  - 圆偏振光致发光
  - 跃迁偶极
  - 苯并咔唑
  - SSRN
---

# RBNN 双杂螺烯的外围调控与红光圆偏振计算

## 简介

::: wiki-intro
核对八个模型的模拟发射、|g_PL| 和自旋轨道耦合，并连接 SSRN 预印本与期刊版。
:::

::: wiki-infobox
- 版本：SSRN 预印本（2025）；同项工作正式发表于 Dyes and Pigments 246（2026），113313[^1]
- 原文篇幅：32 页（PDF）[^1]
:::

## 版次与模型

本地文件是 SSRN 5391156 的 32 页预印本，具有独立的 SSRN 书目 DOI。对应的期刊论文由 *Dyes and Pigments* 246（2026），113313 发表。下文按本地预印本表图引用模拟结果。[^2][^3]

作者选取含杂[6]／杂[7]螺烯的 RBNN 为母体，在 RBNN1 中引入双侧 B–N 共价连接，在第二组通过 B–N 连接到杂[6]螺烯，在第三组将外围单元稠合入杂[7]螺烯。两组外围单元分别比较吩噁嗪、吩噻嗪及苯并咔唑。作者比较 MM 和 MP 构型后选取 MM 做后续模拟，并将八个外围叔丁基换成氢以降低计算成本。本文的 RBNN 计算模型与 Meng 等实验研究的带叔丁基母体 RBNN-tBu 应按结构区分。[^4][^5][^6]

## 模拟发射和圆偏振光致发光

电子页 11 的 Table 2 给出八个模型的发射峰、振子强度、重组能与无量纲发光不对称因子。各行主跃迁均标为 HOMO→LUMO，原表列标题带 (%)，括号却写 0.98（RBNL）或 0.99（其余七行）；此处保留原表小数，未自动换算为百分比。波长按 PBE0 溶剂模型（甲苯）报告，|g_PL| 指圆偏振光致发光的计算幅值。[^7][^8]

| 模型 | 计算发射峰（nm） | 振子强度 | 重组能（eV） | 计算 \|g_PL\|（×10⁻³） |
| --- | --- | --- | --- | --- |
| RBNN | 587 | 0.31 | 0.10 | 2.26 |
| RBNN1 | 552 | 0.20 | 0.15 | 3.15 |
| RBNO | 592 | 0.23 | 0.12 | 4.24 |
| RBNS | 589 | 0.29 | 0.11 | 1.71 |
| RBNL | 622 | 0.26 | 0.12 | 4.53 |
| RBNO1 | 609 | 0.27 | 0.11 | 2.35 |
| RBNS1 | 596 | 0.27 | 0.16 | 1.55 |
| RBNL1 | 604 | 0.27 | 0.12 | 4.21 |

RBNL 和 RBNL1 分别在所属组中给出最大的计算 |g_PL|。作者用跃迁电、磁偶极矩夹角与分量的同轴程度解释趋势，Fig. 4 展示了对映体的模拟镜像信号。Fig. 4e 对角差的标法需保留疑点。例如 RBNO 在 Table 1 的基态 φ₁、φ₂ 为 53.3°、61.1°，图中标为 φ₁−φ₂ 的红线却接近正 8°，与差值的大小相符。此处保留各角原值及 |g_PL|，角差相关性按作者的定性分析表述。电子页 11 正文把 RBNO、RBNO1 拼成 RNBO、RNBO1，材料名按 Fig. 1 和 Table 2。[^4][^9][^7][^8]

## 速率、参考实测和证据缺口

Fig. 5 给出 S₁–T₁、S₁–T₂ 的 SOC 与 MOMAP 计算的荧光辐射速率。RBNL 的对应值为 0.22、0.34 cm⁻¹ 和 2.07 × 10⁷ s⁻¹，RBNL1 为 0.06、0.49 cm⁻¹ 和 2.71 × 10⁷ s⁻¹。这些是可能的 RISC 通道及辐射速率证据。预印本未给各候选的实测 RISC、PLQY、g_EL、OLED 效率或工作寿命。[^10]

作者另引 Meng 等对 RBNN-tBu 的甲苯测试作为比较，该实验报告 PL 峰 617 nm、半峰全宽 38 nm。预印本给出这一实测对照的 |g_PL| 为 1.41 × 10⁻³，并对带叔丁基的参考分子另算 2.22 × 10⁻³。选入八模型表中的 RBNN 则是去叔丁基模型。该组计算候选的带宽讨论以振动和重组能为依据。[^6][^7][^8]

本地预印本电子页 7 的 Table 1 下缘截断。四个完整行、RBNL 基态四角及可辨识的 0.05 Å RMSD 已记录。电子页 9 提供第二组 RMSD 0.05–0.08 Å、第三组 0.09–0.13 Å。其余角度和 RMSD 需回到完整表或 SI。[^9]

## 与其他论文的关联

- [[yuan-2025-bbcz-bn|BBCz-BN／OBBCz-BN 的跃迁偶极夹角]]是直接引文 [6]。其测得的 OLED g_EL 可按器件和对映体条件回查。
- [[huang-2024-bn-tp-icz|BN-TP-ICz 杂八螺烯]]是直接引文 [25]，提供单个杂[8]螺烯绿光材料的光致和器件圆偏振对照。
- [[fan-2026-red-cp-preprint|NBNPO／NBOPO 外围给体预测]]同样研究外围调控后的模拟发射与圆偏振。Fan 等文末 [58] 指向 Wang 等的期刊版。

::: wiki-sources
[^1]: [原文电子页 1](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=1) · [题录来源](https://ssrn.com/abstract=5391156)
[^2]: Xianjie Wang、Ping Li 等 · [SSRN 记录](https://doi.org/10.2139/ssrn.5391156) · [电子页 1，题名及预印本标识](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=1)。
[^3]: Xianjie Wang 等，*Dyes and Pigments* 246（2026），113313 · [正式发表版](https://doi.org/10.1016/j.dyepig.2025.113313)。
[^4]: SSRN 预印本 · [电子页 5，Fig. 1，母体与三组结构](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=5)。
[^5]: SSRN 预印本 · [电子页 6，构型、泛函和实验参考分子](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=6) · [电子页 7，模型替换、SOC 和重组能软件](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=7)。
[^6]: SSRN 预印本 · [电子页 4，甲苯实验对照](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=4) · [电子页 29，参考文献 [30]](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=29) · [Meng 等实验原文](https://doi.org/10.1002/adma.202307420)。
[^7]: SSRN 预印本 · [电子页 11，Table 2](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=11) · [电子页 13，Fig. 3 与振动讨论](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=13)。
[^8]: SSRN 预印本 · [电子页 18，Fig. 4](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=18) · [电子页 19，g_PL 定义和母体对照](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=19) · [电子页 20，两角差与偶极分析](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=20)。
[^9]: SSRN 预印本 · [电子页 7，Table 1 角度和 RMSD](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=7) · [电子页 9，组内 RMSD 范围与 Fig. 2](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=9)。
[^10]: SSRN 预印本 · [电子页 21，Fig. 5，模拟 SOC 与 k_r](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=21) · [电子页 22，速率说明](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=22) · [电子页 23，补充信息清单](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=23)。现有附件未附 SI。
:::
