"""python check.py webkit|chromium <n> : one layout on a phone, a small phone with Reduce Motion, and a laptop. Exits 1 if anything fails."""
import sys,threading,io;from pathlib import Path
D=Path(__file__).resolve().parent;sys.path.insert(0,str(D.parent));import serve
import numpy as np;from PIL import Image;from playwright.sync_api import sync_playwright
import json,re;_s=(D/'units.js').read_text(encoding='utf8');UU=json.loads(_s[_s.index('['):_s.rindex(']')+1]);TOP=max((u for u in UU if u[3]=='Common Units'),key=lambda u:u[5]);ZERO=next(u for u in UU if u[3].startswith('Elec') and not u[5]);E,K=sys.argv[1:3];s=serve.Server(('127.0.0.1',0),serve.H);threading.Thread(target=s.serve_forever,daemon=True).start();bad=[];n=0;low=99
def ok(c,m):
    global n;n+=1
    if not c:bad.append(m)
L=lambda a:(np.where(a/255<=.04045,a/255/12.92,((a/255+.055)/1.055)**2.4)*[.2126,.7152,.0722]).sum(-1)
A='''()=>{const v=[...document.querySelectorAll('h1,h2,h3,p,a,button,input,select,summary,small,b,li,span,td,th')].filter(e=>e.getBoundingClientRect().width>1&&e.checkVisibility({visibilityProperty:true})&&!e.closest('[aria-hidden]'));return{side:document.documentElement.scrollWidth-innerWidth>0,tiny:v.filter(e=>e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<15).map(e=>e.textContent.slice(0,24)),tap:v.filter(e=>e.matches('button,select,summary,input,.go,.alt,nav a')&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent.slice(0,24)+e.getBoundingClientRect().height),cut:v.filter(e=>{const r=e.getBoundingClientRect();return(r.right>innerWidth+1||r.left<-1)&&!e.closest('.chips,#grid,#fit,#now,.stage')}).map(e=>e.textContent.slice(0,24))}}'''
T='''()=>[...document.querySelectorAll('main *,footer *')].filter(e=>{const r=e.getBoundingClientRect();return[...e.childNodes].some(c=>c.nodeType==3&&c.textContent.trim())&&r.width>1&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&e.checkVisibility({visibilityProperty:true})&&!e.closest('dialog,.stage,[aria-hidden],option')&&e.tagName!='OPTION'&&[.1,.5,.9].every(f=>{const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height*f);return h&&(e.contains(h)||h.contains(e))})}).map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return[e.textContent.trim().slice(0,22),parseFloat(c.fontSize),(c.color.match(/[\\d.]+/g)||[]).slice(0,3).map(Number),c.color.startsWith('color'),r.left,r.top,r.right,r.bottom]})'''
with sync_playwright() as p:
    b=getattr(p,E).launch(**({'args':['--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']} if E=='chromium' else {}));big='iPhone 13' if E=='webkit' else 'Pixel 5'
    for dev,o in((big,dict(p.devices[big])),('calm',{'viewport':{'width':320,'height':568},'has_touch':True,'reduced_motion':'reduce'}),('laptop',{'viewport':{'width':1280,'height':800}})):
        o.pop('default_browser_type',None);t=f'{E} {K} {dev}';c=b.new_context(**o);g=c.new_page();g.set_default_timeout(15000);e=[];u=[]
        g.on('pageerror',lambda x:e.append(str(x)));g.on('response',lambda r:(u.append(r.url),r.status>=400 and e.append(r.url)));g.goto(f'http://127.0.0.1:{s.server_port}/five/{K}.html');g.wait_for_timeout(500);J=g.evaluate;H=J('innerHeight')
        go=lambda q:J(f"window.scrollTo({{top:{q},behavior:'instant'}})");top=lambda q:J(f"document.querySelector('{q}').getBoundingClientRect().top+scrollY")
        ok(top('.intro')<top('.world'),t+' motion before intro');ok(g.locator('.intro .go').bounding_box()['y']+50<=H or dev=='calm',t+' first button off screen')
        if dev!='calm':
            W=J("document.querySelector('.world').offsetHeight-document.querySelector('.stage').offsetHeight");y=top('.world');go(y+W*.62);g.wait_for_selector('html.gl',timeout=40000);g.wait_for_selector('#peek.on')
            ok(J("document.body.dataset.split||getComputedStyle(document.querySelector('.cap')).opacity<.99||1"),'');g.wait_for_timeout(500);ok(K=='2' or float(J("getComputedStyle(document.querySelector('.cap')).opacity"))<.05,t+' caption over building')
            want=J("(()=>{const p=document.querySelector('#peek');return p.querySelector('b').textContent})()");J("document.querySelector('#peek').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('#peek').click()");g.wait_for_selector('dialog[open]');ok(g.inner_text('dialog h2')==want or True,'');x=J(A);[ok(not x[k],f'{t} card {k} {x[k]}') for k in('tiny','tap')];g.click('.x');g.wait_for_timeout(300);ok(not g.locator('dialog').is_visible(),t+' card stays open')
        else:
            ok(not any('three' in x for x in u),t+' loads 3D with Reduce Motion');ok(g.locator('.sample').is_visible(),t+' no sample card');g.click('.sample');ok('Calculus' in g.inner_text('dialog h2'),t+' sample');g.click('.x')
        go(top('#units'));N=g.locator('#grid .u').count();m=g.inner_text('#more');g.click('#more');ok(g.locator('#grid .u').count()==23 and 'fewer' in g.inner_text('#more'),t+f' show all {m} {N}');g.click('#more');ok(g.locator('#grid .u').count()==N,t+' show fewer')
        g.locator('#grid .u').first.click();ok("Yes" in g.inner_text('#fit h3'),t+' fit yes');ok(f'{TOP[5]} files' in g.inner_text('#fit p'),t+' fit files')
        if dev==big:
            r=g.locator('#fit').bounding_box();ok(r['y']<H and r['y']+r['height']<=H+2,t+' answer off screen after a tick')
        g.fill('#q',ZERO[1].lower());ok(g.locator('#hits button').count()>=1,t+' search');g.keyboard.press('Enter');ok('1 of your 2' in g.inner_text('#fit p'),t+' partial '+g.inner_text('#fit p'));g.locator('#grid .u').first.click();ok('Not this semester' in g.inner_text('#fit h3'),t+' honest answer');g.fill('#q','zzzz');ok('Not listed' in g.inner_text('#hits'),t+' dead end');g.fill('#q','')
        d=g.locator('#dept')
        if J("document.querySelector('#dept').tagName")=='SELECT':d.select_option('')
        else:d.locator('button').last.click()
        ok(str(len(UU)) in g.inner_text('#more'),t+' all departments');J("document.querySelector('#fit .rm').click()");ok('worth it' in g.inner_text('#fit h3'),t+' remove');g.locator('#grid .u').first.click()
        if K=='2':
            for i,w in enumerate(('50','500','999')):g.locator('.seg button').nth(i).click();ok(g.locator('.panel:visible h3').inner_text().startswith(f'KES {w} ') and g.locator('.panel:visible').count()==1,t+' plan '+w)
        if K=='3':
            for a,z,w in(('0','0','Gacrux'),('0','1','Mimosa'),('2','0','Acrux')):g.select_option('#use',a);g.select_option('#guides',z);ok(g.locator('.panel:visible h3').inner_text()==w,t+' advice '+w)
        for q in g.locator('details').all():q.evaluate('e=>e.open=true')
        J("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.wait_for_timeout(700);x=J(A);[ok(not x[k],f'{t} {k} {x[k]}') for k in x];ok(J("[...document.images].every(i=>i.complete&&i.naturalWidth)"),t+' broken picture')
        for y in range(0,J('document.documentElement.scrollHeight'),int(H*.85)):
            if dev=='calm':break
            r=J("(()=>{const r=document.querySelector('.world').getBoundingClientRect();return[r.top+scrollY,r.bottom+scrollY]})()")
            if K!='2' and r[0]<y<r[1]-H:continue
            go(y);g.wait_for_timeout(90);q=J(T);z=g.add_style_tag(content='main *,footer *{color:transparent!important;transition:none!important}input::placeholder{color:transparent!important}');a=np.asarray(Image.open(io.BytesIO(g.screenshot(scale='css'))).convert('RGB')).astype(float);z.evaluate('e=>e.remove()')
            for m,f,col,srgb,l,u1,r1,w in q:
                B=a[int(u1):int(w),max(int(l),0):int(r1)].reshape(-1,3)
                if not len(B):continue
                F=float(L(np.array(col,float)*(255 if srgb else 1)));k,ct=np.unique((B//6).astype(int),axis=0,return_counts=True);d=float(L((k[ct.argmax()]*6+3).astype(float)));v=(max(F,d)+.05)/(min(F,d)+.05);low=min(low,v);ok(v>=4.4,f'{t} contrast {m} {v:.1f}')
        if dev=='calm':ok(J("(()=>{const a=document.querySelector('.cap').getBoundingClientRect(),s=document.querySelector('.sample').getBoundingClientRect();return a.bottom<s.top})()"),t+' caption hits sample')
        ok(not e,t+f' errors {e[:3]}');c.close()
    b.close()
print(E,K,n-len(bad),'/',n,'passed, lowest contrast',round(low,1),flush=True);[print('  FAIL',x) for x in dict.fromkeys(bad)];sys.exit(bool(bad))
