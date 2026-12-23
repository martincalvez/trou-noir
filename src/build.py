import base64, json, os, zipfile
from PIL import Image, ImageDraw
S='src'; D='dist'
q=open(f'{S}/questions.js').read(); a=open(f'{S}/app.js').read().replace('/*IMPOSTEUR*/',open(f'{S}/imposteur.js').read()); t=open(f'{S}/index.html').read()
LAT='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT='U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
def fonts(inline):
    out=[]
    for f,r in (('bricolage-latin.woff2',LAT),('bricolage-latin-ext.woff2',EXT)):
        src = 'data:font/woff2;base64,'+base64.b64encode(open(f'{D}/fonts/{f}','rb').read()).decode() if inline else f'fonts/{f}'
        out.append(f'@font-face{{font-family:"Brico";src:url({src}) format("woff2");font-weight:200 800;font-display:swap;unicode-range:{r}}}')
    return '\n'.join(out)
def page(inline):
    return t.replace('/*FONTS*/',fonts(inline)).replace('/*QUESTIONS*/',q).replace('/*APP*/',a)
open(f'{D}/index.html','w').write(page(False))
os.makedirs('preview',exist_ok=True); open('preview/index.html','w').write(page(True))
# icônes : fond jaune, trou noir avec anneau
def icon(n):
    k=4; N=n*k; im=Image.new('RGB',(N,N),'#FFD84D'); d=ImageDraw.Draw(im)
    c=N/2; R=N*0.30; off=N*0.035
    d.ellipse([c-R+off,c-R+off*1.6,c+R+off,c+R+off*1.6],fill='#161616')
    d.ellipse([c-R,c-R,c+R,c+R],fill='#FF9A4D',outline='#161616',width=int(N*0.03))
    r2=R*0.55; d.ellipse([c-r2,c-r2,c+r2,c+r2],fill='#161616')
    return im.resize((n,n),Image.LANCZOS)
for n in (180,192,512): icon(n).save(f'{D}/icon-{n}.png')
json.dump({"name":"Trou Noir","short_name":"Trou Noir","start_url":"./","scope":"./","display":"standalone","background_color":"#FFD84D","theme_color":"#FFD84D","lang":"fr",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]},open(f'{D}/manifest.webmanifest','w'),ensure_ascii=False,indent=1)
V='trou-noir-v8'
files=['./','./index.html','./manifest.webmanifest','./fonts/bricolage-latin.woff2','./fonts/bricolage-latin-ext.woff2','./icon-180.png','./icon-192.png','./icon-512.png']
open(f'{D}/sw.js','w').write(f"""const C="{V}";const F={json.dumps(files)};
self.addEventListener("install",e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{{cache:"reload"}})))));self.skipWaiting();}});
self.addEventListener("activate",e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("trou-noir-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));}});
self.addEventListener("fetch",e=>{{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(res=>{{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;}}).catch(()=>caches.match("./index.html"))));}});
""")
open(f'{D}/.nojekyll','w').write('')
with zipfile.ZipFile('trou-noir.zip','w',zipfile.ZIP_DEFLATED) as z:
    for root,_,fs in os.walk(D):
        for f in fs:
            p=os.path.join(root,f); z.write(p,os.path.relpath(p,D))
print('ok')
