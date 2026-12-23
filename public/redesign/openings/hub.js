(function(){
var DC='https://discord.gg/7yUz2rXumm',$=function(s){return document.querySelector(s)};
function sq(t){return t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'')}
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e}
function nf(n){return n?n+(n===1?' file':' files'):'none yet'}
var U=UNITS.map(function(u){return{slug:u[0],code:u[1],name:u[2],dept:u[3],year:u[4],n:u[5],stats:u[6],files:u[7],k:sq(u[1]+u[2])}});
function search(q){var s=sq(q),w=q.trim().split(/\s+/).filter(function(x){return!/^(and|of|the|for|to|in)$/i.test(x)}).map(sq).filter(Boolean);if(!w.length)return[];
 function r(u){return u.k.indexOf(s)===0||sq(u.code).indexOf(s)>=0?0:sq(u.name).indexOf(s)===0?1:2}
 return U.filter(function(u){return w.every(function(x){return u.k.indexOf(x)>=0})}).sort(function(a,b){return r(a)-r(b)||b.n-a.n}).slice(0,5)}
/* unit card */
var D=$('dialog'),B=D.firstElementChild;function shut(){D.close?D.close():D.removeAttribute('open')}
D.addEventListener('click',function(e){if(e.target===D)shut()});
function open(u){B.textContent='';B.append(el('p',u.code,'c'),el('h2',u.name));
 if(u.n){B.append(el('p',nf(u.n)+(u.stats.length?': '+u.stats.join(', '):'')));var l=el('ul');u.files.slice(0,4).forEach(function(f){l.append(el('li',f))});B.append(l)}
 else{var p=el('p',"Nobody has shared files for this unit yet. If you have some, add them. Share 10 the Hub doesn't have and Mimosa is free for the semester.");p.style.margin='14px 0 18px';B.append(p)}
 var g=el('a',u.n?'Join free on Discord':'Share files on Discord','go');g.href=DC;var s=el('small',u.n?'7 days free, no card. Then from KES 50 a semester. ':'');var a=el('a','Open the unit page');a.href='https://www.engineeringhub.site/units/'+u.slug+'/';s.append(a);
 var x=el('button','×','x');x.setAttribute('aria-label','Close');x.onclick=shut;B.append(g,s,x);D.showModal?D.showModal():D.setAttribute('open','');D.scrollTop=0}
/* search */
var q=$('#q'),l=$('#hits');function show(){l.textContent='';if(!sq(q.value))return;var h=search(q.value);
 h.forEach(function(u){var i=el('li'),b=el('button',u.code+' '+u.name);b.type='button';b.append(el('span',nf(u.n)));b.onclick=function(){pick(u)};i.append(b);l.append(i)});
 if(!h.length){var i=el('li');i.append(el('p','Not listed under that name. Try another word from the unit name, or describe the unit to Crux and it finds the match.'));l.append(i)}}
function pick(u){l.textContent='';q.blur();open(u)}
q.oninput=show;if(q.value&&document.activeElement===q)show(); /* typed before this script arrived */q.onkeydown=function(e){if(e.key==='Escape')l.textContent=''};
$('.find form').onsubmit=function(e){e.preventDefault();var h=search(q.value);if(h[0])pick(h[0]);else{show();if(!sq(q.value))q.focus()}};
document.addEventListener('click',function(e){if(!$('.find').contains(e.target))l.textContent=''});
/* browse */
var d=$('#dept'),y=$('#year'),all=false;function opts(s,k){Array.from(new Set(U.map(function(u){return u[k]}))).sort().forEach(function(v){s.append(new Option(v,v))})}opts(d,'dept');opts(y,'year');
function list(){var r=U.filter(function(u){return(!d.value||u.dept===d.value)&&(!y.value||u.year===y.value)}).sort(function(a,b){return b.n-a.n||(a.code<b.code?-1:1)}),L=$('#list');L.textContent='';
 (all?r:r.slice(0,innerWidth>820?12:8)).forEach(function(u){var i=el('li'),b=el('button','',u.n?'has':'');b.type='button';var t=el('span');t.append(el('b',u.name),el('small',u.code));b.append(el('span','','mk'),t,el('span',nf(u.n)));b.onclick=function(){open(u)};i.append(b);L.append(i)});
 $('#count').textContent=r.length+(r.length===1?' unit':' units');var m=$('.more');m.hidden=L.children.length>=r.length;m.textContent='Show all '+r.length}
d.onchange=y.onchange=function(){all=false;list()};$('.more').onclick=function(){all=true;list()};list();
/* the one moment of motion: a dark window switches on when you reach it */
var w=$('.share');if(w){if(window.IntersectionObserver){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){w.classList.add('on');o.disconnect()}},{threshold:.5});o.observe(w)}else w.classList.add('on')}
})();
