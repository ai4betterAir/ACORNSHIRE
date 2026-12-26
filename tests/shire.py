"""Browser coverage for the Shire library, shared play, bots and SPOOLWING links."""
import os,sys,re
from playwright.sync_api import sync_playwright
BASE=os.getenv('SHIRE_URL','http://127.0.0.1:4173/')

def run(b,name,w,h):
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,device_scale_factor=.5,reduced_motion="reduce")
 p.set_default_timeout(38000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text[:180]) if e.type=='error' else None)
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 def click(selector):
  item=p.locator(selector)
  if touch:item.tap()
  else:item.click()
 def layout():
  p.evaluate('document.fonts.ready')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),p.url
  p.wait_for_function('[...document.images].filter(i=>i.offsetWidth).every(i=>i.naturalWidth>0)')
 def square(i):click(f'#table button:nth-child({i+1})')
 def add():
  a,b=map(int,re.findall(r'\d+',p.locator('.sum').inner_text()))
  assert 0<a<=30 and 0<b<=30
  click('[aria-label="Answer '+str(a+b)+'"]')
 p.goto(BASE)
 p.wait_for_selector('article');layout()
 assert p.locator('article').count()==7
 assert p.locator('[data-id=motacorn] a').get_attribute('href')=='motacorn.html'
 click('#help');click('dialog button')
 click('#feature .heart');click('[data-id=tic] .heart')
 click('#savedNav')
 p.wait_for_selector('article[data-id=spoolwing]');p.reload()
 p.wait_for_selector('article[data-id=spoolwing]')
 assert p.locator('article').count()==2
 click('[data-id=tic] .heart');click('[data-id=spoolwing] .heart')
 p.wait_for_selector('#empty')
 click('#allNav')
 click('#launch');p.wait_for_selector('[data-do=campaign]')
 click('[data-do=campaign]');p.wait_for_selector('[data-a=pearl]')
 assert p.locator('.map .level').count()==8
 click('[data-a=title]');p.wait_for_selector('[data-do=guest]')
 click('#home-shire');p.wait_for_selector('#launch')
 click('.actions .secondary');p.wait_for_selector('[data-a=pearl]')
 click('[data-a=pearl]');p.wait_for_selector('[data-do=dive]')
 assert p.evaluate("!!document.querySelector('#world').getContext('webgl2')")
 p.goto(BASE)
 print(name,'Hub, saved games, SPOOLWING, eight-level map and Pearl Trench PASS',flush=True)
 for game in ('tic','four','memory','race','maths'):
  click(f'[data-id={game}] a');p.wait_for_selector('#local');layout()
  assert p.locator('#online').get_attribute('href').startswith('https://acornandshine.com/play-together.html')
  if game=='maths':p.select_option('#limit','30')
  if game=='memory':p.evaluate('window.oldRandom=Math.random; Math.random=()=>.999;void 0')
  click('#local');p.wait_for_selector('#table');layout()
  if game=='memory':
   p.evaluate('Math.random=window.oldRandom;void 0')
   for i in range(6):square(i);square(i+6)
  elif game=='race':
   # Same die sequence on each side, with a ladder on the first roll.
   p.evaluate('window.oldRandom=Math.random; const seq=[1,1,6,6,6,6,6,6,6,6,5,5,4,4,6]; Math.random=()=>(seq.shift()-.5)/6;void 0')
   for i in range(15):click('.roll')
   p.evaluate('Math.random=window.oldRandom;void 0')
   assert '100' in p.locator('#players').inner_text()
  elif game=='maths':
   for i in range(9):add()
  else:
   for i in ([0,3,1,4,2] if game=='tic' else [0,1,0,1,0,1,0]):square(i)
  p.wait_for_selector('#after button')
  assert ('draw' if game=='memory' else 'wins') in p.locator('#turn').text_content()
  click('#after button:first-child')
  assert p.locator('#after button').count()==0
  click('#leave');click('#cpu')
  if game in ('tic','four'):
   square(0);p.wait_for_selector('#table .p2')
  elif game=='memory':
   square(0);square(1)
   p.wait_for_function("""()=>document.getElementById('turn').innerText==='Your turn'""")
  elif game=='race':
   click('.roll')
   p.wait_for_function("""()=>document.querySelector('.race-turn').innerText==='Your turn'""")
  else:
   add();p.wait_for_function("""()=>document.getElementById('turn').innerText==='Your turn'""")
  layout();click('#leave');click('.all-games')
  print(name,game,'shared game, replay and computer PASS',flush=True)
 assert not errors,errors[:3]
 p.close()
 print(name,'PASS',flush=True)
with sync_playwright() as pw:
 opts=dict(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage'])
 if BASE.startswith('https:') and os.getenv('HTTPS_PROXY'):opts['proxy']={'server':os.environ['HTTPS_PROXY']}
 browser=pw.chromium.launch(**opts)
 for row in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or row[0] in sys.argv:run(browser,*row)
 browser.close()
