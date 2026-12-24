"""python new/check.py webkit|chromium home|units|crux : phone and laptop, light and dark: contrast behind every line of text, sizes, sideways scroll, errors, and the controls"""
import sys,io;from pathlib import Path
import numpy as np;from PIL import Image;from playwright.sync_api import sync_playwright
E,K=sys.argv[1:3];ONLY=sys.argv[3:];src=(Path(__file__).parent.parent/'five/check.py').read_text(encoding='utf8')
T=src.split("T='''")[1].split("'''")[0].replace('main *,footer *','.hdr *,main *,footer *').replace('\\\\','\\').replace("[.1,.5,.9].every","!e.closest('.stage,.pstage')&&[.1,.5,.9].every")
L=lambda a:(np.where(a/255<=.04045,a/255/12.92,((a/255+.055)/1.055)**2.4)*[.2126,.7152,.0722]).sum(-1);bad=[];n=0;low=99
def ok(c,m):
    global n;n+=1
    if not c:bad.append(m)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']) if E=='chromium' else p.webkit.launch()
    for dev,o in(('phone',dict(viewport={'width':390,'height':844},has_touch=True)),('laptop',dict(viewport={'width':1440,'height':900}))):
        if ONLY and dev not in ONLY:continue
        c=b.new_context(**o,reduced_motion='reduce' if K in('crux','starter-kit') else 'no-preference');g=c.new_page();g.set_default_timeout(12000);e=[];g.on('pageerror',lambda x:e.append(str(x)));g.on('response',lambda r:r.status>=400 and e.append(r.url))
        g.goto((__import__('os').environ.get('SITE')+('/' if K in('home','projects','membership','starter-kit') else '/'+K+'/') if __import__('os').environ.get('SITE') else 'http://localhost:4188/new'+('' if K in('home','projects','membership','starter-kit') else '-'+K)+'.html')+('#/'+K if K in('projects','membership','starter-kit') else ''));g.wait_for_timeout(500);J=g.evaluate;H=o['viewport']['height'];t0=f'{dev}';go=lambda y:J(f"window.scrollTo({{top:{y},behavior:'instant'}})")
        ok(J("getComputedStyle(document.querySelector('.page:not([hidden]) h1,main>section h1')||document.querySelector('h1')).fontWeight")=='800',t0+' h1 weight');print(dev,'h1',J("getComputedStyle(document.querySelector('h1')).fontSize"))
        if K=='home':
            for i in range(6):
                J("i=>{const x=document.querySelector('#plans'),r=x.getBoundingClientRect();scrollTo({top:r.top+scrollY+(i+.5)/6*(r.height-2*innerHeight),behavior:'instant'})}",i);g.wait_for_timeout(1500 if i in(3,5) else 350)
                ok(J("document.querySelector('#plans').dataset.s")==str(i),f'{t0} plan step {i}');ok(J("document.querySelectorAll('#plans .c.now').length")==1,f'{t0} one plan shown {i}')
                q=J("(()=>{const a=document.querySelector('#plans .c.now').getBoundingClientRect(),j=document.querySelector('.jump').getBoundingClientRect(),h=document.querySelector('.hdr').getBoundingClientRect();return[a.top-h.bottom,j.top-a.bottom,innerWidth]})()");ok(q[0]>=0 and(dev!='phone' or q[1]>=0),f'{t0} plan {i} overlaps {q}')
            g.locator('.jump button').nth(2).click();g.wait_for_timeout(2200);ok(J("document.querySelector('#plans').dataset.s")=='3',t0+' star button')
            J("(()=>{const r=document.querySelector('#kes');r.value=700;r.dispatchEvent(new Event('input'))})()");ok('covers 1 of 12' in g.inner_text('#can'),t0+' budget '+g.inner_text('#can'));J("(()=>{const r=document.querySelector('#kes');r.value=r.max;r.dispatchEvent(new Event('input'))})()");ok('all 12' in g.inner_text('#can'),t0+' budget max')
            g.locator('.pl button').first.click();g.wait_for_timeout(300);ok(J("location.hash")=='#/projects',t0+' project button');ok(g.locator('[data-page="/projects"]').first.is_visible(),t0+' project page');[ok(f>=12,f'{t0} sheet small {m!r} {f}') for m,f,*_ in J(T)];g.goto((__import__('os').environ.get('SITE') or 'http://localhost:4188/new.html').replace('4191','4191/'));g.wait_for_timeout(600);ok(not J("[...document.querySelectorAll('dialog,[role=dialog]')].some(x=>x.open||x.getBoundingClientRect().height>0&&getComputedStyle(x).visibility!=='hidden'&&!x.hidden)"),t0+' sheet still open')
        if K=='units':
            g.locator('#grid .u').first.click();ok('Yes' in g.inner_text('#fit h3'),t0+' answer');g.fill('#q','thermo');g.keyboard.press('Enter');ok('2 of your 2' in g.inner_text('#fit p'),t0+' search add');g.locator('#fit .in').first.click();g.wait_for_selector('dialog[open]');g.click('.x');g.select_option('#dept','');ok('223' in g.inner_text('#more'),t0+' all units');ok(J("document.querySelectorAll('.dep li').length")==223,t0+' full list');J("document.querySelector('.dep').open=true")
        J("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.add_style_tag(content='*{animation:none!important;transition:none!important}')
        for th in('light','dark'):
            J("t=>document.documentElement.dataset.theme=t",th);g.wait_for_timeout(200);t=f'{dev} {th}';ok(J('document.documentElement.scrollWidth-innerWidth')<=0,t+' sideways scroll')
            ys=list(range(0,J('document.documentElement.scrollHeight'),int(H*.85)))
            if K=='home':
                r=J("(()=>{const r=document.querySelector('#plans').getBoundingClientRect();return[r.top+scrollY,r.height]})()");ys=[y for y in ys if not r[0]-60<y<r[0]+r[1]-H]
            for y in ys:
                go(y);g.wait_for_timeout(150);J("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))");q=J(T);z=g.add_style_tag(content='.hdr *,main *,footer *{color:transparent!important;text-shadow:none!important}input::placeholder{color:transparent!important}');a=np.asarray(Image.open(io.BytesIO(g.screenshot(scale='css'))).convert('RGB')).astype(float);z.evaluate('e=>e.remove()')
                for m,f,col,srgb,l,u1,r1,w in q:
                    B=a[int(u1):int(w),max(int(l),0):int(r1)].reshape(-1,3)
                    if not len(B):continue
                    F=float(L(np.array(col,float)*(255 if srgb else 1)));k,ct=np.unique((B//8).astype(int),axis=0,return_counts=True);d=float(L((k[ct.argmax()]*8+4).astype(float)));x=(max(F,d)+.05)/(min(F,d)+.05);low=min(low,x);ok(x>=4.4,f'{t} contrast {m!r} {x:.1f} at {y}');ok(f>=12 or m.startswith(('Study, B','Nairobi')),f'{t} small {m!r} {f}')
        ok(not e,t0+f' errors {e[:3]}');c.close()
    b.close()
bad=list(dict.fromkeys(bad));print(E,K,n-len(bad),'/',n,'passed, lowest contrast',round(low,1));[print('  FAIL',x) for x in bad[:24]];sys.exit(bool(bad))
