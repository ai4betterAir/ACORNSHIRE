"""Run after npm start with Python Playwright and CHROMIUM_PATH.
Set SHIRE_URL to test Pages. Advance race clocks between selected WebGL frames.
"""
import os,sys
from playwright.sync_api import sync_playwright
base=os.environ.get('SHIRE_URL','http://127.0.0.1:4173/')
# Step the simulation deterministically. Suppress only intermediate GPU draw calls
# during fast-forward. The garage and both race layouts render with WebGL 2.
clock="""
let frameId=0, queue=new Map(), t;
window.requestAnimationFrame=fn=>{queue.set(++frameId,fn);return frameId};
window.cancelAnimationFrame=id=>queue.delete(id);
let fast=false;
for(const f of ['drawElements','drawArrays','drawArraysInstanced','drawElementsInstanced']){
 const gl=WebGL2RenderingContext.prototype, orig=gl[f];
 gl[f]=function(...args){if(!fast)return orig.apply(this,args)};
}
window.tick=n=>{
 t=Math.max(t||0,performance.now());
 for(let i=0;i<n;i++){
  fast=i<n-1;t+=225;
  const tasks=[...queue.values()];queue.clear();
  for(const f of tasks)f(t)
 }
 fast=false;
}
"""
def run(b,name,w,h):
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=.58,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(120000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:120]) if e.type=='error' else None)
 p.goto(base)
 p.wait_for_selector('article[data-id=gp] a')
 assert p.locator('article').count()==7
 p.add_init_script(clock)
 p.locator('article[data-id=gp] a').click()
 p.wait_for_selector('#paint button',state='attached')
 def click(sel):p.locator(sel).evaluate('el=>el.click()')
 def read(sel):return p.locator(sel).text_content()
 def tick(n):p.evaluate('n=>tick(n)',n)
 def checkfit():
  assert p.evaluate("""()=>[...document.querySelectorAll('#go,.keys button,#pause')].every(b=>{
    const r=b.getBoundingClientRect();return !r.width||(r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.top>=0)})"""),name
 checkfit()
 assert read('#name')=='Marlin GT'
 click('#help');click('#actions button')
 assert p.evaluate('''()=>document.getElementById("load").hidden &&
   !!document.getElementById("road").getContext("webgl2") &&
   performance.getEntriesByType("resource").filter(e=>e.name.includes('/art/gp-')&&e.name.endsWith('.webp')).length>=5''')
 click('#turnCar')
 assert p.evaluate('''()=>{const r=document.getElementById("turnCar").getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).id==="turnCar"}''')
 click('#next');assert read('#name')=='Kestrel R'
 click('#next');assert read('#name')=='Skyrill S'
 click('#paint button:nth-child(4)');click('#go')
 tick(16);checkfit()
 p.keyboard.down('ArrowUp');tick(24)
 assert int(read('.speed b'))>110
 click('#pause');assert read('#box h2')=='Race paused'
 click('#actions button:first-child');tick(550);p.keyboard.up('ArrowUp')
 assert read('#box h2') in ['Race complete','You won!']
 assert 'personal best' in read('#info')
 click('#actions button:first-child');click('#pause');click('#actions button:last-child')
 assert 'Personal best' in read('#record')
 print(name,'garage, solo, pause, 2 laps, result, record and replay PASS',flush=True)
 click('#split');click('#go');click('#go');tick(18);checkfit()
 assert p.locator('.view').count()==2
 if touch:
  c=p.context.new_cdp_session(p)
  points=p.evaluate("""()=>['.view:first-child .gas','.view:first-child .right','.view:last-child .brake'].map((s,id)=>{
  let b=document.querySelector(s).getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,id:id+1}})""")
  c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':points})
  assert p.locator('.held').count()==3
 else:
  for key in ('ArrowUp','ArrowRight','s'):p.keyboard.down(key)
 tick(18)
 v=p.locator('.speed b').all_text_contents()
 assert int(v[0])>0 and int(v[1])==0,v
 if touch:c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 else:
  for key in ('ArrowUp','ArrowRight','s'):p.keyboard.up(key)
 for lens in ('Cinematic','Bonnet','Cockpit','Chase'):
  click('#camera')
  tick(1)
  assert read('#camera span')==lens
  assert p.locator('.view').count()==2
  assert p.evaluate('''()=>{const b=document.querySelector('#camera'),r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}''')
 tick(540)
 assert 'wins' in read('#box h2') or 'heat' in read('#box h2')
 print(name,'independent controls, split screen, 2 laps and results PASS',flush=True)
 assert not errors,errors[:4]
 p.close()
