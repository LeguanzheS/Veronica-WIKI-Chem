---
page_id: xu-2023-dczbno-tczbno.md
title: DCzBNO／TCzBNO 的外围咔唑与 B/N/O 窄带 OLED
aliases:
  - DCzBNO
  - TCzBNO
  - Yulin Xu 2023
  - '0178'
  - 10.1039/d3tc02574h
keywords:
  - CzBNO
  - B/N/O
  - 外围咔唑
  - 26DCzPPy
  - TADF 敏化
  - 3Cz2CN
  - 3Cz2BN
---

# DCzBNO／TCzBNO 的外围咔唑与 B/N/O 窄带 OLED

## 简介

::: wiki-intro
Xu、Han 等在 B/N/O 稠环 CzBNO 母体的硼间位引入额外咔唑，分别得到 DCzBNO 和 TCzBNO。Fig. 1 给出三者结构。B3LYP/6-31G(d) 结果显示 HOMO 向外围咔唑延伸；PBE0/def2-SVP 计算中，母体、DCzBNO、TCzBNO 的 S₁／振子强度依次为 3.19 eV／0.2611、3.00 eV／0.1172、2.92 eV／0.1174。两种新材料在 TGA 失重 5 wt% 时为 397 和 420 °C。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1039/d3tc02574h[^3]
- 原文篇幅：7 页（PDF）[^3]
:::

## 甲苯溶液与 26DCzPPy 掺杂膜

| 样品 | 吸收峰／甲苯 PL 峰／PL 带宽 | 5 wt% 膜 PL 峰／PL FWHM | 5 wt% 膜 PLQY | τ_p／τ_d | k_F／k_ISC／k_RISC（s⁻¹） |
| --- | --- | --- | ---: | --- | --- |
| DCzBNO | 429／468／36 nm | 478／47 nm | 95% | 9.8 ns／129.0 µs | 6.88 × 10⁷／2.96 × 10⁷／1.09 × 10⁴ |
| TCzBNO | 446／497／48 nm | 495／48 nm | 90% | 7.2 ns／74.5 µs | 4.38 × 10⁷／9.03 × 10⁷／3.84 × 10⁴ |

Table 1 的吸收、稳态 PL 和能级来自约 10⁻⁵ M 甲苯溶液，T₁ 取 77 K 磷光起始边；寿命和速率取 5 wt% 发光体／26DCzPPy 膜。速率按表头倍率记录。CzBNO 对照掺杂膜的 PLQY 为 50%，该句未单列母体掺量。[^2][^4]

Table 1 所列 S₁／T₁／ΔE_ST 分别为 2.86／2.80／0.08 eV 及 2.74／2.57／0.16 eV。两组报告值均与按各自表列 S₁、T₁ 直接相减有差别，且 TCzBNO 在 §2.3 正文的 ΔE_ST 为 0.19 eV。正文给出的吸收起始边能隙 2.70／2.64 eV、CV 的 HOMO −5.95／−5.99 eV 及随后报告的 LUMO −2.78／−2.88 eV 也无法按正文所称关系直接复算，保留各自来源报告值。光激发 PL 与后述器件 EL 分别查表。[^1][^2][^4]

## 直接与 TADF 敏化器件

| 器件 | 终端 | 敏化剂 | 开启电压 | EL 峰／FWHM | 最大亮度 | 最大 EQE | CIE (x,y) | 1000 cd/m² EQE 滚降 |
| --- | --- | --- | ---: | --- | ---: | ---: | --- | ---: |
| A | DCzBNO | 无 | 3.4 V | 480／48 nm | 18,071 cd/m² | 21.6% | (0.13, 0.28) | 67% |
| B | TCzBNO | 无 | 3.8 V | 489／48 nm | 16,380 cd/m² | 16.7% | (0.14, 0.38) | 51% |
| C | DCzBNO | 见下文 | 3.8 V | 469／45 nm | 17,990 cd/m² | 31.7% | (0.13, 0.15) | 34% |
| D | TCzBNO | 见下文 | 3.8 V | 482／52 nm | 31,839 cd/m² | 36.5% | (0.13, 0.25) | 25% |

