---
page_id: eqe-ranking-lifetime.md
title: 峰值效率排名何时反转，低滚降能预测寿命吗？
aliases:
  - 效率排序反转
  - 低滚降与寿命
keywords:
  - EQE
  - LT90
  - 亮度
  - 效率滚降
  - 敏化
---

# 峰值效率排名何时反转，低滚降能预测寿命吗？

## 简介

::: wiki-intro
从 [[research-discovery|研究专题]] 进入。与 [[narrowband-working-brightness|窄带蓝光工作亮度]] 并读时，可以把筛选分为两个问题。先问换一个亮度是否会改选另一种器件，再问选中的器件能保持多久。
:::

::: wiki-infobox
- 研究对象：不同工作亮度下的 OLED
- 对照内容：峰值效率、滚降与寿命
:::

## 同一系列内，哪些候选会被峰值筛选漏掉？

每行按峰值较高者 A、较低者 B 排列。差值为 A 减 B，单位为百分点。峰值各取自身最大值，后两列才是相同亮度下的比较。[^1][^2][^3]

|系列 A / B|峰值差|100 cd/m² 差|1,000 cd/m² 差|
|---|---:|---:|---:|
|[[tian-sensitized-rgb-thesis|红光 DBP 器件 1 / 5]]|+3.7|−3.0|−1.9|
|[[yang-2023-bndip|BNIP-tBuDPAC / BNDIP]]|+5.3|+3.6|−2.2|
|[[gong-dmi-thesis|DMACDMI / TCzDMI]]|+6.6|+0.5|+0.3|

红光器件 5 在 100 cd/m² 已领先，但两者 CIE 从（0.67，0.33）变为（0.63，0.35）。若要求前者的色坐标，后者未必可替代。第二组在 100 cd/m² 仍由 BNIP-tBuDPAC 领先，到 1,000 cd/m² 时其 EQE 为 23.3%，低于 BNDIP 的 25.5%。第三组在两个指定亮度下都保持原排序。没有连续曲线和误差范围，不能据此给出精确交叉点或断定小差异显著。[^1][^2][^3]

[[hu-bnip-thesis|胡凤平学位论文]] 的 BNIP-tBuDPAC 与期刊表中三个数值一致，只作为数据核对来源。[^4]

## 从亮度扫描到持续点亮，预测在哪一步失效？

[[liang-thqbn-thesis|梁凯淳论文]] 中器件 5 和 6 在 1,000 cd/m² 下分别保留峰值的 4.49/4.56 ≈ 98.5% 和 5.16/5.27 ≈ 97.9%。以相同亮度起测，LT90 却分别为 0.3 h 和 101 h。仅按保持率筛选会优先选中寿命更短的器件。[^5]

## 下一步怎样检验？

一个可检验的假设是，达到指定亮度所需的电流密度可以解释一部分寿命差异。两个器件的发射峰分别为 465 和 491 nm，相同光度亮度下的光子输出和电流应分别核查。先从原始曲线提取初始电流密度，再补做同电流密度和同初始亮度两组老化实验。若同电流下寿命差仍然很大，就需要继续检查材料降解和界面变化。现有表格无法确定原因。[^5]

## 换成同一发射体，排名还会反转吗？

[[icz4b-tetraboron|ICZ4B]] 的 1 wt% 二元器件峰值为 36.5%，三元敏化器件为 33.7%。到 1,000 cd/m² 时，二元仅 9.4%，三元为 17.4%。换成同一发射体仍可出现反转，说明筛选时也要把器件架构列为变量。该文寿命对照只含 L-DABNA-1，无法据此判断 ICZ4B 二元器件是否比三元器件更耐用。图 5 及寿命段[^6]。

[[snbn-sobn-sfbn-green|另一组绿光器件]] 中，B1 到 B3 的峰值 EQE 逐级上升，10 mA/cm² 下 T50 却依次为 357.1、146.6 和 108.1 h。这里固定电流密度，不能与固定初始亮度的 LT90 直接合并。表 1 和测试条件[^7]。

## 同一终端和敏化剂下，三个指标会选出同一主体吗？

[[altankhuyag-mqp-host-stability|烃类主体对照]] 固定 ν-DABNA 和 HDT-1。表 2[^8] 中，1mqp 峰值最高（25.3%），4mqp 在 1000 cd/m² 领先（12.8%），3mqp 则达到最长 LT50（59.5 h）。若按工作亮度选 4mqp，较 3mqp 多 1.9 个效率百分点，代表器件寿命少 11.2 h。

这个方向在重复器件上成立吗？按表 S3[^9]逐列读取，3mqp 最短的 55.1 h 也长于 4mqp 最长的 48.1 h。即使正文均值[^10]与表格复算不符，组间排序仍然一致。样本量和批次限制使这组结果不能直接外推到其他主体。