# The independent pilot simulates fixed 100 ms control intervals. No saved
# progress is seeded in the full run. The late run simulates a returning player.
def cup_test(b,name,w,h):
 import subprocess,json
 from pathlib import Path
 late=bool(os.getenv("LATE_CUP"))
 shots=os.getenv("CUP_SHOTS")
 scripts=json.loads(subprocess.check_output(['node','tests/gp-pilot.mjs']))
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1 if shots else .52,has_touch=name!='desk',is_mobile=name!='desk')
 p.set_default_timeout(120000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:150]) if e.type=='error' else None)
 p.add_init_script(clock+"""
 // Match the initial race timestamp to the replay clock. Layout and GPU
 // setup time must not consume steering inputs during the countdown.
 window.alignClock=()=>{t=performance.now();performance.now=()=>t};
 window.drive=(script,gas,capture,continuation=false)=>{
   if(!continuation)t=performance.now();
   const press=(key,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:key}));
   const advance=()=>{t+=100;const tasks=[...queue.values()];queue.clear();for(const fn of tasks)fn(t)};
   fast=true;
   if(!continuation)for(let j=0;j<30;j++)advance();
   press("ArrowUp",gas);
   let frame=0;
   for(const c of script+'-'.repeat(220)){
     fast=++frame!==capture;
     press("ArrowRight",c==="R");press("ArrowLeft",c==="L");advance();
     if(frame===capture)break;
     if(document.getElementById('box').open)break;
   }
   fast=false;
   for(const key of ['ArrowUp','ArrowRight','ArrowLeft'])press(key,false);
 }
 """)
 def click(s):p.locator(s).evaluate('el=>el.click()')
 def wait():
  p.wait_for_function('!document.querySelector("#garage").hidden && document.querySelector("#paint button")!==null',polling=100)
 def text(s):return p.locator(s).text_content()
 def capture(label):
  if shots:p.screenshot(path=Path(shots)/(label+'-'+name+'.png'))
 if late:
  # An isolated returning player's local profile. New levels are driven with the public UI.
  p.add_init_script('''if(!localStorage.getItem('shire.gp.cup.1')){
    localStorage.setItem('shire.gp.cup.1',JSON.stringify({completed:24,times:{'0-2':82},drivers:[{car:3,color:5,kit:[3,0,0,0,0,0,0]}]}));
    localStorage.setItem('shire.gp.options.1',JSON.stringify({camera:'Cinematic',weather:'Dust',quality:'High',skill:'Expert'}));
  }''')
 p.goto(base+'gp.html?v=22');wait()
 assert p.locator('script[defer]').get_attribute('src')=='gp.js?v=22'
 if late:
  assert text('#cup')=='Cup 24/32'
  click('#fit')
  assert p.locator('#part0').input_value()=='3',p.locator('#part0').input_value()
  assert p.locator('#part0 option').nth(10).evaluate('e=>e.disabled')
  click('#doneKit')
  click('#cup')
  assert p.locator('#route25').is_disabled()
  capture('Cup-continued')
  click('#route24');wait()
  for _ in range(6):click('#next')
  assert text('#name')=='Brisa GT'
  click('#settings')
  assert p.locator('#weather').is_disabled() and p.locator('#weather').input_value()=='Clear'
  click('#apply')
 else:
  click('#fit')
  assert p.locator('#part0 option').nth(3).evaluate('e=>e.disabled')
  p.locator('#part0').evaluate("e=>{e.value='1';e.dispatchEvent(new Event('change'))}")
  click('#doneKit')
  click('#cup');assert p.locator('#route1').is_disabled();click('#route0');wait()
 for n,run in enumerate(scripts):
  if late and n<24:continue
  if n and (not late or n!=24):
   delta=(run['car']-scripts[n-1]['car']+6)%12-6
   for _ in range(abs(delta)):click('#next' if delta>0 else '#prev')
  assert 'level '+str(n+1) in text('#go'),text('#go')
  assert p.evaluate('()=>document.querySelector("#go").getBoundingClientRect().bottom<=innerHeight+1')
  if n==2:
   click('#go');p.evaluate('tick(680)')
   assert text('#box h2')=='Try again',text('#box h2')
   click('#actions button:last-child');wait()
   click('#cup');assert p.locator('#route3').is_disabled()
   click('#actions button:last-child')
  assert run['passed']
  p.evaluate("alignClock()")
  click('#go')
  assert text('.telemetry span')=='LV '+str(n+1)
  assert text('.telemetry b')==run['weather'].upper()
  if shots and n>=24:
   mark=[44,47,43,48,57,65,61,56][n-24]
   p.evaluate("args=>drive(...args)",[run['script'],True,mark])
   assert int(text('.speed b'))>0
   capture('Level-%02d'%(n+1))
   p.evaluate("args=>drive(...args)",[run['script'][mark:],True,-1,True])
  else:p.evaluate("args=>drive(...args)",[run['script'],n!=4,-1])
  assert p.locator('#box').is_visible(),(n,text('.hud'),text('.speed'),errors)
  assert text('#box h2')==('Cup champion!' if n==31 else 'Level complete!'),(n,text('#box h2'),text('#info'))
  assert 'Unlocked' in text('#info')
  assert p.evaluate("JSON.parse(localStorage['shire.gp.cup.1']).completed")==n+1
  if n==31:capture('Cup-champion')
  print(name,'Cup',n+1,'goal + reward PASS',flush=True)
  if n<len(scripts)-1:click('#actions button:first-child');wait()
  else:click('#actions button:last-child');wait()
 p.reload();wait()
 assert text('#cup')=='Cup 32/32'
 if late:
  assert p.evaluate("Object.keys(JSON.parse(localStorage['shire.gp.cup.1']).times).filter(k=>k.startsWith('cup-')).length")==8
  assert p.evaluate("JSON.parse(localStorage['shire.gp.cup.1']).times['0-2']")==82
  click('#settings')
  assert p.locator('#weather').input_value()=='Dust' and p.locator('#skill').input_value()=='Expert'
  click('#apply');click('#fit')
  for key,value in [('part0','11'),('part1','10'),('part3','8'),('part4','5'),('part5','6')]:
   el=p.locator('#'+key)
   assert not el.locator('option').nth(int(value)).evaluate('e=>e.disabled')
   el.evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('change'))}",value)
  click('#doneKit')
  capture('Final-rewards')
  assert not errors,errors[:4]
  print(name,'returning driver, levels 25–32, rewards and reload PASS',flush=True)
  p.close()
  return
 assert p.evaluate("Object.keys(JSON.parse(localStorage['shire.gp.cup.1']).times).filter(k=>k.startsWith('cup-')).length") == 32
 for _ in range(12-scripts[-1]["car"]):click('#next')
 assert text('#name')=='Marlin GT'
 click('#fit');assert p.locator('#part0').input_value()=='1'
 for g in range(6):
  assert not p.locator('#part'+str(g)+' option').nth(3).evaluate('e=>e.disabled')
  p.locator('#part'+str(g)).evaluate("e=>{e.value='3';e.dispatchEvent(new Event('change'))}")
 click('#doneKit')
 p.reload();wait();click('#fit')
 assert all(p.locator('#part'+str(g)).input_value()=='3' for g in range(6))
 click('#doneKit');click('#split')
 for n in range(1,12):
  click('#routes');click('#route'+str(n));wait()
  assert 'Personal best' not in text('#record')
  click('#go');click('#go')
  assert p.locator('.view').count()==2
  p.keyboard.down('ArrowUp');p.keyboard.down('w')
  p.evaluate('tick(1250)');p.keyboard.up('ArrowUp');p.keyboard.up('w')
  assert 'wins' in text('#box h2') or 'heat' in text('#box h2')
  click('#actions button:last-child');wait()
  print(name,'split',n+1,'PASS',flush=True)
 assert not errors,errors[:3]
 p.close()

