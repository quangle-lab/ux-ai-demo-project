"""Check that every insight uses only the tags in tags.md: one who/ tag and at most one step/ tag.

Run from the repo root: python3 insights/_tools/check-tags.py
It proves the tags are valid, not that they're right. Notes don't fail the check.
"""
import re
import sys
from collections import Counter
from pathlib import Path

hub = Path(__file__).resolve().parents[1]


def prop(text, key):
    found = re.search(rf"^{key}: \[(.*)\]$", text, re.M)
    return [v.strip() for v in found[1].split(",") if v.strip()] if found else []


page = (hub / "tags.md").read_text()
allowed = [f"step/{s}" for s in prop(page, "steps")] + [f"who/{w}" for w in prop(page, "who")]
problems, used = [], Counter()

if re.findall(r"^\| `(\w+/[\w-]+)` \|", page, re.M) != allowed:
    problems.append("tags.md: the tables don't match the `steps` and `who` properties")

files = sorted(hub.glob("IN-*.md"))
for file in files:
    tags = prop(file.read_text(), "tags")
    used.update(tags)
    problems += [f"{file.name}: {t} isn't in tags.md" for t in tags if t not in allowed]
    if sum(t.startswith("who/") for t in tags) != 1:
        problems.append(f"{file.name}: needs exactly one who/ tag")
    if sum(t.startswith("step/") for t in tags) > 1:
        problems.append(f"{file.name}: has more than one step/ tag")

print(f"{len(files)} insights checked, {len(problems)} problems")
print("\n".join(problems))
for tag in allowed:
    if used[tag] < 2 or used[tag] > len(files) / 3:
        print(f"Note: {tag} is on {used[tag]} of {len(files)} insights")
sys.exit(bool(problems))
