/* The Starter Kit stage. Each kit puts itself together part by part while the price adds up, and then you can use it.
   The rover really is steered by its five sensors: each one only knows whether it is over the line. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var X=$('#kitx');if(!X)return;
var V=$('#scene'),KT=$$('.kt'),TB=$$('.kn button',X),hint=$('#kHint'),price=$('#kT'),what=$('#kP'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var W=0,H=0,B={x:0,y:0,s:1},cur=2,S=null,ready=false,paused=calm,timers=[],see=false,run=false,last=0;
var HEAD=[['Type your name.','It blinks.','This is the Starter Kit. The small light on the board flashes your name in Morse code.'],['Move your hand.','It measures.','This is the Sensor and Display Kit. It bounces sound off your hand and shows how far away it is.'],['Draw a line.','It follows.',"This is the Rover Kit. Drag on the mat to draw a track, and the robot's five sensors find it."],['Pick a spot.','It goes there.','This is the Motion and Control Kit. The motor turns the screw, and the encoder counts every turn.']];
var kes=function(n){return'KES '+n.toLocaleString('en')};
var kit=KT.map(function(k){return{name:$('h3',k).textContent,parts:$$('.mat li',k).map(function(l){return{n:$('span',l).textContent,p:+l.dataset.p,art:$('svg',l).innerHTML}})}});
/* one part: where it sits, and how far away it waits before it's fitted */
function pc(i,body,x,y){return'<g class="pc" data-i="'+i+'" style="--x:'+x+'px;--y:'+y+'px">'+body+'</g>'}
function art(k,i,x,y,s){return'<g transform="translate('+x+' '+y+') scale('+s+')">'+kit[k].parts[i].art+'</g>'}
function box(){return'<g transform="translate('+B.x+' '+B.y+') scale('+B.s+')">'}
function size(){W=V.clientWidth;H=V.clientHeight;if(!W)return;V.setAttribute('viewBox','0 0 '+W+' '+H);var ph=innerWidth<=820,x=ph?14:W*.42,y=ph?8:130,w=W-x-(ph?14:Math.max(24,(W-1240)/2)),h=H-y-(ph?8:130);B.s=Math.min(w/640,h/440);B.x=x+(w-640*B.s)/2;B.y=y+(h-440*B.s)/2}

