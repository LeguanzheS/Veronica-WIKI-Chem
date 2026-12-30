---
page_id: tsagaantsooj-2025-czbn-lasing.md
title: CzBN 外围叔丁基、苯基与有机激光
aliases:
  - CzBN-tBu（Tsagaantsooj 2025）
  - CzBN-Ph（Tsagaantsooj 2025）
  - Tuul Tsagaantsooj 2025
  - '0358'
  - 10.1002/anie.202504652
keywords:
  - CzBN
  - 外围位阻
  - ASE
  - DFB
  - 激发态吸收
  - mCBP
  - 分子聚集
index_blocks:
  - mr-concentration-evidence
---

# CzBN 外围叔丁基、苯基与有机激光

## 简介

::: wiki-intro
Tsagaantsooj 等对照无外围大基团的 CzBN、四叔丁基 CzBN-tBu 和四苯基 CzBN-Ph。材料身份按 Fig. 1 的稠合 B/N 骨架、SI Fig. S17b 的结构图定位。主文引言另有含 carbonitrile 的化学名称文本，与 Fig. 1 所绘的含硼骨架不符，保留图文定位。计算与光谱支持叔丁基抑制聚集和保持 ASE 相对稳定。苯基则增大计算振子强度，并伴随浓度增加时的聚集和发射展宽。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/anie.202504652[^4]
- 原文篇幅：9 页（PDF）[^4]
:::

## 从溶液到 mCBP 薄膜

| 样品 | 甲苯吸收／PL 峰／FWHM | 甲苯 PLQY，表注 a／充氮 | 主文 1 wt% mCBP 氩气膜 PL 峰／FWHM／PLQY | 1 wt% 膜 k_RISC |
| --- | --- | --- | --- | ---: |
| CzBN | 458／476／25.5 nm | 74%／100% | 484 nm／33.4 nm／83% | 0.91 × 10⁴ s⁻¹ |
| CzBN-tBu | 467／484／24.7 nm | 84%／100% | 490 nm／28.3 nm／80% | 0.60 × 10⁴ s⁻¹ |
| CzBN-Ph | 479／495／24.3 nm | 83%／100% | 503 nm／36.2 nm／73% | 0.95 × 10⁴ s⁻¹ |

稀甲苯浓度为 10⁻⁵ M。主文 Table 1 的三种溶液 τ_p 依次为 4.7／4.4／4.1 ns，k_r 为 1.6／1.9／2.0 × 10⁸ s⁻¹；补充 Table S1 的带星号溶液行给出 5.6／5.2／4.6 ns 和 1.79／1.92／2.16 × 10⁸ s⁻¹。表间差异分别保留。主文三种 ΔE_ST 为 0.15／0.16／0.13 eV，77 K 条件核自正文与 Fig. S1；SI Fig. S2 的 0.20／0.22／0.19 eV 是 STEOM-DLPNO-CCSD／def2-TZVP 计算。[^2][^5][^6]

补充 Table S1 有 0.6、1、3、6 wt% 的 mCBP 浓度序列，光谱与总 PLQY 按环境空气 298 K，延迟量子产率与寿命的表注为真空，按原列分别记录。1 wt% CzBN-Ph 的 PLQY 在空气表中为 78%，主文氩气表为 73%。CzBN 的 PL FWHM 从 30.3 增至 71.9 nm，CzBN-tBu 为 27.6 至 32.9 nm，CzBN-Ph 为 32.3 至 72.7 nm。AA-MD 给出的 RDF 是模型结果，可和实验浓度序列对照。[^3][^6]

表 S2 对 1 wt% CzBN-tBu 的 mCBP、mCP、mCP-CN 分别给出 PL 490／488／487 nm，FWHM 28／27／26 nm，PLQY 80%／78%／65%，FRET 速率 2.4／1.9／2.4 × 10⁹ s⁻¹。mCBP 的 FWHM 取整写 28 nm，表 S1 的 28.3 nm 保留为更精确读数。[^7]

## 光泵 ASE 与 DFB

ASE 测试为石英上的 100 nm mCBP 掺杂膜，用 337 nm、3.5 ns、20 Hz 氮气激光条形激发，沿膜边收集光。ASE 阈值取强度–激发通量分段拟合交点。下表按补充 Table S1。[^8][^9][^6]

| 材料 | mCBP 掺量 wt% | ASE 阈值（μJ/cm²） | ASE 峰（nm） |
| --- | ---: | ---: | ---: |
| CzBN | 0.6 | 15.4 | 490 |
| CzBN | 1 | 16.3 | 495 |
| CzBN | 3 | 30.2 | 500 |
| CzBN | 6 | 54.2 | 512 |
| CzBN-tBu | 0.6 | 11.0 | 495 |
| CzBN-tBu | 1 | 11.4 | 505 |
| CzBN-tBu | 3 | 8.2 | 506 |
| CzBN-tBu | 6 | 13.2 | 512 |
| CzBN-Ph | 0.6 | 17.2 | 509 |
| CzBN-Ph | 1 | 22.6 | 512 |
| CzBN-Ph | 3 | 42.1 | 516 |
| CzBN-Ph | 6 | 未观察到 | — |

