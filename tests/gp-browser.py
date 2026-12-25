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
for(const f of ['drawElements','drawArrays']){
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
 p.set_default_timeout(36000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.on('console',lambda e:errors.append(e.text[:120]) if e.type=='error' else None)
 p.goto(base)
 p.wait_for_selector('article[data-id=gp] a')
 assert p.locator('article').count()==6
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
 tick(540)
 assert 'wins' in read('#box h2') or 'heat' in read('#box h2')
 print(name,'independent controls, split screen, 2 laps and results PASS',flush=True)
 assert not errors,errors[:4]
 p.close()
with sync_playwright() as pw:
 options=dict(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage'])
 if base.startswith('https:') and os.getenv('HTTPS_PROXY'):options['proxy']={'server':os.environ['HTTPS_PROXY']}
 b=pw.chromium.launch(**options)
 for size in [('phone',390,844),('tablet',1024,768),('desk',1366,768)]:
  if len(sys.argv)==1 or size[0] in sys.argv:run(b,*size)
 b.close()
