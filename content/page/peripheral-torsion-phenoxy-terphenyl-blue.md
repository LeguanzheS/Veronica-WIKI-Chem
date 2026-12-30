---
page_id: peripheral-torsion-phenoxy-terphenyl-blue.md
title: 给 DABNA、ν-DABNA 与 DtCzBN 装联苯、联三苯或正交苯氧基护盾，高浓度下保住了窄谱宽就等于保住效率吗？
aliases:
  - 外围扭转联苯／联三苯与正交苯氧基屏蔽对蓝光高掺量及未掺杂器件的影响
keywords:
  - 立体屏蔽
  - pBP-DABNA-Me
  - mBP-DABNA-Me
  - 联三苯
  - 正交苯氧基
  - 浓度猝灭
---

# 给 DABNA、ν-DABNA 与 DtCzBN 装联苯、联三苯或正交苯氧基护盾，高浓度下保住了窄谱宽就等于保住效率吗？

## 简介

::: wiki-intro
在 DABNA-1、ν-DABNA 与 DtCzBN 核心外围引入大扭转角的联苯、联三苯、苯氧基或杂芳取代基，是压制高掺量下红移与肩峰展宽的经典位阻工程。五篇浓度梯度研究拼合出一条清晰的定量规律：优良的正交护盾甚至能让 10–100 wt% 器件的 EL 半峰宽分毫不涨（恒定在 21–27 nm），但同系列峰值 EQE 仍会在高浓度下回落三至五成。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 外围位阻家族：对／间位联苯（pBP-/mBP-DABNA-Me）、氟代联三苯（DTPF-ν-DABNA）、邻／间位双苯氧基（o-2O-/m-2O-DtCzBN）、大体积给体（DtCzB-mDPA/mDS）
- 核心判据：邻位正交双苯氧基显著优于间位；谱宽恒定只证明抑制了发光激基缔合物，不能排除暗态 Dexter 扩散与非辐射浓度猝灭
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [pBP-DABNA-Me](/molecules/LIB-E8C2635CBC4C4D22) |
| 分子与性质 | [mBP-DABNA-Me（关联记录）](/molecules/LIB-FB961C2CCCDDB261) |
| 分子与性质 | [DtCzB-mDPA](/molecules/LIB-431E257C00B98D5B) |
| 分子与性质 | [DtCzB-mDS](/molecules/LIB-4A3AE924C2A8781C) |

## 邻位对间位取代的几何差异与“恒定窄谱宽下效率回落”普遍现象

对比外围取代位点可见，只有真正迫使护盾基团相对于多重共振核呈近正交扭转时，才能锁住高浓度谱形：[[dtczbn-2026-orthogonal-phenoxy|o-1O-、o-2O- 与 m-2O-DtCzBN 三者的对照]]证明，邻位双苯氧基样品 o-2O-DtCzBN 在 20 wt% 高掺杂膜中仍保有 82.3% 的高 PLQY，其浓度系列 OLED 报告恒定 27 nm 的 EL 半峰宽，而空间位阻较松的间位双取代 m-2O-DtCzBN 随浓度升高出现明显的红移与谱带展宽（同母核外围基团调控 RISC 与浓度的另一组配对见[[dtczb-2025-bulky-peripheral-groups|DtCzB-mDPA 与表列 RISC 快约两倍的 DtCzB-mDS]]）。[^4][^6][^5]

即便在谱宽被彻底锁定的体系中，浓度对器件 EQE 的损耗依然存在：[[cheon-2022-dabna|Cheon 等的立体屏蔽深蓝分子 pBP-DABNA-Me]] 从 5% 掺杂（mCBP∶DPEPO）直接推进至 100% 未掺杂纯膜 OLED 时，EL 峰位与半峰宽几乎纹丝不动（464 nm／23 nm 对 462 nm／23 nm），但最大 EQE 仍由 23.4% 降至 10.4%（5% 终端配超荧光敏化则达 30.1%／22 nm）；同团队[[cheon-2022-mbp-dabna-me|间位联苯修饰的 mBP-DABNA-Me]] 在 1∶1 mCP／DPEPO 混合主体中按 0.5、5、25 wt% 掺杂，EL 峰在 Table 2 均列作 468 nm（5 wt% 正文标 467 nm／28 nm），峰值 EQE 在 5 wt% 达最高点 24.3%（300 cd/m² 16.0%），到 25 wt% 跌至 12.7%（300 cd/m² 7.6%）。同理，[[liu-2025-terphenyl-nudabna|联三苯修饰的 DTPF-ν-DABNA]] 在 Table 2 的 2、5、10 wt% 三档器件中 EL 半峰宽全部恒定为 21 nm，峰值 EQE 仍依次从 36.0%、34.2% 回落至 24.6%（注意该文正文波长叙述与 Table 2 具名行略有出入，入库以表格行定位为准）。[^1][^7][^2][^3]

