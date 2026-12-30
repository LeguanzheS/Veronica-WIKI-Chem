---
page_id: ml-extrapolation-validation.md
kind: entry
title: 怎样验证 MR-TADF 模型能否预测新分子？
description: 比较按结构簇和发表时间留出样本的验证方式，并列出复核数据泄漏所需的边界。
aliases:
- MR-TADF 模型外推验证
- 结构簇留出与时间盲测
keywords:
- MR-TADF
- 机器学习
- 外推
- 骨架分组
- 时间盲测
- 数据泄漏
legacy_kind: method
---

# 怎样验证 MR-TADF 模型能否预测新分子？


## 两种留出方式问的是不同问题

[[yin-2025-mr262-encoding|Yin 等的 MR262 研究]]使用 Morgan 指纹和理化描述符预测 ΔE_ST 与发光 FWHM。作者按 Tanimoto 相似度组成五个结构簇，再以整簇划分训练集和测试集。这个设计检验模型面对留出的相似性簇时能否预测，须同时查看聚类阈值、簇规模和各簇的标签分布。论文报告的 XGBoost 留出集 MAE 为 0.038 eV（ΔE_ST）与 7.409 nm（FWHM）。[^yin]

[[risc-2026-temporal-ml-screening|另一项 RISC 预测研究]]用训练资料的发表截止时间划出后来发表的盲测分子，原文报告 40 个分子，并据此检验模型对后续文献的预测。时间留出会暴露测量方法和研究趋势随年份变化造成的偏差，但近似衍生物仍可能横跨训练集和盲测集。该研究还虚拟筛选了 4,376 个候选，其排序是模型输出，不能算独立合成验证。[^temporal]

| 留出单元 | 可直接回答的问题 | 复核时应检查 |
|---|---|---|
| 整个结构簇 | 未见过的相似性簇上误差如何 | 结构标准化、聚类阈值、同分子跨介质记录、簇间近邻 |
| 发表日期之后的分子 | 后续文献上的误差如何 | 训练截止日、预印本与正式版、同一分子早期报道、测量口径随时间变化 |

两项研究预测的目标不同。ΔE_ST、光谱 FWHM 与 RISC 速率的误差单位、测量条件和标签不一致，不能把两篇各自报告的 R² 或 MAE 并排判定模型优劣。

## 用本站数据复核的最小方案

先以分子结构身份、论文 DOI、原件版本及性质测量条件去重。对同一分子的不同薄膜、溶剂或温度记录保留条件，并确保它们不会跨越训练和测试两侧。然后在固定任务和同一批数据上分别做随机、结构簇及时间留出，报告每组样本数、标签范围、误差分布和最远／最近邻相似性。时间留出中，预印本首次公开时间应与期刊日期分别保留；结论只依赖可追溯的公开时间。最后用尚未进入训练语料的独立论文复核预测与实验值。

相关：[[paper-network|文献关系索引]] · [[research-discovery|研究专题目录]]。

## 来源信息

[^yin]: [Yin 2025，电子页 4，数据集](/moegirl-demo/raw-assets/papers/yin-2025-mr262-encoding.pdf#page=4) · [电子页 5，结构簇划分](/moegirl-demo/raw-assets/papers/yin-2025-mr262-encoding.pdf#page=5) · [电子页 9，误差表](/moegirl-demo/raw-assets/papers/yin-2025-mr262-encoding.pdf#page=9)。
[^temporal]: [RISC 研究，电子页 4，时间盲测定义](/moegirl-demo/raw-assets/papers/risc-2026-temporal-ml-screening.pdf#page=4) · [电子页 8，盲测样本](/moegirl-demo/raw-assets/papers/risc-2026-temporal-ml-screening.pdf#page=8) · [电子页 13，虚拟筛选结论](/moegirl-demo/raw-assets/papers/risc-2026-temporal-ml-screening.pdf#page=13)。
