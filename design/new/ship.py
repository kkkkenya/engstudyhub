"""python new/ship.py : turns the three pages built here into the live site in public/redesign. Bump V whenever a CSS or JS file changes (MV for menu.css and menu.js)."""
import re,shutil
from save import save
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
    s=(D/f).read_text('utf8');s=join(join(s,'css',name),'js',name);s=foot(menu(edit(fix(s))))
    left=re.findall(r'(?:/new[/.-]|/match/|/five/|localhost)[^"\' )]*',s);assert not left,(f,left[:5]);assert 'noindex' not in s,f
    save(out,s);print(out.relative_to(P),len(s)//1024,'KB')
MV='v2'
for x in('css','js'):bundle(f'menu.{MV}.{x}',[M/f'menu.{x}'])
MENU='<div class="hbuild"><button type="button" aria-expanded="false" aria-controls="hmenu">Build<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="hmenu" id="hmenu"><a href="/#/projects">Project library<small>Twelve engineering projects</small></a><a href="/#/starter-kit">Starter Kit<small>See the kits in 3D</small></a></div></div>'
def menu(s):
    """puts the Build menu before Membership, on any page with the site header. Safe to run again"""
    s=re.sub(r'<div class="hbuild">.*?</div></div>\n\s*|<link rel="stylesheet" href="/assets/menu\.[^>]*>|<script src="/assets/menu\.[^>]*></script>','',s,flags=re.S)
    s,n=re.subn(r'(<nav class="hnav".*?)(<a [^>]*>Membership</a>)',lambda m:m[1]+MENU+'\n      '+m[2],s,count=1,flags=re.S);assert n==1
    return swap(s,'</head>',f'<link rel="stylesheet" href="/assets/menu.{MV}.css"></head>').replace('</body>',f'<script src="/assets/menu.{MV}.js" defer></script></body>',1)
def foot(s):
    """footer links Google can follow. The # pages can't be listed on their own"""
    s=re.sub(r'<a href="[^"]*"([^>]*)>Project Library</a>',r'<a href="/projects/"\1>Projects</a>',s);s=re.sub(r'<a href="[^"]*"([^>]*)>Starter Kits</a>',r'<a href="/starter-kit/"\1>Starter Kits</a>',s)
    if '/engineering-club-kenya/' in s:return s
    s=re.sub(r'(<a href="/units/"([^>]*)>Browse Units</a>)',r'\1\n        <a href="/engineering-notes-kenya/"\2>Finding notes</a>',s);s=re.sub(r'(<a href="[^"]*"[^>]*?)( style="[^"]*")>Discord Server</a>',r'<a href="/engineering-club-kenya/"\2>Engineering club</a>\n        \g<0>',s)
    return s.replace('<a href="/#/membership">Membership</a></div></footer>','<a href="/projects/">Projects</a> · <a href="/starter-kit/">Starter kits</a> · <a href="/engineering-club-kenya/">Engineering club</a> · <a href="/engineering-notes-kenya/">Finding notes</a> · <a href="/#/membership">Membership</a></div></footer>')
def swap(s,a,b):assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
bundle(f'kit-flat.{V}.js',[M/'kit-flat.js'])
DESC='Past papers, CATs and notes for Kenyatta University engineering units, Crux to work through them with you, and projects you can build on a student budget.'
def home(s):
    s=re.sub(r'(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*',lambda m:m[1]+DESC,s);s=s.replace('Engineering Study Hub — Nairobi, Kenya','Engineering Study Hub | KU engineering past papers, notes and projects')
    ld='<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"Engineering Study Hub","alternateName":"Engineering Hub","url":"'+S+'/"},{"@type":"Organization","name":"Engineering Study Hub","alternateName":"Engineering Hub","url":"'+S+'/","logo":"'+S+'/favicon.png","sameAs":["https://discord.gg/7yUz2rXumm"]}]}</script>'
    s=swap(s,'</head>',ld+'</head>')
    return swap(s,'<meta property="og:type" content="website">',f'<link rel="canonical" href="{S}/"><meta property="og:url" content="{S}/"><meta property="og:type" content="website">')
UD='3,610 past papers, CATs and notes across 155 Kenyatta University engineering units, by department and year. Free 7-day trial, then KES 50 a semester.'
def units(s):
    t=re.search(r'<title>(.*?)</title>',s)[1]
    h=f'<meta name="description" content="{UD}"><link rel="canonical" href="{S}/units/"><meta property="og:type" content="website"><meta property="og:site_name" content="Engineering Study Hub"><meta property="og:title" content="{t}"><meta property="og:description" content="{UD}"><meta property="og:url" content="{S}/units/"><meta property="og:image" content="{S}/images/og-cover-1200.jpg"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">{{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{{"@type":"ListItem","position":1,"name":"All units","item":"{S}/units/"}}]}}</script>'
    return swap(swap(s,'<meta name="robots" content="noindex">',''),'</title>','</title>'+h)
import subprocess
old=subprocess.run(['git','show','site-before-green:public/redesign/crux/index.html'],cwd=D,capture_output=True,check=True).stdout.decode('utf8');HEAD=''.join(re.findall(r'<title>.*?</title>|<meta (?:name="(?:description|twitter:card)"|property="og:)[^>]*>|<link rel="canonical"[^>]*>',old[:old.index('</head>')]));assert HEAD.count('<')>=12
def crux(s):
    s=re.sub(r'<title>.*?</title>',lambda m:HEAD.replace('Crux · Engineering Study Hub','Crux, a study app for university students | Engineering Study Hub'),s,count=1);s=re.sub(r'<base [^>]*>','',s)
    return swap(s,'<meta name="robots" content="noindex">','')
page('new.html','hub',P/'index.html',home);page('new-units.html','units',P/'units/index.html',units);page('new-crux.html','crux',P/'crux/index.html',crux)
m=P/'sitemap.xml';s=m.read_text('utf8')
for u in('/','/crux/','/units/'):s,n=re.subn(rf'(<loc>{re.escape(S+u)}</loc><lastmod>)[^<]*',r'\g<1>2026-12-25',s);assert n==1,u
save(m,s)
k=0
for f in sorted((P/'units').glob('*/index.html')):save(f,foot(menu(f.read_text('utf8'))));k+=1
print(k,'unit pages have the menu')
import seo;seo.run(menu,foot,MV)
