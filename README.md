# Veronica WIKI (Chem)

一个可在本机运行的 MR-TADF 化学科研知识库。可以从论文、专题或知识点进入，也可以用分子代号、DOI、SMILES 或性质记录查找材料和实验条件。

| 内容 | 当前快照 |
| --- | ---: |
| 论文词条 | 1,071 |
| 跨文献专题 | 129 |
| 知识点 | 148 |
| 数据与索引页 | 21 |
| 分子和材料条目 | 338,035 |
| 实验与文献指标索引 | 49,989 |
| 原库各类观测记录 | 1,548,768 |
| 数字曲线 | 609 条，共 736,516 个点 |

## Windows 快速启动

建议使用 Node.js 24 LTS 或 22.12+、Python 3.11–3.13 和 GitHub CLI。在有仓库读取权限的账号下执行以下命令。预留约 6 GB 可用空间。

```powershell
gh auth login
gh repo clone LeguanzheS/Veronica-WIKI-Chem
cd Veronica-WIKI-Chem
python -m pip install -r requirements.txt
python scripts/restore.py
npm ci --ignore-scripts --no-audit --no-fund
npm start
```

浏览器打开 [本地首页](http://127.0.0.1:4630/)。完成首次安装后也可双击 `Start-ChemWiki.cmd`，按 Ctrl+C 停止。默认只监听本机。可从 `.env.example` 复制一份 `.env` 设置端口或本地 PDF 路径。

## 数据与验证

正文、修订、关键词、关系与书目元数据随仓库提供。两份 SQLite 数据库和结构检索文件在[配套私有 Release](https://github.com/LeguanzheS/Veronica-WIKI-Chem/releases/tag/chem-v1.0.0) 中。恢复程序逐片校验 SHA-256，再核对解压后各文件的大小和散列。已存在的不同版本文件会触发停止。下载中断后可重新运行，已经验证的分片保留在 `cache/download`。

离线安装可在有权限的电脑下载全部 `chem-v1.zip.*`，将它们放进同一目录，执行 `python scripts/restore.py --from-dir "分片目录"`。不需要逐个解压。

```powershell
python scripts/restore.py --verify
npm test
```

推荐先搜索 `DABNA-1`，核对同名候选的结构和来源，再查看实验条件与物性。汇编记录、来源候选、原图核验和人工审核各自独立。保留同源复录与原始单位，记录条数不能直接当作独立实验数。曲线包含光谱、衰减和器件数据。

## 科研发现台（`/discover`）

在浏览与检索之外，系统内置了面向 MR-TADF 跨文献科研挖掘的发现台（`/discover`），支持在本地数据库与预计算挖掘结果上进行交互式探索：

- **帕累托破壁雷达**：识别高 `EQE_max` / 低 `FWHM` 等前沿帕累托分子及跨文献异常记录；
- **跨论文 RDKit MMP 构效与反例**：基于匹配分子对（Matched Molecular Pairs）揭示取代基效应与跨文献反例；
- **7×4 化学空间空白矩阵**：按核心骨架与发光色区定位尚未充分探索的空白区域；
- **H1–H3 可验证假设卡**：汇总可执行的合成与光物理验证假设，并关联原始文献证据。

配套离线试掘脚本、结构化结果与报告位于 `discovery_pilot_20261230/`，单元测试与端到端校验脚本位于 `tests/unit/discover.test.mjs` 与 `tests/e2e/verify_discover.py`。

## 论文实验与跨模型评测（`benchmarks/`）

仓库包含论文中使用的完整评测脚本、基准数据、原始问答记录与配图（不含任何受版权保护的论文 PDF 或数据库二进制文件）：

- **实验 1–3（`benchmarks/exp1_to_3_unified_mrtadf/`）**：统一 MR-TADF 知识库抽取、135-crop 原图视觉核验图版（`exp1a_audit_artifacts/`）、修订与关系演进沙盒（`staging_exp3/`）及实证汇总结果；
- **实验 4 三大家族 253 场跨模型对照（`benchmarks/exp4_multimodel_253runs_with_claude/`）**：覆盖四道跨文献盲测题与 65 个评分核验点，包含 Gemini（108 场）、GPT（108 场）及 Claude（37 场补充验证）共 253 场有效原始问答记录、三通道提示词与评分脚本、汇总对比表及论文配图 / TOC 摘要图。

## 本地原文

此快照不含论文原件、补充原始文件、OCR 全文和论文全文检索库。词条、引用、文件名、页码及研究数据保留。检索台的文本检索范围为 Wiki 词条和研究记录。默认没有 PDF 全文命中，原文分屏与渲染测试需本地原件。

如有相应原件，可把按词条命名的 PDF 放入 `content/raw/imports/papers/`，或设置 `MRTADF_PDF_FALLBACK` 指向按书目原文件名存放的目录。可选的配套原文检索库放在 `data/literature.sqlite3`。这些路径均从版本控制排除。请保持仓库和下载数据私有。
