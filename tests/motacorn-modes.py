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
 p.set_default_timeout(150000)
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

 def launch():
  go('#launch');p.wait_for_selector('#play');p.wait_for_selector('#panel',state="hidden");frames(14)
 def done():
  p.wait_for_selector('#panel');print(p.locator('#panel').inner_text()[:155],flush=True)
 def back():
  go('[data-action=paddock]');frames()
 def hold(n):
  p.keyboard.down("ArrowUp");frames(n);p.keyboard.up("ArrowUp")
 if device in ('Mobile','Tablet'):
  go('#more');go('[data-action=endurance]')
  go('#forecast');p.select_option('#fresh','2');p.check('#fix');go('#confirmPlan')
  go('#practice');p.wait_for_selector('#play');frames(12)
  hold(32);snap('Service')
  assert 'Service' in p.locator('#signal').inner_text()
  go('#pause');before=p.locator('#clock').inner_text();frames(12);assert p.locator('#clock').inner_text()==before
  go('[data-action=resume]');hold(54);done();assert 'Mixed tyres' in p.locator('#panel').inner_text();back()
  launch();hold(22);go('[data-action=call]');p.select_option('#stops','0');go('#confirmPlan')
  hold(8);assert 'lap 2' in p.locator('#goal').inner_text();snap('Endurance');go('#pause');back()
 go('#more');go('[data-action=trial]')
 go('[data-action=tracks]');go('[data-action=track0]')
 launch();hold(360);done()
 assert 'Ghost saved' in p.locator('#panel').inner_text()
 go('[data-action=film]');frames(51);go('#run');frames()
 for n in range(4):
  go('#lens');frames(2)
 snap('Flyby');go('#rate');p.locator('#timeline').evaluate('el=>{el.value=el.max*.67;el.dispatchEvent(new Event("input"))}');frames(3);go('#exitFilm');back()
 p.reload();p.wait_for_selector('#home');frames()
 go('#more');go('[data-action=trial]');launch();hold(14);frames(3);hold(7)
 assert 'Best' in p.locator('#goal').inner_text();snap('Ghost')
 go('#pause');back()
 go('#open');go('header [data-action=setup]');p.select_option('#setweather','4');go('#apply');go('#forecast')
 p.select_option('#pattern','2');go('#confirmPlan');launch();hold(121);snap('Onset');assert 'Onset' in p.locator('#context').inner_text();hold(28);snap('Showers')
 assert 'Rain' in p.locator('#context').inner_text()
 go('#pause');back()
 print("MODES PASS",device,errors,flush=True)
 assert not errors
 browser.close()
