#!/usr/bin/env python3
"""
RDKit-powered Cross-Paper Matched Molecular Pair (MMP) Discovery
and Chemical-Space White-Space Matrix Analysis for MR-TADF.

Strictly READ-ONLY on `<WIKI_ROOT>/data/molecules.sqlite3`.
Outputs: `<WIKI_ROOT>/discovery_pilot_20261230/mmp_and_whitespace.json`
"""

import json
import math
import os
import re
import sqlite3
import statistics
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

from rdkit import Chem, RDLogger
from rdkit.Chem import rdMMPA

RDLogger.DisableLog("rdApp.*")

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = Path(os.environ.get("CHEM_WIKI_ROOT", str(SCRIPT_DIR.parent)))
DB_PATH = str(REPO_ROOT / "data" / "molecules.sqlite3")
OUT_PATH = str(SCRIPT_DIR / "mmp_and_whitespace.json")

# True metals (excluding metalloids like B, Si, Ge, As, Sb, Te)
METALS = {
    "Pt", "Ir", "Cu", "Au", "Ag", "Pd", "Zn", "Al", "Ga", "In", "Sn", "Pb",
    "Fe", "Ru", "Os", "Re", "W", "Mo", "Cr", "Ni", "Co", "Rh", "Ti", "Zr",
    "Hf", "Eu", "Tb", "Gd", "Mn", "V", "Sc", "Y", "La", "Ce", "Nd", "Sm",
    "Dy", "Er", "Yb", "Lu", "Mg", "Ca", "Na", "K", "Li", "Cs", "Ba", "Sr",
}

CORE_FAMILIES = [
    "B/N (DABNA-type B1N2 / multi-B-N)",
    "B/N/O (oxygen-bridged)",
    "B/N/S (sulfur-bridged)",
    "B/N/Se (selenium-bridged)",
    "C=O/N (DiKTa / carbonyl-bridged)",
    "Indolocarbazole / N-only MR (ICz)",
    "Other / Metal-MR",
]

EMISSION_BANDS = [
    "Deep-Blue (<470 nm)",
    "Sky-Blue (470–495 nm)",
    "Pure-Green (495–545 nm)",
    "Yellow–Orange–Red (>545 nm)",
]

# Precompiled SMARTS
SMARTS_RING_B = Chem.MolFromSmarts("[#5;R]")
SMARTS_RING_S = Chem.MolFromSmarts("[#16;R]")
SMARTS_RING_O = Chem.MolFromSmarts("[#8;R]")
SMARTS_RING_CO = Chem.MolFromSmarts("[#6;R](=[#8;D1])")
SMARTS_RING_N = Chem.MolFromSmarts("[#7;R]")
SMARTS_ICZ_CLASSIC = Chem.MolFromSmarts("c1ccc2c(c1)[n;R]c1c2ccc2c1[n;R]c1ccccc12")

# Common MR-TADF peripheral substituent SMILES -> human-readable labels
SUB_LABELS = {
    "[*]H": "H",
    "[H][*]": "H",
    "[*]C": "Me",
    "C[*]": "Me",
    "[*]C(C)(C)C": "t-Bu",
    "CC(C)(C)[*]": "t-Bu",
    "[*]F": "F",
    "F[*]": "F",
    "[*]Cl": "Cl",
    "Cl[*]": "Cl",
    "[*]Br": "Br",
    "Br[*]": "Br",
    "[*]C#N": "CN",
    "N#C[*]": "CN",
    "[*]OC": "OMe",
    "CO[*]": "OMe",
    "[*]C(F)(F)F": "CF3",
    "FC(F)(F)[*]": "CF3",
    "[*]c1ccccc1": "Ph",
    "[*]c1c(C)cc(C)cc1C": "Mes",
    "Cc1cc(C)c([*])c(C)c1": "Mes",
    "[*]n1c2ccccc2c2ccccc21": "Cz",
    "[*]n1c2ccc(C(C)(C)C)cc2c2cc(C(C)(C)C)ccc21": "tBuCz",
    "[*]c1ccc(C(C)(C)C)cc1": "p-tBuPh",
    "[*]c1ccc(C)cc1": "p-Tol",
    "[*]c1ccc(F)cc1": "p-FPh",
    "[*]c1ccc(OC)cc1": "p-OMePh",
    "[*]c1ccc(C#N)cc1": "p-CNPh",
    "[*]N(c1ccccc1)c1ccccc1": "NPh2",
    "[*]c1cc(C(C)(C)C)cc(C(C)(C)C)c1": "3,5-dtBuPh",
    "[*]c1ccc(-c2ccccc2)cc1": "Biph",
    "[*]c1cccc(-c2ccccc2)c1": "m-Biph",
    "[*]c1ccc2ccccc2c1": "2-Naph",
    "[*]c1cccc2ccccc12": "1-Naph",
    "[*]C(C)C": "i-Pr",
    "CC(C)[*]": "i-Pr",
    "[*]CC": "Et",
    "CC[*]": "Et",
    "[*]O": "OH",
    "O[*]": "OH",
    "[*]N": "NH2",
    "N[*]": "NH2",
    "[*]SC": "SMe",
    "CS[*]": "SMe",
    "[*]c1ccncc1": "4-Py",
    "[*]c1cccnc1": "3-Py",
    "[*]c1ccccn1": "2-Py",
    "[*]c1nc(-c2ccccc2)nc(-c2ccccc2)n1": "TRZ",
    "[*]N1c2ccccc2C(C)(C)c2ccccc21": "DMAC",
    "[*]N1c2ccccc2Oc2ccccc21": "PXZ",
    "[*]N1c2ccccc2Sc2ccccc21": "PTZ",
    "[*]c1cc2c3ccccc3n3c4ccccc4c(c1)c23": "ICz",
}

# Build canonical lookup for substituent labels
CANON_SUB_LABELS = {}
for smi_k, lbl in SUB_LABELS.items():
    m = Chem.MolFromSmiles(smi_k)
    if m is not None:
        CANON_SUB_LABELS[Chem.MolToSmiles(m, isomericSmiles=False)] = lbl


def label_fragment(frag_smi: str) -> str:
    if frag_smi in ("H", "[*]H", "[H][*]"):
        return "H"
    m = Chem.MolFromSmiles(frag_smi)
    if m is None:
        return frag_smi
    # Normalize dummy atom isotope/map
    for a in m.GetAtoms():
        if a.GetAtomicNum() == 0:
            a.SetAtomMapNum(0)
            a.SetIsotope(0)
    csmi = Chem.MolToSmiles(m, isomericSmiles=False)
    if csmi in CANON_SUB_LABELS:
        return CANON_SUB_LABELS[csmi]
    return csmi


def get_fused_ring_systems(mol):
    ri = mol.GetRingInfo()
    ring_sets = [set(r) for r in ri.AtomRings()]
    n = len(ring_sets)
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(n):
        for j in range(i + 1, n):
            if len(ring_sets[i] & ring_sets[j]) >= 2:
                ri_p, rj_p = find(i), find(j)
                if ri_p != rj_p:
                    parent[ri_p] = rj_p

    systems = defaultdict(set)
    for i, rs in enumerate(ring_sets):
        systems[find(i)].update(rs)
    return list(systems.values())


