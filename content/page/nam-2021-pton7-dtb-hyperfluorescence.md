---
page_id: nam-2021-pton7-dtb-hyperfluorescence.md
title: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED
aliases:
  - PtON7-dtb
  - Nam 2021 磷光敏化
  - TBPDP 与 ν-DABNA
  - 10.1002/advs.202100586
keywords:
  - Pt(II)
  - 磷光敏化超荧光
  - ν-DABNA
  - TBPDP
  - Förster 能量转移
  - 顶发射
  - 微腔
  - LT50
---

# PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED

## 简介

::: wiki-intro
Nam 等用激基复合物主体、PtON7-dtb磷光敏化剂与两类末端发光体研究蓝光超荧光。底发射、顶发射和不同终端掺量分别记录，寿命保持原实验的初始亮度与终点。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/advs.202100586[^2]
- 原文篇幅：10 页（PDF）[^2]
:::

## 主体、敏化剂与终端发光体

作者选用 oCBP:mCBP-2CN = 5:5 的激基复合物主体，Pt(II) 配合物 PtON7-dtb 为磷光敏化剂。两个末端体为含叔丁基的芘基 TBPDP（常规荧光）与双硼多重共振 ν-DABNA（有 TADF）。正式文件偶见 PtON7-dtp/dpt，结构图、绝大多数图例与表都采用 PtON7-dtb。甲苯稀溶液（10⁻⁵ M）的光谱重叠以及薄膜 PL 测量支持由 PtON7-dtb 的 T₁ 经 Förster 转移到末端 S₁。低浓度和位阻降低短程 Dexter 转移机会。HOD/EOD、电流理想因子及后续 KMC 支持多数激子生成于敏化剂/主体；模拟仍显示 ν-DABNA 可能俘获部分空穴。两种末端体在 Dexter 发生后路径不同，ν-DABNA 有三重态经 RISC 回到 S₁ 的通道。设计要求和两类受体[^3] · Figure 1，结构、光谱和单载流子[^4] · Figure 2，传能路径[^5] · Figure S1，能级图[^6]

## 光物理与器件模拟

在相同主体和 10 vol% PtON7-dtb 下，未加末端体的薄膜 PL 为 457 nm / 约 46 nm（FWHM）、强度加权平均衰减 τ = 3.30 μs。加入 1.5 vol% TBPDP 后为 478 nm / 约 51 nm、0.39 μs；加入 1.5 vol% ν-DABNA 后为 473 nm / 约 20 nm、0.84 μs。对应 PLQY 为 55.1%、63.0%、87.9%，薄膜角分辨拟合的水平 EDO 为 72%、85%、94%。TBPDP 86% 对应 3 vol%，而 ν-DABNA 单发光膜的平均 τ = 2.20 μs 和 EDO = 95%。τ 为多指数拟合的强度加权结果。10 vol% PtON7-dtb 对照薄膜的谱峰估算 T₁ 为 2.71 eV，SI Table S3 用于器件建模的 PtON7-dtb 输入 T₁ 另为 2.73 eV。§2.2 光物理[^4] · Figure 3 / Table 1[^7] · 浓度依赖光谱[^8] · 角分辨 EDO 拟合[^9] · Table S3 模拟输入[^10]

325 nm 激光照射 180 min 后，10 vol% PtON7-dtb 无末端体膜 PL 强度降 24.6%。加入 TBPDP（0.5/1.5/3 vol%）所得降幅为 12.2/10.6/11.2%，ν-DABNA 系列为 18.1/15.5/21.6%。这是薄膜光化学测试，器件恒流老化另列。正文引为 Figure S7，SI 实际图号为 S8。薄膜 UV 老化正文[^11] · Figure S8，浓度与降幅[^12]

SI 的 KMC 对简化底发射层序用 6.55 V 进行模拟，去除 p 掺杂 HIL 且缩短首层 HTL。Table S4 的密度和复合率属于模型输出。对照、TBPDP 敏化、ν-DABNA 敏化三者在 PtON7-dtb 上的模拟三重态密度依次为 1.9、0.6、0.7×10¹⁶ cm⁻³；末端体的密度分开记录。ν-DABNA 敏化时的末端体复合速率为 0.73×10²¹ cm⁻³ s⁻¹，单发光对照正文写 2.96×10²¹、SI 表以 3.0×10²¹ 表示。KMC 开始[^11] · Figure 5，激子模拟[^13] · 模型结构及偏压[^14] · Table S4，模拟输出[^15]

## 底发射器件

