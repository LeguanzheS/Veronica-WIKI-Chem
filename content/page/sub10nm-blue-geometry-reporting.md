---
page_id: sub10nm-blue-geometry-reporting.md
title: 报告低于 10 nm 的超窄带谱宽时，噻吩减阻与十硼扩展分别依赖什么介质和浓度？
aliases:
  - α-BNTh-CN、m-CzB10-Mes、2CzBN-BNB 与 DPA-B10 的亚 10 nm 谱宽对照
keywords:
  - 超窄带
  - α-BNTh-CN
  - m-CzB10-Mes
  - 2CzBN-BNB
  - DPA-B10
---

# 报告低于 10 nm 的超窄带谱宽时，噻吩减阻与十硼扩展分别依赖什么介质和浓度？

## 简介

::: wiki-intro
文献中若干“半峰全宽低于 10 nm”的纪录分别来自 10⁻⁷ M 超稀烷烃／甲苯光致发光、10⁻⁶ M 溶液光致发光以及 1,000 cd/m² 实测 OLED 电致发光。不同几何压窄路线从稀溶液进入固态器件时的展宽增量与高亮度滚降截然不同。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 四条亚 10 nm 路线：五元噻吩减阻双硼（α-BNTh-CN）、十硼超长稠环（m-CzB10-Mes）、B–N–B 扭曲四硼桥（2CzBN-BNB）、十硼交替稠合（DPA-B10）
- 核对要素：测量模态（PL vs EL）、溶液摩尔浓度（重吸收效应）、器件在 1,000 cd/m² 的实际可用效率
:::

## 四组亚 10 nm 报道从稀溶液到器件 EL 的逐级核查

将四项突破 10 nm 溶液半峰宽的研究放在同一张条件对照表内：[[mamada-czb10-mes|Mamada 等的十硼 m-CzB10-Mes]] 在 3-甲基戊烷中达到 5.5 nm，在甲苯中随浓度稀释至 10⁻⁷ M 由 7.5 nm 压至 6.9 nm（FWTM 由 17.5 压至 15.9 nm），做成固态薄膜后为 9.1 nm；[[hua-2026-dpab10|Hua 等的十硼 DPA-B10]] 在稀甲苯 PL 为 482 nm／9.1 nm，做成 0.6 wt% DMIC-TRZ 溶液加工 OLED 后 EL 为 489 nm／10.9 nm（峰值／1,000 cd/m² EQE 为 38.1%／24.4%）；[[zhou-2026-2czbn-bnb|Zhou 等以 B–N–B 桥连四硼 2CzBN-BNB]] 在 10⁻⁶ M 稀甲苯 PL 为 501 nm／9 nm，1 wt% DMIC-TRZ 直接与敏化 OLED 的 EL 均为 505 nm／12 nm；而[[ming-2026-bnth|Ming 等嵌入五元噻吩减轻近邻排斥的双硼 α-BNTh-CN]] 无需十硼大骨架，在稀甲苯 PL 达 476 nm／8.7 nm，在 2 wt% SiTrzCz2 直接 OLED、1,000 cd/m² 工作亮度下实测 EL 仍低至 479 nm／8.9 nm。[^2][^5][^4][^6][^3][^7][^1][^8]

| 分子与几何策略 | 稀溶液 PL 峰／FWHM（条件） | 固态薄膜或 OLED EL 峰／FWHM | 器件峰值／1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---|---|
| m-CzB10-Mes（十硼稠环） | —／6.9 nm（10⁻⁷ M 甲苯；烷烃 5.5 nm） | 薄膜 PL FWHM 9.1 nm | 手稿聚焦单色自发辐射极限 | [^2][^5] |
| α-BNTh-CN（噻吩减阻双硼） | 476／8.7 nm（稀甲苯） | EL 479／8.9 nm（2 wt% SiTrzCz2，1,000 cd/m²） | 31.4 ／ 3.0（直接器件） | [^1][^8] |
| DPA-B10（十硼交替稠合） | 482／9.1 nm（稀甲苯） | EL 489／10.9 nm（0.6 wt% DMIC-TRZ 溶液 OLED） | 38.1 ／ 24.4（直接溶液器件） | [^4][^6] |
| 2CzBN-BNB（B–N–B 桥四硼） | 501／9 nm（10⁻⁶ M 甲苯） | EL 505／12 nm（1 wt% DMIC-TRZ 直接或敏化） | 直接 31.5／29.5；敏化 42.1／41.4 | [^3][^7] |

