---
page_id: omega-dabna-chlorine-vs-ge-host.md
title: 同是 1 wt% ω-DABNA 绿光器件，末端氯取代敏化与含锗激基复合物主体的寿命能直接比吗？
aliases:
  - ω-DABNA 衍生物 LT95 与含锗主体 LT50 的跨研究对照
keywords:
  - ω-DABNA
  - 4tCzBN-PhCN
  - 激基复合物
  - LT95
  - LT50
---

# 同是 1 wt% ω-DABNA 绿光器件，末端氯取代敏化与含锗激基复合物主体的寿命能直接比吗？

## 简介

::: wiki-intro
两项研究均以 1 wt% ω-DABNA 发光并在 1,000 cd/m² 取得 32.4%–34.0% 的近似外量子效率，一项报告 383 h 寿命，另一项报告 241.1 h 寿命。前者是 TADF 敏化架构下的 LT95，后者是含锗激基复合物共主体下的 LT50，衰减终点相差十倍允许损耗，决不能直接比小时数大小。[^1][^2]
:::

::: wiki-infobox
- 研究对象：1 wt% ω-DABNA 及其末端衍生系列（4TBP／4CzP／4CNP）
- 核心警示：383 h 为 LT95（仅衰减 5%），241.1 h 为 LT50（衰减 50%），且末端取代能使同效率器件的 LT95 相差 270 倍
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ω-DABNA](/molecules/LIB-806D48FCDE8A9934) |
| 分子与性质 | [ω-DABNA-4TBP](/molecules/LIB-25527F8493819EF5) |
| 分子与性质 | [ω-DABNA-4CzP](/molecules/LIB-E45CCE37AF785B94) |
| 分子与性质 | [ω-DABNA-4CNP](/molecules/LIB-FC16CD24E921FBE6) |

## 1,000 cd/m² 效率几乎相同而 LT95 悬殊两个数量级的末端能级效应

[[lee-2026-chlorine-omega|Lee 等由 ω-DABNA-Cl 后期衍生出三种末端取代物]]，在统一“79 wt% SiCzCz + 20 wt% 4tCzBN-PhCN + 1 wt% 终端”超荧光发光层中比较：四台器件在 1,000 cd/m² 的 EQE 全落在 32.4%–34.0% 窄区间内，单看效率表几乎没有优劣；但在初始 1,000 cd/m² 老化测试中，ω-DABNA 与叔丁基苯基衍生物 ω-DABNA-4TBP 的 LT95 达 383 和 384 h，而引入咔唑苯基或氰基苯基改变前线轨道能级后，ω-DABNA-4CzP 与 ω-DABNA-4CNP 因诱发终端直接电荷复合，LT95 崩塌至 3.9 h 与 1.4 h。高亮度低滚降丝毫不能充当超荧光器件稳定性的代理指标。[^1][^3]

| 终端与发光层方案 | 峰值 EQE（%） | 1,000 cd/m² EQE（%） | 初始 1,000 cd/m² 寿命读数 | 寿命终点口径 | 来源 |
|---|---:|---:|---|---|---|
| ω-DABNA + 20 wt% 4tCzBN-PhCN（SiCzCz） | 34.8 | 32.4 | 383 h | LT95 | [^1] |
| ω-DABNA-4TBP + 20 wt% 4tCzBN-PhCN | 36.1 | 33.2 | 384 h | LT95 | [^1] |
| ω-DABNA-4CzP ／ -4CNP + 20 wt% 4tCzBN-PhCN | 35.1 ／ 33.0 | 34.0 ／ 32.4 | 3.9 h ／ 1.4 h | LT95 | [^1] |
| ω-DABNA（GeCzCz:GeTrzCz2 共主体，无独立敏化剂） | 40.4 | 33.4 | 241.1 h（硅共主体对照 207.8 h） | LT50 | [^2][^4] |

## 独立敏化剂架构与含锗激基复合物共主体架构的口径边界

[[zhang-2026-ge-exciplex|Zhang 等同样固定 1 wt% ω-DABNA]]，不加第三组分敏化剂，而以 GeCzCz:GeTrzCz2（0.50:0.49:0.01）激基复合物共主体直接向客体传能，峰值与 1,000 cd/m² 的 EQE 达 40.4% 与 33.4%，初始 1,000 cd/m² 下报告的寿命为 LT50 = 241.1 h（对应硅共主体为 207.8 h）。由于OLED 亮度衰减通常呈先快后慢的非指数曲线，383 h 的 LT95 对应极慢的初始跌落，不能用线性比例由 LT50 = 241.1 h 推算谁更耐老化；若要直接比较“三元 PhCN 敏化”与“二元含锗激基复合物共主体”，必须在同一传输层堆栈下统一采集到 LT95 和 LT50 两个节点。[^1][^5][^2][^4]

::: wiki-related
- [[lee-2026-chlorine-omega|ω-DABNA 氯位衍生物的绿光超荧光与寿命]]
- [[zhang-2026-ge-exciplex|含锗激基复合物主体的蓝绿 OLED]]
- [[oled-stability|OLED 运行寿命与降解证据]]
- [[eqe-ranking-lifetime|峰值效率排名何时反转，低滚降能预测寿命吗？]]
:::

::: wiki-sources
[^1]: ω-DABNA 氯位衍生物的绿光超荧光与寿命，[电子页 8，Table 2 四种终端超荧光 EQE、LT95 与直接复合解释](../raw/imports/papers/lee-2026-chlorine-omega.pdf#page=8)。
[^2]: 含锗激基复合物主体的蓝绿 OLED，[电子页 5，Table 1 1 wt% ω-DABNA 在锗／硅／碳共主体中的效率](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=5)。
[^3]: ω-DABNA 氯位衍生物的绿光超荧光与寿命，[电子页 7，正文 LT95 实测与另一组 LT80 外推区分](../raw/imports/papers/lee-2026-chlorine-omega.pdf#page=7)。
[^4]: 含锗激基复合物主体的蓝绿 OLED，[电子页 4，初始 1,000 cd/m² 下的 LT50 数据](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=4)。
[^5]: 含锗激基复合物主体的蓝绿 OLED，[电子页 3，0.50:0.49:0.01 共主体与客体配比说明](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=3)。
:::
