"""Dive all ten missions, then inspect rewards, submersibles and saved progress."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.getenv('SPOOLWING_URL','http://127.0.0.1:4173/')
shots=Path(os.getenv('SHOTS','dist/pearl'))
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
 def data(key="pearl"):return page.evaluate("key=>JSON.parse(localStorage.getItem('spoolwing.'+key+'.1'))",key)
 page.goto(BASE+'campaign.html')
 page.locator('[data-a=pearl]').wait_for()
 page.evaluate('document.fonts.ready')
 outside=page.evaluate("""()=>[...document.querySelectorAll('button')].filter(b=>{
  const r=b.getBoundingClientRect();return r.top<-1||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+2}).map(b=>b.innerText)""")
 assert not outside,outside
 assert page.locator(".map .level").count()==8
 for control in ("garage","kit","title"):assert page.locator(f"[data-a={control}]").is_visible()
 press('[data-a=pearl]')
 def do(a):press(f'[data-do="{a}"]:visible')
 page.locator('[data-do=dive]').wait_for();save('welcome')
 press('.storelink');do('pick-limpet')
 assert page.locator('[data-do=equip]').is_disabled()
 do('rotate');do('back')
 do('help');do('back');do('log')
 assert page.locator('article').count()==10
 do('back');do('dive')
 assert page.evaluate("!!document.querySelector('#world').getContext('webgl2')")
 do('camera');do('camera');do('guide')
 page.wait_for_function("document.getElementById('guide').getAttribute('aria-pressed')==='false'")
 do('guide')
 page.evaluate("""()=>{
  const native=window.requestAnimationFrame.bind(window);
  let clock=performance.now();
  window.requestAnimationFrame=fn=>native(()=>fn(clock=Math.max(clock+180,performance.now())));
  window.steps=[];window.actions=[];window.outside=[];window.signals=0;
  const $=id=>document.getElementById(id)
  function dive(){
   const step=Number($('hud').dataset.step)
   if(steps.at(-1)!==step){
    steps.push(step)
    const out=[...document.querySelectorAll('#hud button')].filter(b=>b.offsetWidth&&
     (b.getBoundingClientRect().left<-1||b.getBoundingClientRect().right>innerWidth+1||b.getBoundingClientRect().bottom>innerHeight+1)).map(b=>b.innerText)
    if(out.length)outside.push([step,out])
   }
   if(step===24)return
   if(!$('sonar').hidden){
     const tone=document.querySelector('#code .next').textContent
     document.querySelector('[data-tone="'+tone+'"]').click();signals++
   }else if(!$('use').hidden){actions.push($('use').innerText);$('use').click()}
   requestAnimationFrame(dive)
  }
  requestAnimationFrame(dive)
 }""")
 if touch:
  client=page.context.new_cdp_session(page)
  xy=page.locator('[data-hold=power]').bounding_box()
  client.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=[dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)]))
 else:page.keyboard.down('w')
 for step in (1,4,6,9,11,13,15,17,18,22,24):
  try:page.wait_for_function(f'steps.at(-1)>={step}',timeout=170000)
  except Exception:
   print(name,errors[:3],data(),page.evaluate('steps'),page.locator('#hud').inner_text());save('stuck');raise
  print(name,step,errors[:3],flush=True)
  if step in (1,6,11,13,17,18,24):save(str(step))
 if touch:client.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
 else:page.keyboard.up('w')
 page.locator('#screen.complete').wait_for()
 assert page.evaluate('steps')==list(range(25)),page.evaluate('steps')
 assert not page.evaluate('outside'),page.evaluate('outside')
 assert page.evaluate('signals')==7
 assert page.evaluate('actions')==['Take photo','Scan buoy','Lift cell','Fill vial','Power lab','Scan vault','Start sprint','Dock'],page.evaluate('actions')
 assert data()['index']==24 and 0<data()['best']<40
 assert data('locker')['pearl']==10
 do('log');page.wait_for_function("document.querySelector('#photo').naturalWidth>0");save('log')
 do('back');press('.storelink')
 for slot,item in [('sub','limpet'),('jet','turboJet'),('tank','fastTank'),('sonar','decoder')]:
  do('slot-'+slot);do('pick-'+item);do('equip')
  assert data('locker')['wear'][slot]==item
 do('rewards');save('rewards')
 assert 'Reef guardian' in page.locator('.inventory').inner_text()
 assert '1,820 spools' in page.locator('header').inner_text(),page.locator('header').inner_text()
 do('inventory');assert '24 of 61' in page.locator('.inventory').inner_text()
 do('back');page.wait_for_selector('[data-do=dive]');page.reload()
 assert 'Reef Keeper' in page.locator('.strip').inner_text()
 do('log');page.wait_for_function("document.querySelector('#photo').naturalWidth>0");do('back')
 do('dive');assert page.locator('#guide').is_hidden()
 do('pause');do('day');save('freedive')
 do('pause');do('replay');do('restart')
 assert data()['index']==0 and data()['cleared']==10
 assert data('locker')['wear']['sub']=='limpet'
 assert not errors,errors[:3]
 print(name,'PASS',flush=True)
 page.close()
with sync_playwright() as pw:
 options=dict(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage'])
 if BASE.startswith('https:') and os.environ.get('HTTPS_PROXY'):options['proxy']={'server':os.environ['HTTPS_PROXY']}
 b=pw.chromium.launch(**options)
 for row in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or row[0] in sys.argv:run(b,*row)
 b.close()