| 位阻分子与母核 | 器件主体与浓度序列 | 各浓度 EL 峰／FWHM（nm） | 对应浓度峰值 EQE 变化（%） | 来源 |
|---|---|---|---|---|
| pBP-DABNA-Me | mCBP∶DPEPO 5% → 100% 纯膜（另测 5% HF） | 464／23 → 462／23（HF 22） | 23.4 → 10.4（5% 超荧光 30.1） | [^1][^7] |
| mBP-DABNA-Me | mCP∶DPEPO（1∶1），0.5 → 5 → 25 wt% | Table 2 均 468（5% 正文 467／28） | 23.1 → 24.3 → 12.7（300 cd/m²：12.0→16.0→7.6） | [^2] |
| DTPF-ν-DABNA | Table 2 具名行，2 → 5 → 10 wt% | 三档半峰宽均恒定为 21 | 36.0 → 34.2 → 24.6 | [^3] |
| o-2O-DtCzBN（对照 m-2O） | 邻位双苯氧基浓度梯度 | 器件系列恒定 FWHM 27（20% 膜 PLQY 82.3%） | 间位 m-2O 增浓显著展宽红移，邻位有效抑制 | [^4][^6] |
| DtCzB-mDPA 对 DtCzB-mDS | DtCzB 外围大体积基团对照 | 按掺量分别记录发射谱形 | DtCzB-mDS 表列 k_RISC 约为 mDPA 的两倍 | [^5] |

## 证据边界

上述四组浓度序列共同说明：外围大扭转基团锁住窄谱宽，证明激发态分子间面对面 π 堆积形成发光激基缔合物（excimer）的通道已被阻断；但随着分子间距随浓度三次方根缩短，长程能量迁移至微量缺陷陷阱、三重态–三重态双分子湮灭及载流子平衡偏移仍会拉低外量子效率，故“抗谱宽展宽”与“抗效率浓度猝灭”必须分开评价。

::: wiki-related
- [[cheon-2022-dabna|立体屏蔽的深蓝发射体 pBP-DABNA-Me]]
- [[cheon-2022-mbp-dabna-me|mBP-DABNA-Me 的扭转保护与蓝光掺杂浓度]]
- [[liu-2025-terphenyl-nudabna|联三苯外围取代 ν-DABNA 的掺量对照]]
- [[dtczbn-2026-orthogonal-phenoxy|正交苯氧基位阻提高 o-2O-DtCzBN 的掺量耐受]]
- [[dtczb-2025-bulky-peripheral-groups|DtCzB 外围基团与浓度猝灭对照]]
- [[concentration-rate-paradox|高掺杂浓度下的光谱保持与效率滚降悖论]]
:::

::: wiki-sources
[^1]: 立体屏蔽的深蓝发射体 pBP-DABNA-Me，[电子页 4，Table 1 与 mCBP∶DPEPO 对照说明](../raw/imports/papers/cheon-2022-dabna.pdf#page=4)。
[^2]: mBP-DABNA-Me 的扭转保护与蓝光掺杂浓度，[电子页 4，混合主体与 5 wt% 光谱](../raw/imports/papers/cheon-2022-mbp-dabna-me.pdf#page=4) · [电子页 5，Table 2：0.5／5／25 wt% 效率](../raw/imports/papers/cheon-2022-mbp-dabna-me.pdf#page=5)。
[^3]: 联三苯外围取代 ν-DABNA 的掺量对照，[电子页 6，Table 2：DTPF-ν-DABNA 2／5／10 wt% 恒定 21 nm 与 EQE](../raw/imports/papers/liu-2025-terphenyl-nudabna.pdf#page=6)。
[^4]: 正交苯氧基位阻提高 o-2O-DtCzBN 的掺量耐受，[电子页 7，Conclusion：20 wt% 薄膜 82.3% PLQY 与 27 nm 恒定带宽](../raw/imports/papers/dtczbn-2026-orthogonal-phenoxy.pdf#page=7)。
[^5]: DtCzB 外围基团与浓度猝灭对照，[电子页 6，Conclusions 与 Fig. 4：DtCzB-mDPA／mDS 速率及浓度器件](../raw/imports/papers/dtczb-2025-bulky-peripheral-groups.pdf#page=6)。
[^6]: 正交苯氧基位阻提高 o-2O-DtCzBN 的掺量耐受，[电子页 6，Table 2：邻位与间位取代浓度器件表](../raw/imports/papers/dtczbn-2026-orthogonal-phenoxy.pdf#page=6)。
[^7]: 立体屏蔽的深蓝发射体 pBP-DABNA-Me，[电子页 6，Table 2 与 Fig. 3：5% 掺杂、未掺杂纯膜及超荧光器件](../raw/imports/papers/cheon-2022-dabna.pdf#page=6)。
:::
