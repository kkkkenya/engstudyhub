/* Membership: the cheapest plan that covers what you tick. Starter Kit: one kit at a time, laid out on the mat. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var need=$('#need'),T=[
 ['Free','KES 0','Join the Discord and this stays free.','','Join free on Discord'],
 ['Gacrux','KES 50','The cheapest plan that covers what you ticked. Your first 7 days are free.','','Start your free week'],
 ['Mimosa','KES 500','The cheapest plan that covers what you ticked. Crux downloads are unlimited.','Already on Gacrux? Pay KES 350 for the rest of your semester.','Join Mimosa'],
 ['Acrux','KES 999','The cheapest plan that covers what you ticked. Crux downloads are unlimited.','Already on Mimosa? Pay KES 499, and it lasts until your semester ends.','Join Acrux']];
function plan(){var v=$$('input:checked',need).map(function(e){return+e.value}),n=v.length?Math.max.apply(0,v):0,t=T[n];
 $('#nName').textContent=t[0];var p=$('#nPrice');p.firstChild.nodeValue=t[1]+' ';p.lastElementChild.hidden=!n;$('#nText').textContent=v.length?t[2]:'Tick what you need, and the cheapest plan that covers it shows here.';$('#nUp').textContent=t[3];$('#nGo').textContent=t[4];$('#plt').dataset.pick=n}
need.addEventListener('change',plan);plan();
$$('.addm input').forEach(function(c){var k=c.closest('.kt'),a=$('.tot a',k);function f(){var t=+c.dataset.t+(c.checked?500:0),m='KES '+t.toLocaleString('en');$('.tot b',k).textContent=m;$('.tot p span',k).textContent=c.checked?'for the parts and Mimosa':'for the parts';
 a.href='https://wa.me/254745947704?text='+encodeURIComponent('Hi, I want the '+c.dataset.n+(c.checked?' and Mimosa':'')+' ('+m+')')}c.addEventListener('change',f);f()});
$$('[data-copy]').forEach(function(b){b.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1600)},function(){})}});
})();
