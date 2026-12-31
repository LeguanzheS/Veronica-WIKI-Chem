#!/usr/bin/env python3
r"""
Mine condition-aligned Pareto scaling-law breakers (anomalous high-performing outliers)
and cross-paper conflicts/rank-reversals from the frozen MR-TADF databases.

STRICTLY READ-ONLY on all databases and source files under `<WIKI_ROOT>/data/`.
Outputs: `<WIKI_ROOT>/discovery_pilot_20261230/pareto_outliers_and_conflicts.json`
"""

from __future__ import annotations

import collections
import datetime
import json
import math
import os
import re
import sqlite3
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = Path(os.environ.get("CHEM_WIKI_ROOT", str(SCRIPT_DIR.parent)))
DESK8_DB = str(REPO_ROOT / "data" / "research-lab" / "desk8.sqlite3")
MOLECULES_DB = str(REPO_ROOT / "data" / "molecules.sqlite3")
OUT_JSON = str(SCRIPT_DIR / "pareto_outliers_and_conflicts.json")

EXCLUDED_ENTITY_STATUSES = {"conflict", "invalid_structure"}

STATE_PRIORITY = {
    "checked": 5,
    "clue": 4,
    "dataset": 3,
    "reference": 2,
    "candidate": 1,
    "unlocated": 0,
    "missing": -1,
}

LINK_ROLE_PRIORITY = {
    "wiki": 5,
    "dataset": 4,
    "cited": 3,
    "secondary": 2,
    "candidate": 1,
    "unverified": 0,
}

SUPERSCRIPT_MAP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "0123456789-+")


def open_ro(path: str) -> sqlite3.Connection:
    uri = "file:" + path.replace("\\", "/") + "?mode=ro"
    conn = sqlite3.connect(uri, uri=True)
    conn.row_factory = sqlite3.Row
    return conn


def safe_json(s: Optional[str]) -> Dict[str, Any]:
    if not s:
        return {}
    try:
        v = json.loads(s)
        return v if isinstance(v, dict) else {}
    except Exception:
        return {}


def parse_sci_number(raw: Optional[str]) -> Optional[float]:
    if raw is None:
        return None
    s = str(raw).strip()
    if not s:
        return None
    # Remove ± uncertainty tail if present
    s = re.split(r"\s*[±]\s*", s)[0].strip()
    # Ignore ranges like "0.30–0.35" or "10-20" (avoid false single-value parse)
    if re.search(r"\d\s*[–—~]\s*\d", s):
        return None
    # Normalize unicode superscripts and multiplication signs
    s_norm = s.translate(SUPERSCRIPT_MAP)
    s_norm = s_norm.replace(",", "").replace("×", "*").replace("x", "*").replace("X", "*").replace("·", "*")
    s_norm = re.sub(r"\s+", "", s_norm)
    # Match a*10^b or a*10b
    m = re.match(r"^([+-]?\d+(?:\.\d+)?)\*10\^?([+-]?\d+)$", s_norm)
    if m:
        return float(m.group(1)) * (10.0 ** int(m.group(2)))
    # Match 10^b or 10b (only when original had superscript or ^)
    if "^" in s or any(ch in s for ch in "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"):
        m = re.match(r"^10\^?([+-]?\d+)$", s_norm)
        if m:
            return 10.0 ** int(m.group(1))
    # Standard float or scientific notation
    m = re.match(r"^([+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)$", s_norm)
    if m:
        return float(m.group(1))
    return None


def parse_unit_multiplier(unit: Optional[str]) -> float:
    if not unit:
        return 1.0
    u = unit.translate(SUPERSCRIPT_MAP).strip()
    u_clean = u.replace("×", "*").replace(" ", "")
    m = re.search(r"1e([+-]?\d+)", u_clean, re.IGNORECASE)
    if m:
        return 10.0 ** int(m.group(1))
    m = re.search(r"10\^?([+-]?\d+)", u_clean)
    if m:
        return 10.0 ** int(m.group(1))
    return 1.0


def normalize_krisc(raw: Optional[str], num: Optional[float], unit: Optional[str]) -> Optional[float]:
    if not unit:
        return None
    u_low = unit.lower()
    if "s" not in u_low or "%" in u_low or "ev" in u_low or "fraction" in u_low:
        return None
    raw_has_exp = False
    if raw:
        rs = str(raw)
        if any(ch in rs for ch in "⁰¹²³⁴⁵⁶⁷⁸⁹") or re.search(r"(?:10\^|×\s*10|[eE][+-]?\d)", rs):
            raw_has_exp = True
    val = parse_sci_number(raw)
    if val is None and num is not None:
        val = float(num)
    if val is None or val <= 0:
        return None
    mult = parse_unit_multiplier(unit)
    # Only multiply by unit scale if raw didn't already include the power of 10
    if mult != 1.0 and not raw_has_exp:
        val = val * mult
    # Sanity check: k_RISC in MR-TADF is between 1e0 and 1e10 s^-1
    if val < 1.0 or val > 1e10:
        return None
    return val


def format_locator(pdf: Optional[str], pg: Optional[int], locator: Optional[str]) -> str:
    parts = []
    if pdf and pg is not None:
        parts.append(f"{pdf}#page={pg}")
    elif pg is not None:
        parts.append(f"#page={pg}")
    elif pdf:
        parts.append(pdf)
    if locator:
        parts.append(locator.strip())
    return " | ".join(parts) if parts else ""


def normalize_recipe_key(conditions: Optional[str]) -> str:
    """
    Normalize a device condition string for strict recipe grouping:
    strip ONLY trailing spectral-capture point annotations (e.g., voltage/current/luminance
    at which the EL spectrum was recorded) while preserving host, sensitizer, concentration,
    device ID (D1/D2/Device A), and architecture (direct/HF/PSF/top-emission/tandem).
    """
    if not conditions:
        return ""
    s = conditions.strip()
    # Strip trailing clauses that only specify where EL spectrum was captured
    patterns = [
        r"[，,;；]\s*(?:EL\s*)?(?:峰位|光谱|谱图|EL\s*谱)?(?:取自|在|于|记录于|测于|测得于|对应)[^，,;；]*(?:V|mA/cm[²2]|cd/m[²2]|nit)[^，,;；]*$",
        r"[，,;；]\s*EL\s*峰位在[^，,;；]*$",
        r"[，,;；]\s*(?:at|@)\s*\d+(?:\.\d+)?\s*(?:V|mA/cm[²2]|cd/m[²2]|nit)\b.*$",
        r"[，,;；]\s*\d+(?:,\d+)*(?:\.\d+)?\s*(?:mA/cm[²2]|cd/m[²2]|V)\s*(?:下)?(?:测得|记录)?$",
    ]
    changed = True
    while changed:
        changed = False
        for pat in patterns:
            ns = re.sub(pat, "", s, flags=re.IGNORECASE).strip()
            if ns != s:
                s = ns
                changed = True
    # Normalize whitespace and punctuation slightly
    s = re.sub(r"\s+", " ", s).strip(" ，,;；")
    return s


