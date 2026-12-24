/* Crux page. 1: the end of the opening, where a unit opens and Crux works a question. 2: the screens. GSAP is already on the page. */
(function(){
var C=window.__crux,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};

/* ---------- 1. the book ---------- */
(function(){
 var stage=$('#stage'),b=document.createElement('div');b.className='obk';b.setAttribute('aria-hidden','true');
 b.innerHTML='<div class="pr"><p class="q">A simply supported beam AB has a span of 6 m. A point load of 5 kN acts at 4 m from A. Find the maximum bending moment.</p>'+
 '<svg viewBox="0 0 320 178" preserveAspectRatio="xMidYMid meet"><path d="M30 58H290"/><path d="M30 58L22 72H38ZM290 58L282 72H298Z"/><path d="M203 18V52M197 44L203 54L209 44"/><text x="212" y="28">5 kN</text><text x="12" y="54">A</text><text x="299" y="54">B</text><text x="104" y="50">4 m</text><text x="238" y="50">2 m</text>'+
 '<path class="fillm" d="M30 100H290L203 158Z"/><path class="y dg" pathLength="1" d="M30 100L203 158L290 100"/><path d="M30 100H290" stroke-width="1.2"/><text class="y mx" x="214" y="172">6.67 kN m</text></svg>'+
 '<ol><li><span>Moments about A</span><b>B = 3.33 kN</b></li><li><span>Up equals down</span><b>A = 1.67 kN</b></li><li><span>Under the load, 1.67 × 4</span><b>M = 6.67 kN m</b></li></ol></div>'+
 '<div class="cvr"><div class="fr"><b>Strength of Materials I</b><span>Year 2</span></div><div class="bk2"><b>In this unit</b><ul><li>Past papers<span>Exams</span></li><li>CATs<span>Tests</span></li><li>Notes<span>Lectures</span></li><li>Practice<span>Crux</span></li></ul></div></div>';
 stage.appendChild(b);
 var cap=document.createElement('div');cap.className='cap';cap.innerHTML='<b>Then it works through it with you.</b><span>Open a unit, pick a question and follow every step.</span>';$('#caps').appendChild(cap);
 var K=C.P,tl=C.tl,S={g:0},W,H,w,h,to;
 function size(){W=stage.clientWidth;H=stage.clientHeight;w=b.offsetWidth;h=b.offsetHeight;to={x:W>820?W/2+6:(W-w)/2,y:Math.max(W>820?128:136,(H-86-h)/2+(W>820?26:50))}}
 size();var bi=C.B[3].k>=0&&$$('#brow .bi')[C.B[3].k];if(bi){b.style.setProperty('--c',bi.style.getPropertyValue('--c'));b.style.setProperty('--f',bi.style.getPropertyValue('--f'))}
 ScrollTrigger.addEventListener('refreshInit',size);
 /* it starts as the real Strength of Materials book on the shelf and grows out of it */
 function place(){var B=C.B[3],e=S.g,s0=(B.h||80)/h,x0=B.x-w*s0/2,y0=B.y-B.h*.42,s=s0+(1-s0)*e;
  /* closed, the book is centred; as the cover opens it moves over to make room for it */
  var cx=W>820?(W-w)/2:to.x,xx=cx+(to.x-cx)*S.o;
  b.style.transform='translate('+(x0+(xx-x0)*e)+'px,'+(y0+(to.y-y0)*e-Math.sin(e*Math.PI)*H*.05)+'px) scale('+s+')'}
 S.o=0;var li=$$('ol li',b),caps=$$('#caps .cap');
 tl.to(K,{open:1,duration:.3,ease:'power1.inOut'},1.72)
  .fromTo(b,{autoAlpha:0},{autoAlpha:1,duration:.06},1.74).to(S,{g:1,duration:.5,ease:'power2.inOut'},1.76)
  .to($('.cvr',b),{rotationY:-180,duration:.5,ease:'power2.inOut'},2.16).to(S,{o:1,duration:.5,ease:'power2.inOut'},2.16)
  .to(caps[2],{autoAlpha:0,y:-8,duration:.15},1.8).fromTo(cap,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.2},1.96);
 if(W<=820)tl.to('#word',{autoAlpha:0,duration:.2},1.86);
 li.forEach(function(e,i){tl.fromTo(e,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.16,ease:'power2.out'},2.62+i*.2)});
 tl.fromTo($('.dg',b),{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.42,ease:'none'},2.86).fromTo([$('.fillm',b),$('.mx',b)],{autoAlpha:0},{autoAlpha:1,duration:.16},3.16).to({},{duration:.35},3.32);
 gsap.ticker.add(function(){if(S.g>0||reduce)place()});
 if(reduce){tl.progress(1).pause();setTimeout(place,300);addEventListener('resize',function(){size();place()})}else ScrollTrigger.refresh();
})();

