(function(){
var DC='https://discord.gg/7yUz2rXumm',$=function(s){return document.querySelector(s)},root=document.documentElement;
function sq(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')}
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function nf(n){return n?n+(n===1?' file':' files'):'none yet'}
var U=window.UN=UNITS.map(function(u,i){return{i:i,slug:u[0],code:u[1],name:u[2],dept:u[3],year:u[4],n:u[5],stats:u[6],files:u[7],k:sq(u[1]+u[2])}});
function search(q){var s=sq(q),w=q.trim().split(/\s+/).filter(function(x){return!/^(and|of|the|for|to|in)$/i.test(x)}).map(sq).filter(Boolean);if(!w.length)return[];
 function r(u){return u.k.indexOf(s)===0||sq(u.code).indexOf(s)>=0?0:sq(u.name).indexOf(s)===0?1:2}
 return U.filter(function(u){return w.every(function(x){return u.k.indexOf(x)>=0})}).sort(function(a,b){return r(a)-r(b)||b.n-a.n}).slice(0,5)}
/* unit card */
var D=$('dialog'),B=D.firstElementChild,SC=null,flown=false;
function shut(){D.close?D.close():(D.removeAttribute('open'),gone())}function gone(){D.classList.remove('over');if(flown&&SC){flown=false;SC.back()}}
D.addEventListener('close',gone);D.addEventListener('click',function(e){if(e.target===D)shut()});
function open(u){B.textContent='';B.append(el('p',u.code,'c'),el('h2',u.name));
 if(u.n){B.append(el('p',nf(u.n)+(u.stats.length?': '+u.stats.map(function(x){return one(x)}).join(', '):'')));var l=el('ul');u.files.slice(0,4).forEach(function(f){l.append(el('li',f))});B.append(l)}
 else{var p=el('p',"Nobody has shared files for this unit yet. If you have some, add them. Share 10 the Hub doesn't have and Mimosa is free for the semester.");p.style.margin='14px 0 18px';B.append(p)}
 var g=el('a',u.n?'Join free on Discord':'Share files on Discord','go');g.href=DC;var s=el('small',u.n?'7 days free, no card. Then from KES 50 a semester. ':'');var a=el('a','Open the unit page');a.href='https://www.engineeringhub.site/units/'+u.slug+'/';s.append(a);
 var x=el('button','×','x');x.setAttribute('aria-label','Close');x.onclick=shut;B.append(g,s,x);if(D.open)return;D.showModal?D.showModal():D.setAttribute('open','');D.scrollTop=0}
function over(u){flown=true;D.classList.add('over');open(u)}
function one(x){return x.replace(/^1 notes & lectures/,'1 note or lecture').replace(/^1 (past paper|CAT|assignment|lab|tutorial|reference book|slide)s\b/,'1 $1')}
window.HUB={open:over,nf:nf,peek:function(e,u){e.textContent='';e.append(el('b',u.name));u.stats.slice(0,3).forEach(function(x){e.append(el('span',one(x)))})}};
var sp=$('.sample');if(sp){var su=U.filter(function(u){return u.slug.indexOf('ear-311')>=0})[0];HUB.peek(sp,su);sp.onclick=function(){open(su)}}
/* search */
var q=$('#q'),l=$('#hits'),stage=$('.stage'),touch=matchMedia('(pointer:coarse)').matches;
function show(){l.textContent='';if(!sq(q.value))return;var h=search(q.value);
 h.forEach(function(u){var i=el('li'),b=el('button',u.code+' '+u.name);b.type='button';b.append(el('span',nf(u.n)));b.onclick=function(){pick(u)};i.append(b);l.append(i)});
 if(!h.length){var i=el('li');i.append(el('p','Not listed under that name. Try another word from the unit name, or describe the unit to Crux and it finds the match.'));l.append(i)}}
function pick(u){l.textContent='';q.blur();stage.classList.remove('typing');SC?SC.fly(u,over):open(u)}
function typing(){if(root.classList.contains('live')){if(touch)stage.classList.add('typing')}else if(innerWidth<=820)$('.find').scrollIntoView()}
q.onfocus=typing;q.onblur=function(){setTimeout(function(){if(document.activeElement!==q)stage.classList.remove('typing')},200)};
q.oninput=show;q.onkeydown=function(e){if(e.key==='Escape')l.textContent=''};if(document.activeElement===q){typing();show()} /* typed before this script arrived */
$('.find form').onsubmit=function(e){e.preventDefault();var h=search(q.value);if(h[0])pick(h[0]);else{show();if(!sq(q.value))q.focus()}};
document.addEventListener('click',function(e){if(!$('.find').contains(e.target))l.textContent='';var m=$('.menu');if(m.open&&!m.contains(e.target))m.open=false});
/* browse */
var d=$('#dept'),y=$('#year'),all=false;function opts(s,k){Array.from(new Set(U.map(function(u){return u[k]}))).sort().forEach(function(v){s.append(new Option(v,v))})}opts(d,'dept');opts(y,'year');
function list(){var r=U.filter(function(u){return(!d.value||u.dept===d.value)&&(!y.value||u.year===y.value)}).sort(function(a,b){return b.n-a.n||(a.code<b.code?-1:1)}),L=$('#list');L.textContent='';
 (all?r:r.slice(0,innerWidth>820?12:8)).forEach(function(u){var i=el('li'),b=el('button','',u.n?'has':'');b.type='button';var t=el('span');t.append(el('b',u.name),el('small',u.code));b.append(el('span','','mk'),t,el('span',nf(u.n)));b.onclick=function(){open(u)};i.append(b);L.append(i)});
 $('#count').textContent=r.length+(r.length===1?' unit':' units');var m=$('.more');m.hidden=L.children.length>=r.length;m.textContent='Show all '+r.length;if(window.ScrollTrigger)ScrollTrigger.refresh()}
d.onchange=y.onchange=function(){all=false;list()};$('.more').onclick=function(){all=true;list()};list();
/* plans: a floor switches its windows on when you reach it */
var F=[].slice.call(document.querySelectorAll('.floor'));if(F.length){if(window.IntersectionObserver){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lit');o.unobserve(e.target)}})},{threshold:.8});F.forEach(function(f){[].forEach.call(f.children,function(i,n){i.style.transitionDelay=n*45+'ms'});o.observe(f)})}else F.forEach(function(f){f.classList.add('lit')})}
/* opening */
if(!root.classList.contains('live'))return;
if(!window.gsap||!window.ScrollTrigger){root.classList.remove('live');return}
gsap.registerPlugin(ScrollTrigger);var W=$('.world'),beats=BEATS.map(function(b){var e=$('.'+b.k);return{b:b,c:e.querySelector('.copy'),s:e.querySelector('.still'),v:-1}}),find=$('.find'),scrim=$('.scrim'),P=0,sm=0,at=0,fv=-1,sv=-1,n=0,on=true;
function seg(p,a,b){var x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x)}
if(!touch&&window.Lenis){var L=new Lenis();L.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){L.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
ScrollTrigger.create({trigger:W,start:'top top',end:function(){return'+='+(W.offsetHeight-stage.offsetHeight)},onUpdate:function(s){P=s.progress;if(!flown)at=scrollY;else if(Math.abs(scrollY-at)>120&&D.open)shut()},onRefresh:function(s){P=s.progress}});
if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(stage);
function frame(t,ms){if(!on||document.hidden)return;var dt=Math.min(ms,60)/1000;sm+=(P-sm)*Math.min(1,dt*(touch?12:7));if(Math.abs(P-sm)<1e-4)sm=P;
 var f=SC?SC.clear():1,top=0;beats.forEach(function(x){var b=x.b,v=(b.i?seg(sm,b.i[0],b.i[1]):1)*(b.o?1-seg(sm,b.o[0],b.o[1]):1);top=Math.max(top,v);if(!SC&&x.s)x.s.style.opacity=b.i?seg(sm,b.i[0]-.12,b.i[1]):1;v=Math.round(v*f*200)/200;if(v!==x.v){x.v=v;x.c.style.opacity=v;x.c.style.visibility=v?'visible':'hidden';x.c.style.transform='translate3d(0,'+(1-v)*28+'px,0)'}});
 var a=Math.round(f*(1-seg(sm,SEEK[0],SEEK[1]))*200)/200;if(a!==fv){fv=a;find.style.opacity=a;find.style.visibility=a?'visible':'hidden'}
 var c=Math.round(top*100)/100;if(c!==sv){sv=c;scrim.style.opacity=c}
 if(SC&&(P!==sm||SC.busy()||!(++n%(touch?3:1))))SC.frame(sm,t,dt,P!==sm&&!document.hidden?ms:0)}
gsap.ticker.add(frame);
/* the 3D arrives after the page works; until then, and if it can't run, the pictures carry the story */
function fail(){SC=null;root.classList.add('nogl');root.classList.remove('gl')}
function load(){if(/[?&]nogl/.test(location.search))return fail();var g=$('#gl');g.addEventListener('webglcontextlost',function(e){e.preventDefault();fail()});g.addEventListener('webglcontextrestored',function(){root.classList.remove('nogl');root.classList.add('gl');SC=keep});var keep;
 import('./'+SCENE).then(function(m){keep=m.scene;keep.frame(sm,0,.016,0);requestAnimationFrame(function(){SC=keep;root.classList.add('gl')})}).catch(function(e){console.warn('Opening scene unavailable, showing pictures',e);fail()})}
document.readyState==='complete'?load():addEventListener('load',load);
})();