def studio_test(b,name,w,h):
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1 if os.getenv("GP_SHOTS") else .85,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(120000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:280]) if e.type=='error' else None)
 p.add_init_script(clock)
 p.goto(base+'gp.html?v=22')
 def wait():
  p.wait_for_function('!document.querySelector("#garage").hidden && document.querySelector("#paint button")!==null',polling=100)
 def press(s):
  point=p.locator(s).evaluate("""e=>{
    e.scrollIntoView({block:"nearest"});
    const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    if(r.top<0||r.bottom>innerHeight+1||r.right>innerWidth+1||r.left<0||!e.contains(document.elementFromPoint(x,y)))return null;
    return [x,y]}""")
  assert point,(s,name,p.locator(s).bounding_box())
  if touch:p.touchscreen.tap(*point)
  else:p.mouse.click(*point)
 def pick(n,value):
  p.locator('#part'+str(n)).evaluate("""(e,v)=>{e.value=v;e.dispatchEvent(new Event('change'))}""",str(value))
 def snap(tag):
  if os.getenv('GP_SHOTS'):p.screenshot(path=os.environ['GP_SHOTS']+'/'+tag+'-'+name+'.png')
 def prefs():return p.evaluate("JSON.parse(localStorage.getItem('shire.gp.cup.1')).drivers[0]")
 wait()
 p.evaluate("document.fonts.ready")
 cars=[('Marlin GT',0,0,0),('Kestrel R',1,1,1),('Skyrill S',2,2,2),('Solara RS',3,5,0),('Ridgeline X',4,3,2),('Vortex P1',5,4,3),('Sable V8',6,6,4),('Tern XR',7,7,5),('Lucent LM',8,8,7),('Brisa GT',9,9,8),('Torren RX',10,10,9),('Velune X',11,11,11)]
 indexes=[9,10,11] if os.getenv('GRAND_ONLY') else [1,2,3] if os.getenv('SERIES_ONLY') else range(len(cars))
 tracks=['Lighthouse Loop','Alpine Crest','Copper Canyon','Midnight Quay','Skyspan Bay','Cedar Pass','Sunstone Circuit','Prism Marina','Chalkwater Run','Emberleaf Ridge','Redgum Range','Docklight GP']
 surfaces=['villa','lodge','workshop','warehouse']*3
 current=0
 for i in indexes:
  car,index,color,route=cars[i]
  if route!=current:
   current=route
   press('#routes')
   p.evaluate('Promise.all(Array.from(document.querySelectorAll("#box img"),i=>i.decode()))')
   assert p.locator('#box img').count()==12
   p.locator('#route'+str(route)).evaluate('el=>el.click()')
   wait()
  assert tracks[route].upper() in p.locator('#where').text_content()
  assert p.locator('#road').get_attribute('aria-label')=='3D race on '+tracks[route]
  assert p.evaluate('key=>performance.getEntriesByType("resource").some(r=>r.name.endsWith("/art/gp-"+key+".webp"))',surfaces[route])
  press('#designs')
  press('.design-tabs button:nth-child('+str(i+1)+')')
  p.evaluate('document.querySelector("#concept").decode()')
  assert p.locator('#concept').evaluate('e=>e.naturalWidth>700')
  snap('concept'+str(index))
  press('#actions button:first-child')
  assert p.locator('#name').text_content()==car
  assert prefs()['color']==color
  snap('car'+str(index))
  press('#turnCar')
  press('#fit')
  pick(0,1)
  pick(3,1)
  pick(5,1)
  extra=index in (1,2,3,6,7,8,9,10,11)
  if extra:pick(6,2)
  assert prefs()['kit']==[1,0,0,1,0,1]+([2] if extra else [])

  snap('kit'+str(index))
  press('#factory')
  assert prefs()['color']==color and prefs()['kit']==[0]*(7 if extra else 6)
  pick(1,1)
  if extra:pick(6,1)
  press('#doneKit')
  assert 'undefined' not in p.locator('#specs').text_content()
  press('#go')
  p.keyboard.down('ArrowUp')
  p.evaluate('tick(45)')
  p.keyboard.down('ArrowRight')
  p.keyboard.down('ArrowDown')
  p.evaluate('tick(2)')
  snap('race'+str(index))
  p.keyboard.up('ArrowDown')
  p.keyboard.up('ArrowRight')
  p.evaluate('tick(1200)')
  p.keyboard.up('ArrowUp')
  assert p.locator('#box h2').text_content() in ('Race complete','You won!')
  press('#actions button:last-child')
  wait()
  print(name,tracks[route],car,'design + kit + reset + race PASS',flush=True)
 p.reload()
 wait()
 assert prefs()['car']==indexes[-1] and prefs()['kit'][1]==1
 for car in indexes[:-1]:
  assert prefs()['setups'][str(car)]['kit'][1]==1
 press('#designs')
 press('.design-tabs button:nth-child('+str(10 if os.getenv('GRAND_ONLY') else 2)+')')
 press('#actions button:first-child')
 assert prefs()['car']==(9 if os.getenv('GRAND_ONLY') else 1) and prefs()['kit'][6]==1
 assert not errors,errors[:4]
 p.close()

