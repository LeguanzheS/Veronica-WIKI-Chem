"""Playwright Chromium E2E & Visual QA Suite for /discover (科研发现台) in Veronica WIKI (Chem)."""
from __future__ import annotations

import argparse
import os
import subprocess
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT_DIR = Path(__file__).resolve().parents[2]
DEFAULT_SCREENSHOT_DIR = Path(tempfile.gettempdir()) / "veronica_chem_discover_e2e"


def http_get_status(url: str) -> int:
    req = urllib.request.Request(url)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status
    except urllib.error.HTTPError as exc:
        return exc.code


def wait_for_server(base_url: str, proc: subprocess.Popen | None, timeout_s: float = 30.0) -> None:
    deadline = time.time() + timeout_s
    last_err = None
    while time.time() < deadline:
        if proc is not None and proc.poll() is not None:
            raise RuntimeError(f"Server exited prematurely with code {proc.returncode}")
        try:
            if http_get_status(f"{base_url}/") == 200:
                return
        except Exception as exc:
            last_err = exc
        time.sleep(0.25)
    raise RuntimeError(f"Timed out waiting for server at {base_url}: {last_err}")


def run_discover_e2e(base_url: str, screenshot_dir: Path) -> list[str]:
    results: list[str] = []
    screenshot_dir.mkdir(parents=True, exist_ok=True)
    pareto_shot = screenshot_dir / "discover_pareto_tab.png"
    ws_shot = screenshot_dir / "discover_whitespace_hypotheses.png"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        console_errors: list[str] = []
        page_errors: list[str] = []
        bad_responses: list[str] = []

        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "response",
            lambda resp: bad_responses.append(f"{resp.status} {resp.url}")
            if resp.status >= 400 and "favicon" not in resp.url
            else None,
        )

        # 1. Navigate to / -> click "科研发现台" nav link -> /discover
        resp = page.goto(f"{base_url}/", wait_until="networkidle")
        assert resp is not None and resp.status == 200, f"Homepage failed: {resp.status if resp else None}"
        nav_link = page.locator("header nav a:has-text('科研发现台'), nav a[href='/discover']").first
        assert nav_link.count() == 1 and nav_link.is_visible(), "Top nav missing '科研发现台' link"
        nav_link.click()
        page.wait_for_load_state("networkidle")
        assert page.url.rstrip("/").endswith("/discover"), f"Expected /discover URL, got {page.url}"
        html = page.content()
        assert "/moegirl-demo" not in html, "Legacy /moegirl-demo leaked on /discover"
        assert "[object Object]" not in html, "[object Object] leaked on /discover"
        assert "科研发现台" in page.inner_text("h1"), "Missing H1 '科研发现台'"
        results.append("Navigation / -> 科研发现台 -> /discover + clean SSR HTML: PASS")

        # 2. Tab 1 (pareto): SVG scatter points + BT.2020 zones + filter pills + Split Reader
        scatter_svg = page.locator("#discover-scatter-mount svg.discover-scatter-svg")
        assert scatter_svg.count() == 1 and scatter_svg.is_visible(), "Pareto SVG scatter plot not rendered"
        assert scatter_svg.locator(".discover-zone-blue").count() == 1, "BT.2020 Deep-Blue zone missing"
        assert scatter_svg.locator(".discover-zone-green").count() == 1, "BT.2020 Pure-Green zone missing"
        initial_dots = scatter_svg.locator(".discover-scatter-dot").count()
        assert initial_dots >= 20, f"Expected >=20 scatter points, got {initial_dots}"

        # Capture Tab 1 full-window screenshot (1440x900)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(150)
        page.screenshot(path=str(pareto_shot), full_page=False)

        # Test filter pills
        for flt in ("deep_blue", "pure_green", "low_rolloff", "fast_krisc_light", "lifetime_jumps", "all"):
            pill = page.locator(f"[data-pareto-filter='{flt}']")
            assert pill.count() == 1, f"Missing pareto filter pill: {flt}"
            pill.click()
            page.wait_for_timeout(120)
            assert "is-active" in (pill.get_attribute("class") or ""), f"Filter pill {flt} not marked active"
            rows = page.locator("#pareto-table-tbody tr").count()
            assert rows >= 1, f"Pareto table empty for filter {flt}"

        # Click a #page=N button to open right-hand slide-out Split Reader
        reader_btn = page.locator("#discover-panel-pareto a.discover-reader-btn[data-reader-file][data-reader-page]").first
        assert reader_btn.count() == 1, "No Split Reader #page=N button in Pareto tab"
        reader_btn.scroll_into_view_if_needed()
        reader_btn.click()
        page.wait_for_timeout(800)
        drawer = page.locator("#split-reader, .split-reader-drawer, [data-split-reader]").first
        assert drawer.count() == 1 and drawer.is_visible(), "Right slide-out Split Reader did not open on #page=N click"
        drawer_img = drawer.locator("img").first
        assert drawer_img.count() == 1, "Split Reader missing page image"
        page.wait_for_function(
            "el => el && el.complete && el.naturalWidth > 0",
            arg=drawer_img.element_handle(),
            timeout=15000,
        )
        close_btn = drawer.locator("#split-reader-close, .split-reader-close, button[aria-label*='关闭'], button:has-text('关闭')").first
        if close_btn.count() > 0 and close_btn.is_visible():
            close_btn.click()
            page.wait_for_timeout(200)
        else:
            page.keyboard.press("Escape")
            page.wait_for_timeout(200)
        results.append(f"Tab 1 (pareto) SVG scatter ({initial_dots} pts) + BT.2020 zones + 6 filter pills + Split Reader: PASS")

        # 3. Tab 2 (mmp): transformation bars + metric switcher + paired 2D SVG exception cards
        page.locator("[data-discover-tab='mmp']").click()
        page.wait_for_timeout(200)
        mmp_panel = page.locator("#discover-panel-mmp")
        assert mmp_panel.is_visible(), "Tab 2 (mmp) panel not visible"
        bar_rows = mmp_panel.locator(".discover-mmp-row").count()
        assert bar_rows >= 8, f"Expected >=8 MMP transformation bars, got {bar_rows}"
        for metric in ("d_fwhm_pl", "d_eqe_max", "krisc_fold", "d_lam_pl"):
            mpill = mmp_panel.locator(f"[data-mmp-metric='{metric}']")
            assert mpill.count() == 1, f"Missing MMP metric pill {metric}"
            mpill.click()
            page.wait_for_timeout(100)
            assert mmp_panel.locator(".discover-mmp-row").count() >= 8

        ex_cards = mmp_panel.locator(".discover-exception-card")
        assert ex_cards.count() >= 4, f"Expected >=4 MMP exception cards, got {ex_cards.count()}"
        first_pair_imgs = ex_cards.first.locator("img.discover-mol-svg")
        assert first_pair_imgs.count() == 2, f"Expected 2 paired SVG images in exception card, got {first_pair_imgs.count()}"
        ex_cards.first.scroll_into_view_if_needed()
        page.wait_for_timeout(400)
        for i in range(2):
            page.wait_for_function(
                "el => el && el.complete && el.naturalWidth > 0",
                arg=first_pair_imgs.nth(i).element_handle(),
                timeout=10000,
            )
        results.append(f"Tab 2 (mmp) {bar_rows} transformation bars + {ex_cards.count()} paired 2D SVG exception cards: PASS")

        # 4. Tab 3 (whitespace): 7x4 heatmap with red-dashed gap cells + detail panel
        page.locator("[data-discover-tab='whitespace']").click()
        page.wait_for_timeout(200)
        ws_panel = page.locator("#discover-panel-whitespace")
        assert ws_panel.is_visible(), "Tab 3 (whitespace) panel not visible"
        all_cells = ws_panel.locator(".discover-hm-cell")
        assert all_cells.count() == 28, f"Expected 7x4=28 heatmap cells, got {all_cells.count()}"
        gap_cells = ws_panel.locator(".discover-hm-cell.is-gap")
        assert gap_cells.count() >= 5, f"Expected >=5 red-dashed gap cells, got {gap_cells.count()}"

        # Click a gap cell and confirm detail panel populates with real molecules
        target_gap = gap_cells.nth(1) if gap_cells.count() > 1 else gap_cells.first
        target_gap.click()
        page.wait_for_timeout(200)
        ws_detail = page.locator("#discover-ws-detail")
        assert ws_detail.locator("tbody tr").count() >= 1, "Clicking gap cell did not populate real molecules in detail panel"
        assert ws_detail.locator("a.discover-mol-link").count() >= 1, "Gap detail panel missing molecule links"

        # Capture Tab 3 heatmap + detail screenshot (1440x900)
        ws_panel.scroll_into_view_if_needed()
        page.wait_for_timeout(150)
        page.screenshot(path=str(ws_shot), full_page=False)
        results.append(f"Tab 3 (whitespace) 7x4 heatmap (28 cells, {gap_cells.count()} gap cells) + clickable molecule inspector: PASS")

        # 5. Tab 4 (hypotheses): H1-H3 cards + conflict radar
        page.locator("[data-discover-tab='hypotheses']").click()
        page.wait_for_timeout(200)
        hypo_panel = page.locator("#discover-panel-hypotheses")
        assert hypo_panel.is_visible(), "Tab 4 (hypotheses) panel not visible"
        for hid in ("H1", "H2", "H3"):
            card = hypo_panel.locator(f".discover-hypo-card[data-hypothesis-id='{hid}']")
            assert card.count() == 1 and card.is_visible(), f"Missing Hypothesis Card {hid}"
            assert card.locator("a.discover-reader-btn").count() >= 1, f"Hypothesis Card {hid} missing #page=N evidence button"
        conflict_rows = hypo_panel.locator("table.discover-table tbody tr").count()
        assert conflict_rows >= 5, f"Expected >=5 conflict radar rows, got {conflict_rows}"
        results.append(f"Tab 4 (hypotheses) H1-H3 structured cards + conflict radar ({conflict_rows} rows): PASS")

        # 6. Zero console/page JS errors & zero >=400 asset requests
        assert not page_errors, f"Uncaught page JS errors: {page_errors}"
        assert not console_errors, f"Browser console.error messages: {console_errors}"
        assert not bad_responses, f"HTTP >= 400 responses: {bad_responses}"
        results.append("Zero browser console/page JS errors & zero >=400 asset requests: PASS")

        browser.close()

    assert pareto_shot.exists() and pareto_shot.stat().st_size > 10_000, f"Missing screenshot {pareto_shot}"
    assert ws_shot.exists() and ws_shot.stat().st_size > 10_000, f"Missing screenshot {ws_shot}"
    results.append(f"Screenshots captured: {pareto_shot.name}, {ws_shot.name}: PASS")
    return results


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default=None, help="Existing server URL; if omitted, starts node src/server.js")
    parser.add_argument("--port", type=int, default=4639, help="Test port when spawning server (default: 4639)")
    parser.add_argument("--screenshot-dir", default=str(DEFAULT_SCREENSHOT_DIR), help="Directory to save QA screenshots")
    args = parser.parse_args()

    proc: subprocess.Popen | None = None
    base_url = args.base_url

    try:
        if base_url is None:
            base_url = f"http://127.0.0.1:{args.port}"
            env = os.environ.copy()
            env["PORT"] = str(args.port)
            env["HOST"] = "127.0.0.1"
            proc = subprocess.Popen(
                ["node", "--disable-warning=ExperimentalWarning", "src/server.js"],
                cwd=str(ROOT_DIR),
                env=env,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
            wait_for_server(base_url, proc, timeout_s=30.0)

        results = run_discover_e2e(base_url, Path(args.screenshot_dir))
        for line in results:
            print(f"[PASS] {line}")
        return 0
    finally:
        if proc is not None and proc.poll() is None:
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )


if __name__ == "__main__":
    raise SystemExit(main())
