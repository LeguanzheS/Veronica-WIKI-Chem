---
page_id: effective-spectral-bandwidth.md
title: 有效谱宽与半峰全宽的色纯度偏差
aliases:
  - 有效带宽 γE 与十分之一峰宽 FWTM
  - 振动边带拖尾与色纯度评价
keywords:
  - 有效带宽
  - 半峰全宽
  - FWTM
  - 振动耦合
  - 色纯度
---

# 有效谱宽与半峰全宽的色纯度偏差

## 简介

::: wiki-intro
半峰全宽（FWHM）只度量主峰半高处的局部宽度，不能反映半高以下的高频振动肩峰或聚集长波谱尾。当材料主峰极尖但伴随明显振动边带时，单凭 FWHM 排序会与整谱积分的有效带宽（γ_E）、十分之一峰高全宽（FWTM）及实际 CIE 色纯度产生方向相反的判断。[^1][^2]
:::

::: wiki-infobox
- 补充谱形量：整谱有效带宽 γ_E（eV）、十分之一峰高全宽 FWTM（nm）、CIE 色度坐标
- 核查条件：波长（nm）与能量（eV）换算的雅可比因子、重吸收敏感的超稀溶液浓度
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DOBFT](/molecules/LIB-A878E1A65F9E1A30) |
| 分子与性质 | [DOBFIT](/molecules/LIB-05A4FDF3C3A253CA) |
| 分子与性质 | [DABNA-1](/molecules/LIB-A501B12F12E27B46) |

## 同一溶剂口径下 FWHM 与有效带宽 γ_E 的排序反转

[[song-2024-phod|Song 等的多杂芳环离域（PHOD）研究]]在同一甲苯测试口径下并列报告了 DOBFT、DOBFIT 与 DABNA-1 的主峰半峰宽及计入峰外振动边带的有效带宽 γ_E：按 FWHM 排名，DOBFIT（15 nm）和 DOBFT（16 nm）明显窄于 DABNA-1（23 nm）；但计入低能振动肩峰后，三者的有效带宽 γ_E 依次为 0.29、0.30 与 0.24 eV，DABNA-1 反而是整谱能量分布最集中的分子。因此评价 BT.2020 色纯度时，主峰半高处的毫米级收窄不能替代对振动边带与长波拖尾的积分检查。[^1]

| 样品与文献 | 测试介质与浓度 | 发射峰（nm） | 半峰全宽 FWHM（nm） | 峰尾补充指标（γ_E 或 FWTM） | 来源 |
|---|---|---|---|---|---|
| DOBFT（Song 2024） | 甲苯溶液 | 436 | 16 | γ_E = 0.30 eV | [^1] |
| DOBFIT（Song 2024） | 甲苯溶液（3 wt% OLED EL 19 nm） | 441 | 15 | γ_E = 0.29 eV | [^1][^3] |
| DABNA-1（Song 2024 同口径对照） | 甲苯溶液 | 453 | 23 | γ_E = 0.24 eV（整谱最窄） | [^1] |
| m-CzB10-Mes（Mamada） | 甲苯常规 → 稀释至 10⁻⁷ M | — | 7.5 → 6.9 | FWTM = 17.5 → 15.9 nm（薄膜 FWHM 9.1 nm） | [^2][^4] |
| α-BNTh-CN（Ming 2026） | 稀甲苯 PL ／ 2 wt% SiTrzCz2 EL | 476 ／ 479 | 8.7 ／ 8.9 | 1,000 cd/m² 实测器件 EL 仍低于 10 nm | [^5][^6] |

## 十分之一峰宽（FWTM）与超窄谱的自吸收稀释效应

当发射谱压窄至 10 nm 以下、斯托克斯位移极小时，溶液浓度引起的自吸收与聚集微扰足以改变小数点后的带宽读数。[[mamada-czb10-mes|Mamada 等在 m-CzB10-Mes 手稿]]中同时报告 FWHM 与 FWTM：甲苯溶液稀释至 10⁻⁷ M 后，FWHM 由 7.5 nm 降至 6.9 nm，FWTM 由 17.5 nm 降至 15.9 nm（3-甲基戊烷中 FWHM 达 5.5 nm，薄膜中为 9.1 nm）。[[ming-2026-bnth|Ming 等的 α-BNTh-CN]] 则在 2 wt% SiTrzCz2 电致发光器件、1,000 cd/m² 亮度下直接测得 8.9 nm 的 EL 半峰宽。跨论文汇总“亚 10 nm 发光体”时，应先区分超稀非极性溶液 PL、掺杂薄膜 PL 与指定工作亮度下的器件 EL，并附带 FWTM 或 CIE 坐标核验谱尾。[^2][^4][^5][^6]

::: wiki-related
- [[song-2024-phod|DOBFT 与 DOBFIT 的半峰宽、有效带宽和色纯度]]
- [[mamada-czb10-mes|m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到]]
- [[ming-2026-bnth|α-BNTh 系列的噻吩几何调节与超窄带蓝光]]
- [[半峰全宽|半峰全宽]]
- [[linewidth-energy-ranking|换成能量单位后，谁的谱带更窄？]]
:::

::: wiki-sources
[^1]: DOBFT 与 DOBFIT 的半峰宽、有效带宽和色纯度，[电子页 5，Table 1 甲苯中三种分子的 FWHM 与有效带宽 γE](../raw/imports/papers/song-2024-phod.pdf#page=5)。
[^2]: m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到，[电子页 4，图 2A 稀释至 10⁻⁷ M 的 FWHM 与 FWTM](../raw/imports/papers/mamada-czb10-mes.pdf#page=4)。
[^3]: DOBFT 与 DOBFIT 的半峰宽、有效带宽和色纯度，[电子页 7，Fig. 5 DOBFIT 初步器件 19 nm EL](../raw/imports/papers/song-2024-phod.pdf#page=7)。
[^4]: m-CzB10-Mes 的 6.9 nm 谱宽在哪个浓度下得到，[电子页 1，摘要中的 3-甲基戊烷与薄膜谱宽条件](../raw/imports/papers/mamada-czb10-mes.pdf#page=1)。
[^5]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[电子页 5，Table 1 稀甲苯光谱](../raw/imports/papers/ming-2026-bnth.pdf#page=5)。
[^6]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[电子页 6，Table 2 SiTrzCz2 器件在 1,000 cd/m² 的 EL 线宽](../raw/imports/papers/ming-2026-bnth.pdf#page=6)。
:::