def classify_core_family(mol) -> str:
    atoms = {a.GetSymbol() for a in mol.GetAtoms()}
    if atoms & METALS:
        return "Other / Metal-MR"

    fused_systems = get_fused_ring_systems(mol)

    if mol.HasSubstructMatch(SMARTS_RING_B):
        b_sys_atoms = set()
        for sys_atoms in fused_systems:
            if any(mol.GetAtomWithIdx(idx).GetSymbol() == "B" for idx in sys_atoms):
                b_sys_atoms.update(sys_atoms)
        b_sys_syms = {
            mol.GetAtomWithIdx(idx).GetSymbol()
            for idx in b_sys_atoms
            if mol.GetAtomWithIdx(idx).IsInRing()
        }
        if "Se" in b_sys_syms:
            return "B/N/Se (selenium-bridged)"
        if "S" in b_sys_syms:
            return "B/N/S (sulfur-bridged)"
        if "O" in b_sys_syms:
            return "B/N/O (oxygen-bridged)"
        if "N" in b_sys_syms:
            return "B/N (DABNA-type B1N2 / multi-B-N)"
        if "Se" in atoms:
            return "B/N/Se (selenium-bridged)"
        if "S" in atoms and mol.HasSubstructMatch(SMARTS_RING_S):
            return "B/N/S (sulfur-bridged)"
        if "O" in atoms and mol.HasSubstructMatch(SMARTS_RING_O):
            return "B/N/O (oxygen-bridged)"
        return "B/N (DABNA-type B1N2 / multi-B-N)"

    if mol.HasSubstructMatch(SMARTS_RING_CO) and mol.HasSubstructMatch(SMARTS_RING_N):
        # Verify ring C=O and ring N share a fused system or are conjugated in a MR-type scaffold
        for sys_atoms in fused_systems:
            has_n = any(mol.GetAtomWithIdx(idx).GetSymbol() == "N" for idx in sys_atoms)
            has_co = False
            for idx in sys_atoms:
                a = mol.GetAtomWithIdx(idx)
                if a.GetSymbol() == "C":
                    for nb in a.GetNeighbors():
                        if nb.GetSymbol() == "O" and nb.GetDegree() == 1:
                            b = mol.GetBondBetweenAtoms(idx, nb.GetIdx())
                            if b and b.GetBondTypeAsDouble() == 2.0:
                                has_co = True
                                break
            if has_n and has_co:
                return "C=O/N (DiKTa / carbonyl-bridged)"
        return "C=O/N (DiKTa / carbonyl-bridged)"

    if mol.HasSubstructMatch(SMARTS_ICZ_CLASSIC):
        return "Indolocarbazole / N-only MR (ICz)"

    for sys_atoms in fused_systems:
        n_ring_n = sum(1 for idx in sys_atoms if mol.GetAtomWithIdx(idx).GetSymbol() == "N")
        if n_ring_n >= 2 and len(sys_atoms) >= 14:
            return "Indolocarbazole / N-only MR (ICz)"

    return "Other / Metal-MR"


def parse_locator(locator_str: str):
    """Extract paper_slug and #page=N anchor if present."""
    if not locator_str:
        return None, None
    s = locator_str.strip()
    if s.startswith("{"):
        try:
            obj = json.loads(s)
            paper = obj.get("paper")
            page = obj.get("page")
            att = obj.get("attachment")
            anchor = f"#page={page}" if page is not None else None
            if anchor and att:
                anchor = f"{att}:{anchor}"
            return paper, anchor
        except Exception:
            pass
    m = re.search(r"page[=:\s]+(\d+)", s, re.IGNORECASE)
    if m:
        return None, f"#page={m.group(1)}"
    return None, None


def classify_medium(cond_str: str, kind: str) -> str:
    """Classify measurement medium for condition-compatible MMP comparisons."""
    c = (cond_str or "").lower()
    if any(k in c for k in ("toluene", "cc1ccccc1", "cc1=cc=cc=c1", "甲苯")):
        return "solution_toluene"
    if any(k in c for k in ("dichloromethane", "clccl", "dcm", "ch2cl2", "二氯甲烷")):
        return "solution_dcm"
    if any(k in c for k in ("thf", "tetrahydrofuran", "hexane", "cccccc", "dmf", "chcl3", "chloroform", "cc#n", "acetonitrile", "dilute solution", "溶液")):
        return "solution_other"
    if any(k in c for k in ("film", "doped", "mcbp", "mcp", "dpepo", "ppf", "26dczppy", "phczbcz", "dmic-trz", "pmma", "cbp", "dbfpo", "siczcz", "膜", "wt%", "蒸镀", "oled", "device", "器件")):
        return "doped_film_or_device"
    if kind in ("wiki_blue", "wiki_green", "wiki_orange", "wiki_yellow", "wiki_violet", "wiki_nir", "wiki_el"):
        return "doped_film_or_device"
    return "unspecified"


NEG_SENS_RE = re.compile(
    r"(无独立敏化|无额外.*敏化|无外加.*敏化|非外加敏化|未敏化|不敏化|无敏化|不含敏化|without\s+sensit|no\s+sensit|non-?sensit|unsensit)",
    re.IGNORECASE,
)
POS_SENS_RE = re.compile(
    r"(敏化|超荧光|hyperfluorescen|\bhf\b|ps-?tadf|tsf|taf|sensitiz|三元|pt\(|ir\(|firpic|3cz2bn|4czipn|5tczbn|pt-?on|m4pt|phtbt)",
    re.IGNORECASE,
)
PHOS_77K_RE = re.compile(r"(77\s*k|磷光起始|磷光谱|phosphorescence)", re.IGNORECASE)


def classify_device_arch(cond_str: str, locator_str: str, metric_str: str) -> str:
    """Classify an OLED observation as 'sensitized_oled' or 'direct_oled'."""
    text = f"{cond_str or ''} {locator_str or ''} {metric_str or ''}"
    # Check explicit negative first
    if NEG_SENS_RE.search(text):
        return "direct_oled"
    # Check positive sensitized/HF markers (avoid 77K phosphorescence false positive)
    if POS_SENS_RE.search(text) and not (PHOS_77K_RE.search(text) and "oled" not in text.lower() and "device" not in text.lower() and "器件" not in text):
        return "sensitized_oled"
    return "direct_oled"


def normalize_krisc(val: float, unit: str):
    if val is None or val <= 0:
        return None
    u = (unit or "").strip().lower().replace(" ", "")
    if "10^6" in u or "1e6" in u or "10⁶" in u:
        res = val * 1e6
    elif "10^5" in u or "1e5" in u or "10⁵" in u:
        res = val * 1e5
    elif "10^4" in u or "1e4" in u or "10⁴" in u:
        res = val * 1e4
    elif "10^3" in u or "1e3" in u or "10³" in u:
        res = val * 1e3
    elif "s⁻¹" in u or "s^-1" in u or "s-1" in u:
        res = val
    else:
        return None
    # Filter unscaled / implausible values (< 10 s^-1 or > 1e10 s^-1)
    if res < 10.0 or res > 1e10:
        return None
    return res


def normalize_dest(val: float, unit: str):
    if val is None:
        return None
    u = (unit or "").strip().lower()
    if u == "mev":
        res = val / 1000.0
    elif u == "ev":
        res = val
    else:
        return None
    if res < -0.3 or res > 1.0:
        return None
    return res


def normalize_lt_hours(val: float, unit: str):
    if val is None or val <= 0:
        return None
    u = (unit or "").strip().lower()
    if u == "h":
        return val
    if u == "min":
        return val / 60.0
    return None


