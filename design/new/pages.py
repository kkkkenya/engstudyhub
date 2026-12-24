"""Units and Crux in the new colours, made from the number 8 drafts. Run after build.py: python pages.py"""
import re
from pathlib import Path
D=Path(__file__).resolve().parent.parent
HDR="""<script>(function(){var h=document.querySelector('.hdr'),d=[].slice.call(document.querySelectorAll('[data-dark]')),q=0;function f(){q=0;h.classList.toggle('on-dark',d.some(function(e){var r=e.getBoundingClientRect(),n=e.matches('.xs.live')&&e.nextElementSibling;return r.height&&r.top<40&&(n?n.getBoundingClientRect().top:r.bottom)>40}))}function s(){if(!q)q=requestAnimationFrame(f)}addEventListener('scroll',s,{passive:true});addEventListener('resize',s);f()})()</script>"""
def common(s):
    s=re.sub(r'<script src="/match/(pre|glass)\.js"></script>|<link rel="stylesheet" href="/match/glass\.css">|<nav class="vers".*?</nav>','',s,flags=re.S)
    for a,b in(('/8-units.html','/new-units.html'),('/8-crux.html','/new-crux.html'),('/8.html','/new.html')):s=s.replace(a,b)
    return s.replace('</head>','<link rel="preload" href="/new/fonts/manrope-800.v1.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/new/fonts/manrope-400.v1.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/new/pal.css"><link rel="stylesheet" href="/new/theme.css"><link rel="stylesheet" href="/new/pages.css"><link rel="stylesheet" href="/new/type.css"></head>',1).replace('</body>',HDR+'</body>',1)
def one(s,pat,rep):
    s,n=re.subn(pat,lambda m:rep,s,count=1,flags=re.S);assert n==1,pat;return s
