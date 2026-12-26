"""Count GL submissions for identical simulation ticks. This is not the FPS benchmark."""
import os,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(os.environ.get("CAPTURES","../shots25"))/"work"
out.mkdir(exist_ok=True,parents=True)
clock=Path('tests/motacorn-browser.py').read_text().split('clock="""')[1].split('"""')[0]
clock=clock.replace("now=Math.max(now||0,performance.now())","if(!now) now=60000")
clock=clock.replace('framesForTest=n=>','framesForTest=(n,ms=250)=>').replace('now+=250','now+=ms')
counter="""(()=>{
 const gl=WebGL2RenderingContext.prototype
 const upload=gl.bufferSubData
 gl.bufferSubData=function(target,offset,data,source=0,length=0){
  if(window.stats){stats.writes++;stats.bytes+=(length||data.length-source)*data.BYTES_PER_ELEMENT}
  return upload.apply(this,arguments)
 }
 for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
  const f=gl[name],el=name.includes("Elements"),inst=name.endsWith("Instanced");
  gl[name]=function(...args){
   const n=args[el?1:2],count=inst?args[args.length-1]:1
   if(window.stats){
    stats.calls++
    if(args[0]===this.TRIANGLES)stats.triangles+=n*count/3
   }
   return f.apply(this,args)
  }
 }
})()"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--disable-gpu','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 for name,w,h,q in [('Mobile',390,844,'Low'),('Tablet',1180,820,'Balanced'),('Desktop',1366,768,'Performance')]:
  if os.getenv("LAYOUT",name)!=name:continue
  for fn in sys.argv[1:]:
   p=b.new_page(viewport=dict(width=w,height=h),has_touch=name!='Desktop',is_mobile=name!='Desktop')
   p.set_default_timeout(160000)
   errors=[]
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda e:errors.append(e.text[:500]) if e.type=='error' else None)
   p.add_init_script(counter+';'+clock)
   p.goto(Path(fn).resolve().as_uri())
   for key in ['#open','[data-action=tracks]','[data-action=track11]','header [data-action=setup]']:
    p.click(key)
   assert p.locator('#setquality option:checked').inner_text()==q
   if os.getenv('QUALITY'):
    qrun=os.environ['QUALITY']
    p.select_option('#setquality',label=qrun)
   else:qrun=q
   p.check('#setnative')
   p.select_option('#settime',label="Night")
   p.select_option('#setweather',label="Rain")
   p.click('#apply');p.click('#launch');p.wait_for_selector('#play')
   p.keyboard.down('ArrowUp')
   stats=p.evaluate("""rounds=>{
     framesForTest(58)
     const rows=[]
     for(let i=0;i<rounds;i++){
       if(i%2===0)framesForTest(3)
       window.stats={calls:0,triangles:0,writes:0,bytes:0}
       framesForTest(1,16.6667)
       rows.push({...window.stats,clock:document.querySelector('#clock').textContent,buffer:[world.width,world.height],speed:document.querySelector('#speed').textContent})
       window.stats=null
     }
     return rows
   }""",int(os.getenv("ROUNDS",12)))
   assert not errors,errors
   fn=Path(fn).stem
   p.screenshot(path=out/(fn+'-'+name+'.png'))
   print(json.dumps(dict(file=fn,layout=name,quality=qrun,writes=sum(a['writes'] for a in stats),bytes=sum(a['bytes'] for a in stats),calls=sum(a['calls'] for a in stats),triangles=sum(a['triangles'] for a in stats),samples=stats)),flush=True)
   p.close()
 b.close()