def emission_band(wl: float):
    if wl is None:
        return None
    if wl < 470.0:
        return "Deep-Blue (<470 nm)"
    if wl < 495.0:
        return "Sky-Blue (470–495 nm)"
    if wl <= 545.0:
        return "Pure-Green (495–545 nm)"
    return "Yellow–Orange–Red (>545 nm)"


def load_database():
    uri = "file:" + DB_PATH.replace("\\", "/") + "?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    cur = conn.cursor()

    # 1. Corpus overview counts
    cur.execute("SELECT COUNT(*) FROM papers")
    total_papers_corpus = cur.fetchone()[0]

    cur.execute("SELECT COUNT(DISTINCT molecule_id), COUNT(DISTINCT paper_id) FROM molecule_papers")
    total_paper_linked_mols, total_linked_papers = cur.fetchone()

    cur.execute("""
        SELECT m.identity_status,
               CASE WHEN m.smiles IS NOT NULL AND TRIM(m.smiles) != '' THEN 1 ELSE 0 END,
               COUNT(DISTINCT m.id)
        FROM molecules m
        JOIN molecule_papers mp ON mp.molecule_id = m.id
        GROUP BY 1, 2
    """)
    status_breakdown = {f"{s}|has_smiles={hs}": cnt for s, hs, cnt in cur.fetchall()}

    # 2. Load paper-linked valid-status molecules with non-empty SMILES
    cur.execute("""
        SELECT DISTINCT m.id, m.name, m.smiles, m.classification, m.identity_status
        FROM molecules m
        JOIN molecule_papers mp ON mp.molecule_id = m.id
        WHERE m.smiles IS NOT NULL AND TRIM(m.smiles) != ''
          AND m.identity_status NOT IN ('conflict', 'invalid_structure')
    """)
    mol_rows = cur.fetchall()

    # Map molecule -> set of paper_ids
    cur.execute("SELECT DISTINCT molecule_id, paper_id FROM molecule_papers")
    mol_papers = defaultdict(set)
    for mid, pid in cur.fetchall():
        mol_papers[mid].add(pid)

    molecules = {}
    for mid, name, smi, cls, status in mol_rows:
        mol = Chem.MolFromSmiles(smi)
        if mol is None:
            continue
        can_smi = Chem.MolToSmiles(mol, isomericSmiles=True)
        flat_smi = Chem.MolToSmiles(mol, isomericSmiles=False)
        core_fam = classify_core_family(mol)
        molecules[mid] = {
            "id": mid,
            "name": name or mid,
            "smiles": can_smi,
            "flat_smiles": flat_smi,
            "classification": cls,
            "identity_status": status,
            "core_family": core_fam,
            "heavy_atoms": mol.GetNumHeavyAtoms(),
            "papers": sorted(mol_papers[mid]),
            "mol_obj": mol,
            # Property containers: list of dicts
            "obs": defaultdict(list),
            "has_photophysics": False,
            "has_direct_oled": False,
            "has_sensitized_oled": False,
            "has_any_device": False,
            "has_lt": False,
            "lt_records": [],
        }

    # 3. Load observations for these molecules (joined with record_papers for paper_id)
    valid_ids = set(molecules.keys())
    cur.execute("""
        SELECT o.id, o.molecule_id, o.kind, o.metric, o.value_num, o.unit,
               o.conditions, o.locator, o.review, rp.paper_id
        FROM observations o
        LEFT JOIN record_papers rp ON rp.record_id = o.id
        WHERE o.molecule_id IN (
            SELECT DISTINCT m.id FROM molecules m
            JOIN molecule_papers mp ON mp.molecule_id = m.id
            WHERE m.smiles IS NOT NULL AND TRIM(m.smiles) != ''
              AND m.identity_status NOT IN ('conflict', 'invalid_structure')
        )
        AND o.kind != 'spectrum'
    """)

    BAD_REVIEWS = {
        "同名同 DOI 在其他来源有结构差异",
        "计算/实验口径混合或原表未明确",
        "源表仅提供名称或编号",
    }
    CALC_KINDS = {"calculated", "wiki_computed", "wiki_variants", "unresolved"}
    DEVICE_KINDS = {"wiki_blue", "wiki_green", "wiki_orange", "wiki_yellow", "wiki_violet", "wiki_nir", "wiki_el", "wiki_lec"}

    PL_PEAK_METRICS = {"PL 峰", "PL 峰值", "PL emission peak"}
    EL_PEAK_METRICS = {"EL 峰值", "EL 峰", "EL peak"}
    FWHM_PL_METRICS = {"PL 半峰宽", "PL 半峰全宽", "PL FWHM", "FWHM_nm_as_released", "emission FWHM", "emission_FWHM"}
    FWHM_EL_METRICS = {"EL 半峰全宽", "EL 半峰宽"}
    DEST_METRICS = {"ΔE_ST", "参考 ΔE_ST", "ΔE_ST（参考）", "单三重态能级差"}
    EQE_MAX_METRICS = {"最大 EQE", "EQEmax", "EQE"}
    KRISC_METRICS = {"k_RISC", "RISC 速率"}

    seen_obs = set()
    for oid, mid, kind, metric, val, unit, cond, locator, review, paper_id in cur.fetchall():
        if mid not in valid_ids:
            continue
        if (oid, paper_id) in seen_obs:
            continue
        seen_obs.add((oid, paper_id))
        if review and review.strip() in BAD_REVIEWS:
            continue
        if kind in CALC_KINDS:
            continue

        rec = molecules[mid]
        loc_paper, page_anchor = parse_locator(locator)
        eff_paper = paper_id or loc_paper or (rec["papers"][0] if rec["papers"] else None)
        med = classify_medium(cond, kind)
        entry = {
            "val": val,
            "unit": unit or "",
            "conditions": cond or "",
            "medium": med,
            "kind": kind,
            "metric": metric,
            "paper": eff_paper,
            "page_anchor": page_anchor,
            "locator": locator or "",
        }

        # Photophysics & device flags
        if metric in PL_PEAK_METRICS and unit == "nm" and val is not None and 350 <= val <= 900:
            rec["obs"]["pl_peak"].append(entry)
            rec["has_photophysics"] = True
        elif metric in FWHM_PL_METRICS and unit == "nm" and val is not None and 5 <= val <= 200:
            rec["obs"]["fwhm_pl"].append(entry)
            rec["has_photophysics"] = True
        elif metric in DEST_METRICS and val is not None:
            dv = normalize_dest(val, unit)
            if dv is not None:
                e2 = dict(entry, val=dv, unit="eV")
                rec["obs"]["dest"].append(e2)
                rec["has_photophysics"] = True
        elif metric in KRISC_METRICS and val is not None:
            kv = normalize_krisc(val, unit)
            if kv is not None:
                e2 = dict(entry, val=kv, unit="s^-1")
                rec["obs"]["krisc"].append(e2)
                rec["has_photophysics"] = True
        elif metric in EL_PEAK_METRICS and unit == "nm" and val is not None and 350 <= val <= 900:
            arch = classify_device_arch(cond, locator, metric)
            e2 = dict(entry, arch=arch)
            rec["obs"]["el_peak"].append(e2)
            rec["has_any_device"] = True
            if arch == "sensitized_oled":
                rec["has_sensitized_oled"] = True
            else:
                rec["has_direct_oled"] = True
        elif metric in FWHM_EL_METRICS and unit == "nm" and val is not None and 5 <= val <= 200:
            arch = classify_device_arch(cond, locator, metric)
            e2 = dict(entry, arch=arch)
            rec["obs"]["fwhm_el"].append(e2)
            rec["has_any_device"] = True
            if arch == "sensitized_oled":
                rec["has_sensitized_oled"] = True
            else:
                rec["has_direct_oled"] = True
        elif metric in EQE_MAX_METRICS and unit == "%" and val is not None and 0.1 <= val <= 60.0:
            if review and "luminance <1" in review:
                continue
            arch = classify_device_arch(cond, locator, metric)
            e2 = dict(entry, arch=arch)
            rec["obs"]["eqe_max"].append(e2)
            rec["has_any_device"] = True
            if arch == "sensitized_oled":
                rec["has_sensitized_oled"] = True
            else:
                rec["has_direct_oled"] = True
        elif metric and metric.startswith("LT") and val is not None:
            lth = normalize_lt_hours(val, unit)
            if lth is not None:
                arch = classify_device_arch(cond, locator, metric)
                e2 = dict(entry, val=lth, unit="h", arch=arch)
                rec["obs"]["lt"].append(e2)
                rec["lt_records"].append(e2)
                rec["has_lt"] = True
                rec["has_any_device"] = True
                if arch == "sensitized_oled":
                    rec["has_sensitized_oled"] = True
                else:
                    rec["has_direct_oled"] = True
        elif kind in DEVICE_KINDS:
            # Other device metrics (CIE, EQE@1000, etc.)
            arch = classify_device_arch(cond, locator, metric)
            rec["has_any_device"] = True
            if arch == "sensitized_oled":
                rec["has_sensitized_oled"] = True
            else:
                rec["has_direct_oled"] = True

    conn.close()
    meta = {
        "total_papers_in_corpus": total_papers_corpus,
        "total_paper_linked_molecules": total_paper_linked_mols,
        "total_linked_papers": total_linked_papers,
        "status_breakdown": status_breakdown,
        "rdkit_valid_non_conflict_molecules": len(molecules),
    }
    return molecules, meta


