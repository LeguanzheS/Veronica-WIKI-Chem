---
page_id: flsse-chalcogen-high-loading.md
title: 螺芴锁住骨架后，把硫换成硒或硫硒不对称，高浓度效率优势还保持吗？
aliases:
  - BN-FLS／BN-FLSe／BN-FLSSe 与 DBN-MS／BNDBT 的重原子螺环浓度对照
keywords:
  - BN-FLSSe
  - 螺芴
  - 硫硒替换
  - 浓度猝灭
  - 效率滚降
---

# 螺芴锁住骨架后，把硫换成硒或硫硒不对称，高浓度效率优势还保持吗？

## 简介

::: wiki-intro
无重原子的螺芴锁定能把纯绿光器件在 10 wt% 下的线宽稳在 20 nm，而无螺环的外围硫替换在 1 wt% 下仍面临过半滚降；将螺环屏蔽与不对称硫硒双取代结合后，5 wt% 下的峰值效率排名会在 1,000 cd/m² 发生彻底反转，并把 30% 以上峰值效率保持到 30 wt% 极高掺量。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：BN-FLS／BN-FLSe／BN-FLSSe（1–30 wt%）、DBN-MS／DBN-TMS（1–10 wt%）、BNDBF／BNDBT（1 wt%）
- 核心现象：5 wt% 峰值冠军 BN-FLS（41.7%）在 1,000 cd/m² 反落后于 BN-FLSSe（21.9% vs 32.7%）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BNDBF](/molecules/LIB-DCD4879648F67AEC) |
| 分子与性质 | [BNDBT](/molecules/LIB-2CF07AECE9D57549) |

## 5 wt% 下的峰值–工作点排名反转与 30 wt% 极高浓度耐受

[[xu-2026-bn-flsse|Xu 等在 PhCzBCz 主体中将螺环位阻与重原子组合成 BN-FLS、BN-FLSe 与不对称 BN-FLSSe]]：5 wt% 薄膜延迟寿命由 11.5 μs 经 4.6 μs 缩至 2.5 μs，估算 k_RISC 由 2.2 × 10⁵ 经 1.0 × 10⁶ 升至 4.2 × 10⁶ s⁻¹。反映到 5 wt% 非敏化器件上，峰值 EQE 按 BN-FLS（41.7%）> BN-FLSe（41.1%）> BN-FLSSe（38.5%）递减；但到了 1,000 cd/m² 工作亮度，排序完全倒转为 BN-FLSSe（32.7%）> BN-FLSe（30.9%）> BN-FLS（21.9%）。继续提至 30 wt% 掺杂，三者仍保持 32.3%、33.1%、30.7% 的峰值 EQE 和 29–30 nm 的窄带 EL。[^1][^4]

| 分子系列与结构特征 | 主体与浓度 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---:|---:|---|
| BN-FLS ／ BN-FLSe ／ BN-FLSSe | PhCzBCz，5 wt% | —（30 wt% 时 30／29／30） | 41.7 ／ 41.1 ／ 38.5 | 21.9 ／ 30.9 ／ 32.7 | [^4] |
| BN-FLS ／ BN-FLSe ／ BN-FLSSe | PhCzBCz，30 wt% | —／30；—／29；—／30 | 32.3 ／ 33.1 ／ 30.7 | 高掺仍保窄谱 | [^4] |
| DBN-MS（无硫硒螺芴锁定） | CBP，1 wt% → 10 wt% | 518／19 → 520／20 | 35.5 → 26.3 | 1 wt% 时 26.9 | [^2] |
| BNDBF → BNDBT（无螺环外围氧→硫） | PhCzBCz，1 wt% | 500／31 → 500／32 | 32.6 → 35.5 | 10.2 → 16.0 | [^3] |

## 拆解螺环屏蔽与重原子加速的各自贡献

对照[[zhang-2026-dbn-ms|无重原子的螺芴锁定 DBN-MS（CBP 主体）]]与[[wan-2025-bndbt|无螺环的外围氧硫替换 BNDBF／BNDBT（同为 PhCzBCz 主体）]]可拆清两项因素：DBN-MS 依靠刚性螺芴在 10 wt% 维持 20 nm 极窄光谱和 CIE y = 0.76；而 BNDBT 在无螺环保护下仅把外围呋喃换噻吩，k_RISC 虽从 2.09 × 10⁴ 增至 6.02 × 10⁴ s⁻¹，1,000 cd/m² EQE 仍停在 16.0%（相对峰值 35.5% 滚降过半）。只有把百万每秒级硒参与 RISC 与立体螺环包覆结合，才能同时解决高掺杂展宽和高电流三重态堆积。[^2][^5][^3]

## 证据边界

DBN-MS 采用 CBP 主体而 BN-FLS 系列采用 PhCzBCz 主体，且 Wan 等 Table 2 括号内另附角度发光分布校正效率；横向引用数值时必须固定未校正／校正同口径，不能跨主体直接相减求“硒原子净增益”。

::: wiki-related
- [[xu-2026-bn-flsse|BN-FLS、BN-FLSe 与 BN-FLSSe 的硫硒和浓度对照]]
- [[zhang-2026-dbn-ms|DBN-MS 与 DBN-TMS 的螺芴锁定和绿光浓度系列]]
- [[wan-2025-bndbt|BNDBT／BNDBF 的外围硫氧替换与 RISC]]
- [[heavy-atom-environment|分子内重原子效应]]
- [[oled-rank-reversal|峰值冠军为何在高亮度落后？]]
:::

::: wiki-sources
[^1]: BN-FLS、BN-FLSe 与 BN-FLSSe 的硫硒和浓度对照，[电子页 7，5 wt% PhCzBCz 薄膜延迟寿命与 RISC 速率](../raw/imports/papers/xu-2026-bn-flsse.pdf#page=7)。
[^2]: DBN-MS 与 DBN-TMS 的螺芴锁定和绿光浓度系列，[电子页 7，Table 2 CBP 中 1 wt% 与 10 wt% 器件数据](../raw/imports/papers/zhang-2026-dbn-ms.pdf#page=7)。
[^3]: BNDBT／BNDBF 的外围硫氧替换与 RISC，[电子页 5，Table 2 PhCzBCz 1 wt% 器件效率与线宽](../raw/imports/papers/wan-2025-bndbt.pdf#page=5)。
[^4]: BN-FLS、BN-FLSe 与 BN-FLSSe 的硫硒和浓度对照，[电子页 9，Table 2 5 wt% 与 30 wt% 直接器件效率对比](../raw/imports/papers/xu-2026-bn-flsse.pdf#page=9)。
[^5]: BNDBT／BNDBF 的外围硫氧替换与 RISC，[电子页 4，BNDBT 与 BNDBF 光物理与速率常数](../raw/imports/papers/wan-2025-bndbt.pdf#page=4)。
:::
