---
page_id: linewidth-energy-ranking.md
kind: entry
title: 换成能量单位后，谁的谱带更窄？
description: 两组双单位实测表显示，按波长排序的带宽差异在能量单位下可能反转或消失。
aliases:
- 能量带宽排序
- 跨颜色的半峰宽比较
keywords:
- FWHM
- 能量带宽
- 波长
- 光谱转换
- 谱尾
legacy_kind: topic
---

# 换成能量单位后，谁的谱带更窄？


[[research-discovery|研究专题]] · [[spectral-evidence|光谱证据]]

若用固定的 nm 上限同时筛选蓝光和红光材料，即使能量宽度相近，也可能优先留下短波发射体。下面先看作者同时列出两种单位的表格，再检查只能估算的情况。

## 两组实测数据给出不同结果

|系列与条件|材料|峰位|半峰宽（波长）|半峰宽（能量）|
|---|---|---:|---:|---:|
|[[tpbn-triptycene-red|三蝶烯器件 EL]]|TpBN-tBuCz|548 nm|55 nm|0.22 eV|
|同组 EL|TpBN-CzDPA|620 nm|64 nm|0.20 eV|
|[[lee-2026-dbn-chalcogen-bridges|双硼 1 wt% SiDBFCz 膜 PL]]|DBN-H|446 nm|27 nm|0.17 eV|
|同组 PL|DBN-S|476 nm|32 nm|0.17 eV|

第一组的红光器件在波长单位下更宽，在能量单位下更窄。第二组相差 5 nm，但按作者保留的两位小数，两者的能量宽度相同。这种并列受报告精度限制。两组分别为 EL 和 PL，只在各组内部比较。[^tp][^db]

## 能否从峰位和半峰宽直接补出 eV？

由 E = hc/λ 在峰位附近作一阶展开，得到 ΔE ≈ 1239.84 × Δλ / λ²，波长单位为 nm。对上表前两行分别得到约 0.227 和 0.206 eV，能复现排序，不能精确还原原表读数。[^tp]

[[bncz-os-phosphor|BNCz-O 与 BNCz-S]] 都报告 28 nm 的 EL 半峰宽。按 489 和 504 nm 的峰位估算，分别约为 0.145 和 0.137 eV。这是推算值，未写入实测性质栏。仅有两个标量，不能恢复不对称谱形。[^os]

## 怎样检验这个偏差对筛选的影响

先在相同介质与激发方式下按发射颜色分层。对有原始光谱的样本，转换横轴时按光谱密度定义进行雅可比修正，重新求峰位和两侧半高点。再比较固定 nm 阈值和固定 eV 阈值各自漏掉哪些候选。若目标是显示色纯度，还应保留色坐标和谱尾信息。[[gierschner-2026-color-purity|色纯度综述]] 提供了等能量宽度模拟谱以及考虑振动边带的有效带宽定义。[^width][^conversion]

## 来源与计算边界

[^tp]: [三蝶烯论文，表 1 双单位器件数据](/moegirl-demo/raw-assets/papers/tpbn-triptycene-red.pdf#page=6)。
[^db]: [Lee 与 Yasuda，表 1 薄膜行及介质脚注](/moegirl-demo/raw-assets/papers/lee-2026-dbn-chalcogen-bridges.pdf#page=4)。
[^os]: [BNCz-O/S，表 2 波长数据](/moegirl-demo/raw-assets/papers/bncz-os-phosphor.pdf#page=6)。
[^width]: [Gierschner 等，图 2–3，等宽模拟与振动边带](/moegirl-demo/raw-assets/papers/gierschner-2026-color-purity.pdf#page=5)。
[^conversion]: [同文，谱转换与测量误差](/moegirl-demo/raw-assets/papers/gierschner-2026-color-purity.pdf#page=6)。