/* ---- 0 Starter: the board's own light, in Morse */
var MO={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
function starter(){var seq=[],k=0,left=0,U=.2,led,ltr,mk;
 function load(){var n=$('#kName').value.toUpperCase().replace(/[^A-Z]/g,'')||'HI';seq=[];n.split('').forEach(function(c){MO[c].split('').forEach(function(m,j,a){seq.push([c,j,1,m==='-'?3*U:U]);seq.push([c,j,0,j===a.length-1?3*U:U])})});seq[seq.length-1][3]=7*U;k=0;left=0;show(seq[0][0],-1);
  hint.textContent=n.split('').map(function(c){return MO[c].replace(/\./g,'•').replace(/-/g,'–')}).join('   ')}
 function show(c,j){ltr.textContent=c;var x=0,h='';MO[c].split('').forEach(function(m,i){var w=m==='-'?54:18;h+='<rect x="'+x+'" y="0" width="'+w+'" height="18" rx="9" '+(i<=j?'class="f"':'class="w" ')+'/>';x+=w+14});mk.innerHTML=h;mk.setAttribute('transform','translate('+(490-(x-14)/2)+' 172)')}
 return{html:function(){return box()+pc(0,art(0,0,0,110,2.9),-40,90)+pc(1,art(0,1,352,238,2.4),70,90)+pc(2,'<path class="y" d="M262 300C300 372 340 300 384 318"/><path d="M230 300c40 110 130 90 172 66"/><path d="M200 162c40-70 130-60 190 110"/>',0,-150)+'<g class="live off"><circle id="glow" cx="254" cy="208" r="58" fill="url(#gl)" stroke="none" opacity="0"/><circle id="led" cx="254" cy="208" r="7" class="o"/><text id="ltr" class="t" x="490" y="146" font-size="150" text-anchor="middle"></text><g id="mk"></g></g></g>'},
 start:function(){led=$('#glow',V);ltr=$('#ltr',V);mk=$('#mk',V);load();$('#kName').oninput=load;if(calm)led.setAttribute('opacity',1)},
 frame:function(d){left-=d;while(left<=0){var q=seq[k];k=(k+1)%seq.length;left+=q[3];led.setAttribute('opacity',q[2]?1:0);$('#led',V).setAttribute('class',q[2]?'f':'o');show(q[0],q[1])}}}}

/* ---- 1 Sensor: how far is the hand */
function sensor(){var r=$('#kHand'),now=34,ph=0;
 function put(){var x=196+now*6.1;$('#hand',V).setAttribute('transform','translate('+x+' 262)');$('#cm',V).textContent=Math.round(now)+' cm';$('#lvl',V).setAttribute('width',Math.max(4,now/60*226));var h='';for(var i=0;i<4;i++){var f=(ph+i/4)%1,a=26+f*Math.max(20,x-196),y=18+f*34;h+='<path class="y" opacity="'+(1-f*.75).toFixed(2)+'" d="M'+(170+a)+' '+(322-y)+'Q'+(170+a+y*.45)+' 322 '+(170+a)+' '+(322+y)+'"/>'}$('#wv',V).innerHTML=h}
 return{html:function(){return box()+pc(0,art(1,0,424,-8,1.7),60,-60)+pc(1,'<rect class="o" x="146" y="0" width="256" height="184" rx="12"/><path class="w" d="M250 9h48"/><rect x="160" y="22" width="228" height="148" rx="6" fill="#06150F" stroke="none"/>',-10,-90)+pc(2,art(1,2,-22,24,1.45),-80,-40)+pc(3,art(1,3,-14,252,1.7),-70,70)+pc(4,art(1,4,424,122,1.7),90,30)+pc(5,'<path class="y" d="M402 90c20 0 14-30 34-30"/><path d="M86 130c30 60 300 90 352 52M96 262c40-60 300-20 350-60"/>',0,140)+'<g class="live off"><text id="cm" class="t" x="176" y="104" font-size="66">34 cm</text><rect x="176" y="136" width="196" height="8" rx="4" fill="rgba(255,255,255,.2)" stroke="none"/><svg x="176" y="136" width="196" height="8"><rect id="lvl" class="f" height="8" rx="4" width="100"/></svg><g id="wv"></g><g id="hand"><path class="o" d="M10 60V20a7 7 0 0 1 14 0v-8a7 7 0 0 1 14 0v4a7 7 0 0 1 14 0v10a7 7 0 0 1 14 0v52c0 26-12 42-32 42S4 104-4 84l-10-22c-3-9 8-14 14-6z"/><path class="w" d="M24 20v34M38 18v36M52 24v30"/></g></g></g>'},
 start:function(){now=+r.value;put();r.oninput=function(){if(paused){now=+r.value;put()}};hint.textContent='';V.onpointermove=function(e){if(e.pointerType!=='mouse')return;var q=V.getBoundingClientRect(),x=((e.clientX-q.left-B.x)/B.s-230)/6.1,y=(e.clientY-q.top-B.y)/B.s;if(y>210&&x>-6&&x<72){r.value=x;if(paused)r.oninput()}}},
 frame:function(d){now+=(+r.value-now)*Math.min(1,d*9);ph=(ph+d*.8)%1;put()}}}

/* ---- 2 Rover */
var trk=null,own=false,wall=null;
function rover(){var R,P={},q={x:0,y:0,a:0},k=1,turn=0,side=1,lost=0,odo=0,tw=null,wl,sn,so,pen=null,dn=null;
 function def(){var a=[];for(var i=0;i<=240;i++){var t=i/240*Math.PI*2,r=1+.24*Math.cos(3*t+.5);a.push([B.x+B.s*(322+212*r*Math.cos(t)),B.y+B.s*(220+138*r*Math.sin(t))])}return a}
 function line(a){return'M'+a.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L')}
 function ink(){$('#trk',V).setAttribute('d',trk.length?line(trk):'')}
 function even(a){var o=[a[0]],c=0;for(var i=1;i<a.length;i++){var dx=a[i][0]-a[i-1][0],dy=a[i][1]-a[i-1][1],l=Math.hypot(dx,dy);while(l&&c+5<=l){c+=5;o.push([a[i-1][0]+dx*c/l,a[i-1][1]+dy*c/l])}c-=l}return o}
 function soft(a){for(var n=0;n<3;n++){var o=[a[0]];for(var i=0;i<a.length-1;i++){var p=a[i],z=a[i+1];o.push([p[0]*.75+z[0]*.25,p[1]*.75+z[1]*.25],[p[0]*.25+z[0]*.75,p[1]*.25+z[1]*.75])}o.push(a[a.length-1]);a=o}return a}
 function near(x,y){var b=1e9,n=0;for(var i=0;i<trk.length;i++){var d=(trk[i][0]-x)*(trk[i][0]-x)+(trk[i][1]-y)*(trk[i][1]-y);if(d<b){b=d;n=i}}return[Math.sqrt(b),n]}
 function pose(x,y,a,s){R.setAttribute('transform','translate('+x+' '+y+') rotate('+a*57.2958+') scale('+s+')')}
 function put(){pose(q.x,q.y,q.a,k)}
 function bx(){var g=$('#wall',V);g.innerHTML=wall?'<g transform="translate('+wall[0]+' '+wall[1]+') scale('+k+')"><path class="f" d="M-22-22h44v44h-44z"/><path d="M-22-22l44 44M22-22l-44 44" stroke="#0B1511"/></g>':'';$('#kBox').textContent=wall?'Take the box away':'Drop a box'}
 function mode(on){V.classList.toggle('draw',on);$('#kDraw').setAttribute('aria-pressed',on);$('#kDraw').textContent=on?'Now draw on the mat':'Draw a line'}
 function xy(e){var r=V.getBoundingClientRect();return[Math.max(16,Math.min(W-16,e.clientX-r.left)),Math.max(innerWidth<=820?16:120,Math.min(H-16,e.clientY-r.top))]}
 function tap(p){if(wall&&Math.hypot(p[0]-wall[0],p[1]-wall[1])<40)wall=null;else wall=p;bx();hint.textContent=wall?'It stops when it sees the box.':''}
 return{html:function(){k=Math.max(.6,Math.min(1.05,B.s*.92));own=own&&trk&&trk.w===W&&trk.h===H;if(!own){trk=def();trk.w=W;trk.h=H;wall=null}
  var wh=function(i,x,y){return'<rect class="o" x="'+x+'" y="'+y+'" width="28" height="14" rx="4" style="stroke:var(--tape)"/><path class="wh" d="M'+(x+3)+' '+(y+7)+'h22" stroke-width="7" stroke-linecap="butt" stroke-dasharray="2 5" opacity=".8"/>'};
  return'<path id="trk" stroke="#fff" stroke-linecap="round" style="stroke-width:'+13*k+'px" opacity="0"/><g id="wall"></g><g id="rv">'
  +pc(0,wh(0,-46,-42)+wh(1,14,-42)+wh(2,-46,28)+wh(3,14,28)+'<path class="o" d="M-54-26H42l12 12v28L42 26H-54z"/>',0,0)
  +pc(1,'<path style="fill:var(--mat)" d="M-48-17h34v34h-34z"/><path class="y" d="M-54-12h12v9h-12z"/><path class="w" d="M-38-13h20M-38 13h20"/><path d="M-32-2h14v7h-14z"/>',-92,-62)
  +pc(2,'<rect style="fill:var(--mat)" x="54" y="-29" width="11" height="58" rx="3"/>'+[0,1,2,3,4].map(function(i){return'<circle class="sn" cx="59.5" cy="'+(i-2)*11.5+'" r="3.6"/>'}).join(''),82,-58)
  +pc(3,'<path style="fill:var(--mat)" d="M-8-14h22v28H-8z"/><path class="y" d="M-3-8H9v9H-3z"/>',0,-84)
  +pc(4,'<rect style="fill:var(--mat)" x="20" y="-8" width="18" height="16" rx="2"/><circle cx="34" cy="0" r="3"/>',30,72)
  +pc(5,'<g id="so"><path style="fill:var(--mat)" d="M38-17h8v34h-8z"/><path class="y" d="M46-14h5v11h-5zM46 3h5v11h-5z"/></g>',92,40)
  +pc(6,'<path class="y" d="M-20-13c8-12 16-12 20-2"/><path d="M-18 14c10 12 24 10 26 0M14 8c10 14 26 14 42 12"/>',-78,70)+'</g>'},
 poseBuild:function(){R=$('#rv',V);pose(B.x+320*B.s,B.y+220*B.s,0,2*B.s)},
 start:function(){wl=$$('.wh',V);sn=$$('.sn',V);so=$('#so',V);ink();$('#trk',V).setAttribute('opacity',.92);bx();mode(false);
  var a=trk[20],b=trk[24]||trk[trk.length-1];q={x:a[0],y:a[1],a:Math.atan2(b[1]-a[1],b[0]-a[0])};tw=calm?null:{t:0};if(calm)put();lost=0;hint.textContent='';
  $('#kDraw').onclick=function(){mode(!V.classList.contains('draw'))};
  $('#kBox').onclick=function(){if(wall)wall=null;else{var n=near(q.x,q.y)[1],i=Math.min(trk.length-1,(n+Math.round(190*k/5))),j=own?i:(n+Math.round(190*k/5/3))%trk.length;wall=trk[own?i:j].slice()}bx();hint.textContent=wall?'It stops when it sees the box.':''};
  V.onpointerdown=function(e){if(!ready||e.button)return;dn=xy(e);dn.t=e.pointerType;pen=e.pointerType==='mouse'||V.classList.contains('draw')?[dn]:null;if(pen){try{V.setPointerCapture(e.pointerId)}catch(_){}}};
  V.onpointermove=function(e){if(!pen)return;var p=xy(e),l=pen[pen.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])<7)return;pen.push(p);if(pen.length>3)$('#trk',V).setAttribute('d',line(pen))};
  V.onpointerup=function(e){if(!dn)return;var p=xy(e),m=pen;pen=null;var len=0;if(m)for(var i=1;i<m.length;i++)len+=Math.hypot(m[i][0]-m[i-1][0],m[i][1]-m[i-1][1]);
   if(len>90){var a=m[0],z=m[m.length-1];if(len>260&&Math.hypot(a[0]-z[0],a[1]-z[1])<80)m.push(a);trk=even(soft(m));trk.w=W;trk.h=H;own=true;wall=null;bx();ink();lost=9;mode(false);hint.textContent='It lost its line, so it goes looking for yours.';setTimeout(function(){if(cur===2&&!wall)hint.textContent=''},4200)}
   else{ink();if(Math.hypot(p[0]-dn[0],p[1]-dn[1])<9&&!V.classList.contains('draw'))tap(p)}dn=null};
  V.onpointercancel=function(){pen=dn=null;ink()}},
 frame:function(d,t){
  if(tw){tw.t+=d/.8;var e=Math.min(1,tw.t),f=1-Math.pow(1-e,3),A=[B.x+320*B.s,B.y+220*B.s,0,2*B.s];pose(A[0]+(q.x-A[0])*f,A[1]+(q.y-A[1])*f,q.a*f,A[3]+(k-A[3])*f);if(e===1)tw=null;return}
  d=Math.min(d,.05);var c=Math.cos(q.a),s=Math.sin(q.a),n=0,sum=0,on=[];
  for(var i=0;i<5;i++){var l=(i-2)*11.5*k,hit=near(q.x+59.5*k*c-l*s,q.y+59.5*k*s+l*c)[0]<8*k;on[i]=hit;sn[i].style.fill=hit?'var(--tape)':'none';if(hit){n++;sum+=i-2}}
  var stop=false;if(wall){var dx=wall[0]-q.x,dy=wall[1]-q.y,f1=dx*c+dy*s,l1=-dx*s+dy*c;stop=f1>0&&f1<118*k&&Math.abs(l1)<44*k}
  var want,v=165*k;
  if(n){lost=0;var er=sum/n/2;if(er)side=er>0?1:-1;want=er*4.2;v*=1-.5*Math.abs(er)}
  else{lost+=d;if(lost<1.6){want=side*3.4;v*=.3}else{var m=near(q.x,q.y),g=trk[m[1]],da=Math.atan2(g[1]-q.y,g[0]-q.x)-q.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(m[0]<30*k){want=side*3;v*=.2}else{want=Math.max(-4,Math.min(4,da*4));v*=Math.abs(da)>1?.25:.9}}}
  if(stop){v=0;want=0}turn+=(want-turn)*Math.min(1,d*16);if(stop)turn=0;q.a+=turn*d;q.x+=v*Math.cos(q.a)*d;q.y+=v*Math.sin(q.a)*d;odo+=v*d/k;
  so.setAttribute('transform','rotate('+(stop?0:Math.sin(t*3)*24)+' 34 0)');wl.forEach(function(w){w.setAttribute('stroke-dashoffset',odo%7)});put();S.at=q;S.on=n;S.stop=stop}}}

