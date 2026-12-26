from playwright.sync_api import sync_playwright
from pathlib import Path
import os
out=Path(os.getenv('CAPTURES','../shots25'))/'inspection'
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--enable-unsafe-swiftshader','--disable-gpu','--use-angle=swiftshader-webgl','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':896,'height':504})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e: errors.append(e.text[:350]) if e.type=='error' else None)
 p.goto(os.environ['SHIRE_URL']+'motacorn.css')
 p.add_script_tag(path='../visual25.js')
 def snap(name):
  assert not errors,errors
  p.screenshot(path=out/(name+'.jpg'),quality=91)
 for idx in range(12):
  for side in ['Front','Rear']:
   p.evaluate('a=>exhibit(...a)',[idx,side=='Front']);snap('B%02d-%s'%(idx+1,side))
 p.evaluate('closeStage()')
 for turn in range(2):
  for i in range(12):
   if turn==1 and i not in (0,5,11):continue
   p.evaluate('a=>buildStage(...a)',[i,'Showers' if turn else 'Dry','High' if turn else 'Balanced'])
   if turn:
    for second in [4,22,45,78]:
     phase,water,d=p.evaluate('a=>captureRide(0,a)',second)
     print(i+1,phase,water,d,flush=True);snap('T%02d-%s'%(i+1,phase))
   else:
    p.evaluate('captureRide(0)');snap('T%02d-Race'%(i+1))
    p.evaluate('captureRide(3)');snap('B%02d-Visor'%(i+1))
   print(i+1,p.evaluate('closeStage()'),flush=True)
 assert not errors,errors
 print("VISUAL PASS",flush=True)
 b.close()
