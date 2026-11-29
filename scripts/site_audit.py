#!/usr/bin/env python3
"""Read-only source audit for the Elarumi Jekyll website.

Checks page routes, internal page references, report-version consistency,
and baseline responsive/accessibility safeguards. It does not edit files
or claim to replace a rendered-browser accessibility/visual review.
"""
from pathlib import Path
import re
import sys

ROOT = Path(".")
DOCS = ROOT / "docs"
LAYOUT = DOCS / "_layouts" / "default.html"
STYLES = DOCS / "assets" / "main.scss"
EXPECTED_CURRENT_VERSION = "1.3"

errors = []
warnings = []
pages = {}
route_sources = {}

def fail(message):
    errors.append(message)
    print(f"FAIL: {message}")

def warn(message):
    warnings.append(message)
    print(f"WARN: {message}")

def passed(message):
    print(f"PASS: {message}")

# 1. Discover Jekyll pages and ensure their routes are unique.
for path in sorted(DOCS.rglob("*.md")):
    if any(part.startswith("_") for part in path.relative_to(DOCS).parts):
        continue
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        continue
    match = re.search(r"(?ms)^---\s*\n(.*?)\n---\s*(?:\n|$)", text)
    if not match:
        fail(f"Malformed YAML front matter: {path}")
        continue
    front = match.group(1)
    permalink = re.search(r"(?m)^permalink:\s*[\"']?([^\"'\n]+)", front)
    if permalink:
        route = permalink.group(1).strip()
    else:
        route = "/" + str(path.relative_to(DOCS).with_suffix("")) + "/"
    if route in route_sources:
        fail(f"Duplicate page route {route}: {route_sources[route]} and {path}")
    else:
        route_sources[route] = path
    pages[path] = text

if pages:
    passed(f"Discovered {len(pages)} Markdown pages with Jekyll front matter.")
else:
    fail("No Jekyll Markdown pages found.")

# 2. Validate local page routes used in Markdown and layout Liquid links.
routes = set(route_sources)
missing = []
for path, text in pages.items():
    for target in re.findall(r"\]\(\{\{\s*'([^']+)'\s*\|\s*relative_url\s*\}\}\)", text):
        route = target if target.endswith("/") or target.endswith(".xml") else target + "/"
        if route not in routes and route not in {"/feed.xml"}:
            missing.append((path, route))
for source in [LAYOUT]:
    if source.exists():
        text = source.read_text(encoding="utf-8")
        for target in re.findall(r"\{\{\s*'([^']+)'\s*\|\s*relative_url\s*\}\}", text):
            route = target if target.endswith("/") or target.endswith(".xml") else target + "/"
            if route not in routes and route not in {"/feed.xml"}:
                missing.append((source, route))
    else:
        fail(f"Missing layout: {source}")
for path, route in missing:
    fail(f"Internal route {route} referenced by {path} has no matching page.")
if not missing:
    passed("All discovered internal page routes resolve to a page or the RSS feed.")

# 3. Check the current report version in key publication surfaces.
version_checks = {
    DOCS / "report.md": r"\*\*Version:\*\*\s*Public edition " + re.escape(EXPECTED_CURRENT_VERSION),
    DOCS / "transparency.md": r"\*\*Public edition " + re.escape(EXPECTED_CURRENT_VERSION),
    DOCS / "corrections.md": r"current published report is \[Public edition " + re.escape(EXPECTED_CURRENT_VERSION),
    ROOT / "README.md": r"public edition " + re.escape(EXPECTED_CURRENT_VERSION),
    DOCS / "_layouts" / "default.html": r"PUBLIC REPORT " + re.escape(EXPECTED_CURRENT_VERSION),
}
for path, pattern in version_checks.items():
    if not path.exists():
        fail(f"Missing version reference file: {path}")
    elif re.search(pattern, path.read_text(encoding="utf-8"), re.IGNORECASE):
        passed(f"Current report edition {EXPECTED_CURRENT_VERSION} is reflected in {path}.")
    else:
        fail(f"{path} does not identify public report edition {EXPECTED_CURRENT_VERSION}.")

# 4. Baseline accessibility and responsive-design safeguards.
if LAYOUT.exists():
    layout = LAYOUT.read_text(encoding="utf-8")
    checks = {
        "skip link": 'class="skip-link"' in layout,
        "main landmark": '<main id="main-content"' in layout,
        "labelled main navigation": 'aria-label="Main navigation"' in layout,
        "labelled theme control": 'aria-label="Switch colour theme"' in layout,
        "language attribute": '<html lang=' in layout,
        "viewport meta": 'name="viewport"' in layout,
    }
    for label, ok in checks.items():
        (passed if ok else fail)(f"Accessibility baseline: {label}.")
if STYLES.exists():
    css = STYLES.read_text(encoding="utf-8")
    responsive = bool(re.search(r"@media\s*\([^)]*(?:max-width|min-width)", css))
    table_overflow = "overflow-x:auto" in css and ".article-content table" in css
    focus = ":focus-visible" in css
    for label, ok in [
        ("responsive media queries", responsive),
        ("horizontally scrollable article tables", table_overflow),
        ("visible keyboard focus styles", focus),
    ]:
        (passed if ok else fail)(f"Design baseline: {label}.")
else:
    fail(f"Missing stylesheet: {STYLES}")

# 5. Flag obvious unresolved placeholders without treating examples as errors.
for path in [DOCS / "apply.md", DOCS / "admin.md"]:
    if path.exists():
        text = path.read_text(encoding="utf-8")
        if re.search(r"YOUR_WORKER_URL|REPLACE_WITH_WORKER|example\.workers\.dev", text, re.I):
            warn(f"{path} still contains a Worker URL placeholder; this is expected until deployment is complete.")

print()
print(f"Audit summary: {len(errors)} error(s), {len(warnings)} warning(s).")
print("This is a source-level audit. It does not visually inspect mobile layouts or calculate rendered colour contrast.")
sys.exit(1 if errors else 0)