def classify_architecture(conditions: str, extra: Dict[str, Any]) -> Dict[str, Any]:
    raw_text = f"{conditions} {extra.get('sensitizer', '')} {extra.get('host', '')}".lower()
    sens_field = (extra.get("sensitizer") or "").strip()

    is_tandem = any(k in raw_text for k in ["tandem", "叠层", "串联", "2-unit", "two-unit", "double-unit"])
    is_top_emission = any(k in raw_text for k in ["top-emission", "top emission", "顶发射", "microcavity", "微腔"])

    is_direct_explicit = any(
        k in raw_text
        for k in [
            "直接发光", "直接器件", "二元直接", "direct", "二元", "binary",
            "无敏化", "无独立敏化", "不含敏化", "without sensitizer", "non-sensitized",
        ]
    )
    # Remove negated sensitizer phrases before checking positive sensitizer keywords
    cleaned_text = re.sub(
        r"(?:无独立敏化剂|无敏化剂|不含敏化剂|无敏化|without\s+sensitizer|non-sensitized)",
        " ",
        raw_text,
    )
    is_sensitized = bool(sens_field) or any(
        k in cleaned_text
        for k in [
            "超荧光", "敏化", "hyperfluorescen", "hf-oled", "hf oled", "tsf", "psf",
            "sensitiz", "assistant dopant", "辅助掺杂", "敏化剂",
            "ir(ppy)", "ir(mphmq)", "ir(mppy)", "pt(on)", "pt-on", "pton", "bd-02",
            "4czipn", "5tbuczbn", "3cz2bn", "dact-ii", "tcztrz", "m4tczphbn",
            "4tczbn-phcn", "4czbn-phcn", "p-tsf", "三元", "ternary",
        ]
    )
    if is_sensitized and not (is_direct_explicit and not sens_field):
        arch = "sensitized"
    elif is_direct_explicit:
        arch = "direct"
    else:
        arch = "direct_or_unspecified"
    return {
        "architecture": arch,
        "is_sensitized": arch == "sensitized",
        "is_tandem": is_tandem,
        "is_top_emission": is_top_emission,
    }


def classify_heavy_atoms(smiles: Optional[str], name: str, paper_slug: str = "") -> Dict[str, Any]:
    """
    Classify whether an emitter contains heavy atoms (Se, Te, S, Ge, Br, I, metals, etc.)
    vs pure light-atom (B, N, O, C, H, F only).
    """
    heavy_metals = ["Ir", "Pt", "Au", "Cu", "Pd", "Ag", "Zn", "Ru", "Os", "Re", "Al", "Ga", "In", "Sn", "Sb", "Bi", "Ge"]
    found_metals: List[str] = []
    found_chalcogens_heavy: List[str] = []  # Se, Te
    has_sulfur = False
    has_si_p_cl_br_i: List[str] = []

    if smiles:
        for el in ["Se", "Te", "Si", "Ge", "Cl", "Br"] + heavy_metals:
            if re.search(rf"(?<![A-Za-z]){el}(?![a-z])", smiles) or f"[{el}" in smiles:
                if el in ("Se", "Te"):
                    found_chalcogens_heavy.append(el)
                elif el in heavy_metals:
                    found_metals.append(el)
                else:
                    has_si_p_cl_br_i.append(el)
        if "[se]" in smiles.lower() and "Se" not in found_chalcogens_heavy:
            found_chalcogens_heavy.append("Se")
        if "[te]" in smiles.lower() and "Te" not in found_chalcogens_heavy:
            found_chalcogens_heavy.append("Te")
        s_clean = re.sub(r"\[(?:se|si|sn|sb|Se|Si|Sn|Sb)[^\]]*\]", "", smiles)
        s_clean = re.sub(r"Se|Si|Sn|Sb", "", s_clean)
        if "S" in s_clean or "s" in s_clean:
            has_sulfur = True
        if re.search(r"P(?![td])", smiles) or "[p]" in smiles.lower():
            has_si_p_cl_br_i.append("P")
        if re.search(r"I(?![rn])", smiles):
            has_si_p_cl_br_i.append("I")
        basis = "smiles"
    else:
        basis = "name_heuristic"
        slug_low = (paper_slug or "").lower()
        if re.search(r"(?:Se|Selen|PSeZ|DBSe|SeBN|BNSe)", name) or "selenium" in slug_low:
            found_chalcogens_heavy.append("Se")
        if re.search(r"(?:Te|Tellur)", name) or "tellur" in slug_low:
            found_chalcogens_heavy.append("Te")
        for m in ["Au", "Pt", "Ir", "Cu", "Pd", "Ge"]:
            if re.search(rf"(?<![A-Za-z]){m}(?![a-z])", name):
                found_metals.append(m)
        if re.search(r"(?:PTZ|DBT|SBN|BSBS|Th-|S-BN|-S-|Sulf|Thio|SO2|SMe|-PS\b)", name) or ("sulfur" in slug_low and "-S" in name):
            has_sulfur = True
        if re.search(r"(?:-PS\b|-PO\b|Phos)", name) or ("phosphorus" in slug_low and ("P" in name)):
            has_si_p_cl_br_i.append("P")

    heavy_elements = sorted(set(found_metals + found_chalcogens_heavy + (["S"] if has_sulfur else []) + has_si_p_cl_br_i))
    has_heavy_non_light = bool(found_metals or found_chalcogens_heavy or has_sulfur or any(x in ("Br", "I", "Ge", "Cl") for x in has_si_p_cl_br_i))
    is_pure_light_core = not has_heavy_non_light and not any(x in ("Si", "P") for x in has_si_p_cl_br_i)

    if found_metals:
        cat = "metal_complex"
    elif found_chalcogens_heavy:
        cat = "heavy_chalcogen_Se_Te"
    elif has_sulfur:
        cat = "sulfur_containing"
    elif has_si_p_cl_br_i:
        cat = "third_row_or_halogen_" + "_".join(sorted(set(has_si_p_cl_br_i)))
    else:
        cat = "pure_light_atom_BNOC"

    return {
        "atom_class": cat,
        "is_pure_light_atom": is_pure_light_core,
        "heavy_elements": heavy_elements,
        "classification_basis": basis,
    }


def pareto_frontier_2d_min_x_max_y(items: List[Dict[str, Any]], x_key: str, y_key: str) -> List[Dict[str, Any]]:
    """Return non-dominated items minimizing x_key (e.g. FWHM) and maximizing y_key (e.g. EQE)."""
    valid = [it for it in items if it.get(x_key) is not None and it.get(y_key) is not None]
    # Sort by x ascending, then y descending
    valid.sort(key=lambda it: (it[x_key], -it[y_key]))
    frontier = []
    best_y = -math.inf
    for it in valid:
        if it[y_key] > best_y:
            frontier.append(it)
            best_y = it[y_key]
    return frontier