def pick_best_obs(obs_list, prefer_medium=None, prefer_arch=None, prefer_page=True):
    """Pick the highest-quality representative observation for a molecule under a given condition."""
    if not obs_list:
        return None
    candidates = obs_list
    if prefer_medium is not None:
        m_sub = [o for o in candidates if o["medium"] == prefer_medium]
        if not m_sub:
            return None
        candidates = m_sub
    if prefer_arch is not None:
        a_sub = [o for o in candidates if o.get("arch") == prefer_arch]
        if not a_sub:
            return None
        candidates = a_sub

    # Prefer curated wiki/experiment over compilation, and prefer records with page_anchor
    def score(o):
        s = 0
        if o["kind"].startswith("wiki_"):
            s += 4
        elif o["kind"] == "experiment":
            s += 3
        elif o["kind"] == "compilation":
            s += 1
        if prefer_page and o["page_anchor"]:
            s += 2
        if o["paper"]:
            s += 1
        return s

    # Take median value among top-tier records if multiple, returning the record closest to median
    best_s = max(score(o) for o in candidates)
    top = [o for o in candidates if score(o) == best_s]
    if len(top) == 1:
        return top[0]
    med_v = statistics.median(o["val"] for o in top)
    top.sort(key=lambda o: abs(o["val"] - med_v))
    return top[0]


def compare_pair_props(mA, mB):
    """Compute condition-compatible property deltas (B - A, or B / A for k_RISC)."""
    deltas = {}
    evidence = {}

    # 1. Solution PL peak & FWHM (require matching solvent medium!)
    for prop, out_key in [("pl_peak", "d_pl_peak_nm"), ("fwhm_pl", "d_fwhm_pl_nm")]:
        for med in ("solution_toluene", "solution_dcm", "solution_other", "doped_film_or_device"):
            oA = pick_best_obs(mA["obs"][prop], prefer_medium=med)
            oB = pick_best_obs(mB["obs"][prop], prefer_medium=med)
            if oA and oB:
                deltas[out_key] = round(oB["val"] - oA["val"], 2)
                evidence[out_key] = {
                    "medium": med,
                    "A_val": oA["val"], "A_paper": oA["paper"], "A_page": oA["page_anchor"], "A_cond": oA["conditions"][:100],
                    "B_val": oB["val"], "B_paper": oB["paper"], "B_page": oB["page_anchor"], "B_cond": oB["conditions"][:100],
                }
                break

    # 2. Device EL peak, FWHM_EL, EQE_max (require matching device arch if possible)
    for prop, out_key in [("el_peak", "d_el_peak_nm"), ("fwhm_el", "d_fwhm_el_nm"), ("eqe_max", "d_eqe_max_pp")]:
        for arch in ("direct_oled", "sensitized_oled"):
            oA = pick_best_obs(mA["obs"][prop], prefer_arch=arch)
            oB = pick_best_obs(mB["obs"][prop], prefer_arch=arch)
            if oA and oB:
                deltas[out_key] = round(oB["val"] - oA["val"], 2)
                evidence[out_key] = {
                    "arch": arch,
                    "A_val": oA["val"], "A_paper": oA["paper"], "A_page": oA["page_anchor"], "A_cond": oA["conditions"][:100],
                    "B_val": oB["val"], "B_paper": oB["paper"], "B_page": oB["page_anchor"], "B_cond": oB["conditions"][:100],
                }
                break

    # 3. ΔE_ST (experimental, compatible medium or general experimental)
    oA = oB = None
    used_med = None
    for med in ("solution_toluene", "doped_film_or_device", "solution_other", None):
        oA = pick_best_obs(mA["obs"]["dest"], prefer_medium=med)
        oB = pick_best_obs(mB["obs"]["dest"], prefer_medium=med)
        if oA and oB:
            used_med = med or "experimental_general"
            break
    if oA and oB:
        deltas["d_dest_ev"] = round(oB["val"] - oA["val"], 4)
        evidence["d_dest_ev"] = {
            "medium": used_med,
            "A_val": oA["val"], "A_paper": oA["paper"], "A_page": oA["page_anchor"], "A_cond": oA["conditions"][:100],
            "B_val": oB["val"], "B_paper": oB["paper"], "B_page": oB["page_anchor"], "B_cond": oB["conditions"][:100],
        }

    # 4. k_RISC fold-change (B / A)
    oA = oB = None
    used_med = None
    for med in ("doped_film_or_device", "solution_toluene", None):
        oA = pick_best_obs(mA["obs"]["krisc"], prefer_medium=med)
        oB = pick_best_obs(mB["obs"]["krisc"], prefer_medium=med)
        if oA and oB and oA["val"] > 0 and oB["val"] > 0:
            used_med = med or "experimental_general"
            break
    if oA and oB:
        deltas["krisc_fold"] = round(oB["val"] / oA["val"], 3)
        evidence["krisc_fold"] = {
            "medium": used_med,
            "A_val": oA["val"], "A_paper": oA["paper"], "A_page": oA["page_anchor"], "A_cond": oA["conditions"][:100],
            "B_val": oB["val"], "B_paper": oB["paper"], "B_page": oB["page_anchor"], "B_cond": oB["conditions"][:100],
        }

    return deltas, evidence


def remove_dummy_to_h(core_smi: str):
    """Replace [*:1] in a single-cut core SMILES with H and return flat canonical SMILES."""
    m = Chem.MolFromSmiles(core_smi)
    if m is None:
        return None
    rw = Chem.RWMol(m)
    dummies = [a.GetIdx() for a in rw.GetAtoms() if a.GetAtomicNum() == 0]
    if len(dummies) != 1:
        return None
    rw.RemoveAtom(dummies[0])
    try:
        Chem.SanitizeMol(rw)
        return Chem.MolToSmiles(rw, isomericSmiles=False)
    except Exception:
        return None


