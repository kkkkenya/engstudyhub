const DC='https://discord.gg/7yUz2rXumm';
const sq=t=>t.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
window.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.UN=UNITS.map((u,i)=>({i,slug:u[0],code:u[1],name:u[2],dept:u[3],year:u[4],n:u[5],stats:u[6],files:u[7],k:sq(u[1]+u[2])}));
function search(q){const w=q.trim().split(/\s+/).filter(x=>!/^(and|of|the|for|to|in)$/i.test(x)).map(sq).filter(Boolean),s=sq(q);if(!w.length)return[];
 const r=u=>u.k.startsWith(s)||sq(u.code).includes(s)?0:sq(u.name).startsWith(s)?1:2;
 return UN.filter(u=>w.every(x=>u.k.includes(x))).sort((a,b)=>r(a)-r(b)||b.n-a.n).slice(0,5)}
const nf=n=>n?n+(n===1?' file':' files'):'no files yet';
function finder(el,onPick,label='Find your unit'){
 const id='q'+Math.random().toString(36).slice(2,6);
 el.innerHTML=`<label for="${id}">${label}</label><form role="search"><input id="${id}" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="EMM 302 or fluid mechanics"><button aria-label="Search"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#14110A" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="9.5" cy="9.5" r="6.5"/><path d="M14.5 14.5 20 20"/></svg></button></form><ul aria-live="polite"></ul>`;
 const q=el.querySelector('input'),l=el.querySelector('ul');
 const pick=u=>{l.textContent='';q.value=u.code;q.blur();onPick(u)};
 const show=()=>{l.textContent='';if(!sq(q.value))return;const h=search(q.value);
  h.forEach(u=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.append(u.code+' '+u.name);const s=document.createElement('span');s.textContent=nf(u.n);b.append(s);b.onclick=()=>pick(u);li.append(b);l.append(li)});
  if(!h.length){const li=document.createElement('li'),p=document.createElement('p');p.textContent='Not listed under that name. Try another word from the unit name, or describe the unit to Crux and it finds the match.';li.append(p);l.append(li)}};
 q.oninput=show;q.onkeydown=e=>{if(e.key==='Escape')l.textContent=''};
 el.querySelector('form').onsubmit=e=>{e.preventDefault();const h=search(q.value);h[0]?pick(h[0]):show();if(!sq(q.value))q.focus()};
 document.addEventListener('click',e=>{if(!el.contains(e.target))l.textContent=''});return q}
function card(el,u,onClose){el.hidden=false;el.textContent='';const add=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;el.append(e);return e};
 add('p',u.code,'c');add('h3',u.name);
 if(u.n){add('p',nf(u.n)+(u.stats.length?': '+u.stats.join(', '):''));const l=add('ul');u.files.slice(0,4).forEach(f=>{const i=document.createElement('li');i.textContent=f;l.append(i)})}
 else{const p=add('p',"Nobody has shared files for this unit yet. If you have some, add them. Share 10 the Hub doesn't have and Mimosa is free for the semester.");p.style.margin='14px 0 18px'}
 const g=add('a',u.n?'Join free on Discord':'Share files on Discord','go');g.href=DC;
 const s=add('small');s.append(u.n?'7 days free, no card. Then KES 50 a semester. ':'');const a=document.createElement('a');a.href='https://www.engineeringhub.site/units/'+u.slug+'/';a.textContent='Open the unit page';s.append(a);
 if(onClose){const x=add('button','×','x');x.setAttribute('aria-label','Close');x.onclick=()=>{el.hidden=true;onClose()}}}
function smooth(){gsap.registerPlugin(ScrollTrigger);if(reduced)return null;const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);return l}
document.addEventListener('DOMContentLoaded',()=>{const c=location.pathname.split('/').pop()[0];document.body.insertAdjacentHTML('beforeend','<nav id="sw" aria-label="Versions">'+['a','b','c'].map(x=>`<a href="${x}.html"${x===c?' aria-current="page"':''}>${x.toUpperCase()}</a>`).join('')+'</nav>')});
