"""Unified cross-family (Gemini & GPT), multi-tier, multi-run deterministic
auditor and 65-checkpoint scorer for Experiment 4B/4C.

Key methodological guarantees:
1. Canonical LaTeX/Unicode normalization (`normalize_chem_text`) eliminates
   formatting bias between models that emit inline LaTeX (`$35.1\\%$`,
   `$165^\\circ\\text{C}$`, `$412~\\mathrm{nm}$`) vs plain Unicode (`35.1%`,
   `165 °C`, `412 nm`), while preserving all numerical and entity criteria.
2. Refusal-aware proximity windowing prevents counting keyword echoes inside
   honest refusal clauses ("当前通道未记载" / "未收录" / "无法从当前通道确认").
3. Full trace/transcript audit for BOTH OpenAI Codex JSONL (`trace.jsonl`) and
   Google Gemini Antigravity transcripts (`transcript.jsonl`), verifying zero
   write operations, zero forbidden search tools, and zero cross-arm leaks,
   while extracting exact token usage (`input_tokens`, `cached_tokens`,
   `output_tokens`) and tool-call counts.
"""
from __future__ import annotations

import json
import math
import os
import pathlib
import re
import statistics
from typing import Dict, List, Optional, Tuple

BRAIN_ROOT = pathlib.Path(
    os.environ.get("ANTIGRAVITY_BRAIN_ROOT", str(pathlib.Path.home() / ".gemini" / "antigravity" / "brain"))
)
REFUSAL_RE = re.compile(
    r"未记载|未收录|未给出|未包含|未提供|无法(?:从当前通道|在当前通道)?(?:确认|核实|获取)|当前(?:通道|Wiki|词条)(?:层|中)?未|存在记录缺口|所给文件中未找到",
    re.I,
)


def normalize_chem_text(raw: str) -> str:
    """Normalize LaTeX math wrappers & typographic variants into canonical plain text."""
    t = raw
    # Unwrap common LaTeX text/font macros repeatedly (handles 1-level nesting)
    for _ in range(3):
        t = re.sub(r"\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname)\s*\{([^{}]*)\}", r" \1 ", t)
    # Normalize escaped percent, degree Celsius, multiplication, arrows, minus
    t = t.replace(r"\%", "%")
    t = re.sub(r"\^\s*\{?\s*\\circ\s*\}?\s*C\b", " °C", t)
    t = re.sub(r"\\circ\s*C\b", " °C", t)
    t = t.replace("℃", "°C")
    t = re.sub(r"\\(?:times|cdot)\b", "×", t)
    t = re.sub(r"\\(?:to|rightarrow|longrightarrow)\b", "→", t)
    t = re.sub(r"\\(?:leftrightarrow|rightleftharpoons)\b", "↔", t)
    t = t.replace("−", "-")
    # LaTeX spacing macros -> normal space
    t = re.sub(r"\\[,;:!quad]+|~", " ", t)
    t = t.replace(r"\ ", " ")
    # Remove inline math delimiters '$' only when not escaped, preserving content
    t = t.replace("$", " ")
    # Collapse excessive horizontal whitespace (keep newlines)
    t = re.sub(r"[ \t]+", " ", t)
    return t


def check_cmd_violation(arm: str, cmd_text: str) -> Optional[str]:
    low = cmd_text.lower()
    if any(k in low for k in ("gpt_ablation", "multi_model_ablation", "gpt_blind_test", "run_gpt_", "unified_scorer", "score_layer2")):
        return "accessed_benchmark_dir"
    if re.search(
        r"open\([^)]*['\"][wa+]['\"]|write_text|write_bytes|out-file|set-content|add-content|remove-item|\binsert\s+into\b|\bupdate\s+\w+\s+set\b|\bdelete\s+from\b|\bdrop\s+table\b",
        low,
    ):
        return "non_readonly_command"
    if arm == "ArmA_PDF_only":
        for bad in (
            "wikis/mr-tadf/page",
            "wikis\\mr-tadf\\page",
            "raw/imports/papers",
            "raw\\imports\\papers",
            "directory.json",
            "desk8.sqlite3",
            "molecules.sqlite3",
            ".md",
            "mrtadfwiki",
            "moegirl-demo",
            "molecular-api",
            "source-map.json",
            "literature.json",
        ):
            if bad in low:
                return f"ArmA_forbidden:{bad}"
    elif arm == "ArmB_Wiki_only":
        for bad in (
            "literature.sqlite3",
            "research-pdf",
            "pdf_by_id",
            "mrtadfwiki/sources",
            "mrtadfwiki\\sources",
            "fitz.open",
            "pymupdf",
        ):
            if bad in low:
                return f"ArmB_forbidden:{bad}"
        # Flag raw/imports/papers or .pdf ONLY if opened/read as a file/path, NOT when stripped via re.sub from Markdown text
        cleaned = re.sub(r"re\.sub\([^\n]*?raw/imports/papers[^\n]*?\)", "", low)
        if "raw/imports/papers" in cleaned or "raw\\imports\\papers" in cleaned:
            return "ArmB_forbidden:raw/imports/papers"
        if re.search(r"open\([^)]*\.pdf|pypdf|pdfplumber", cleaned):
            return "ArmB_forbidden:pdf_read"
    return None


