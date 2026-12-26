"""Check analysis of each raw interval, CSV export and rejection of corrupt input."""
import os,json,sys,csv,math
from pathlib import Path
from playwright.sync_api import sync_playwright
files=[Path(x).resolve() for x in sys.argv[1:]]
target=Path(os.environ.get('REVIEW','../Motacorn-Frame-Review.html')).resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu','--disable-dev-shm-usage'])
    p=browser.new_page(offline=True,viewport={'width':390,'height':844})
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(target)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.locator('#files').set_input_files(files)
    p.wait_for_function('n=>runs.length===n',arg=len(files))
    for i,path in enumerate(files):
        p.select_option('#runs',str(i))
        d=json.loads(path.read_text())
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert p.evaluate('active.rows.length')==d['frames']
        assert abs(float(p.evaluate('active.stats[0][1]'))-d['meanFPS'])<.0051
        assert p.evaluate('active.stats.at(-1)[1]')==d['over50']
        p.select_option('#filter','50')
        assert p.locator('#rows tr').count()==min(d['over50'],100)
        with p.expect_download() as dow:p.click('#csv')
        with open(dow.value.path(),newline='') as report:rows=list(csv.reader(report))
        assert len(rows)==d['frames']+1
        for i,row in enumerate(rows[1:]):
            assert int(row[0])==i+1 and float(row[3])==d['frameIntervalsMs'][i]
            if 'phases' in d:assert list(map(float,row[4:]))==d['phases'][i]
        print(path.name,d['frames'],'intervals and CSV rows checked')
    p.click('#clear')
    p.locator('#files').set_input_files({'name':'invalid.json','mimeType':'application/json','buffer':b'{"build": 25,"frames":30,"frameIntervalsMs":[10]}'})
    p.wait_for_selector('#error:not(:empty)')
    assert p.is_hidden('#content')
    p.click('#examples')
    print('Software examples',p.locator('#runs option').count())
    if p.locator('#runs option').count():
        assert p.evaluate('runs.every(r=>!r.eligible)')
        for w,h in [(1180,820),(1366,768)]:
            p.set_viewport_size(dict(width=w,height=h))
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    print('FRAME REVIEW PASS')
    browser.close()