def parse_lt_metadata(family: str, conditions: str, extra: Dict[str, Any]) -> Dict[str, Any]:
    fam = (family or "").strip()
    m = re.search(r"LT\s*(50|60|70|80|85|90|95|97|98|99)", fam, re.IGNORECASE)
    threshold = f"LT{m.group(1)}" if m else fam

    text = f"{fam} {conditions or ''} {extra.get('excerpt', '')}"
    text_low = text.lower()

    # Measured vs extrapolated
    is_extrap = any(
        k in text_low
        for k in [
            "外推", "estimated", "projected", "折算", "推算", "extrapolat",
            "按指数", "以 n=", "以n=", "n=1.", "n = 1.", "加速因子", "acceleration factor",
        ]
    )
    is_meas = any(k in text_low for k in ["实测", "恒流实测", "measured", "direct measurement"])
    if is_extrap:
        mode = "extrapolated"
    elif is_meas:
        mode = "measured"
    else:
        mode = "unspecified"

    # Initial luminance in cd/m^2
    # Prefer the target luminance after "外推到/外推至/折算到/projected to/estimated at" if extrapolated, else initial luminance
    lum_cd_m2: Optional[int] = None
    target_m = re.search(
        r"(?:外推[到至]|折算[到至]|推算[到至]|projected\s+to|estimated\s+at|initial\s+luminance\s*(?:of|=)?|初始(?:亮度)?)\s*(?:约|为)?\s*(\d[\d,]*)\s*(?:cd\s*/?\s*m|nit)",
        text,
        re.IGNORECASE,
    )
    if target_m:
        lum_cd_m2 = int(target_m.group(1).replace(",", ""))
    else:
        any_m = re.search(r"(\d[\d,]*)\s*(?:cd\s*/?\s*m[²2\-]|cd\s*m-2|nit)", text, re.IGNORECASE)
        if any_m:
            lum_cd_m2 = int(any_m.group(1).replace(",", ""))
        else:
            l0_m = re.search(r"L[₀0]\s*=\s*(\d[\d,]*)", text)
            if l0_m:
                lum_cd_m2 = int(l0_m.group(1).replace(",", ""))

    # Current density if no luminance
    curr_m = re.search(r"(\d+(?:\.\d+)?)\s*mA\s*/?\s*cm", text, re.IGNORECASE)
    current_ma_cm2 = float(curr_m.group(1)) if curr_m else None

    return {
        "lt_threshold": threshold,
        "initial_luminance_cd_m2": lum_cd_m2,
        "current_density_mA_cm2": current_ma_cm2,
        "measurement_mode": mode,
    }