def track_test(b,name,w,h):
 """Drive the stock cars from the public menus, with an optional PNG at each bend."""
 from pathlib import Path
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(150000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:400]) if e.type=='error' else None)
 p.add_init_script(clock+"""
 // A parallel meter samples the real output bus. Leave the destination connected.
 const connect=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(target,...rest){
   if(target===this.context.destination){
     const tap=this.context.createAnalyser();
     connect.call(this,tap);
     const data=new Float32Array(tap.fftSize);
     window.racePeak=()=>{
       tap.getFloatTimeDomainData(data);
       return Math.max(...data);
     };
   }
   return connect.call(this,target,...rest);
 };
 """)
 p.goto(base+'gp.html?v=22',timeout=120000)
 assert p.locator('script[defer]').get_attribute('src')=='gp.js?v=22'
 def ready():
  p.wait_for_function('!document.querySelector("#garage").hidden && document.querySelector("#paint button")!==null',polling=100)
 def press(s):
  xy=p.locator(s).evaluate('''el=>{
   el.scrollIntoView({block:'nearest'});
   const r=el.getBoundingClientRect(), x=r.left+r.width/2,y=r.top+r.height/2;
   return el.contains(document.elementFromPoint(x,y))?[x,y]:null;
  }''')
  assert xy,(s,name)
  if touch:p.touchscreen.tap(*xy)
  else:p.mouse.click(*xy)
 def capture(label):
  if os.getenv('TRACK_SHOTS'):
   dest=Path(os.environ['TRACK_SHOTS'])/(label+'-'+name+'.png')
   p.screenshot(path=dest)
 ready()
 p.evaluate('document.fonts.ready')
 tracks=['Lighthouse Loop','Alpine Crest','Copper Canyon','Midnight Quay','Skyspan Bay','Cedar Pass','Sunstone Circuit','Prism Marina','Chalkwater Run','Emberleaf Ridge','Redgum Range','Docklight GP']
 cars=['Marlin GT','Kestrel R','Skyrill S','Solara RS','Ridgeline X','Vortex P1']
 for i,(track,car) in enumerate([(0,0),(0,3),(1,1),(2,2),(2,4),(3,5)]):
  if i in [2,3,5]:
   press('#routes')
   press('#route'+str(track))
   ready()
  assert p.locator('#road').get_attribute('aria-label')=='3D race on '+tracks[track]
  press('#designs')
  press('.design-tabs button:nth-child('+str(car+1)+')')
  press('#actions button:first-child')
  assert p.locator('#name').text_content()==cars[car]
  press('#settings')
  assert p.locator('#options').is_visible()
  if not i:
   assert p.evaluate('''()=>{const r=document.querySelector('#apply').getBoundingClientRect();return r.bottom<=innerHeight&&r.right<=innerWidth}''')
   capture('Driving-settings')
  skill=['Rookie','Expert','Club'][i%3]
  weather=['Clear','Rain','Clear','Clear','Dust','Rain'][i]
  time=['Day','Sunset','Circuit','Sunset','Circuit','Night'][i]
  quality=['High','Balanced','High','High','Economy','High'][i] if not touch else ['Balanced','Economy','High','Auto','Balanced','High'][i]
  def choose(key,value):
   p.locator('#'+key).evaluate("""(e,value)=>{e.value=value;e.dispatchEvent(new Event('change',{bubbles:true}))}""",value)
  for k,v in [('skill',skill),('quality',quality),('weather',weather),('time',time),('lens','Cinematic')]:choose(k,v)
  press('#apply')
  assert not p.locator('#options').is_visible()
  assert p.evaluate("JSON.parse(localStorage['shire.gp.options.1']).weather")==weather
  assert 'undefined' not in p.locator('#specs').text_content()
  press('#go')
  p.keyboard.down('ArrowUp')
  p.evaluate('tick(25)')
  assert int(p.locator('.speed b').text_content())>50
  assert p.locator('.map').is_visible() and p.locator('#pause svg').is_visible()
  assert p.locator('#camera span').text_content()=='Cinematic'
  assert p.locator('.telemetry span').text_content()==skill.upper()
  assert p.locator('.telemetry b').text_content()==weather.upper()
  label=tracks[track].replace(' ','-')+'-'+cars[car].replace(' ','-')
  capture(label)
  p.wait_for_function('window.racePeak && racePeak()>.001',polling=90,timeout=12000)
  if not i:
   p.keyboard.press('m')
   p.wait_for_function('racePeak()<.0001',polling=100,timeout=8000)
   p.keyboard.press('m')
   p.evaluate('tick(1)')
   p.wait_for_function('racePeak()>.001',polling=100,timeout=8000)
   for camera in ['Bonnet','Cockpit','Chase']:
    press('#camera')
    assert p.locator('#camera span').text_content()==camera
    p.evaluate('tick(3)')
    capture(label+'-'+camera)
   p.keyboard.press('c')
   assert p.locator('#camera span').text_content()=='Cinematic'
   press('#pause')
   p.wait_for_function('racePeak()<.0001',polling=100,timeout=8000)
   press('#actions button:nth-child(2)')
   choose('weather','Mist')
   press('#apply')
   p.wait_for_function('document.querySelector("#box").open',polling=100)
   press('#actions button:first-child')
   p.keyboard.down('ArrowUp')
   p.evaluate('tick(4)')
   capture(label+'-Mist')
  elif os.getenv('TRACK_SHOTS'):
   p.evaluate('tick(7)')
   capture(label+'-corner')
   if car in [1,5]:
    for camera in ['Bonnet','Cockpit']:
     press('#camera')
     p.evaluate('tick(3)')
     capture(label+'-'+camera)
  p.evaluate('tick(540)')
  p.keyboard.up('ArrowUp')
  assert p.locator('#box h2').text_content() in ('Race complete','You won!')
  if not i:assert 'Weather changed' in p.locator('#info').text_content()
  press('#actions button:last-child')
  ready()
  assert not errors,errors[:3]
  print(name,p.url,tracks[track],cars[car],quality,time,weather,'audio + race PASS',flush=True)
 p.reload()
 ready()
 press('#settings')
 assert p.locator('#weather').input_value()=='Rain'
 press('#defaults')
 assert p.locator('#lens').input_value()=='Chase'
 press('#apply')
 print(name,'camera, mute, pause settings, saved options and reset PASS',flush=True)
 assert not errors,errors[:3]
 p.close()