末端发光体系列含 0.5、1.5、3 vol%，与 10 vol% PtON7-dtb 共蒸镀，另含两个 1.5 vol% 单发光对照。SI 底发射层序为 ITO (50 nm)/p 掺杂 BCFA (10 nm)/BCFA (125 nm)/HTL2 (10 nm)/oCBP (5 nm)/mCPD (5 nm)/EML (40 nm)/mCP-2CN (10 nm)/NET:NDN (31 nm)/Al (100 nm)。方法段通用叙述 Al 150 nm，具体底发射优化结构以 SI 的 100 nm 为准。薄膜和器件列分别保留。器件均用玻璃盖和 UV 固化树脂在氮气手套箱封装，LT50（论文 T50）为室温恒流下从实测 1,000 cd/m² 至 50% 的小时数，原文没有逐器件的测试电流数值。Table 1[^7] · Figure 4 光谱与恒流测试[^11] · 器件制备、封装与初始亮度[^16] · Figure S6，全部底发射光谱和生命曲线[^17] · 完整底发射层序[^18]

| PtON7-dtb / TBPDP / ν-DABNA (vol%) | 薄膜 PLQY (%) / τ (μs) / EDO (%) | CE 最大 / 1,000 cd/m² (cd/A) | EQE 最大 / 1,000 cd/m² (%) | EL / FWHM (nm) | CIE (x, y) | LT50 (h) |
|---|---|---|---|---|---|---:|
| 10 / — / — | 55.1 / 3.30 / 72 | 18.7 / 15.2 | 15.3 / 12.4 | 457 / 46 | (0.139, 0.153) | 34.4 |
| 10 / 0.5 / — | 56.1 / 1.07 / 82 | 27.3 / 22.9 | 17.9 / 14.9 | 474 / 56 | (0.131, 0.223) | 143.3 |
| 10 / 1.5 / — | 63.0 / 0.39 / 85 | 28.9 / 24.6 | 16.9 / 14.3 | 478 / 51 | (0.128, 0.271) | 339.2 |
| 10 / 3 / — | 69.9 / 0.16 / 86 | 27.9 / 22.7 | 15.0 / 12.2 | 480 / 51 | (0.129, 0.309) | 452.8 |
| 0 / 1.5 / — | 74.3 / 0.03 / 87 | 11.6 / 7.5 | 6.6 / 4.4 | 476 / 51 | (0.126, 0.270) | 92.9 |
| 10 / — / 0.5 | 88.9 / 1.35 / 93 | 25.3 / 17.7 | 24.9 / 16.5 | 471 / 29 | (0.128, 0.138) | 68.4 |
| 10 / — / 1.5 | 87.9 / 0.84 / 94 | 32.0 / 25.1 | 32.2 / 25.4 | 473 / 20 | (0.111, 0.141) | 156.3 |
| 10 / — / 3 | 78.4 / 0.69 / 94 | 31.7 / 23.9 | 30.7 / 23.2 | 475 / 20 | (0.107, 0.154) | 116.8 |
| 0 / — / 1.5 | 83.7 / 2.20 / 95 | 30.1 / 21.1 | 30.5 / 21.6 | 474 / 20 | (0.109, 0.141) | 77.9 |

主参考用 Table 1。§2.3 把无末端体磷光对照的 T50 写成 77.9 h，Table 1 及 Fig. 4d/S6 支持该行为 34.4 h，77.9 h 属 ν-DABNA 单发光对照。§2.3 另把 1.5 vol% TBPDP 单发光的峰值 EQE 写成 7.5%；Table 1 的对应峰值为 6.6%，7.5 是在 1,000 cd/m² 的电流效率。SI 总结表的 ν-DABNA 底发射自测 T50 写约 117 h，效率和 CE 却与 1.5 vol% 行匹配；该数接近 3 vol% 行的 116.8 h，保留为来源异文。SI 自测 1,000 cd/m² 电压，TBPDP/ν-DABNA 的 1.5 vol% 敏化底发射分别 4.8/4.7 V。§2.3 原文[^5] · Table 1 原始九行[^7] · Figure 4d，底发射曲线[^11] · Figure S6 完整底发射[^17] · Table S5，自测总结与转引[^19]

## 顶发射器件

顶发射采用 ITO/Ag 合金/ITO 反射侧、Yb (1.5 nm)/AgMg (13 nm) 半透阴极和 70 nm 出光盖层；对照/敏化器件的 BCFA HTL 分别为 90/95 nm，EML 为 40 nm。PtON7-dtb 均为 10 vol%，有末端体时为 1.5 vol%。Table 2 的窄化与高 CE 由作者归因于微腔及窄带末端体。顶发射的原始表仅给 CE、色度、光谱及 T50；主文底发射 EQE 不转作顶发射，顶发射 CE 在本页未按 CIE y 归一。完整顶发射层序[^20] · Table 2 / §2.5[^13] · Figure 6，顶发射光谱与寿命[^21]

| 末端发光体 | CE 最大 / 1,000 cd/m² (cd/A) | EL / FWHM (nm) | CIE (x, y) | LT50 (h) |
|---|---|---|---|---:|
| 无末端客体 | 13.7 / 8.49 | 462 / 25 | (0.134, 0.060) | 13.4 |
| TBPDP 1.5 vol% | 23.8 / 16.11 | 476 / 25 | (0.109, 0.134) | 192.2 |
| ν-DABNA 1.5 vol% | 48.9 / 37.81 | 473 / 17 | (0.115, 0.091) | 253.8 |

