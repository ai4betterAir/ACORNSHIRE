"""Embed the unmodified game in an offline frame test."""
import json
from pathlib import Path
page=Path('../Motacorn-25.html').read_text()
template=Path('tests/motacorn-device.html').read_text()
Path('../Motacorn-25-Frame-Test.html').write_text(template.replace('__MOTACORN_PAGE__',json.dumps(page).replace('<',r'\u003c')))
