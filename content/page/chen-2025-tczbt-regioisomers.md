---
page_id: chen-2025-tczbt-regioisomers.md
title: 硫位点异构化调节 tDPABT／tCzBT 系列的 SOC、RISC 与器件滚降
aliases:
  - Dongyang Chen 2025
  - tDPABT1B
  - tDPABT2B
  - tCzBT1B
  - tCzBT2B
  - 10.1002/adfm.202506189
keywords:
  - 硫
  - 位点异构
  - SOC
  - RISC
  - PhCzBCz
  - 效率滚降
---

# 硫位点异构化调节 tDPABT／tCzBT 系列的 SOC、RISC 与器件滚降

## 简介

::: wiki-intro
Chen 等在两种以硼、氮为核心的多重共振骨架上分别比较两种苯并噻吩咔唑连接异构体。tCzBT2B 的计算 S₁–T₁ SOCME 为 0.60 cm⁻¹，4 wt% PhCzBCz 膜中 k_RISC 为 2.7 × 10⁵ s⁻¹，对应直接器件的峰值／1,000 cd/m² EQE 分别为 34.3% 和 22.5%（Table 2）。tCzBT1B 的峰值略高，而在同一亮度档的 EQE 为 18.0%。[^1][^2][^3]
:::

::: wiki-infobox
- 版本：期刊正式发表版[^4]
- DOI：10.1002/adfm.202506189[^4]
- 原文篇幅：11 页（PDF）[^4]
:::

## 位点、电子态与介质

Fig. 2 中，BT2 连接方式的差分密度图显示含硫片段对低位态的参与；作者用它解释两个系列的 SOCME 在 BT2 一侧均增加。比较采用同一图的 S₁／T₁、SOCME 和振子强度，态能量由 SCS-ADC(2)/cc-pVDZ 计算，前沿轨道由 PBE0/6-31G(d,p) 计算。[^1]

| 发光体 | 计算 S₁／T₁／ΔE_ST（eV） | f | S₁–T₁ SOCME（cm⁻¹） |
|---|---:|---:|---:|
| tDPABT1B | 2.81 / 2.66 / 0.15 | 0.47 | 0.12 |
| tDPABT2B | 2.82 / 2.66 / 0.16 | 0.44 | 0.24 |
| tCzBT1B | 2.74 / 2.64 / 0.10 | 0.43 | 0.27 |
| tCzBT2B | 2.76 / 2.64 / 0.12 | 0.44 | 0.60 |

稀甲苯室温 §2.4 的吸收峰依次为 465、462、472、471 nm，PL 为 476、476、489、489 nm，半峰宽 23、23、24、24 nm。无氧／有空气的溶液 PLQY 分别为 84/73%、86/73%、92/77%、90/75%。tDPA 两种在甲苯中未见延迟发光分量，tCz 两种有 1.4、1.1 μs 分量。77 K 的 S₁、T₁ 则来自 2-MeTHF 冻溶液的稳态 PL 和磷光起始边。电化学另用脱气 DMF。[^5]

## 4 wt% 掺杂薄膜

| 发光体 | 主体 | 固态正文 PL／FWHM（nm） | Table 1 S₁/T₁/ΔE_ST（eV） | 空气／N₂ PLQY | Table 1 τₚ／τ_d（ns／μs） | k_RISC（10⁵ s⁻¹） |
|---|---|---:|---:|---:|---:|---:|
| tDPABT1B | 2,6-DCzPPy | 478 / 26 | 2.70 / 2.59 / 0.11 | 56/68% | 4.5 / 64.6 | 0.20 |
| tDPABT2B | 2,6-DCzPPy | 477 / 28 | 2.71 / 2.59 / 0.12 | 55/70% | 3.9 / 25.5 | 0.50 |
| tCzBT1B | PhCzBCz | 492 / 30 | 2.63 / 2.54 / 0.09 | 57/85% | 3.3 / 12.2 | 1.20 |
| tCzBT2B | PhCzBCz | 492 / 31 | 2.64 / 2.55 / 0.09 | 55/88% | 3.4 / 5.9 | 2.70 |

