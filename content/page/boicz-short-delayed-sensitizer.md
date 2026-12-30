---
page_id: boicz-short-delayed-sensitizer.md
title: 把短延迟的 2BOICz 从直接发射体改成敏化剂，高亮效率差从哪一步拉开？
aliases:
  - 2BOICz 与 3tPAB 由直接发光转作敏化剂的谱宽与效率分工
keywords:
  - 2BOICz
  - 3tPAB
  - 短延迟发光
  - TSF
  - LT50
---

# 把短延迟的 2BOICz 从直接发射体改成敏化剂，高亮效率差从哪一步拉开？

## 简介

::: wiki-intro
兼具百万每秒级 RISC 速率的发光体既能单独以 20 wt% 高掺杂作宽谱长寿直接发光层，也能作为敏化剂驱动 1–5 wt% 窄带终端。切换角色后，峰值效率未必上升，核心收益体现在半峰宽压缩或终端滚降抑制上，具体幅度取决于终端自身的动力学瓶颈。[^1][^2]
:::

::: wiki-infobox
- 研究对象：1TICz／1BOICz／2BOICz 系列与 MR 敏化剂 3tPAB
- 对照内容：直接发光与敏化终端在谱宽、峰值 EQE 及高亮度保持率上的得失
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [2BOICz-tBu](/molecules/LIB-9B3BE229ADDDE6BA) |
| 分子与性质 | [3tPAB](/molecules/LIB-276A581C9D378263) |
| 分子与性质 | [PhDMAC-BN](/molecules/LIB-AA7AE4B0E3523EB6) |

## 亚微秒延迟直接发光体转作敏化剂时的谱宽压缩

[[meng-2023-boicz|Meng 等在 mCPBC／20 wt% 薄膜中对比 1TICz、1BOICz 与 2BOICz]]：随着长短程电荷转移协同增强，延迟寿命由 9,889 ns 压短至 968 和 884 ns，估算 k_RISC 由 1.1 × 10⁵ 增至 1.12 × 10⁶ 和 1.18 × 10⁶ s⁻¹，直接器件在初始 5,000 cd/m² 下的恒流 LT50 同步由 89 h 延长至 196 和 302 h。20 wt% 2BOICz 直接器件经 Lambertian 修正的峰值 EQE 已达 40.4%，但 EL 为 528 nm／91 nm 宽带；将其转为 20 wt% 敏化剂并掺入 1 wt% 窄带终端 DBN-ICz 后，峰值 EQE 略降至 37.6%，而 EL 谱从 91 nm 骤缩至 551 nm／25 nm。这里敏化架构换取的不是更高峰值效率，而是 66 nm 的带宽压缩。[^1][^3][^4]

| 器件角色与文献 | 发光层组成 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 1,000 cd/m² EQE 或寿命 | 来源 |
|---|---|---|---|---|---|
| 2BOICz 直接发光（Meng 2023） | mCPBC: 20 wt% 2BOICz | 528／91 | 40.4（Lambertian 修正） | 初始 5,000 cd/m² 实测 LT50 = 302 h | [^3][^4] |
| 2BOICz 敏化 DBN-ICz（Meng 2023） | mCPBC: 20 wt% 2BOICz: 1 wt% DBN-ICz | 551／25 | 37.6（Lambertian 修正） | 谱宽收窄 66 nm | [^4] |
| DtPAPy 无敏化 → 3tPAB 敏化（Wang 2023） | PPF: 0.5 wt% DtPAPy（±20 wt% 3tPAB） | 传统荧光终端 | 6.1 → 14.4 | 1,000 cd/m²: 1.7% → 3.3% | [^2] |
| PhDMAC-BN 无敏化 → 3tPAB 敏化（Wang 2023） | PPF: 5 wt% PhDMAC-BN（±20 wt% 3tPAB） | —／34 → —／35 | 27.2 → 33.9 | 1,000 cd/m²: 8.2% → 9.7% | [^5] |

## 同一 MR 敏化剂配对不同终端时的收益落差

反之，若以窄带 MR 分子自身充当敏化剂，[[wang-2023-3tpab|Wang 等固定 PPF／20 wt% 3tPAB]] 分别敏化 0.5 wt% 传统荧光客体 DtPAPy 和 5 wt% MR 客体 PhDMAC-BN：对无三重态利用能力的 DtPAPy，峰值与 1,000 cd/m² 效率均翻倍以上（6.1%→14.4%，1.7%→3.3%）；对自身已有 TADF 能力的 5 wt% PhDMAC-BN，峰值从 27.2% 增至 33.9%，1,000 cd/m² 下却仅从 8.2% 微增至 9.7%（带宽 34→35 nm），高掺量终端上的直接载流子俘获与双分子湮灭仍是高亮度瓶颈。[^2][^5]

## 证据边界

Meng 等表的 EQE 明确注明经过角分布 Lambertian 修正，不能与未作角分布修正的常规正向器件表直接相减；评估敏化剂价值时，应按“宽带快敏化剂换取窄谱”与“敏化剂替终端分担三重态驻留”两类目标分别设对照。

::: wiki-related
- [[meng-2023-boicz|1TICz／1BOICz／2BOICz 的短延迟发光、寿命与 TSF]]
- [[wang-2023-3tpab|3tPAB 作 MR 敏化剂的荧光与 TADF 器件]]
- [[angular-eqe|外量子效率的角积分修正]]
- [[sensitization-spectral-budget|超荧光提效后，新增光子有多少还在窄带里？]]
:::

::: wiki-sources
[^1]: 1TICz／1BOICz／2BOICz 的短延迟发光、寿命与 TSF，[电子页 5，Table 1 20 wt% mCPBC 薄膜延迟寿命与 RISC](../raw/imports/papers/meng-2023-boicz.pdf#page=5)。
[^2]: 3tPAB 作 MR 敏化剂的荧光与 TADF 器件，[电子页 6，Table 2 传统荧光终端 DtPAPy 有无敏化对照](../raw/imports/papers/wang-2023-3tpab.pdf#page=6)。
[^3]: 1TICz／1BOICz／2BOICz 的短延迟发光、寿命与 TSF，[电子页 7，Fig. 4 初始 5,000 cd/m² 实测 LT50 与外推说明](../raw/imports/papers/meng-2023-boicz.pdf#page=7)。
[^4]: 1TICz／1BOICz／2BOICz 的短延迟发光、寿命与 TSF，[电子页 8，Table 2 直接与 DBN-ICz 敏化器件及 Lambertian 修正](../raw/imports/papers/meng-2023-boicz.pdf#page=8)。
[^5]: 3tPAB 作 MR 敏化剂的荧光与 TADF 器件，[电子页 7，Table 3 PhDMAC-BN 直接与 3tPAB 敏化器件](../raw/imports/papers/wang-2023-3tpab.pdf#page=7)。
:::
