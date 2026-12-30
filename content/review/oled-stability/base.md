---
page_id: oled-stability.md
title: OLED 运行寿命与降解证据
kind: entry
aliases:
- 器件稳定性
- OLED 寿命
- LT50
- LT80
- LT90
- LT95
- 光降解
keywords:
- OLED
- 运行寿命
- 降解
- 初始亮度
- 外推
- 氘代
- 主体
description: 从寿命阈值和初始亮度出发，对照主体、敏化剂、同位素与降解证据。
legacy_kind: method
---

# OLED 运行寿命与降解证据


LT95、LT90、LT80 和 LT50 分别表示亮度降到初始值 95%、90%、80% 和 50% 所需的时间。比较运行寿命时，应同时读取寿命阈值、初始亮度、发光层配方以及实测或外推方式。

## 在同一论文内比较器件

| 研究 | 变化 | 同条件下的结果 |
| --- | --- | --- |
| [[cai-2024-tdabna-host|t-DABNA 的主体工程]] | 固定 3 wt% t-DABNA，更换主体 | 在初始 1,000 cd/m² 下，Host 1 与 MADN 的 LT90 分别为 249.0 与 100.4 h。 |
| [[lee-2024-green-hf|ω-DABNA-PH 绿光超荧光]] | 固定 1 wt% 终端发射体，更换 TADF 敏化剂 | 在初始 1,000 cd/m² 下，3Cz2DPhCzBN 与 4CzIPN 的 LT95 分别为 109 与 580 h。 |
| [[quan-2025-deuterated-odabna|部分氘代 ω′-DABNA-D]] | 固定二元发光层结构，比较氢／氘同位素 | 在初始 1,000 cd/m² 下，LT80 从 188 h 增至 321 h。 |

加速测试常在更高亮度进行。Quan 等的磷光敏化 ω′-DABNA-D 器件实测 LT80 为 394 h，初始亮度 5,000 cd/m²。作者按加速指数 1.7 外推至初始亮度 1,000 cd/m²，得到 6,078 h。[[oled-evidence|器件数据表]] 将这两条记录分别定位至原文的表格与外推公式。另两个可对照的案例是 [[zhang-2020-t-dabna|t-DABNA 的实测和外推]] 与 [[jung-2023-deuterated-sensitizer|DPA-BO 敏化剂的氘代与寿命投影]]。

## 从表征追查变化原因

- [[hafeez-2026-host-dynamics|工作 OLED 与单载流子测量]] 用于追查 mCP 与 26DCzppy 器件间的效率差异，原文结合频域信号提出界面电子积累和激子–极化子湮灭。
- [[jhun-2025-degradation|自由基阳离子降解研究]] 结合电解、降解产物和氘代同位素效应，追查与器件稳定性相关的阳离子反应路径。
- [[si-2026-photodegradation|羰基发射体的光降解]] 跟踪去氧甲苯中持续照射后的光谱变化。[[kuimov-2026-excimer|4NICz 薄膜光谱研究]] 用重新冷冻和溶剂蒸气退火检验发光变化的可逆性。两篇各自规定样品、照射和恢复条件。

## 来源信息

各案例页列出原文图表和测量条件。蓝光器件的材料与激子管理背景见 [[tankeleviciute-2024-blue-stability|蓝光 OLED 稳定性与降解机制综述]]。