PLQY 的表注为室温 350 nm 激发、积分球，Fig. 4 的稳态和瞬态激发各为 340、375 nm。tCz 两种膜在同一主体与掺杂质量分数下，tCzBT2B 相对 tCzBT1B 的 k_RISC 为 2.25 倍，估计的 kᵣˢ Kₑq 分别为 1.9 × 10⁵ 与 0.9 × 10⁵ s⁻¹。该复合指标用于作者的滚降讨论。主文还给 tCz 两种的水平跃迁偶极比例 88%、87%。跨 tDPA／tCz 的数值涉及主体变化。[^2][^6]

## 六个真空蒸镀器件

共用 ITO／HATCN 5／TAPC 30／TCTA 10／激子阻挡层 5／EML 20／TmPyPB 40／LiF 1／Al 100，厚度用 nm。tCz 两种用 mCBP，tDPA 两种用 mCP。直接器件发光体均为 4 wt%。HF 器件中的末端发光体为 1 wt%，5CzBN 为 10 wt%，余量为 2,6-DCzPPy。下表原样保留 Table 2 的同一组行值。谱图 Fig. 5 在 5 V 记录，开启电压的亮度阈值未在表中定义。[^6][^3]

| 器件 | 发光层配方 | V_on（V） | λ_EL／FWHM（nm） | CIE (x, y) | EQE 峰值／100／1,000 cd/m²（%） | 最大亮度（cd/m²） | CE_max（cd/A）／PE_max（lm/W） |
|---|---|---:|---:|---|---:|---:|---:|
| tCzBT1B | 4 wt%／PhCzBCz | 3.5 | 495 / 33 | (0.14, 0.59) | 34.9 / 28.1 / 18.0 | 11,200 | 79.1 / 66.7 |
| tCzBT2B | 4 wt%／PhCzBCz | 3.5 | 496 / 34 | (0.13, 0.59) | 34.3 / 28.4 / 22.5 | 18,400 | 86.4 / 75.4 |
| tDPABT1B | 4 wt%／2,6-DCzPPy | 4.5 | 492 / 31 | (0.12, 0.33) | 22.0 / 16.0 / 9.2 | 7,200 | 42.9 / 28.7 |
| tDPABT2B | 4 wt%／2,6-DCzPPy | 4.5 | 491 / 31 | (0.12, 0.33) | 22.6 / 16.5 / 9.6 | 8,200 | 44.8 / 29.7 |
| tDPABT1B HF | HF；1 wt% 末端发光体／10 wt% 5CzBN／89 wt% 2,6-DCzPPy | 4.1 | 490 / 30 | (0.13, 0.31) | 28.0 / 22.0 / 17.1 | 11,000 | 49.9 / 34.8 |
| tDPABT2B HF | HF；1 wt% 末端发光体／10 wt% 5CzBN／89 wt% 2,6-DCzPPy | 4.1 | 490 / 29 | (0.13, 0.30) | 28.6 / 25.5 / 21.5 | 10,200 | 51.0 / 35.7 |

两种 tDPA 直接器件的薄膜和器件配方一致；改为 HF 后末端发光体与敏化剂的分数一起改变。按各自 Table 2 的峰值和分档效率，可核对敏化前后较高亮度的效率变化。所给主文未报告这些器件的运行寿命。[^3]

## 主文内的异文

