from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,os,subprocess,tempfile
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 p=b.new_page()
 p.goto(os.environ['SHIRE_URL']+'motacorn.css')
 def output(i,frame):
  (Path(tmp)/('%04d.jpg'%i)).write_bytes(base64.b64decode(frame))
  if i%40==0:print(i,flush=True)
 p.expose_function('frameOut',output)
 p.add_script_tag(path='../clip20.js')
 print(p.evaluate('recordPort()'),flush=True)
 b.close()
 subprocess.run(['ffmpeg','-loglevel','error','-y','-framerate','4','-i',tmp+'/%04d.jpg','-pix_fmt','yuv420p','-c:v','libx264','-movflags','+faststart','-crf','17',os.environ['CAPTURES']+'/Stormglass-61s.mp4'],check=True)