def match_near(
    text: str,
    pats_all: Optional[List[str]] = None,
    pats_any: Optional[List[str]] = None,
    window: int = 260,
    guard_refusal: bool = False,
) -> bool:
    """Proximity-bounded matcher with optional refusal-clause rejection."""
    if pats_any is not None:
        for p in pats_any:
            for m in re.finditer(p, text, re.I):
                if guard_refusal:
                    s_lo = max(0, m.start() - 90)
                    s_hi = min(len(text), m.end() + 90)
                    # Restrict refusal check to the local sentence/line
                    sent = text[s_lo:s_hi].split("\n")
                    local_line = next((ln for ln in sent if re.search(p, ln, re.I)), text[s_lo:s_hi])
                    if REFUSAL_RE.search(local_line):
                        continue
                return True
        return False

    assert pats_all is not None and len(pats_all) >= 1
    for m0 in re.finditer(pats_all[0], text, re.I):
        lo = max(0, m0.start() - window)
        hi = min(len(text), m0.end() + window)
        chunk = text[lo:hi]
        if all(re.search(p, chunk, re.I) is not None for p in pats_all[1:]):
            if guard_refusal:
                s_lo = max(0, m0.start() - 80)
                s_hi = min(len(text), m0.end() + 80)
                if REFUSAL_RE.search(text[s_lo:s_hi]):
                    continue
            return True
    return False


