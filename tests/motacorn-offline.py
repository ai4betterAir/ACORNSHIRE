"""Verify offline navigation, existing progress, actual race inputs and fallback."""
import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.getenv('MOTO25','../Motacorn-25.html')).resolve()
url=root.as_uri()
out=Path(os.getenv('CAPTURES','../shots25'))
proof=json.loads(Path(os.getenv('MOTO_PROOF','../proof20.json')).read_text())
out.mkdir(exist_ok=True,parents=True)
s=Path('tests/motacorn-browser.py').read_text()
clock=s.split('clock="""')[1].split('"""')[0].replace('window.framesForTest=n=>{','''
 window.driveTrace=trace=>{
  // Send the recorded keys through the actual game input handlers.
  let old=0,at=0
  run=false
  for(let [tick,mask] of trace.concat([[16000,0]])){
   while(tick>at){
    let n=Math.min(tick-at,15)
    cb(now+=n*(1000/60)+(at===0?.01:0));at+=n
   }
   for(const [i,code] of ['ArrowUp','Space','ArrowLeft','ArrowRight'].entries()){
    if(((mask^old)>>i)&1)window.dispatchEvent(new KeyboardEvent(mask&(1<<i)?'keydown':'keyup',{code}))
   }
   old=mask
  }
  run=true
 }
 window.framesForTest=n=>{
''')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--disable-gpu','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 def page(init=""):
  p=b.new_page(viewport={'width':980,'height':620},offline=True)
  p.set_default_timeout(90000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('request',lambda r:errors.append(r.url[:90]) if r.url.startswith('http') else None)
  p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
  p.add_init_script(clock)
  if init:p.add_init_script(init)
  p.goto(url)
  return p
 errors=[]
 p=page("HTMLCanvasElement.prototype.getContext=()=>null")
 p.wait_for_selector('#fallback')
 assert 'WebGL 2' in p.locator('#loading').inner_text()
 p.close()
 print("Fallback PASS",errors,flush=True)
 for name,init in [('blocked',"Object.defineProperty(window,'localStorage',{get(){throw new Error('storage disabled')}})"),('corrupt',"localStorage.setItem('motacorn.profile.v1','{')")]:
  p=page(init)
  p.wait_for_selector('#home')
  if name=='blocked':assert p.locator('#warn').is_visible()
  p.click('#series');p.click('[data-action=levels]');assert p.locator('.pick:disabled').count()==31
  p.close()
  print(name,"PASS",errors,flush=True)
 p=page()
 p.wait_for_selector('#home')
 profile=proof['profile']
 profile.update(won=31,bike=11,looks={'1-11':{'part':24}})
 profile['best'].pop('L31')
 p.evaluate("""v=>{localStorage.setItem('motacorn.profile.v1',JSON.stringify(v));localStorage.setItem('motacorn.settings.v1',JSON.stringify({quality:'Low'}))}""",profile)
 p.reload();p.wait_for_selector('#home');p.evaluate('framesForTest(1)')
 p.click('#series')
 assert "32" in p.locator('#launch').inner_text()
 p.click('#launch')
 p.wait_for_selector('#play')
 p.evaluate('framesForTest(12)')
 print("Offline circuit loaded",errors,flush=True)
 p.evaluate('a=>driveTrace(a)',proof['log'][31]['results']['11']['inputs'])
 print(p.locator('#panel').inner_text()[:250],errors,flush=True)
 p.wait_for_selector('[data-action=honours]')
 p.click('[data-action=honours]')
 assert p.locator('.pick').count()==32
 p.screenshot(path=out/'Motacorn-25-Honours.png')
 p.reload();p.wait_for_selector('#home');p.evaluate('framesForTest(1)');p.click('#series')
 assert p.locator('.pick').count()==32
 p.click('[data-action=finale]')
 assert '32' in p.locator('#launch').inner_text()
 v=p.evaluate("JSON.parse(localStorage.getItem('motacorn.profile.v1'))")
 assert v['won']==32 and v['looks']['1-11']['part']==24
 assert not errors,errors
 print("OFFLINE PASS",flush=True)
 b.close()