Table 2 的开启电压按 1 cd/m²，CIE 按 1000 cd/m²。A 的最佳终端份额为 5 wt%，1000 cd/m² 时 EQE 为 7.1%。A／B 系列制备 3、5、8 wt% 梯度，主文没有为 B 的整行明确指定掺量，且 §2.4 正文给 B 的色坐标为 (0.13, 0.28)。C／D 的正文给出 1000 cd/m² EQE 滚降，相应档位的绝对 EQE 没有明确列值。[^4][^5][^6]

直接器件层序为 ITO／HAT-CN（5 nm）／TAPC（30 nm）／TCTA（15 nm）／mCBP（10 nm）／26DCzPPy:终端（25 nm）／PO-T2T（20 nm）／ANT-BIZ（30 nm）／Liq（2 nm）／Al（100 nm）。本研究 5 wt% CzBNO 直接对照开启 3.8 V，最大亮度 4,559 cd/m²，最大 EQE 5.3%。[^4]

C／D 的 EML 含 26DCzPPy、20 wt% TADF 敏化剂和 1 wt% 终端，并把 PO-T2T 减到 10 nm。**敏化剂的报告存在命名异文**。主文 §2.4 与 Table 2 写 3Cz2BN，电子页 5 的 Fig. 3b 分子标注为 3Cz2CN，RSC 在线 ESI Fig. S26 的膜标注也写 3Cz2CN。主文该处引用的 Konidena 等 Ref. 39 把联苯二甲腈结构命名为 3Cz2BN，与 Fig. 3b 可见的二氰基联苯结构一致。保留两种原文拼写，并以结构和引文限定身份。[^7]作者从 EL 无明显敏化剂残余发射及器件效率变化讨论敏化作用，并提出更远的分子接触距离可能减小短程 Dexter 损失。[^5][^6][^8]

## 相关研究

- [[han-2022-czbno|Han 等的 CzBNO 母体]] 是 Ref. 35。其 26DCzPPy 中 3 wt% CzBNO 直接 OLED 的 EL 为 454 nm、FWHM 为 36 nm、最大 EQE 为 13.6%，另有 CzSi／USF 敏化系列。本页的 5 wt% CzBNO 自制对照来自 Xu 等的器件。[^1][^4][^9]
- [[jiang-2022-bncp|BN-CP1 的器件及浓度序列]] 是 Ref. 36，对照外围改造及阻挡层设计。[[huang-2023-bno-dmac|BNO-DPAC／BNO-DMAC／BNO-tBuDMAC]] 可对照 B/N/O 骨架的其他给体修饰及 RISC 策略。[^4][^9]

::: wiki-sources
[^1]: Yulin Xu、Jianmei Han 等，*J. Mater. Chem. C* 11（2023），13733–13739。[RSC 正式版](https://doi.org/10.1039/d3tc02574h) · [电子页 1，题录](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=1) · [电子页 2，引言、制备、计算及溶液结果](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=2)。
[^2]: 同文，[电子页 3，Figs. 1–2 与 §2.3](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=3)。
[^3]: [原文电子页 1](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=1) · [DOI](https://doi.org/10.1039/d3tc02574h)
[^4]: 同文，[电子页 4，Table 1、膜光物理及直接器件](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=4)。
[^5]: 同文，[电子页 5，Figs. 3–4、Table 2 及敏化器件层序](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=5)。
[^6]: 同文，[电子页 6，滚降与机制讨论](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=6)。
[^7]: R. K. Konidena、J. Lim、J. Y. Lee，*Chemical Engineering Journal* 416（2021），129097。[Elsevier 原文，3Cz2BN 命名与化学全名](https://www.sciencedirect.com/science/article/abs/pii/S1385894721006884)。
[^8]: [RSC ESI 可检索文本，电子页 23](https://www.rsc.org/suppdata/d3/tc/d3tc02574h/d3tc02574h1.pdf#page=23) 支持 Fig. S26 的命名。本次未取得 ESI PDF 原件，未收入附件，也未从补充曲线推估精确器件数。
[^9]: 同文，[电子页 7，Refs. 35–39](../raw/imports/papers/xu-2023-dczbno-tczbno.pdf#page=7)。
:::
