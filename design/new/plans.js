/* The plans on the real Southern Cross. Scrolling moves through them, tapping a star jumps to it, and if you do nothing they move by themselves. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var X=$('.xs');if(!X)return;
var cam=$('.cam',X),st=$$('.st',X),cs=$$('.c',X),jb=$$('.jump button:not(.pp)',X),pp=$('.pp',X),ln=$$('line',X),stage=$('.stage',X),say=$('.say',X),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,step=-1,N=6,key='';
var POS=st.map(function(e){return[+e.dataset.x,+e.dataset.y]}),MID=[.4999,.5002];
X.classList.add('live','still');
var nx=X.nextElementSibling,skip=$('.jump a',X),frozen=false;
/* The last screenful of the section is where the next one slides over it, so it doesn't count as plan travel */
function travel(r){return r.height-2*stage.clientHeight}
function shot(i){var w=stage.clientWidth,H=stage.clientHeight,ph=w<=820,W=Math.max(w,H*4/3),T=W*3/4,all=i===0||i===5||calm,s=all?(ph?.9:1.12):(ph?1.5:1.62),f=all?MID:POS[i-1],a=ph?[w*(all?.5:.42),H*(all?.35:.3)]:[w*(all?.31:.3),H*.5];if(s*W<w)s=w/W;
 var x=a[0]-s*f[0]*W,y=a[1]-s*f[1]*T;x=Math.min(0,Math.max(w-s*W,x));y=Math.min(0,ph?y:Math.max(H-s*T,y));return{W:W,T:T,s:s,x:x,y:y}}
function draw(i){var c=shot(i);cam.style.width=c.W+'px';cam.style.height=c.T+'px';cam.style.transform='translate('+c.x+'px,'+c.y+'px) scale('+c.s+')';
 st.forEach(function(e,k){e.style.transform='translate('+(c.x+c.s*POS[k][0]*c.W)+'px,'+(c.y+c.s*POS[k][1]*c.T)+'px)';e.classList.toggle('low',stage.clientWidth<=820&&c.y+c.s*POS[k][1]*c.T>stage.clientHeight*.56);e.classList.toggle('lit',i>k);e.classList.toggle('now',i===k+1)});
 ln[0].classList.toggle('dr',i>=3);ln[1].classList.toggle('dr',i>=4);X.dataset.s=i;
 cs.forEach(function(e,k){e.classList.toggle('now',k===i)});jb.forEach(function(b,k){if(k+1===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
/* The page's scroll position decides the plan. The section is held still while you scroll it, so moving the page to a plan's place looks like the plan changing. */
function go(i,smooth){var r=X.getBoundingClientRect(),y=r.top+scrollY+(i+.5)/N*travel(r),l=window.__lenis;if(l)l.scrollTo(y,smooth?{duration:.9,force:true}:{immediate:true,force:true});else scrollTo({top:y,behavior:smooth&&!calm?'smooth':'instant'})}
function held(){var r=X.getBoundingClientRect();return r.height&&r.top<=1&&nx.getBoundingClientRect().top>=stage.clientHeight-1}
jb.forEach(function(b,k){b.onclick=function(){touch();go(k+1,!held())}});
var q=0;function f(){q=0;var r=X.getBoundingClientRect();if(!r.height)return;var S=stage.clientHeight,c=nx.getBoundingClientRect().top,p=-r.top/travel(r);X.style.setProperty('--k',Math.max(0,Math.min(1,1-c/S)).toFixed(3));X.classList.toggle('gone',c<=0);if(frozen)return;var i=Math.max(0,Math.min(N-1,Math.floor(p*N))),k=stage.clientWidth+'x'+stage.clientHeight;
 if(k!==key){key=k;step=i;X.classList.add('still');draw(i);cam.offsetWidth;requestAnimationFrame(function(){X.classList.remove('still')})}else if(i!==step){step=i;draw(i);t=0}}
function s(){if(!q)q=requestAnimationFrame(f)}addEventListener('scroll',s,{passive:true});addEventListener('resize',s);addEventListener('hashchange',function(){setTimeout(s,60)});f();
/* Skip: hold the plan on screen, move to where the next section starts to rise, and let it rise. Nothing flies past. */
skip.onclick=function(e){e.preventDefault();touch();var S=stage.clientHeight,l=window.__lenis,h=document.querySelector('.hdr'),hb=h?h.getBoundingClientRect().bottom:0,hd=nx.querySelector('h2')||nx,top=nx.getBoundingClientRect().top+scrollY;
 var land=Math.round(top-Math.max(0,hb+22-(hd.getBoundingClientRect().top+scrollY-top)));
 function to(y,sm){if(l)l.scrollTo(y,sm?{duration:.85,force:true}:{immediate:true,force:true});else scrollTo({top:y,behavior:sm&&!calm?'smooth':'instant'})}
 hd.tabIndex=-1;hd.style.outline='none';
 if(held()){frozen=true;to(top-S+1,false)}
 requestAnimationFrame(function(){to(land,!calm)});
 var n=0,ly=-1,iv=setInterval(function(){var y=Math.round(scrollY);if(++n>30||(n>3&&y===ly&&Math.abs(y-land)<4)){clearInterval(iv);frozen=false;s();hd.focus({preventScroll:true})}ly=y},100)};
/* left and right: arrow keys, or a sideways swipe */
X.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d&&held()){e.preventDefault();touch();go(Math.max(0,Math.min(N-1,step+d)))}});
var x0=null,y0=0;stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',function(e){if(x0===null)return;var c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;x0=null;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.6&&held())go(Math.max(0,Math.min(N-1,step+(dx<0?1:-1))))},{passive:true});
/* by itself: 5 seconds a plan, 2.6 on the opening line. Anything you do holds it for 6 seconds. It stops at the last screen, where all four prices are. */
var t=0,hold=0,last=0,stop=calm;function touch(){hold=6;t=0}
['wheel','touchstart','touchmove','keydown','pointerdown'].forEach(function(v){addEventListener(v,function(e){if(!(e.target.closest&&e.target.closest('.pp')))touch()},{passive:true})});
if(calm)return;pp.hidden=false;
pp.onclick=function(){stop=!stop;pp.setAttribute('aria-pressed',stop);pp.setAttribute('aria-label',stop?'Play the plans':'Pause the plans');t=hold=0;if(!stop&&step===N-1)go(0)};
function tick(n){var d=Math.min(1,(n-last)/1000||0);last=n;if(near)requestAnimationFrame(tick);
 var need=step===0?2.6:5,b=jb[step-1];
 if(stop||document.hidden||step===N-1||!held()||say.matches(':hover')||say.contains(document.activeElement)){if(b)b.style.setProperty('--p',stop?0:t/need);return}
 if(hold>0){hold-=d;return}t+=d;if(b)b.style.setProperty('--p',Math.min(1,t/need));if(t>=need){t=0;if(b)b.style.setProperty('--p',0);go(step+1)}}
var near=false;new IntersectionObserver(function(e){var w=near;near=e[0].isIntersecting;if(near&&!w){last=performance.now();requestAnimationFrame(tick)}}).observe(X);
})();
