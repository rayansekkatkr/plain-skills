"""Checks every skill, then builds dist/<skill>.zip, the files attached to each release.

  python3 scripts/build.py          check, then write the zips
  python3 scripts/build.py --check  check only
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


PLUGIN = ROOT / "plugin"
skills = sorted(p for p in (PLUGIN / "skills").iterdir() if p.is_dir())
only_check = "--check" in sys.argv
if not only_check:
    (ROOT / "dist").mkdir(exist_ok=True)

for skill in skills:
    check_skill(skill)
    if not only_check:
        (ROOT / "dist" / f"{skill.name}.zip").write_bytes(build_zip(skill))

for readme in ("README.md", "README.fr.md"):
    page = (ROOT / readme).read_text(encoding="utf-8")
    for skill in skills:
        for needed in (f"plugin/skills/{skill.name}/SKILL.md", f"releases/latest/download/{skill.name}.zip"):
            if needed not in page:
                errors.append(f"{readme}: no link to {needed}")

for page in ROOT.rglob("*.md"):
    for launch in re.findall(r"\bnpx (?:-y )?(\S+)", page.read_text(encoding="utf-8")):
        if not re.search(r".@\d+\.\d+\.\d+$", launch):
            errors.append(f"{page.relative_to(ROOT)}: npx {launch} needs an exact version, or the plugin directory refuses it")
    if "node_modules" not in page.parts:
        check_links(page)

# The plugin directory only takes text and images from a publisher who is not verified.
for file in PLUGIN.rglob("*"):
    if file.is_file():
        name = file.relative_to(ROOT)
        if file.suffix not in {".md", ".json", ".png"} and file.name != "LICENSE":
            errors.append(f"{name}: the plugin directory refuses this kind of file, keep it outside plugin/")
        if file.suffix == ".md":
            text = file.read_text(encoding="utf-8")
            if re.search(r"\b(npx|npm install|pip install|bunx|uvx) ", text):
                errors.append(f"{name}: link to the tool's page instead of an install command")
            if re.search(r"(?<![`\w/.])@\w", text):
                errors.append(f"{name}: put a backtick before each @")

if errors:
    sys.exit("\n".join(errors))
print(f"{len(skills)} skills are fine.")
