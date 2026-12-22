"""Checks every skill, then builds downloads/<skill>.zip.

  python3 scripts/build.py          check, then write the zips
  python3 scripts/build.py --check  check only, and fail if a zip is out of date
"""
import io
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r"\]\((?!https?://|#|mailto:)([^)?#]+)")
errors = []


def check_skill(folder: Path) -> None:
    text = (folder / "SKILL.md").read_text(encoding="utf-8")
    head = re.match(r"---\nname: (.+)\ndescription: (.+)\n---\n", text)
    if not head:
        errors.append(f"{folder.name}: the top of SKILL.md must hold a name and a description")
        return
    name, description = head.groups()
    if name != folder.name or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) or len(name) > 64:
        errors.append(f"{folder.name}: wrong name '{name}'")
    if len(description) > 200:
        errors.append(f"{folder.name}: description has {len(description)} characters, the Claude app accepts 200")
    if ": " in description or re.search(r"[<>]", description):
        errors.append(f"{folder.name}: no ': ', '<' or '>' in a description")
    for file in folder.iterdir():
        if file.suffix != ".md":
            errors.append(f"{folder.name}: {file.name} is not a .md file, Bolt only documents those")


def check_links(page: Path) -> None:
    text = re.sub(r"```.*?```", "", page.read_text(encoding="utf-8"), flags=re.S)
    targets = LINK.findall(text) + re.findall(r'(?:src|href)="(?!https?://)([^"]+)"', text)
    for target in targets:
        if not (page.parent / target).exists():
            errors.append(f"{page.relative_to(ROOT)}: broken link to {target}")


def build_zip(folder: Path) -> bytes:
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w", zipfile.ZIP_STORED) as archive:
        for file in sorted(folder.iterdir()):
            info = zipfile.ZipInfo(f"{folder.name}/{file.name}", (2026, 1, 1, 0, 0, 0))
            info.external_attr = 0o644 << 16
            archive.writestr(info, file.read_bytes())
    return data.getvalue()


skills = sorted(p for p in (ROOT / "skills").iterdir() if p.is_dir())
only_check = "--check" in sys.argv
(ROOT / "downloads").mkdir(exist_ok=True)

for skill in skills:
    check_skill(skill)
    target = ROOT / "downloads" / f"{skill.name}.zip"
    content = build_zip(skill)
    if not only_check:
        target.write_bytes(content)
    elif not target.exists() or target.read_bytes() != content:
        errors.append(f"downloads/{skill.name}.zip is out of date, run: python3 scripts/build.py")

for readme in ("README.md", "README.fr.md"):
    page = (ROOT / readme).read_text(encoding="utf-8")
    errors += [f"{readme}: {s.name} is missing" for s in skills if f"skills/{s.name}/SKILL.md" not in page]

for page in ROOT.rglob("*.md"):
    if "node_modules" not in page.parts:
        check_links(page)

if errors:
    sys.exit("\n".join(errors))
print(f"{len(skills)} skills are fine.")
