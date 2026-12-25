"""python new/check-live.py <webkit|chromium> <phone|laptop> [site] : the built site as a visitor gets it. Files load, no errors, links go somewhere, the Build menu works, plans show, Skip lands. PART=1, 2, 3 or 4 runs that part (3 and 4 are the project, kit, club and notes pages)"""
import sys,os,re,urllib.request
from pathlib import Path
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright
E,D=sys.argv[1:3];S=(sys.argv[3] if len(sys.argv)>3 else 'http://127.0.0.1:4191');bad=0;n=0
def ok(v,t):
    global bad,n;n+=1
    if not v:bad+=1;print('FAIL',t,flush=True)
links=set()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=d3d11','--enable-gpu']) if E=='chromium' else p.webkit.launch()
    ph=D=='phone';c=b.new_context(viewport={'width':390,'height':844} if ph else {'width':1366,'height':768},has_touch=ph);c.set_default_timeout(20000)
    PT=os.environ.get('PART','1234');PG=('/','/#/projects','/#/membership','/#/starter-kit','/units/','/crux/','/units/emm-407-heat-transfer/','/404.html');NEW=['/projects/','/starter-kit/','/engineering-club-kenya/','/engineering-notes-kenya/']+['/projects/'+f.parent.name+'/' for f in sorted((Path(__file__).resolve().parents[2]/'public/redesign/projects').glob('*/index.html'))]
    for u in(PG[:4] if '1' in PT else ())+(PG[4:] if '2' in PT else ())+tuple(NEW[:8] if '3' in PT else ())+tuple(NEW[8:] if '4' in PT else ()):
        g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(f'failed {r.url}') if S in r.url else None);g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
        g.goto(S+u,wait_until='load');g.wait_for_timeout(900);J=g.evaluate
        ok(not er,f'{u} errors {er[:3]}');ok(J("document.documentElement.scrollWidth<=innerWidth"),u+' sideways scroll')
        ok(len(J("[...document.querySelectorAll('h1')].filter(e=>e.offsetHeight).map(e=>e.textContent)"))>=1,u+' visible h1')
        ok(not J("!!document.querySelector('meta[name=robots][content*=noindex]')") or '404' in u,u+' noindex')
        if '404' not in u:
            B=g.locator('.hbuild>button');M="()=>{var m=document.querySelector('.hmenu'),v=getComputedStyle(m).visibility=='visible';return v&&[...m.querySelectorAll('a')].every(a=>{var r=a.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height>=44&&a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})}"
            X=lambda:B.get_attribute('aria-expanded')=='false' and J("getComputedStyle(document.querySelector('.hmenu')).visibility")=='hidden'
            def soon(f):
                for _ in range(30):
                    if f():return True
                    g.wait_for_timeout(100)
                return False
            ok(X(),u+' Build starts closed');(B.tap if ph else B.click)();ok(soon(lambda:J(M)),u+' Build opens with both links in reach')
            g.keyboard.press('Escape');ok(soon(X) and J("document.activeElement.textContent")=='Build',u+' Escape closes Build')
            g.keyboard.press('Enter');ok(soon(lambda:J(M)),u+' Enter opens Build');g.mouse.click(5,(844 if ph else 768)-5) if not ph else g.touchscreen.tap(5,839);ok(soon(X),u+' a tap elsewhere closes Build')
            ok((B.get_attribute('aria-current')=='true')==(u in('/#/projects','/#/starter-kit') or u.startswith(('/projects/','/starter-kit/'))),u+' Build marked as current')
            for w in((360,320) if ph else (821,901)):
                g.set_viewport_size({'width':w,'height':780});g.wait_for_timeout(900 if u=='/crux/' else 150);ok(J("()=>{var r=[...document.querySelectorAll('.hnav>a,.hbuild>button')].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect());return document.documentElement.scrollWidth<=innerWidth&&r.every((q,i)=>q.left>=0&&q.right<=innerWidth&&(!i||q.left>=r[i-1].right-1))&&[...document.querySelectorAll('.hnav>a,.hbuild>button')].every(e=>e.scrollWidth<=e.clientWidth+1)}"),f'{u} menu fits at {w}')
            g.set_viewport_size({'width':390,'height':844} if ph else {'width':1366,'height':768});g.wait_for_timeout(150)
        if u in NEW:ok(J("document.querySelectorAll('h1').length==1&&[...document.querySelectorAll('script[type=\"application/ld+json\"]')].every(x=>JSON.parse(x.textContent))&&document.querySelector('.crumbs').getBoundingClientRect().top>=document.querySelector('.hdr').getBoundingClientRect().bottom-2"),u+' one h1, breadcrumb clear of the header')
        if u in('/','/units/','/crux/') or u in NEW:
            ok(J("document.querySelector('link[rel=canonical]')?.href")=='https://www.engineeringhub.site'+u,u+' canonical');ok(J("document.querySelectorAll('meta[name=description]').length")==1,u+' description')
            ok('Manrope' in J("getComputedStyle(document.querySelector('h1')).fontFamily") and J("document.fonts.check('800 20px Manrope')"),u+' font')
        for h in J("[...document.querySelectorAll('a[href],img[src],source[src]')].flatMap(e=>[e.href,e.src,...(e.srcset||'').split(',').map(x=>x.trim().split(' ')[0]).filter(Boolean).map(x=>new URL(x,document.baseURI).href)]).filter(Boolean)"):
            if h.startswith(S):links.add(h.split('#')[0])
        if u in('/','/crux/'):
            # every plan has to be really on screen: this once broke without any other check noticing
            for i,name in enumerate(('Imai','Gacrux','Mimosa','Acrux')):
                J("i=>{var x=document.querySelector('.xs'),r=x.getBoundingClientRect(),st=x.querySelector('.stage').clientHeight,y=r.top+scrollY+(i+1.5)/6*(r.height-2*st),l=window.__lenis;l?l.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'})}",i);g.wait_for_timeout(1300)
                q=J("()=>{var e=document.querySelector('.xs .c.now h3'),r=e?.getBoundingClientRect(),s=document.querySelector('.xs .stage').getBoundingClientRect();var h=r&&document.elementFromPoint(r.x+10,r.y+r.height/2);return[e?.textContent,s.height,Math.round(s.top),!!h&&(h===e||e.contains(h))]}")
                ok(q[0]==name and q[1]>500 and abs(q[2])<=1 and q[3],f'{u} plan {name} on screen {q}')
            g.locator('.xs .jump a').first.click();seen=set()
            for _ in range(8):seen.add(J("+getComputedStyle(document.querySelector('.xs .say')).opacity>.03?document.querySelector('.xs .c.now h3')?.textContent:'Acrux'"));g.wait_for_timeout(70)
            ok(seen=={'Acrux'},f'{u} Skip flew past {seen}');g.wait_for_timeout(2600)
            q=J("()=>{var h=document.querySelector('.xs').nextElementSibling.querySelector('h2').getBoundingClientRect(),m=document.querySelector('.hdr').getBoundingClientRect();return[Math.round(h.top),Math.round(m.bottom),innerHeight,document.activeElement.tagName]}")
            ok(q[1]<=q[0]<q[1]+90 and q[3]=='H2',f'{u} Skip lands clear of the menu {q}')
        g.close()
    for h in('download','join') if '2' in PT else():
        g=c.new_page();g.goto(S+'/crux/#'+h,wait_until='load');g.wait_for_timeout(5200);q=g.evaluate("h=>[Math.round(document.getElementById(h).getBoundingClientRect().top),Math.round(document.querySelector('.hdr').getBoundingClientRect().bottom),innerHeight]",h);ok(q[1]-2<=q[0]<=q[1]+60,f'/crux/#{h} lands on it {q}');g.close()
    # choosing from the menu, from a unit page
    if '2' in PT:
     g=c.new_page();g.goto(S+'/units/emm-407-heat-transfer/',wait_until='load')
     for t,h in(('Project library','projects'),('Starter Kit','starter-kit')):
        g.locator('.hbuild>button').click();g.locator('.hmenu a',has_text=t).click();g.wait_for_timeout(1500);ok(g.evaluate("location.pathname+location.hash")=='/#/'+h and g.evaluate("h=>!document.querySelector(`[data-page='/${h}']`).hidden",h) and g.locator('.hbuild>button').get_attribute('aria-current')=='true',f'menu goes to {t}')
     g.close()
    def head(h):
        for t in(0,1,2):
            try:return h,urllib.request.urlopen(urllib.request.Request(h,method='HEAD'),timeout=15).status
            except Exception as x:r=str(x)
        return h,r
    from concurrent.futures import ThreadPoolExecutor
    for h,r in ThreadPoolExecutor(8).map(head,sorted(links)):ok(r==200,f'link {h} {r}')
    print(E,D,f'{n-bad}/{n}',len(links),'links');sys.stdout.flush();os._exit(bad>0)