- Table 1 的 PL 峰脚注说“稀甲苯”，而 478、477、492、492 nm 对应 §2.4 的固态段。表内 FWHM 注为 4 wt% 膜，nm 栏的 23、23、24、24 则和甲苯溶液 Fig. 3 相同，eV 栏和固态正文相同。上表的膜峰位及 nm 带宽按固态正文，保留原表读值供核对。两个 tCz 异构体的溶液吸收峰在 Table 1 分别比正文低 1 nm。tCzBT2B 的膜 τₚ 在 Table 1 为 3.4 ns，薄膜正文为 4.4 ns。[^5][^2][^6]
- 摘要中 tDPABT2B 的 SOCME 为 0.27 cm⁻¹，Fig. 2 和计算正文为 0.24 cm⁻¹。结论中 tCzBT1B 的 0.27 原印 cm⁻²，Fig. 2 标 cm⁻¹。计算对照统一使用 Fig. 2。[^1][^7]
- §2.5 正文把 tCzBT1B／tCzBT2B 最大亮度写成 18,400／11,200 cd/m²，Table 2 的对应顺序为 11,200／18,400。tCzBT2B 的 CIE x 正文为 0.15、表为 0.13；摘要的共同色坐标 (0.12, 0.54) 也与表异。tDPABT1B／2B 直接器件的正文给 491／492 nm、CIE (0.13, 0.31)／(0.13, 0.30)、1,000 cd/m² EQE 9.6%／9.0%，与上表各自有异。tCzBT2B 的 EQE 在该亮度为正文 §2.5 和原表的 22.5%，结论为 22.4%。[^6][^3][^7]

## 与其他论文的关系

- [[li-2023-btc-bncz|BTC-BNCz 的同类硫杂骨架研究]]是本文参考文献 24，直接用来比较苯并噻吩咔唑连接位置、PhCzBCz 膜和传统 OLED。对照分子为另一结构，文献使用的 3 wt% 膜与本文的 4 wt% 膜各自独立。[^5][^8]
- [[chen-2024-pxse-bn|PXSe-BN 的硒取代与敏化器件]]在参考文献 37a，本文 Fig. 6 的相关讨论用作快速 RISC、HF 及滚降对照。比较时应逐一核对发光层配方和亮度档。[^8]
- [[liu-2026-teczbn-sulfur-isomers|TECzBN 硫位点异构体]]同样把硫相对于 MR 骨架的位置作为比较变量，选用另一套稠合骨架，并显式分析 S₁–T₂ 路径。本文图 2 的 SOCME 指定 S₁–T₁，二者可比较计算路径与器件验证的设计。[^1]

## 同一研究的对照文件

- [预印本（PDF，22 页，馆藏编号 0497）](../raw/imports/papers/chen-2025-tczbt-regioisomers-version-0497.pdf#page=1)

该研究只计一次。核对图表时请使用各条数据所引文件的页码。

## 文件版本与证据范围

Dongyang Chen 等，Advanced Functional Materials 35 (2025)，2506189。页位写为电子页，原刊使用 2506189 (1–11 of 11)。[期刊 DOI](https://doi.org/10.1002/adfm.202506189) · [本地正式论文](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=1) · [St Andrews 作者数据存档 DOI](https://doi.org/10.17630/d2dfd394-5fcf-4d4a-ae00-bb771cfc30aa)。Wiley 补充文件入口返回 403，本页结构化记录以本地主论文为证。正文中转引的 S33、S34 和 Table S3 保留其引用编号。[^7]

::: wiki-sources
[^1]: [电子页 4，计算方法与 SOC 讨论](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=4) · [电子页 5，Fig. 2](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=5)。
[^2]: [电子页 6，Table 1 和脚注](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=6)。
[^3]: [电子页 9，Table 2、Fig. 5 与 HF 正文](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=9)。
[^4]: [原文电子页 1](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=1) · [DOI](https://doi.org/10.1002/adfm.202506189)
[^5]: [电子页 6，§2.3、§2.4 溶液、DPV 与 77 K](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=6) · [电子页 7，Fig. 3 及溶液 PLQY](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=7)。
[^6]: [电子页 7，4 wt% 薄膜正文](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=7) · [电子页 8，Fig. 4、取向与 §2.5 器件](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=8)。
[^7]: [电子页 1，摘要](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=1) · [电子页 10，Fig. 6、结论和数据索引](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=10)。
[^8]: [电子页 8，BTC-BNCz 对照](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=8) · [电子页 9，重原子相关文献对照](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=9) · [电子页 11，参考文献 24、37a](../raw/imports/papers/chen-2025-tczbt-regioisomers.pdf#page=11)。
:::