/* ---- 3 Motion: a screw, a nut and a counter */
function motion(){var r=$('#kPos'),p=0,v=0;
 function put(){var x=126+p*1.44,tn=p/8;$('#nut',V).setAttribute('transform','translate('+x+' 0)');$('#thr',V).setAttribute('stroke-dashoffset',-(tn*12)%12);$('#spk',V).setAttribute('transform','rotate('+tn*360+' 594 236)');$('#mm',V).textContent=p.toFixed(1)+' mm';$('#cnt',V).textContent=Math.round(tn*600).toLocaleString('en')+' encoder pulses';$('#aim',V).setAttribute('transform','translate('+(126+r.value*1.44)+' 0)')}
 return{html:function(){var tk='';for(var i=0;i<=28;i++)tk+='<path class="w" d="M'+(126+i*14.4)+' 296v'+(i%10?8:16)+'"/>';return box()+pc(0,'<rect class="o" x="-2" y="182" width="108" height="108" rx="10"/><circle cx="52" cy="236" r="26"/><path class="y" d="M106 236h452"/><path class="y" id="thr" d="M112 236h440" stroke-dasharray="3 9" stroke-linecap="butt" style="stroke-width:'+20*B.s+'px;vector-effect:none"/>',-60,40)+pc(1,'<circle class="o" cx="594" cy="236" r="42"/><g id="spk"><circle class="y" cx="594" cy="236" r="26"/><path class="y" d="M594 210v52M568 236h52"/></g>',70,60)+pc(2,art(3,2,0,10,1.6),-70,-60)+pc(3,art(3,3,228,10,1.6),0,-90)+pc(4,art(3,4,448,10,1.6),80,-60)+'<g class="live off">'+tk+'<text class="s" x="126" y="336" font-size="22" text-anchor="middle">0</text><text class="s" x="270" y="336" font-size="22" text-anchor="middle">100</text><text class="s" x="414" y="336" font-size="22" text-anchor="middle">200</text><path id="aim" class="f" d="M0 200l-10-16h20z"/><g id="nut"><path class="o" d="M-20 210h40v52h-40z"/><path class="f" d="M0 296l-9-18H9z"/></g><text id="mm" class="t" x="126" y="396" font-size="64">0.0 mm</text><text id="cnt" class="s" x="126" y="432" font-size="24"></text></g></g>'},
 start:function(){p=0;v=0;put();hint.textContent='Counted at 8 mm of travel for each turn of the screw.';r.oninput=function(){if(paused){p=+r.value;v=0;put()}};if(calm)r.oninput()},
 frame:function(d){d=Math.min(d,.05);var to=+r.value,g=to-p,vm=Math.min(170,Math.sqrt(2*420*Math.abs(g))),w=(g>0?1:-1)*vm;v+=Math.max(-900*d,Math.min(900*d,w-v));if(Math.abs(g)<.25&&Math.abs(v)<30){p=to;v=0}else p+=v*d;p=Math.max(0,Math.min(280,p));put()}}}

