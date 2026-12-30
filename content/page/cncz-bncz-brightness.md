---
page_id: cncz-bncz-brightness.md
title: CNCz-BNCz 的高亮效率与相对增益为何选出不同配方
aliases:
  - CNCz-BNCz 敏化器件对照
keywords:
  - CNCz-BNCz
  - DACT-II
  - NAC-1
  - NAC-4
  - DMIC-TRZ
  - 效率滚降
---

# CNCz-BNCz 的高亮效率与相对增益为何选出不同配方

## 简介

::: wiki-intro
如果目标是在 1000 cd/m² 下获得最高 EQE，六组已报道配方中应优先看 [[liu-2021-cncz-bncz|Liu 等的器件 C]]。若按同亮度效率相对各自无额外敏化剂对照的倍数筛选，则应看 [[zhan-nac-cncz-bncz|Zhan 等的 NAC-1 敏化器件]]。两篇采用的主体和器件结构不同，不能据此给敏化剂本身排名。
:::

::: wiki-infobox
- 研究对象：CNCz-BNCz 的器件配方
- 对照内容：高亮效率与相对增益
:::

## 同一终端的六组器件

|来源与主体|额外敏化剂|EL 峰 / 半峰宽 nm|峰值 EQE %|1000 cd/m² 的 EQE %|保留率|
|---|---|---:|---:|---:|---:|
|Liu A · CBP|无|584 / 49|23.0|5.4|23.5%|
|Liu B · CBP|DACT-II|584 / 50|24.7|7.8|31.6%|
|Liu C · 32aICTRZ|DACT-II|583 / 49|33.7|16.4|48.7%|
|Zhan · DMIC-TRZ|无|586 / 55|26.7|2.5|9.4%|
|Zhan · DMIC-TRZ|NAC-1|584 / 52|33.0|14.4|43.6%|
|Zhan · DMIC-TRZ|NAC-4|586 / 58|30.0|7.6|25.3%|

高亮效率和峰值保留率都以 Liu C 最高。改为与各自研究的起始配方相比，Liu C 是 A 的 3.04 倍，NAC-1 组是 DMIC-TRZ 对照的 5.76 倍。后者的基线只有 2.5%，因此大倍数不等同于更高的绝对效率。Liu A 到 C 同时更换了主体，倍数只描述配方变化。

## 先分开比较主体与敏化剂

在 Liu 的器件中，A 到 B 的高亮 EQE 增加 2.4 个百分点，B 到 C 又增加 8.6 个百分点。把 A 到 C 的全部收益归给 DACT-II 会漏掉主体变化。在 Zhan 的器件中，NAC-1 与 NAC-4 相对于同组对照分别增加 11.9 和 5.1 个百分点。

值得检验的是主体是否会改变两种铜敏化剂的高亮排序。可在相同器件堆叠下交叉更换主体和敏化剂，每个主体另设无额外敏化剂对照，固定终端含量。若换主体后 NAC-1 与 NAC-4 的效率差反向，再结合供体残余发光、瞬态衰减和单载流子电流区分传能与电荷平衡。

## 来源与计算边界

保留率为指定亮度的 EQE 除以该器件峰值，按原表显示值计算，保留一位小数。这个比例不表示器件老化寿命。

- Liu 等表 1[^1]及图 3[^2]。
- Zhan 等表 2[^3]及发光层组成[^4]。终端 1 wt%，加铜时为 5 wt%。参考文献 60[^5]列出了 Liu 等的原始论文。

::: wiki-sources
[^1]: 氰基取代 CNCz-BNCz 的橙红光与三组发光层，[Liu 等表 1](../raw/imports/papers/liu-2021-cncz-bncz.pdf#page=4)，电子页 4。
[^2]: 氰基取代 CNCz-BNCz 的橙红光与三组发光层，[图 3](../raw/imports/papers/liu-2021-cncz-bncz.pdf#page=3)，电子页 3。
[^3]: Zhan 等原始研究｜铜敏化 CNCz-BNCz 的峰值优势能保留到高亮吗，[Zhan 等表 2](../raw/imports/papers/zhan-nac-cncz-bncz.pdf#page=7)，电子页 7。
[^4]: Zhan 等原始研究｜铜敏化 CNCz-BNCz 的峰值优势能保留到高亮吗，[发光层组成](../raw/imports/papers/zhan-nac-cncz-bncz.pdf#page=6)，电子页 6。
[^5]: Zhan 等原始研究｜铜敏化 CNCz-BNCz 的峰值优势能保留到高亮吗，[参考文献 60](../raw/imports/papers/zhan-nac-cncz-bncz.pdf#page=8)，电子页 8。
:::
