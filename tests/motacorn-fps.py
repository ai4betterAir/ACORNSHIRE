"""Normal refresh timing on the complete game page. No animation-clock hooks."""
import os,json,sys,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(os.environ.get("CAPTURES","../shots25"))
out.mkdir(parents=True,exist_ok=True)
seconds=int(os.getenv("SECONDS_PER_RUN", "20"))
devices={'Mobile':(390,844,'Low'),'Tablet':(1180,820,'Balanced'),'Desktop':(1366,768,'Performance'),'Wide':(1920,1080,'High'),'Flats':(844,390,'Low')}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=(['--disable-gpu','--use-angle=swiftshader-webgl'] if os.getenv('CPU_COMPOSITOR') else ['--use-angle=swiftshader'])+['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 for device in sys.argv[1:] or ['Mobile','Tablet','Desktop']:
  w,h,q=devices[device]
  q=os.getenv('QUALITY',q)
  touch=device not in ['Desktop','Wide']
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch)
  p.set_default_timeout(150000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda e:errors.append(e.text[:450]) if e.type=='error' else None)
  p.goto(os.getenv("GAME_URL") or os.environ['SHIRE_URL']+'motacorn.html')
  def click(sel):
   if touch:p.tap(sel)
   else:p.click(sel)
  click('#open');click('[data-action=tracks]');click('[data-action=track11]');click('header [data-action=setup]')
  if os.getenv('CHECK_DEFAULT'):assert p.locator('#setquality option:checked').inner_text()==q
  if os.getenv('LOCK'):p.check('#setnative')
  if os.getenv('METER'):p.check("#settelemetry")
  p.select_option('#setquality',label=q);p.select_option('#setweather',label="Rain");p.select_option('#settime',label="Night")
  click('#apply');click('#launch');p.wait_for_selector('#play')
  if touch:
   v=p.locator('[data-key=go]').bounding_box()
   c=p.context.new_cdp_session(p)
   c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[dict(x=v['x']+v['width']/2,y=v['y']+v['height']/2)]})
  else:p.keyboard.down('ArrowUp')
  p.wait_for_function("parseInt(document.querySelector('#speed').textContent)>0")
  report=p.evaluate("""async seconds=>{
   const canvas=document.querySelector('#world'),gl=canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_debug_renderer_info')
   const clock=()=>document.querySelector('#clock').textContent
   const start=performance.now(),before=clock(),dt=[],buffers=new Set()
   let last=start
   while(performance.now()-start<seconds*1000){
     await new Promise(r=>requestAnimationFrame(r))
     const time=performance.now()
     dt.push(time-last);last=time
     buffers.add(canvas.width+'x'+canvas.height)
   }
   dt.sort((a,b)=>a-b)
   const slow=dt.slice(-Math.ceil(dt.length/100))
   return {renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unknown',viewport:[innerWidth,innerHeight],buffers:[...buffers],start:before,end:clock(),elapsed:last-start,frames:dt.length,medianFPS:1000/dt[Math.floor(dt.length/2)],meanFPS:1000*dt.length/(last-start),p95ms:dt[Math.floor(dt.length*.95)],p99ms:dt[Math.floor(dt.length*.99)],over20:dt.filter(n=>n>20).length,over33:dt.filter(n=>n>33.4).length,over50:dt.filter(n=>n>50).length,onePercentLow:slow.length*1000/slow.reduce((a,b)=>a+b),slowest:dt.at(-1)}
  }""",seconds)
  if os.getenv('METER'):
   assert 'FPS' in p.locator('#data').inner_text()
  if os.getenv("LOCK"):assert report["buffers"]==[f"{w}x{h}"],report
  print(json.dumps({**report,"composition":"cpu" if os.getenv("CPU_COMPOSITOR") else "swiftshader","layout":device,"locked":bool(os.getenv("LOCK")),"tag":os.getenv("TAG"),'quality':q,'browser':b.version,'errors':errors}),flush=True)
  p.screenshot(path=out/(os.getenv("TAG","Wet")+"-"+device+".png"))
  assert not errors,errors
  p.close()
 b.close()
