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

建议使用 Node.js 24 LTS 或 22.12+、Python 3.11–3.13 和 GitHub CLI，预留约 6 GB 可用空间：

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

正文、修订、关键词、关系与书目元数据随仓库提供。两份 SQLite 数据库和结构检索文件在[配套 Release](https://github.com/LeguanzheS/Veronica-WIKI-Chem/releases/tag/chem-v1.0.0) 中。恢复程序逐片校验 SHA-256，再核对解压后各文件的大小和散列。已存在的不同版本文件会触发停止。下载中断后可重新运行，已经验证的分片保留在 `cache/download`。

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

### 实验 1–4 总体实验记录

| 实验编号 | 评测主题 | 样本 / 运行规模 | 核心结果摘要 | 对应目录 |
| :--- | :--- | :--- | :--- | :--- |
| **Exp 1** | PDF 解析完整性与异常处理 | 随机抽样 30 篇 MR-TADF PDF（557 页） | 纯文本原始直抽 10 项全通过率为 `66.7%`（20/30），启用异常处理后达 **`100.0%`**（30/30） | `benchmarks/exp1_to_3_unified_mrtadf/` |
| **Exp 1A** | 化学结构图 OCSR 穷尽目视核验 | 10 篇论文、103 页、135 个候选裁剪框（含 7 幅联系表） | 真 2D 结构框 64 个，RDKit 语法合法 35 个；目视核验精确匹配 `51.4%`（18/35）、核心骨架可用 `65.7%`（23/35），图注页码关联 `100%` | `benchmarks/exp1_to_3_unified_mrtadf/exp1a_audit_artifacts/` |
| **Exp 1B** | 纯文本 vs 多模态（300 DPI + OCSR）抽取 | 8 篇论文、40 条定量记录 | 纯文本 `pypdf` 精确率仅 `17.5%`（7/40，缺陷率 `82.5%`），多模态管线达 **`100.0%`**（40/40） | `benchmarks/exp1_to_3_unified_mrtadf/` |
| **Exp 2** | 全库自动化审计与 30 篇双盲复核 | 1,369 篇词条、7,307 个 `#page=N` 锚点；30 篇双盲核验 | 全库断链/越界页码 **`0`**；双盲复核事实准确率 **`100.0%`**（0 事实错误），3 分类一致率 `96.7%`（Cohen's κ = 0.87） | `benchmarks/exp1_to_3_unified_mrtadf/` |
| **Exp 3** | 增量入库、幂等重跑与对抗篡改拦截 | 5 篇互联 MR-TADF 论文（5 轮演进）+ 4 类篡改攻击 | 8 篇页面、33 条内链、30 个页码锚点、12 条有类型关系、8 份可逆补丁均 `0` 断链；4/4 篡改攻击 **`100%` 拦截** | `benchmarks/exp1_to_3_unified_mrtadf/staging_exp3/` |
| **Exp 4** | 三大家族 9 模型三通道双盲问答对照 | 4 道跨文献题、65 个核验点；**253 场**有效运行（3,290 次只读调用、`0` 违规） | 中/旗舰 6 模型 100% 复现率失真交叉（`Wiki-Only < PDF-Only < Wiki + #page=N`），协同回查最高达 **`96.9%`** 且节省 `10.5%–32.4%` 输入 Token | `benchmarks/exp4_multimodel_253runs_with_claude/` |

### 实验 4：三大家族九款模型 253 场三通道对照汇总

> 说明：Gemini（108 场）与 GPT（108 场）均为 `4 题 × 3 通道 × 3 轮` 完整重复实验（每轮满分 65 点，下表为 Mean ± SD）；Claude（37 场）为跨家族外部补充验证，其中 `Claude-Sonnet-5.5-Low` 覆盖完整 `Q1–Q4`（65 点，含 `rep2` 7 场重复性核验），`Claude-Sonnet-5.5-High` 与 `Claude-Opus-5.5-High` 覆盖均衡切片 `Q1–Q3`（49 点）。

| 家族 | 模型 (Model) | 梯队 | 有效场次 | Arm A：纯 PDF | Arm B：纯 Wiki | Arm C：Wiki + `#page=N` | Arm C 较 Arm A 输入 Token 变化 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Gemini** | `Gemini-Flash-Lite` | Tier 1（轻量） | 36 | `23.1 ± 6.2%` | **`45.1 ± 3.6%`** | `37.4 ± 6.2%` | `-22.2%` |
| **Gemini** | `Gemini-Flash` | Tier 2（中量） | 36 | `84.6 ± 3.1%` | `70.3 ± 1.8%` | **`93.8 ± 3.1%`** | `-20.6%` |
| **Gemini** | `Gemini-Pro` | Tier 3（旗舰） | 36 | `82.6 ± 0.9%` | `74.4 ± 2.4%` | **`94.4 ± 1.8%`** | `-11.6%` |
| **GPT** | `GPT-6-Luna` | Tier 1（轻量） | 36 | `13.3 ± 2.4%` | `21.0 ± 8.7%` | **`33.3 ± 10.5%`** | `+86.8%` |
| **GPT** | `GPT-6.2-Sol` | Tier 2（中量） | 36 | `71.8 ± 4.7%` | `69.7 ± 0.9%` | **`86.2 ± 4.1%`** | `-10.5%` |
| **GPT** | `GPT-6.3-Astra` | Tier 3（旗舰） | 36 | `88.2 ± 3.2%` | `80.0 ± 2.7%` | **`96.9 ± 1.5%`** | `-32.4%` |
| **Claude** | `Claude-Sonnet-5.5-Low` | Tier 1（低思考） | 19 | `36.9%` (`24/65`) | `56.9%` (`37/65`) | **`86.2%`** (`56/65`) | `+95.6%` |
| **Claude** | `Claude-Sonnet-5.5-High` | Tier 2（高思考） | 9 | `77.6%` (`38/49`) | `73.5%` (`36/49`) | **`93.9%`** (`46/49`) | `-13.4%` |
| **Claude** | `Claude-Opus-5.5-High` | Tier 3（旗舰） | 9 | `75.5%` (`37/49`) | `71.4%` (`35/49`) | **`85.7%`** (`42/49`) | `-24.7%` |

完整逐场明细表、评分脚本（`unified_scorer.py`）、三通道提示词及论文独立配图（`fig01.png`–`fig09.png`、`toc_graphic.tiff`）详见 [`benchmarks/exp4_multimodel_253runs_with_claude/README_实验资料包总览与三大家族253场结果.md`](benchmarks/exp4_multimodel_253runs_with_claude/README_实验资料包总览与三大家族253场结果.md)。

## 本地原文

此快照不含论文原件、补充原始文件、OCR 全文和论文全文检索库。词条、引用、文件名、页码及研究数据保留。检索台的文本检索范围为 Wiki 词条和研究记录。默认没有 PDF 全文命中，原文分屏与渲染测试需本地原件。

如有相应原件，可把按词条命名的 PDF 放入 `content/raw/imports/papers/`，或设置 `MRTADF_PDF_FALLBACK` 指向按书目原文件名存放的目录。可选的配套原文检索库放在 `data/literature.sqlite3`。这些路径均从版本控制排除；请仅在本地保留受版权保护的论文 PDF，勿上传至公开仓库。
