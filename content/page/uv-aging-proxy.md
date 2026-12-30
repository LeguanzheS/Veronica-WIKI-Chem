---
page_id: uv-aging-proxy.md
title: 紫外老化后保留发光最多的薄膜，也对应最长寿命的底发射器件吗？
aliases:
  - 薄膜紫外稳定性与器件老化
keywords:
  - PtON7-dtb
  - 光照老化
  - TBPDP
  - LT50
---

# 紫外老化后保留发光最多的薄膜，也对应最长寿命的底发射器件吗？

## 简介

::: wiki-intro
TBPDP 配方的最小光致发光降幅出现在中间掺量，器件最长寿命却在最高掺量。ν-DABNA 配方的两个最优点才一致。
:::

::: wiki-infobox
- 研究对象：PtON7-dtb
- 对照内容：薄膜紫外稳定性与器件老化
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA 的分子记录](/molecules/LIB-825A000A545C13BC) |

## 固定敏化剂，分列两种老化方式

PtON7-dtb 固定为 10 vol%。薄膜列记录 325 nm 照射 180 min 后的 PL 强度降幅，底发射器件按初始 1,000 cd/m² 恒流测试 LT50。 数据取自[[nam-2021-pton7-dtb-hyperfluorescence|PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED]]。[^1][^2][^3]

| 终端 | 终端比例 | 薄膜降幅（%） | 器件 LT50（h） |
|---|---:|---:|---:|
| TBPDP | 0.5 vol% | 12.2 | 143.3 |
| TBPDP | 1.5 vol% | 10.6 | 339.2 |
| TBPDP | 3 vol% | 11.2 | 452.8 |
| ν-DABNA | 0.5 vol% | 18.1 | 68.4 |
| ν-DABNA | 1.5 vol% | 15.5 | 156.3 |
| ν-DABNA | 3 vol% | 21.6 | 116.8 |

## 把光照测试当预筛会错过什么

若每种终端只保留薄膜降幅最小的配方，两者都会选中 1.5 vol%。这样会漏掉 LT50 多出 113.6 h 的 3 vol% TBPDP 器件。[^1][^2][^3]

## 结论的适用范围

光照测试没有复制电注入条件。比较两种损失路径时，还需控制吸收光子剂量并检查载流子积累。补充材料中的实际光照图号为 S8，正文的 S7 引用要另行辨认。

::: wiki-related
- [[oled-stability|OLED 运行寿命与降解证据]]
- [[transient-el|瞬态电致发光]]
- ν-DABNA 的分子记录
:::

::: wiki-sources
[^1]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[主文电子页 5](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=5)。
[^2]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[主文电子页 6](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=6)。
[^3]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[补充材料电子页 10](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence-si.pdf#page=10)。
:::