/* ---------- 2. the screens. To change them, change this list: the picture, and up to two parts of it as [x, y, width, height, label] on a 390 by 844 screen ---------- */
(function(){
 var A='/new/img/crux/',J=[
 ['practice-beam','It draws the problem','Ask for practice and Crux writes a problem with its own diagram. Move the slider and the numbers change with it.',[40,326,310,142,'Drawn by Crux'],[40,538,310,92,'Move the load'],'Strength of Materials'],
 ['wrong-step-circuit','It finds the step that went wrong','Send your working. Crux tells you which steps are right and points to the one that breaks.',[58,80,316,95,'Your working'],[24,200,342,228,'The step that broke'],'circuits'],
 ['calculus-graph','It explains the why','Ask why a rule works. You get the reasoning, and a graph you can move to see it happen.',[28,306,334,250,'A graph you can move'],[24,634,344,68,'Slide the point'],'Calculus'],
 ['past-paper-questions','It splits your past papers','Every paper becomes single questions, grouped by topic. Pick one and practise it.',[30,412,340,92,'Grouped by topic'],[30,641,340,108,'With the time to allow'],'Strength of Materials'],
 ['topic-guide','It writes a guide for each topic','What the topic covers, what you should be able to do, and the equations to know.',[26,286,338,176,'What the topic covers'],[32,464,328,248,'What you should be able to do'],'Strength of Materials'],
 ['engineering-drawing','It sets drawing practice','A question with the dimensions you need, and the views to draw.',[40,164,312,252,'The part, described'],[40,420,336,192,'The views to draw'],'Engineering Drawing']];
 var K=390,pic=function(j){return A+j[0]+(document.documentElement.dataset.theme==='dark'?'-dark':'-light')+'.v1.webp'};
 var X=$('.show'),dev=$('.dev',X),sc=$('.sc',X),dim=$('.dim',X),L=$$('.lift',X),G=$$('.ltag',X),btn=$$('.jobs button',X),pp=$('.pp',X),cb=$('.mcap b',X),ct=$('.mcap span',X),cur=-1,tl=null,stop=reduce,seen=false;
 var im=J.map(function(j,i){var e=new Image();e.width=936;e.height=2026;e.alt='Crux on a phone, '+j[5]+': '+j[1].toLowerCase();e.decoding='async';sc.appendChild(e);return e});
 function set(i,dir){
  i=(i+J.length)%J.length;/* only this picture and the next one are fetched */[i,(i+1)%J.length].forEach(function(n){var u=pic(J[n]);if(im[n].getAttribute('src')!==u)im[n].src=u});var old=cur,j=J[i];cur=i;if(tl)tl.kill();
  btn.forEach(function(b,k){b.style.setProperty('--p',0);if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});cb.textContent=j[1];ct.textContent=j[2];
  var D=dev.getBoundingClientRect(),R=sc.getBoundingClientRect(),k=R.width/K,ph=innerWidth<=900,sx=R.left-D.left,sy=R.top-D.top,pw=ph?D.width-36:Math.min(440,D.width-(sx+R.width*.62)-22);
  /* where the two parts come to rest: beside the phone on a laptop, over it on a phone */
  var gap=54,maxH=(D.height*(ph?.8:.8)-gap*2)/2,q=[j[3],j[4]].map(function(a){var S=Math.min(pw/a[2],maxH/a[3],ph?1.15:1.3);return{a:a,S:S/k,w:a[2]*S,h:a[3]*S}}),tot=q[0].h+q[1].h+gap,y=(D.height-tot)/2-8;
  q.forEach(function(o,n){o.x=ph?(D.width-o.w)/2:D.width-22-o.w;o.y=y;y+=o.h+gap;var a=o.a,e=L[n];
   e.style.width=a[2]*k+'px';e.style.height=a[3]*k+'px';e.style.backgroundImage='url('+pic(j)+')';e.style.backgroundSize=R.width+'px auto';e.style.backgroundPosition=-a[0]*k+'px '+-a[1]*k+'px';o.x0=sx+a[0]*k;o.y0=sy+a[1]*k;G[n].textContent=a[4]});
  im.forEach(function(e,n){e.classList.toggle('on',n===i||n===old)});gsap.set(im,{zIndex:0});gsap.set(im[i],{zIndex:1});dim.style.zIndex=2;
  if(reduce){im.forEach(function(e,n){e.classList.toggle('on',n===i)});gsap.set(dim,{opacity:.5});q.forEach(function(o,n){gsap.set(L[n],{x:o.x,y:o.y,scale:o.S,autoAlpha:1});gsap.set(G[n],{x:o.x+12,y:o.y+o.h+9,autoAlpha:1})});return}
  tl=gsap.timeline({onUpdate:function(){btn[i].style.setProperty('--p',tl.progress())},onComplete:function(){if(!stop&&seen)set(cur+1,1)}});
  var d=dir<0?-1:1;
  tl.to(L.concat(G),{autoAlpha:0,duration:.18},0).to(dim,{opacity:0,duration:.25},0)
   .fromTo(im[i],{yPercent:old<0?0:100*d},{yPercent:0,duration:.62,ease:'power3.out'},.12);
  if(old>=0&&old!==i)tl.fromTo(im[old],{yPercent:0,scale:1},{yPercent:-22*d,scale:.94,duration:.62,ease:'power3.out',onComplete:function(){im[old].classList.remove('on');gsap.set(im[old],{clearProps:'transform'})}},.12);
  tl.fromTo($('.ph0',X),{rotationY:ph?0:7*d},{rotationY:0,duration:.9,ease:'power3.out'},.1);
  q.forEach(function(o,n){var at=.95+n*1.25;
   tl.set(L[n],{x:o.x0,y:o.y0,scale:1,autoAlpha:1},at).to(dim,{opacity:document.documentElement.dataset.theme==='dark'?.55:.32,duration:.5},at).to(L[n],{x:o.x,y:o.y,scale:o.S,duration:.85,ease:'power3.inOut'},at+.05)
    .fromTo(G[n],{x:o.x+12,y:o.y+o.h+1,autoAlpha:0},{y:o.y+o.h+9,autoAlpha:1,duration:.3,ease:'power2.out'},at+.78)});
  tl.to({},{duration:3.4});if(!seen)tl.pause()}
 function pick(i,d){set(i,d)}
 btn.forEach(function(b,i){b.onclick=function(){pick(i,i<cur?-1:1)}});$('.pv',X).onclick=function(){pick(cur-1,-1)};$('.nx',X).onclick=function(){pick(cur+1,1)};
 if(!reduce){pp.hidden=false;pp.onclick=function(){stop=!stop;pp.setAttribute('aria-pressed',stop);pp.setAttribute('aria-label',stop?'Play the screens':'Pause the screens');if(tl){if(stop)tl.pause();else if(tl.progress()===1)set(cur+1,1);else tl.play()}}}
 var x0=null,y0;dev.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;if(Math.abs(dx)>46&&Math.abs(dx)>1.5*Math.abs(e.clientY-y0))pick(cur+(dx<0?1:-1),dx<0?1:-1);x0=null});addEventListener('pointercancel',function(){x0=null});
 new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(cur<0){if(seen)set(0,1)}else if(tl&&!stop){if(seen){if(tl.progress()===1)set(cur+1,1);else tl.play()}else tl.pause()}},{threshold:.45}).observe(dev);
 if(reduce)set(0,1);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(cur>=0){var c=cur;cur=-1;set(c,1)}},180)});
 new MutationObserver(function(){if(cur>=0){var c=cur;cur=-1;set(c,1)}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 window.__show={set:set,n:J.length};
})();
})();
