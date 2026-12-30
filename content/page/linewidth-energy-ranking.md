---
page_id: linewidth-energy-ranking.md
title: 换成能量单位后，谁的谱带更窄？
aliases:
  - 能量带宽排序
  - 跨颜色的半峰宽比较
keywords:
  - FWHM
  - 能量带宽
  - 波长
  - 光谱转换
  - 谱尾
---

# 换成能量单位后，谁的谱带更窄？

## 简介

::: wiki-intro
[[research-discovery|研究专题]] · [[spectral-evidence|光谱证据]]
:::

::: wiki-infobox
- 研究对象：发光光谱
- 对照内容：波长宽度与能量宽度
:::

若用固定的 nm 上限同时筛选蓝光和红光材料，即使能量宽度相近，也可能优先留下短波发射体。下面先看作者同时列出两种单位的表格，再检查只能估算的情况。

## 两组实测数据给出不同结果

|系列与条件|材料|峰位|半峰宽（波长）|半峰宽（能量）|
|---|---|---:|---:|---:|
|[[tpbn-triptycene-red|三蝶烯器件 EL]]|TpBN-tBuCz|548 nm|55 nm|0.22 eV|
|同组 EL|TpBN-CzDPA|620 nm|64 nm|0.20 eV|
|[[lee-2026-dbn-chalcogen-bridges|双硼 1 wt% SiDBFCz 膜 PL]]|DBN-H|446 nm|27 nm|0.17 eV|
|同组 PL|DBN-S|476 nm|32 nm|0.17 eV|

第一组的红光器件在波长单位下更宽，在能量单位下更窄。第二组相差 5 nm，但按作者保留的两位小数，两者的能量宽度相同。这种并列受报告精度限制。两组分别为 EL 和 PL，只在各组内部比较。[^1][^2]

## 能否从峰位和半峰宽直接补出 eV？

由 E = hc/λ 在峰位附近作一阶展开，得到 ΔE ≈ 1239.84 × Δλ / λ²，波长单位为 nm。对上表前两行分别得到约 0.227 和 0.206 eV，能复现排序，不能精确还原原表读数。[^1]

[[bncz-os-phosphor|BNCz-O 与 BNCz-S]] 都报告 28 nm 的 EL 半峰宽。按 489 和 504 nm 的峰位估算，分别约为 0.145 和 0.137 eV。这是推算值，未写入实测性质栏。仅有两个标量，不能恢复不对称谱形。[^3]

## 怎样检验这个偏差对筛选的影响

先在相同介质与激发方式下按发射颜色分层。对有原始光谱的样本，转换横轴时按光谱密度定义进行雅可比修正，重新求峰位和两侧半高点。再比较固定 nm 阈值和固定 eV 阈值各自漏掉哪些候选。若目标是显示色纯度，还应保留色坐标和谱尾信息。[[gierschner-2026-color-purity|色纯度综述]] 提供了等能量宽度模拟谱以及考虑振动边带的有效带宽定义。[^4][^5]

## 两个红光候选的排序对单位有多敏感？

取 [[zhao-red-donor-rbn|R-BN 给体系列]] 的表 3 模拟带宽[^6]，暂用表 4 发射波长[^7]作为中心波长。CzMe-R-BN 为 642.62 nm、26.3 nm，PTZ-R-BN 为 651.59 nm、26.7 nm。按上面的一阶式，能量宽度依次约为 78.96 和 77.97 meV，顺序反转。

两者仅差约 1 meV。这是用两张表做的敏感性检验，未确认表 4 的波长对应振动分辨曲线的最高点。加上原始光谱表[^8]与理论稿选取的参照列存在差异，不能据此认定哪一种分子的真实谱带更窄。

::: wiki-sources
[^1]: [三蝶烯论文，表 1 双单位器件数据](../raw/imports/papers/tpbn-triptycene-red.pdf#page=6)。
[^2]: [Lee 与 Yasuda，表 1 薄膜行及介质脚注](../raw/imports/papers/lee-2026-dbn-chalcogen-bridges.pdf#page=4)。
[^3]: [BNCz-O/S，表 2 波长数据](../raw/imports/papers/bncz-os-phosphor.pdf#page=6)。
[^4]: [Gierschner 等，图 2–3，等宽模拟与振动边带](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=5)。
[^5]: [同文，谱转换与测量误差](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=6)。
[^6]: Zhao 等 · 六种 R-BN 给体的红光带宽预测，[表 3 模拟带宽](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=40)，电子页 40。
[^7]: Zhao 等 · 六种 R-BN 给体的红光带宽预测，[表 4 发射波长](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=41)，电子页 41。
[^8]: PXZ-R-BN／BCz-R-BN 的长波近红外器件，[原始光谱表](../raw/imports/papers/hua-2024-pxz-r-bn.pdf#page=3)，电子页 3。
:::