def drift_test(b,name,w,h):
 from pathlib import Path
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,device_scale_factor=1)
 p.set_default_timeout(150000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:600]) if e.type=='error' else None)
 p.add_init_script(clock)
 p.goto(base+'gp.html?v=22')
 p.wait_for_function('!!document.querySelector("#paint button")',polling=100)
 def click(s):p.locator(s).evaluate('el=>el.click()')
 def read(s):return p.locator(s).text_content()
 def tick(n):p.evaluate('n=>tick(n)',n)
 def capture(label):
  if os.getenv('DRIFT_SHOTS'):p.screenshot(path=Path(os.environ['DRIFT_SHOTS'])/(label+'-'+name+'.png'))
  assert not errors, errors[:3]
 def choose(sel,v):
  p.locator('#'+sel).evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("change"))}',v)
 def press(keys):
  if not touch:
   for key in keys:p.keyboard.down(key)
   return
  points=[]
  for i,key in enumerate(keys):
   xy=p.locator('.keys .'+{'ArrowUp':'gas','ArrowRight':'right','ArrowLeft':'left','Space':'drift'}[key]).evaluate('''el=>{
    const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    return el.contains(document.elementFromPoint(x,y))?{x,y}:null;
   }''')
   assert xy,key
   points.append(dict(id=i+1,**xy))
  c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':points})
  assert p.locator('.held').count()==len(keys)
 def release():
  if touch:c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
  else:
   for k in ['ArrowUp','ArrowRight','ArrowLeft','Space']:p.keyboard.up(k)
 c=p.context.new_cdp_session(p) if touch else None
 click('#settings')
 choose('lens','Cinematic')
 choose('quality','High')
 click('#apply')
 click('#go')
 press(['ArrowUp'])
 tick(26)
 release()
 assert int(read('.speed b'))>60
 press(['ArrowRight','Space'])
 tick(2)
 print(name,read('.telemetry small'),read('.speed b'),errors[:1],flush=True)
 capture('Drift')
 assert 'Drift' in read('.telemetry small')
 release()
 press(['ArrowLeft'])
 tick(2)
 assert 'Drift' not in read('.telemetry small')
 tick(7)
 release()
 print(name,read('.telemetry em'),flush=True)
 capture('Impact')
 assert 'Damage' in read('.telemetry em')
 tick(600)
 assert 'Longest drift' in read('#info') and 'Repaired' in read('#info')
 capture('Race-result')
 click('#actions button:first-child')
 tick(15)
 assert read('.telemetry em')==''
 click('#camera');click('#camera')
 tick(16)
 assert read('#camera span')=='Cockpit'
 capture('Cockpit')
 click('#pause');click('#actions button:nth-child(2)')
 choose('weather','Rain')
 click('#apply')
 click('#actions button:first-child')
 tick(8)
 capture('Rain-cockpit')
 assert read('.telemetry b')=='RAIN'
 print(name,'drift, countersteer, damage, results, repair, cockpit and rain PASS',flush=True)
 p.close()