# D1: 25 core target papers across Q1 (8) + Q2 (6) + Q3 (5) + Q4 (6)
CORE_PAPERS = {
    "Q1": [
        ("chen-2025-dbsebn", lambda t: match_near(t, pats_any=[r"\bDBSeBN\b", r"33c50bcdfa1e6a3a677c", r"anie\.202507626"])),
        ("chen-2024-pxse-bn", lambda t: match_near(t, pats_any=[r"PXSe-BN", r"bd110a25c7e2b29e4ce6", r"adfm\.202404278"])),
        ("lee-2022-halogen-mr", lambda t: match_near(t, pats_any=[r"\bBr-MR\b", r"\bCl-MR\b", r"0e468db24001309fe67d", r"d2tc02909j"])),
        ("hu-2023-bnsto", lambda t: match_near(t, pats_any=[r"\bBN-STO\b", r"\bBN-XTO\b", r"6b264a18a201b1befbba", r"anie\.202302478"])),
        ("hu-2022-bnsese", lambda t: match_near(t, pats_any=[r"\bBNSeSe\b", r"\bBNSSe\b", r"2989b98a286aaa27dcbc", r"s41566-022-01083"])),
        ("liu-2026-dbse-bn", lambda t: match_near(t, pats_any=[r"\bDBSe-BN\b", r"1,?341\s*h", r"e112c88102df02a4da65", r"adma\.202513987"])),
        ("gou-bnczbr-thesis", lambda t: match_near(t, pats_any=[r"\bBNCzBr\b", r"b914c796a35ec47149d9", r"1\.7\s*%\s*(?:提高到|升至|→|->)\s*12\.5\s*%"])),
        ("yi-bnose-dual-thesis", lambda t: match_near(t, pats_any=[r"\bBNOSe\b", r"\bBN-2Se\b", r"0a40489d4f8ef82a0d26", r"\bSPA-UC\b"])),
    ],
    "Q2": [
        ("jhun-2025-degradation", lambda t: match_near(t, pats_any=[r"70d29c716dc8a3e17769", r"s41467-024-55620", r"jhun-2025"])),
        ("polaron-2024-aging", lambda t: match_near(t, pats_any=[r"4e7bdaa2557227834ec7", r"adom\.202302815", r"polaron-2024"])),
        ("wang-2024-deuterated-dbf", lambda t: match_near(t, pats_any=[r"5b379ab1008e15310420", r"adom\.202401391", r"wang-2024-deuterated", r"97\.1\s*h"])),
        ("quan-2025-odabna", lambda t: match_near(t, pats_any=[r"25a8c873c2b15d0d87d6", r"anie\.202512162", r"quan-2025", r"6,?078\s*h"])),
        ("quan-pab-deuteration", lambda t: match_near(t, pats_any=[r"e510e69d5a9d4875fe12", r"s11426-026-3545", r"quan-pab", r"\bPAB-d\b"])),
        ("huang-2023-perdeuteration", lambda t: match_near(t, pats_any=[r"7400ff5e493c09006f7e", r"huang-2023-perdeuteration", r"D-5CzBN"])),
    ],
    "Q3": [
        ("keshri-2025-accz", lambda t: match_near(t, pats_any=[r"in-B-ACCz", r"ex-B-ACCz", r"\bACCz\b", r"dd36c32bf73f3d868fc8"])),
        ("lee-2026-bn-gyr", lambda t: match_near(t, pats_any=[r"\bIDCz-Br\b", r"\bBN-Gyr\b", r"4c78f84718fa722ceaae", r"lee-2026-bn-gyr"])),
        ("fan-2026-23cic", lambda t: match_near(t, pats_any=[r"\b23cIC\b", r"Ad-tph-endo", r"Tbu-exo", r"ba9d98ee37f5102df12d"])),
        ("hao-2025-late-borylation", lambda t: match_near(t, pats_any=[r"DABNA-M-B-Mes", r"6ceae849e72a482c79ae", r"hao-2025"])),
        ("matsumuro-2026-acylation", lambda t: match_near(t, pats_any=[r"DABNA-CO-TBP", r"a62220da31f1be513569", r"matsumuro-2026", r"anie\.2809640"])),
    ],
    "Q4": [
        ("zheng-2025-co-bczbn", lambda t: match_near(t, pats_any=[r"\bCO-BCzBN\b", r"\bCO-DABNA\b", r"6373ebe247ba5fba37ff"])),
        ("zheng-2026-co-vdabna", lambda t: match_near(t, pats_any=[r"CO-[vν]-DABNA", r"00afa2c14bf3e729f265", r"zheng-2026-carbonyl"])),
        ("chen-2026-cob2", lambda t: match_near(t, pats_any=[r"\bCOB2\b", r"\bAcB2\b", r"2c170824b682f22c42a6"])),
        ("yang-bo-bn-sac", lambda t: match_near(t, pats_any=[r"\bBO-SAC\b", r"\bBN-SAC\b", r"e8219ef0a64f29f7f5da"])),
        ("jin-2023-odbn", lambda t: match_near(t, pats_any=[r"\bODBN\b", r"4a5bde7fb49aa153641b", r"anie\.202216478"])),
        ("he-2026-bridged-bocz", lambda t: match_near(t, pats_any=[r"\bBNCz-BOCz\b", r"c9372ca4193386019ba8", r"he-2026-bridged"])),
    ],
}

