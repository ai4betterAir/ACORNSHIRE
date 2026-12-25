"""Run against a local Spoolwing server with Python Playwright and Chromium."""
import os
import sys
from playwright.sync_api import sync_playwright

def launch(p):
    return p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--use-gl=angle', '--ignore-gpu-blocklist'])
url = os.environ.get('SPOOLWING_URL', 'http://127.0.0.1:4173/')
errors = []

def new(b, w, h, touch):
    pg = b.new_page(viewport={'width': w, 'height': h}, has_touch=touch)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.set_default_timeout(14000)
    pg.goto(url+"spoolwing.html")

    def click(a):
        el = pg.locator('[data-do="' + a + '"]:visible').last
        el.tap() if touch else el.click()
    return (pg, click)

def check(b, name, w, h):
    pg, c = new(b, w, h, name != 'pc')
    print(name, 'start', flush=True)
    for a in ['audio', 'audio', 'create', 'nameMoss', 'courier', 'left', 'right', 'item0', 'colour2', 'item4', 'colour3', 'item1', 'colour4', 'wear', 'explore', 'fav2', 'tab2']:
        c(a)
    assert pg.locator('article').count() == 1
    for a in ['tab0', 'game0', 'pause', 'close', 'pause', 'return', 'back', 'island', 'house', 'decorate', 'decor2', 'storage', 'close', 'back', 'studio', 'part4']:
        c(a)
    if name == 'pc':
        pg.mouse.click(0.45 * w, 0.48 * h)
    else:
        pg.touchscreen.tap(0.45 * w, 0.48 * h)
    count = pg.locator('.count').inner_text()
    assert count.startswith('9'), count
    for a in ['rotate', 'undo', 'redo', 'delete', 'undo', 'save', 'test', 'pause', 'return', 'back', 'settings', 'exit']:
        c(a)
    pg.reload()
    c('signin')
    c('nameMoss')
    data = pg.evaluate("JSON.parse(localStorage.getItem('spoolwing.1')).players.Moss")
    assert data['look'] == [2, 4, 1, 0, 3] and data['decor'] == 2 and (len(data['course']) == 9) and (data['favs'] == [2]), data
    print(name, 'profile, wardrobe, favourites, navigation, decor, studio, persistence PASS', errors, flush=True)
    pg.close()

def rooms(b):
    a, c = new(b, 800, 480, False)
    d, k = new(b, 450, 790, True)
    c('guest')
    c('room')
    c('host')
    code = a.locator('strong').inner_text()
    k('guest')
    k('room')
    d.locator('#code').fill(code)
    k('join')
    a.wait_for_function("document.querySelector('#roster')?.textContent.includes('Moss')")
    print('Joined two players', flush=True)
    c('run')
    a.wait_for_selector('progress')
    print('relay leg 1', flush=True)
    d.wait_for_selector('progress', timeout=85000)
    print('relay leg 2', flush=True)
    a.get_by_text('Team flight complete').wait_for(timeout=85000)
    d.get_by_text('Team flight complete').wait_for(timeout=15000)
    print('both finished', a.locator('dialog').inner_text(), flush=True)
    c('endroom')
    c('leave')
    a.close()
    d.close()
with sync_playwright() as p:
    b = launch(p)
    for v in [('pc', 1280, 720), ('phone', 390, 844), ('tablet', 1024, 768)]:
        if len(sys.argv) == 1 or v[0] in sys.argv:
            check(b, *v)
    if len(sys.argv) == 1 or 'rooms' in sys.argv:
        rooms(b)
    b.close()
    assert not errors, errors