def endurance_test(b,name,w,h):
 import json,subprocess
 from pathlib import Path
 scripts=json.loads(subprocess.check_output(['node','tests/gp-endurance-pilot.mjs']))
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(180000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:700]) if e.type=='error' else None)
 p.add_init_script(clock+"""
 // Match the initial race timestamp to the replay clock. Layout and GPU
 // setup time must not consume steering inputs during the countdown.
 window.alignClock=()=>{t=performance.now();performance.now=()=>t};
 window.drive=(script,gas,capture,continuation=false)=>{
   if(!continuation)t=performance.now();
   const press=(key,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:key}));
   const advance=()=>{t+=100;const tasks=[...queue.values()];queue.clear();for(const fn of tasks)fn(t)};
   fast=true;
   if(!continuation)for(let j=0;j<30;j++)advance();
   press("ArrowUp",gas);
   let frame=0;
   for(const c of script+'-'.repeat(220)){
     fast=++frame!==capture;
     press("ArrowRight",c==="R");press("ArrowLeft",c==="L");advance();
     if(frame===capture)break;
     if(document.getElementById('box').open)break;
   }
   fast=false;
   for(const key of ['ArrowUp','ArrowRight','ArrowLeft'])press(key,false);
 }
 """)

 def press(s):
  pt=p.locator(s).evaluate("""el=>{
    el.scrollIntoView({block:'nearest'});
    const r=el.getBoundingClientRect(), x=r.left+r.width/2,y=r.top+r.height/2;
    return el.contains(document.elementFromPoint(x,y))?[x,y]:null}""")
  assert pt,(s,p.locator(s).bounding_box(),errors[:1])
  if touch:p.touchscreen.tap(*pt)
  else:p.mouse.click(*pt)
 def text(s):return p.locator(s).text_content()
 def wait():
  p.wait_for_function('!document.querySelector("#garage").hidden && !!document.querySelector("#paint button")',polling=100)
  assert not errors,errors[:2]
 def snap(tag):
  if os.getenv("GP_SHOTS"):p.screenshot(path=Path(os.environ["GP_SHOTS"])/(tag+"-"+name+".png"))
  assert not errors,errors[:2]
 p.goto(base+'gp.html?v=22')
 wait()
 assert p.locator('script[defer]').get_attribute('src')=='gp.js?v=22'
 press('#insideCar')
 for j,label in enumerate(['Cutaway','Seats','Pedals','Controls']):
  if j:press('#presets button:nth-child('+str(j+1)+')')
  snap(label)
 press('#closeStudio')
 print(name,'interior inspection PASS',flush=True)
 press('#cup')
 press('#actions button:first-child')
 snap('Endurance')
 for i,run in enumerate(scripts):
  press('#stint'+str(i));wait()
  if i:
   press('#designs')
   press('.design-tabs button:nth-child('+str(run['car']+1)+')')
   press('#actions button:first-child')
  if i==3:snap('Showroom')
  p.evaluate('alignClock()')
  press('#go')
  if touch:press('.pitCall')
  else:p.keyboard.press('b')
  assert text('.pitCall')=='Cancel',errors
  if i==0:
   press('.pitCall');assert 'Pit' in text('.pitCall')
   press('.pitCall');press('.compound');assert 'Wet' in text('.compound')
  script=run['script']
  pos=0
  def drive(end):
   nonlocal pos
   p.evaluate("args=>drive(...args)",[script[pos:],True,end-pos if end>0 else -1,pos>0])
   pos=end
  drive(65)
  assert int(text('.speed b'))>50
  snap('Race-'+str(i+1))
  if i==2 or i==3:
   for _ in range(3):press('#camera')
   drive(83 if i==2 else 116)
   snap('Cabin-'+str(i+1))
   press('#camera')
  if i==2:
   drive(119)
   snap('Bridge')
  if i in (0,3):
   drive(run['pitFrame']-19)
   snap('Lane-'+str(i+1))
  drive(run['pitFrame']+3)
  assert p.locator('.serviceCard').is_visible(),(name,i,text('.pitCall'),errors)
  drive(run['pitFrame']+19)
  assert 'Changing' in text('.serviceCard')
  if i in (0,3):snap('Pit-'+str(i+1))
  drive(run['exitFrame']+9)
  assert 'Repaired' in text('.note') and not text('.telemetry em'),(text('.note'),text('.telemetry em'))
  assert run['tyre'] in text('.pitPanel small')
  drive(run['exitFrame']+86)
  assert text('.telemetry b')==['RAIN','CLEAR','DUST','RAIN'][i]
  snap('Weather-'+str(i+1))
  if i==0:
   for _ in range(3):press('#camera')
   drive(run['exitFrame']+103)
   snap('Windscreen')
   press('#camera')
  drive(-1)
  assert text('#box h2')==('Endurance champion!' if i==3 else 'Round complete!'),(name,i,text('#box h2'),text('#info'),errors)
  assert p.evaluate("JSON.parse(localStorage['shire.gp.cup.1']).endurance["+str(i)+"]")==10
  if i==3:
   snap("Champion")
   before=p.evaluate("localStorage['shire.gp.cup.1']")
   press('#actions button:nth-last-child(2)')
   assert text('#filmLabel')=='RACE REPLAY' and p.locator('#replay').is_visible()
   p.evaluate("tick(7)")
   snap('Finish')
   press('#keepFilm')
   p.wait_for_function("document.getElementById('keepFilm').textContent==='Saved'",polling=180)
   press('#whole')
   p.evaluate("tick(23)")
   press('#playFilm')
   assert text('#playFilm')=='Play'
   press('#filmCam')
   press('#filmSpeed')
   assert text('#filmCam')=='Front' and text('#filmSpeed')=='2×'
   def slide(sel,val):
    p.locator(sel).evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))}",val)
   slide('#scrub',34.52)
   assert text('#filmTime').startswith('0:34.5')
   snap("Replay")
   press('#photo')
   slide('#orbit',2.44)
   slide('#distance',5.95)
   slide('#elevation',1.7)
   snap("Photo")
   with p.expect_download() as download:press('#saveShot')
   f=download.value.path()
   assert f.stat().st_size>30000 and f.read_bytes()[:4]==b'\x89PNG'
   if os.getenv('GP_SHOTS'):
    download.value.save_as(Path(os.environ['GP_SHOTS'])/('Export-'+name+'.png'))
   press('#backFilm');press('#filmDriver')
   assert text('#filmDriver')=='Car 2 / 4'
   snap("Rival")
   press('#finale');p.evaluate('tick(78)')
   assert text('#playFilm')=='Play'
   press('#results')
   assert p.locator('#box').is_visible() and before==p.evaluate("localStorage['shire.gp.cup.1']")
   print(name,'finish, full race, seek, camera, PNG and unchanged standings PASS',flush=True)
  print(name,i+1,'pit, tyres, repairs, weather, finish, points PASS',flush=True)
  press('#actions button:first-child')
 p.reload();wait()
 assert text('#cup')=='Cup 0/32'
 press('#historyGP')
 p.wait_for_function("!!document.querySelector('.watchRace')",polling=150)
 assert 'Docklight' in text('.watchRace') and text('.career div:first-child b')=='4'
 assert '40/40' in text('.scoreLine') and p.locator('.cups .earned').count()>=2
 snap('Trophies')
 press('#actions button:first-child')
 press('#cup');press('#actions button:first-child')
 assert '40/40' in text('#box h2') and 'Endurance champion' in text('#info')
 snap('Standings')
 print(name,'standings reload PASS',flush=True)
 p.close()

