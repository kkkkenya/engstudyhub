(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* header: light text while a dark section is under it */
var h=$('.hdr'),dk=$$('[data-dark]');
var q=0;function f(){q=0;h.classList.toggle('on-dark',dk.some(function(e){var r=e.getBoundingClientRect(),n=e.matches('.xs.live')&&e.nextElementSibling;return r.height&&r.top<40&&(n?n.getBoundingClientRect().top:r.bottom)>40}))}
function s(){if(!q)q=requestAnimationFrame(f)}addEventListener('scroll',s,{passive:true});addEventListener('resize',s);addEventListener('hashchange',function(){setTimeout(s,60)});f();
/* first week */
var bar=$('.bar');if(window.IntersectionObserver)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){bar.classList.add('in');o.disconnect()}},{threshold:.6}).observe(bar);else bar.classList.add('in');
/* budget */
var rg=$('#kes'),li=$$('.pl li');function b(){var v=+rg.value,n=0;li.forEach(function(e){var ok=+e.dataset.k<=v;e.classList.toggle('no',!ok);n+=ok});$('#kesv').textContent='KES '+v.toLocaleString('en');rg.style.setProperty('--v',(v-rg.min)/(rg.max-rg.min)*100+'%');rg.setAttribute('aria-valuetext','KES '+v);$('#can').textContent=n===li.length?'That covers all '+n+' projects.':'That covers '+n+' of '+li.length+' projects.'}rg.oninput=b;b();
$$('.pl button').forEach(function(e){e.addEventListener('click',function(){location.hash='#/projects'})});
/* the Crux picture follows light and dark */
var pic=$$('.crux picture source,.crux picture img');function shot(){var d=document.documentElement.dataset.theme==='dark';pic.forEach(function(e){['srcset','src'].forEach(function(a){var v=e.getAttribute(a);if(v)e.setAttribute(a,v.replace(/-(light|dark)-(\d)/g,d?'-dark-$2':'-light-$2'))})})}shot();new MutationObserver(shot).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
/* M-Pesa number */
$('#copy').onclick=function(){var t=this;function ok(){t.textContent='Copied';setTimeout(function(){t.textContent='Copy'},1600)}if(navigator.clipboard)navigator.clipboard.writeText('0745947704').then(ok,function(){})};
})();
