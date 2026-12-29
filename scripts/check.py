"""Check the curriculum structure and its relative Markdown links, offline."""
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
projects = sorted([*root.glob("labs/*/*/docs/Brief.md"), *root.glob("standalone/*/docs/Brief.md")])
errors = []
ids = set()
index = (root / "README.md").read_text(encoding="utf-8")
guide_index = (root / "docs/Manuales.md").read_text(encoding="utf-8")
for brief in projects:
    folder = brief.parents[1]
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", folder.name):
        errors.append(f"Folder name: {folder}")
    for name in ["src", "tests", "docs", "examples", "Manual"]:
        if not (folder / name).is_dir():
            errors.append(f"Missing directory: {folder / name}")
    for name in ["README.md", "tests/Acceptance.md", ".gitignore"]:
        if not (folder / name).is_file():
            errors.append(f"Missing file: {folder / name}")
    if f"({folder.relative_to(root)}/README.md)" not in index:
        errors.append(f"Missing from index: {folder}")
    try:
        case = json.loads((folder / "examples/case.json").read_text(encoding="utf-8"))
        if case["project"] != folder.name or not all(case[k] for k in ("input", "expected", "edge_case")):
            errors.append(f"Invalid example: {folder}")
        ids.add(case["id"])
        guide = (folder / "Manual/README.md").read_text(encoding="utf-8")
        overview = (folder / "README.md").read_text(encoding="utf-8")
        if not guide.startswith(f"# {case['id']} · ") or "(Manual/README.md)" not in overview:
            errors.append(f"Check manual ID or project link: {folder}")
        if len(re.findall(r"^\d+\. ", guide, re.M)) < 4:
            errors.append(f"Incomplete instructions: {folder}")
        if f"(../{folder.relative_to(root)}/Manual/README.md)" not in guide_index:
            errors.append(f"Missing from manual index: {folder}")
    except (ValueError, KeyError, OSError) as exc:
        errors.append(f"{folder}: {exc}")
expected = {f"{prefix}{i:02}" for prefix, n in [("D",60), ("B",20), ("I",2)] for i in range(1,n+1)}
if len(projects) != len(expected) or ids != expected:
    errors.append(f"Check project count and IDs: {ids ^ expected}")
links = 0
for md in root.rglob("*.md"):
    if any(part in {".git","node_modules",".venv"} for part in md.parts):
        continue
    for href in re.findall(r"\]\(([^)]+)\)", md.read_text(encoding="utf-8")):
        if href.startswith(("https:", "http:", "mailto:", "#")):
            continue
        links += 1
        if not (md.parent / href.split("#")[0]).exists():
            errors.append(f"{md}: {href}")
if errors:
    sys.exit("\n".join(errors))
print(f"OK: {len(ids)} project briefs, manuals and examples, {links} local links.")
