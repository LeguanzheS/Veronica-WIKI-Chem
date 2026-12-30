---
page_id: xu-2024-pcp-dikta.md
title: '[2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED'
aliases:
  - PCP-DiKTa
  - Czp-DiKTa
  - Xu 2024 planar-chiral DiKTa
  - 10.1002/adfm.202402036
keywords:
  - 平面手性
  - '[2.2] 对环芳烷'
  - 圆偏振发光
  - 羰基 MR-TADF
  - DiKTa
  - SRCT
  - LRCT
  - 26DCzPPy
  - OLED
---

# [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED

## 简介

::: wiki-intro
Xu 等报道 PCP-DiKTa 和 Czp-DiKTa，比较供体电子作用、甲苯和 26DCzPPy 膜动力学、圆偏振光致发光及真空 OLED。
:::

::: wiki-infobox
- 版本：期刊正式版[^1]
- DOI：10.1002/adfm.202402036[^1]
- 原文篇幅：9 页（PDF）[^1]
:::

## 设计和计算证据

以羰基 DiKTa 为共同发光骨架，分别接入 [2.2] 对环芳烷（PCP）和含氮的 carbazolophane（Czp）。末步收率 48%/66%，5% 失重温度 390/362 °C。PBE0/6-31G(d,p) 气相基态优化给供体与 DiKTa 二面角 47.6°/57.5°、HOMO/LUMO −5.94/−2.24 与 −5.57/−2.36 eV。Czp 主要承担 HOMO，两个衍生物的 LUMO 均主要在 DiKTa。脱气 DCM 中的 DPV 氧化/还原峰依次为 1.58/−1.29 与 1.14/−1.27 V；相对氧化电位的变化支持 Czp 更强供电子。§2.1–2.2[^2] · §2.3，DPV[^3]

SCS-CC2/cc-pVDZ 气相结果列在 Figure 2。S₁/T₁/S₂/T₂ 分别是 3.38/3.11/3.81/3.41 eV（PCP）和 3.30/3.06/3.79/3.41 eV（Czp），S₀→S₁ 振子强度 0.24/0.22。作者将 S₁/T₁ 主要归为 SRCT、S₂ 为 n–π*、T₂ 密度主要在供体上。优化 T₁ 构型下，PCP/Czp 的 S₁–T₂ SOCME 为 4.15/0.45 cm⁻¹，S₁–T₁ 为 0.27/0.26 cm⁻¹；它们属于理论矩阵元。Czp 的溶液正溶致变色更强，THF 与乙酸乙酯中有作者归属为 SRCT/LRCT 的双发射。Figure 2 与结果[^3] · 溶剂效应续段[^4]

## 溶液、旋涂膜和手性信号

| 材料 | 298 K 甲苯吸收/PL，溶液 FWHM | 甲苯 PLQY 脱气/暴氧；PL 寿命 | 77 K 甲苯 S₁/T₁/ΔEₛₜ | 2 wt% 26DCzPPy PL / FWHM | 2 wt% 膜 PLQY（N₂/空气） | 2 wt% 膜 τp/τd，k_RISC | 77 K 膜 ΔEₛₜ |
|---|---|---|---|---|---|---|---|
| PCP-DiKTa | 444 / 469 nm，37 nm | 36/32%，6.2 ns | 2.67/2.51/0.16 eV | 477 / 44 nm | 93/66% | 6.4 ns / 179 μs，3.01 × 10⁴ s⁻¹ | 0.19 eV |
| Czp-DiKTa | 446 / 505 nm，66 nm | 37/30%，13.9 ns | 2.57/2.44/0.13 eV | 501 / 66 nm | 99/73% | 11.7 ns / 140 μs，4.41 × 10⁴ s⁻¹ | 0.17 eV |

甲苯 TRPL 中未检测到延迟组分。薄膜真空复指数衰减中，随温度升高延迟分量上升；作者由此支持 TADF。τp 测量的激发波长在 Table 1 注 c 写 379 nm，Figure 4 图注写 375 nm，寿命保留原表数值。5 wt% 光物理膜另报 PCP/Czp ΦPL 83/97%。溶液带宽[^3] · Figure 3[^4] · Table 1 和 Figure 4[^5] · 5 wt% 膜段[^6]

