(function(){
var DC='https://discord.gg/7yUz2rXumm',CX='https://crux.engineeringhub.site/auth/login',$=function(s,e){return(e||document).querySelector(s)},$$=function(s,e){return[].slice.call((e||document).querySelectorAll(s))},root=document.documentElement,body=document.body,touch=matchMedia('(pointer:coarse)').matches;
function sq(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')}
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function num(n){return String(n).replace(/\B(?=(\d{3})+$)/g,',')}
function nf(u){return u.n?u.n+(u.m?'+':'')+(u.n===1?' file':' files'):COUNTED?'None yet':'No count yet'}
var U=window.UN=UNITS.map(function(u,i){return{i:i,slug:u[0],code:u[1],name:u[2],dept:u[3],year:u[4],n:u[5],stats:u[6],files:u[7],m:u[8],f:u[5]?Math.min(1,Math.log(u[5]+1)/Math.log(90)):0,k:sq(u[1]+u[2])}});
var ORDER=['Common Units','Mechanical & Aerospace','Electrical & Electronic','Civil','Biomedical','Agricultural & Biosystems'];
function sum(a){var n=a.reduce(function(s,u){return s+u.n},0),m=a.some(function(u){return u.m||!u.n});return n?num(n)+(m&&!COUNTED?'+':'')+' files':COUNTED?'No files yet':'No count yet'}
function one(x){return x.replace(/^1 notes & lectures/,'1 note or lecture').replace(/^1 (past paper|CAT|assignment|lab|tutorial|reference book|slide)s\b/,'1 $1')}
function search(q){var s=sq(q),w=q.trim().split(/\s+/).filter(function(x){return!/^(and|of|the|for|to|in)$/i.test(x)}).map(sq).filter(Boolean);if(!w.length)return[];
 function r(u){return u.k.indexOf(s)===0||sq(u.code).indexOf(s)>=0?0:sq(u.name).indexOf(s)===0?1:2}
 return U.filter(function(u){return w.every(function(x){return u.k.indexOf(x)>=0})}).sort(function(a,b){return r(a)-r(b)||b.n-a.n}).slice(0,6)}
/* unit card */
var D=$('dialog'),B=D.firstElementChild,SC=null,flown=false;
function gone(){D.classList.remove('over');if(flown&&SC){flown=false;SC.back()}}
D.addEventListener('close',gone);D.addEventListener('click',function(e){if(e.target===D)D.close()});
function open(u){B.textContent='';B.append(el('p',u.name===u.code?u.dept:u.code,'c'),el('h2',u.name));
 if(u.n){B.append(el('p',nf(u)+(u.stats.length?': '+u.stats.map(one).join(', '):''),'c'));if(u.files.length){var l=el('ul');u.files.slice(0,4).forEach(function(f){l.append(el('li',f))});B.append(l)}}
 else B.append(el('p',COUNTED?'Nobody has shared files for this unit yet. Yours could be the first.':"We haven't counted this unit's files for the website yet. Its channel on the Discord has the latest."));
 var g=el('a',u.n?'Join to open them':'Look on Discord','go');g.href=DC;var s=el('p','Free for 7 days, no card. ','fine'),a=el('a','See the unit page');if(u.slug){a.href=(window.UNITBASE||'https://www.engineeringhub.site/units/')+u.slug+'/';s.append(a)};
 var x=el('button','×','x');x.setAttribute('aria-label','Close');x.onclick=function(){D.close()};B.append(g,s,x);if(!D.open)D.showModal();var h=$('h2',B);h.tabIndex=-1;h.focus({preventScroll:true});D.scrollTop=0}
window.HUB={order:ORDER,over:function(u){flown=true;D.classList.add('over');open(u)},top:function(){var c=$('.stage:not(.deep) .cap');return c&&getComputedStyle(c).position==='absolute'&&c.offsetTop<innerHeight*.4?c.offsetTop+c.offsetHeight:0},
 peek:function(e,u){e.textContent='';e.append(el('b',u.name));(u.stats.length?u.stats.slice(0,3).map(one):[nf(u)]).forEach(function(x){e.append(el('span',x))})},
 now:function(d){var n=$('#now');if(!n)return;var a=d?U.filter(function(u){return u.dept===d}):U;n.textContent='';n.append(el('b',d||'Every department'),el('span',a.length+' units, '+sum(a)))}};
HUB.now('');var sp=$('.sample');if(sp){var su=U.filter(function(u){return u.slug.indexOf('ecu-107')===0})[0];HUB.peek(sp,su);sp.onclick=function(){open(su)}}
/* your units: tick them, and the page says plainly whether the Hub is any use to you */
var mine=new Set(),G=$('#grid'),F=$('#fit'),st={dept:'Common Units',year:'',all:false},more=$('#more'),deptEl=$('#dept'),yearEl=$('#year');
function toggle(u,on){if(on===undefined)on=!mine.has(u);on?mine.add(u):mine.delete(u);$$('[data-i="'+u.i+'"]',G).forEach(function(b){b.setAttribute('aria-pressed',on)});if(SC)SC.mark(mine);fit()}
function fit(){var a=Array.from(mine),h=a.filter(function(u){return u.n}),t=a.length,k=h.length;F.textContent='';F.className=t?'has':'';body.classList.toggle('ticked',!!t);
 if(!t){F.append(el('h3','Is it worth it for you?'),el('p','Tick the units you take this semester. You get a straight answer here.'));return}
 var r=k/t,v=r>=.6?'good':k?'part':'none';F.classList.add(v);
 F.append(el('h3',v==='good'?"Yes, it's a good fit.":v==='part'?'It helps with some of them.':COUNTED?'Not this semester.':"We can't promise it yet."));
 F.append(el('p',v==='none'?(COUNTED?'Nobody has shared files for ':"We don't have a file count for ")+(t===1?'this unit':'these units')+' yet. Look on the Discord first, or use Crux with your own notes.':(t===1?'This unit has ':k+' of your '+t+' units have ')+(t===1?nf(h[0]):sum(h)+(k>1?' between them':''))+'.'+(k<t?' For the rest, Crux works with notes you add.':'')));
 var l=el('ul');a.sort(function(x,y){return y.n-x.n}).forEach(function(u){var i=el('li'),b=el('button','','in'),x=el('button','×','rm');b.type=x.type='button';b.append(el('b',u.name),el('span',nf(u)));b.onclick=function(){open(u)};x.setAttribute('aria-label','Remove '+u.name);x.onclick=function(){toggle(u,false)};i.append(b,x);l.append(i)});F.append(l);
 var g=el('a',v==='none'?'Open Crux':'Try it free for 7 days','go');g.href=v==='none'?CX:DC;F.append(g)}
function tile(u){var b=el('button','','u'+(u.n?'':' off'));b.type='button';b.dataset.i=u.i;b.setAttribute('aria-pressed',mine.has(u));b.style.setProperty('--f',u.f.toFixed(2));if(u.n>=45)b.classList.add('big');var t=el('span','','t');t.append(el('b',u.name),el('small',u.name===u.code?u.year:u.code));b.append(el('i'),t,el('span',nf(u),'n'));b.onclick=function(){toggle(u)};return b}
function list(){var a=U.filter(function(u){return(!st.dept||u.dept===st.dept)&&(!st.year||u.year===st.year)}).sort(function(a,b){return b.n-a.n||(a.code<b.code?-1:1)}),c=+(innerWidth>820?G.dataset.w:G.dataset.p);G.textContent='';(st.all?a:a.slice(0,c)).forEach(function(u){G.append(tile(u))});
 if(!a.length)G.append(el('p','No units listed for that year.','none'));more.hidden=a.length<=c;more.textContent=st.all?'Show fewer':'Show all '+a.length+(st.dept?'':' units');$$('button',deptEl).forEach(function(b){b.setAttribute('aria-pressed',b.value===st.dept)});$$('button',yearEl).forEach(function(b){b.setAttribute('aria-pressed',b.value===st.year)})}
function pickDept(v){st.dept=v;st.all=false;list();if(SC&&body.dataset.split)SC.focus(v)}function pickYear(v){st.year=v;st.all=false;list()}
function fill(e,o,f){if(e.tagName==='SELECT'){o.forEach(function(x){e.append(new Option(x[1],x[0]))});e.onchange=function(){f(e.value)}}else o.forEach(function(x){var b=el('button',x[1]);b.type='button';b.value=x[0];if(x[2])b.append(el('span',x[2]));b.onclick=function(){f(x[0])};e.append(b)})}
fill(deptEl,ORDER.map(function(d){return[d,d,sum(U.filter(function(u){return u.dept===d}))]}).concat([['','All departments',U.length+' units']]),pickDept);
fill(yearEl,[['',yearEl.tagName==='SELECT'?'any year':'All years']].concat([1,2,3,4,5].map(function(y){return['Year '+y,'Year '+y]})),pickYear);
more.onclick=function(){st.all=!st.all;list();if(!st.all)$('#units').scrollIntoView()};list();fit();
/* search adds a unit */
var q=$('#q'),H=$('#hits');
function show(){H.textContent='';if(!sq(q.value))return;var h=search(q.value);h.forEach(function(u){var i=el('li'),b=el('button');b.type='button';var t=el('span');t.append(el('b',u.name),el('small',u.name===u.code?u.dept:u.code));b.append(t,el('span',mine.has(u)?'Added':nf(u)));b.onclick=function(){add(u)};i.append(b);H.append(i)});if(!h.length)H.append(el('li','Not listed under that name. Try another word from the unit name.','none'))}
function add(u){toggle(u,true);q.value='';H.textContent='';q.focus()}
q.oninput=show;q.onkeydown=function(e){if(e.key==='Escape')H.textContent=''};var tb;q.onfocus=function(){clearTimeout(tb);body.classList.add('typing');show()};q.onblur=function(){tb=setTimeout(function(){body.classList.remove('typing')},400)};if(q.value)show();
$('.find form').onsubmit=function(e){e.preventDefault();var h=search(q.value);if(h[0])add(h[0])};document.addEventListener('click',function(e){if(!$('.find').contains(e.target))H.textContent=''});
/* plans */
var seg=$('.seg');if(seg)$$('button',seg).forEach(function(b,i){b.onclick=function(){$$('button',seg).forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});$$('.panel').forEach(function(x,j){x.hidden=i!==j});seg.style.setProperty('--i',i)}});
var a1=$('#use'),a2=$('#guides');if(a1){var ad=function(){var i=Math.max(+a1.value,+a2.value);$$('.panel').forEach(function(x,j){x.hidden=i!==j})};a1.onchange=a2.onchange=ad;ad()}
/* the motion: starts after the introduction, and the 3D only loads when you're near it */
if(!root.classList.contains('live'))return;if(!window.gsap){root.classList.remove('live');return}
var W=$('.world'),stage=$('.stage'),split=!!body.dataset.split,P=0,sm=0,n=0,on=false,at=0;
if(!touch&&window.Lenis){var L=new Lenis({anchors:true});gsap.ticker.add(function(t){L.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
function where(){var r=W.getBoundingClientRect(),v=innerHeight;if(split)return Math.max(0,Math.min(.4,(v*.8-r.top)/(v*.8)*.4));return Math.max(0,Math.min(1,(v*.45-r.top)/(r.height-stage.offsetHeight+v*.45)))}
if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(stage);else on=true;
function frame(t,ms){if(!on||document.hidden)return;var dt=Math.min(ms,60)/1000;P=where();sm+=(P-sm)*Math.min(1,dt*(split?3:touch?12:7));if(Math.abs(P-sm)<1e-4)sm=P;if(flown){if(D.open&&!split&&Math.abs(scrollY-at)>140)D.close()}else at=scrollY;if(!split)stage.classList.toggle('deep',sm>.27);if(SC&&(P!==sm||SC.busy()||!(++n%(touch?3:1))))SC.frame(sm,t,dt,P!==sm?ms:0)}gsap.ticker.add(frame);
function fail(){SC=null;root.classList.add('nogl');root.classList.remove('gl')}
function load(){if(/[?&]nogl/.test(location.search))return fail();var g=$('#gl'),keep;g.addEventListener('webglcontextlost',function(e){e.preventDefault();fail()});g.addEventListener('webglcontextrestored',function(){root.classList.remove('nogl');root.classList.add('gl');SC=keep});
 import('./town.js').then(function(m){keep=m.scene;keep.frame(sm,0,.016,0);keep.mark(mine);requestAnimationFrame(function(){SC=keep;root.classList.add('gl')})}).catch(function(e){console.warn('Windows scene unavailable, showing a picture',e);fail()})}
function near(){if(!window.IntersectionObserver)return load();var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'120% 0px'});o.observe(W)}
document.readyState==='complete'?near():addEventListener('load',near);
})();
/* on this PC only: 6 is the live site, 7 the first lit-windows page, 8 the original design with the windows and the picker */
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&document.querySelector('.strip'))[[6,'/live.html'],[7,'/home/first.html'],[8,'/8.html']].forEach(function(x){var a=document.createElement('a');a.href=x[1];a.textContent=x[0];document.querySelector('.strip').append(a)});
