/* The Build menu: opens on tap, click, Enter or Space; closes on Escape, a tap elsewhere, a choice, or when focus moves on */
(function(){var w=document.querySelector('.hbuild');if(!w)return;var b=w.querySelector('button'),m=w.querySelector('.hmenu'),l=[].slice.call(m.querySelectorAll('a'));
function set(o){b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('pointerdown',function(e){if(!w.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
w.addEventListener('focusout',function(e){if(e.relatedTarget&&!w.contains(e.relatedTarget))set(false)});
l.forEach(function(a){a.addEventListener('click',function(){set(false)})});
function here(){var on=false;l.forEach(function(a){var y=location.pathname==='/'&&a.hash===location.hash;on=on||y;if(y)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')}
addEventListener('hashchange',here);here()})();
