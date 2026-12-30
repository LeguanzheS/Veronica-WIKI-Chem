---
page_id: azepine-eight-membered-ring.md
title: 七元与八元非平面杂环稠合
aliases:
  - 中环氮杂环稠合多共振骨架
  - 七元氮杂卓与八元环锁定 MR 发光体
keywords:
  - 氮杂七元环
  - 八元环
  - 非平面构象
  - RISC
  - 效率滚降
---

# 七元与八元非平面杂环稠合

## 简介

::: wiki-intro
在刚性六元稠环多重共振骨架中嵌入七元氮杂环或八元共价锁定环，会迫使局部骨架采取船式／扭船式非平面构象。这种适度弯曲一方面通过振动耦合与扭角调制加速自旋翻转并减轻堆积猝灭，另一方面也可能因激发态构象弛豫而放宽发射谱带，效果取决于成环位置与不对称约束。[^1][^2][^3]
:::

::: wiki-infobox
- 成环尺度：七元单氮／双氮杂环（TAzBN、AzBN2）与给体邻位八元环锁定（m-CzDAz-BNCz）
- 核查指标：构象弛豫引起的 FWHM 变化 vs 高亮度（1,000–5,000 cd/m²）效率保持率
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [TTABN](/molecules/LIB-3EFC031B88827617) |
| 分子与性质 | [TAzBN](/molecules/LIB-538E64D0502D440F) |
| 分子与性质 | [m-CzDAz-BNCz](/molecules/LIB-3A045AAF964D0E47) |

## 七元环嵌入对称与不对称设计的谱宽分叉

[[chen-2024-tazbn|Chen 等的 TAzBN 研究]]以平面性较强的 TTABN 作对照：嵌入氮杂七元环后，2 wt% mCPCN 薄膜延迟寿命由 65.5 μs 缩至 15.8 μs，直接器件在 500 cd/m² 的 EQE 由 8.4% 倍增至 17.2%（10 wt% 时峰值达 27.3%），同时可拆分出 g_PL 为 +0.79／−1.07 × 10⁻³ 的圆偏振发光对映体；代价是稀甲苯与 2 wt% EL 的半峰宽分别从 21、31 nm 放宽到 35、45 nm。相比之下，[[wei-2026-azbn2|Wei 等的不对称七元环 AzBN2]] 在加速 RISC 的同时保住了窄谱：0.5 wt% 掺入 SiTrzCz2 的直接深蓝器件实现 466 nm／24 nm 窄带发射，峰值、1,000 与 5,000 cd/m² 的 EQE 分别达 35.7%、29.8% 与 22.7%（初始 1,000 cd/m² 的 LT50 为 11.6 h）。因此“七元环必然导致宽谱”并不成立，环嵌入对前线轨道变形坐标的耦合位置才是关键。[^1][^4][^5][^2]

| 分子与环尺寸 | 发光层条件 | EL 峰／FWHM（nm） | EQE 峰值／高亮度表现（%） | 来源 |
|---|---|---|---|---|
| TTABN → TAzBN（七元环对照） | mCPCN，2 wt% 直接器件 | 464／31 → 475／45 | 500 cd/m²: 8.4 → 17.2（10 wt% 峰值 27.3） | [^4][^5] |
| AzBN2（不对称二氮七元环） | SiTrzCz2，0.5 wt% 直接器件 | 466／24 | 35.7（峰值）／29.8（1,000）／22.7（5,000 cd/m²） | [^2] |
| m-CzDAz-BNCz／m-DCzDAz-BNCz（八元环） | PhCbBCz: 25 wt% 5tBuCzBN: 3 wt% 终端 | 稀甲苯 PL 504／28；513／34 | 30.2／22.8；32.6／26.1（峰值／1,000 cd/m²） | [^3][^6] |

## 八元环外围锁定与三元器件的掺量下限

[[huang-2024-daz-bncz|Huang 等的八元环锁定研究]]在咔唑给体相邻位构筑八元环（m-CzDAz-BNCz 与双咔唑 m-DCzDAz-BNCz），以扭曲刚性调节短程与长程电荷转移比例。在 PhCbBCz + 25 wt% 5tBuCzBN 三元敏化发光层中，1 wt% 低终端掺量虽有较高峰值效率，却出现未传尽的残余蓝色敏化剂发光；提高至 3 wt% 后能量转移充分，两者在 1,000 cd/m² 下分别维持 22.8% 与 26.1% 的绿光 EQE。使用非平面中环终端配敏化剂时，需同时检查低掺量下的敏化剂残余峰与高掺量下的自身展宽。[^3][^6]

::: wiki-related
- [[chen-2024-tazbn|TAzBN 的七元环、薄膜圆偏振与浓度对照]]
- [[wei-2026-azbn2|AzBN2 的七元环设计、RISC 与深蓝器件]]
- [[huang-2024-daz-bncz|m-CzDAz-BNCz 的八元环锁定与三元器件]]
- [[excited-conformer|激发态构象转换]]
:::

::: wiki-sources
[^1]: TAzBN 的七元环、薄膜圆偏振与浓度对照，[电子页 5，Table 1 稀甲苯光谱与对映体薄膜 g_PL](../raw/imports/papers/chen-2024-tazbn.pdf#page=5)。
[^2]: AzBN2 的七元环设计、RISC 与深蓝器件，[电子页 5，0.5 wt% SiTrzCz2 器件效率、滚降与 LT50](../raw/imports/papers/wei-2026-azbn2.pdf#page=5)。
[^3]: m-CzDAz-BNCz 的八元环锁定与三元器件，[电子页 4，Table 1 稀甲苯光谱与环锁设计](../raw/imports/papers/huang-2024-daz-bncz.pdf#page=4)。
[^4]: TAzBN 的七元环、薄膜圆偏振与浓度对照，[电子页 6，2 wt% TAzBN 器件 475 nm EL 峰与架构说明](../raw/imports/papers/chen-2024-tazbn.pdf#page=6)。
[^5]: TAzBN 的七元环、薄膜圆偏振与浓度对照，[电子页 7，2 wt% 与 10 wt% mCPCN 直接器件对比](../raw/imports/papers/chen-2024-tazbn.pdf#page=7)。
[^6]: m-CzDAz-BNCz 的八元环锁定与三元器件，[电子页 7，Table 2 四档掺杂三元敏化器件结果](../raw/imports/papers/huang-2024-daz-bncz.pdf#page=7)。
:::