mCP、mCP-CN 的 1 wt% CzBN-tBu 对照中，Table S2 为 mCP 列阈值 12.6、峰 496 nm，mCP-CN 列峰 497 nm、阈值空缺。Table S2 的阈值表头印 μJ cm⁻¹，ASE 图和 Table S1 通量用 μJ cm⁻²，保留该表头异文。另一处受激发射截面，Fig. 2e–f 纵轴写 cm²，电子页 5 正文在 7.2 与 4.5 × 10⁻¹⁷ 后写 cm⁻²。Fig. 3g–i 的 ESA 来自脱氧的 10⁻⁴ M 甲苯，叠加的是另一条件的 1 wt% mCBP 膜 ASE 谱。[^3][^8][^7]

| 1 wt% 发光体／mCBP 二阶 DFB | 光栅周期 | 激光峰（主文正文） | 阈值 | 激光束 DOP |
| --- | ---: | ---: | ---: | ---: |
| CzBN | 310 nm | 500 nm | 5.5 μJ/cm² | 0.99 |
| CzBN-tBu | 315 nm | 507.8 nm | 3.4 μJ/cm² | 0.99 |
| CzBN-Ph | 325 nm | 519.4 nm | 15.1 μJ/cm² | 0.97 |

DFB 膜厚 200 nm，用同波长脉冲从样品正面光泵。Fig. 4b 在 DFB 图里另标 λ_ASE 为 501／505／514 nm，本页分别保留 ASE 薄膜表和 DFB 图中的光谱标注。SI Fig. S14 另将 CzBN-tBu 的 DFB 阈值标为 3.5 μJ/cm²，主文为 3.4。0.99 和 0.97 为 DFB 出束偏振度，与 MesCzBN 的分子取向比例对应不同测量。[^8][^10][^9][^11]

独立温扫从 295 K 降到 220 K。CzBN-tBu 的 DFB 阈值在降温支分别为 295 K 的 8.0、280 K 的 9.6、260 K 的 12.3、240 K 的 29.2、220 K 的 201 μJ/cm²。返温支的 240／260／280／295 K 分别为 28.7／26.5／15.9／14.1 μJ/cm²。电子页 7 正文将回到室温后的阈值概括为约 10 μJ/cm²，Fig. S18 给出了更具体的图内值。对照 BSBCz-EH 曲线约 3 μJ/cm²。文中把温扫结果作为可能有上转换三重态参与的证据。[^10][^12]

## 相关研究

- [[tang-2024-czbnph-lasing|双苯基 CzBNPh 的激光和电致发光稳定性]] 是本文 Ref. 35。Tang 的 CzBNPh 在一个稠合咔唑单元上有两个苯基，本文 CzBN-Ph 有四个外围苯基。两篇光泵实验分别回查膜厚、光栅和阈值。[^13]
- [[sagae-2025-mes-czbn|MesCzBN 的外围屏蔽和超荧光 OLED]] 的 Ref. 3c 是本文。Sagae 的表 1 转引两种母体的溶液能级与 3 wt% mCBP 延迟寿命，原始证据是本研究 Fig. S1 和 Table S1。CzBN 和 CzBN-tBu 的位点同两篇 Fig. 1；Sagae 所列其余薄膜和 OLED 数据按自身配方解读。[^2][^5][^6]
- [[hatakeyama-2016|DABNA 多重共振骨架的原始研究]] 是本文 Ref. 28。[^13]

## 光学增益专题入口

按泵浦方式、主体、掺量和实际测试条件进入 [[organic-laser-evidence|光泵ASE与DFB激光证据]]。ASE阈值、带谐振反馈的DFB阈值、出束偏振和OLED结果分别阅读。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[concentration-rate-paradox|浓度升高时的快衰减，是三重态回收还是损失加速？]]
- [[triplet-fate-crossover|三重态该回收还是清除：是否存在随驱动窗口改变的最优去向？]]

::: wiki-sources
[^1]: Tuul Tsagaantsooj 等，*Angew. Chem. Int. Ed.* 64（2025），e202504652。[Wiley 正式版](https://doi.org/10.1002/anie.202504652) · [电子页 1，题录](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=1) · [电子页 2，引言与分子设计](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=2)。
[^2]: 同文，[电子页 3，Fig. 1、Table 1](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=3)。
[^3]: 同文，[电子页 4，Fig. 2、浓度与RDF](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=4)。
[^4]: [原文电子页 1](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=1) · [DOI](https://doi.org/10.1002/anie.202504652)
[^5]: 同补充资料，[电子页 5，Figs. S1–S2，低温实测与计算](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=5)。
[^6]: 同补充资料，[电子页 13，Table S1，溶液及膜的浓度序列和ASE](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=13)。
[^7]: 同补充资料，[电子页 8，Fig. S8，主体对照](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=8) · [电子页 14，Table S2](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=14)。
[^8]: 同文，[电子页 5，截面与 ASE 正文](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=5) · [电子页 6，Fig. 3 和 DFB 正文](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=6)。
[^9]: [官方 DOCX 原件](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si-original.docx) · [PMC 补充材料条目](https://pmc.ncbi.nlm.nih.gov/articles/PMC12124426/) · [Word 导出的补充 PDF 电子页 3，激发与测试方法](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=3)。PDF 为定位副本，原件格式为 DOCX。
[^10]: 同文，[电子页 7，Fig. 4、偏振和温度依赖](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=7)。
[^11]: 同补充资料，[电子页 11，Figs. S14–S16，单器件阈值及偏振](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=11)。
[^12]: 同补充资料，[电子页 12，Figs. S17–S18，DFB温扫](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=12) · [电子页 13，Fig. S19，BSBCz-EH](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=13)。
[^13]: 同文，[电子页 8，Refs. 28、35](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=8)。
:::
