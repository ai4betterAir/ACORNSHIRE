"""Play the whole voyage, buy gear and check local saves in Chromium."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.getenv('SPOOLWING_URL','http://127.0.0.1:4173/')
shots=Path(os.getenv('SHOTS','dist/coral'))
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
 def data(key="coral"):return page.evaluate("key=>JSON.parse(localStorage.getItem('spoolwing.'+key+'.1'))",key)
 def do(action):press(f'[data-do="{action}"]:visible')
 page.goto(BASE+'campaign.html')
 press('[data-a=garage]')
 do('pick-swift')
 assert page.locator('[data-do=equip]').is_disabled()
 do('slot-coat');do('pick-plum');do('rotate');do('inventory')
 assert '12 of 37' in page.locator('#screen').inner_text()
 do('rewards');assert '0 XP' in page.locator('#screen').inner_text()
 press('header a')
 press('[data-a=coral]')
 page.locator('[data-do=resume]').wait_for();save('welcome')
 do('journal');assert page.locator('article').count()==10
 do('resume')
 assert page.evaluate("!!document.querySelector('#world').getContext('webgl2')")
 do('guide');assert page.locator('#guide').get_attribute('aria-pressed')=='false'
 do('guide')
 if touch:
  client=page.context.new_cdp_session(page)
  xy=page.locator('[data-hold=go]').bounding_box()
  client.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=[dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)]))
 else:page.keyboard.down('w')
 # Follow the same HUD and key events available to the player. The accelerated
 # frame clock avoids long waits in browsers using software graphics.
 page.evaluate("""()=>{
  const native=window.requestAnimationFrame.bind(window);
  let clock=performance.now();
  window.requestAnimationFrame=fn=>native(()=>fn(clock=Math.max(clock+180,performance.now())));
  window.historySteps=[];window.overflow=[];window.phases=[];
  const $=id=>document.getElementById(id);
  let held=false;
  function hold(on){
   if(on===held)return;
   window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:'Space'}));held=on
  }
  const drive=()=>{
   const step=Number($('hud').dataset.step);
   const phase=$('angling').hidden?'sail':$('rod').dataset.phase;
   if(historySteps.at(-1)!==step||phases.at(-1)!==phase){
    if(historySteps.at(-1)!==step)historySteps.push(step);
    if(phases.at(-1)!==phase)phases.push(phase);
    const outside=[...document.querySelectorAll('#hud button')].filter(b=>b.offsetWidth&&
      (b.getBoundingClientRect().left<-1 || b.getBoundingClientRect().right>innerWidth+1 || b.getBoundingClientRect().bottom>innerHeight+1)).map(b=>b.innerText);
    if(outside.length)overflow.push([step,outside]);
   }
   if(step>=16)return;
   if(phase==='sail'){
     hold(false);if(!$('use').hidden)$('use').click()
   }else{
    const value=Number($('meter').dataset.value);
    if(phase==='aim'||phase==='bite')hold(true);
    if(phase==='charge'&&value>=.48)hold(false);
    if(phase==='fight')hold(held?value<.66:value<.32);
    if(phase==='landed'||phase==='lost'){hold(false);hold(true);hold(false)}
   }
   requestAnimationFrame(drive)
  };
  requestAnimationFrame(drive);
 }""")
 t=time.time()
 for step in [1,2,5,7,9,10,11,15,16]:
  try:page.wait_for_function(f"Number(document.querySelector('#hud').dataset.step)>={step}",timeout=165000)
  except Exception:
   print(errors,data(),page.evaluate('[historySteps,phases.slice(-20)]'));save('stuck');raise
  print(name,'Step',step,'seconds',round(time.time()-t,1),errors,flush=True)
  if step in [1,5,9,15,16]:save(str(step))
 if touch:client.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
 else:page.keyboard.up('w')
 assert data()['index']==16 and 0<data()['best']<60
 assert page.evaluate('historySteps')==list(range(17)),page.evaluate('historySteps')
 assert not page.evaluate('overflow'),page.evaluate('overflow')
 assert page.evaluate("phases.filter(p=>p==='landed').length")==3
 assert data('locker')['species']==3 and data('locker')['port']==10
 do('rewards');save('rewards')
 do('garage');do('pick-swift');do('equip')
 do('slot-rod');do('pick-flex');do('equip')
 do('slot-paint');do('pick-orchid');do('equip')
 do('slot-tyres');do('pick-grip');do('equip')
 assert 'Equipped' in page.locator('[data-do=equip]').inner_text()
 do('inventory');save('bag')
 do('site-4')
 assert 'Bluefin tuna' in page.locator('#name').inner_text()
 page.reload();do('resume')
 assert 'Bluefin tuna' in page.locator('#name').inner_text()
 do('garage');assert 'Sunburst launch' in page.locator('.caption').inner_text()
 assert data('locker')['wear']['rod']=='flex'
 assert data('locker')['wear']['tyres']=='grip'
 do('rewards');assert '1,840' in page.locator('#screen').inner_text()
 do('back');do('pause');do('replay');do('restart')
 assert data()['index']==0 and data()['cleared']==10 and data()['fish'][0]['count']==1
 assert data('locker')['wear']['boat']=='swift'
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
