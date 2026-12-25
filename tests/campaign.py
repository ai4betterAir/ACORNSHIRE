"""End-to-end campaign checks. SPOOLWING_URL points to the site root, ending in /."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
url=os.environ.get("SPOOLWING_URL","http://127.0.0.1:4173/")
shots=Path(os.getenv('SHOTS','dist/checks'))
shots.mkdir(exist_ok=True,parents=True)
args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']
# Advance gameplay by one 125 ms simulation step per frame on software WebGL.
# The actual game engine, checkpoints and 3D renderer remain enabled.
tick="""()=>{
 if(window.accelerated)return;
 const native=window.requestAnimationFrame.bind(window);
 let timer=performance.now();
 window.requestAnimationFrame=fun=>native(()=>fun(timer=Math.max(performance.now(),timer+125)));
 window.accelerated=true;
}"""
# Read the same directions that players see. No calls into the game model.
pilot="""()=>{
 let last=0;
 function drive(){
  const hint=document.querySelector('#hint')?.textContent;
  if(!hint)return;
  const lane=['Left','Centre','Right'].findIndex(x=>hint.startsWith(x))-1;
  if(lane>=-1&&lane!==last){
    const dif=lane-last;
    for(let i=0;i<Math.abs(dif);i++)document.querySelector(dif<0?'[data-a=left]':'[data-a=right]').click();
    last=lane;
  }
  window.dispatchEvent(new KeyboardEvent(hint.includes('Hold')?'keydown':'keyup',{code:'Space'}));
  requestAnimationFrame(drive);
 }
 drive()
}"""
def run(b,name,w,h):
 errors=[]
 touch=name!='desk'
 pg=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,device_scale_factor=float(os.environ.get('DPR','1')))
 pg.set_default_timeout(45000)
 pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.on('console',lambda msg:errors.append(msg.text[:128]) if msg.type=='error' else None)
 pg.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 def go(a):
  el=pg.locator('[data-a="'+a+'"],[data-do="'+a+'"]').first
  if touch:el.tap()
  else:el.click()
 def snap(t):
  pg.screenshot(path=str(shots/(name+t+'.jpg')),quality=90,scale='css')
 def inside():
  return pg.evaluate("""()=>[...document.querySelectorAll('button:not([hidden])')].filter(b=>{
   const r=b.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1||b.scrollWidth>b.clientWidth+2}).map(b=>b.innerText)""")
 def state():
  return pg.evaluate("JSON.parse(localStorage.getItem('spoolwing.campaign.1'))")
 pg.goto(url+'spoolwing.html',wait_until='domcontentloaded')
 pg.locator('[data-do=campaign]').wait_for()
 pg.evaluate('document.fonts.ready')
 snap('start');assert not inside(),inside()
 go('campaign');pg.locator('[data-a=level0]').wait_for()
 assert pg.locator('[data-a=level1]').is_disabled()
 snap('map');assert not inside(),inside()
 for level,legs in enumerate([['Drive','Glide'],['Boat','Glide'],['Drive','Boat','Glide']]):
  if level==0:go('level0')
  go('kit')
  if level<2:assert pg.locator('[data-a=rig'+str(level+1)+']').is_disabled()
  go('rig'+str(level));go('dye2'+str(level+1));go('preview'+str([0,1,2][level]))
  pg.wait_for_function("document.querySelector('#model').naturalWidth>0")
  snap('gear'+str(level));print(name,'gear',level,inside(),flush=True)
  go('done');assert state()['rig']==level
  for index,mode in enumerate(legs):
   key=str(level)+str(index)
   fast=(index+level)%2==1
   if name=='tablet':fast=not fast
   if fast:go('hard')
   pg.wait_for_function("[...document.querySelectorAll('.vista img')].length===2 && [...document.querySelectorAll('.vista img')].every(i=>i.naturalWidth>0)")
   assert not inside(),inside()
   snap(key+'route')
   pg.evaluate(tick);go('go');pg.locator('#hint').wait_for()
   assert pg.locator('.badge').inner_text().startswith(mode)
   if index==0 and level==0:go('pause');go('resume')
   pg.evaluate(pilot)
   pg.wait_for_function("document.querySelector('#total')?.innerText.startsWith('1 /')",timeout=75000)
   snap(key+'ride')
   pg.locator('#hint').wait_for(state='detached',timeout=195000)
   result=pg.locator('#ui').inner_text()
   print(name,key,result[:120].replace('\n',' '),errors,flush=True)
   assert 'Try this leg' not in result and '8/8' in result,result
   if index<len(legs)-1:
    assert state()['checkpoints'][str(level)][-1]['count']==8
    if index==0:
     pg.reload()
     assert 'Resume' in pg.locator('[data-a=level'+str(level)+']').inner_text()
     go('level'+str(level))
  assert state()['cleared']==level+1 and state()['marks'][level]==3
  snap('result'+str(level))
  if level<2:go('level'+str(level+1))
 assert 'All beacons lit!' in result
 go('map');pg.reload()
 assert state()['marks']==[3,3,3] and state()['checkpoints']=={}
 go('title');pg.locator('[data-do=guest]').wait_for()
 assert not errors,errors
 print(name,'PASS',flush=True)
 pg.close()
with sync_playwright() as pw:
 opts={'executable_path':os.environ.get('CHROMIUM_PATH'),'args':args}
 if url.startswith('https') and os.environ.get('HTTPS_PROXY'):opts['proxy']={'server':os.environ['HTTPS_PROXY']}
 b=pw.chromium.launch(**opts)
 for row in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or row[0] in sys.argv:run(b,*row)
 b.close()
