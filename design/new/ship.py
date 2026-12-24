"""python new/ship.py : turns the three pages built here into the live site in public/redesign. Bump V whenever a CSS or JS file changes."""
import re,shutil
from pathlib import Path
V='v1';M=Path(__file__).resolve().parent;D=M.parent;P=D.parent/'public'/'redesign';A=P/'assets';S='https://www.engineeringhub.site'
(A/'fonts').mkdir(parents=True,exist_ok=True)
for f in(M/'fonts').iterdir():shutil.copy2(f,A/'fonts'/f.name)
for a,b in(('hub',M/'img'),('crux-app',M/'img/crux')):
    (P/'images'/a).mkdir(exist_ok=True)
    for f in b.glob('*.webp'):shutil.copy2(f,P/'images'/a/f.name)
def fix(s):
    for a,b in(('/new-units.html','/units/'),('/new-crux.html','/crux/'),('/new.html','/'),('/new/img/crux/','/images/crux-app/'),('/new/img/','/images/hub/'),('/new/fonts/','/assets/fonts/'),('/new/kit-flat.js',f'/assets/kit-flat.{V}.js')):s=s.replace(a,b)
    return s.replace('design/new/projects.js','projects.js')
def bundle(name,files):
    p=A/name;p.write_text(('\n;\n' if name.endswith('js') else '\n').join(fix(f.read_text('utf8')) for f in files),'utf8',newline='\n');return '/assets/'+name
src=lambda u:D/u.lstrip('/')
def join(s,tag,name):
    """each unbroken run of local stylesheets (or scripts) becomes one file, in the same order"""
    pat=(r'(?:<link rel="stylesheet" href="(?:/new|/match|/five)/[^"]+">\s*)+' if tag=='css' else r'(?:<script src="(?:/new|/match|/five)/[^"]+"(?: defer)?></script>\s*)+');n=0
    def r(m):
        nonlocal n;n+=1;u=re.findall(r'(?:href|src)="([^"]+)"',m[0]);x=bundle(f'{name}{"" if n==1 else "-"+str(n)}.{V}.{tag}',[src(i) for i in u])
        return f'<link rel="stylesheet" href="{x}">' if tag=='css' else f'<script src="{x}"{" defer" if " defer" in m[0] else ""}></script>'
    return re.sub(pat,r,s)
def page(f,name,out,edit):
    s=(D/f).read_text('utf8');s=join(join(s,'css',name),'js',name);s=edit(fix(s))
    left=re.findall(r'(?:/new[/.-]|/match/|/five/|localhost)[^"\' )]*',s);assert not left,(f,left[:5]);assert 'noindex' not in s,f
    out.write_text(s,'utf8',newline='\n');print(out.relative_to(P),len(s)//1024,'KB')
def swap(s,a,b):assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
bundle(f'kit-flat.{V}.js',[M/'kit-flat.js'])
DESC='Past papers, CATs and notes for Kenyatta University engineering units, Crux to work through them with you, and projects you can build on a student budget.'
def home(s):
    s=re.sub(r'(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*',lambda m:m[1]+DESC,s);s=s.replace('Engineering Study Hub — Nairobi, Kenya','Engineering Study Hub | KU engineering past papers, notes and projects')
    return swap(s,'<meta property="og:type" content="website">',f'<link rel="canonical" href="{S}/"><meta property="og:url" content="{S}/"><meta property="og:type" content="website">')
UD='3,610 past papers, CATs and notes across 155 Kenyatta University engineering units, by department and year. Free 7-day trial, then KES 50 a semester.'
def units(s):
    t=re.search(r'<title>(.*?)</title>',s)[1]
    h=f'<meta name="description" content="{UD}"><link rel="canonical" href="{S}/units/"><meta property="og:type" content="website"><meta property="og:site_name" content="Engineering Study Hub"><meta property="og:title" content="{t}"><meta property="og:description" content="{UD}"><meta property="og:url" content="{S}/units/"><meta property="og:image" content="{S}/images/og-cover-1200.jpg"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">{{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{{"@type":"ListItem","position":1,"name":"All units","item":"{S}/units/"}}]}}</script>'
    return swap(swap(s,'<meta name="robots" content="noindex">',''),'</title>','</title>'+h)
import subprocess
old=subprocess.run(['git','show','site-before-green:public/redesign/crux/index.html'],cwd=D,capture_output=True,check=True).stdout.decode('utf8');HEAD=''.join(re.findall(r'<title>.*?</title>|<meta (?:name="(?:description|twitter:card)"|property="og:)[^>]*>|<link rel="canonical"[^>]*>',old[:old.index('</head>')]));assert HEAD.count('<')>=12
def crux(s):
    s=re.sub(r'<title>.*?</title>',lambda m:HEAD,s,count=1);s=re.sub(r'<base [^>]*>','',s)
    return swap(s,'<meta name="robots" content="noindex">','')
page('new.html','hub',P/'index.html',home);page('new-units.html','units',P/'units/index.html',units);page('new-crux.html','crux',P/'crux/index.html',crux)
m=P/'sitemap.xml';s=m.read_text('utf8')
for u in('/','/crux/','/units/'):s,n=re.subn(rf'(<loc>{re.escape(S+u)}</loc><lastmod>)[^<]*',r'\g<1>2026-12-24',s);assert n==1,u
m.write_text(s,'utf8',newline='\n')
