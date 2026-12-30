---
page_id: oled-rank-reversal.md
title: 峰值冠军为何在高亮度落后？
aliases:
  - 高亮度排名反转
keywords:
  - EQE
  - 高亮度
  - 主体
  - 复合区
  - 滚降
---

# 峰值冠军为何在高亮度落后？

## 简介

::: wiki-intro
用同一发射体的配方排名反转检验主体依赖的高驱动损耗。
:::

::: wiki-infobox
- 研究对象：OLED 器件效率
- 对照内容：峰值与高亮度的相对排序
:::

## 从两组排名反转出发

| 论文内配对 | 峰值 EQE，A／B | 10,000 cd/m² EQE，A／B | B 相对 A 的差值变化 |
|---|---:|---:|---:|
| m-DBCz＋Ir(ppy)₃，PhCzBCz／DMIC-TRZ | 36.7%／36.3% | 27.4%／33.9% | −0.4 → +6.5 个百分点 |
| [pPXSe-BN](/molecules/LIB-CB2D2E2ADD13ABCF)／[mPXSe-BN](/molecules/LIB-ABC286C61DBC2F06)，同一 3 wt% 双主体配方 | 31.7%／33.1% | 18.8%／13.5% | +1.4 → −5.3 个百分点 |
| (BzIPr)AuBN，同一混合主体 2／4 wt% | 30.3%／24.8% | 22.2%／21.7% | −5.5 → −0.5 个百分点 |

[[cai-2023-m-dbcz|m-DBCz]] 的敏化剂与终端质量分数分别固定为 20% 和 1%，改变主体。[[chen-2024-pxse-bn|PXSe-BN]] 改变发射体连接位置，因此涉及不同变量。[[cai-2022-au-bn|AuBN]] 是边界例：差距缩小，但在高亮端仍未反转。三个比较各自限定在论文内。峰值点对应的电流密度可能不同，端点可以确认排名变化，交叉亮度和不确定度还需测量。[^1][^2][^3]

## 可检验问题

主体改变是否会让复合区在高电流下以不同速度向界面偏移，导致峰值相近的配方在高亮端分开？另一种解释是复合区位置基本稳定，但局部三重态或极化子密度与猝灭系数不同。按亮度对齐还可能引入光谱光视效率和出射差异，须另作校正。

优先复做 m-DBCz 的 D／E 配方。记录同电流密度下的角积分光子效率与温度，并用分深度的稀薄探针定位复合区，设未插探针器件验证扰动。若换主体后复合区移动与效率差同步出现，且用传输层厚度拉回复合区可缩小高驱动差距，支持复合区解释。若复合区重合而差距仍在，再用脉冲 EL 与独立薄膜动力学检验局部猝灭。若差距只在等亮度对齐时出现，优先检查光谱及角分布。现有端点支持开展这个对照，机理仍待测量。

相关：[[risc-residence-bottleneck|RISC 与激子驻留]] · [[research-discovery|研究专题目录]]

## 把观察点移到 1000 cd/m²

[[li-2026-pac-interlayer|ν-DABNA 的 D3 与 D4]] 在相近蓝光峰位下给出另一组反转。D4 相对 D3 的峰值 EQE 低 5.5 个百分点，在 1000 cd/m² 下却高 2.8 个百分点。同起始亮度的 LT90 也从 1.1 h 增至 16.0 h。两者差值变化为 8.3 个百分点，不能据此确定曲线交点。见器件结构[^4]与表 2[^5]。

[[gao-2026-sftrz-dabna|SFTRZ 与 t-DABNA 浓度系列]] 提供了判断反转强度的边界例。10 和 20 wt% 的峰值 EQE 为 31.38% 和 29.56%，到 1000 cd/m² 时为 25.49% 和 25.53%。这个表面反转仅差 0.04 个百分点，缺少重复器件误差时应保留为待复核的近似并列。见表 2[^6]。

## 浓度与亮度会同时改变筛选结果吗？

[[btc-dual-donor-concentration|NBO-BTC 与 NBN-BTC]] 提供了一个能同时改变两个条件的例子。以下差值均为前者减后者，单位为百分点，按原文表 2[^7]复算。

| 掺杂量 | 峰值 EQE 差 | 100 cd/m² 的 EQE 差 | 1000 cd/m² 的 EQE 差 |
|---|---:|---:|---:|
| 1 wt% | −13.1 | −17.0 | −10.1 |
| 5 wt% | −2.8 | −9.0 | −6.0 |
| 10 wt% | +4.8 | −1.8 | −2.3 |
| 20 wt% | +5.6 | +2.3 | +1.5 |
| 30 wt% | +10.7 | +5.5 | +3.0 |

在 10 wt% 下，按峰值筛选和按两个工作亮度筛选会得到相反答案。若按固定亮度决策，下一组实验值得优先补测 10 至 20 wt% 的中间浓度，并记录色坐标和器件重复误差。峰值未必来自相同亮度，不能把峰值列当作最低亮度列。

另一种反转出现在 [[keshri-accz3-macrocycles|大环发光体]] 中，表 3[^8] 在 100 cd/m² 就观察到排序变化。若目标转为降低功耗，还需核对 [[zeng-mfldicz-tandem|串联蓝光器件]] 的功率效率[^9]。

::: wiki-sources
[^1]: [Cai 2023，电子页 6，Table 3](../raw/imports/papers/cai-2023-m-dbcz.pdf#page=6)。
[^2]: [Chen 2024，电子页 7，Fig. 4](../raw/imports/papers/chen-2024-pxse-bn.pdf#page=7)。
[^3]: [Cai 2022，电子页 7，Table 3](../raw/imports/papers/cai-2022-au-bn.pdf#page=7)。
[^4]: PAC 分层敏化与 ν-DABNA 的高亮度效率反转，[器件结构](../raw/imports/papers/li-2026-pac-interlayer.pdf#page=5)，电子页 5。
[^5]: PAC 分层敏化与 ν-DABNA 的高亮度效率反转，[表 2](../raw/imports/papers/li-2026-pac-interlayer.pdf#page=6)，电子页 6。
[^6]: SFTRZ 与 t-DABNA 激基复合物的浓度窗口，[表 2](../raw/imports/papers/gao-2026-sftrz-dabna.pdf#page=7)，电子页 7。
[^7]: 双给体 NBO-BTC 与 NBN-BTC 的浓度响应反转，[原文表 2](../raw/imports/papers/btc-dual-donor-concentration.pdf#page=8)，电子页 8。
[^8]: 硼掺杂氮杂杯芳烃的蓝光效率反转，[表 3](../raw/imports/papers/keshri-accz3-macrocycles.pdf#page=7)，电子页 7。
[^9]: mFLDICz 串联器件的外量子效率与功率效率分歧，[功率效率](../raw/imports/papers/zeng-mfldicz-tandem.pdf#page=4)，电子页 4。
:::
