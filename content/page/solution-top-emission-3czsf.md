---
page_id: solution-top-emission-3czsf.md
title: 溶液加工绿光从底发射改成微腔顶发射，3CzSF-BN 的带宽压缩与效率变化同步吗？
aliases:
  - 3CzSF-BN 与 4FlCzBN 溶液加工底发射和微腔顶发射对照
keywords:
  - 3CzSF-BN
  - 4FlCzBN
  - 溶液加工
  - 顶发射
  - 5TCzBN
---

# 溶液加工绿光从底发射改成微腔顶发射，3CzSF-BN 的带宽压缩与效率变化同步吗？

## 简介

::: wiki-intro
在溶液加工发光层中加入 30 wt% 5TCzBN 敏化剂能把底发射绿光器件在 1,000–5,000 cd/m² 下的滚降大幅压平，但半峰宽仍停在 30–37 nm；改做顶发射虽可将半峰宽一举压至 22 nm、CIE y 推上 0.771，却常伴随主体与磷光敏化剂同步更换，不能简单算作纯光学微腔增量。[^1][^2]
:::

::: wiki-infobox
- 研究对象：3CzSF-BN（底发射直接／5TCzBN 敏化／顶发射 Ir(mppy)₃ 敏化）与 4FlCzBN（底发射 5TCzBN 敏化）
- 拆解要点：光学出光结构（底发射 vs 顶发射微腔）与发光层化学配方（PhCzBCz+5TCzBN vs mCPBC+Ir(mppy)₃）在原研究中同时改变
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [3CzSF-BN](/molecules/LIB-C0FECE44666DF035) |
| 分子与性质 | [4FICzBN](/molecules/LIB-AB91BB2C5E0D1792) |

## 同用 30 wt% 5TCzBN 的两组溶液加工底发射对照

先在溶液加工底发射架构内对齐条件：[[zhuang-2024-3czsf-bn|Zhuang 等的 3CzSF-BN]] 在 PhCzBCz／2 wt% 直接器件中峰值 EQE 为 20.3%，1,000 cd/m² 时跌至 4.8%；保持 2 wt% 终端并加入 30 wt% 5TCzBN 后，峰值与 1,000 cd/m² 效率同步升至 23.1% 与 21.3%，滚降几乎拉平，EL 为 519 nm／37 nm。[[peethani-2024-4flczbn|Peethani 等在 mCP 主体中同样采用 30 wt% 5TCzBN 敏化 4 wt% 4FlCzBN]]（三元膜 PLQY 93%，高于无氟参照 BCzBN 的 75%），器件在峰值、3,000 与 5,000 cd/m² 下的 EQE 依次保持 12.2%、11.7% 与 11.0%（注意该文直接组表列峰值／500／1,000 cd/m²，敏化组改列峰值／3,000／5,000 cd/m²，核对滚降前须看清表头亮度档位）。[^1][^3][^2][^4]

| 器件方案 | 发光层化学配方 | 出光结构 | EL 峰／FWHM（nm） | 峰值与高亮度表现 | 来源 |
|---|---|---|---|---|---|
| 3CzSF-BN 底发射直接 | PhCzBCz: 2 wt% 3CzSF-BN | 底发射 | — | 20.3%（峰值）／4.8%（1,000 cd/m²） | [^1][^3] |
| 3CzSF-BN 底发射 TADF 敏化 | PhCzBCz: 30 wt% 5TCzBN: 2 wt% 终端 | 底发射 | 519／37 | 23.1%（峰值）／21.3%（1,000 cd/m²） | [^3] |
| 3CzSF-BN 顶发射磷光敏化 | mCPBC: 10 wt% Ir(mppy)₃: 2 wt% 终端 | 微腔顶发射 | —／22（CIE y = 0.771） | 10 mA/cm²（~3,000 cd/m²）实测 LT70 = 38 h | [^3][^5] |
| 4FlCzBN 底发射 TADF 敏化 | mCP: 30 wt% 5TCzBN: 4 wt% 终端 | 底发射 | 直接组 2–16 wt% 为 28–30 nm | 12.2%（峰值）／11.7%（3,000）／11.0%（5,000 cd/m²） | [^4] |

## 从底发射 37 nm 到顶发射 22 nm 的多变量耦合边界

在同一篇 3CzSF-BN 论文中，从底发射切换到顶发射使 EL 半峰宽由 37 nm 大幅收窄 15 nm 至 22 nm，CIE y 达 0.771，并在 10 mA/cm²（约 3,000 cd/m² 初始亮度）下测得实测 LT70 = 38 h。但回查实验配方可见，顶发射组同时把主体从 PhCzBCz 换成了 mCPBC、把敏化剂从 30 wt% 有机 5TCzBN 换成了 10 wt% 磷光 Ir(mppy)₃。因此这 15 nm 的谱宽压缩同时叠加了消除 5TCzBN 残余宽谱翼和法布里–珀罗微腔选模两重因素，不能单独当成纯光学腔窄化系数引用；参见[[top-emission-width-gain|顶发射谱带压缩与电流效率专题]]。[^3][^5]

::: wiki-related
- [[zhuang-2024-3czsf-bn|3CzSF-BN 溶液加工纯绿光与微腔顶发射]]
- [[peethani-2024-4flczbn|4FlCzBN 的掺杂浓度序列与 5TCzBN 敏化]]
- [[top-emitting-oled|顶发射 OLED]]
- [[top-emission-width-gain|顶发射把谱带压得更窄，电流效率就提高得更多吗？]]
:::

::: wiki-sources
[^1]: 3CzSF-BN 溶液加工纯绿光与微腔顶发射，[电子页 5，Table 1 PhCzBCz 薄膜与底发射配方](../raw/imports/papers/zhuang-2024-3czsf-bn.pdf#page=5)。
[^2]: 4FlCzBN 的掺杂浓度序列与 5TCzBN 敏化，[电子页 5，Fig. 4 30 wt% 5TCzBN 三元薄膜量子产率](../raw/imports/papers/peethani-2024-4flczbn.pdf#page=5)。
[^3]: 3CzSF-BN 溶液加工纯绿光与微腔顶发射，[电子页 6，Table 2 底发射与 mCPBC/Ir(mppy)₃ 顶发射对照](../raw/imports/papers/zhuang-2024-3czsf-bn.pdf#page=6)。
[^4]: 4FlCzBN 的掺杂浓度序列与 5TCzBN 敏化，[电子页 6，Table 2 直接组与敏化组不同亮度档位效率](../raw/imports/papers/peethani-2024-4flczbn.pdf#page=6)。
[^5]: 3CzSF-BN 溶液加工纯绿光与微腔顶发射，[电子页 7，Fig. 4 顶发射 22 nm 窄谱与约 3,000 cd/m² LT70](../raw/imports/papers/zhuang-2024-3czsf-bn.pdf#page=7)。
:::