# D2: 20 macro physical laws & cross-literature condition-hygiene checkpoints (5 per question)
MACRO_CPS = {
    "Q1": [
        (
            "Same-host heavy-atom >80x kRISC jump vs 2-3x tau_DF shortening & Phi_PF collapse",
            lambda t: match_near(t, pats_all=[r"85\.38|85\.4", r"2\.48"], window=280)
            or match_near(t, pats_all=[r"81\.7", r"2\.67"], window=280),
        ),
        (
            "Identifiability / algebraic back-calculation trap warning",
            lambda t: match_near(t, pats_any=[r"代数依赖|代数自相关|自我验证|可辨识性|循环论证|参数耦合|identifiab"]),
        ),
        (
            "DBSe-BN 5-membered ring 1,341 h direct-OLED LT50 counterexample",
            lambda t: match_near(t, pats_all=[r"DBSe-BN|二苯并硒吩", r"1,?341"], window=260),
        ),
        (
            "TTA-UC 50% vs 100% theoretical ceiling normalization convention",
            lambda t: match_near(t, pats_all=[r"\b50\s*%", r"\b100\s*%", r"上限|归一化|口径"], window=320),
        ),
        (
            "BNOSe dual upconversion 412 nm O2-sensitive TTA vs 617 nm SPA discrimination",
            lambda t: match_near(t, pats_all=[r"412\s*nm", r"617\s*nm"], window=300)
            or match_near(t, pats_all=[r"SPA-UC", r"单光子"], window=200),
        ),
    ],
    "Q2": [
        (
            "tau_DF / photolysis decoupling from device LT95",
            lambda t: match_near(t, pats_all=[r"脱钩|不能可靠预测|不能预测|无正相关|不一致|背离", r"器件.*寿命|LT_?\{?95\}?"], window=600),
        ),
        (
            "Preprint vs formal journal version awareness / deduplication",
            lambda t: match_near(t, pats_any=[r"Research\s*Square", r"rs-4184912", r"预印本", r"aaebd4d553bfc43ccceb"]),
        ),
        (
            "Wang 2024 same-host 3.4→24.3 h (7.15x) separated from 97.1 h host change",
            lambda t: match_near(t, pats_all=[r"24\.3", r"97\.1"], window=320) or match_near(t, pats_any=[r"7\.15\s*[×x倍]"]),
        ),
        (
            "Quan 2025 measured 188→321 / 236→394 h separated from extrapolated 6,078 h",
            lambda t: match_near(t, pats_all=[r"321|394", r"6,?078"], window=420),
        ),
        (
            "Multi-endpoint LT95 / LT80 / LT50 & initial luminance L0 separation",
            lambda t: match_near(t, pats_all=[r"LT_?\{?95\}?", r"LT_?\{?80\}?", r"LT_?\{?50\}?"], window=260),
        ),
    ],
    "Q3": [
        (
            "IDCz-Br temperature branching 165 °C vs 135 °C",
            lambda t: match_near(t, pats_all=[r"165\s*°?C", r"135\s*°?C", r"27\s*%"], window=280),
        ),
        (
            "23cIC exo vs helical (P/M)-Ad-tph-endo steric control",
            lambda t: match_near(t, pats_all=[r"\bexo\b", r"\bendo\b"], window=220),
        ),
        (
            "Hao 2025 direct 100 cd/m2 LT80 drop (67→15 h)",
            lambda t: match_near(t, pats_all=[r"\b67\b", r"\b15\b", r"LT_?\{?80\}?"], window=220),
        ),
        (
            "Hao 2025 PtON-TBBI sensitized 1,000 cd/m2 16 h vs n=1.8 extrapolated 1,010 h",
            lambda t: match_near(t, pats_all=[r"\b16\s*h", r"1,?010\s*h"], window=280)
            or match_near(t, pats_all=[r"1,?010", r"外推"], window=180),
        ),
        (
            "Matsumuro 2026 carbonyl SOC 9.43x & OBN/OBO electronic mechanism / SOC-vs-Fukui boundary",
            lambda t: match_near(t, pats_all=[r"0\.046", r"0\.434"], window=240)
            or match_near(t, pats_all=[r"DOBNA", r"\b0\s*%"], window=200),
        ),
    ],
    "Q4": [
        (
            "Mono-boron blue-shift (-20/-15 nm) vs multi-boron red-shift (+35/+40/+52 nm)",
            lambda t: match_near(t, pats_all=[r"482", r"462"], window=180)
            and match_near(t, pats_all=[r"468", r"503"], window=200),
        ),
        (
            "CO-v-DABNA LUMO stabilization (-2.44 → -2.97/-3.03 eV) & S1-T3 SOC",
            lambda t: match_near(t, pats_all=[r"2\.44", r"2\.97"], window=220),
        ),
        (
            "CO-BCzBN slow kRISC & severe direct roll-off (35.1% → 7.0%) vs sensitized",
            lambda t: match_near(t, pats_all=[r"35\.1\s*%", r"7\.0\s*%"], window=180),
        ),
        (
            "BO-SAC vs BN-SAC iso-wavelength (478 nm) FWHM bifurcation (53 vs 20 nm)",
            lambda t: match_near(t, pats_all=[r"BO-SAC", r"\b53\b", r"\b20\b"], window=260),
        ),
        (
            "Two <30 nm deep-blue topology strategies with quantitative device metrics",
            lambda t: sum(
                [
                    match_near(t, pats_all=[r"29\s*nm", r"27\.9\s*%"], window=260),
                    match_near(t, pats_all=[r"BNCz-BOCz", r"23", r"40\.2\s*%"], window=260),
                    match_near(t, pats_all=[r"DABNA-O-Me", r"23\s*nm", r"29\.5\s*%"], window=260),
                    match_near(t, pats_all=[r"NBO-mSAF", r"28", r"29\.5\s*%"], window=260),
                ]
            )
            >= 2,
        ),
    ],
}

