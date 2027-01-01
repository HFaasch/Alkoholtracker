"""Baut aus src/ die fertige Seite nach docs/ (ohne claude.ai, offline)."""
import hashlib,json,re,shutil
from pathlib import Path
from PIL import Image,ImageDraw
H=Path(__file__).resolve().parent;O=H.parent/'docs';O.mkdir(exist_ok=True)
s=(H/'index.html').read_text()
s,n=re.subn(r'<link rel="stylesheet" href="https://fonts[^>]+>','''<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; form-action 'none'; base-uri 'none'">
<meta name="robots" content="noindex"><meta name="theme-color" content="#ffc928" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#4f1024" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<link rel="stylesheet" href="fonts/fonts.css"><script src="lokal.js"></script>''',s);assert n==1
s,n=re.subn(r'<meta name="claude:search"[^>]+>\n','',s);assert n==1
(O/'index.html').write_text(s);shutil.copy(H/'lokal.js',O);shutil.copytree(H/'fonts',O/'fonts',dirs_exist_ok=True)
def icon(px,name):
    S=1024;i=Image.new('RGB',(S,S),'#ffc928');d=ImageDraw.Draw(i)
    d.polygon([(332,232),(692,232),(648,792),(376,792)],fill='#fff8e0');d.polygon([(362,430),(662,430),(628,764),(396,764)],fill='#98183c');d.ellipse((362,408,662,452),fill='#98183c')
    i.resize((px,px),Image.LANCZOS).save(O/name)
icon(192,'icon-192.png');icon(512,'icon-512.png')
(O/'manifest.webmanifest').write_text(json.dumps({"name":"Mein Alkoholtracker","short_name":"Alkohol","lang":"de","start_url":"./","scope":"./","id":"./","display":"standalone","background_color":"#ffc928","theme_color":"#ffc928","icons":[{"src":f"icon-{p}.png","sizes":f"{p}x{p}","type":"image/png","purpose":u} for p in(192,512) for u in("any","maskable")]},ensure_ascii=False,indent=1))
fs=sorted(str(p.relative_to(O)) for p in O.rglob('*') if p.is_file() and p.name!='sw.js' and not p.name.startswith(('LICENSE','.')))
v=hashlib.sha256(b''.join((O/f).read_bytes() for f in fs)).hexdigest()[:10]
(O/'sw.js').write_text((H/'sw.js').read_text().replace('__V__',v).replace('__FILES__',json.dumps(['./']+fs)))
print(v,fs)
