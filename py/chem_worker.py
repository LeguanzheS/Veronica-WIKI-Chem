"""Read-only RDKit molecular helper supporting single-call CLI and persistent JSON-lines server mode."""
from __future__ import annotations

import argparse
import json
import re
import sys

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stdin.reconfigure(encoding="utf-8")

import rdkit
from rdkit import Chem, RDLogger
from rdkit.Chem import Descriptors, rdDepictor, rdMolDescriptors
from rdkit.Chem.Draw import rdMolDraw2D

RDLogger.DisableLog("rdApp.*")


def bond_crossings(molecule: Chem.Mol) -> int:
    """Count proper intersections of non-adjacent drawn bonds."""
    conformer = molecule.GetConformer()
    segments = []
    for bond in molecule.GetBonds():
        a, b = bond.GetBeginAtomIdx(), bond.GetEndAtomIdx()
        p, q = conformer.GetAtomPosition(a), conformer.GetAtomPosition(b)
        segments.append((a, b, (p.x, p.y), (q.x, q.y)))

    def orient(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

    count = 0
    for i, (a, b, p, q) in enumerate(segments):
        for c, d, r, s in segments[i + 1 :]:
            if a == c or a == d or b == c or b == d:
                continue
            if max(p[0], q[0]) < min(r[0], s[0]) or max(r[0], s[0]) < min(p[0], q[0]):
                continue
            if max(p[1], q[1]) < min(r[1], s[1]) or max(r[1], s[1]) < min(p[1], q[1]):
                continue
            if orient(p, q, r) * orient(p, q, s) < -1e-10 and orient(r, s, p) * orient(r, s, q) < -1e-10:
                count += 1
    return count


def atom_overlaps(molecule: Chem.Mol) -> int:
    """Count near-coincident atoms relative to the median drawn bond length."""
    conformer = molecule.GetConformer()
    points = [conformer.GetAtomPosition(i) for i in range(molecule.GetNumAtoms())]
    lengths = sorted(
        (points[b.GetBeginAtomIdx()] - points[b.GetEndAtomIdx()]).Length()
        for b in molecule.GetBonds()
    )
    if not lengths:
        return 0
    threshold = 0.35 * lengths[len(lengths) // 2]
    return sum(
        (p - points[j]).Length() < threshold
        for i, p in enumerate(points)
        for j in range(i)
    )


def structure_layout(molecule: Chem.Mol) -> Chem.Mol:
    """Prefer fewer crossings, then fewer overlaps, without modifying the chemical graph."""
    default = Chem.Mol(molecule)
    rdDepictor.Compute2DCoords(default, forceRDKit=True)
    score = (bond_crossings(default), atom_overlaps(default))
    if score == (0, 0):
        return default
    try:
        from rdkit.Chem import rdCoordGen

        alternate = Chem.Mol(molecule)
        rdCoordGen.AddCoords(alternate)
        if (bond_crossings(alternate), atom_overlaps(alternate)) < score:
            return alternate
    except (ImportError, ValueError, RuntimeError):
        pass
    return default


def format_formula_html(formula: str) -> str:
    """Convert plain RDKit molecular formula (e.g. C30H20BN2-) to HTML with subscripts/charges."""
    if not formula:
        return ""
    charge_match = re.search(r"([+-]\d*)$", formula)
    base = formula[: charge_match.start()] if charge_match else formula
    charge = charge_match.group(1) if charge_match else ""
    html_base = re.sub(r"([A-Za-z])(\d+)", r"\1<sub>\2</sub>", base)
    if charge:
        display_charge = charge.replace("-", "\u2212")
        if len(display_charge) > 1 and display_charge[0] in ("+", "\u2212"):
            display_charge = display_charge[1:] + display_charge[0]
        return f"{html_base}<sup>{display_charge}</sup>"
    return html_base


def format_formula_unicode(formula: str) -> str:
    """Convert plain RDKit molecular formula to Unicode subscript/superscript text."""
    if not formula:
        return ""
    sub_map = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
    sup_map = str.maketrans("0123456789+-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻")
    charge_match = re.search(r"([+-]\d*)$", formula)
    base = formula[: charge_match.start()] if charge_match else formula
    charge = charge_match.group(1) if charge_match else ""
    uni_base = re.sub(r"\d+", lambda m: m.group(0).translate(sub_map), base)
    if charge:
        if len(charge) > 1 and charge[0] in ("+", "-"):
            charge = charge[1:] + charge[0]
        return uni_base + charge.translate(sup_map)
    return uni_base


def clamp_dim(val, default: int, min_v: int = 80, max_v: int = 2000) -> int:
    try:
        return max(min_v, min(max_v, int(val)))
    except (TypeError, ValueError):
        return default


def analyze_molecule(
    smiles: str,
    *,
    include_svg: bool = True,
    width: int = 720,
    height: int = 420,
) -> dict:
    raw = str(smiles or "").strip()
    if not raw:
        return {"valid": False, "error": "missing_smiles"}

    mol = Chem.MolFromSmiles(raw)
    if mol is None:
        return {"valid": False, "error": "invalid_smiles"}

    atom_count = mol.GetNumAtoms()
    canonical_smiles = Chem.MolToSmiles(mol, isomericSmiles=True, canonical=True)
    formula = rdMolDescriptors.CalcMolFormula(mol)
    exact_mass = round(float(rdMolDescriptors.CalcExactMolWt(mol)), 5)
    molecular_weight = round(float(Descriptors.MolWt(mol)), 3)
    formal_charge = int(Chem.GetFormalCharge(mol))

    result = {
        "valid": True,
        "canonical_smiles": canonical_smiles,
        "formula": formula,
        "formula_html": format_formula_html(formula),
        "formula_unicode": format_formula_unicode(formula),
        "exact_mass": exact_mass,
        "molecular_weight": molecular_weight,
        "formal_charge": formal_charge,
        "atom_count": atom_count,
    }

    if not include_svg:
        return result

    if atom_count > 1000:
        result["svg"] = None
        result["svg_status"] = "too_large"
        return result

    w = clamp_dim(width, 720)
    h = clamp_dim(height, 420)
    layout_mol = structure_layout(mol)
    drawer = rdMolDraw2D.MolDraw2DSVG(w, h)
    opts = drawer.drawOptions()
    opts.clearBackground = False
    opts.explicitMethyl = False
    opts.bondLineWidth = 2.0
    opts.padding = 0.08
    rdMolDraw2D.PrepareAndDrawMolecule(drawer, layout_mol)
    drawer.FinishDrawing()
    svg_text = drawer.GetDrawingText()
    # Ensure clean viewBox attribute for responsive scaling
    if "viewBox=" not in svg_text:
        svg_text = svg_text.replace("<svg ", f"<svg viewBox='0 0 {w} {h}' ", 1)

    result["svg"] = svg_text
    result["svg_status"] = "valid"
    result["width"] = w
    result["height"] = h
    return result


def handle_request(payload: dict) -> dict:
    action = str(payload.get("action") or "depict").lower()
    if action == "ping":
        return {"ok": True, "rdkit": rdkit.__version__}
    if action in ("depict", "svg", "props", "properties"):
        include_svg = action not in ("props", "properties") and bool(payload.get("svg", True))
        return analyze_molecule(
            payload.get("smiles", ""),
            include_svg=include_svg,
            width=payload.get("width", 720),
            height=payload.get("height", 420),
        )
    if action == "batch_props":
        items = payload.get("items") or []
        out = []
        for item in items:
            if isinstance(item, dict):
                res = analyze_molecule(item.get("smiles", ""), include_svg=False)
                if "id" in item:
                    res["id"] = item["id"]
                out.append(res)
            else:
                out.append(analyze_molecule(str(item), include_svg=False))
        return {"items": out}
    return {"valid": False, "error": f"unsupported_action:{action}"}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--server", action="store_true", help="Run persistent newline-delimited JSON stdin/stdout loop")
    parser.add_argument("--smiles", type=str, default=None, help="Single-call SMILES input")
    parser.add_argument("--width", type=int, default=720)
    parser.add_argument("--height", type=int, default=420)
    parser.add_argument("--no-svg", action="store_true")
    args = parser.parse_args()

    if args.server:
        for raw_line in sys.stdin:
            line = raw_line.strip()
            if not line:
                continue
            try:
                req = json.loads(line)
                resp = handle_request(req if isinstance(req, dict) else {})
            except Exception as exc:
                resp = {"valid": False, "error": str(exc)}
            sys.stdout.write(json.dumps(resp, ensure_ascii=False) + "\n")
            sys.stdout.flush()
        return 0

    if args.smiles is not None:
        resp = analyze_molecule(
            args.smiles,
            include_svg=not args.no_svg,
            width=args.width,
            height=args.height,
        )
        json.dump(resp, sys.stdout, ensure_ascii=False)
        return 0

    raw_stdin = sys.stdin.read().strip()
    if not raw_stdin:
        json.dump({"valid": False, "error": "empty_input"}, sys.stdout, ensure_ascii=False)
        return 1
    req = json.loads(raw_stdin)
    resp = handle_request(req if isinstance(req, dict) else {})
    json.dump(resp, sys.stdout, ensure_ascii=False)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
