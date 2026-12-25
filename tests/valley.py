"""Chromium adventure check using in-game Guide and on-screen actions."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.getenv('SPOOLWING_URL','http://127.0.0.1:4173/')
shots=Path(os.getenv('SHOTS','dist/valley'))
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
 def data():return page.evaluate("JSON.parse(localStorage.getItem('spoolwing.valley.1'))")
 page.goto(BASE+'campaign.html')
 press('[data-a=valley]')
 page.locator('[data-choice=assist]').wait_for()
 save('intro')
 press('[data-choice=assist]')
 assert page.locator('#guide').get_attribute('aria-pressed')=='true'
 assert page.evaluate("!!document.querySelector('#world').getContext('webgl2')")
 # Advance simulation time consistently on fast GPUs and follow the mission stops.
 page.evaluate("""()=>{
  const native=window.requestAnimationFrame.bind(window);
  let clock=performance.now();
  window.requestAnimationFrame=fn=>native(()=>fn(clock=Math.max(clock+180,performance.now())));
  window.historySteps=[];
  window.overflow=[];
  const btn=document.querySelector('#use');
  const drive=()=>{
   const step=Number(document.querySelector('#hud').dataset.step);
   if(historySteps.at(-1)!==step){
    historySteps.push(step);
    const outside=[...document.querySelectorAll('#hud button')].filter(b=>b.offsetWidth&&
      (b.getBoundingClientRect().left<-1 || b.getBoundingClientRect().right>innerWidth+1 || b.getBoundingClientRect().bottom>innerHeight+1)).map(b=>b.innerText);
    if(outside.length)overflow.push([step,outside]);
   }
   if(step>=27)return;
   if(!btn.hidden&&btn.innerText!=='Get out'&&btn.innerText!=='Drive')btn.click();
   requestAnimationFrame(drive)
  };
  requestAnimationFrame(drive);
 }""")
 if touch:
  client=page.context.new_cdp_session(page)
  xy=page.locator('[data-hold=gas]').bounding_box()
  client.send("Input.dispatchTouchEvent",dict(type="touchStart",touchPoints=[dict(x=xy['x']+xy['width']/2,y=xy['y']+xy['height']/2)]))
 else:page.keyboard.down('w')
 t=time.time()
 for step in [1,4,7,10,12,15,16,18,21,26,27]:
  page.wait_for_function(f"Number(document.querySelector('#hud').dataset.step)>={step}",timeout=240000)
  print(name,'Step',step,'seconds',round(time.time()-t,1),page.locator('#title').text_content(),errors,flush=True)
  if step in [1,10,15,18,26,27]:save(str(step))
 if touch:client.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
 else:page.keyboard.up('w')
 assert '2,350' in page.locator('#screen').inner_text()
 assert data()['index']==27 and 0<data()['best']<95
 assert page.evaluate('historySteps')==list(range(28)),page.evaluate('historySteps')
 assert not page.evaluate('overflow'),page.evaluate('overflow')
 page.reload()
 page.locator('#hud[data-step="27"]').wait_for()
 press('#map');press('[data-choice=goto1]')
 assert page.locator('#mode').inner_text()=='Skiff'
 press('#pause');press('[data-choice=log]');assert page.locator('li').count()==10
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
