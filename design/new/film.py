"""python new/film.py <new.html|new-crux.html> <phone|laptop> <skip|scroll> out.png : contact sheet of the plans handing over to the next section"""
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
pg,sz,how,out=sys.argv[1:5];W,H=(390,844) if sz=='phone' else (1366,768)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=d3d11','--enable-gpu']);c=b.new_context(viewport={'width':W,'height':H},has_touch=sz=='phone');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('http://localhost:4188/'+pg,wait_until='load');g.wait_for_timeout(1200)
    g.evaluate("()=>{var x=document.querySelector('.xs'),r=x.getBoundingClientRect(),y=r.top+scrollY+%s,l=window.__lenis;l?l.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'})}"%('r.height*.3' if how=='skip' else 'r.height-innerHeight*2-20'));g.wait_for_timeout(1800)
    S=[]
    def snap():S.append((g.evaluate("()=>[Math.round(performance.now()),Math.round(scrollY)]"),g.screenshot(type='jpeg',quality=60)))
    snap()
    if how=='skip':
        g.evaluate("()=>{var a=[...document.querySelectorAll('.xs .jump a')].find(a=>/skip/i.test(a.textContent));a.click()}")
        for i in range(11):g.wait_for_timeout(60);snap()
    else:
        for i in range(11):g.mouse.move(W/2,H/2);g.mouse.wheel(0,H/9);g.wait_for_timeout(170);snap()
    if how=='skip':
        g.wait_for_timeout(900);print('end',g.evaluate("()=>({y:scrollY,xs:0,next:document.querySelector('.xs').nextElementSibling.getBoundingClientRect().top,focus:document.activeElement.tagName+'#'+document.activeElement.id})"))
    w=300 if sz=='phone' else 440;h=w*H//W;n=6 if sz=='phone' else 4;sh=Image.new('RGB',(w*n,h*((len(S)+n-1)//n)))
    for i,(t,s) in enumerate(S):sh.paste(Image.open(io.BytesIO(s)).resize((w,h)),(i%n*w,i//n*h))
    sh.save(out);print([(t[0]-S[0][0][0],t[1]) for t,s in S],er);sys.stdout.flush();os._exit(0)
