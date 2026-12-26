"""Run with Playwright and a WebGL 2 browser. Use SHIRE_URL to test Pages."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
url=os.getenv('SHIRE_URL','http://127.0.0.1:4197/')
out=Path(os.getenv('CAPTURES','../captures'))
out.mkdir(exist_ok=True,parents=True)
device=sys.argv[1] if len(sys.argv)>1 else 'Desktop'
width,height,route,weather={'Desktop':(1366,768,11,1),'Mobile':(390,844,9,0),'Tablet':(1180,820,8,0),'Portrait':(820,1180,8,0),'Flats':(844,390,10,0)}[device]
mobile=device!='Desktop'
# Step the existing frame callback and skip intermediate draw calls for software
# rendering. Screenshots always run the full renderer, with no game-state injection.
clock="""(()=>{
 let cb,run=true,now
 const native=window.requestAnimationFrame.bind(window)
 window.requestAnimationFrame=f=>{if(!f.name||f.length!==1)return native(f); if(!cb||f===cb){cb=f;return 1}return native(f)}
 const gl=WebGL2RenderingContext.prototype
 for(let name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','clear','clearBufferfv']){
   const orig=gl[name];gl[name]=function(...args){if(run)return orig.apply(this,args)}
 }
 window.framesForTest=n=>{
  now=Math.max(now||0,performance.now())
  for(let i=0;i<n;i++){run=i===n-1;cb(now+=250)}
  run=true
 }
})()"""
with sync_playwright() as pw:
 args=['--enable-unsafe-swiftshader','--disable-gpu','--use-angle=swiftshader-webgl','--disable-dev-shm-usage']
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=args)
 p=browser.new_page(viewport={'width':width,'height':height},is_mobile=mobile,has_touch=mobile,device_scale_factor=1)
 p.set_default_timeout(120000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:1700]) if m.type=='error' else None)
 p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 p.add_init_script(clock)
 def go(selector):
  if mobile:p.locator(selector).tap()
  else:p.locator(selector).click()
 def frames(n=1):
  p.evaluate('n=>framesForTest(n)',n)
 def snap(name):
  assert not errors,errors
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  p.screenshot(path=str(out/('Motacorn-'+device+'-'+name+'.png')))
  print(name,p.locator('#clock').text_content(),p.locator('#speed').text_content(),flush=True)
 p.goto(os.getenv('GAME_URL',url+'motacorn.html'))
 p.wait_for_selector('#home');frames()
 snap('Paddock')
 go('[data-action=bikes]');assert p.locator('.pick').count()==12
 go('[data-action=bike'+str(max(9,route))+']');go('#riderToggle');frames();snap('Rider')
 go('#tools [data-action=walk]');frames();snap("Walkaround");go("#return");frames()
 go('#series');go('[data-action=levels]');assert p.locator('.pick:disabled').count()==31
 go('[data-action=close]');go('#open');go('[data-action=tracks]');go('[data-action=track'+str(route)+']')
 go('header [data-action=setup]');p.select_option('#setweather',str(weather))
 if os.getenv('LOCK'):p.check('#setnative')
 if device=='Desktop' or os.getenv('DETAIL_ONLY'):
  p.select_option('#setquality',label='High')
 if device=='Desktop':
  p.select_option('#settime',label='Night')
 go('#apply')
 go('#launch');p.wait_for_selector('#play');frames(2);snap('Grid')
 if mobile:
  c=p.context.new_cdp_session(p)
  def touch(keys,event):
   pts=[]
   for k in keys:
    v=p.locator('[data-key='+k+']').bounding_box()
    pts.append({'id':1 if k=='go' else 2,'x':v['x']+v['width']/2,'y':v['y']+v['height']/2})
   c.send('Input.dispatchTouchEvent',{'type':event,'touchPoints':pts})
  touch(['go','left'],'touchStart');assert p.locator('.held').count()==2
  frames(11);touch([],'touchEnd');touch(['go'],'touchStart')
 else:p.keyboard.down('ArrowUp')
 frames((24 if mobile else 35)+int(os.getenv('EXTRA_RIDE_FRAMES','0')));assert int(p.locator('#speed').text_content())>20
 if os.getenv('LOCK'):assert p.evaluate('[world.width,world.height]')==[width,height]
 snap('Ride')
 if mobile:touch([],'touchEnd')
 else:p.keyboard.up('ArrowUp')
 if os.getenv('DETAIL_ONLY'):
  print('DETAIL PASS',device)
  browser.close()
  sys.exit(0)
 go('#view');frames();snap('Trackside')
 go('#view');frames();assert p.locator('#view').inner_text()=='Fairing'
 go('#view');frames();snap('Visor')
 go('#pause');before=p.locator('#clock').text_content();frames(7);assert p.locator('#clock').text_content()==before
 go('[data-action=resume]');frames(3);assert p.locator('#clock').text_content()!=before
 go('#pause');go('[data-action=paddock]');frames()
 assert p.locator('#home').is_visible() and not errors,errors
 print('PASS',device,os.getenv('GAME_URL',url),flush=True)
 go('#twin')
 p.select_option('#mount0','10');p.select_option('#mount1','11')
 p.locator('#hand1').check()
 p.locator('#leather1').evaluate('el=>el.value="#b93811"')
 go('#ready')
 def profile():
  return p.evaluate("JSON.parse(localStorage.getItem('motacorn.profile.v1'))")
 assert profile()['looks']['1-10']['suit']=='#19242e' and profile()['looks']['2-11']['suit']=='#b93811'
 go('[data-action=tracks]');go('[data-action=track'+str(route)+']');frames()
 go('#launch');p.wait_for_selector('#duo');frames(12)
 def speeds():
  return [int(p.locator('#velocity'+str(i)).inner_text().split()[0]) for i in range(2)]
 def both(down,controls):
  if mobile:
   touches=[]
   for n,key in enumerate(controls):
    sel='[data-player="'+str(n%2)+'"] [data-drive="'+key+'"]'
    v=p.locator(sel).bounding_box()
    touches.append({'id':n+1,'x':v['x']+v['width']/2,'y':v['y']+v['height']/2})
   c.send('Input.dispatchTouchEvent',{'type':'touchStart' if down else 'touchEnd','touchPoints':touches if down else []})
   assert p.locator('.held').count()==(len(controls) if down else 0)
  else:
   for j,key in enumerate(controls):
    code=[dict(left='ArrowLeft',go='ArrowUp',brake='ArrowDown'),dict(right='d',go='w',brake='s')][j%2][key]
    (p.keyboard.down if down else p.keyboard.up)(code)
 both(True,['go','go']);frames(22);both(False,['go','go'])
 speed=speeds()
 assert min(speed)>40,speed
 snap('TwinGrid')
 both(True,['brake','brake','left','right']);frames(2);assert all(x<y for x,y in zip(speeds(),speed))
 both(False,['brake','brake','left','right'])
 go('#lens1');frames();assert p.locator('#lens0').inner_text()=='Follow' and p.locator('#lens1').inner_text()=='Trackside'
 stopped=speeds();go('[data-player="0"] .halt');p.set_viewport_size(dict(width=height,height=width));frames(2)
 assert speeds()==stopped
 p.set_viewport_size(dict(width=width,height=height));go('[data-action=resume]')
 after=speeds();frames(2);assert all(x<y for x,y in zip(speeds(),after))
 assert p.locator('.held').count()==0
 both(True,['go','go']);frames(12);snap('SplitViews')
 if device=='Desktop':
  frames(760);assert 'Solo times unchanged' in p.locator('#panel').inner_text()
  snap('TwinResult')
  assert all(r["last"] for r in p.evaluate("JSON.parse(localStorage.getItem('motacorn.twin.v1'))"))
 else:
  both(False,['go','go']);go('[data-player="1"] .halt')
 go('[data-action=paddock]');frames()
 assert not profile()['best'] and not profile()['won']
 assert not errors,errors
 print('TWIN PASS',device,route,flush=True)
 browser.close()
