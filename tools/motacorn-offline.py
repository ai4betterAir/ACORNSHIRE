"""Run from project root after npm ci. Output is a self-contained WebGL game."""
from pathlib import Path
import base64, json, mimetypes, subprocess,sys
page=Path('motacorn.html').read_text()
page=page.replace('<a id="fpsTest" href="motacorn-test.html">FPS test</a>', '')
def asset(f):
 p=Path(f)
 return 'data:'+mimetypes.guess_type(str(p))[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
css=Path('motacorn.css').read_text().replace('art/nunito.woff2',asset('art/nunito.woff2'))
files=['art/motacorn-t%d.webp'%i for i in range(1,13)]+['art/gp-'+s+'.webp' for s in 'bay alps mesa night horizons expanse track stone ground palm fir yucca plane bush juniper villa lodge workshop warehouse'.split()]
art={f:asset(f) for f in files}
js=subprocess.check_output(['node','--input-type=module','-e',"""import {build} from 'esbuild';let result=await build({entryPoints:['src/motacorn/main.js'],bundle:true,write:false,target:'es2020',minify:true,define:{MOTACORN_LOCAL_ART:'globalThis.motacornLocal'}});process.stdout.write(result.outputFiles[0].text)"""],text=True)
page=page.replace('art/motacorn.webp',asset('art/motacorn.webp')).replace('<link rel="stylesheet" href="motacorn.css?v=25.2" />','<style>'+css+'</style>').replace('<script defer src="motacorn.js?v=25.1"></script>','').replace('href="./"','href="./motacorn.html"')
page=page.replace('<a href="./motacorn.html" aria-label="Back to Acorn Shire">‹</a','<a href="#help" data-action="help" aria-label="How to ride">?</a').replace('<a href="./motacorn.html">← Acorn Shire</a>','<p>Enable hardware acceleration and reopen this file in a WebGL 2 browser.</p>')
page=page.replace('</body>','<script>globalThis.motacornLocal='+json.dumps(art)+';\n'+js+'\n</script></body>')
licences='\n'.join(Path('licences/'+f+'.txt').read_text() for f in ('three','nunito'))
page+='\n<!--\n'+licences.replace('--','- -')+'\n-->'
assert '?v=25' not in page and 'href="./' not in page
Path(sys.argv[1] if len(sys.argv)>1 else "Motacorn-25.html").write_text(page)
