(function(){
var DC='https://discord.gg/7yUz2rXumm',$=function(s){return document.querySelector(s)},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sq(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')}
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function nf(n){return n?n+(n===1?' file':' files'):'None yet'}
var U=UNITS.map(function(u){return{slug:u[0],code:u[1],name:u[2],n:u[5],stats:u[6],files:u[7],k:sq(u[1]+u[2])}});
function search(q){var s=sq(q),w=q.trim().split(/\s+/).filter(function(x){return!/^(and|of|the|for|to|in)$/i.test(x)}).map(sq).filter(Boolean);if(!w.length)return[];
 function r(u){return u.k.indexOf(s)===0||sq(u.code).indexOf(s)>=0?0:sq(u.name).indexOf(s)===0?1:2}
 return U.filter(function(u){return w.every(function(x){return u.k.indexOf(x)>=0})}).sort(function(a,b){return r(a)-r(b)||b.n-a.n}).slice(0,5)}
/* a small sheet of paper, coloured by what it is */
function page(t){var p=el('span','','pg');p.style.setProperty('--k',/past|exam|paper|\bmain\b/i.test(t)?'#1B49E0':/\bcats?\b/i.test(t)?'#F2C200':'#9AA6B2');p.setAttribute('aria-hidden','true');return p}
function label(x){var m=x.match(/^(\d+) (.+)$/),t=m[2];if(m[1]==='1')t=t.replace('notes & lectures','note or lecture').replace(/^(past paper|CAT|assignment|lab|tutorial|reference book|slide)s$/,'$1');return[t.charAt(0).toUpperCase()+t.slice(1),m[1]]}
/* unit sheet */
var D=$('dialog'),B=D.firstElementChild,T;
function shut(){if(!D.open||D.classList.contains('out'))return;D.classList.add('out');T=setTimeout(function(){D.close();D.classList.remove('out');D.style.transform=''},calm?0:260)}
D.addEventListener('cancel',function(e){e.preventDefault();shut()});D.addEventListener('click',function(e){if(e.target===D)shut()});
function open(u){B.textContent='';B.append(el('p',u.code,'c'),el('h2',u.name));
 if(u.n){B.append(el('p',nf(u.n),'c'));var l=el('ul');u.files.slice(0,4).forEach(function(f){var i=el('li');i.append(page(f),el('span',f));l.append(i)});B.append(l)}
 else B.append(el('p','Nobody has shared files for this unit yet. Yours could be the first.','e'));
 var g=el('a',u.n?'Join to open them':'Share files on Discord','btn');g.href=DC;var s=el('p',u.n?'Free for 7 days, no card. ':'','fine'),a=el('a','See the unit page');a.href='https://www.engineeringhub.site/units/'+u.slug+'/';s.append(a);
 var x=el('button','','x');x.setAttribute('aria-label','Close');x.innerHTML='<svg width="14" height="14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12"/></svg>';x.onclick=shut;B.append(g,s,x);clearTimeout(T);D.classList.remove('out');D.style.transform='';if(!D.open)D.showModal();var h=B.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});D.scrollTop=0}
/* on a phone the sheet follows the finger down, and a flick closes it */
var y0=null,dy=0,t0=0;
D.addEventListener('touchstart',function(e){y0=innerWidth<=820&&D.scrollTop<=0&&e.touches.length===1?e.touches[0].clientY:null;dy=0;t0=e.timeStamp},{passive:true});
D.addEventListener('touchmove',function(e){if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy<=0||D.scrollTop>0){if(D.style.transform)D.style.transform='';if(D.scrollTop>0)y0=null;return}e.preventDefault();D.style.transition='none';D.style.transform='translateY('+dy+'px)'},{passive:false});
function drop(e){if(y0===null)return;y0=null;D.style.transition='';D.style.transform='';if(e.type==='touchend'&&dy>10&&(dy>120||dy/(e.timeStamp-t0)>.5))shut()}D.addEventListener('touchend',drop);D.addEventListener('touchcancel',drop);
/* search. Before anyone types, it shows itself working on real units */
var q=$('#q'),O=$('#out'),used=false,seen=true;
var S=['ear-311','ecu-202','emm-408'].map(function(k){return U.filter(function(u){return u.slug.indexOf(k)>=0})[0]}).filter(Boolean);
function demo(u){O.textContent='';var b=el('button','','demo');b.type='button';b.append(el('b',u.name),document.createElement('br'),el('small',u.code));u.stats.slice(0,3).forEach(function(x){var m=label(x),r=el('div','','r');r.append(page(m[0]),el('span',m[0]),el('i',m[1]));b.append(r)});b.onclick=function(){open(u)};O.append(b)}
function wait(n){return new Promise(function(r){setTimeout(r,n)})}
async function play(){for(var i=1;!used;i++){await wait(3600);while(!used&&(!seen||document.hidden||D.open))await wait(500);if(used)return;var u=S[i%S.length],t=u.name.replace(/ \(.*| [IV]+$/g,'');if(O.firstChild)O.firstChild.className+=' off';
 for(var c=1;c<=t.length&&!used;c++){q.placeholder=t.slice(0,c);await wait(48)}if(used)return;demo(u)}}
function show(){O.textContent='';if(!sq(q.value)){demo(S[0]);return}var h=search(q.value);h.forEach(function(u){var b=el('button','','res'),t=el('span');b.type='button';t.append(el('b',u.name),el('small',u.code));b.append(t,el('span',nf(u.n)));b.onclick=function(){q.blur();open(u)};O.append(b)});
 if(!h.length)O.append(el('p','Not listed under that name. Try another word from the unit name.','none'))}
function start(){if(!used){used=true;q.placeholder='Unit name or code'}if(innerWidth<=820)$('.find').scrollIntoView({block:'start'})}
q.onfocus=start;q.oninput=function(){used=true;show()};$('.find form').onsubmit=function(e){e.preventDefault();var h=search(q.value);if(h[0]){q.blur();open(h[0])}else q.focus()};
demo(S[0]);if(document.activeElement===q||q.value){start();show()}else if(!calm){if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(O);play()}
})();