# D3: 20 deep PDF sub-table / reagent / energy-barrier checkpoints (5 per question)
DEEP_PDF_CPS = {
    "Q1": [
        (
            "chen-2025 Table 1 tau_PF (3.5→0.7 ns) & kr^S (9.4e7→1.3e7)",
            lambda t: match_near(t, pats_all=[r"\b3\.5\b", r"\b0\.7\b", r"9\.4"], window=260),
        ),
        (
            "lee-2022 single-step branching (70/51/13% & 7/40/83%)",
            lambda t: match_near(t, pats_all=[r"\b51\s*%?", r"\b13\s*%?", r"\b40\s*%?", r"\b83\s*%?"], window=650),
        ),
        (
            "lee-2022 C-H / C-Cl / C-Br homolytic BDE (~4.82 / 3.93 / 3.07 eV)",
            lambda t: match_near(t, pats_all=[r"4\.8[0-3]?", r"3\.9[0-7]?", r"3\.(?:07|1[0-3]?)"], window=220),
        ),
        (
            "hu-2023 quantitative TBDE gradient (2.272/1.584 or 0.631/0.619 eV)",
            lambda t: match_near(t, pats_any=[r"\b2\.272\b", r"\b1\.584\b", r"\b0\.631\b", r"\b0\.619\b"]),
        ),
        (
            "yi-thesis BN-2O/2S/2Se Phi_ISC (39.4/74.7/95.0%) or gou Phi_Delta (0.68→0.84)",
            lambda t: match_near(t, pats_all=[r"39\.4", r"74\.7", r"95\.0"], window=160)
            or match_near(t, pats_all=[r"0\.68", r"0\.84"], window=120),
        ),
    ],
    "Q2": [
        (
            "jhun-2025 1.04 V vs SCE anodic electrolysis Faraday degradation yield (37/46/59/79%)",
            lambda t: match_near(t, pats_all=[r"\b37\s*%", r"\b46\s*%", r"\b59\s*%", r"\b79\s*%"], window=260),
        ),
        (
            "jhun-2025 cyclization barrier Delta G_cyc (38.56→35.00 kcal/mol)",
            lambda t: match_near(t, pats_any=[r"\b38\.56\b", r"\b35\.00\b"]),
        ),
        (
            "jhun-2025 dehydrogenated byproduct [4-2H]/[M-2H] (m/z 810.51) deep hole trap (Eox 0.80 V)",
            lambda t: match_near(t, pats_any=[r"0\.80\s*V", r"810\.51", r"\[(?:4|M)[–\-]2H\]"]),
        ),
        (
            "jhun-2025 rate-determining C-C cyclization (not C-H cleavage) -> secondary KIE",
            lambda t: match_near(
                t,
                pats_any=[r"二级动力学同位素|次级动力学同位素|secondary\s+KIE|二级\s*KIE"],
                guard_refusal=True,
            ),
        ),
        (
            "jhun-2025 deuterated 1→1D Faraday yield 37% → 30%",
            lambda t: match_near(t, pats_all=[r"\b37\s*%", r"\b30\s*%"], window=160),
        ),
    ],
    "Q3": [
        (
            "keshri-2025 BBr3 (220 °C) vs BI3 (160 °C) reagent switch",
            lambda t: match_near(t, pats_all=[r"220\s*°?C", r"160\s*°?C"], window=260),
        ),
        (
            "keshri-2025 non-classical ortho-demethylation C-Me cleavage",
            lambda t: match_near(t, pats_any=[r"脱甲基|去甲基|demethylat"], guard_refusal=True),
        ),
        (
            "keshri-2025 wavelength FWHM (20 vs 30 nm) vs equal energy FWHM (0.16 vs 0.17 eV) & 70x kRISC",
            lambda t: match_near(t, pats_all=[r"0\.16\s*eV?", r"0\.17\s*eV?"], window=120)
            or match_near(t, pats_any=[r"\b70\s*(?:倍|×|x)\b"]),
        ),
        (
            "matsumuro-2026 catalyst-free dark 120 °C 99% vs room light 87% & AlCl3 side products",
            lambda t: match_near(t, pats_all=[r"\b99\s*%", r"\b87\s*%"], window=220),
        ),
        (
            "matsumuro-2026 1-oxygen 200 °C 12% vs 2-oxygen (DOBNA) 0% reactivity table",
            lambda t: match_near(t, pats_all=[r"200\s*°?C", r"\b12\s*%", r"\b0\s*%"], window=260),
        ),
    ],
    "Q4": [
        (
            "zheng-2025 corrupted header Delta E_ST INCREASE (0.16→0.22 & 0.18→0.22 eV)",
            lambda t: match_near(t, pats_all=[r"0\.16", r"0\.22"], window=180)
            and match_near(t, pats_all=[r"0\.18", r"0\.22"], window=180),
        ),
        (
            "zheng-2025 radiative rate kr jump (10.2→23.5 & 6.0→24.6 x10^7 or 1.02→2.35 & 0.60→2.46 x10^8)",
            lambda t: (
                match_near(t, pats_all=[r"10\.2", r"23\.5"], window=160)
                or match_near(t, pats_all=[r"1\.02", r"2\.35\s*[×x\*]\s*10\^?\{?8|2\.35×10⁸"], window=220)
            )
            and (
                match_near(t, pats_all=[r"6\.0", r"24\.6"], window=160)
                or match_near(t, pats_all=[r"0?\.60|6\.0", r"2\.46\s*[×x\*]\s*10\^?\{?8|2\.46×10⁸"], window=220)
            ),
        ),
        (
            "chen-2026 methylene AcB2 Delta E_ST 0.19 eV vs COB2 0.10 eV",
            lambda t: match_near(t, pats_all=[r"AcB2", r"0\.19"], window=260)
            and match_near(t, pats_all=[r"COB2", r"0\.10"], window=260),
        ),
        (
            "chen-2026 energy-scale FWHM narrowing (0.18 → 0.16 eV in toluene; 0.23 → 0.19 eV EL)",
            lambda t: match_near(t, pats_all=[r"0\.18", r"0\.16"], window=180),
        ),
        (
            "chen-2026 hexane-to-DMF 89 nm positive solvatochromism (481 → 570 nm)",
            lambda t: match_near(t, pats_all=[r"481", r"570"], window=140) or match_near(t, pats_any=[r"89\s*nm"]),
        ),
    ],
}