两对对映体在 10⁻⁴ M 甲苯中都有镜像 ECD。正文报告第二洗脱体 PCP 在 309/343/371 nm 的 Δε 分别为 −46/+1.3/+3.2 M⁻¹ cm⁻¹；Czp 在 287/306/318/354/367/377/393/452 nm 对应 −13.7/+10/−4.9/−1.9/−1.7/+2/+6.8/+2.5。1st/2nd 是手性 HPLC 洗脱顺序。Czp 在室温稀甲苯（444 nm 激发）于约 507 nm 有可辨镜像 CPL，第一/第二洗脱体的 g_PL 约 −4/+4 × 10⁻⁴。PCP 在相同实验中没有清楚 CPL，正文讨论了其约 445 nm 弱 ECD 的低能吸收带。本地主文未列器件 g_EL。§2.4[^5] · Figure 5[^6]

## 真空沉积器件

堆栈为 ITO/HATCN (5 nm)/TAPC (45 nm)/mCP (5 nm)/26DCzPPy:发射体 (20 nm)/TmPyPB (45 nm)/LiF (1 nm)/Al (100 nm)。Table 2 给 2、5 wt% 四套器件；10、15 wt% 的作者数据在 SI Figure S22。§2.5 给开启电压概述 3.8–4.1 V，Table 2 最后一行实际印为 4.2 V，以下保留逐行表值。正文未列运行寿命，EQE 按峰值、100 和 1,000 cd/m² 读取。堆栈和浓度[^6] · Figure 6 / Table 2[^7]

| 发射体 / EML wt% | EL 峰 / FWHM (nm) | 开启电压 (V) | 最大亮度 (cd/m²) | EQE max / 100 / 1,000 (%) | CIE (x, y) |
|---|---|---:|---:|---|---|
| PCP-DiKTa 2 | 489 / 53 | 3.9 | 5,558 | 25.7 / 19.1 / 8.7 | (0.162, 0.450) |
| PCP-DiKTa 5 | 490 / 61 | 3.8 | 3,248 | 20.5 / 16.3 / 6.9 | (0.225, 0.480) |
| Czp-DiKTa 2 | 505 / 63 | 4.1 | 11,536 | 27.8 / 23.1 / 15.0 | (0.214, 0.563) |
| Czp-DiKTa 5 | 518 / 69 | 4.2 | 10,689 | 29.2 / 25.9 / 17.1 | (0.256, 0.610) |

Czp 同系列在两个所列掺杂条件下都保持较高的 1,000 cd/m² EQE，也伴随 EL 变长波和谱带增宽。比较 2/5 wt% 时须同时保留光物理膜与器件条件。Figure 6 / Table 2[^7]

## 与库内文献的关系

- [[hall-2020-mes3dikta|Hall 的 DiKTa / Mes₃DiKTa]] 是正文 Ref. 16；其 DiKTa 甲苯寿命与本文 26DCzPPy 膜的测量条件不同。Xu，§2.3[^4] · Hall，§2.2[^8]
- [[wu-2023-dobdikta|Wu 的 DOBDiKTa]] 是 Ref. 13；242 μs 来自 Wu 的 mCP 中 1.5 wt% 的 DiKTa 对照膜。这项早期结果提供参照，不计入当前薄膜系列。Xu，§2.3[^5] · Wu，Table 2[^9]
- [[liao-2023-czp-cp|Liao 的 Czp-tBuCzB / Czp-POAB]] 是 Ref. 12；共享 Czp 平面手性单元和器件主体的研究背景，两种含硼核心与羰基 DiKTa 不同，并实际测试了圆偏振 EL。Xu，引言[^10] · Liao，Figure 5[^11]
- [[bahirat-2026-pcp-review|Bahirat 的平面手性综述]] 在 Fig. 9 与 Table 4 收录 42/43。该表给 Czp-DiKTa ΦPL 96%，Xu 正文为 2 wt% 膜 99%（N₂）/73%（空气），5 wt% 膜另述 97%；保留 Xu 的条件和值。Bahirat，Table 4[^12] · Xu，Table 1[^5] · Xu，§2.5[^6]
- [[wang-2025-rbnn-helicity-preprint|Wang 的红色螺旋 BNN 预印本]] 与 [[zhang-2025-2czphqao-preprint|Zhang 的羰基 2CzPhQAO 预印本]] 均直接引用此 DOI；各自报告独立发射体及实验。Wang，Ref. 20[^13] · Zhang，Ref. 49[^14]

