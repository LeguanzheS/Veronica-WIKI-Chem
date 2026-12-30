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

## 本地原文

此快照不含论文原件、补充原始文件、OCR 全文和论文全文检索库。词条、引用、文件名、页码及研究数据保留。检索台的文本检索范围为 Wiki 词条和研究记录。默认没有 PDF 全文命中，原文分屏与渲染测试需本地原件。

如有相应原件，可把按词条命名的 PDF 放入 `content/raw/imports/papers/`，或设置 `MRTADF_PDF_FALLBACK` 指向按书目原文件名存放的目录。可选的配套原文检索库放在 `data/literature.sqlite3`。这些路径均从版本控制排除。请保持仓库和下载数据私有。