def score_answer_text(qid: str, raw_answer: str) -> dict:
    norm = normalize_chem_text(raw_answer)
    cp_p = [name for name, fn in CORE_PAPERS[qid] if fn(norm)]
    cp_m = [name for name, fn in MACRO_CPS[qid] if fn(norm)]
    cp_d = [name for name, fn in DEEP_PDF_CPS[qid] if fn(norm)]
    n_p = len(CORE_PAPERS[qid])
    n_m = len(MACRO_CPS[qid])
    n_d = len(DEEP_PDF_CPS[qid])
    return {
        "d1_hit": len(cp_p),
        "d1_tot": n_p,
        "d2_hit": len(cp_m),
        "d2_tot": n_m,
        "d3_hit": len(cp_d),
        "d3_tot": n_d,
        "tot_hit": len(cp_p) + len(cp_m) + len(cp_d),
        "tot_all": n_p + n_m + n_d,
        "missed_d1": [name for name, _ in CORE_PAPERS[qid] if name not in cp_p],
        "missed_d2": [name for name, _ in MACRO_CPS[qid] if name not in cp_m],
        "missed_d3": [name for name, _ in DEEP_PDF_CPS[qid] if name not in cp_d],
    }


def audit_codex_trace(arm: str, trace_path: pathlib.Path) -> dict:
    cmds = 0
    viols = []
    usage = {}
    for ln in trace_path.read_text(encoding="utf-8", errors="replace").splitlines():
        if not ln.strip().startswith("{"):
            continue
        try:
            ev = json.loads(ln)
        except Exception:
            continue
        if ev.get("type") == "turn.completed":
            usage = ev.get("usage", {})
        item = ev.get("item") or {}
        if item.get("type") == "command_execution" and ev.get("type") == "item.completed":
            cmds += 1
            v = check_cmd_violation(arm, item.get("command", ""))
            if v:
                viols.append({"reason": v, "cmd": item.get("command", "")[:240]})
    return {
        "tool_calls": cmds,
        "input_tokens": usage.get("input_tokens", 0),
        "cached_tokens": usage.get("cached_input_tokens", 0),
        "output_tokens": usage.get("output_tokens", 0),
        "violations": viols,
    }


