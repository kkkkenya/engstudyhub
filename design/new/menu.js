/* The Build menu: opens on tap, click, Enter or Space; closes on Escape, a tap elsewhere, a choice, or when focus moves on */
(function(){var w=document.querySelector('.hbuild');if(!w)return;var b=w.querySelector('button'),m=w.querySelector('.hmenu'),l=[].slice.call(m.querySelectorAll('a'));
function set(o){b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
/* on a phone, a tap on the page that closes the menu does only that: iOS would also follow the nearest link */
var eat=false;document.addEventListener('pointerdown',function(e){eat=false;if(w.contains(e.target))return;eat=e.pointerType==='touch'&&m.classList.contains('open')&&!e.target.closest('.hdr');set(false)});
document.addEventListener('click',function(e){if(eat){eat=false;e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
w.addEventListener('focusout',function(e){if(e.relatedTarget&&!w.contains(e.relatedTarget))set(false)});
l.forEach(function(a){a.addEventListener('click',function(){set(false)})});
function here(){var on=false;l.forEach(function(a){var y=location.pathname==='/'?a.hash===location.hash:location.pathname.indexOf(a.hash.slice(1)+'/')===0;on=on||y;if(y)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')}
addEventListener('hashchange',here);here()})();