ν-DABNA 顶发射在起始 1,000 cd/m²、室温恒流下 LT50 为 253.8 h；同批无末端体对照 13.4 h，二者约 18.9 倍。1,000 cd/m² 的驱动分别为 4.9 V（TBPDP）和 4.5 V（ν-DABNA）。光谱同在 1,000 cd/m² 记录。§2.5 顶发射讨论[^13] · Figure 6a/d 实验条件[^21] · Table S5，电压和跨文比较[^19]

## 文献关联

- Nam 的 Ref. 45 为 Kondo 等提出 ν-DABNA 的工作。Ref. 41 为 [[hatakeyama-2016|Hatakeyama 的早期 DABNA]]，Ref. 46 为 [[zhang-2020-t-dabna|Zhang 的 p4TCzPhBN:t-DABNA 有机 TADF 敏化器件]]；ν-DABNA 和单硼 t-DABNA 按结构分别登记。Ref. 41[^16] · Refs. 45–46[^22] · [Kondo 2019](https://doi.org/10.1038/s41566-019-0476-5) · t-DABNA 前作的敏化层[^23]
- [[kim-2022-tbe-phosphor-sensitized|Kim 的 PtON-TBBI/TBE 系列]]直接引本文为 Ref. 27。两篇采用的磷光敏化剂、终端体与激基复合物主体不同，Kim 顶发射的寿命起始亮度按各器件选择，本研究顶发射在共同的 1,000 cd/m² 实测。Kim Ref. 27[^24] · Kim 顶发射的分器件条件[^25] · Nam 顶发射条件[^21]
- [[sachnik-2025-trap-free-hf|Sachnik 2025]]、[[park-2026-bo-2czph|Park 2026]] 与 [[qu-2026-anchored-trz|Qu 2026]] 分别引 Nam 磷光敏化。Sachnik Ref. 27[^26] · Park Ref. 10[^27] · Qu Ref. 50[^28]

::: wiki-sources
[^1]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[原文](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=1)，电子页 1。
[^2]: Sungho Nam、Ji Whan Kim、Hye Jin Bae 等，*Advanced Science* 8, 2100586（2021），2021-06-16 在线发表。主文 10 个电子页，印刷页标作 2100586 (n of 10)。补充信息是 Wiley 提供的 22 页 PDF 原件。[主文及 DOI](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=1) · [SI PDF 原件](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/advs.202100586)
[^3]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[设计要求和两类受体](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=2)，电子页 2。
[^4]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Figure 1，结构、光谱和单载流子](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=3)，电子页 3。
[^5]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Figure 2，传能路径](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=4)，电子页 4。
[^6]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Figure S1，能级图](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=3)，电子页 3。
[^7]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Figure 3 / Table 1](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=5)，电子页 5。
[^8]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[浓度依赖光谱](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=4)，电子页 4。
[^9]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[角分辨 EDO 拟合](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=7)，电子页 7。
[^10]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Table S3 模拟输入](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=19)，电子页 19。
[^11]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[薄膜 UV 老化正文](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=6)，电子页 6。
[^12]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Figure S8，浓度与降幅](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=10)，电子页 10。
[^13]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Figure 5，激子模拟](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=7)，电子页 7。
[^14]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[模型结构及偏压](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=16)，电子页 16。
[^15]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Table S4，模拟输出](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=20)，电子页 20。
[^16]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[器件制备、封装与初始亮度](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=9)，电子页 9。
[^17]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Figure S6，全部底发射光谱和生命曲线](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=8)，电子页 8。
[^18]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[完整底发射层序](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=11)，电子页 11。
[^19]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[Table S5，自测总结与转引](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=21)，电子页 21。
[^20]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED（补充材料），[完整顶发射层序](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=12)，电子页 12。
[^21]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Figure 6，顶发射光谱与寿命](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=8)，电子页 8。
[^22]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[Refs. 45–46](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=10)，电子页 10。
[^23]: p4TCzPhBN 敏化的 t-DABNA 深蓝 OLED，[t-DABNA 前作的敏化层](../raw/imports/papers/zhang-2020-t-dabna.pdf#page=6)，电子页 6。
[^24]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Kim Ref. 27](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=8)，电子页 8。
[^25]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Kim 顶发射的分器件条件](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=6)，电子页 6。
[^26]: DBA-DI／ν-DABNA 的单层超荧光与寿命，[Sachnik Ref. 27](../raw/imports/papers/sachnik-2025-trap-free-hf.pdf#page=6)，电子页 6。
[^27]: p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列，[Park Ref. 10](../raw/imports/papers/park-2026-bo-2czph.pdf#page=10)，电子页 10。
[^28]: TRZ-BN-TRZ 三维锚定蓝光终端与浓度稳定性，[Qu Ref. 50](../raw/imports/papers/qu-2026-anchored-trz.pdf#page=10)，电子页 10。
:::
