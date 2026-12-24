"""python new/check3.py webkit|chromium phone|laptop [rover|kits] : Membership and Starter Kit, used the way a person would"""
import sys,re,math;from urllib.parse import unquote;from playwright.sync_api import sync_playwright
E,D=sys.argv[1:3];W=sys.argv[3] if len(sys.argv)>3 else 'rover kits';bad=[];n=0
def ok(c,m):
    global n;n+=1
    if not c:bad.append(m);print('  FAIL',m)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']) if E=='chromium' else p.webkit.launch();ph=D=='phone';c=b.new_context(viewport={'width':390,'height':844} if ph else {'width':1366,'height':768},has_touch=ph);g=c.new_page();g.set_default_timeout(15000);er=[];g.on('pageerror',lambda x:er.append(str(x)));g.on('response',lambda r:r.status>=400 and er.append(r.url));J=g.evaluate;U=__import__('os').environ.get('SITE','')+'/' if __import__('os').environ.get('SITE') else 'http://localhost:4188/new.html'
    g.goto(U+'?3d#/membership',timeout=25000);g.wait_for_timeout(400);L=g.locator('#need label');T=lambda s:g.inner_text(s)
    ok('Gacrux'==T('#nName') and '50' in T('#nPrice'),'starts on Gacrux')
    L.nth(0).click();ok(J("document.querySelector('#nText').textContent").startswith('Tick'),'nothing ticked');L.nth(1).click();ok(T('#nName')=='Free','homework only is free')
    L.nth(5).click();ok(T('#nName')=='Mimosa' and '350' in T('#nUp'),'squad is Mimosa');L.nth(6).click();ok(T('#nName')=='Acrux' and '499' in T('#nUp'),'strongest is Acrux');ok(J("document.querySelector('#plt').dataset.pick")=='3','column follows')
    g.locator('[data-page="/membership"] .faq-q').first.click();ok(g.locator('[data-page="/membership"] .faq-a').first.is_visible(),'question opens')
    ok(J("document.documentElement.scrollWidth-innerWidth")<=0,'membership sideways')
    J("location.hash='#/starter-kit'");rd="document.querySelector('#kitx').dataset.ready=='1'";g.wait_for_function("/^KES (1,800|3,000)$/.test(document.querySelector('#kT').textContent)");ok(True,'counting');g.wait_for_function(rd,timeout=20000)
    ok(J("!!(window.__kit&&__kit.gl)"),'3D is on');print('  ms a frame',J("()=>new Promise(r=>{let n=0,t=performance.now();(function f(){n++;const d=performance.now()-t;d<1500?requestAnimationFrame(f):r(Math.round(d/n))})()})"),'pixels',J('__kit.q()'))
    ST=lambda:J("__kit.state()");C=lambda i:J("s=>document.querySelector(s).textContent",i);setv=lambda s,v:J("([s,v])=>{const r=document.querySelector(s);r.value=v;r.dispatchEvent(new Event('input'))}",[s,v]);swipe=lambda:J("getComputedStyle(document.querySelector('#gl')).touchAction")
    ok(T('#kT')=='KES 4,750' and '7 parts' in T('#kP'),'rover total');J("scrollTo({top:0,behavior:'instant'})");g.wait_for_timeout(1200)
    if 'rover' in W:
        s=[(ST(),g.wait_for_timeout(80))[0] for _ in range(20)];ok(sum(1 for x in s if x['on'])>=17,f"stays on its track {sum(1 for x in s if x['on'])}/20");ok(sum(math.dist((a['x'],a['y']),(z['x'],z['y'])) for a,z in zip(s,s[1:]))>12,'rover moves')
        # a lap at a good speed, timed
        setv('#kSpd',60);ok('SPEED = 128' in C('#kCode'),'speed goes into the code');g.wait_for_function("__kit.state().laps>=1",timeout=25000);ok(3<ST()['best']<15 and 'Best' in T('#best'),f"lap {ST()['best']}")
        # flat out it should come off the line at least once
        setv('#kSpd',120);off=0
        for _ in range(45):off=max(off,ST()['lost']);g.wait_for_timeout(90)
        ok(off>.2,f'too fast comes off, {off}');setv('#kSpd',42)
        g.click('#kRide');g.wait_for_timeout(300);ok(ST()['ride'] and T('#kRide')=='Top view','ride along');g.click('#kRide');ok(not ST()['ride'],'top view')
        # draw a circle and see if it finds it
        J("document.querySelector('#gl').scrollIntoView({block:'center',behavior:'instant'})");g.wait_for_timeout(1800);r=J("(()=>{const r=document.querySelector('#gl').getBoundingClientRect();return[r.left,r.top,r.width,r.height]})()");cx=r[0]+r[2]*(.5 if ph else .7);cy=r[1]+r[3]*(.5 if ph else .47);R=min(r[2]*.25,r[3]*.27,130)
        J("document.querySelector('#kDraw').click()");ok(swipe()=='none','drawing locks scroll')
        P=[(cx+R*math.cos(i/30*6.283),cy+R*math.sin(i/30*6.283)) for i in range(31)];g.mouse.move(*P[0]);g.mouse.down();[g.mouse.move(*q) for q in P[1:]];g.mouse.up()
        ok(swipe()!='none','scroll back after drawing');g.wait_for_timeout(6500);s=[(ST(),g.wait_for_timeout(100))[0] for _ in range(18)]
        d=[min(math.dist(J("([x,z])=>__kit.to(x,z)",[x['x'],x['y']]),q) for q in P) for x in s[::3]];ok(sum(1 for x in s if x['on'])>=13,f"finds my line {sum(1 for x in s if x['on'])}/18");ok(max(d)<45,f'drives on my circle, off by {max(d):.0f}px')
        J("document.querySelector('#kBox').click()");g.wait_for_function("__kit.state().stop",timeout=20000);a=ST();g.wait_for_timeout(400);z=ST();ok(math.dist((a['x'],a['y']),(z['x'],z['y']))<.5,'stops at the box');J("document.querySelector('#kBox').click()");g.wait_for_timeout(1000);z=ST();ok(math.dist((a['x'],a['y']),(z['x'],z['y']))>4,'drives on without it')
        J("document.querySelector('#kPause').click()");a=ST();g.wait_for_timeout(300);ok(ST()==a,'pause');J("document.querySelector('#kPause').click()")
    if 'kits' in W:
        OV="""()=>{const v=document.querySelector('#gl').getBoundingClientRect(),a=[...document.querySelectorAll('#labs div')].map(e=>e.getBoundingClientRect());let n=0;a.forEach((x,i)=>{if(x.left<v.left-1||x.right>v.right+1||x.top<v.top-1||x.bottom>v.bottom+1)n++;a.slice(i+1).forEach(y=>{if(x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1)n++})});return n}"""
        for i,(tot,nm,np) in {2:('4,750','Rover Kit',7),0:('1,900','Starter Kit',3),1:('3,250','Sensor and Display Kit',6),3:('8,300','Motion and Control Kit',5)}.items():
            g.locator('.kn button').nth(i).click();g.wait_for_timeout(100);g.wait_for_function(rd,timeout=20000);ok(T('#kT')=='KES '+tot,nm+' total '+T('#kT'));ok(g.locator('.kt:visible h3').inner_text()==nm,nm+' parts shown')
            if i==0:g.fill('#kName','Otieno');ok(T('#kHint').split()[0]=='–––','Morse O');ok('"OTIENO"' in C('#kCode'),'name in the code');g.wait_for_function("document.querySelector('#ltr').textContent=='T'");g.fill('#kName','12"3');ok(C('#ltr')=='H' and '"HI"' in C('#kCode'),'letters only')
            if i==1:setv('#kHand',12);g.wait_for_function("__kit.cm()==12");ok(True,'hand')
            if i==3:setv('#kPos',80);g.wait_for_function("document.querySelector('#mm').textContent=='80.0 mm'&&document.querySelector('#cnt').textContent.startsWith('6,000 ')");ok('6,000' in C('#cnt') and 'TARGET_MM = 80;' in C('#kCode'),'10 turns is 6,000')
            g.click('#kAgain');g.wait_for_timeout(1500);ok(g.locator('#labs div').count()==np and J(OV)==0,f'{nm} apart: labels clash {J(OV)}');g.click('#kAgain');ok(T('#kAgain')=='Take it apart',nm+' back together')
            ok(J("document.documentElement.scrollWidth-innerWidth")<=0,nm+' sideways')
        # without 3D the drawn version takes over; with Reduce Motion nothing moves until Play
        x=c.new_page();x.goto(U+'?flat#/starter-kit');x.wait_for_function(rd,timeout=20000);ok(x.evaluate("document.querySelector('#scene').getBoundingClientRect().height>200&&!document.querySelector('#kRide').offsetWidth&&document.querySelector('#kCode').textContent.length>400"),'drawn version');x.goto('about:blank');x.goto(U+'?3d#/starter-kit');x.wait_for_function(rd,timeout=20000);x.locator('.kn button').nth(3).click();x.wait_for_timeout(300);x.evaluate('__kit.giveUp()');x.wait_for_function("window.__kit&&!__kit.gl&&"+rd,timeout=20000);ok(x.inner_text('#kT')=='KES 8,300' and x.evaluate("document.querySelector('#scene').getBoundingClientRect().height>200"),'steps down to the drawing on a weak phone');x.close()
        c2=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');x=c2.new_page();x.goto(U+'?3d#/starter-kit');x.wait_for_function(rd);a=x.evaluate('__kit.state()');x.wait_for_timeout(400);ok(x.evaluate('__kit.state()')==a and x.inner_text('#kPause')=='Play','still with Reduce Motion');x.click('#kPause');x.wait_for_timeout(500);ok(x.evaluate('__kit.state()')!=a,'Play works');c2.close()
        k=g.locator('.kt:visible');k.locator('.addm').click();ok('8,800' in k.locator('.tot b').inner_text(),'with Mimosa');h=unquote(k.locator('.tot a').get_attribute('href'));ok('Motion and Control Kit and Mimosa (KES 8,800)' in h,h)
    ok(not er,f'errors {er[:3]}');print(E,D,W,n-len(bad),'/',n,'passed',flush=True);import os;os._exit(bool(bad))
print(E,D,W,n-len(bad),'/',n,'passed');sys.exit(bool(bad))