def mine_mmps(molecules):
    """
    Mine MMPs via:
      1. RDKit rdMMPA.FragmentMol (maxCuts=1): R1 -> R2 and H -> R
      2. Symmetric multi-site peripheral substitution: n×(H -> R) for t-Bu, Me, F, CN, OMe, CF3, Ph, Cz, Mes
      3. Heteroatom core swaps: O <-> S <-> Se, and B1N2 (N-R) <-> B1N1O1/B1N1S1/B1N1Se1
    """
    # Index flat_smiles -> list of molecule IDs (deduplicate stereoisomers/identical graphs by keeping the richest-data rep)
    flat_to_ids = defaultdict(list)
    for mid, rec in molecules.items():
        # Focus on molecules with at least 1 quantitative target property
        if any(rec["obs"][k] for k in ("pl_peak", "fwhm_pl", "el_peak", "fwhm_el", "dest", "eqe_max", "krisc")):
            flat_to_ids[rec["flat_smiles"]].append(mid)

    # Pick richest representative per unique 2D graph (avoiding duplicate graph self-pairs)
    rep_ids = {}
    for fsmi, mids in flat_to_ids.items():
        mids.sort(key=lambda i: (sum(len(v) for v in molecules[i]["obs"].values()), len(molecules[i]["papers"])), reverse=True)
        rep_ids[fsmi] = mids[0]

    active_ids = list(rep_ids.values())
    print(f"[MMP] Active unique-2D-graph molecules with quantitative data: {len(active_ids)}")

    # Store pairs keyed by (transform_key, id_A, id_B)
    transform_pairs = defaultdict(dict)

    # --- Engine 1: rdMMPA.FragmentMol (maxCuts=1) ---
    core_to_entries = defaultdict(list)  # core_smi -> [(mid, side_label, side_heavy)]
    for mid in active_ids:
        rec = molecules[mid]
        mol = rec["mol_obj"]
        if rec["heavy_atoms"] > 180:
            continue
        try:
            frags = rdMMPA.FragmentMol(mol, maxCuts=1, resultsAsMols=False)
        except Exception:
            continue
        seen_cuts = set()
        for core, chains in frags:
            # For maxCuts=1, rdMMPA returns ("", "frag1[*:1].frag2[*:1]")
            if not core and chains and "." in chains:
                parts = chains.split(".")
                if len(parts) != 2:
                    continue
            elif core and chains and "." not in core and "." not in chains:
                parts = [core, chains]
            else:
                continue
            # Identify which is the larger core and which is the smaller substituent
            for c_smi, s_smi in [(parts[0], parts[1]), (parts[1], parts[0])]:
                if "." in c_smi or "." in s_smi:
                    continue
                if (c_smi, s_smi) in seen_cuts:
                    continue
                seen_cuts.add((c_smi, s_smi))
                cm = Chem.MolFromSmiles(c_smi)
                sm = Chem.MolFromSmiles(s_smi)
                if cm is None or sm is None:
                    continue
                c_ha = cm.GetNumHeavyAtoms() - 1  # exclude dummy
                s_ha = sm.GetNumHeavyAtoms() - 1
                if c_ha >= 14 and 1 <= s_ha <= 25 and s_ha <= 0.45 * c_ha:
                    # Normalize dummy atom map numbers
                    for a in cm.GetAtoms():
                        if a.GetAtomicNum() == 0:
                            a.SetAtomMapNum(0)
                            a.SetIsotope(0)
                    c_norm = Chem.MolToSmiles(cm, isomericSmiles=False)
                    s_lbl = label_fragment(s_smi)
                    core_to_entries[c_norm].append((mid, s_lbl, s_ha))

    # Build R1 -> R2 and H -> R pairs from core_to_entries
    for c_norm, entries in core_to_entries.items():
        # Deduplicate per molecule+label
        uniq = {}
        for mid, s_lbl, s_ha in entries:
            uniq[(mid, s_lbl)] = s_ha
        items = [(mid, s_lbl, s_ha) for (mid, s_lbl), s_ha in uniq.items()]

        # Check if unsubstituted H-analog exists in rep_ids
        h_fsmi = remove_dummy_to_h(c_norm)
        if h_fsmi and h_fsmi in rep_ids:
            h_mid = rep_ids[h_fsmi]
            for mid, s_lbl, s_ha in items:
                if mid == h_mid:
                    continue
                tkey = f"H -> {s_lbl}"
                transform_pairs[tkey][(h_mid, mid)] = ("rdMMPA_1cut_H", c_norm)

        # R1 -> R2 pairs (canonical direction: smaller heavy_atoms -> larger, or lexicographical)
        if len(items) > 1 and len(items) <= 60:
            for i in range(len(items)):
                for j in range(i + 1, len(items)):
                    m1, l1, ha1 = items[i]
                    m2, l2, ha2 = items[j]
                    if m1 == m2 or l1 == l2:
                        continue
                    # Orient canonically: smaller substituent -> larger substituent
                    if (ha1, l1) < (ha2, l2):
                        a_id, b_id, la, lb = m1, m2, l1, l2
                    else:
                        a_id, b_id, la, lb = m2, m1, l2, l1
                    tkey = f"{la} -> {lb}"
                    transform_pairs[tkey][(a_id, b_id)] = ("rdMMPA_1cut", c_norm)

    # --- Engine 2: Multi-site symmetric peripheral substitution (2×/4× H -> R) ---
    # Strip all terminal occurrences of common MR-TADF peripheral groups
    PERIPH_SMARTS = [
        ("t-Bu", "[c,n][C;D4]([CH3])([CH3])[CH3]"),
        ("Me", "[c,n][CH3;D1]"),
        ("F", "[c][F;D1]"),
        ("CN", "[c][C;D2]#[N;D1]"),
        ("OMe", "[c][O;D2][CH3;D1]"),
        ("CF3", "[c][C;D4]([F])([F])[F]"),
    ]
    for grp_name, sma in PERIPH_SMARTS:
        pat = Chem.MolFromSmarts(sma)
        for mid in active_ids:
            mol = molecules[mid]["mol_obj"]
            matches = mol.GetSubstructMatches(pat)
            if len(matches) < 2:
                continue
            # Remove all matched substituent atoms (keeping atom 0 which is the ring c/n)
            to_remove = set()
            for match in matches:
                for idx in match[1:]:
                    to_remove.add(idx)
            rw = Chem.RWMol(mol)
            for idx in sorted(to_remove, reverse=True):
                rw.RemoveAtom(idx)
            try:
                Chem.SanitizeMol(rw)
                stripped_fsmi = Chem.MolToSmiles(rw, isomericSmiles=False)
            except Exception:
                continue
            if stripped_fsmi in rep_ids:
                base_id = rep_ids[stripped_fsmi]
                if base_id != mid:
                    n_sites = len(matches)
                    tkey = f"{n_sites}x(H -> {grp_name})"
                    transform_pairs[tkey][(base_id, mid)] = ("multi_site_periph", stripped_fsmi)

    # --- Engine 3: Explicit Heteroatom Core Swaps (O <-> S <-> Se, and B1N2 <-> B1N1X1) ---
    # 3a. Chalcogen ring swaps: replace all ring O/S/Se with [*] (and also 1-by-1)
    chalc_skeleton = defaultdict(list)  # skel_smi -> [(mid, tuple_of_chalcogens)]
    for mid in active_ids:
        mol = molecules[mid]["mol_obj"]
        ring_chalcs = [
            a.GetIdx() for a in mol.GetAtoms()
            if a.IsInRing() and a.GetSymbol() in ("O", "S", "Se") and a.GetDegree() == 2
        ]
        if not ring_chalcs:
            continue
        # Replace all ring chalcogens simultaneously
        rw = Chem.RWMol(mol)
        syms = []
        for idx in ring_chalcs:
            syms.append(rw.GetAtomWithIdx(idx).GetSymbol())
            rw.GetAtomWithIdx(idx).SetAtomicNum(0)
            rw.GetAtomWithIdx(idx).SetIsAromatic(False)
        try:
            skel = Chem.MolToSmiles(rw, isomericSmiles=False)
            sym_sig = "+".join(sorted(syms))
            chalc_skeleton[skel].append((mid, sym_sig, len(syms)))
        except Exception:
            pass

    chalc_order = {"O": 1, "S": 2, "Se": 3}
    for skel, items in chalc_skeleton.items():
        if len(items) < 2:
            continue
        for i in range(len(items)):
            for j in range(i + 1, len(items)):
                m1, s1, n1 = items[i]
                m2, s2, n2 = items[j]
                if m1 == m2 or s1 == s2:
                    continue
                # Order O -> S -> Se
                w1 = sum(chalc_order.get(x, 9) for x in s1.split("+"))
                w2 = sum(chalc_order.get(x, 9) for x in s2.split("+"))
                if (w1, s1) < (w2, s2):
                    a_id, b_id, sa, sb = m1, m2, s1, s2
                else:
                    a_id, b_id, sa, sb = m2, m1, s2, s1
                tkey = f"Core({sa} -> {sb})"
                transform_pairs[tkey][(a_id, b_id)] = ("heteroatom_core_swap", skel)

    # 3b. B1N2 (bridging N-Ar/N-R) <-> B1N1O1 / B1N1S1 / B1N1Se1
    # Replace one 6-ring bridging N(+its exocyclic substituent) OR one 6-ring O/S/Se with [*]
    bridge_skeleton = defaultdict(list)  # skel_smi -> [(mid, bridge_label)]
    for mid in active_ids:
        mol = molecules[mid]["mol_obj"]
        if not mol.HasSubstructMatch(SMARTS_RING_B):
            continue
        ri = mol.GetRingInfo()
        # Find atoms in 6-membered rings containing B
        b_ring_atoms = set()
        for r in ri.AtomRings():
            if len(r) == 6 and any(mol.GetAtomWithIdx(idx).GetSymbol() == "B" for idx in r):
                b_ring_atoms.update(r)
        for idx in b_ring_atoms:
            a = mol.GetAtomWithIdx(idx)
            sym = a.GetSymbol()
            if sym in ("O", "S", "Se") and a.GetDegree() == 2:
                rw = Chem.RWMol(mol)
                rw.GetAtomWithIdx(idx).SetAtomicNum(0)
                rw.GetAtomWithIdx(idx).SetIsAromatic(False)
                try:
                    skel = Chem.MolToSmiles(rw, isomericSmiles=False)
                    bridge_skeleton[skel].append((mid, f"B-ring-{sym}"))
                except Exception:
                    pass
            elif sym == "N" and a.GetDegree() == 3:
                # Check if N has 1 exocyclic neighbor (not in any ring with N)
                exo_nbs = [nb.GetIdx() for nb in a.GetNeighbors() if not mol.GetBondBetweenAtoms(idx, nb.GetIdx()).IsInRing()]
                if len(exo_nbs) == 1:
                    exo_idx = exo_nbs[0]
                    # Cut the N-exo bond and keep the core containing B
                    b_bond = mol.GetBondBetweenAtoms(idx, exo_idx)
                    try:
                        frag_mol = Chem.FragmentOnBonds(mol, [b_bond.GetIdx()], addDummies=False)
                        frags = Chem.GetMolFrags(frag_mol, asMols=True, sanitizeFrags=False)
                        if len(frags) == 2:
                            # Identify core fragment (contains B) and exo substituent
                            c_frag, s_frag = (frags[0], frags[1]) if any(x.GetSymbol() == "B" for x in frags[0].GetAtoms()) else (frags[1], frags[0])
                            if s_frag.GetNumHeavyAtoms() <= 18:
                                # In c_frag, find the N atom with degree 2 (which was our bridging N)
                                rw = Chem.RWMol(c_frag)
                                target_n = [x.GetIdx() for x in rw.GetAtoms() if x.GetSymbol() == "N" and x.GetDegree() == 2 and x.IsInRing()]
                                if len(target_n) == 1:
                                    rw.GetAtomWithIdx(target_n[0]).SetAtomicNum(0)
                                    rw.GetAtomWithIdx(target_n[0]).SetIsAromatic(False)
                                    skel = Chem.MolToSmiles(rw, isomericSmiles=False)
                                    s_lbl = Chem.MolToSmiles(s_frag, isomericSmiles=False)
                                    if s_lbl == "c1ccccc1":
                                        s_lbl = "Ph"
                                    elif s_lbl == "C":
                                        s_lbl = "Me"
                                    elif s_lbl == "CC(C)(C)c1ccccc1":
                                        s_lbl = "tBuPh"
                                    bridge_skeleton[skel].append((mid, f"B-ring-N({s_lbl})"))
                    except Exception:
                        pass

    for skel, items in bridge_skeleton.items():
        if len(items) < 2:
            continue
        for i in range(len(items)):
            for j in range(i + 1, len(items)):
                m1, l1 = items[i]
                m2, l2 = items[j]
                if m1 == m2 or l1 == l2:
                    continue
                # Only keep N <-> chalcogen bridge swaps here (chalcogen <-> chalcogen handled in 3a)
                is_n1 = l1.startswith("B-ring-N")
                is_n2 = l2.startswith("B-ring-N")
                if is_n1 == is_n2:
                    continue
                # Orient N(R) -> O/S/Se
                if is_n1:
                    a_id, b_id, la, lb = m1, m2, l1, l2
                else:
                    a_id, b_id, la, lb = m2, m1, l2, l1
                tkey = f"CoreBridge({la} -> {lb})"
                transform_pairs[tkey][(a_id, b_id)] = ("b_bridge_swap", skel)

    # --- Evaluate property deltas & statistics per transformation ---
    all_pair_records = []
    transform_summaries = []

    PROP_KEYS = ["d_pl_peak_nm", "d_el_peak_nm", "d_fwhm_pl_nm", "d_fwhm_el_nm", "d_dest_ev", "d_eqe_max_pp", "krisc_fold"]

    for tkey, pair_dict in transform_pairs.items():
        evaluated = []
        for (a_id, b_id), (engine, core_sig) in pair_dict.items():
            mA = molecules[a_id]
            mB = molecules[b_id]
            deltas, ev = compare_pair_props(mA, mB)
            if not deltas:
                continue
            pA = set(mA["papers"])
            pB = set(mB["papers"])
            is_cross_paper = len(pA & pB) == 0
            evaluated.append({
                "transform": tkey,
                "engine": engine,
                "is_cross_paper": is_cross_paper,
                "shared_papers": sorted(pA & pB),
                "mol_A": {
                    "id": mA["id"], "name": mA["name"], "smiles": mA["smiles"],
                    "core_family": mA["core_family"], "papers": mA["papers"][:5],
                },
                "mol_B": {
                    "id": mB["id"], "name": mB["name"], "smiles": mB["smiles"],
                    "core_family": mB["core_family"], "papers": mB["papers"][:5],
                },
                "deltas": deltas,
                "evidence": ev,
            })

        if len(evaluated) < 3:
            continue

        n_total = len(evaluated)
        n_cross = sum(1 for p in evaluated if p["is_cross_paper"])

        stats = {}
        for pk in PROP_KEYS:
            vals = [p["deltas"][pk] for p in evaluated if pk in p["deltas"]]
            if len(vals) >= 3:
                if pk == "krisc_fold":
                    pos_pct = round(100.0 * sum(1 for v in vals if v > 1.0) / len(vals), 1)
                else:
                    pos_pct = round(100.0 * sum(1 for v in vals if v > 0.0) / len(vals), 1)
                stats[pk] = {
                    "n": len(vals),
                    "n_cross_paper": sum(1 for p in evaluated if pk in p["deltas"] and p["is_cross_paper"]),
                    "median": round(statistics.median(vals), 3),
                    "mean": round(statistics.mean(vals), 3),
                    "min": round(min(vals), 3),
                    "max": round(max(vals), 3),
                    "pct_positive": pos_pct,
                }

        if not stats:
            continue

        # Identify counter-intuitive exception pairs (moving strongly OPPOSITE to corpus median!)
        exceptions = []
        for pk, threshold in [
            ("d_pl_peak_nm", 8.0),
            ("d_fwhm_pl_nm", 4.0),
            ("d_el_peak_nm", 8.0),
            ("d_fwhm_el_nm", 4.0),
            ("d_dest_ev", 0.03),
            ("d_eqe_max_pp", 4.0),
        ]:
            if pk not in stats or stats[pk]["n"] < 4:
                continue
            med = stats[pk]["median"]
            if abs(med) < threshold * 0.4:
                continue
            # Look for pairs with opposite sign and meaningful magnitude
            for p in evaluated:
                if pk not in p["deltas"]:
                    continue
                v = p["deltas"][pk]
                if (med > 0 and v <= -threshold) or (med < 0 and v >= threshold):
                    exceptions.append({
                        "property": pk,
                        "corpus_median": med,
                        "pair_delta": v,
                        "transform": tkey,
                        "is_cross_paper": p["is_cross_paper"],
                        "mol_A": p["mol_A"],
                        "mol_B": p["mol_B"],
                        "evidence": p["evidence"][pk],
                    })

        # Sort exceptions by magnitude opposite to median (prioritizing cross-paper)
        exceptions.sort(key=lambda x: (x["is_cross_paper"], abs(x["pair_delta"] - x["corpus_median"])), reverse=True)

        # Pick top cross-paper exemplar pairs for this transformation
        cross_exemplars = [p for p in evaluated if p["is_cross_paper"]]
        cross_exemplars.sort(key=lambda p: len(p["deltas"]), reverse=True)

        transform_summaries.append({
            "transform": tkey,
            "engines": sorted({p["engine"] for p in evaluated}),
            "n_pairs": n_total,
            "n_cross_paper_pairs": n_cross,
            "stats": stats,
            "top_cross_paper_pairs": cross_exemplars[:5],
            "exception_pairs": exceptions[:5],
        })
        all_pair_records.extend(evaluated)

    # Sort transformations by n_cross_paper_pairs then n_pairs
    transform_summaries.sort(key=lambda x: (x["n_cross_paper_pairs"], x["n_pairs"]), reverse=True)

    # Global top counter-intuitive exception pairs across all frequent transformations
    global_exceptions = []
    for ts in transform_summaries:
        global_exceptions.extend(ts["exception_pairs"])
    global_exceptions.sort(key=lambda x: (x["is_cross_paper"], abs(x["pair_delta"] - x["corpus_median"])), reverse=True)

    # Deduplicate global exceptions by (mol_A.id, mol_B.id, property)
    dedup_exc = []
    seen_exc = set()
    for ex in global_exceptions:
        k = (ex["mol_A"]["id"], ex["mol_B"]["id"], ex["property"])
        if k not in seen_exc:
            seen_exc.add(k)
            dedup_exc.append(ex)

    return {
        "n_active_unique_2d_molecules": len(active_ids),
        "n_frequent_transformations": len(transform_summaries),
        "total_evaluated_pairs": len(all_pair_records),
        "total_cross_paper_pairs": sum(1 for p in all_pair_records if p["is_cross_paper"]),
        "transformations": transform_summaries[:60],
        "top_counterintuitive_exceptions": dedup_exc[:25],
    }