var MAKE=[starter,sensor,rover,motion];
function wait(f,ms){timers.push(setTimeout(f,ms))}
function done(){ready=true;$$('.live',V).forEach(function(e){e.classList.remove('off')});price.textContent=kes(kit[cur].parts.reduce(function(a,b){return a+b.p},0));what.textContent=kit[cur].name+', '+kit[cur].parts.length+' parts';S.start();X.dataset.ready=1}
function build(quick){timers.forEach(clearTimeout);timers=[];ready=false;X.dataset.ready=0;V.onpointermove=V.onpointerdown=V.onpointerup=V.onpointercancel=null;V.classList.remove('draw');size();if(!W)return;
 S=MAKE[cur]();V.innerHTML='<defs><radialGradient id="gl"><stop stop-color="#fff"/><stop offset=".25" stop-color="#F2C200" stop-opacity=".9"/><stop offset="1" stop-color="#F2C200" stop-opacity="0"/></radialGradient></defs>'+S.html();if(S.poseBuild)S.poseBuild();hint.textContent='';
 if(quick||calm){done();return}
 var ps=$$('.pc',V).sort(function(a,b){return a.dataset.i-b.dataset.i}),sum=0,K=kit[cur].parts;ps.forEach(function(e){e.classList.add('set','out')});price.textContent='KES 0';what.textContent='Building it';V.getBoundingClientRect();
 ps.forEach(function(e,i){wait(function(){e.classList.remove('set','out');e.classList.add('land');sum+=K[i].p;price.textContent=kes(sum);what.textContent=K[i].n},650+i*360)});wait(done,650+ps.length*360+350)}
