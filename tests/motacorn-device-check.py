"""Check the live or portable frame test, including its exported data and Stop button."""
import json,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

cases={'Mobile':(390,844),'Tablet':(1180,820),'Desktop':(1366,768),'Landscape':(844,390)}
out=Path(os.environ.get('CAPTURES','../shots25'))
out.mkdir(exist_ok=True,parents=True)
public_url = os.getenv("BENCHMARK_URL")
seconds=int(os.environ.get("SECONDS_PER_RUN",10))
assert seconds in (10,60)
with sync_playwright() as pw:
 for name in sys.argv[1:] or ['Landscape']:
  w,h=cases[name]
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--disable-gpu','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=name!='Desktop',is_mobile=name!='Desktop',offline=not public_url)
  p.set_default_timeout(240000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda e:errors.append(e.text[:300]) if e.type=='error' else None)
  p.goto(public_url or Path('../Motacorn-25-Frame-Test.html').resolve().as_uri())
  assert p.evaluate("""()=>['Apple GPU','ANGLE (Google, Vulkan SwiftShader)','Microsoft Basic Render Driver','WebKit WebGL','Adreno (TM) 740','Mesa llvmpipe','Intel(R) Iris Xe Graphics'].map(gpuType)""")==['hardware-reported','software','software','unknown','hardware-reported','software','hardware-reported']
  assert p.locator('#duration').input_value()=='60' and p.locator('#quality').input_value()=='High' and p.is_checked('#lock')
  device = 'Mobile' if name=='Landscape' else name
  assert p.locator('#device').input_value()==device
  p.evaluate("""localStorage.setItem('motacorn.settings.v1','{"quality":"Low"}')""")
  saved = p.evaluate("JSON.stringify(localStorage)")
  p.select_option('#duration',str(seconds))
  p.click('#run')
  p.wait_for_selector('#results:visible,#message:not(:empty)')
  print(name,p.locator('main').inner_text()[:620],flush=True)
  assert p.locator('#results').is_visible() and f'{w}×{h} rendering' in p.locator('#info').inner_text()
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  assert p.evaluate("JSON.stringify(localStorage)")==saved
  with p.expect_download() as download:p.click('#export')
  target=out/('test-'+name+'.json')
  download.value.save_as(target)
  assert download.value.suggested_filename.startswith('Motacorn-25-'+device+'-')
  data=json.loads(target.read_text())
  assert data['device']==device and data['source']==('website' if public_url else 'offline')
  assert data['gpu']=='software' and not data['hardwareTargetMet']
  assert data['frames']==len(data['frameIntervalsMs']) and len(data['framesPerSecond'])==seconds
  assert len(data['phases'])==data['frames'] and all(len(row)==9 and row[7]>0 and all(x is not None and x>=0 for x in row[2:]) for row in data['phases'])
  assert data['elapsedMs']>=seconds*1000 and abs(sum(data['frameIntervalsMs'])-data['elapsedMs'])<.01
  assert data['quality']=='High' and data['locked'] and data['startClock']!=data['endClock']
  p.screenshot(path=out/('device-test-'+name+'.png'),full_page=True)
  p.click('#run');p.click('#stop')
  assert p.locator('iframe').count()==0 and not errors,errors
  print('DEVICE TEST PASS',name,flush=True)
  b.close()