def archive_test(b,name,w,h):
 from pathlib import Path
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(170000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text[:1300]) if e.type=='error' else None)
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.add_init_script(clock)
 def check():assert not errors,errors[:2]
 def snap(label):
  if os.getenv("GP_SHOTS"):p.screenshot(path=Path(os.environ["GP_SHOTS"])/(label+"-"+name+".png"))
  check()
 def wait(sel):
  p.wait_for_function("sel=>!!document.querySelector(sel)?.offsetWidth",arg=sel,polling=160)
  check()
 def press(sel):
  wait(sel)
  point=p.locator(sel).evaluate("""el=>{
   el.scrollIntoView({block:'nearest'});
   const b=el.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;
   return el.contains(document.elementFromPoint(x,y))?[x,y]:null}""")
  assert point,(sel,p.locator(sel).bounding_box())
  if touch:p.touchscreen.tap(*point)
  else:p.mouse.click(*point)
  check()
 def tick(n):p.evaluate('n=>tick(n)',n);check()
 def label(sel):return p.locator(sel).text_content()
 p.goto(base+'gp.html?v=22')
 wait('#paint button');snap("Garage")
 press("#settings")
 p.locator('#time').select_option('Day to night')
 press("#apply")
 press('#go')
 tick(16);p.keyboard.down('ArrowUp')
 tick(39);snap('Morning')
 tick(600);p.keyboard.up('ArrowUp')
 assert label('#box h2') in ['Race complete','You won!']
 press('#actions button:nth-last-child(2)')
 press('#keepFilm')
 p.wait_for_function("['Saved','Retry save'].includes(document.getElementById('keepFilm').textContent)",polling=200)
 assert label('#keepFilm')=='Saved',(errors,label('#filmMessage'))
 print(name,'saved race PASS',flush=True)
 press('#results');press('#actions button:last-child')
 before=p.evaluate("localStorage['shire.gp.career.1']")
 p.reload();wait('#paint button')
 press('#historyGP');wait('.watchRace')
 assert 'Lighthouse' in label('.watchRace') and label('.career div:first-child b')=='1'
 snap('Archive')
 press('.watchRace');wait('#playFilm')
 assert label('#results')=='My races'
 def seek(f):
  p.locator('#scrub').evaluate("(el,f)=>{el.value=Number(el.max)*f;el.dispatchEvent(new Event('input'))}",f)
  check()
 seek(.49);snap('Sunset')
 seek(.90);snap('Night')
 seek(.07)
 press('#filmCam')
 assert not p.locator('#video').is_disabled()
 p.on('download',lambda download:print("download",download.suggested_filename,flush=True))
 with p.expect_download(timeout=160000) as video:
  press('#video')
  assert 'Stop' in label('#video'),label('#filmMessage')
  print(name,'video started',flush=True)
  p.wait_for_function("parseFloat(document.querySelector('#video').textContent.split('·')[1])>=0.5",polling=100,timeout=120000)
  if 'Stop' in label('#video'):press('#video')
  p.wait_for_timeout(1100)
  print(name,'video requested',label('#filmMessage'),label('#video'),errors[:1],flush=True)
 clip=video.value.path()
 assert clip.stat().st_size>1000,clip
 if os.getenv('GP_SHOTS'):video.value.save_as(Path(os.environ['GP_SHOTS'])/(name+'-'+video.value.suggested_filename))
 print(name,'clip',video.value.suggested_filename,clip.stat().st_size,flush=True)
 press('#results')
 if p.locator('#replay').is_visible():press('#results')
 wait('.watchRace')
 assert p.evaluate("localStorage['shire.gp.career.1']")==before
 press('#savedFilms button:last-child');press('#actions button:last-child')
 p.wait_for_function("document.querySelector('#savedFilms')?.textContent.includes('After a finish')",polling=150)
 assert p.evaluate("localStorage['shire.gp.career.1']")==before
 print(name,'day to night, replay reload, video export, delete and unchanged statistics PASS',flush=True)
 check();p.close()

