"""Embed the game in a portable copy of the public benchmark."""
import json
from pathlib import Path

page = Path("../Motacorn-25.html").read_text()
template = Path("motacorn-test.html").read_text()
marker = "const embeddedGame = null;"
assert template.count(marker) == 1
source = json.dumps(page).replace("<", r"\u003c")
output = template.replace(marker, "const embeddedGame = " + source + ";")
Path("../Motacorn-25-Frame-Test.html").write_text(output)
