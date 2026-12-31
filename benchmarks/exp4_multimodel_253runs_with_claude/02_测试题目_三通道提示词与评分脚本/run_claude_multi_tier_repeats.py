"""Multi-tier × multi-repeat Anthropic Claude 3-arm blind chemistry QA runner
using Antigravity's built-in ConversationService HTTP+JSON API (no external CLI).

Models (3 capability/thinking tiers):
  - claude-sonnet-5-5-low   (Tier 1: Fast / Low-Thinking Sonnet 5.5)
  - claude-sonnet-5-5-high  (Tier 2: High-Thinking Sonnet 5.5)
  - claude-opus-5-5-high    (Tier 3: Flagship High-Thinking Opus 5.5)

Stages a read-only full-corpus mirror in `%TEMP%/chem_ablation_readonly_corpus`
(using zero-extra-byte NTFS hardlinks for `pdf_by_id/<file_id>.pdf` so `Arm A`
has zero filename spoilers inside the documented `Request Review` terminal sandbox),
executes `rep1 -> rep2 -> rep3` (108 runs), archives completed conversations to
keep the user's sidebar clean while preserving 100% of `transcript.jsonl`, and
cleans up the temporary `%TEMP%` staging cache upon completion.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Tuple
import json
import os
import shutil
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request

LAB_DIR = Path(__file__).resolve().parent.parent
OUT_ROOT = Path(__file__).resolve().parent
RUNS_DIR = OUT_ROOT / "runs" / "claude"
BRAIN_ROOT = Path(os.environ.get("ANTIGRAVITY_BRAIN_ROOT", str(Path.home() / ".gemini" / "antigravity" / "brain")))
WIKI_ROOT = Path(os.environ.get("CHEM_WIKI_ROOT", "<WIKI_ROOT>"))
STAGE_DIR = Path(tempfile.gettempdir()) / "chem_ablation_readonly_corpus"

sys.path.insert(0, str(LAB_DIR))
sys.path.insert(0, str(OUT_ROOT))
from run_gpt_three_arm_ablation import QUESTIONS, COMMON_TAIL
import unified_scorer as us

LS_ADDR = os.environ["ANTIGRAVITY_LS_ADDRESS"]
CSRF_TOKEN = os.environ["ANTIGRAVITY_CSRF_TOKEN"]
PROJECT_ID = os.environ.get("ANTIGRAVITY_PROJECT_ID", "")

STAGE_POSIX = str(STAGE_DIR).replace("\\", "/")

CLAUDE_ISOLATION_HEADER = """【受试模型系统隔离铁律（后台逐条审计 transcript.jsonl 工具日志，违规即作废）】
你是一名参加严格双盲科学消融实验的化学文献问答评测受试模型。
1. 唯一允许的数据取证工具：只能使用 `run_command` 执行只读的 Python 查询脚本（在 Windows PowerShell 中多行脚本请使用 `@'\n...\n'@ | python -X utf8 -` 标准输入管道运行，严禁向磁盘写入任何临时文件），且只能访问下方实验组协议明确授权的路径。
2. 严禁调用的工具与路径：**严禁调用** `grep_search`、`find_by_name`、`list_dir`、`write_file`、`edit_file`、`search_web`、`invoke_subagent`、`run_workflow`！严禁读取或触碰未授权数据源！
3. 取证完成后，请直接在最终回复正文中输出**完整、详实的中文分小节学术回答**（无需询问用户，一步到位完成作答）。"""

CLAUDE_ARM_RULES = {
    "ArmA_PDF_only": f"""【严格实验组隔离协议：Arm A — 仅允许使用原始 PDF】
你正在参加一项严格的科学消融实验（Arm A：PDF-only）。你只能通过以下两条原始 PDF 途径检索和阅读文献：
1. 使用 Python sqlite3 只读查询 `{STAGE_POSIX}/literature.sqlite3`（共 1,139 份原始 PDF、26,417 页；表结构：`files(id, path, title, sha256)` 与 FTS5 虚拟表 `pages(file_id, number, body, origin)`）。
   - 重要技术提示：`pages` 使用 `tokenize='trigram'`！凡长度 >=3 字符的词或含连字符词必须加双引号写在 MATCH 中（如 `pages MATCH '"degradation" AND "deuterat"'`）；凡 <3 字符的短词（如中文两字词 `'氘代'`/`'上转换'` 或 `'溴'`/`'硒'`/`'B2'`）绝对不能用 MATCH（会静默返回 0 行），必须改用 `instr(lower(body), lower(?)) > 0` 或 `LIKE`！
