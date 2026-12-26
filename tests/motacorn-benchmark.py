"""Measure normal browser frames. Run this test separately from stepped UI checks."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json,base64,sys
url=os.environ['SHIRE_URL']
folder=Path(os.getenv('CAPTURES','../shots20'))
folder.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 for w,h,q in [(390,844,'Low'),(1366,768,'Balanced')]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=w==390,is_mobile=w==390)
  p.set_default_timeout(150000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(url+'motacorn.html')
  p.click('#open')
  p.click('[data-action=tracks]')
  p.click('[data-action=track11]')
  p.click('header [data-action=setup]')
  p.select_option('#setquality',label=q)
  p.select_option('#setweather',label="Rain")
  p.select_option('#settime',label="Night")
  p.click('#apply')
  p.click('#launch')
  p.wait_for_selector('#play')
  p.keyboard.down('ArrowUp')
  p.wait_for_function("parseInt(document.querySelector('#speed').textContent)>0")
  report=p.evaluate("""async ()=>{
   const canvas=document.querySelector('#world'),gl=canvas.getContext('webgl2'),ext=gl.getExtension('WEBGL_debug_renderer_info')
   const clock=()=>document.querySelector('#clock').textContent
   const video=canvas.captureStream(30), chunks=[],rec=new MediaRecorder(video,{mimeType:"video/webm;codecs=vp8",videoBitsPerSecond:1800000})
   const complete=new Promise(resolve=>rec.onstop=resolve)
   rec.ondataavailable=e=>chunks.push(e.data)
   const start=performance.now(),before=clock(),dt=[]
   let last=start
   rec.start()
   while(performance.now()-start<60000){
     await new Promise(r=>requestAnimationFrame(r))
     const time=performance.now()
     dt.push(time-last);last=time
   }
   rec.stop();await complete
   window.clip=new Blob(chunks,{type:"video/webm"})
   dt.sort((a,b)=>a-b)
   const slow=dt.slice(-Math.ceil(dt.length/100))
   return {renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unknown',viewport:[innerWidth,innerHeight],drawingBuffer:[canvas.width,canvas.height],start:before,end:clock(),elapsed:last-start,frames:dt.length,medianFPS:1000/dt[Math.floor(dt.length/2)],onePercentLow:slow.length*1000/slow.reduce((a,b)=>a+b),bytes:clip.size}
  }""")
  print(json.dumps({**report,'quality':q,'browser':b.version,'errors':errors}),flush=True)
  assert not errors
  with open(folder/('stormglass-'+q+'.webm'),'wb') as out:
   for pos in range(0,report['bytes'],500000):
    chunk=p.evaluate("""async n=>new Promise(resolve=>{const reader=new FileReader;reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(clip.slice(n,n+500000))})""",pos)
    out.write(base64.b64decode(chunk))
  p.close()
 b.close()
