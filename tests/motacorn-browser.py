"""Run with Playwright and a WebGL 2 browser. Use SHIRE_URL to test Pages."""
import os,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
url=os.getenv('SHIRE_URL','http://127.0.0.1:4197/')
out=Path(os.getenv('CAPTURES','../captures'))
out.mkdir(exist_ok=True,parents=True)
device=sys.argv[1] if len(sys.argv)>1 else 'Desktop'
width,height,route,weather={'Desktop':(1366,768,0,0),'Mobile':(390,844,1,0),'Tablet':(1024,768,3,1),'Flats':(844,390,2,3)}[device]
mobile=device!='Desktop'
# Step the existing frame callback and skip intermediate draw calls for software
# rendering. Screenshots always run the full renderer, with no game-state injection.
clock="""(()=>{
 let cb,run=true,now
 const native=window.requestAnimationFrame.bind(window)
 window.requestAnimationFrame=f=>{if(!f.name||f.length!==1)return native(f); if(!cb||f===cb){cb=f;return 1}return native(f)}
 const gl=WebGL2RenderingContext.prototype
 for(let name of ['drawElements','drawArrays','clear','clearBufferfv']){
   const orig=gl[name];gl[name]=function(...args){if(run)return orig.apply(this,args)}
 }
 window.framesForTest=n=>{
  now=Math.max(now||0,performance.now())
  for(let i=0;i<n;i++){run=i===n-1;cb(now+=250)}
  run=true
 }
})()"""
with sync_playwright() as pw:
 args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=args)
 p=browser.new_page(viewport={'width':width,'height':height},is_mobile=mobile,has_touch=mobile,device_scale_factor=1)
 p.set_default_timeout(65000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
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
 p.goto(url+'motacorn.html')
 p.wait_for_selector('#home');frames()
 snap('Paddock')
 go('[data-action=bikes]');assert p.locator('.pick').count()==6
 go('[data-action=bike2]');frames()
 go('#series');go('[data-action=levels]');assert p.locator('.pick:disabled').count()==7
 go('[data-action=close]');go('#open');go('[data-action=tracks]');go('[data-action=track'+str(route)+']')
 go('header [data-action=setup]');p.select_option('#setweather',str(weather));go('#apply')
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
 frames(24 if mobile else 35);assert int(p.locator('#speed').text_content())>20
 snap('Ride')
 if mobile:touch([],'touchEnd')
 else:p.keyboard.up('ArrowUp')
 go('#view');frames();snap('Trackside')
 go('#view');frames();assert p.locator('#view').inner_text()=='Fairing'
 go('#view');frames();snap('Visor')
 go('#pause');before=p.locator('#clock').text_content();frames(7);assert p.locator('#clock').text_content()==before
 go('[data-action=resume]');frames(3);assert p.locator('#clock').text_content()!=before
 go('#pause');go('[data-action=paddock]');frames()
 assert p.locator('#home').is_visible() and not errors,errors
 print('PASS',device,url,flush=True)
 browser.close()