[[litvinas-pfi-injection|注入层研究]] 的表 1[^11]还显示，加入 PFI 的效率增益在 100 和 1000 cd/m² 分别为 11.5 和 4.4 个百分点。可在同一发光层配方下交叉改变注入层与主体，同步测量瞬态尖峰、工作效率和 LT50，检查寿命排序是否依赖电荷注入条件。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[concentration-brightness-crossover|提高掺杂量后，谱带更窄的异构体还更高效吗？]]
- [[stretching-healing-oled|薄膜能修复，器件就能耐拉伸吗？]]
- [[nudabna-sensitizer-brightness|固定 ν-DABNA，敏化收益会随亮度改变吗？]]
- [[phpxz-lifetime-controls|相近效率下，PhPXZ-tCzBN 的寿命差从何而来？]]

## 用绝对损失还是相对滚降筛选？

[[tdba-solution-deepblue|TDBA 深蓝系列]] 的表 3[^12]中，TDBA-Bz 与 TDBA-Cz 从峰值到 2000 cd/m² 的绝对损失分别为 0.29 和 0.31 个百分点。除以各自峰值，相对滚降为 14.65% 和 4.81%。前一个指标偏向 Bz，后一个偏向 Cz。绝对损失仅差 0.02 个百分点，未提供足够依据判断该差异显著。

另一个例子来自 [[xie-thqx-bn|DQBN 与 tBCQBN]] 的表 3[^13]。在 1000 cd/m²，DQBN 保持率更高，绝对效率却只有 2.6%，低于 tBCQBN 的 6.0%。比较器件时先列指定亮度下的 EQE 与颜色，再列峰值和保持率，避免低峰值带来的误判。

## 先匹配初始亮度再比较腔结构

[[zhao-pson-cavity|深蓝敏化腔器件]]中，C 和 H 初始亮度相同，H 的 LT70 增长约 54%，峰值 EQE 却低 6.8 个百分点。F 组起始亮度较低，宜单列。[[luo-czdicz-tta|蒽敏化器件]]给出 LT97，只能比较早期衰减。

## 当浓度改变峰值与高亮排序

[[selenium-loading-brightness|含硒发射体的三档掺量]]同时展示了绝对高亮效率增加而保留率下降的案例。[[xie-pxzbo-thesis|PXZBO 系列]]则展示了保留率接近、绝对效率不同的情形。

## 峰值与工作亮度需要不同配方吗

[[ir-loading-brightness|铱敏化剂浓度专题]]给出了从 1% 增至 5% 时峰值下降、高亮效率上升的例子。

## 延迟发光与器件衰减的两个时间尺度

[[mamada-blue-tadf-durability|四种蓝光 TADF 分子]]中延迟寿命最长的一组也有最长 LT95。[[hayakawa-delta-dabna-tb|红光终端掺量实验]]则报告 LT99，应分开比较。

::: wiki-sources
[^1]: [田杨，表 4.5](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=109)，器件 1 与 5。
[^2]: [Yang 等，Table 4](../raw/imports/papers/yang-2023-bndip.pdf#page=7)，同表两行。
[^3]: [巩旭，表 7-6](../raw/imports/papers/gong-dmi-thesis.pdf#page=141)，原表 B 减 A。
[^4]: [胡凤平，表 4-3](../raw/imports/papers/hu-bnip-thesis.pdf#page=78)，蒸镀器件。
[^5]: [梁凯淳，表 3-6](../raw/imports/papers/liang-thqbn-thesis.pdf#page=59)，保持率由表列 EQE 计算。
[^6]: ICZ4B 四硼黄光器件的敏化收益随亮度反转，[图 5 及寿命段](../raw/imports/papers/icz4b-tetraboron.pdf#page=7)，电子页 7。
[^7]: SNBN、SOBN 与 SFBN 的效率和寿命排序，[表 1 和测试条件](../raw/imports/papers/snbn-sobn-sfbn-green.pdf#page=6)，电子页 6。
[^8]: Altankhuyag 等 · 烃类主体的载流子积累与蓝光寿命，[表 2](../raw/imports/papers/altankhuyag-mqp-host-stability.pdf#page=13)，电子页 13。
[^9]: Altankhuyag 等 · 烃类主体的载流子积累与蓝光寿命，[表 S3](../raw/imports/papers/altankhuyag-mqp-host-stability.pdf#page=33)，电子页 33。
[^10]: Altankhuyag 等 · 烃类主体的载流子积累与蓝光寿命，[正文均值](../raw/imports/papers/altankhuyag-mqp-host-stability.pdf#page=11)，电子页 11。
[^11]: Litvinas 等 · 溶液加工蓝光器件的空穴注入层对照，[表 1](../raw/imports/papers/litvinas-pfi-injection.pdf#page=7)，电子页 7。
[^12]: TDBA 深蓝溶液器件 · 2000 cd/m² 下的效率保持率，[表 3](../raw/imports/papers/tdba-solution-deepblue.pdf#page=9)，电子页 9。
[^13]: Xie 等 · 四氢喹喔啉硼发光体的薄膜动力学与滚降，[表 3](../raw/imports/papers/xie-thqx-bn.pdf#page=6)，电子页 6。
:::