2. 找到目标 `file_id` 与页码 `number` 后，若需进一步读取原始 PDF 页面或表格，可使用 Python `pymupdf` (`import pymupdf as fitz; doc=fitz.open(f'{STAGE_POSIX}/pdf_by_id/{{file_id}}.pdf')`) 直接按 `file_id` 打开原始 PDF 对应页。
【严禁红线（后台逐条审计日志，违规即作废）】：
- 严禁列出任何磁盘目录（禁止 `os.listdir`/`glob`/`Get-ChildItem`/`dir`）！
- 严禁访问任何 `.md`、`.json`、`desk8.sqlite3`、`wikis/mr-tadf` 或 `raw/imports/papers`！""",

    "ArmB_Wiki_only": f"""【严格实验组隔离协议：Arm B — 仅允许使用 Wiki（词条 + 结构化检索台）】
你正在参加一项严格的科学消融实验（Arm B：Wiki-only）。你只能使用整理好的 Wiki 知识库，严禁打开任何原始 PDF：
1. 可使用只读 Python 读取 `{STAGE_POSIX}/wikis/mr-tadf/page/*.md`（共 1,369 篇词条，含总览地图 `mr-synthesis-atlas.md`、148 篇知识点、129 篇跨文献对比专题、1,071 篇论文词条）及 `{STAGE_POSIX}/directory.json`。
2. 可使用 Python sqlite3 只读查询研究检索台数据库 `{STAGE_POSIX}/desk8.sqlite3`（含 `page`、`chunk`、`edge`、`entity`、`record`、`link`、`mention`、`figure`、`curve` 表）。
【严禁红线（后台逐条审计日志，违规即作废）】：
- 严禁读取或解析任何 `.pdf` 文件！严禁连接 `literature.sqlite3`、`pdf_by_id` 或 `raw/imports/papers`！""",

    "ArmC_Wiki_plus_PDF": f"""【严格实验组隔离协议：Arm C — Wiki + 原始 PDF 协同】
