"""Fly all ten missions, then inspect rewards, aircraft and saved progress."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.getenv('SPOOLWING_URL','http://127.0.0.1:4173/')
shots=Path(os.getenv('SHOTS','dist/sky'))
shots.mkdir(parents=True,exist_ok=True)
def run(b,name,w,h):
 touch=name!='desk'
 page=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,device_scale_factor=float(os.getenv('DPR','1')))
 errors=[]
 page.set_default_timeout(65000)
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda e:errors.append(e.text[:240]) if e.type=='error' else None)
 page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 def press(sel):
  el=page.locator(sel)
  el.tap() if touch else el.click()
 def save(code):
  page.screenshot(path=str(shots/f'{name}{code}.jpg'),quality=88,scale='css')
 def data(key="sky"):return page.evaluate("key=>JSON.parse(localStorage.getItem('spoolwing.'+key+'.1'))",key)
 page.goto(BASE+'campaign.html')
 page.locator('[data-a=sky]').wait_for()
 page.evaluate('document.fonts.ready')
 outside=page.evaluate("""()=>[...document.querySelectorAll('button')].filter(b=>{
  const r=b.getBoundingClientRect();return r.top<-1||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+2}).map(b=>b.innerText)""")
 assert not outside,outside
 assert page.locator(".map .level").count()==6
 for control in ("garage","kit","title"):assert page.locator(f"[data-a={control}]").is_visible()
 press('[data-a=sky]')
 def do(a):press(f'[data-do="{a}"]:visible')
 page.locator('[data-do=fly]').wait_for();save('welcome')
 press('.storelink');do('pick-kestrel')
 assert page.locator('[data-do=equip]').is_disabled()
 do('rotate');do('back')
 do('help');do('back');do('log')
 assert page.locator('article').count()==10
 do('back');do('fly')
 assert page.evaluate("!!document.querySelector('#world').getContext('webgl2')")
 do('camera');do('camera');do('guide')
 page.wait_for_function("document.getElementById('guide').getAttribute('aria-pressed')==='false'")
 do('guide')
 page.evaluate("""()=>{
  const native=window.requestAnimationFrame.bind(window);
  let clock=performance.now();
  window.requestAnimationFrame=fn=>native(()=>fn(clock=Math.max(clock+180,performance.now())));
  window.steps=[];window.actions=[];window.outside=[];
  const drive=()=>{
   const step=Number(document.querySelector('#hud').dataset.step);
   if(steps.at(-1)!==step){
    steps.push(step);
    const out=[...document.querySelectorAll('#hud button')].filter(b=>b.offsetWidth&&
      (b.getBoundingClientRect().left<-1 || b.getBoundingClientRect().right>innerWidth+1 || b.getBoundingClientRect().bottom>innerHeight+1)).map(b=>b.innerText);
    if(out.length)outside.push([step,out]);
   }
   if(step===22)return;
   requestAnimationFrame(drive)
  };requestAnimationFrame(drive)
 }""")
 if touch:
  client=page.context.new_cdp_session(page)
  xy=page.locator('[data-hold=power]').bounding_box()
  client.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=[dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)]))
 else:page.keyboard.down('w')
 page.wait_for_function("Number(document.querySelector('#hud').dataset.step)>0")
 if touch:client.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
 else:page.keyboard.up('w')
 print(name,'Take-off',errors,flush=True);save('lake')
 for command in ['Take photo','Drop parcel','Lower flaps']:
  try:page.locator('#use').wait_for(timeout=285000)
  except Exception:
   print(errors,data(),page.evaluate('steps'));save('stuck');raise
  assert page.locator('#use').inner_text()==command
  do('action')
  print(name,command,errors,flush=True)
  save(str(command.split()[0]))
 page.locator('#screen.complete').wait_for(timeout=90000)
 page.wait_for_function('steps.at(-1)===22')
 save('finish')
 assert page.evaluate('steps')==list(range(23)),page.evaluate('steps')
 assert not page.evaluate('outside'),page.evaluate('outside')
 assert page.locator('#hud').get_attribute('data-attempt')=='0'
 assert data()['index']==22 and 0<data()['best']<48 and data()['landingRate']<=5
 assert data('locker')['sky']==10
 do('log')
 page.wait_for_function("document.querySelector('#photo').naturalWidth>0")
 save('flightlog')
 do('back');press('.storelink')
 for slot,item in [('aircraft','kestrel'),('engine','speed'),('foil','lift'),('trail','amber')]:
  do('slot-'+slot);do('pick-'+item);do('equip')
  assert data('locker')['wear'][slot]==item
 do('rewards');save('rewards')
 assert 'Alpine ace' in page.locator('.inventory').inner_text()
 assert '−1,680' in page.locator('.inventory').inner_text()
 assert '1,520 spools' in page.locator('header').inner_text(),page.locator('header').inner_text()
 do('inventory');assert '16 of 37' in page.locator('.inventory').inner_text()
 do('back');page.wait_for_selector('[data-do=fly]');page.reload()
 assert 'Kestrel twin' in page.locator('.strip').inner_text()
 do('fly');assert page.locator('#guide').is_hidden()
 do('pause');do('replay');do('restart')
 assert data()['index']==0 and data()['cleared']==10
 assert data('locker')['wear']['aircraft']=='kestrel'
 assert not errors,errors
 print(name,'PASS',flush=True)
 page.close()
with sync_playwright() as pw:
 options=dict(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage'])
 if BASE.startswith('https:') and os.environ.get('HTTPS_PROXY'):options['proxy']={'server':os.environ['HTTPS_PROXY']}
 b=pw.chromium.launch(**options)
 for row in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or row[0] in sys.argv:run(b,*row)
 b.close()