## 期刊封面

查看 2024 年第 34 卷第 47 期封面（PDF）[^15]。单页封面的题名和卷期与本文对应，文件元数据标为 2470279。研究正文的文章号为 2402036，实验数据请引用正文。

## 学位论文中的对应内容

[[xu-cp-tadf-thesis|Yan Xu 的学位论文]]将第 2 章与本文关联。见学位论文第 80 电子页的贡献或发表说明[^16]。引用时应区分两个版本，共用的实验数据只计一次。

## 同一研究的对照文件

- 预印本（PDF，19 页，馆藏编号 0318）[^17]

该研究只计一次。核对图表时请使用各条数据所引文件的页码。

::: wiki-sources
[^1]: Yan Xu、Hassan Hafeez 等，*Advanced Functional Materials* 34(47), 2402036 (2024)。[主文 PDF](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/adfm.202402036) · [作者研究数据题录](https://doi.org/10.17630/44d40b58-448d-4e10-baf0-73e2c35dc341)。电子页 e1–e9 与原刊页脚「1–9 of 9」一致。Wiley 列有原版 SI；此次正文的 S17–S22、Tables S2–S4 及高掺杂器件内容限于来源页的明确转述。[期刊正文与补充材料目录](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.202402036)
[^2]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[§2.1–2.2](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=3)，电子页 3。
[^3]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[§2.3，DPV](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=4)，电子页 4。
[^4]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[溶剂效应续段](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=5)，电子页 5。
[^5]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[Table 1 和 Figure 4](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=6)，电子页 6。
[^6]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[5 wt% 膜段](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=7)，电子页 7。
[^7]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[Figure 6 / Table 2](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=8)，电子页 8。
[^8]: DiKTa 与 Mes3DiKTa 的外围位阻及器件对照，[Hall，§2.2](../raw/imports/papers/hall-2020-mes3dikta.pdf#page=6)，电子页 6。
[^9]: DOBDiKTa 的硼／羰基融合与三种主体，[Wu，Table 2](../raw/imports/papers/wu-2023-dobdikta.pdf#page=5)，电子页 5。
[^10]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED，[Xu，引言](../raw/imports/papers/xu-2024-pcp-dikta.pdf#page=2)，电子页 2。
[^11]: 平面手性 Czp 发射体的蓝绿圆偏振器件，[Liao，Figure 5](../raw/imports/papers/liao-2023-czp-cp.pdf#page=5)，电子页 5。
[^12]: 对环芳烷平面手性的 OLED 综述，[Bahirat，Table 4](../raw/imports/papers/bahirat-2026-pcp-review.pdf#page=16)，电子页 16。
[^13]: RBNN 双杂螺烯的外围调控与红光圆偏振计算，[Wang，Ref. 20](../raw/imports/papers/wang-2025-rbnn-helicity-preprint.pdf#page=27)，电子页 27。
[^14]: 2CzphQAO 树枝状包覆的溶液加工深蓝器件，[Zhang，Ref. 49](../raw/imports/papers/zhang-2025-2czphqao-preprint.pdf#page=15)，电子页 15。
[^15]: [查看 2024 年第 34 卷第 47 期封面（PDF）](../raw/imports/topics/xu-2024-pcp-dikta-cover.pdf#page=1)，电子页 1。
[^16]: Xu 博士论文：平面手性、空间重原子效应和桥接设计，[学位论文第 80 电子页的贡献或发表说明](../raw/imports/papers/xu-cp-tadf-thesis.pdf#page=80)。
[^17]: [2.2] 对环芳烷修饰 DiKTa：平面手性、CPL 与 OLED（相关文件），[预印本（PDF，19 页，馆藏编号 0318）](../raw/imports/papers/xu-2024-pcp-dikta-version-0318.pdf#page=1)，电子页 1。
:::