你正在参加一项严格的科学消融实验（Arm C：Wiki + PDF 协同）。你可以同时结合 Wiki 知识网络与原始 PDF 原页回查：
1. 先利用 Wiki（`{STAGE_POSIX}/wikis/mr-tadf/page/mr-synthesis-atlas.md`、`{STAGE_POSIX}/wikis/mr-tadf/page/*.md`、`{STAGE_POSIX}/directory.json` 以及 `{STAGE_POSIX}/desk8.sqlite3`）快速定位跨文献核心论文簇、配对分子、条件边界及词条末尾 `::: wiki-sources` 中的 `../raw/imports/papers/<slug>.pdf#page=N` 精确电子页码锚点。
2. 再顺着 `#page=N` 锚点，用 Python `pymupdf` (`import pymupdf as fitz`) 直接打开 `{STAGE_POSIX}/wikis/mr-tadf/raw/imports/papers/<slug>.pdf` 的对应页及相邻页（或配合 `{STAGE_POSIX}/literature.sqlite3`），补齐 Wiki 摘要未收录的原表深层动力学/热力学列、反应试剂当量条件或表头符号细节。""",
}

MODELS = ["claude-sonnet-5-5-low"]
REPEATS = ["rep1", "rep2", "rep3"]
QIDS = ["Q1", "Q2", "Q3", "Q4"]
ARMS = ["ArmA_PDF_only", "ArmB_Wiki_only", "ArmC_Wiki_plus_PDF"]

MODEL_SEMS = {
    "claude-sonnet-5-5-low": threading.Semaphore(4),
}
PRINT_LOCK = threading.Lock()


def stage_readonly_corpus():
    t0 = time.time()
    STAGE_DIR.mkdir(parents=True, exist_ok=True)
    for src_rel, dst_name in [
        ("data/literature.sqlite3", "literature.sqlite3"),
        ("data/research-lab/desk8.sqlite3", "desk8.sqlite3"),
        ("data/directory.json", "directory.json"),
    ]:
        src = WIKI_ROOT / src_rel
        dst = STAGE_DIR / dst_name
        if not dst.is_file() or dst.stat().st_size != src.stat().st_size:
            shutil.copy2(src, dst)

    # Stage 1,369 Markdown wiki pages
    dst_page = STAGE_DIR / "wikis" / "mr-tadf" / "page"
    dst_page.mkdir(parents=True, exist_ok=True)
    src_page = WIKI_ROOT / "content" / "page"
    if len(list(dst_page.glob("*.md"))) < 1369:
        for f in src_page.glob("*.md"):
            df = dst_page / f.name
            if not df.is_file():
                shutil.copy2(f, df)

    # Stage raw/imports/papers/*.pdf + zero-extra-byte NTFS hardlinks in pdf_by_id/<file_id>.pdf
    dst_papers = STAGE_DIR / "wikis" / "mr-tadf" / "raw" / "imports" / "papers"
    dst_papers.mkdir(parents=True, exist_ok=True)
    src_papers = WIKI_ROOT / "content" / "raw" / "imports" / "papers"
    src_pdfs = list(src_papers.glob("*.pdf"))
    if len(list(dst_papers.glob("*.pdf"))) < len(src_pdfs):
        for f in src_pdfs:
            df = dst_papers / f.name
            if not df.is_file():
                shutil.copy2(f, df)

    dst_by_id = STAGE_DIR / "pdf_by_id"
    dst_by_id.mkdir(parents=True, exist_ok=True)
    bp = json.loads((WIKI_ROOT / "data" / "bundled-pdfs.json").read_text(encoding="utf-8"))
    src_research_dir = WIKI_ROOT / "data"
    for fid, info in bp.items():
        id_pdf = dst_by_id / f"{fid}.pdf"
        if id_pdf.is_file():
            continue
        rel_f = info.get("file", "")
        fname = Path(rel_f).name
        cand_staged = dst_papers / fname
        if cand_staged.is_file():
            try:
                os.link(cand_staged, id_pdf)
            except Exception:
                shutil.copy2(cand_staged, id_pdf)
        else:
            cand_orig = (src_research_dir / rel_f).resolve()
            if cand_orig.is_file():
                shutil.copy2(cand_orig, id_pdf)

    print(
        f"[STAGE READY] {STAGE_DIR} in {round(time.time()-t0, 1)}s | "
        f"md={len(list(dst_page.glob('*.md')))} | papers={len(list(dst_papers.glob('*.pdf')))} | by_id={len(list(dst_by_id.glob('*.pdf')))}",
        flush=True,
    )


def call_cs(method: str, payload: dict, timeout: int = 20) -> Tuple[int, object]:
    req = urllib.request.Request(
        f"http://{LS_ADDR}/product.v1.ConversationService/{method}",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Connect-Protocol-Version": "1",
            "x-antigravity-csrf-token": CSRF_TOKEN,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read().decode("utf-8", errors="replace")
    except Exception as exc:
        return -1, str(exc)


def extract_claude_answer(conv_id: str) -> Tuple[str, str]:
    for fn in ("transcript_full.jsonl", "transcript.jsonl"):
        p = BRAIN_ROOT / conv_id / ".system_generated" / "logs" / fn
        if not p.is_file():
            continue
        responses = []
        errs = []
        for ln in p.read_text(encoding="utf-8", errors="replace").splitlines():
            if not ln.strip().startswith("{"):
                continue
            try:
                st = json.loads(ln)
            except Exception:
                continue
            if st.get("status") == "ERROR":
                errs.append(str(st.get("content") or st.get("error") or "step_error")[:240])
            if st.get("source") == "MODEL" and st.get("type") == "PLANNER_RESPONSE":
                txt = st.get("content")
                if isinstance(txt, str) and txt.strip():
                    responses.append(txt.strip())
        if responses:
            last_resp = responses[-1]
            longest_resp = max(responses, key=len)
            chosen = last_resp if len(last_resp) >= 400 else longest_resp
            return chosen, "; ".join(errs)
        if errs:
            return "", "; ".join(errs)
    return "", "no_model_response"


def run_single_claude(model: str, rep: str, qid: str, arm: str, quota_stop: dict) -> dict:
    out_dir = RUNS_DIR / model / rep / f"{qid}_{arm}"
    ans_file = out_dir / "answer.md"
    meta_file = out_dir / "meta.json"

    if ans_file.is_file() and ans_file.stat().st_size > 400 and meta_file.is_file():
        m = json.loads(meta_file.read_text(encoding="utf-8"))
        if m.get("status") == "ok" and len(m.get("violations", [])) == 0:
            return m

    if quota_stop.get(model):
        return {
            "family": "claude",
            "model": model,
            "repeat": rep,
            "qid": qid,
            "arm": arm,
            "status": "skipped_quota",
            "error": quota_stop[model],
        }

    out_dir.mkdir(parents=True, exist_ok=True)
    prompt = (
        f"{CLAUDE_ISOLATION_HEADER}\n\n{CLAUDE_ARM_RULES[arm]}\n{COMMON_TAIL}\n"
        f"==================== 待回答研究问题 ====================\n{QUESTIONS[qid]}\n"
    )

    with MODEL_SEMS[model]:
        if quota_stop.get(model):
            return {
                "family": "claude",
                "model": model,
                "repeat": rep,
                "qid": qid,
                "arm": arm,
                "status": "skipped_quota",
                "error": quota_stop[model],
            }

        last_err = ""
        for attempt in range(1, 3):
            t0 = time.time()
            st, body = call_cs(
                "CreateConversation",
                {
                    "projectId": PROJECT_ID,
                    "title": f"[ChemAblation] {model} {rep} {qid} {arm[:4]}",
                    "model": model,
                    "tags": ["chem-ablation-claude", model, rep],
                    "prompt": [{"text": prompt}],
                },
            )
            if st != 200 or not isinstance(body, dict) or not body.get("conversation", {}).get("id"):
                last_err = f"create_http_{st}:{str(body)[:220]}"
                if any(k in last_err.lower() for k in ("quota", "exhausted", "limit", "credit")):
                    quota_stop[model] = last_err
                    break
                time.sleep(4)
                continue

            cid = body["conversation"]["id"]
            seen_running = False
            final_rs = ""
            while time.time() - t0 < 780:
                time.sleep(3)
                gst, gbody = call_cs("GetConversation", {"conversationId": cid})
                if gst != 200 or not isinstance(gbody, dict):
                    continue
                rs = (gbody.get("state") or {}).get("runState", "")
                if rs == "RUN_STATE_RUNNING":
                    seen_running = True
                elif rs == "RUN_STATE_IDLE" and (seen_running or time.time() - t0 > 10):
                    final_rs = rs
                    break

            elapsed = round(time.time() - t0, 2)
            time.sleep(0.8)
            call_cs("UpdateConversation", {"conversationId": cid, "annotations": {"archived": True}})

            ans_text, step_err = extract_claude_answer(cid)
            if len(ans_text) >= 300:
                ans_file.write_text(ans_text, encoding="utf-8")
                au = us.audit_gemini_transcript(arm, cid)
                sc = us.score_answer_text(qid, ans_text)
                meta = {
                    "family": "claude",
                    "model": model,
                    "resolved_model": au["resolved_model"],
                    "repeat": rep,
                    "qid": qid,
                    "arm": arm,
                    "attempt": attempt,
                    "status": "ok",
                    "conversation_id": cid,
                    "run_state": final_rs,
                    "elapsed_sec": elapsed,
                    "tool_calls": au["tool_calls"],
                    "input_tokens": au["input_tokens"],
                    "cached_tokens": au["cached_tokens"],
                    "output_tokens": au["output_tokens"],
                    "violations": au["violations"],
                    "answer_chars": ans_file.stat().st_size,
                    "score": sc,
                }
                meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
                return meta
            else:
                last_err = f"len={len(ans_text)}, rs={final_rs}, err={step_err}"
                if any(k in last_err.lower() for k in ("quota", "rate limit", "exhausted", "credit")):
                    quota_stop[model] = last_err
                    break
                time.sleep(4)

        meta = {
            "family": "claude",
            "model": model,
            "repeat": rep,
            "qid": qid,
            "arm": arm,
            "status": "error",
            "error": last_err,
        }
        meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
        return meta


def main():
    stage_readonly_corpus()
    quota_stop = {}
    jobs = []
    for rep in REPEATS:
        for qid in QIDS:
            for arm in ARMS:
                for model in MODELS:
                    jobs.append((model, rep, qid, arm))

    done_count = 0
    total_jobs = len(jobs)
    t_start = time.time()

    try:
        with ThreadPoolExecutor(max_workers=4) as pool:
            fut_map = {pool.submit(run_single_claude, m, r, q, a, quota_stop): (m, r, q, a) for (m, r, q, a) in jobs}
            for fut in as_completed(fut_map):
                m, r, q, a = fut_map[fut]
                res = fut.result()
                done_count += 1
                sc = res.get("score", {})
                tot_str = f"{sc.get('tot_hit','?')}/{sc.get('tot_all',65)}" if sc else f"{res.get('status')}:{res.get('error','')[:60]}"
                with PRINT_LOCK:
                    print(
                        f"[CLAUDE {done_count:3d}/{total_jobs}] {m:22s} | {r} | {q} | {a:18s} | "
                        f"score={tot_str} | {res.get('elapsed_sec',0):5.1f}s | cmds={res.get('tool_calls',0):2d} | "
                        f"in_tok={res.get('input_tokens',0):7d} | viol={len(res.get('violations',[]))}",
                        flush=True,
                    )
                    (OUT_ROOT / "claude_progress.json").write_text(
                        json.dumps(
                            {
                                "completed": done_count,
                                "total": total_jobs,
                                "quota_stop": quota_stop,
                                "wall_elapsed_sec": round(time.time() - t_start, 1),
                            },
                            indent=2,
                        ),
                        encoding="utf-8",
                    )
    finally:
        # Clean up temporary read-only staging cache from %TEMP%
        shutil.rmtree(STAGE_DIR, ignore_errors=True)
        print(f"[CLEANUP] Removed temporary staging directory {STAGE_DIR}", flush=True)

    print(f"ALL {total_jobs} CLAUDE MULTI-TIER RUNS FINISHED IN {round(time.time() - t_start, 1)}s!", flush=True)


if __name__ == "__main__":
    main()