function pick(i){cur=i;X.dataset.kit=i;TB.forEach(function(b,n){b.setAttribute('aria-pressed',n===i)});var h=HEAD[i];$('#kH').innerHTML=h[0]+' <br><em>'+h[1]+'</em>';$('#kL').textContent=h[2];V.setAttribute('aria-label','The '+kit[i].name+', building itself and then working');$$('[data-c]',X).forEach(function(c){c.hidden=+c.dataset.c!==i});KT.forEach(function(k,n){k.hidden=n!==i})}
TB.forEach(function(b,i){b.onclick=function(){pick(i);build();if(innerWidth<=820){var y=X.getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:calm?'instant':'smooth'})}}});
$('#kAgain').onclick=function(){build()};
var pb=$('#kPause');function pl(){pb.textContent=paused?'Play':'Pause';pb.setAttribute('aria-pressed',paused)}pl();pb.onclick=function(){paused=!paused;pl()};
$('#kGet').onclick=function(){$('#kitparts').scrollIntoView({behavior:calm?'instant':'smooth'})};
function tick(n){if(!see||document.hidden){run=false;return}requestAnimationFrame(tick);var d=Math.min(.25,(n-last)/1000||0);last=n;if(ready&&!paused)S.frame(d,n/1000)}
function go(){if(!run&&see&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(tick)}}
document.addEventListener('visibilitychange',go);
new IntersectionObserver(function(e){see=e[e.length-1].isIntersecting;if(see&&(!S||!W))build();go()}).observe(X);
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(V.clientWidth&&(V.clientWidth!==W||Math.abs(V.clientHeight-H)>90))build(true)},180)});
pick(window.KITSTART===undefined?2:KITSTART);$('#kAgain').textContent='Build it again';window.__kit={pick:function(i,q){pick(i);build(q)},state:function(){return S&&S.at?{x:S.at.x,y:S.at.y,on:S.on,stop:S.stop}:null}};
})();
