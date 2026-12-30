---
page_id: wang-2025-picz-tfb-tpt.md
title: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件
aliases:
  - Shuxin Wang
  - pICz-TFB
  - pICz-TPT
  - m4TCzPhBN
  - Diindolocarbazole
keywords:
  - 双吲哚咔唑
  - 蓝光
  - SRCT
  - LRCT
  - RISC
  - TADF 敏化
  - EQE 滚降
---

# pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件

## 简介

::: wiki-intro
Wang 等在双吲哚咔唑骨架上比较不同受体，分别测量薄膜动力学、直接和敏化器件。
:::

::: wiki-infobox
- DOI：10.1021/acsami.5c05420[^1]
- 原文篇幅：9 页（PDF）[^1]
:::

pICz-TPT 在 1 wt% PPF 膜中报告约为 pICz-TFB 11.4 倍的 k_RISC，直接 OLED 的峰值 EQE 也从 2.2% 到 14.4%，同时较宽的发射带在该直接器件达到 48 nm。本文还独立测试 m4TCzPhBN 敏化器件。

## 结构、计算及身份核对

共用带叔丁基的刚性 pICz 母核，挂接弱受体对三氟甲基苯基或较强受体三苯基三嗪。Suzuki–Miyaura 偶联并脱卤构成不对称的单芳基侧翼产物，末步分离收率 pICz-TFB 73%、pICz-TPT 78%。主文 §2.2 的 pICz-TPT MALDI 条目复用 pICz-TFB 的含氟分子式，同时给出 935.493/935.354 的计算/实测 m/z，与所画三嗪结构须分别看待。Figure 1 与实验段起始[^2] · 实验段续[^3] · Scheme S1[^4]。

B3LYP/6-31G(d) DFT/TD-DFT 的 S₁/T₁（eV）分别为 3.03/2.65 和 2.66/2.65，计算 ΔE_ST 为 0.38 和 0.01 eV，S₁–T₁ SOC 为 0.01 和 0.73 cm⁻¹。两者最低三重态均主要在 pICz；作者依据轨道分析将 pICz-TFB 的 S₁ 归为 SRCT 为主、pICz-TPT 归为 LRCT 为主。实验 ΔE_ST 分别是 0.33 和 0.25 eV，和计算模型分别记录。Figure 2[^3] · Figure 3[^5]。

## 甲苯光谱和 1 wt% PPF 薄膜

| 终端 | 稀甲苯 PL / FWHM（nm） | S₁ / T₁ / ΔE_ST（eV） | PPF 膜 PLQY（%） | PPF 膜 τp / τd（ns / ms） | 膜 k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- |
| pICz-TFB | 438 / 18 | 2.81 / 2.48 / 0.33 | 50 | 6.72 / 1.43 | 9.71 × 10² |
| pICz-TPT | 449 / 44 | 2.73 / 2.48 / 0.25 | 58 | 4.08 / 0.25 | 1.11 × 10⁴ |

甲苯 1×10⁻⁵ mol/L 的两列吸收均为 363、430 nm。溶剂从甲苯换成二氯甲烷时，pICz-TPT 的 PL 峰按正文红移 77 nm，pICz-TFB 的移动较小。动力学使用 1 wt% PPF 二元光物理膜，延迟比例按正文分别为 28%、64%。SI Table S2 提供精确 k_r、k_nr、k_ISC、k_RISC，历史比较见 Table S1。后者把正文转引的 1.5×10² s⁻¹ 放在 tBisICz 行，历史 pICz 行留空，归属差异保留。主文 Table 1[^5] · 溶剂与薄膜动力学叙述[^6] · 动力学续[^7] · SI e10–11 方法及 Tables S1/S2[^8]。

CV 的 HOMO/LUMO（eV）分别为 −5.35/−2.54、−5.32/−2.53。主文脚注印为 HOMO−Eg，SI 明确为 HOMO 加光学能隙，后者与表列数值相符。此单位和计算不与 Figure 2 的 DFT 能级合并。氮气 TGA 测得 5% 失重温度 473、542 °C。Table 1 和 §3.3[^5] · SI e9 测定条件和符号[^9]。

## 直接发光与超荧光器件