def visual_test(b,name,w,h):
 """Use the public menus and the game's own photo exporter on every course."""
 from pathlib import Path
 touch=name!='desk'
 p=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=1,has_touch=touch,is_mobile=touch)
 p.set_default_timeout(180000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text[:3000]) if e.type=='error' else None)
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.add_init_script(clock)
 p.goto(base+'gp.html?v=22',timeout=180000)
 assert p.locator('script[defer]').get_attribute('src')=='gp.js?v=22'
 dest=Path(os.environ['GP_SHOTS']) if os.getenv('GP_SHOTS') else None
 def ready():
  p.wait_for_function('!document.querySelector("#garage").hidden && !!document.querySelector("#paint button")',polling=130)
  assert not errors,errors[:2]
 def press(sel):
  xy=p.locator(sel).evaluate("""el=>{
   el.scrollIntoView({block:'nearest'});
   const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
   return el.contains(document.elementFromPoint(x,y))?[x,y]:null}""")
  assert xy,(name,sel,errors)
  if touch:p.touchscreen.tap(*xy)
  else:p.mouse.click(*xy)
 def capture(tag):
  if dest:p.screenshot(path=dest/(label+'-'+tag+'-'+name+'.png'))
  assert not errors,errors[:2]
 def tick(n):p.evaluate('n=>tick(n)',n)
 def read(sel):return p.locator(sel).text_content()
 ready()
 cars=['Marlin GT','Kestrel R','Skyrill S','Solara RS','Ridgeline X','Vortex P1','Sable V8','Tern XR','Lucent LM','Brisa GT','Torren RX','Velune X']
 # Include each car once. Vary the surface, view and graphics preset.
 pairs=[(0,'Day','Clear'),(1,'Day','Clear'),(2,'Sunset','Clear'),(5,'Night','Rain'),
        (3,'Day','Clear'),(4,'Day','Mist'),(6,'Day','Dust'),(8,'Night','Clear'),
        (9,'Sunset','Rain'),(10,'Day','Clear'),(7,'Sunset','Clear'),(11,'Night','Rain')]
 for track in map(int,os.getenv('GP_ROUTES',','.join(map(str,range(12)))).split(',')):
  car,time,weather=pairs[track]
  if track:
   press('#routes');press('#route'+str(track));ready()
  if car:
   press('#designs');press('.design-tabs button:nth-child('+str(car+1)+')')
   press('#actions button:first-child');ready()
  assert read('#name')==cars[car],(car,read('#name'))
  label=('%02d-'%(track+1))+p.locator('#road').get_attribute('aria-label').split(' on ')[1].replace(' ','-')+'-'+cars[car].replace(' ','-')
  quality={5:'Economy',6:'Auto',7:'Balanced'}.get(track,'High')
  press('#settings')
  for key,value in [('quality',quality),('weather',weather),('time',time),('lens','Cinematic' if track%2==0 else 'Chase')]:
   p.locator('#'+key).select_option(value,timeout=30000)
  press('#apply')
  capture('Garage')
  press('#go')
  tick(16)
  if touch:
   xy=p.locator('.gas').evaluate("el=>{let b=el.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,id:1}}")
   c=p.context.new_cdp_session(p)
   c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[xy]})
   assert p.locator('.gas.held').count()==1
  else:p.keyboard.down('ArrowUp')
  tick(23)
  assert int(read('.speed b'))>90 and read('.telemetry b')==weather.upper()
  capture('Race')
  if touch:
   c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
   c.detach()
  else:p.keyboard.up('ArrowUp')
  tick(24)
  capture('Bend')
  p.keyboard.down('ArrowUp');tick(1180);p.keyboard.up('ArrowUp')
  assert read('#box h2') in ('Race complete','You won!'),(name,track,errors)
  if track in (0,2,3,4,8,9,11):
   press('#actions button:nth-last-child(2)')
   press('#whole')
   p.locator('#scrub').evaluate("(el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))}",[4.1,5,6,3.3,3.85,4,4,4,4.4,3.5,4,5.7][track])
   press('#photo')
   for shot,angle in [('Front',2.42),('Rear',-.7)]:
    if not dest:break
    p.evaluate("""([yaw,distance])=>{
     const field=id=>document.getElementById(id);
     field('orbit').value=yaw;
     field('elevation').value=yaw>0?1.13:1.52;
     field('distance').value=distance;
     field('orbit').dispatchEvent(new Event('input'))
    }""",[angle,5.4 if name=='phone' else 4.93 if name=='tablet' else 4.51])
    with p.expect_download() as dl:press('#saveShot')
    dl.value.save_as(dest/(label+'-'+shot+'-'+name+'.png'))
   press('#backFilm');press('#results')
  press('#actions button:last-child');ready()
  print(name,label,quality,time,weather,'PASS',flush=True)
 p.close()

with sync_playwright() as pw:
 options=dict(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage'])
 if base.startswith('https:') and os.getenv('HTTPS_PROXY'):options['proxy']={'server':os.environ['HTTPS_PROXY']}
 b=pw.chromium.launch(**options)
 for size in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or size[0] in sys.argv:
   if os.getenv('VISUAL_ONLY'):
    visual_test(b,*size)
    continue
   if os.getenv('ARCHIVE_ONLY'):
    archive_test(b,*size)
    continue
   if os.getenv('ENDURANCE_ONLY'):
    endurance_test(b,*size)
    continue
   if os.getenv('DRIFT_ONLY'):
    drift_test(b,*size)
    continue
   if os.getenv('LATE_CUP'):
    cup_test(b,*size)
    continue
   if os.getenv('TRACKS_ONLY'):
    if size[0]=='desk' and os.getenv('WIDE_CAPTURE'):
     size=('desk',1672,941)
    track_test(b,*size)
    continue
   if not os.getenv('CUP_ONLY') and not os.getenv('QUICK_ONLY'):studio_test(b,*size)
   if os.getenv('STUDIO_ONLY'):continue
   if not os.getenv('CUP_ONLY'):run(b,*size)
   if not os.getenv('QUICK_ONLY'):cup_test(b,*size)
 b.close()