def build_whitespace_matrix(molecules):
    """
    Build Core Scaffold Family x Emission Band x Device/Lifetime Coverage matrix.
    Excludes non-MR hosts/sensitizers (classification == 'broader_tadf_or_oled' with Other/Metal-MR non-metal)
    from the MR-TADF matrix while reporting the full 1,088 breakdown transparently.
    """
    # Separate MR-classified (980) vs broader_tadf_or_oled (108)
    mr_mols = {}
    broader_non_mr = []
    for mid, rec in molecules.items():
        if rec["classification"] == "broader_tadf_or_oled" and rec["core_family"] == "Other / Metal-MR":
            # Check if it actually has a metal (metal-MR) vs conventional D-A TADF host/sensitizer
            atoms = {a.GetSymbol() for a in rec["mol_obj"].GetAtoms()}
            if not (atoms & METALS):
                broader_non_mr.append(mid)
                continue
        mr_mols[mid] = rec

    cells = {}
    unbanded_counts = Counter()

    for fam in CORE_FAMILIES:
        for band in EMISSION_BANDS:
            cells[(fam, band)] = []

    for mid, rec in mr_mols.items():
        # Determine emission wavelength: prefer experimental EL peak, else experimental PL peak (toluene first)
        el_o = pick_best_obs(rec["obs"]["el_peak"])
        pl_o = pick_best_obs(rec["obs"]["pl_peak"], prefer_medium="solution_toluene") or pick_best_obs(rec["obs"]["pl_peak"])
        wl = el_o["val"] if el_o else (pl_o["val"] if pl_o else None)
        wl_src = "EL" if el_o else ("PL" if pl_o else None)
        band = emission_band(wl)
        if band is None:
            unbanded_counts[rec["core_family"]] += 1
            continue
        cells[(rec["core_family"], band)].append((rec, wl, wl_src))

    matrix_rows = []
    whitespace_candidates = []

    for fam in CORE_FAMILIES:
        for band in EMISSION_BANDS:
            items = cells[(fam, band)]
            n_mols = len(items)
            papers_set = set()
            n_photophys_only = 0
            n_direct = 0
            n_sens = 0
            n_any_dev = 0
            n_lt = 0

            fwhm_pl_vals = []
            fwhm_el_vals = []
            eqe_vals = []
            dest_vals = []
            krisc_vals = []
            exemplars = []

            for rec, wl, wl_src in items:
                papers_set.update(rec["papers"])
                if rec["has_any_device"]:
                    n_any_dev += 1
                elif rec["has_photophysics"]:
                    n_photophys_only += 1
                if rec["has_direct_oled"]:
                    n_direct += 1
                if rec["has_sensitized_oled"]:
                    n_sens += 1
                if rec["has_lt"]:
                    n_lt += 1

                fp = pick_best_obs(rec["obs"]["fwhm_pl"], prefer_medium="solution_toluene") or pick_best_obs(rec["obs"]["fwhm_pl"])
                fe = pick_best_obs(rec["obs"]["fwhm_el"])
                eq = pick_best_obs(rec["obs"]["eqe_max"])
                de = pick_best_obs(rec["obs"]["dest"])
                kr = pick_best_obs(rec["obs"]["krisc"])
                if fp:
                    fwhm_pl_vals.append(fp["val"])
                if fe:
                    fwhm_el_vals.append(fe["val"])
                if eq:
                    eqe_vals.append(eq["val"])
                if de:
                    dest_vals.append(de["val"])
                if kr:
                    krisc_vals.append(kr["val"])

                best_ev = eq or fe or fp
                exemplars.append({
                    "id": rec["id"],
                    "name": rec["name"],
                    "smiles": rec["smiles"],
                    "wl_nm": wl,
                    "wl_src": wl_src,
                    "fwhm_pl_nm": fp["val"] if fp else None,
                    "fwhm_el_nm": fe["val"] if fe else None,
                    "eqe_max_pct": eq["val"] if eq else None,
                    "has_sensitized": rec["has_sensitized_oled"],
                    "has_lt": rec["has_lt"],
                    "paper": best_ev["paper"] if best_ev else (rec["papers"][0] if rec["papers"] else None),
                    "page_anchor": best_ev["page_anchor"] if best_ev else None,
                })

            # Sort exemplars: narrowest FWHM & highest EQE
            exemplars.sort(key=lambda x: (
                -(x["eqe_max_pct"] or 0.0),
                (x["fwhm_pl_nm"] or x["fwhm_el_nm"] or 999.0),
            ))

            cell_summary = {
                "core_family": fam,
                "emission_band": band,
                "n_molecules": n_mols,
                "n_papers": len(papers_set),
                "n_photophysics_only": n_photophys_only,
                "n_direct_oled": n_direct,
                "n_sensitized_oled": n_sens,
                "n_any_device": n_any_dev,
                "n_lt_reported": n_lt,
                "n_lt_missing": n_mols - n_lt,
                "median_fwhm_pl_nm": round(statistics.median(fwhm_pl_vals), 1) if fwhm_pl_vals else None,
                "median_fwhm_el_nm": round(statistics.median(fwhm_el_vals), 1) if fwhm_el_vals else None,
                "median_eqe_max_pct": round(statistics.median(eqe_vals), 1) if eqe_vals else None,
                "max_eqe_pct": round(max(eqe_vals), 1) if eqe_vals else None,
                "median_dest_ev": round(statistics.median(dest_vals), 3) if dest_vals else None,
                "median_krisc_s1": round(statistics.median(krisc_vals), 1) if krisc_vals else None,
                "exemplars": exemplars[:5],
            }
            matrix_rows.append(cell_summary)

            # White-Space candidacy: proven chemical/photophysical presence (n_mols >= 3)
            # AND severe gap in operational lifetime LT (== 0, or <= 1 with n_mols >= 15) OR sensitized/HF OLEDs (<= 2)
            # Exclude broad non-MR-like cells with median FWHM > 80 nm and n_mols < 5
            med_fwhm = cell_summary["median_fwhm_pl_nm"] or cell_summary["median_fwhm_el_nm"] or 45.0
            if n_mols >= 3 and not (med_fwhm > 80.0 and n_mols < 5) and (n_lt == 0 or n_sens <= 2 or (n_lt <= 1 and n_mols >= 15)):
                # Score white-space potential:
                # Higher score for more molecules with narrow FWHM / high EQE yet 0-1 LT and/or 0-2 sensitized OLEDs
                narrow_bonus = max(0.0, (45.0 - med_fwhm) / 10.0)
                lt_gap_bonus = 3.0 if n_lt == 0 else (2.0 if n_lt <= 1 else 0.0)
                sens_gap_bonus = 2.5 if n_sens == 0 else (1.5 if n_sens <= 2 else 0.0)
                photophys_ratio = n_photophys_only / max(1, n_mols)
                ws_score = round(math.log1p(n_mols) * (1.0 + narrow_bonus * 0.5) + lt_gap_bonus + sens_gap_bonus + photophys_ratio * 2.0, 2)
                gaps = []
                if n_lt == 0:
                    gaps.append("0 operational lifetime (LT) measurements")
                elif n_lt <= 2:
                    gaps.append(f"only {n_lt} operational lifetime (LT) measurement(s)")
                if n_sens == 0:
                    gaps.append("0 sensitized/HF OLEDs")
                elif n_sens <= 2:
                    gaps.append(f"only {n_sens} sensitized/HF OLED(s)")
                if photophys_ratio >= 0.5:
                    gaps.append(f"{n_photophys_only}/{n_mols} ({round(100*photophys_ratio)}%) photophysics-only (untested in OLEDs)")

                whitespace_candidates.append({
                    "whitespace_score": ws_score,
                    "core_family": fam,
                    "emission_band": band,
                    "gaps": gaps,
                    "n_molecules": n_mols,
                    "n_papers": len(papers_set),
                    "n_photophysics_only": n_photophys_only,
                    "n_direct_oled": n_direct,
                    "n_sensitized_oled": n_sens,
                    "n_lt_reported": n_lt,
                    "median_fwhm_pl_nm": cell_summary["median_fwhm_pl_nm"],
                    "median_fwhm_el_nm": cell_summary["median_fwhm_el_nm"],
                    "median_eqe_max_pct": cell_summary["median_eqe_max_pct"],
                    "max_eqe_pct": cell_summary["max_eqe_pct"],
                    "median_krisc_s1": cell_summary["median_krisc_s1"],
                    "top_exemplars": exemplars[:3],
                })

    whitespace_candidates.sort(key=lambda x: x["whitespace_score"], reverse=True)

    fam_totals = Counter(rec["core_family"] for rec in mr_mols.values())
    return {
        "scope_note": (
            f"Classified {len(mr_mols)} paper-linked RDKit-valid MR-TADF molecules "
            f"(excluded {len(broader_non_mr)} non-metal conventional D-A TADF/host molecules in broader_tadf_or_oled "
            f"and 9 conflict-flagged molecules)."
        ),
        "n_mr_molecules_classified": len(mr_mols),
        "n_excluded_broader_non_mr": len(broader_non_mr),
        "core_family_totals": dict(fam_totals),
        "unbanded_no_pl_or_el_wavelength": dict(unbanded_counts),
        "matrix": matrix_rows,
        "top_whitespace_cells": whitespace_candidates[:10],
    }


def main():
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    molecules, meta = load_database()
    print(f"[DB] Loaded {len(molecules)} RDKit-valid paper-linked molecules.")

    mmp_results = mine_mmps(molecules)
    print(
        f"[MMP] Found {mmp_results['n_frequent_transformations']} frequent transformations, "
        f"{mmp_results['total_evaluated_pairs']} total pairs "
        f"({mmp_results['total_cross_paper_pairs']} cross-paper pairs)."
    )

    ws_results = build_whitespace_matrix(molecules)
    print(
        f"[WS] Built {len(ws_results['matrix'])} matrix cells; "
        f"extracted {len(ws_results['top_whitespace_cells'])} top white-space cells."
    )

    output = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "database_source": DB_PATH,
        "corpus_metadata": meta,
        "mmp_discovery": mmp_results,
        "whitespace_matrix": ws_results,
    }

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"[DONE] Wrote {OUT_PATH} ({os.path.getsize(OUT_PATH):,} bytes)")


if __name__ == "__main__":
    main()
