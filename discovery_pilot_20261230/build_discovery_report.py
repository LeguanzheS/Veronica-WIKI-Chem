#!/usr/bin/env python3
"""
Build the publication-grade 3-panel MR-TADF Discovery Dashboard PNG
from verified read-only outputs:
  - pareto_outliers_and_conflicts.json
  - mmp_and_whitespace.json
  - desk8.sqlite3 (read-only background EL peak vs FWHM scatter)
"""

import json
import os
import shutil
import sqlite3
from collections import defaultdict
from pathlib import Path

import matplotlib as mpl
import matplotlib.patches as patches
import matplotlib.pyplot as plt
import numpy as np

# Paths (strictly read-only on DBs; write only to owned outputs)
BASE_DIR = str(Path(__file__).resolve().parent)
REPO_ROOT = Path(os.environ.get("CHEM_WIKI_ROOT", str(Path(__file__).resolve().parents[1])))
PARETO_JSON = os.path.join(BASE_DIR, "pareto_outliers_and_conflicts.json")
MMP_JSON = os.path.join(BASE_DIR, "mmp_and_whitespace.json")
DESK_DB = str(REPO_ROOT / "data" / "research-lab" / "desk8.sqlite3")
MOL_DB = str(REPO_ROOT / "data" / "molecules.sqlite3")

FIG_DIR = os.path.join(BASE_DIR, "figures_discovery")
os.makedirs(FIG_DIR, exist_ok=True)
OUT_PNG = os.path.join(FIG_DIR, "fig_pareto_mmp_whitespace.png")
EXTRA_COPY_PNG = os.environ.get("DISCOVERY_DASHBOARD_COPY", "")


def load_background_el_recipes():
    """Load condition-aligned (EL peak, EL FWHM, EQE_max) points from read-only desk8.sqlite3."""
    mconn = sqlite3.connect(f"file:{MOL_DB}?mode=ro", uri=True)
    mcur = mconn.cursor()
    mcur.execute("SELECT id FROM molecules WHERE identity_status IN ('conflict', 'invalid_structure')")
    bad_ids = {r[0] for r in mcur.fetchall()}
    mconn.close()

    dconn = sqlite3.connect(f"file:{DESK_DB}?mode=ro", uri=True)
    dcur = dconn.cursor()
    dcur.execute("""
        SELECT mid, name, metric, num, conditions
        FROM record
        WHERE num IS NOT NULL
          AND metric IN (
            'EL 峰值', 'EL 峰', 'EL 峰值波长', 'EL peak',
            'EL 半峰全宽', 'EL 半峰宽', 'EL FWHM', 'FWHM EL',
            '最大 EQE', '峰值 EQE', 'EQEmax', 'EQE_max'
          )
    """)
    groups = defaultdict(dict)
    for mid, name, metric, num, cond in dcur.fetchall():
        if mid in bad_ids or not cond:
            continue
        # Skip tandem or top-emission for clean single-unit comparison
        clow = cond.lower()
        if any(k in clow for k in ("叠层", "tandem", "顶发射", "top-emission", "top emission")):
            continue
        key = (mid, cond)
        if metric in ("EL 峰值", "EL 峰", "EL 峰值波长", "EL peak") and 380 <= num <= 720:
            groups[key]["el"] = num
        elif metric in ("EL 半峰全宽", "EL 半峰宽", "EL FWHM", "FWHM EL") and 6 <= num <= 100:
            groups[key]["fwhm"] = num
        elif metric in ("最大 EQE", "峰值 EQE", "EQEmax", "EQE_max") and 0 < num <= 55:
            groups[key]["eqe"] = num
    dconn.close()

    pts = []
    for g in groups.values():
        if "el" in g and "fwhm" in g and "eqe" in g:
            pts.append((g["el"], g["fwhm"], g["eqe"]))
    return pts


