---
page_id: li-2026-4czicz.md
title: 4CzmICz／4CzpICz 的 MR-HLCT 与激基复合物敏化蓝光
description: 比较两种无硼 ICz 异构体的窄谱、温度/气氛证据、单主体与双主体 OLED，以及独立寿命器件。
aliases:
- Huihui Li 2026
- 4CzmICz
- 4CzpICz
- 4Cz-ICz
- MR-HLCT
- 高位反向系间窜越
keywords:
- 无硼吲哚咔唑
- HLCT
- 高位三重态
- 蓝光
- TSPO1
- mCP
- 激基复合物
kind: entry
legacy_kind: paper
---

# 4CzmICz／4CzpICz 的 MR-HLCT 与激基复合物敏化蓝光


4CzmICz 与 4CzpICz 在吲哚咔唑（ICz）多重共振核心外围引入四个咔唑。前者在正己烷给出 430 nm、14 nm FWHM 的 PL，后者的 1 wt% mCP 膜 PLQY 为 98.6%。单主体 4CzpICz 器件 D2 的最大 EQE 为 19.5%，加入 TSPO1 共主体的 S2 升至 25.0%，两者 EL 都是 468 nm、FWHM 29 nm。作者结合计算、光激发与器件证据提出 HLCT／高位反向系间窜越解释。[^id][^design][^sol][^de]

## 分子构造与激发态

两种位置异构体对应间位／对位排列，外围咔唑引入电荷转移成分。计算 LUMO 主要在 ICz 核，HOMO 分布扩及外围，4CzpICz 的 HOMO 对核心分布更明显。S₀/S₁ 优化几何 RMSD 为 0.246／0.253 Å，总重组能约 0.22／0.23 eV。SI 逐步合成图及纯化记录给出末步分离收率 50%／44%。中间体编号应按 SI Scheme S1 和实验段解读，主文 e2 对两种前体叙述的书写顺序与 SI 详细对应顺序不同。TGA 分解温度为 530／540 °C，在 30–300 °C 未检出玻璃化转变。[^design][^qu][^physical][^sy][^schem][^nto]

| TD-M062X/6-31G(d) 图示 | 4CzmICz | 4CzpICz |
| --- | --- | --- |
| S₁／T₁ (eV) | 3.5389／2.6531 | 3.3256／2.5602 |
| S₁–T₁ (eV) | 0.886 | 0.765 |
| T₅／S₁ 能差绝对值 (eV) | 0.078 | 0.013 |
| T₅／S₁ SOC (cm⁻¹) | 0.200 | 0.225 |

SI Table S1/S2 另列 S₁ 到 S₁₀ 的跃迁能量、波长、振子强度和组态贡献。S₁ 振子强度为 0.5363／0.3850，SI 两表对应 S₁ 的能量分别为 3.55／3.33 eV。Figure 2 的态图与 SI 跃迁表各自保留原报精度。基于 Lippert–Mataga 双区拟合，4CzmICz 低极性／高极性区的激发态偶极矩为 9.5／20.0 D，4CzpICz 为 7.4／14.5 D。[^qu][^schem][^calc2][^table1]

## 溶液、薄膜和粉末

甲苯吸收浓度为 10⁻⁵ mol/L，发射浓度为 10⁻⁶ mol/L。主文 Table 1 的荧光寿命为空气／N₂ 下 8.3／8.8 ns（4CzmICz）和 14.0／19.5 ns（4CzpICz），寿命激发 365 nm；辐射／非辐射速率分别为 5.7／5.7 和 4.1／3.0，单位 ×10⁷ s⁻¹。Table 1 的 ΦF 表头写 (%)，单元格写 0.37／0.50 与 0.40／0.58；SI Table S4 以 20 °C、37／50% 和 40／58% 给出相同顺序的气氛对照。两处原报单位均可查。[^table1][^temp]

| 溶剂 | 4CzmICz 吸收双峰／PL (nm)／Stokes 位移 (cm⁻¹)／FWHM (nm) | 4CzpICz 吸收双峰／PL (nm)／Stokes 位移 (cm⁻¹)／FWHM (nm) |
| --- | --- | --- |
| 正己烷 | 345/411 / 430 / 1075 / 14 | 345/446 / 459 / 635 / 20 |
| 甲苯 | 345/411 / 433 / 1236 / 20 | 346/447 / 465 / 866 / 24 |
| 丁醚 | 337/409 / 431 / 1248 / 20 | 345/444 / 460 / 783 / 25 |
| 异丙醚 | 337/410 / 432 / 1242 / 20 | 344/444 / 461 / 831 / 24 |
| 乙醚 | 335/407 / 432 / 1422 / 23 | 346/443 / 460 / 834 / 25 |
| 四氢呋喃 | 337/408 / 433 / 1415 / 28 | 347/444 / 463 / 924 / 28 |
| 二氯甲烷 | 336/408 / 438 / 1679 / 35 | 349/445 / 467 / 1059 / 32 |
| N,N-二甲基甲酰胺 | 原印 335409 / 438 / 1619 / 40 | 349/443 / 466 / 1114 / 36 |
| 乙腈 | 335/407 / 447 / 2199 / 33 | 349/442 / 467 / 1211 / 45 |

