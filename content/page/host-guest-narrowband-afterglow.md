---
page_id: host-guest-narrowband-afterglow.md
title: 主客体窄带有机余辉与时间分辨背景分离
aliases:
  - 多重共振长余辉主客体体系
  - 窄带持续发光与时间门控成像判据
keywords:
  - 有机余辉
  - 持续发光
  - TTPO
  - gCLA
  - 激基复合物余辉
  - 时间分辨成像
---

# 主客体窄带有机余辉与时间分辨背景分离

## 简介

::: wiki-intro
将低浓度多重共振客体分散于刚性小分子晶体／熔融基质、玻璃态甾体主体或激基复合物储能体系中，能够把基质的长寿命激子储存与多重共振终端的窄带辐射结合，实现从蓝光到深红光的室温窄带有机余辉。[^1][^2][^3]
:::

::: wiki-infobox
- 储能基质类型：小分子刚性基质（TTPO、DTT）、玻璃态甾体主体（gCLA）、激基复合物（m-MTDATA／3TPYMB）
- 度量分离：总稳态 PLQY、关光后余辉衰减寿命、肉眼或相机持续时长、nm 与 eV 谱宽标度
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DtBuCzB / tCzBN](/molecules/LIB-A291A632D42DD0F0) |
| 分子与性质 | [R-BN](/molecules/LIB-E1102FE880FF7922) |
| 分子与性质 | [ν-DABNA](/molecules/LIB-825A000A545C13BC) |
| 分子与性质 | [BCzBN/gCLA 复合体系](/molecules/WIKI-C916DBA1CEE311824319) |

## 三类主客体余辉路径与波长／能量谱宽标度

[[xu-2025-fullcolor-afterglow|Xu 等的 TTPO 主客体全色余辉研究]]在统一 0.5 wt% 掺量下测试九种多重共振客体，余辉峰覆盖 468–669 nm：蓝端 tCzBNO 为 468 nm／38 nm（衰减寿命 0.210 s），红端 R-BN 为 669 nm／48 nm（0.037 s）；按波长计红端更宽，但换算为能量尺度后 R-BN 反而更窄（0.14 eV 对 0.21 eV），直观展示了跨色区谱宽比较必须并列 nm 与 eV 标度。[[zhang-2024-glassy-host-afterglow|Zhang 等采用玻璃态主体 gCLA]] 分散 0.3 wt% BCzBN，在室温下获得 499 nm／33 nm 窄带余辉且肉眼／相机记录持续超过 10 s；[[jin-2024-exciplex-persistent-luminescence|Jin 等在 m-MTDATA／3TPYMB 激基复合物中掺入 ν-DABNA]]（氮气封装，5 mW 可见光激发 60 s），使三元体系余辉持续时长达到二元基质的约十倍；[[lv-preprint-lm1-spray-afterglow|Lv 与 Man 的喷涂余辉预印本]]则以 DTT 为主体、ICz 衍生物 LM-1 为客体在滤纸基底上实现 28 nm 半峰宽、46.2% 总量子产率与 186.3 ms 余辉衰减寿命。[^1][^2][^3][^4]

| 主客体体系与制样 | 激发与封装条件 | 余辉峰／带宽 | 寿命或持续时间读数 | 来源 |
|---|---|---|---|---|
| 0.5 wt% 客体／TTPO（九色系列） | 室温空气（总 PLQY 另测） | 468–669 nm／0.14–0.21 eV | tCzBNO τ = 0.210 s；R-BN τ = 0.037 s | [^1] |
| 0.3 wt% BCzBN／gCLA 玻璃态膜 | 室温主客体能量传递 | 499 nm／33 nm | 持续时间 > 10 s（多客体色域 414–600 nm） | [^2] |
| ν-DABNA∶m-MTDATA／3TPYMB | 氮气封装，5 mW 激发 60 s | ν-DABNA 窄带发射 | 可见光激发下持续时间约为二元体系 10 倍 | [^3] |
| LM-1／DTT 滤纸喷涂图案（预印本） | 室温滤纸基底 | —／28 nm（总 PLQY 46.2%） | 余辉衰减时间 186.3 ms | [^4] |

## 延迟寿命、持续时长与时间分辨成像边界

跨论文汇整长寿命发光时，“指数拟合衰减寿命 τ”（毫秒至亚秒级）与“信噪比高于检测阈值的持续时长”（数秒至数十秒）受激发功率、照射时长和探测器灵敏度支配，绝对不能混填进同一数值列；总稳态 PLQY 也必须按照[[afterglow-gated-yield|关灯门控产率筛选]]拆出瞬时荧光占比。同理，[[tadf-probe-imaging-review|TADF 生物成像探针综述]]强调，时间门控虽可剥离纳秒级自发荧光背景，但有机溶剂中的微秒／毫秒延迟寿命会受水相溶解氧猝灭与复杂生物微环境显著压缩，必须连同介质含氧状态和门控时间窗一并记录。[^1][^5][^6]

::: wiki-related
- [[xu-2025-fullcolor-afterglow|TTPO 主客体薄膜的全色窄带余辉]]
- [[zhang-2024-glassy-host-afterglow|玻璃态主体向 MR-TADF 终端供能的窄带余辉]]
- [[jin-2024-exciplex-persistent-luminescence|ν-DABNA 掺杂激基复合物的可见光余辉]]
- [[lv-preprint-lm1-spray-afterglow|LM-1／DTT 主客体喷涂蓝色余辉]]
- [[tadf-probe-imaging-review|TADF 成像探针导读｜延迟信号与背景分离]]
- [[afterglow-gated-yield|关灯 100 毫秒后的余辉光子筛选]]
:::

::: wiki-sources
[^1]: TTPO 主客体薄膜的全色窄带余辉，[电子页 7，Table 1：九种 0.5 wt% 客体的余辉峰、能量带宽与寿命](../raw/imports/papers/xu-2025-fullcolor-afterglow.pdf#page=7)。
[^2]: 玻璃态主体向 MR-TADF 终端供能的窄带余辉，[电子页 3，Figure 1d：0.3 wt% BCzBN/gCLA 余辉光谱与持续时间](../raw/imports/papers/zhang-2024-glassy-host-afterglow.pdf#page=3)。
[^3]: ν-DABNA 掺杂激基复合物的可见光余辉，[电子页 4，Figure 2：5 mW 激发 60 s 氮气封装衰减对照](../raw/imports/papers/jin-2024-exciplex-persistent-luminescence.pdf#page=4)。
[^4]: LM-1／DTT 主客体喷涂蓝色余辉，[电子页 15，Conclusion：滤纸喷涂样品带宽、PLQY 与衰减寿命](../raw/imports/papers/lv-preprint-lm1-spray-afterglow.pdf#page=15)。
[^5]: TADF 成像探针导读，[电子页 1，摘要：氧猝灭与生理介质稳定性限制](../raw/imports/papers/tadf-probe-imaging-review.pdf#page=1)。
[^6]: TADF 成像探针导读，[电子页 17，时间分辨门控成像与短寿命背景分离](../raw/imports/papers/tadf-probe-imaging-review.pdf#page=17)。
:::