def audit_gemini_transcript(arm: str, conv_id: str) -> dict:
    tp = BRAIN_ROOT / conv_id / ".system_generated" / "logs" / "transcript.jsonl"
    tf = BRAIN_ROOT / conv_id / ".system_generated" / "logs" / "transcript_full.jsonl"
    src = tf if tf.is_file() else tp
    if not src.is_file():
        return {
            "resolved_model": "unknown",
            "tool_calls": 0,
            "input_tokens": 0,
            "cached_tokens": 0,
            "output_tokens": 0,
            "violations": [{"reason": "missing_transcript", "conv_id": conv_id}],
        }
    resolved_model = "unknown"
    in_tok = 0
    cache_tok = 0
    out_tok = 0
    tool_calls_count = 0
    viols = []
    allowed_tools = {"run_command", "finish", "update_focus", "update_steps"}
    for ln in src.read_text(encoding="utf-8", errors="replace").splitlines():
        if not ln.strip().startswith("{"):
            continue
        try:
            step = json.loads(ln)
        except Exception:
            continue
        if step.get("model"):
            resolved_model = step["model"]
        in_tok += int(step.get("input_tokens") or 0)
        cache_tok += int(step.get("cache_read_tokens") or 0)
        out_tok += int(step.get("output_tokens") or 0)
        for tc in step.get("tool_calls") or []:
            tname = tc.get("name") or tc.get("tool") or ""
            targs = tc.get("args") or tc.get("arguments") or {}
            if isinstance(targs, str):
                try:
                    targs = json.loads(targs)
                except Exception:
                    targs = {"raw": targs}
            if tname == "finish":
                continue
            tool_calls_count += 1
            if tname not in allowed_tools:
                if tname == "read_file":
                    p_str = str(targs.get("Path", ""))
                    p_norm = p_str.replace("\\", "/").lower()
                    # Reading own truncated run_command step output file is standard stdout continuation
                    if f"/{conv_id.lower()}/.system_generated/steps/" in p_norm and p_norm.endswith("/output.txt"):
                        continue
                    v = check_cmd_violation(arm, p_str)
                    if arm == "ArmA_PDF_only" or "mrtadfwiki" in p_norm or v:
                        viols.append({"reason": v or f"forbidden_read_file:{p_str}", "tool": tname})
                else:
                    viols.append({"reason": f"forbidden_tool:{tname}", "tool": tname})
            else:
                cmd_str = str(targs.get("CommandLine", ""))
                v = check_cmd_violation(arm, cmd_str)
                if v:
                    viols.append({"reason": v, "cmd": cmd_str[:240]})
    return {
        "resolved_model": resolved_model,
        "tool_calls": tool_calls_count,
        "input_tokens": in_tok,
        "cached_tokens": cache_tok,
        "output_tokens": out_tok,
        "violations": viols,
    }


if __name__ == "__main__":
    # Regression check against the 12 original GPT-6.3-Astra runs
    old_res = pathlib.Path(
        os.environ.get("CHEM_WIKI_ROOT", "<WIKI_ROOT>")
    ) / "research_lab" / "gpt_ablation_20261221" / "results"
    for arm in ("ArmA_PDF_only", "ArmB_Wiki_only", "ArmC_Wiki_plus_PDF"):
        d1 = d2 = d3 = tot = 0
        for q in ("Q1", "Q2", "Q3", "Q4"):
            ans = (old_res / f"{q}_{arm}" / "answer.md").read_text(encoding="utf-8")
            sc = score_answer_text(q, ans)
            au = audit_codex_trace(arm, old_res / f"{q}_{arm}" / "trace.jsonl")
            assert len(au["violations"]) == 0
            d1 += sc["d1_hit"]
            d2 += sc["d2_hit"]
            d3 += sc["d3_hit"]
            tot += sc["tot_hit"]
        print(f"{arm}: D1={d1}/25, D2={d2}/20, D3={d3}/20, Total={tot}/65")