## 极窄 EL 线宽与工作亮度效率的同步读数

对比器件列可以发现明显的互补权衡：α-BNTh-CN 虽然在 1,000 cd/m² 真正实现了低于 9 nm 的电致发光线宽，但由于未配敏化剂且氰基修饰双硼核滚降较快，同亮度下直接器件 EQE 仅余 3.0%（同文苯基版 α-BNTh-Ph 峰值达 42.1%，1,000 cd/m² 亦为 5.3%）；相反，DPA-B10（脱氧甲苯延迟寿命短至 136.4 ns）与 2CzBN-BNB（k_RISC 约 10⁶ s⁻¹）进入固态 EL 后线宽虽微增 2–3 nm 至 10.9 和 12 nm，却在无敏化直接器件中就把 1,000 cd/m² 的 EQE 维持在 24.4% 与 29.5%（2CzBN-BNB 加 4tCzBN-PhCN 敏化后更达 41.4%）。[^8][^4][^6][^7]

## 证据边界

比较“最窄谱宽”时不能将 10⁻⁷ M 烷烃／甲苯 PL 与器件 EL 混排；比较亚 12 nm 电致发光器件时，除记录波长半峰宽外还应换算能量宽度（479 nm 处的 8.9 nm 与 505 nm 处的 12 nm 在 meV 尺度差距小于 nm 差值）并同时报告 1,000 cd/m² 的实际效率。

::: wiki-related
- [[ming-2026-bnth|α-BNTh 系列的噻吩几何调节与超窄带蓝光]]
- [[mamada-czb10-mes|m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到]]
- [[zhou-2026-2czbn-bnb|2CzBN-BNB 的 B–N–B 桥连、窄谱与绿光敏化]]
- [[hua-2026-dpab10|DPA-B6／B8／B10 的稠合拓扑与极窄发光]]
- [[effective-spectral-bandwidth|有效谱宽与半峰全宽的色纯度偏差]]
:::

::: wiki-sources
[^1]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[电子页 5，Table 1 稀甲苯中四种噻吩嵌入分子的谱宽](../raw/imports/papers/ming-2026-bnth.pdf#page=5)。
[^2]: m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到，[电子页 4，图 2A 10⁻⁷ M 稀释前后 FWHM 与 FWTM](../raw/imports/papers/mamada-czb10-mes.pdf#page=4)。
[^3]: 2CzBN-BNB 的 B–N–B 桥连、窄谱与绿光敏化，[电子页 6，Table 1 10⁻⁶ M 甲苯 9 nm PL 与百万级 RISC](../raw/imports/papers/zhou-2026-2czbn-bnb.pdf#page=6)。
[^4]: DPA-B6／B8／B10 的稠合拓扑与极窄发光，[电子页 5，稀甲苯 9.1 nm PL 与纳秒级延迟寿命](../raw/imports/papers/hua-2026-dpab10.pdf#page=5)。
[^5]: m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到，[电子页 1，摘要中 3-甲基戊烷 5.5 nm 与薄膜 9.1 nm 条件](../raw/imports/papers/mamada-czb10-mes.pdf#page=1)。
[^6]: DPA-B6／B8／B10 的稠合拓扑与极窄发光，[电子页 7，Table 1 0.6 wt% DMIC-TRZ 溶液器件 10.9 nm EL 与效率](../raw/imports/papers/hua-2026-dpab10.pdf#page=7)。
[^7]: 2CzBN-BNB 的 B–N–B 桥连、窄谱与绿光敏化，[电子页 7，Table 2 直接与敏化器件 12 nm EL 及万尼特效率](../raw/imports/papers/zhou-2026-2czbn-bnb.pdf#page=7)。
[^8]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[电子页 6，Table 2 SiTrzCz2 器件 8.9 nm EL 与高亮度效率](../raw/imports/papers/ming-2026-bnth.pdf#page=6)。
:::