4CzmICz 的 DMF 吸收双峰在 Table S3 印作连续的「335409」，按原格显示，保留同一行的 PL、Stokes 位移和 FWHM。[^sol]

| 样品 | 4CzmICz PL (nm)／PLQY (%)／FWHM (nm) | 4CzpICz PL (nm)／PLQY (%)／FWHM (nm) |
| --- | --- | --- |
| 1 wt% mCP 膜 | 434 / 64.9 / 33 | 476 / 98.6 / 33 |
| 10 wt% mCP 膜 | 453 / 29.5 / 47 | 485 / 77.8 / 44 |
| 20 wt% mCP 膜 | 459 / 22.4 / 43 | 498 / 75.7 / 52 |
| 30 wt% mCP 膜 | 457 / 16.1 / 50 | 508 / 65.5 / 54 |
| 纯膜 | 455 / 11.0 / 42 | 514 / 37.7 / 52 |
| 粉末 | 464 / 5.4 / 34 | 524 / 5.4 / 40 |

| 甲苯温度 (°C) | 气氛 | 4CzmICz PL (nm)／ΦF (%)／FWHM (nm) | 4CzpICz PL (nm)／ΦF (%)／FWHM (nm) |
| --- | --- | --- | --- |
| −78 | 空气 | 419 / 88 / 12 | 463 / 64 / 15 |
| 0 | 空气 | 424 / 42 / 26 | 465 / 36 / 26 |
| 0 | N₂ | 424 / 52 / 25 | 463 / 52 / 26 |
| 20 | 空气 | 423 / 37 / 26 | 462 / 40 / 29 |
| 20 | N₂ | 424 / 50 / 26 | 462 / 58 / 28 |

Table S4 没有 −78 °C 的 N₂ 行读数。以上固态数据取 Figure S7 已印图例，温度／气氛数据取 Table S4。Figure S9 给出甲苯与 1 wt% mCP 的温变衰减，主图以纳秒为时间尺度，掺杂膜的另两幅长窗曲线标至 900 ns。主文按单指数纳秒衰减和温变未见正响应，判断测试的 PL 中未出现明显 TADF。[^physical][^sol][^temp]

CV 氧化在二氯甲烷，还原在 DMF，用 Ag/AgNO₃ 参比。两异构体所报起始电位为 +0.79／−2.47 V 和 +0.70／−2.10 V，各自 HOMO/LUMO 为 −5.49／−2.32 和 −5.40／−2.69 eV。相应电化学能隙为 3.17／2.71 eV，甲苯吸收起始的光学能隙为 2.90／2.67 eV。[^physical][^table1][^compare]

## 四个底发 OLED 与独立寿命器件

底发结构为 ITO／HATCN (5)／TAPC (50)／TCTA (5)／mCP (5)／EML (20)／TSPO1 (5)／TmPyPB (30)／LiF (1)／Al，数值为 nm。D1/D2 用 mCP 单主体；S1/S2 的 EML 含 1 wt% 终端、50 wt% TSPO1 及余量 mCP，作者用激基复合物共主体敏化。开启电压取 1 cd/m²，色坐标取 4 V；CE、PE、L 和 EQE 是各自最大值。定亮度 EQE 从 Figure 1b 图注取 D1/D2 的值。[^design][^table1][^de][^life][^methods]

| 器件 | 终端 | 主体 | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax (%) | 100 cd/m² EQE (%) | EL (nm) | FWHM (nm) | CIE (x, y) | 蓝光指数 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | 4CzmICz | mCP | 3.8 | 1051 | 2.0 | 1.7 | 5.7 | 4.3 | 424 | 27 | (0.167, 0.045) | 44 |
| S1 | 4CzmICz | TSPO1/mCP | 3.6 | 1242 | 1.7 | 1.4 | 6.1 | — | 424 | 24 | (0.165, 0.036) | 47 |
| D2 | 4CzpICz | mCP | 3.6 | 3866 | 19.4 | 16.9 | 19.5 | 9.1 | 468 | 29 | (0.133, 0.126) | 154 |
| S2 | 4CzpICz | TSPO1/mCP | 3.4 | 7679 | 25.0 | 23.1 | 25.0 | — | 468 | 29 | (0.137, 0.123) | 203 |

D1 的 EL 采用正文和主表 424 nm，SI 的跨论文比较 Table S5 写 427 nm。S1 的 424 nm 峰保持不变，FWHM 从 27 缩到 24 nm，CIE y 由 0.045 降至 0.036。S2 的蓝光指数由 D2 的 154 增至 203，按作者定义为最大 CE 除以 CIE y。[^de][^life][^compare]

