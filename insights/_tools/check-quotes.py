"""Check that every interview quote in the insights matches its turn in themes.md, word for word.

Run from the repo root: python3 insights/_tools/check-quotes.py
Ignores spacing, letter case, quote marks and bold. "(…)" marks a cut, so each part is checked on its own.
"""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
themes = (root / "020_discover/themes.md").read_text()


def plain(text):
    return re.sub(r"\s+", " ", re.sub(r'[“”"*]', "", text)).lower()


turns = {m[1]: plain(m[2]) for m in re.finditer(r"^- \*\*(P\d\d-\d{3})\*\*:?(.*?)(?=^- \*\*P|^#|\Z)", themes, re.M | re.S)}
checked, problems = 0, []

for file in sorted((root / "insights").glob("IN-*.md")):
    text = file.read_text()
    listed = {key: re.search(rf"^{key}: \[(.*)\]", text, re.M)[1].split(", ") for key in ("quotes", "sources")}
    quotes = re.findall(r'\*\*(R\d+-I\d\d-\d{3})\*\*.*?<br>\n  "(.*?)"<br>', text)
    interviews = [c for c in listed["quotes"] if re.match(r"R\d+-I", c)]
    if [code for code, _ in quotes] != interviews:
        problems.append(f"{file.name}: the `quotes` property doesn't match the quotes on the page")
    if {code.rsplit("-", 1)[0] for code in interviews} != {s for s in listed["sources"] if re.match(r"R\d+-I", s)}:
        problems.append(f"{file.name}: the `sources` property doesn't match its quotes")
    for code, quote in quotes:
        checked += 1
        turn = turns.get(re.sub(r"R\d+-I", "P", code))
        if turn is None:
            problems.append(f"{file.name}: {code} isn't in themes.md")
        elif any(plain(part).strip(" .,") not in turn for part in quote.split("(…)")):
            problems.append(f"{file.name}: {code} doesn't match its turn")

print(f"{checked} quotes checked, {len(problems)} problems")
print("\n".join(problems))
sys.exit(bool(problems))
