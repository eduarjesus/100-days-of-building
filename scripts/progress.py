"""Calculate evidenced progress and build the static project directory."""
import json
import re
from html import escape
from pathlib import Path
from shutil import copyfile

ROOT = Path(__file__).resolve().parents[1]
REMOTE = "https://github.com/eduarjesus/100-days-of-building/tree/main/"
GROUPS = {"D": "Daily", "B": "Optional", "I": "Integration"}


def completed(folder):
    def has_code(path):
        return any(p.is_file() and p.suffix in {".py", ".js", ".mjs", ".ts", ".c", ".sh", ".sql", ".html"}
                   and p.stat().st_size for p in path.rglob("*"))
    checks = re.findall(r"^- \[([ xX])\]", (folder / "tests/Acceptance.md").read_text(), re.M)
    return bool(checks and " " not in checks and has_code(folder / "src") and has_code(folder / "tests"))


def catalog():
    items = []
    for path in [*ROOT.glob("labs/*/*/examples/case.json"), *ROOT.glob("standalone/*/examples/case.json")]:
        folder = path.parents[1]
        tag = json.loads(path.read_text())["id"]
        title = (folder / "Manual/README.md").read_text().splitlines()[0].split(" · ", 1)[1]
        items.append((tag, folder.relative_to(ROOT).as_posix(), title, completed(folder)))
    return sorted(items, key=lambda r: (list(GROUPS).index(r[0][0]), r[0]))


def build():
    items = catalog()
    counts = {}
    for key, label in GROUPS.items():
        subset = [done for tag, _, _, done in items if tag.startswith(key)]
        counts[label] = f"{sum(subset)}/{len(subset)}"
    summary = " · ".join(f"**{label}** {value}" for label, value in counts.items())
    summary += " completed with source, tests and checked acceptance criteria."
    readme = ROOT / "README.md"
    original = readme.read_text()
    changed, matches = re.subn(r"<!-- progress:start -->.*?<!-- progress:end -->",
                               f"<!-- progress:start -->\n{summary}\n<!-- progress:end -->", original, flags=re.S)
    if matches != 1:
        raise ValueError("Expected exactly one progress section")
    if original != changed:
        readme.write_text(changed)

    out = ROOT / "_site"
    out.mkdir(exist_ok=True)
    rows = []
    # Publish only the browser assets allowed for each verified demo.
    demos = {"D01": ("index.html", "main.js", "sort.js", "style.css")}
    for tag, path, title, done in items:
        href = REMOTE + escape(path, quote=True)
        status = "Completed" if done else "Planned"
        demo = ""
        if done and tag in demos:
            target = out / "demos" / tag.lower()
            target.mkdir(parents=True, exist_ok=True)
            for name in demos[tag]:
                copyfile(ROOT / path / "src" / name, target / name)
            demo = f'<a href="demos/{tag.lower()}/" lang="es">Probar la demo →</a>'
        rows.append(f'<li data-group="{tag[0]}"><small>{tag} / {status}</small>'
                    f'<h2><a href="{href}">{escape(path.split("/")[-1])}</a></h2>'
                    f'<p lang="es">{escape(title)}</p><a lang="es" href="{href}/Manual">Abrir manual →</a>{demo}</li>')
    page = (ROOT / "site/template.html").read_text()
    page = page.replace("{{cards}}", "\n".join(rows)).replace("{{daily}}", counts["Daily"])
    page = page.replace("{{total}}", str(len(items)))
    (out / "index.html").write_text(page)
    copyfile(ROOT / "assets/banner.svg", out / "banner.svg")
    print(summary)


if __name__ == "__main__":
    build()