另用 ITO／MoO₃ (6)／NPB (50)／TCTA (5)／mCBP (5)／1 wt% 4CzpICz:mCBP (20)／TSPO1 (5)／TPBi (30)／LiF (1)／Al 测寿命，初始亮度 1000 cd/m²，正文给 LT90 为 5.8 h。真实曲线见 SI Figure S13，正文所称「SI Fig. 4e」与附件图号不符。图后段为虚线，5.8 h 只用于该寿命堆叠。[^life][^lifesup]

## 对 HLCT 的证据

用 1 wt% mCP 膜 PLQY、假设载流子完全平衡和约 25% 出光，作者从 OLED EQE 推算 D1／D2 的 EUE 为 35%／79%。SI Figure S11 的低电流亮度近线性是作者排除 TTA 为主要路径的依据之一。主文给 4CzmICz 的 D1 瞬态 EL 寿命 14.8 μs；Figure S12 图注提及两种器件，图例只显示 D1 的 4、6、8、9 V 曲线。D2 的磁电致发光有 Figure 4e 的电压对照。纳秒 PL、高位态计算、瞬态 EL 与 MEL 在不同激发和器件条件下测得，作者据此将高位三重态利用归于 HLCT／hRISC。[^physical][^de][^life][^temp][^trans]

## 相关研究

[[patil-2021-bisicz|Patil 的 tBisICz]] 是本篇 Figure 1a 所列 15.1%／22 nm 的原始来源，来自 [38]。图中在 tBisICz 一侧印作 *Nat. Commun.* 14, 4818，该题录对应本篇实际另引的 [[lee-2023-tdpatdidcz|Lee 的 tDPAtDIDCz]] [45]，后者同时提供 mCP／TSPO1 共主体先例。图上另一支 tDIDCz 的独立论文为 [Lee 等，Small 2020](https://doi.org/10.1002/smll.201907569)。[^design][^refs]

[[wang-2026-bo-2cz|BO-2Cz]] 同样用较高位态与量子效率解释紫蓝器件的激子利用，采用 20% 出光假定，材料、PL/EL 衰减与此处 D1/D2 分别追溯。[[kang-2024-nbisicz|NBisICz]] 提供针对自旋翻转受限和寿命的 ICz 研究。[[lu-2024-bn-tp-exciplex-host|BPhCz 双组分激基复合物主体的 BN-TP]] 则用另一组发射体与配方进行单／双主体对照。[^de][^life]

## 来源信息

[^id]: [主文电子页 1，题名、期刊和 DOI](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=1)。Huihui Li 等，*Chemical Science* 17（2026）1694–1702，2025-11-28 在线发表。[Royal Society of Chemistry 出版记录](https://pubs.rsc.org/en/content/articlelanding/2026/sc/d5sc06259d)。
[^design]: [主文电子页 2，Figure 1，异构体和前代结构对比](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=2)。
[^qu]: [主文电子页 3，Figure 2，RMSD、重组能、理论激发态和 SOC](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=3)。
[^physical]: [主文电子页 4，物性、光谱、气氛及温度依赖、CV](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=4)。
[^table1]: [主文电子页 5，Figure 3、Table 1、器件配方](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=5)。
[^de]: [主文电子页 6，Table 2、Figure 4、EUE、瞬态 EL](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=6)。
[^life]: [主文电子页 7，共主体敏化、MEL 和寿命段](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=7)。
[^refs]: [主文电子页 8，References [38]、[45]、[47]、[52]](/moegirl-demo/raw-assets/papers/li-2026-4czicz.pdf#page=8)。
[^methods]: [SI 电子页 1，膜 PLQY、CV 与器件制备](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=1)。
[^sy]: [SI 电子页 4，目标产物末步分离收率](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=4)。
[^schem]: [SI 电子页 6，Scheme S1 与 Table S1](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=6)。
[^calc2]: [SI 电子页 7，Table S2 与 Figure S3](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=7)。
[^nto]: [SI 电子页 8，Figure S4–S6，NTO、TGA 和 DSC](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=8)。
[^sol]: [SI 电子页 9，Figure S7 的膜/粉末数据与 Table S3 溶剂数据](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=9)。
[^temp]: [SI 电子页 10，Table S4 和 Figure S8–S9](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=10)。
[^compare]: [SI 电子页 11，Figure S10 与 Table S5 比较值](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=11)。
[^trans]: [SI 电子页 12，Figure S11–S12，J–L 拟合与瞬态 EL](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=12)。
[^lifesup]: [SI 电子页 13，Figure S13，独立寿命器件](/moegirl-demo/raw-assets/papers/li-2026-4czicz-si.pdf#page=13)。
