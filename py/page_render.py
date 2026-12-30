"""Read-only PyMuPDF PDF page renderer writing strictly inside VeronicaChemWiki cache/reader."""
from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import sys

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stdin.reconfigure(encoding="utf-8")
import pymupdf

DEFAULT_CACHE_ROOT = Path(__file__).resolve().parents[1] / "cache" / "reader"


def validate_output_path(out_path: Path, cache_root: Path) -> Path:
    resolved_cache = cache_root.resolve()
    resolved_out = out_path.resolve()
    if resolved_out == resolved_cache or resolved_cache not in resolved_out.parents:
        raise ValueError(
            f"Output path '{resolved_out}' must reside strictly inside '{resolved_cache}'"
        )
    if resolved_out.suffix.lower() not in (".jpg", ".jpeg"):
        raise ValueError(f"Output path must be a .jpg/.jpeg file: '{resolved_out}'")
    return resolved_out


def render_page(
    pdf_path: Path,
    page_num: int,
    out_path: Path,
    *,
    dpi: int = 300,
    cache_root: Path = DEFAULT_CACHE_ROOT,
) -> dict:
    resolved_pdf = pdf_path.resolve(strict=True)
    if not resolved_pdf.is_file() or resolved_pdf.suffix.lower() != ".pdf":
        raise ValueError(f"Not a readable PDF file: '{resolved_pdf}'")

    resolved_out = validate_output_path(out_path, cache_root)
    if resolved_out.parent == resolved_pdf.parent:
        raise ValueError("Refusing to write rendered image into PDF directory")

    clamped_dpi = max(72, min(400, int(dpi)))

    pymupdf.TOOLS.mupdf_display_warnings(False)
    pymupdf.TOOLS.mupdf_display_errors(False)

    with pymupdf.open(str(resolved_pdf)) as doc:
        if not doc.is_pdf or doc.needs_pass:
            raise ValueError("PDF is encrypted or unreadable")
        total = int(doc.page_count)
        if page_num < 1 or page_num > total:
            return {
                "page": page_num,
                "total": total,
                "width": 0,
                "height": 0,
                "text": "",
                "image_path": None,
                "error": "page_out_of_range",
            }

        page = doc[page_num - 1]
        scale = clamped_dpi / 72.0
        # Guard against extreme canvas sizes on unusually large posters
        max_dim = max(1.0, page.rect.width, page.rect.height)
        if max_dim * scale > 4200:
            scale = 4200.0 / max_dim

        pix = page.get_pixmap(
            matrix=pymupdf.Matrix(scale, scale),
            colorspace=pymupdf.csRGB,
            alpha=False,
        )
        text = page.get_text("text", sort=True)[:64000]

        resolved_out.parent.mkdir(parents=True, exist_ok=True)
        tmp_path = resolved_out.with_name(f".{resolved_out.name}.{os.getpid()}.tmp")
        try:
            pix.save(str(tmp_path), output="jpeg", jpg_quality=90)
            os.replace(tmp_path, resolved_out)
        finally:
            if tmp_path.exists():
                tmp_path.unlink(missing_ok=True)

        return {
            "page": page_num,
            "total": total,
            "width": int(pix.width),
            "height": int(pix.height),
            "text": text,
            "image_path": str(resolved_out),
        }


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdf", type=Path, help="Input PDF path (read-only)")
    parser.add_argument("--page", type=int, help="1-indexed page number")
    parser.add_argument("--out", type=Path, help="Output JPEG path strictly inside cache/reader")
    parser.add_argument("--dpi", type=int, default=300, help="Render DPI (default 300)")
    parser.add_argument("--cache-root", type=Path, default=DEFAULT_CACHE_ROOT)
    parser.add_argument("positional", nargs="*", help="Optional positional: <pdf> <page> <out> [dpi]")
    args = parser.parse_args(argv)

    if args.pdf is None and len(args.positional) >= 3:
        args.pdf = Path(args.positional[0])
        args.page = int(args.positional[1])
        args.out = Path(args.positional[2])
        if len(args.positional) >= 4:
            args.dpi = int(args.positional[3])

    if args.pdf is None or args.page is None or args.out is None:
        parser.error("Provide --pdf, --page, and --out (or positional <pdf> <page> <out> [dpi]).")
    return args


def main() -> int:
    try:
        args = parse_args(sys.argv[1:])
        result = render_page(
            args.pdf,
            args.page,
            args.out,
            dpi=args.dpi,
            cache_root=args.cache_root,
        )
        json.dump(result, sys.stdout, ensure_ascii=False)
        return 0 if "error" not in result else 2
    except Exception as exc:
        json.dump({"error": str(exc)}, sys.stdout, ensure_ascii=False)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