def main() -> None:
    d8 = open_ro(DESK8_DB)
    mol_conn = open_ro(MOLECULES_DB)

    # 1. Load entity metadata & SMILES (excluding conflict / invalid_structure from positive rankings)
    print("Loading molecule SMILES and statuses...")
    mol_info: Dict[str, Dict[str, Any]] = {}
    for row in mol_conn.execute("SELECT id, name, smiles, classification, identity_status FROM molecules"):
        mol_info[row["id"]] = {
            "name": row["name"],
            "smiles": row["smiles"],
            "classification": row["classification"],
            "identity_status": row["identity_status"],
        }

    entity_status: Dict[str, str] = {}
    for row in d8.execute("SELECT mid, status FROM entity"):
        entity_status[row["mid"]] = row["status"]

    def is_valid_molecule(mid: str, name: str = "") -> bool:
        if name and str(name).strip().startswith("#"):
            return False
        st1 = entity_status.get(mid, "")
        st2 = (mol_info.get(mid) or {}).get("identity_status", "")
        return st1 not in EXCLUDED_ENTITY_STATUSES and st2 not in EXCLUDED_ENTITY_STATUSES

    def get_smiles(mid: str) -> Optional[str]:
        s = (mol_info.get(mid) or {}).get("smiles")
        return s if s and str(s).strip() else None

    # 2. Load best link per record_id (preferring non-empty slug, non-null page, wiki > dataset > cited)
    print("Loading record links...")
    best_link: Dict[str, Dict[str, Any]] = {}
    all_links_by_rid: Dict[str, List[Dict[str, Any]]] = collections.defaultdict(list)
    for row in d8.execute("SELECT rid, slug, doi, role, basis, pdf, pg FROM link"):
        slug_clean = (row["slug"] or "").strip()
        doi_clean = (row["doi"] or "").strip()
        eff_slug = slug_clean if slug_clean else (f"doi:{doi_clean}" if doi_clean else "")
        item = {
            "slug": eff_slug,
            "has_wiki_slug": bool(slug_clean),
            "doi": doi_clean,
            "role": row["role"],
            "basis": row["basis"],
            "pdf": row["pdf"],
            "pg": row["pg"],
        }
        all_links_by_rid[row["rid"]].append(item)
        cur = best_link.get(row["rid"])
        score = (
            1 if slug_clean else 0,
            1 if row["pg"] is not None else 0,
            LINK_ROLE_PRIORITY.get(row["role"] or "", 0),
        )
        if cur is None or score > cur["_score"]:
            best_link[row["rid"]] = {**item, "_score": score}

    # 3. Load all records once into memory (49,989 rows -> fast!)
    print("Loading desk8 records...")
    records: List[Dict[str, Any]] = []
    for row in d8.execute(
        "SELECT rid, mid, name, kind, metric, family, raw, num, unit, conditions, method, locator, review, state, extra FROM record"
    ):
        lk = best_link.get(row["rid"])
        if not lk or not lk["slug"]:
            continue
        extra = safe_json(row["extra"])
        records.append({
            "rid": row["rid"],
            "mid": row["mid"],
            "name": row["name"],
            "kind": row["kind"],
            "metric": row["metric"],
            "family": row["family"],
            "raw": row["raw"],
            "num": row["num"],
            "unit": row["unit"],
            "conditions": row["conditions"] or "",
            "method": row["method"] or "",
            "locator": row["locator"] or "",
            "review": row["review"] or "",
            "state": row["state"] or "",
            "extra": extra,
            "slug": lk["slug"],
            "has_wiki_slug": lk["has_wiki_slug"],
            "doi": lk["doi"],
            "pdf": lk["pdf"],
            "pg": lk["pg"],
            "role": lk["role"],
            "valid_mol": is_valid_molecule(row["mid"], row["name"]),
        })

    print(f"Loaded {len(records)} linked records.")

    # =========================================================================
    # TRADE-OFF 1: Narrowband Deep-Blue & Pure-Green Pareto Frontier + Roll-Off
    # =========================================================================
    print("Mining Trade-Off 1: Device Pareto frontiers & low roll-off outliers...")

    EL_PEAK_FAMS = {"EL 峰位", "EL 发光峰"}
    EL_FWHM_FAMS = {"EL 半峰宽", "EL_fwhm_nm", "EL_FWHM_at_1000_cd_m2", "EL_FWHM_at_100_cd_m2"}
    EQE_MAX_FAMS = {"最大 EQE", "maximum_EQE", "Maximum EQE", "max_EQE", "peak EQE"}
    EQE_1000_FAMS = {
        "1,000 cd/m² 时 EQE", "1000 cd/m² 时 EQE", "EQE_at_1000_cd_m2",
        "EQE_1000_cd_m2", "EQE_at_1000_cd_m2_percent", "EQE at 1000 cd/m²",
    }
    EQE_100_FAMS = {"100 cd/m² 时 EQE", "EQE_at_100_cd_m2", "EQE_100_cd_m2"}

    # Strict grouping by (slug, mid, normalized_recipe_key)
    recipes: Dict[Tuple[str, str, str], Dict[str, Any]] = {}

    def pick_better_rec(existing: Optional[Dict[str, Any]], candidate: Dict[str, Any]) -> Dict[str, Any]:
        if existing is None:
            return candidate
        s_ex = (STATE_PRIORITY.get(existing["state"], 0), 1 if existing["pg"] is not None else 0)
        s_ca = (STATE_PRIORITY.get(candidate["state"], 0), 1 if candidate["pg"] is not None else 0)
        return candidate if s_ca > s_ex else existing

    for rec in records:
        if not rec["valid_mol"]:
            continue
        fam = rec["family"]
        unit = (rec["unit"] or "").strip()
        val = rec["num"] if rec["num"] is not None else parse_sci_number(rec["raw"])
        if val is None:
            continue

        slot = None
        if fam in EL_PEAK_FAMS and unit == "nm" and 350 <= val <= 900:
            slot = "el_peak"
        elif fam in EL_FWHM_FAMS and unit == "nm" and 5 <= val <= 150:
            slot = "el_fwhm"
        elif fam in EQE_MAX_FAMS and unit == "%" and 0.1 <= val <= 100:
            slot = "eqe_max"
        elif fam in EQE_1000_FAMS and unit == "%" and 0.1 <= val <= 100:
            slot = "eqe_1000"
        elif fam in EQE_100_FAMS and unit == "%" and 0.1 <= val <= 100:
            slot = "eqe_100"

        if not slot:
            continue

        rkey = normalize_recipe_key(rec["conditions"])
        # Require non-empty condition OR same paper+mid with explicit device context to avoid splicing
        key = (rec["slug"], rec["mid"], rkey)
        grp = recipes.setdefault(key, {
            "paper_slug": rec["slug"],
            "molecule_id": rec["mid"],
            "emitter_name": rec["name"],
            "recipe_key": rkey,
            "slots": {},
        })
        grp["slots"][slot] = pick_better_rec(grp["slots"].get(slot), {**rec, "_val": float(val)})

    # Build clean device recipe objects
    device_rows: List[Dict[str, Any]] = []
    eqe_anomaly_conflicts: List[Dict[str, Any]] = []

    for grp in recipes.values():
        slots = grp["slots"]
        el_peak_r = slots.get("el_peak")
        el_fwhm_r = slots.get("el_fwhm")
        eqe_max_r = slots.get("eqe_max")
        eqe_1000_r = slots.get("eqe_1000")
        eqe_100_r = slots.get("eqe_100")

        if not (eqe_max_r or eqe_1000_r):
            continue

        # Aggregate metadata from primary record
        primary = eqe_max_r or eqe_1000_r or el_peak_r or el_fwhm_r
        conds = sorted({r["conditions"] for r in slots.values() if r["conditions"]})
        cond_str = grp["recipe_key"] or (conds[0] if conds else "")
        arch_info = classify_architecture(cond_str, primary["extra"])

        # Highest evidence status among constituent slots
        best_state = max(
            (r["state"] for r in slots.values()),
            key=lambda st: STATE_PRIORITY.get(st, -99),
        )
        # Collect page locators
        locs = []
        for sname in ("el_peak", "el_fwhm", "eqe_max", "eqe_1000"):
            r = slots.get(sname)
            if r:
                fl = format_locator(r["pdf"], r["pg"], r["locator"])
                if fl and fl not in locs:
                    locs.append(fl)

        eqe_max_v = eqe_max_r["_val"] if eqe_max_r else None
        eqe_1000_v = eqe_1000_r["_val"] if eqe_1000_r else None

        # Detect impossible EQE_1000 > EQE_max * 1.02 (table conflict or recipe mismatch)
        if eqe_max_v is not None and eqe_1000_v is not None and eqe_1000_v > eqe_max_v * 1.02:
            eqe_anomaly_conflicts.append({
                "molecule_id": grp["molecule_id"],
                "emitter_name": grp["emitter_name"],
                "smiles": get_smiles(grp["molecule_id"]),
                "paper_slug": grp["paper_slug"],
                "evidence_status": best_state,
                "condition": cond_str,
                "eqe_max_pct": eqe_max_v,
                "eqe_1000_pct": eqe_1000_v,
                "source_locator": " ; ".join(locs),
                "note": "EQE_1000 exceeds reported EQE_max under matched condition key (source table discrepancy)",
            })
            continue

        retention = round(eqe_1000_v / eqe_max_v, 4) if (eqe_max_v and eqe_1000_v and eqe_max_v > 0) else None
        rolloff_pct = round((eqe_max_v - eqe_1000_v) / eqe_max_v * 100.0, 2) if (eqe_max_v and eqe_1000_v and eqe_max_v > 0) else None

        row_obj = {
            "molecule_id": grp["molecule_id"],
            "emitter_name": grp["emitter_name"],
            "smiles": get_smiles(grp["molecule_id"]),
            "paper_slug": grp["paper_slug"],
            "evidence_status": best_state,
            "condition": cond_str,
            "architecture": arch_info["architecture"],
            "is_sensitized": arch_info["is_sensitized"],
            "is_tandem": arch_info["is_tandem"],
            "is_top_emission": arch_info["is_top_emission"],
            "el_peak_nm": el_peak_r["_val"] if el_peak_r else None,
            "el_fwhm_nm": el_fwhm_r["_val"] if el_fwhm_r else None,
            "eqe_max_pct": eqe_max_v,
            "eqe_100_pct": eqe_100_r["_val"] if eqe_100_r else None,
            "eqe_1000_pct": eqe_1000_v,
            "eqe_1000_retention": retention,
            "rolloff_1000_pct": rolloff_pct,
            "units": {"el_peak": "nm", "el_fwhm": "nm", "eqe": "%"},
            "source_locator": " ; ".join(locs),
        }
        device_rows.append(row_obj)

    # BT.2020 Deep-Blue: 450-472 nm, FWHM <= 25 nm, single-stack bottom-emission vs all
    deep_blue_all = [
        d for d in device_rows
        if d["el_peak_nm"] is not None and 450.0 <= d["el_peak_nm"] <= 472.0
        and d["el_fwhm_nm"] is not None and d["el_fwhm_nm"] <= 25.0
        and d["eqe_max_pct"] is not None
    ]
    deep_blue_std = [d for d in deep_blue_all if not d["is_tandem"] and not d["is_top_emission"]]
    deep_blue_pareto_eqe_max = pareto_frontier_2d_min_x_max_y(deep_blue_std, "el_fwhm_nm", "eqe_max_pct")
    deep_blue_pareto_eqe_1000 = pareto_frontier_2d_min_x_max_y(
        [d for d in deep_blue_std if d["eqe_1000_pct"] is not None], "el_fwhm_nm", "eqe_1000_pct"
    )
    deep_blue_top_outliers = sorted(
        deep_blue_std,
        key=lambda d: (-(d["eqe_max_pct"] or 0), d["el_fwhm_nm"] or 999),
    )[:25]
    deep_blue_tandem_or_cavity = sorted(
        [d for d in deep_blue_all if d["is_tandem"] or d["is_top_emission"]],
        key=lambda d: (-(d["eqe_max_pct"] or 0), d["el_fwhm_nm"] or 999),
    )[:10]

    # BT.2020 Pure-Green: 515-545 nm, FWHM <= 28 nm
    pure_green_all = [
        d for d in device_rows
        if d["el_peak_nm"] is not None and 515.0 <= d["el_peak_nm"] <= 545.0
        and d["el_fwhm_nm"] is not None and d["el_fwhm_nm"] <= 28.0
        and d["eqe_max_pct"] is not None
    ]
    pure_green_std = [d for d in pure_green_all if not d["is_tandem"] and not d["is_top_emission"]]
    pure_green_pareto_eqe_max = pareto_frontier_2d_min_x_max_y(pure_green_std, "el_fwhm_nm", "eqe_max_pct")
    pure_green_pareto_eqe_1000 = pareto_frontier_2d_min_x_max_y(
        [d for d in pure_green_std if d["eqe_1000_pct"] is not None], "el_fwhm_nm", "eqe_1000_pct"
    )
    pure_green_top_outliers = sorted(
        pure_green_std,
        key=lambda d: (-(d["eqe_1000_pct"] or 0), -(d["eqe_max_pct"] or 0)),
    )[:25]
    pure_green_tandem_or_cavity = sorted(
        [d for d in pure_green_all if d["is_tandem"] or d["is_top_emission"]],
        key=lambda d: (-(d["eqe_max_pct"] or 0), d["el_fwhm_nm"] or 999),
    )[:10]

    # Low Efficiency Roll-Off Outliers: EQE_1000 >= 25%, minimal drop from EQE_max, direct vs sensitized
    low_rolloff_pool = [
        d for d in device_rows
        if not d["is_tandem"] and not d["is_top_emission"]
        and d["eqe_1000_pct"] is not None and d["eqe_1000_pct"] >= 25.0
        and d["eqe_max_pct"] is not None and d["eqe_1000_retention"] is not None
    ]
    low_rolloff_direct = sorted(
        [d for d in low_rolloff_pool if not d["is_sensitized"]],
        key=lambda d: (-d["eqe_1000_retention"], -d["eqe_1000_pct"]),
    )[:25]
    low_rolloff_sensitized = sorted(
        [d for d in low_rolloff_pool if d["is_sensitized"]],
        key=lambda d: (-d["eqe_1000_retention"], -d["eqe_1000_pct"]),
    )[:25]
    low_rolloff_highest_eqe1000_direct = sorted(
        [d for d in low_rolloff_pool if not d["is_sensitized"]],
        key=lambda d: (-d["eqe_1000_pct"], -d["eqe_1000_retention"]),
    )[:15]
    low_rolloff_highest_eqe1000_sensitized = sorted(
        [d for d in low_rolloff_pool if d["is_sensitized"]],
        key=lambda d: (-d["eqe_1000_pct"], -d["eqe_1000_retention"]),
    )[:15]

    # =========================================================================
    # TRADE-OFF 2: Fast Spin-Flip (k_RISC >= 1e5 s^-1) vs Narrow FWHM (<= 25 nm)
    # =========================================================================
    print("Mining Trade-Off 2: Fast k_RISC vs narrow FWHM & light-atom exceptions...")

    # Index FWHM records by (slug, mid) and by mid (for matching)
    fwhm_by_slug_mid: Dict[Tuple[str, str], List[Dict[str, Any]]] = collections.defaultdict(list)
    peak_by_slug_mid: Dict[Tuple[str, str], List[Dict[str, Any]]] = collections.defaultdict(list)

    PL_FWHM_FAMS = {"PL 半峰宽", "emission_FWHM", "emission_fwhm", "FWHM", "PL emission FWHM", "半峰宽（发光类型待核）"}
    PL_PEAK_FAMS = {"PL 峰位", "发射峰", "PL peak 1", "solution_PL_peak", "reported_emission_peak"}

    for rec in records:
        if not rec["valid_mol"]:
            continue
        unit = (rec["unit"] or "").strip()
        val = rec["num"] if rec["num"] is not None else parse_sci_number(rec["raw"])
        if val is None:
            continue
        if unit == "nm" and (rec["family"] in EL_FWHM_FAMS or rec["family"] in PL_FWHM_FAMS) and 5 <= val <= 150:
            fwhm_by_slug_mid[(rec["slug"], rec["mid"])].append({**rec, "_val": float(val)})
        if unit == "nm" and (rec["family"] in EL_PEAK_FAMS or rec["family"] in PL_PEAK_FAMS) and 350 <= val <= 900:
            peak_by_slug_mid[(rec["slug"], rec["mid"])].append({**rec, "_val": float(val)})

    def is_film_cond(c: str) -> bool:
        cl = c.lower()
        return any(k in cl for k in ["膜", "film", "wt%", "doped", "掺杂", "host", "主体", "mcbp", "phcz", "sitrz", "dmic", "ppf", "pmma", "器件", "oled"])

    def is_sol_cond(c: str) -> bool:
        cl = c.lower()
        return any(k in cl for k in ["甲苯", "toluene", "溶液", "solution", "thf", "dcm", "ch2cl2", "10⁻", "10^-", " m "])

    krisc_fwhm_outliers: List[Dict[str, Any]] = []
    seen_krisc_keys = set()

    for rec in records:
        if not rec["valid_mol"]:
            continue
        fam = rec["family"] or ""
        met = rec["metric"] or ""
        if not ("risc" in fam.lower() or "反向系间" in fam or "risc" in met.lower()):
            continue
        # Exclude calculated / theoretical k_RISC from experimental Pareto list
        is_calc = any(
            k in f"{fam} {met} {rec['method']} {rec['conditions']}".lower()
            for k in ["calculated", "计算", "dft", "tddft", "理论", "理论计算", "steom", "adc(2)", "solid model"]
        )
        if is_calc:
            continue
        krisc_val = normalize_krisc(rec["raw"], rec["num"], rec["unit"])
        if krisc_val is None or krisc_val < 1e5:
            continue

        # Match FWHM within the SAME (paper_slug, molecule_id), preferring matched medium (film vs solution)
        cands = fwhm_by_slug_mid.get((rec["slug"], rec["mid"]), [])
        if not cands:
            continue
        kr_is_film = is_film_cond(rec["conditions"])
        kr_is_sol = is_sol_cond(rec["conditions"])

        def fwhm_match_score(frec: Dict[str, Any]) -> Tuple[int, int, int, float]:
            fc = frec["conditions"]
            same_exact = 1 if normalize_recipe_key(fc) == normalize_recipe_key(rec["conditions"]) and fc else 0
            medium_match = 0
            if kr_is_film and is_film_cond(fc):
                medium_match = 2
            elif kr_is_sol and is_sol_cond(fc):
                medium_match = 2
            elif kr_is_film and frec["family"] in EL_FWHM_FAMS:
                medium_match = 1
            is_pl = 1 if frec["family"] in PL_FWHM_FAMS else 0
            return (same_exact, medium_match, STATE_PRIORITY.get(frec["state"], 0), is_pl)

        cands_sorted = sorted(cands, key=fwhm_match_score, reverse=True)
        best_fwhm = cands_sorted[0]
        if best_fwhm["_val"] > 25.0:
            continue

        # Also grab emission peak from same (slug, mid)
        p_cands = peak_by_slug_mid.get((rec["slug"], rec["mid"]), [])
        best_peak = p_cands[0]["_val"] if p_cands else None

        dedup_key = (rec["slug"], rec["mid"], round(krisc_val, -2), round(best_fwhm["_val"], 1))
        if dedup_key in seen_krisc_keys:
            continue
        seen_krisc_keys.add(dedup_key)

        smiles = get_smiles(rec["mid"])
        atom_info = classify_heavy_atoms(smiles, rec["name"], rec["slug"])
        kr_arch = classify_architecture(rec["conditions"], rec["extra"])

        krisc_fwhm_outliers.append({
            "molecule_id": rec["mid"],
            "emitter_name": rec["name"],
            "smiles": smiles,
            "paper_slug": rec["slug"],
            "evidence_status": rec["state"],
            "condition": rec["conditions"],
            "is_sensitized_film": kr_arch["is_sensitized"],
            "k_risc_s_inv": krisc_val,
            "k_risc_raw": f"{rec['raw']} {rec['unit']}".strip(),
            "fwhm_nm": best_fwhm["_val"],
            "fwhm_type": best_fwhm["family"],
            "fwhm_condition": best_fwhm["conditions"],
            "emission_peak_nm": best_peak,
            "atom_class": atom_info["atom_class"],
            "is_pure_light_atom": atom_info["is_pure_light_atom"],
            "heavy_elements": atom_info["heavy_elements"],
            "classification_basis": atom_info["classification_basis"],
            "units": {"k_risc": "s^-1", "fwhm": "nm", "emission_peak": "nm"},
            "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
        })

    krisc_fwhm_outliers.sort(key=lambda x: (-x["k_risc_s_inv"], x["fwhm_nm"]))
    krisc_pure_light = [x for x in krisc_fwhm_outliers if x["is_pure_light_atom"]]
    krisc_heavy_atom = [x for x in krisc_fwhm_outliers if not x["is_pure_light_atom"]]
    krisc_pareto_light = pareto_frontier_2d_min_x_max_y(krisc_pure_light, "fwhm_nm", "k_risc_s_inv")
    krisc_pareto_heavy = pareto_frontier_2d_min_x_max_y(krisc_heavy_atom, "fwhm_nm", "k_risc_s_inv")

    # =========================================================================
    # TRADE-OFF 3: Operational Lifetime (LT50/LT70/LT80/LT90/LT95) at Matched L0
    # =========================================================================
    print("Mining Trade-Off 3: Matched-luminance operational lifetimes & host/sensitizer jumps...")

    lt_records: List[Dict[str, Any]] = []
    # Map (slug, mid) -> EL peak for color classification
    el_peak_map: Dict[Tuple[str, str], float] = {}
    for d in device_rows:
        if d["el_peak_nm"] is not None:
            el_peak_map.setdefault((d["paper_slug"], d["molecule_id"]), d["el_peak_nm"])

    for rec in records:
        if not rec["valid_mol"]:
            continue
        fam = rec["family"] or ""
        if not re.match(r"^(?:器件寿命\s*)?LT\d+", fam, re.IGNORECASE):
            continue
        val = rec["num"] if rec["num"] is not None else parse_sci_number(rec["raw"])
        if val is None or val <= 0:
            continue
        unit = (rec["unit"] or "h").strip().lower()
        val_h = val / 60.0 if unit == "min" else val

        meta = parse_lt_metadata(fam, rec["conditions"], rec["extra"])
        arch_info = classify_architecture(rec["conditions"], rec["extra"])
        el_pk = el_peak_map.get((rec["slug"], rec["mid"]))
        grp_hint = (rec["extra"].get("group") or "").lower()
        if el_pk is not None:
            if el_pk <= 480:
                color = "blue"
            elif el_pk <= 505:
                color = "sky_blue_cyan"
            elif el_pk <= 555:
                color = "green"
            else:
                color = "yellow_orange_red"
        elif "blue" in grp_hint:
            color = "blue"
        elif "green" in grp_hint:
            color = "green"
        elif "red" in grp_hint or "orange" in grp_hint:
            color = "yellow_orange_red"
        else:
            color = "unspecified"

        lt_records.append({
            "molecule_id": rec["mid"],
            "emitter_name": rec["name"],
            "smiles": get_smiles(rec["mid"]),
            "paper_slug": rec["slug"],
            "evidence_status": rec["state"],
            "condition": rec["conditions"],
            "lt_threshold": meta["lt_threshold"],
            "lt_hours": round(val_h, 2),
            "lt_raw": f"{rec['raw']} {rec['unit']}".strip(),
            "initial_luminance_cd_m2": meta["initial_luminance_cd_m2"],
            "current_density_mA_cm2": meta["current_density_mA_cm2"],
            "measurement_mode": meta["measurement_mode"],
            "architecture": arch_info["architecture"],
            "el_peak_nm": el_pk,
            "color_band": color,
            "units": {"lifetime": "h", "initial_luminance": "cd/m^2"},
            "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
        })

    # Group strictly by (lt_threshold, initial_luminance_cd_m2)
    lt_cohorts: Dict[str, List[Dict[str, Any]]] = collections.defaultdict(list)
    for r in lt_records:
        if r["initial_luminance_cd_m2"] is not None:
            ckey = f"{r['lt_threshold']}@{r['initial_luminance_cd_m2']}cd/m2"
            lt_cohorts[ckey].append(r)

    top_lt_cohorts: Dict[str, Any] = {}
    for ckey in ["LT50@1000cd/m2", "LT70@1000cd/m2", "LT80@1000cd/m2", "LT90@1000cd/m2", "LT95@1000cd/m2", "LT50@100cd/m2", "LT95@100cd/m2"]:
        rows_c = lt_cohorts.get(ckey, [])
        if not rows_c:
            continue
        blue_c = sorted([r for r in rows_c if r["color_band"] in ("blue", "sky_blue_cyan")], key=lambda x: -x["lt_hours"])[:15]
        green_c = sorted([r for r in rows_c if r["color_band"] == "green"], key=lambda x: -x["lt_hours"])[:15]
        all_c = sorted(rows_c, key=lambda x: -x["lt_hours"])[:15]
        top_lt_cohorts[ckey] = {
            "total_records": len(rows_c),
            "measured_count": sum(1 for r in rows_c if r["measurement_mode"] == "measured"),
            "extrapolated_count": sum(1 for r in rows_c if r["measurement_mode"] == "extrapolated"),
            "top_blue": blue_c,
            "top_green": green_c,
            "top_overall": all_c,
        }

    # Same-emitter, host/sensitizer-switched lifetime jumps within identical (mid, lt_threshold, initial_luminance_cd_m2, measurement_mode)
    lt_by_emitter_cohort: Dict[Tuple[str, str, int, str], List[Dict[str, Any]]] = collections.defaultdict(list)
    for r in lt_records:
        if r["initial_luminance_cd_m2"] is not None:
            lt_by_emitter_cohort[(r["molecule_id"], r["lt_threshold"], r["initial_luminance_cd_m2"], r["measurement_mode"])].append(r)

    same_emitter_lt_jumps: List[Dict[str, Any]] = []
    for (mid, thresh, lum, mode), grp in lt_by_emitter_cohort.items():
        if len(grp) < 2:
            continue
        grp_s = sorted(grp, key=lambda x: x["lt_hours"])
        low, high = grp_s[0], grp_s[-1]
        if low["lt_hours"] <= 0 or high["condition"] == low["condition"]:
            continue
        fold = round(high["lt_hours"] / low["lt_hours"], 2)
        if fold < 2.0:
            continue
        same_emitter_lt_jumps.append({
            "molecule_id": mid,
            "emitter_name": high["emitter_name"],
            "smiles": high["smiles"],
            "lt_threshold": thresh,
            "initial_luminance_cd_m2": lum,
            "measurement_mode": mode,
            "color_band": high["color_band"],
            "fold_jump": fold,
            "same_paper": high["paper_slug"] == low["paper_slug"],
            "low_record": {
                "paper_slug": low["paper_slug"],
                "lt_hours": low["lt_hours"],
                "condition": low["condition"],
                "architecture": low["architecture"],
                "evidence_status": low["evidence_status"],
                "source_locator": low["source_locator"],
            },
            "high_record": {
                "paper_slug": high["paper_slug"],
                "lt_hours": high["lt_hours"],
                "condition": high["condition"],
                "architecture": high["architecture"],
                "evidence_status": high["evidence_status"],
                "source_locator": high["source_locator"],
            },
            "all_variants_count": len(grp),
        })

    same_emitter_lt_jumps.sort(key=lambda x: (-x["fold_jump"], -x["high_record"]["lt_hours"]))

    # =========================================================================
    # SECTION 4: Cross-Paper Conflict & Rank-Reversal Radar
    # =========================================================================
    print("Mining Section 4: Cross-paper spreads, numeric conflicts, and rank reversals...")

    # 4a. Cross-paper quantitative spread for same molecule_id across >= 2 distinct paper_slugs
    spread_buckets: Dict[str, Dict[str, List[Dict[str, Any]]]] = {
        "delta_EST_eV": collections.defaultdict(list),
        "el_fwhm_nm": collections.defaultdict(list),
        "eqe_max_pct": collections.defaultdict(list),
        "eqe_1000_pct": collections.defaultdict(list),
        "lt_matched": collections.defaultdict(list),
    }

    explicit_source_conflicts: List[Dict[str, Any]] = []

    for rec in records:
        fam = rec["family"] or ""
        met = rec["metric"] or ""
        cond = rec["conditions"] or ""
        # Capture explicit source-table conflicts annotated in desk8
        if "冲突" in fam or "冲突" in met or "不一致" in cond:
            explicit_source_conflicts.append({
                "molecule_id": rec["mid"],
                "emitter_name": rec["name"],
                "smiles": get_smiles(rec["mid"]),
                "paper_slug": rec["slug"],
                "evidence_status": rec["state"],
                "metric": fam,
                "value": rec["raw"],
                "unit": rec["unit"],
                "condition": cond,
                "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
            })

        if not rec["valid_mol"]:
            continue
        val = rec["num"] if rec["num"] is not None else parse_sci_number(rec["raw"])
        if val is None:
            continue
        unit = (rec["unit"] or "").strip()

        # Delta E_ST
        if fam in ("ΔE_ST", "参考 ΔE_ST", "reported_experimental_delta_EST", "reported_delta_EST"):
            if unit == "meV":
                val_ev = val / 1000.0
            elif unit == "eV":
                val_ev = val
            else:
                continue
            if -0.5 <= val_ev <= 1.5:
                spread_buckets["delta_EST_eV"][rec["mid"]].append({
                    "paper_slug": rec["slug"],
                    "emitter_name": rec["name"],
                    "value": round(val_ev, 4),
                    "unit": "eV",
                    "raw": f"{rec['raw']} {unit}",
                    "condition": cond,
                    "method": rec["method"],
                    "evidence_status": rec["state"],
                    "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
                })
        elif fam in EL_FWHM_FAMS and unit == "nm" and 5 <= val <= 150:
            spread_buckets["el_fwhm_nm"][rec["mid"]].append({
                "paper_slug": rec["slug"],
                "emitter_name": rec["name"],
                "value": float(val),
                "unit": "nm",
                "raw": f"{rec['raw']} {unit}",
                "condition": cond,
                "evidence_status": rec["state"],
                "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
            })
        elif fam in EQE_MAX_FAMS and unit == "%" and 0.1 <= val <= 100:
            spread_buckets["eqe_max_pct"][rec["mid"]].append({
                "paper_slug": rec["slug"],
                "emitter_name": rec["name"],
                "value": float(val),
                "unit": "%",
                "raw": f"{rec['raw']} {unit}",
                "condition": cond,
                "evidence_status": rec["state"],
                "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
            })
        elif fam in EQE_1000_FAMS and unit == "%" and 0.1 <= val <= 100:
            spread_buckets["eqe_1000_pct"][rec["mid"]].append({
                "paper_slug": rec["slug"],
                "emitter_name": rec["name"],
                "value": float(val),
                "unit": "%",
                "raw": f"{rec['raw']} {unit}",
                "condition": cond,
                "evidence_status": rec["state"],
                "source_locator": format_locator(rec["pdf"], rec["pg"], rec["locator"]),
            })

    def summarize_cross_paper_spread(bucket: Dict[str, List[Dict[str, Any]]], min_spread: float, limit: int = 20) -> List[Dict[str, Any]]:
        out = []
        for mid, entries in bucket.items():
            # Group by paper_slug to ensure >= 2 distinct papers
            by_paper: Dict[str, List[Dict[str, Any]]] = collections.defaultdict(list)
            for e in entries:
                by_paper[e["paper_slug"]].append(e)
            if len(by_paper) < 2:
                continue
            all_sorted = sorted(entries, key=lambda x: x["value"])
            lo, hi = all_sorted[0], all_sorted[-1]
            # Ensure min and max come from DIFFERENT papers (or if same paper, check cross-paper spread)
            paper_mins = [(p, min(es, key=lambda x: x["value"])) for p, es in by_paper.items()]
            paper_maxs = [(p, max(es, key=lambda x: x["value"])) for p, es in by_paper.items()]
            best_pair = None
            best_diff = -1.0
            for p1, e1 in paper_mins:
                for p2, e2 in paper_maxs:
                    if p1 != p2 and (e2["value"] - e1["value"]) > best_diff:
                        best_diff = e2["value"] - e1["value"]
                        best_pair = (e1, e2)
            if best_pair is None or best_diff < min_spread:
                continue
            e_lo, e_hi = best_pair
            out.append({
                "molecule_id": mid,
                "emitter_name": e_hi["emitter_name"],
                "smiles": get_smiles(mid),
                "distinct_papers_count": len(by_paper),
                "cross_paper_spread": round(best_diff, 4),
                "unit": e_hi["unit"],
                "min_paper_entry": e_lo,
                "max_paper_entry": e_hi,
            })
        out.sort(key=lambda x: (-x["cross_paper_spread"], -x["distinct_papers_count"]))
        return out[:limit]

    cross_paper_spreads = {
        "delta_EST_eV": summarize_cross_paper_spread(spread_buckets["delta_EST_eV"], min_spread=0.08, limit=20),
        "el_fwhm_nm": summarize_cross_paper_spread(spread_buckets["el_fwhm_nm"], min_spread=8.0, limit=20),
        "eqe_max_pct": summarize_cross_paper_spread(spread_buckets["eqe_max_pct"], min_spread=12.0, limit=20),
        "eqe_1000_pct": summarize_cross_paper_spread(spread_buckets["eqe_1000_pct"], min_spread=10.0, limit=20),
    }

    # 4b. Curated Rank-Reversals & Mechanistic Debates from desk8 topic pages & paper-relations edges
    debate_keywords = [
        "反转", "悖论", "重原子", "极化子", "激基缔合物", "T₂", "T2", "寿命",
        "排名", "交叉", "相反", "争议", "冲突", "敏感", "瓶颈", "Dexter", "敏化",
    ]
    curated_topic_debates: List[Dict[str, Any]] = []
    for row in d8.execute("SELECT slug, title, description, summary FROM page WHERE category='topic'"):
        blob = f"{row['title'] or ''} {row['description'] or ''} {row['summary'] or ''}"
        hits = [kw for kw in debate_keywords if kw in blob]
        if len(hits) >= 2 or any(k in blob for k in ["反转", "悖论", "相反", "排名"]):
            # Find papers cited/linked from this topic page via edges or mentions
            linked_papers = sorted({
                r[0] for r in d8.execute(
                    "SELECT dst FROM edge WHERE src=? UNION SELECT src FROM edge WHERE dst=?",
                    (row["slug"], row["slug"]),
                )
            })
            linked_mols = [
                {"molecule_id": r[0], "emitter_name": r[1], "smiles": get_smiles(r[0])}
                for r in d8.execute(
                    "SELECT DISTINCT m.mid, e.name FROM mention m JOIN entity e ON m.mid=e.mid WHERE m.slug=? LIMIT 10",
                    (row["slug"],),
                )
            ]
            curated_topic_debates.append({
                "topic_slug": row["slug"],
                "title": row["title"],
                "description": row["description"],
                "matched_themes": hits,
                "linked_papers": linked_papers[:15],
                "linked_molecules": linked_mols,
            })

    # Curated cross-paper mechanistic/device comparison edges from paper-relations (desk8.edge)
    edge_debate_kws = [
        "反转", "冲突", "矛盾", "相反", "悖论", "重原子", "T₂", "T2", "激基缔合物",
        "极化子", "不同主体", "寿命", "超交换", "三重态", "滚降", "淬灭",
    ]
    curated_paper_edges: List[Dict[str, Any]] = []
    for row in d8.execute("SELECT src, dst, kind, note, evidence FROM edge WHERE kind IN ('method', 'device', 'data', 'scaffold')"):
        note = row["note"] or ""
        hits = [kw for kw in edge_debate_kws if kw in note]
        if hits:
            curated_paper_edges.append({
                "from_paper": row["src"],
                "to_paper": row["dst"],
                "relation_kind": row["kind"],
                "note": note,
                "matched_themes": hits,
                "evidence": row["evidence"],
            })

    # Assemble final JSON report
    result = {
        "metadata": {
            "generated_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "sources": {
                "desk8_sqlite": DESK8_DB,
                "molecules_sqlite": MOLECULES_DB,
            },
            "excluded_entity_statuses": sorted(EXCLUDED_ENTITY_STATUSES),
            "total_linked_records_scanned": len(records),
            "total_grouped_device_recipes": len(device_rows),
        },
        "tradeoff_1_narrowband_pareto_and_rolloff": {
            "deep_blue_bt2020_450_472nm_fwhm_le_25nm": {
                "total_matching_recipes": len(deep_blue_std),
                "pareto_frontier_fwhm_vs_eqe_max": deep_blue_pareto_eqe_max,
                "pareto_frontier_fwhm_vs_eqe_1000": deep_blue_pareto_eqe_1000,
                "top_outliers_by_eqe_max": deep_blue_top_outliers,
                "tandem_or_top_emission_separate": deep_blue_tandem_or_cavity,
            },
            "pure_green_bt2020_515_545nm_fwhm_le_28nm": {
                "total_matching_recipes": len(pure_green_std),
                "pareto_frontier_fwhm_vs_eqe_max": pure_green_pareto_eqe_max,
                "pareto_frontier_fwhm_vs_eqe_1000": pure_green_pareto_eqe_1000,
                "top_outliers_by_eqe_1000": pure_green_top_outliers,
                "tandem_or_top_emission_separate": pure_green_tandem_or_cavity,
            },
            "low_rolloff_outliers_eqe1000_ge_25pct": {
                "total_matching_recipes": len(low_rolloff_pool),
                "direct_top_retention": low_rolloff_direct,
                "direct_highest_eqe_1000": low_rolloff_highest_eqe1000_direct,
                "sensitized_top_retention": low_rolloff_sensitized,
                "sensitized_highest_eqe_1000": low_rolloff_highest_eqe1000_sensitized,
            },
        },
        "tradeoff_2_fast_krisc_vs_narrow_fwhm": {
            "criteria": "experimental k_RISC >= 1e5 s^-1 AND matched same-paper FWHM <= 25 nm",
            "total_matching_entries": len(krisc_fwhm_outliers),
            "pure_light_atom_count": len(krisc_pure_light),
            "heavy_atom_count": len(krisc_heavy_atom),
            "pareto_frontier_pure_light_atom": krisc_pareto_light,
            "pareto_frontier_heavy_atom": krisc_pareto_heavy,
            "top_pure_light_atom_exceptions": krisc_pure_light[:25],
            "top_heavy_atom_emitters": krisc_heavy_atom[:25],
        },
        "tradeoff_3_operational_lifetime_matched_luminance": {
            "total_lt_records": len(lt_records),
            "matched_luminance_cohorts": top_lt_cohorts,
            "same_emitter_host_or_sensitizer_lifetime_jumps": {
                "total_jumps_ge_2x": len(same_emitter_lt_jumps),
                "top_jumps": same_emitter_lt_jumps[:30],
            },
        },
        "section_4_cross_paper_conflicts_and_rank_reversals": {
            "cross_paper_quantitative_spreads": cross_paper_spreads,
            "explicit_source_table_conflicts": explicit_source_conflicts,
            "eqe_1000_gt_eqe_max_anomalies": eqe_anomaly_conflicts,
            "curated_topic_rank_reversals_and_debates": {
                "total_topics": len(curated_topic_debates),
                "topics": curated_topic_debates,
            },
            "curated_paper_relation_mechanistic_edges": {
                "total_edges": len(curated_paper_edges),
                "edges": curated_paper_edges[:60],
            },
        },
    }

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)

    print(f"Wrote {OUT_JSON} ({os.path.getsize(OUT_JSON):,} bytes)")
    print(
        f"Summary: Deep-Blue={len(deep_blue_std)} (Pareto={len(deep_blue_pareto_eqe_max)}), "
        f"Pure-Green={len(pure_green_std)} (Pareto={len(pure_green_pareto_eqe_max)}), "
        f"LowRollOff={len(low_rolloff_pool)}, "
        f"FastKRISC={len(krisc_fwhm_outliers)} (Light={len(krisc_pure_light)}, Heavy={len(krisc_heavy_atom)}), "
        f"LT={len(lt_records)} (Jumps={len(same_emitter_lt_jumps)}), "
        f"Topics={len(curated_topic_debates)}, Edges={len(curated_paper_edges)}"
    )


if __name__ == "__main__":
    main()
