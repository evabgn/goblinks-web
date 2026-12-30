import re,os,shutil,glob,urllib.parse
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=R+'/dist'; O=R+'/docs'; W=R
shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'/game/a')
js=open(glob.glob(D+'/_expo/static/js/web/*.js')[0]).read()
def r(m):
    u=m.group(1); p=D+'/'+urllib.parse.unquote(u); h,e=u.rsplit('.',2)[1:]
    n=re.sub(r'[^A-Za-z0-9_-]','',urllib.parse.unquote(u.split('/')[-1]).rsplit('.',2)[0])[:30]
    f=f'a/{n}-{h[:8]}.{e}'
    if 'vector-icons' not in u: shutil.copy(p,O+'/game/'+f)
    return '"'+f+'"'
js=re.sub(r'"/GOBBASE/(assets/[^"]*)"',r,js)
print('reste GOBBASE:',len(re.findall('GOBBASE',js)),'sourcemap', '//# source' in js)
open(O+'/game/jeu.js','w').write(js)
shutil.copy(W+'/assets/lottie/anim-etincelle.json',O+'/game/a/etincelle.json')
shutil.copy(W+'/assets/img/logo-goblinks.webp',O+'/logo.webp')
shutil.copy(R+'/web-shell/index.html',O+'/index.html'); shutil.copy(R+'/web-shell/game.html',O+'/game/index.html')
import subprocess
from PIL import Image
A=O+'/game/a/'
for f in os.listdir(A):
    p=A+f; s=os.path.getsize(p)
    if f.endswith('.mp3') and s>9e5:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-map','0:a','-b:a','112k','/tmp/o.mp3'],check=True)
        if os.path.getsize('/tmp/o.mp3')<s: shutil.move('/tmp/o.mp3',p)
    if f.endswith('.png') and s>2e5:
        i=Image.open(p).convert('RGBA'); i.thumbnail((1400,1400)); i.quantize(256,method=2).save('/tmp/o.png',optimize=True)
        if os.path.getsize('/tmp/o.png')<s: shutil.move('/tmp/o.png',p)
import base64
os.remove(O+'/logo.webp')
js=open(O+'/game/jeu.js').read()
for f in sorted(os.listdir(A)):
    e=f.rsplit('.',1)[1]
    if e in('png','webp') and os.path.getsize(A+f)<450000:
        js=js.replace('"a/'+f+'"','"data:image/'+e+';base64,'+base64.b64encode(open(A+f,'rb').read()).decode()+'"'); os.remove(A+f)
    elif '"a/'+f+'"' in js or f=='etincelle.json':
        n=re.sub(r'-[0-9a-f]{8}\.','.',f); js=js.replace('"a/'+f+'"','"a/'+n+'"'); os.rename(A+f,A+n)
    else: print('inutilisé',f); os.remove(A+f)
open(O+'/game/jeu.js','w').write(js)

import json
for f in ('GOBLINK6','cylinder'):
    json.dump({'b64':base64.b64encode(open(A+f+'.glb','rb').read()).decode()},open(A+f+'.json','w')); os.remove(A+f+'.glb')