def build_dashboard():
    with open(PARETO_JSON, "r", encoding="utf-8") as f:
        P = json.load(f)
    with open(MMP_JSON, "r", encoding="utf-8") as f:
        M = json.load(f)

    bg_pts = load_background_el_recipes()
    print(f"Loaded {len(bg_pts)} condition-aligned single-unit OLED recipes for Panel (a) background.")

    # Typography & clean publication styling
    mpl.rcParams.update({
        "font.family": "sans-serif",
        "font.sans-serif": ["DejaVu Sans", "Arial", "Helvetica"],
        "axes.edgecolor": "#334155",
        "axes.linewidth": 0.9,
        "xtick.color": "#1e293b",
        "ytick.color": "#1e293b",
        "text.color": "#0f172a",
        "axes.labelcolor": "#0f172a",
        "axes.titlesize": 11.5,
        "axes.labelsize": 10.0,
        "xtick.labelsize": 8.8,
        "ytick.labelsize": 8.8,
        "figure.facecolor": "white",
        "axes.facecolor": "#fcfcfd",
    })

    fig = plt.figure(figsize=(20.5, 7.2), dpi=300)
    gs = fig.add_gridspec(1, 3, width_ratios=[1.22, 1.05, 1.12], wspace=0.33, left=0.048, right=0.985, top=0.865, bottom=0.145)

    fig.suptitle(
        "MR-TADF Data-Driven Discovery Pilot: Pareto Scaling-Law Breakers, Cross-Paper MMP Rules & Chemical-Space White-Space",
        fontsize=14.0,
        fontweight="bold",
        y=0.965,
        color="#0f172a",
    )
    fig.text(
        0.5,
        0.922,
        "Condition-aligned corpus audit (49,599 records; 2,996 recipes; 1,088 RDKit-valid non-conflict molecules; 0 conflict/invalid IDs leaked)",
        ha="center",
        fontsize=9.5,
        color="#475569",
    )

    # =========================================================================
    # PANEL (a): EL Peak vs EL FWHM (colored by EQE_max) + BT.2020 + Pareto
    # =========================================================================
    ax_a = fig.add_subplot(gs[0, 0])

    bg_el = np.array([p[0] for p in bg_pts])
    bg_fwhm = np.array([p[1] for p in bg_pts])
    bg_eqe = np.array([p[2] for p in bg_pts])

    # Target BT.2020 zones
    blue_zone = patches.Rectangle(
        (450, 8), 22, 17, linewidth=1.2, edgecolor="#2563eb", facecolor="#dbeafe", alpha=0.45, zorder=1
    )
    green_zone = patches.Rectangle(
        (515, 8), 30, 20, linewidth=1.2, edgecolor="#059669", facecolor="#d1fae5", alpha=0.45, zorder=1
    )
    ax_a.add_patch(blue_zone)
    ax_a.add_patch(green_zone)

    ax_a.text(461, 9.2, "BT.2020\nDeep-Blue", ha="center", va="bottom", fontsize=7.8, fontweight="bold", color="#1d4ed8", zorder=2)
    ax_a.text(530, 9.2, "BT.2020\nPure-Green", ha="center", va="bottom", fontsize=7.8, fontweight="bold", color="#047857", zorder=2)

    sc = ax_a.scatter(
        bg_el,
        bg_fwhm,
        c=bg_eqe,
        cmap="plasma",
        vmin=10,
        vmax=45,
        s=22,
        alpha=0.58,
        edgecolors="none",
        zorder=2,
    )

    # Verified Pareto scaling-law breakers from pareto_outliers_and_conflicts.json
    pareto_highlights = [
        # (name, el, fwhm, eqe_max, tag, (tx, ty), ha)
        ("tBO-4B (39.6%)", 452.0, 16.0, 39.6, "blue", (423, 56), "left"),
        ("DPA-B4 (HF, 44.7%)", 460.0, 16.0, 44.7, "blue", (423, 47), "left"),
        ("DPA-B4 (direct)", 457.0, 13.0, 31.5, "blue", (423, 37), "left"),
        ("BD-Cz-2CzO", 464.0, 14.0, 33.5, "blue", (482, 12.5), "left"),
        ("QB-I (30.4%@1k)", 466.0, 15.0, 32.5, "blue", (482, 18.5), "left"),
        ("DBNDS-TPh (dir)", 525.1, 19.2, 33.4, "green", (555, 14.5), "left"),
        ("DBNDS-TPh (Ir-HF)", 523.0, 20.3, 37.5, "green", (555, 22.5), "left"),
        ("ω-DABNA-4TBP", 523.0, 25.0, 36.1, "green", (555, 31.0), "left"),
        ("CO-v-DABNAPh\n(36.2%, 96% ret.)", 520.0, 26.0, 36.2, "green", (555, 43.0), "left"),
    ]

    for label, el, fwhm, eqe, band, (tx, ty), ha in pareto_highlights:
        ec = "#1e3a8a" if band == "blue" else "#064e3b"
        fc = "#facc15" if eqe >= 39 else "#fb923c"
        ax_a.scatter(
            [el], [fwhm],
            s=85, marker="*", facecolor=fc, edgecolor=ec, linewidth=0.9, zorder=5
        )
        ax_a.annotate(
            label,
            xy=(el, fwhm),
            xytext=(tx, ty),
            ha=ha,
            va="center",
            fontsize=7.3,
            fontweight="bold",
            color="#0f172a",
            bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor=ec, alpha=0.92, linewidth=0.75),
            arrowprops=dict(arrowstyle="-|>", color=ec, lw=0.8, shrinkA=1, shrinkB=4, connectionstyle="arc3,rad=0.06"),
            zorder=6,
        )

    cbar = fig.colorbar(sc, ax=ax_a, pad=0.02, fraction=0.042, aspect=26)
    cbar.set_label("EQE_max (%)", fontsize=8.8)
    cbar.ax.tick_params(labelsize=8.0)

    ax_a.set_xlim(420, 625)
    ax_a.set_ylim(7, 68)
    ax_a.set_xlabel("Electroluminescence Peak $\\lambda_{\\mathrm{EL}}$ (nm)")
    ax_a.set_ylabel("EL Spectral Bandwidth FWHM (nm)")
    ax_a.set_title("(a) Condition-Aligned EL Pareto Frontier", fontweight="bold", loc="left", pad=8)
    ax_a.grid(True, linestyle="--", alpha=0.35, color="#94a3b8", zorder=0)
    ax_a.spines["top"].set_visible(False)
    ax_a.spines["right"].set_visible(False)

    # =========================================================================
    # PANEL (b): Cross-Paper RDKit MMP Property Shifts & Counter-Trend Exceptions
    # =========================================================================
    ax_b = fig.add_subplot(gs[0, 1])

    # Select top 11 chemically decisive MMP transformations from mmp_and_whitespace.json
    selected_names = [
        "CoreBridge(B-ring-N(Ph) -> B-ring-O)",
        "Core(O+O -> S+S)",
        "H -> ICz",
        "H -> CN",
        "2x(H -> Me)",
        "2x(H -> t-Bu)",
        "4x(H -> t-Bu)",
        "H -> Cz",
        "Core(O -> S)",
        "Core(S -> Se)",
        "H -> PXZ",
    ]
    short_labels = {
        "CoreBridge(B-ring-N(Ph) -> B-ring-O)": "Core: N(Ph)→O",
        "Core(O+O -> S+S)": "Core: O+O→S+S",
        "H -> ICz": "H → ICz",
        "H -> CN": "H → CN",
        "2x(H -> Me)": "2×(H → Me)",
        "2x(H -> t-Bu)": "2×(H → t-Bu)",
        "4x(H -> t-Bu)": "4×(H → t-Bu)",
        "H -> Cz": "H → Cz",
        "Core(O -> S)": "Core: O → S",
        "Core(S -> Se)": "Core: S → Se",
        "H -> PXZ": "H → PXZ",
    }

    trans_map = {t["transform"]: t for t in M["mmp_discovery"]["transformations"]}
    rows_b = [trans_map[k] for k in selected_names if k in trans_map]
    # Sort by median d_pl_peak_nm
    rows_b.sort(key=lambda t: t["stats"].get("d_pl_peak_nm", {}).get("median", 0.0))

    y_pos = np.arange(len(rows_b))
    bar_h = 0.36

    dpl_meds = [t["stats"].get("d_pl_peak_nm", {}).get("median", 0.0) for t in rows_b]
    dfwhm_meds = [t["stats"].get("d_fwhm_pl_nm", {}).get("median", 0.0) for t in rows_b]
    ylabels = [
        f"{short_labels[t['transform']]}\n(n={t['n_pairs']}, x={t['n_cross_paper_pairs']})"
        for t in rows_b
    ]

    ax_b.axvline(0, color="#334155", linewidth=1.0, zorder=1)
    bars_pl = ax_b.barh(
        y_pos + bar_h / 2, dpl_meds, height=bar_h,
        color="#2563eb", alpha=0.85, label="Median $\\Delta\\lambda_{\\mathrm{PL}}$ (nm)", zorder=3
    )
    bars_fw = ax_b.barh(
        y_pos - bar_h / 2, dfwhm_meds, height=bar_h,
        color="#f97316", alpha=0.88, label="Median $\\Delta$FWHM$_{\\mathrm{PL}}$ (nm)", zorder=3
    )

    # Value labels on bars
    for y, v in zip(y_pos + bar_h / 2, dpl_meds):
        if abs(v) >= 0.4:
            dx = 0.8 if v >= 0 else -0.8
            ha = "left" if v >= 0 else "right"
            ax_b.text(v + dx, y, f"{v:+.1f}", va="center", ha=ha, fontsize=7.2, color="#1d4ed8", fontweight="bold")
    for y, v in zip(y_pos - bar_h / 2, dfwhm_meds):
        if abs(v) >= 0.4:
            dx = 0.8 if v >= 0 else -0.8
            ha = "left" if v >= 0 else "right"
            ax_b.text(v + dx, y, f"{v:+.1f}", va="center", ha=ha, fontsize=7.2, color="#c2410c", fontweight="bold")

    # Overlay key counter-trend exception points (diamonds)
    name_to_y = {t["transform"]: i for i, t in enumerate(rows_b)}
    exceptions_plot = [
        ("Core(O -> S)", -9.0, "BNOGe→BNSGe\nΔFWHM_EL=-9 nm", (-10.0, 0.35)),
        ("Core(S -> Se)", -8.0, "tFSBN→tFSeBN\nΔFWHM_PL=-8 nm", (-10.5, -0.45)),
        ("2x(H -> t-Bu)", -12.0, "BNML-363→362\nΔλ_PL=-12 nm", (-12.5, 0.35)),
    ]
    for tname, val, note, (tx, ty_off) in exceptions_plot:
        if tname in name_to_y:
            yi = name_to_y[tname]
            ax_b.scatter([val], [yi - bar_h / 2], marker="D", s=46, facecolor="#dc2626", edgecolor="white", linewidth=0.7, zorder=6)

    # Legend including exception diamond
    ax_b.scatter([], [], marker="D", s=46, facecolor="#dc2626", edgecolor="white", label="Counter-trend exception")

    # Clean callout box for counter-trend exceptions inside middle-right open area
    exc_box_text = (
        "Counter-Trend Exceptions (red ◆):\n"
        "• Core(O→S): BNOGe→BNSGe (ΔFWHM_EL -9 nm)\n"
        "• Core(S→Se): tFSBN→tFSeBN (ΔFWHM_PL -8 nm)\n"
        "• 2×t-Bu: DBADCzPh→DPC (ΔΔE_ST -0.06 eV)\n"
        "• O+O→S+S: DBNO→DBSN (ΔEQE -14.1 pp)"
    )
    ax_b.text(
        0.985, 0.34, exc_box_text,
        transform=ax_b.transAxes,
        ha="right", va="center",
        fontsize=6.9,
        color="#7f1d1d",
        bbox=dict(boxstyle="round,pad=0.32", facecolor="#fef2f2", edgecolor="#ef4444", linewidth=0.85, alpha=0.95),
        zorder=7,
    )

    ax_b.set_yticks(y_pos)
    ax_b.set_yticklabels(ylabels, fontsize=8.0)
    ax_b.set_xlim(-27, 38)
    ax_b.set_xlabel("Property Shift $\\Delta$ (nm)  [n = total pairs, x = cross-paper]")
    ax_b.set_title("(b) Cross-Paper RDKit MMP Property Shifts", fontweight="bold", loc="left", pad=8)
    ax_b.grid(True, axis="x", linestyle="--", alpha=0.35, color="#94a3b8", zorder=0)
    ax_b.legend(loc="upper left", fontsize=7.5, frameon=True, facecolor="white", framealpha=0.94, edgecolor="#cbd5e1")
    ax_b.spines["top"].set_visible(False)
    ax_b.spines["right"].set_visible(False)

    # =========================================================================
    # PANEL (c): Chemical-Space White-Space Heatmap (Core Family × Band)
    # =========================================================================
    ax_c = fig.add_subplot(gs[0, 2])

    families = [
        ("B/N (DABNA-type B1N2 / multi-B-N)", "B/N (DABNA)"),
        ("B/N/O (oxygen-bridged)", "B/N/O"),
        ("B/N/S (sulfur-bridged)", "B/N/S"),
        ("B/N/Se (selenium-bridged)", "B/N/Se"),
        ("C=O/N (DiKTa / carbonyl-bridged)", "C=O/N (DiKTa)"),
        ("Indolocarbazole / N-only MR (ICz)", "ICz (N-only)"),
    ]
    bands = [
        ("Deep-Blue (<470 nm)", "Deep-Blue\n(<470 nm)"),
        ("Sky-Blue (470–495 nm)", "Sky-Blue\n(470–495)"),
        ("Pure-Green (495–545 nm)", "Pure-Green\n(495–545)"),
        ("Yellow–Orange–Red (>545 nm)", "Yellow–Red\n(>545 nm)"),
    ]

    cell_lookup = {(c["core_family"], c["emission_band"]): c for c in M["whitespace_matrix"]["matrix"]}

    mat_n = np.zeros((len(families), len(bands)))
    for i, (fk, _) in enumerate(families):
        for j, (bk, _) in enumerate(bands):
            c = cell_lookup.get((fk, bk), {})
            mat_n[i, j] = np.log1p(c.get("n_molecules", 0))

    im = ax_c.imshow(mat_n, cmap="YlGnBu", aspect="auto", vmin=0, vmax=np.log1p(175))

    # Annotate every cell with n, LT, and maxEQE; highlight zero-LT / high-potential white-space cells
    top_ws_pairs = {
        ("C=O/N (DiKTa / carbonyl-bridged)", "Sky-Blue (470–495 nm)"),
        ("C=O/N (DiKTa / carbonyl-bridged)", "Deep-Blue (<470 nm)"),
        ("B/N/Se (selenium-bridged)", "Sky-Blue (470–495 nm)"),
        ("B/N/S (sulfur-bridged)", "Sky-Blue (470–495 nm)"),
        ("Indolocarbazole / N-only MR (ICz)", "Deep-Blue (<470 nm)"),
        ("B/N/Se (selenium-bridged)", "Deep-Blue (<470 nm)"),
        ("B/N/S (sulfur-bridged)", "Yellow–Orange–Red (>545 nm)"),
        ("B/N/Se (selenium-bridged)", "Pure-Green (495–545 nm)"),
    }

    for i, (fk, _) in enumerate(families):
        for j, (bk, _) in enumerate(bands):
            c = cell_lookup.get((fk, bk), {})
            n = c.get("n_molecules", 0)
            lt = c.get("n_lt_reported", 0)
            sen = c.get("n_sensitized_oled", 0)
            eqe = c.get("max_eqe_pct")

            is_dark = mat_n[i, j] > 2.85
            txt_color = "white" if is_dark else "#0f172a"
            eqe_str = f"EQE≤{eqe:.1f}%" if eqe is not None else "No OLED"
            cell_txt = f"n={n} | LT={lt}\n{eqe_str}"
            if (fk, bk) in top_ws_pairs:
                rect = patches.Rectangle(
                    (j - 0.48, i - 0.48), 0.96, 0.96,
                    linewidth=2.0, edgecolor="#ef4444", facecolor="none", linestyle="--", zorder=4
                )
                ax_c.add_patch(rect)
                gap_tag = "0 LT!" if lt == 0 else ("0 HF!" if sen == 0 else "LT=1")
                cell_txt = f"n={n} | {gap_tag}\n{eqe_str}"
                txt_color = "#fef08a" if is_dark else "#7f1d1d"

            ax_c.text(
                j, i, cell_txt,
                ha="center", va="center",
                fontsize=7.6,
                fontweight="bold" if (fk, bk) in top_ws_pairs else "normal",
                color=txt_color,
                zorder=5,
            )

    ax_c.set_xticks(np.arange(len(bands)))
    ax_c.set_xticklabels([b[1] for b in bands], fontsize=8.4)
    ax_c.set_yticks(np.arange(len(families)))
    ax_c.set_yticklabels([f[1] for f in families], fontsize=8.6, fontweight="bold")
    ax_c.set_title("(c) Chemical-Space White-Space Matrix", fontweight="bold", loc="left", pad=8)

    # Subtitle note for dashed red boxes
    ax_c.text(
        0.5, -0.118,
        "Red dashed boxes = High-potential white-space gaps (0 LT / 0 HF despite EQE ≥ 24–40%)",
        transform=ax_c.transAxes,
        ha="center", va="top",
        fontsize=7.9,
        fontweight="bold",
        color="#b91c1c",
    )

    # Light gridlines between cells
    ax_c.set_xticks(np.arange(-0.5, len(bands), 1), minor=True)
    ax_c.set_yticks(np.arange(-0.5, len(families), 1), minor=True)
    ax_c.grid(which="minor", color="white", linestyle="-", linewidth=1.6)
    ax_c.tick_params(which="minor", bottom=False, left=False)

    plt.savefig(OUT_PNG, dpi=300)
    if EXTRA_COPY_PNG:
        shutil.copy2(OUT_PNG, EXTRA_COPY_PNG)
    plt.close(fig)
    print(f"Saved 300 DPI dashboard to:\n  {OUT_PNG}")


if __name__ == "__main__":
    build_dashboard()