s=common((D/'8-units.html').read_text('utf8'))
s=one(s,r'<script>if\(!matchMedia\("\(prefers-reduced-motion.*?window\.UNITBASE','<script>window.UNITBASE')
s=one(s,r'window\.LOOK=\{.*?\}</script>','</script>')
s=one(s,r'<script src="/five/v/gsap\.min\.js"></script><script src="/five/v/lenis\.min\.js"></script>','')
s=one(s,r'<div class="world">.*?</button></div></div>\n','')
s=one(s,r'<section class="hero">','<section class="hero green" data-dark>')
s=one(s,r'<aside class="hero-side".*?</aside>','<p class="count"><b>3,610 files</b> sorted into 155 units. 223 units listed.</p>')
s=one(s,r'<div class="grid-3">.*?</article></div>','<ol class="three"><li><h3>Join the Discord</h3><p>You get 7 days of every unit library straight away. No card.</p></li><li><h3>Keep it for KES 50 a semester</h3><p>Send it by M-Pesa to 0745947704. The name shows as Peter Mwangi.</p></li><li><h3>Tap "I\'ve paid"</h3><p>In #plans, paste your M-Pesa code. You\'re usually in within minutes.</p></li></ol>')
s=one(s,r'<p class="wrap" style="margin-top:14px[^>]*>Sky photo:.*?</p>','')
(D/'new-units.html').write_text(s,'utf8')
c=common((D/'8-crux.html').read_text('utf8'))
c=one(c,r'<section class="stage"','<section data-dark class="stage"')
# the opening gets a last act, and lets the shelf fade behind it
c=one(c,re.escape("P.mix < .995 ? 1 : 0"),"P.mix < .995 || P.open > 0 ? 1 : 0");c=one(c,re.escape("shelfEl.style.opacity = so * P.intro;"),"shelfEl.style.opacity = so * P.intro * (1 - .86 * P.open);")
c=one(c,re.escape("end: '+=300%', pin: true, scrub: .8"),"end: '+=400%', pin: true, scrub: .6");c=one(c,re.escape("const lenis = new Lenis();"),"const lenis = window.__lenis = new Lenis();")
# the screens and the plans are new: their old code goes
c=one(c,r'  // Swipe tour\n.*?window\.__plans = pt;\n  \}\)\(\);\n','')
IC=lambda p:f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{p}"/></svg>'
js=(D/'new/crux.js').read_text('utf8');rows=re.findall(r"\['[a-z-]+','([^']+)','([^']+)'",js);assert len(rows)==6
PPB='<button type="button" class="pp" aria-pressed="false" aria-label="Pause the screens" hidden><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="a" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/><path class="b" d="M8 5v14l11-7z"/></svg></button>'
SHOW='<section class="show" id="tour" aria-labelledby="tourH"><div class="wrap lay"><div><h2 id="tourH">Six ways <br>it helps</h2><p class="sub">Crux on a phone, with example questions.</p><ol class="jobs">'+''.join(f'<li><button type="button">{t}<span class="d"><span>{x}</span></span></button></li>' for t,x in rows)+'</ol></div><div><div class="dev"><div class="ph0"><div class="sc"><i class="dim"></i></div></div><i class="lift"></i><i class="lift"></i><span class="ltag"></span><span class="ltag"></span></div><div class="sbar"><button type="button" class="pv" aria-label="Previous screen">'+IC("M15 18 9 12l6-6")+'</button>'+PPB+'<button type="button" class="nx" aria-label="Next screen">'+IC("m9 18 6-6-6-6")+'</button></div><p class="mcap"><b></b><span></span></p></div></div></section>'
c=one(c,r'<section class="tour".*?</section>',SHOW)
hm=(D/'new.html').read_text('utf8');i=hm.index('<section class="xs"');X=hm[i:hm.index('</section>',i)+10].replace('images/crux-night','/images/crux-night').replace('href="#/membership"','href="/new.html#/membership"')
c=one(c,r'<section class="plans".*?</section>',X)
c=one(c,r'(?<=until it ends\.)</p>',' An AI action is one thing Crux does with AI: a worked solution, an explanation, an answer to a follow-up.</p>')
# version: the newest release that has a Windows installer (v0.11.0, checked on GitHub 24 Dec 2026)
c=re.sub(r'(data-crux="version">)[^<]*',r'\g<1>0.11.0',c);c=re.sub(r'(data-crux="date">)[^<]*',r'\g<1>24 Dec 2026',c);c=re.sub(r'(data-crux="size">)[^<]*',r'\g<1>217 MB',c)
c=one(c,r'<h3 class="mini">New in 0\.9\.0</h3>\s*<ul>.*?</ul>','<h3 class="mini">New in 0.11.0</h3><ul><li>The same look as Crux on the web, light or dark.</li><li>Cut a truss yourself, and Crux checks each step.</li><li>Practice figures keep their answers until you ask.</li><li>PDFs open beside your work.</li></ul>')
c=c.replace('<link rel="stylesheet" href="/new/type.css">','')  # it goes last, below
ANCHOR='''<script>/* links like /crux/#download: the opening is pinned, which moves everything below it after the browser has already jumped. Keep going back to the target until the page settles, or until the visitor scrolls. */
(function(){var e=location.hash.length>1&&document.getElementById(location.hash.slice(1)),n=0;if(!e)return;
var iv=setInterval(function(){var h=document.querySelector('.hdr').getBoundingClientRect().bottom,d=e.getBoundingClientRect().top-h-20,l=window.__lenis;if(++n>24)return clearInterval(iv);if(Math.abs(d)<4)return;if(l)l.scrollTo(scrollY+d,{immediate:true,force:true});else scrollTo({top:scrollY+d,behavior:'instant'})},200);
['wheel','touchstart','pointerdown','keydown'].forEach(function(v){addEventListener(v,function(){clearInterval(iv)},{passive:true,once:true})})})()</script>'''
c=c.replace('</head>','<link rel="stylesheet" href="/new/plans.css"><link rel="stylesheet" href="/new/crux.css"><link rel="stylesheet" href="/new/type.css"></head>',1).replace('</body>','<script src="/new/crux.js"></script><script src="/new/plans.js"></script>'+ANCHOR+'</body>',1)
c=one(c,r'<section class="hero">','<section class="hero green" data-dark>')
(D/'new-crux.html').write_text(c,'utf8')
h=(D/'new.html').read_text('utf8')
h=h.replace('href="/units/"','href="/new-units.html"').replace('href="/crux/"','href="/new-crux.html"')
# the project, membership and starter kit pages had labels at 10 and 11 px; 12 is the smallest now
h=re.sub(r'font-size:(?:9|10|11)(?:\.\d+)?px(?!;letter-spacing:\.16em;text-transform:uppercase;color:var\(--muted\)})','font-size:12px',h)
(D/'new.html').write_text(h,'utf8');print('ok',len(s),len(c))
