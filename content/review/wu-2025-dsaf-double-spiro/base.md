---
page_id: wu-2025-dsaf-double-spiro.md
kind: entry
title: 双螺芴吖啶 DSAF 的 B–N 共价融合与磷光敏化器件
description: 比对两个双螺芴 B–N 发光体的晶体、溶液和掺杂薄膜，并回查直接和 FIrpic 敏化的亮度数据。
aliases:
- Jian-Rong Wu
- DSAF
- DSAF-TBDPA
- DSAF-TBCz
- DSAF-Br
- '2507553'
keywords:
- 双螺芴
- B–N 共价键
- 窄带
- 浅绿 MR-TADF
- 光谱位阻
- FIrpic
- 非朗伯修正
legacy_kind: paper
---

# 双螺芴吖啶 DSAF 的 B–N 共价融合与磷光敏化器件


Wu 等以双螺芴与B–N共价连接设计DSAF发光体，比较直接及FIrpic敏化器件。

DSAF-TBDPA 和 DSAF-TBCz 的稀甲苯发射分别为 490/500 nm、宽度 20/19 nm。在 2 wt% 直接器件中 TBCz 的峰值 EQE 为 30.8%。加 10 wt% FIrpic 后这组 TBCz 的峰值降至 27.6%，在 1,000 cd/m² 时由 14.2% 升至 20.8%。

## 骨架与晶体、计算

以 DABNA-1 与 DtBuCzB 的核心作参照，引入双螺芴吖啶 DSAF。主文报告 DSAF-Br 溴化中间体收率 70%，后接 Suzuki–Miyaura 偶联和胺导向双硼化，在两侧构成直接 B–N 共价键。图示分子的第三个硼位于原始 MR 部分。TGA 5% 失重为 513/546 °C。[Scheme 1 与合成](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=2) · [晶体与热分析](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=3)。

DSAF-TBDPA（CH₂Cl₂/丙酮）和 TBCz（CH₂Cl₂/乙醇）分别慢挥发结晶，螺芴相对平面骨架角约 82.1–87.3°。发光核心附近扭角为 37.6°/13.4°。TBDPA 的代表平面间距为 4.87 Å，TBCz 的反平行二聚体和同向螺芴排列距离分别为 3.20 和 7.77 Å，各自对应不同接触。[Figure 1](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=3)。

PBE0/def2-SVP 计算 HOMO–LUMO 能隙为 3.45/3.38 eV，S₀→S₁ 振子强度 0.3255/0.3611，S₁→S₀ 重组能 0.1428/0.1037 eV。主文给出的 S₀–S₁ RMSD 为 0.0699/0.0830 Å，低波数振动读 Figure 2c/d。计算能隙与下表吸收起始能隙按各自方法理解。[Figure 2](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=4) · [RMSD 与振动讨论](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=5)。

## 溶液和 PhCzBCz 二元薄膜

| 发光体 | 甲苯吸收 / PL / FWHM（nm） | 77 K S₁ / T₁ / ΔE（eV） | 2 wt% PhCzBCz 膜 PL / 宽度（nm） | 膜 PLQY（%） | 膜 τp / τd（ns / µs） | k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- | --- |
| DSAF-TBDPA | 475 / 490 / 20 | 2.55 / 2.41 / 0.14 | 494 / 32 | 94 | 17.33 / 3.35 | 4.08×10⁵ |
| DSAF-TBCz | 484 / 500 / 19 | 2.48 / 2.38 / 0.10 | 501 / 27 | 96 | 17.23 / 2.44 | 4.88×10⁵ |

稀甲苯 1×10⁻⁵ M，常温光谱与 77 K 能级光谱按 Table 1 区分。吸收边光学能隙为 2.53/2.48 eV，CV 与吸收组合得到 HOMO/LUMO 分别 −5.17/−2.64、−5.13/−2.65 eV。薄膜 PLQY 在氮气下，动力学为室温条件。主文转述的母骨架/中间体/终端 RISC 演变是定性趋势，未从缺少的 Table S4 填值。[Figure 3](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=5) · [Table 1 与薄膜](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=6)。

## 直接和 FIrpic 磷光敏化器件

直接层序 ITO/HAT-CN(10)/TAPC(40)/TCTA(10)/PhCzBCz(10)/PhCzBCz:x wt% 终端(20)/TmPyPB(45)/Liq(2)/Al(80)，括号单位 nm。直接系列试验 2、5、8 wt%，Table 2 列明两种样品的 2 wt% 数值。敏化系列在 2 wt% 终端条件加入 10 wt% FIrpic。主文说明发光偏离朗伯分布并作修正。取向度精确值及不同配方的其余数值在未取得的补充文件。[直接架构及校正](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=6) · [Figure 4 与 Table 2](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=7)。

| 终端与敏化 | EL / FWHM（nm） | 电压（V，0.01 mA/cm²） | 最大 CE（cd/A） / PE（lm/W） | EQE 峰值 / 100 / 1000 cd/m²（%） |
| --- | --- | --- | --- | --- |
| DSAF-TBDPA / 直接 | 492 / 30 | 3.3 | 54.1 / 50.2 | 27.2 / 21.1 / 11.5 |
| DSAF-TBCz / 直接 | 500 / 28 | 3.3 | 69.8 / 66.9 | 30.8 / 26.0 / 14.2 |
| DSAF-TBDPA / FIrpic | 492 / 32 | 3.1 | 55.9 / 54.1 | 27.5 / 25.9 / 21.7 |
| DSAF-TBCz / FIrpic | 500 / 29 | 3.1 | 59.5 / 60.6 | 27.6 / 24.8 / 20.8 |

同页正文将最后一行 100 cd/m² 处 EQE 写成 21.7%，Table 2 印为 24.8%，保留异文且数值表从主表。EL 谱测量的电流密度脚注原印 40 mA m⁻²，按刊载单位记录。表中不列 CIE。5 wt% DSAF-TBCz 的峰值 EQE 正文只给超过 25% 的界值。[异文与脚注](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=7)。

## 相关论文

- [[hatakeyama-2016|DABNA-1 的 B/N 母骨架]]是 Ref. 3，母核用于设计出发点和本论文条件下的动力学对照。
- [[wan-2024-bn-bond|含直接 B–N 键的 [B–N]N2]] 是 Scheme 1 的参照之一。[[qu-2022-spiro-sfbn|螺环位阻]]和 [[cai-2023-m-dbcz|MR 积木拼接]]分别是 Ref. 12c 和 12b。

## 来源信息

Jian-Rong Wu 等，*Advanced Functional Materials* 35（2025），2507553。原题 *B–N Covalent Bonds and Twin-Spiro Fused Design Strategy for the Construction of Narrowband Multiple Resonance Emitters*。[DOI](https://doi.org/10.1002/adfm.202507553) · [正式主文](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=1)。

已核对 9 页正式主文。Wiley 列出补充 DOCX，尚未取得原件，本文中的 S 图表及数据只在主文明确重述时记录。[补充资料说明](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=8) · [参考文献续](/moegirl-demo/raw-assets/papers/wu-2025-dsaf-double-spiro.pdf#page=9)。