两组均为 ITO/TAPC(30)/TCTA(5)/mCP(5)/EML(20)/PPF(5)/Bphen(30)/LiF(0.5)/Al(150)，厚度为 nm。直接组 EML 为 PPF:1 wt% 终端，超荧光组在相同名义层序加入 30 wt% m4TCzPhBN。§3.5 与 SI S13–S15 使用三元薄膜的组合证据说明能量转移，衰减曲线没有逐样品给出拟合寿命常数。表题和部分图注出现 pICz-TPB 字样，Table 2 行名、Figure 1 和补充材料都为 pICz-TFB，按此归档并保留原文异文。

| 器件 | 终端 | EL / FWHM（nm） | CIE (x, y) | EQE 峰值 / 100 / 1000 cd/m²（%） |
| --- | --- | --- | --- | --- |
| 直接 | pICz-TFB | 441 / 21 | (0.15, 0.04) | 2.2 / — / — |
| 直接 | pICz-TPT | 445 / 48 | (0.17, 0.16) | 14.4 / 2.9 / — |
| 超荧光 | pICz-TFB | 443 / 26 | (0.15, 0.06) | 12.0 / 6.4 / 2.5 |
| 超荧光 | pICz-TPT | 447 / 58 | (0.16, 0.16) | 24.2 / 12.3 / 4.3 |

“—”按表为未报告。SI Table S3 给超荧光 TFB/TPT 在 100 cd/m² 的滚降 47/49%，在 1,000 cd/m² 的滚降 79/82%。旧 pICz 的超荧光 Table S3 对照列是引用前作。此处两款新 HF 器件的较高亮度 EQE 和滚降相较其峰值是两个指标。Figure 4 和掺量图注[^6] · Table 2 与器件层序[^7] · 三元膜曲线[^10] · SI Table S3[^11]。

## 相关论文

- [[hall-2022-diicz|DiICzMes₄]] 和 [[patil-2021-bisicz|tBisICz 系列]]是本文 Ref. 37 和 38。比较位阻、骨架与自旋–振动路径时须对照前作原条件。
- [[zhang-2020-t-dabna|m4TCzPhBN 原始敏化研究]]是本文 Ref. 48，敏化剂相同，终端和 EML 配方各自保留。
- [[kang-2025-diczf|ICzF / DICzF]]提供同类骨架刚化和稠合取向的另一方法，和本篇外围受体路线形成结构对照。

::: wiki-sources
[^1]: Shuxin Wang 等，*ACS Applied Materials & Interfaces* 17（2025），31192–31200。原题 *Excited-State Engineering toward Accelerated Reverse Intersystem Crossing in Diindolocarbazole-Embedded Multiple-Resonance Emitters for High-Performance Blue OLEDs*。[DOI](https://doi.org/10.1021/acsami.5c05420) · [正式主文](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=1)。 核对 9 页正式主文和 15 页官方原生补充 PDF。补充文件由 ACS Figshare 以补充 DOI 10.1021/acsami.5c05420.s001 发布，保留原始字节。各数字证据分别指向主文或补充文件的电子页。[主文 Associated Content](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=7) · [官方补充PDF](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=1) · [ACS Figshare 元数据](https://doi.org/10.1021/acsami.5c05420.s001)。
[^2]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件，[Figure 1 与实验段起始](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=2)，电子页 2。
[^3]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件，[实验段续](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=3)，电子页 3。
[^4]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件（补充材料），[Scheme S1](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=3)，电子页 3。
[^5]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件，[Figure 3](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=4)，电子页 4。
[^6]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件，[溶剂与薄膜动力学叙述](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=5)，电子页 5。
[^7]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件，[动力学续](../raw/imports/papers/wang-2025-picz-tfb-tpt.pdf#page=6)，电子页 6。
[^8]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件（补充材料），[SI e10–11 方法及 Tables S1/S2](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=11)，电子页 11。
[^9]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件（补充材料），[SI e9 测定条件和符号](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=9)，电子页 9。
[^10]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件（补充材料），[三元膜曲线](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=13)，电子页 13。
[^11]: pICz-TFB 与 pICz-TPT 的受体调控、RISC 及敏化器件（补充材料），[SI Table S3](../raw/imports/papers/wang-2025-picz-tfb-tpt-si.pdf#page=14)，电子页 14。
:::
