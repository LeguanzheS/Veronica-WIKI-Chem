---
page_id: pic-txt-terminal-dose.md
title: 固定纯有机磷光敏化剂，末端换成 tCzphB-Fl 后为何高亮差距更明显？
aliases:
  - 有机磷光敏化的终端选择
keywords:
  - PIC-TXT
  - BN2
  - tCzphB-Fl
  - 超荧光
---

# 固定纯有机磷光敏化剂，末端换成 tCzphB-Fl 后为何高亮差距更明显？

## 简介

::: wiki-intro
两组的峰值 EQE 只相差半个百分点，工作亮度下却相差 6.7 个百分点。配方中的终端掺量也随之改变。
:::

::: wiki-infobox
- 研究对象：PIC-TXT
- 对照内容：有机磷光敏化的终端选择
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN2 的分子记录](/molecules/LIB-7FDBD89EBB4A69F2) |
| 分子与性质 | [tCzphB-Fl 的分子记录](/molecules/LIB-A9488A5756F61F7D) |

## 以单一磷光器件为共同参照

固定 mCPBC 中 20 wt% 的 3,2-PIC-TXT 和 20 nm 发光层。工作点取 1,000 cd/m²。 数据取自[[zeng-2025-pic-txt-rtp|纯有机 3,2-PIC-TXT／XT 室温磷光敏化绿光 OLED]]。[^1]

| 终端 | 峰值 EQE（%） | 工作 EQE（%） |
|---|---:|---:|
| 无 | 33.2 | 25.4 |
| 1 wt% BN2 | 43.8 | 21.6 |
| 2 wt% tCzphB-Fl | 43.3 | 28.3 |

## 没有终端时的读数很重要

以无终端器件为基准，BN2 组的工作效率下降 3.8 个百分点，tCzphB-Fl 组则提高 2.9 个百分点。只列两个高峰值会掩盖相反的变化方向。[^1]

## 结论的适用范围

为分离浓度和终端身份的影响，可以补做 2 wt% BN2 与 1 wt% tCzphB-Fl，并在相同亮度下用积分光谱检查残余磷光。

::: wiki-related
- [[residual-host-emission|主体残余发光]]
- [[energy-transfer|能量转移、分子内级联与超荧光]]
- BN2 的分子记录
- tCzphB-Fl 的分子记录
:::

::: wiki-sources
[^1]: 纯有机 3,2-PIC-TXT／XT 室温磷光敏化绿光 OLED，[主文电子页 6](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=6)。
:::
