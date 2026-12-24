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

;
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

;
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

;
/* The Arduino sketch for whatever you just did on the stage. Every one is compiled for a real Uno by check-code.py. */
(function(g){
var S=[
function(o){return `// Blinks a name in Morse code on the Uno's own light.
// Needs: the Uno and its USB cable. No wiring.
const char NAME[] = "${o.name}";
const int UNIT = 200;  // length of one dot, in milliseconds

const char* const MORSE[26] = {
  ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
  ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
  "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."
};

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  for (int i = 0; NAME[i]; i++) {
    for (const char* m = MORSE[NAME[i] - 'A']; *m; m++) {
      digitalWrite(LED_BUILTIN, HIGH);
      delay(*m == '-' ? 3 * UNIT : UNIT);
      digitalWrite(LED_BUILTIN, LOW);
      delay(UNIT);
    }
    delay(2 * UNIT);  // gap between letters
  }
  delay(4 * UNIT);    // gap before the name starts again
}`},
function(){return `// Shows distance, temperature and humidity on the small screen.
// Libraries: Adafruit SSD1306, Adafruit GFX, DHT sensor library
// Wiring: HC-SR04 TRIG 9, ECHO 10. DHT22 data 2.
//         OLED SDA A4, SCL A5. All of them 5V and GND.
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <DHT.h>

const int TRIG = 9, ECHO = 10;
Adafruit_SSD1306 screen(128, 64, &Wire, -1);
DHT dht(2, DHT22);

float distanceCm() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 25000);
  return us * 0.0343 / 2;  // sound travels there and back
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  dht.begin();
  screen.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  screen.setTextColor(SSD1306_WHITE);
}

void loop() {
  float cm = distanceCm();
  screen.clearDisplay();
  screen.setTextSize(3);
  screen.setCursor(0, 4);
  if (cm > 0) {
    screen.print(cm, 0);
    screen.print(" cm");
  } else {
    screen.print("--");
  }
  screen.setTextSize(1);
  screen.setCursor(0, 48);
  screen.print(dht.readTemperature(), 1);
  screen.print(" C   ");
  screen.print(dht.readHumidity(), 0);
  screen.print(" %");
  screen.display();
  delay(100);
}`},
function(o){return `// Follows a line, and stops when something is in the way.
// Wiring: L298N ENA 5, IN1 2, IN2 4 (left motors)
//               ENB 6, IN3 7, IN4 8 (right motors)
//         Line sensors A0 to A4, left to right.
//         HC-SR04 TRIG 12, ECHO 11. Servo 9.
#include <Servo.h>

const int SPEED = ${o.pwm};     // 0 to 255. Faster is harder to steer.
const int TURN = 45;       // how hard it corrects
const int LINE = LOW;      // use HIGH if your sensors read the other way
const int STOP_CM = 20;

const int EYES[5] = {A0, A1, A2, A3, A4};
const int TRIG = 12, ECHO = 11;
Servo neck;
int error = 0;             // -2 is far left, 2 is far right
unsigned long lastLook = 0;
bool blocked = false;

void motor(int en, int a, int b, int power) {
  power = constrain(power, -255, 255);
  digitalWrite(a, power > 0);
  digitalWrite(b, power < 0);
  analogWrite(en, abs(power));
}

bool somethingAhead() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 6000);
  return us > 0 && us / 58 < STOP_CM;
}

void setup() {
  const int outs[] = {2, 4, 5, 6, 7, 8, TRIG};
  for (int p : outs) pinMode(p, OUTPUT);
  for (int p : EYES) pinMode(p, INPUT);
  pinMode(ECHO, INPUT);
  neck.attach(9);
  neck.write(90);          // look straight ahead
}

void loop() {
  if (millis() - lastLook > 60) {
    lastLook = millis();
    blocked = somethingAhead();
  }
  if (blocked) {
    motor(5, 2, 4, 0);
    motor(6, 7, 8, 0);
    return;
  }
  int sum = 0, seen = 0;
  for (int i = 0; i < 5; i++) {
    if (digitalRead(EYES[i]) == LINE) {
      sum += i - 2;
      seen++;
    }
  }
  if (seen) error = sum / seen;
  else error = error < 0 ? -3 : 3;  // lost: turn to the last side it saw
  motor(5, 2, 4, SPEED + error * TURN);
  motor(6, 7, 8, SPEED - error * TURN);
}`},
function(o){return `// Drives the lead screw to a position, then prints where the encoder says it is.
// Library: AccelStepper
// Wiring: motor on the CNC Shield's Y axis, no microstep jumpers.
//         Encoder A to A0, B to A1. Encoder power and GND to 5V and GND.
// Push the carriage to 0 mm by hand before you switch it on.
#include <AccelStepper.h>

const float TARGET_MM = ${o.mm};
const float MM_PER_TURN = 8;      // check this against your screw
const float STEPS_PER_TURN = 200;
const float PULSES_PER_TURN = 600;

AccelStepper motor(AccelStepper::DRIVER, 3, 6);  // Y step, Y direction
volatile long pulses = 0;
volatile byte lastA = 0;

ISR(PCINT1_vect) {                // runs each time encoder A changes
  byte a = PINC & 1;
  if (a && !lastA) pulses += (PINC & 2) ? -1 : 1;
  lastA = a;
}

void setup() {
  Serial.begin(115200);
  pinMode(8, OUTPUT);
  digitalWrite(8, LOW);           // switch the motor drivers on
  pinMode(A0, INPUT_PULLUP);
  pinMode(A1, INPUT_PULLUP);
  PCICR |= bit(PCIE1);
  PCMSK1 |= bit(PCINT8);
  motor.setMaxSpeed(1000);
  motor.setAcceleration(800);
  motor.moveTo(lround(TARGET_MM / MM_PER_TURN * STEPS_PER_TURN));
}

void loop() {
  static bool told = false;
  motor.run();
  if (!told && motor.distanceToGo() == 0) {
    noInterrupts();
    long p = pulses;
    interrupts();
    Serial.print(p * MM_PER_TURN / PULSES_PER_TURN, 1);
    Serial.println(" mm");
    told = true;
  }
}`}];
g.KITCODE=function(i,o){return S[i](o)};
if(typeof module!=='undefined')module.exports=g.KITCODE;
})(typeof window!=='undefined'?window:globalThis);

;
/* The Starter Kit stage in 3D, drawn with a small WebGL2 renderer of its own (no library to download).
   Browsers without WebGL2 get the drawn version in kit-flat.js. The rover is steered only by its five sensors. Units are centimetres. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var X=$('#kitx');if(!X)return;
var cur=2,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- the code panel works with or without 3D */
var pre=$('#kCode'),NM=['blinks your name','measures and shows it','follows the line','moves to your spot'];
function code(){var n=$('#kName').value.toUpperCase().replace(/[^A-Z]/g,'')||'HI',t=KITCODE(cur,{name:n,pwm:Math.round(60+(+$('#kSpd').value-20)*1.7),mm:$('#kPos').value});
 pre.dataset.raw=t;pre.innerHTML=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(^|\s)(\/\/[^\n]*)/g,'$1<i>$2</i>');$('#kCodeT').textContent='The code that '+NM[cur]}
$$('.kn button',X).forEach(function(b,i){b.addEventListener('click',function(){cur=i;code()})});['#kName','#kSpd','#kPos'].forEach(function(s){$(s).addEventListener('input',code)});code();
$('#kCopy').onclick=function(){var b=this,t=pre.dataset.raw,ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy the code'},1800)},no=function(){var r=document.createRange();r.selectNodeContents(pre);var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected, now copy it'};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,no):no()};
$('#kSee').onclick=function(){$('#kitcode').scrollIntoView({behavior:calm?'instant':'smooth'})};
var START=2;function flat(){X.removeAttribute('data-gl');X.dataset.ready=0;window.KITSTART=START;var s=document.createElement('script');s.src='/assets/kit-flat.v1.js';document.body.appendChild(s)}
var cv=$('#gl'),gl=/[?&]flat\b/.test(location.search)?null:cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
if(!gl){flat();return}
X.dataset.gl=1;

/* ---- matrices, column by column */
function mul(a,b){var o=new Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function T(x,y,z){return[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]}function Z(s){return[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1]}
function RX(a){var c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]}function RY(a){var c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]}function RZ(a){var c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]}
function pt(m,p){return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]}
function sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}function cr(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}function nm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
function look(e,t){var z=nm(sub(e,t)),x=nm(cr([0,1,0],z)),y=cr(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}

/* ---- shapes */
function Geo(){this.v=[];this.m=T(0,0,0)}
Geo.prototype={at:function(x,y,z,s,ry,rx,rz){this.m=mul(mul(mul(mul(T(x,y,z),RY(ry||0)),RZ(rz||0)),RX(rx||0)),Z(s||1));return this},
p:function(q,n,c){var m=this.m,w=pt(m,q),k=nm([m[0]*n[0]+m[4]*n[1]+m[8]*n[2],m[1]*n[0]+m[5]*n[1]+m[9]*n[2],m[2]*n[0]+m[6]*n[1]+m[10]*n[2]]);this.v.push(w[0],w[1],w[2],k[0],k[1],k[2],c[0],c[1],c[2])},
q:function(a,b,c,d,n,k){var t=this;[a,b,c,a,c,d].forEach(function(e){t.p(e,n,k)})},
/* a box with its edges taken off, so they catch the light */
box:function(x,y,z,w,h,d,k,b){var H=[w/2,h/2,d/2],C=[x,y,z],t=this;b=b===undefined?Math.min(w,h,d)*.12:b;
 function V(a,s){return[0,1,2].map(function(i){return C[i]+s[i]*(i===a?H[i]:H[i]-b)})}
 [0,1,2].forEach(function(a){var u=(a+1)%3,v=(a+2)%3;[-1,1].forEach(function(s){function S(i,j){var o=[0,0,0];o[a]=s;o[u]=i;o[v]=j;return o}var n=[0,0,0];n[a]=s;t.q(V(a,S(-1,-1)),V(a,S(1,-1)),V(a,S(1,1)),V(a,S(-1,1)),n,k);
  if(b)[-1,1].forEach(function(r){function E(j){var o=[0,0,0];o[a]=s;o[u]=r;o[v]=j;return o}n=[0,0,0];n[a]=s;n[u]=r;t.q(V(a,E(-1)),V(a,E(1)),V(u,E(1)),V(u,E(-1)),n,k)})})});
 if(b)[-1,1].forEach(function(i){[-1,1].forEach(function(j){[-1,1].forEach(function(l){var s=[i,j,l];[0,1,2].forEach(function(a){t.p(V(a,s),s,k)})})})});return this},
cyl:function(x,y,z,r,h,ax,k,sg,cap){sg=sg||20;var t=this,A=ax==='x'?0:ax==='y'?1:2,u=(A+1)%3,v=(A+2)%3;function P(a,s,q){var o=[x,y,z];o[A]+=s*h/2;o[u]+=Math.cos(a)*q;o[v]+=Math.sin(a)*q;return o}function N(a){var o=[0,0,0];o[u]=Math.cos(a);o[v]=Math.sin(a);return o}
 for(var i=0;i<sg;i++){var a=i/sg*6.28319,b=(i+1)/sg*6.28319;[[a,-1],[b,-1],[b,1],[a,-1],[b,1],[a,1]].forEach(function(e){t.p(P(e[0],e[1],r),N(e[0]),k)});[-1,1].forEach(function(s){var n=[0,0,0];n[A]=s;t.p(P(0,s,0),n,cap||k);t.p(P(a,s,r),n,cap||k);t.p(P(b,s,r),n,cap||k)})}return this},
ball:function(x,y,z,r,k){var t=this,n=10;function P(i,j){var a=i/n*3.14159,b=j/n*6.28319;return[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)]}for(var i=0;i<n;i++)for(var j=0;j<n;j++)[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]].forEach(function(e){var q=P(e[0],e[1]);t.p([x+q[0]*r,y+q[1]*r,z+q[2]*r],q,k)});return this},
tube:function(P,r,k,raw,sd){sd=sd||6;var t=this,L=P;if(!raw){L=[];for(var i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(var s=0;s<9;s++){var u=s/9;L.push([0,1,2].map(function(e){return .5*(2*b[e]+(c[e]-a[e])*u+(2*a[e]-5*b[e]+4*c[e]-d[e])*u*u+(3*b[e]-a[e]-3*c[e]+d[e])*u*u*u)}))}}L.push(P[P.length-1])}
 var N=null,R=[];L.forEach(function(e,i){var g=nm(sub(L[Math.min(L.length-1,i+1)],L[Math.max(0,i-1)]));if(!N)N=nm(cr(g,Math.abs(g[1])>.9?[1,0,0]:[0,1,0]));N=nm(sub(N,g.map(function(q){return q*dot(N,g)})));var M=cr(g,N),w=[];for(var j=0;j<=sd;j++){var a=j/sd*6.28319,n=[0,1,2].map(function(q){return N[q]*Math.cos(a)+M[q]*Math.sin(a)});w.push([[0,1,2].map(function(q){return e[q]+n[q]*r}),n])}R.push(w)});
 for(var i=0;i<R.length-1;i++)for(var j=0;j<sd;j++)[R[i][j],R[i+1][j],R[i+1][j+1],R[i][j],R[i+1][j+1],R[i][j+1]].forEach(function(e){t.p(e[0],e[1],k)});return this},
flat:function(x,y,z,w,d,k){return this.q([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],[0,1,0],k)}};

/* ---- the renderer: one shadow pass, one colour pass */
var SUN=nm([-.45,1,.42]);
function prog(v,f){var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(e){var s=gl.createShader(e[0]);gl.shaderSource(s,'#version 300 es\nprecision highp float;precision highp sampler2DShadow;'+e[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p:p,u:u}}
var main,dep,fb,stx,otx,SM=innerWidth<=820?1024:2048,oc=document.createElement('canvas');oc.width=256;oc.height=128;
try{
main=prog('layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;uniform mat4 uM,uV,uS;uniform float uB;out vec3 vp,vn,vc,vs;void main(){vec4 w=uM*vec4(p,1.);vp=w.xyz;vn=normalize(mat3(uM)*n);vc=c;vs=(uS*(w+vec4(vn*uB,0.))).xyz*.5+.5;gl_Position=uV*w;}',
'in vec3 vp,vn,vc,vs;uniform int uK;uniform vec3 uMat,uE,uL,uEye,uSun;uniform float uI,uA,uG,uD,uR,uW;uniform vec2 uC;uniform sampler2DShadow uT;uniform sampler2D uX;out vec4 o;'
+'float sh(){if(any(lessThan(vs,vec3(0.)))||any(greaterThan(vs,vec3(1.))))return 1.;float s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uT,vec3(vs.xy+vec2(x,y)*uR*1.3,vs.z-.0012));return s/9.;}'
+'void main(){vec3 Y=vec3(1.,.72,.12);if(uK==0){vec3 N=normalize(vn),b=pow(vc,vec3(2.2)),E=normalize(uEye-vp);float s=sh(),d=max(dot(N,uSun),0.)*s;vec3 L=uL-vp;float g=uI*max(dot(N,normalize(L)),0.)*9./(1.5+dot(L,L));vec3 c=b*(mix(vec3(.13,.21,.18),vec3(.52,.56,.57),N.y*.5+.5)*uD+d*1.25*uD+g*Y)+pow(max(dot(N,normalize(uSun+E)),0.),46.)*.3*s*uD;o=vec4(pow(c/(1.+c*.12),vec3(.4545)),1.);}'
+'else if(uK==1){vec3 c=vc.r<0.?uMat:vc;if(vc.r<0.){vec2 g=vp.xz/uG,w=fwidth(g),l=1.-smoothstep(w*.6,w*1.6,abs(fract(g-.5)-.5));float r=length(vp.xz-uC);c+=max(l.x,l.y)*.034*(1.-smoothstep(uW*.9,uW*2.6,r))*(1.-smoothstep(.15,.5,max(w.x,w.y)));c*=1.+.3*exp(-r*r/(uW*uW*.6));}c*=mix(.5,1.,sh());vec3 L=uL-vp;c+=Y*uI*1.6/(4.+dot(L,L));o=vec4(c,1.);}'
+'else if(uK==2)o=vec4(texture(uX,vc.xy).rgb,1.);else if(uK==3)o=vec4(uE*uA,uA);else{float r=length(vc.xy);float a=uA*max(0.,exp(-r*r*7.)-.001);o=vec4(uE*a,a*.15);}}');
dep=prog('layout(location=0)in vec3 p;uniform mat4 uM,uS;void main(){gl_Position=uS*uM*vec4(p,1.);}','void main(){}');
stx=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(e){gl.texParameteri(gl.TEXTURE_2D,e[0],e[1])});
fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,stx,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
otx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,otx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,oc);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(e){gl.texParameteri(gl.TEXTURE_2D,e[0],e[1])});
}catch(e){flat();return}
var dead=false,lite=false;cv.addEventListener('webglcontextlost',function(){if(!dead)giveUp()});
var M=[],parts=[],free=[];
function fill(m,g){m.n=g.v.length/9;gl.bindVertexArray(m.a);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.v),gl.STATIC_DRAW);for(var i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}gl.bindVertexArray(null)}
/* add a mesh to part i (or -1 for the mat). o: k=how it's drawn, m=its own movement */
function mesh(i,draw,o){var m={a:gl.createVertexArray(),b:gl.createBuffer(),i:i,k:0,on:true,al:1,e:[1,1,1]};for(var k in o||{})m[k]=o[k];var g=new Geo();draw(g);fill(m,g);
 if(i>=0){var p=parts[i],l=m.m?m.m():T(0,0,0);for(var j=0;j<g.v.length;j+=27){var w=pt(l,[g.v[j],g.v[j+1],g.v[j+2]]);for(var q=0;q<3;q++){p.lo[q]=Math.min(p.lo[q],w[q]);p.hi[q]=Math.max(p.hi[q],w[q])}}}M.push(m);return m}
function part(){[].slice.call(arguments).forEach(function(ex){parts.push({ex:ex,e:0,v:0,to:0,s:1,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]})})}
function wipe(){M.forEach(function(m){gl.deleteBuffer(m.b);gl.deleteVertexArray(m.a)});M=[];parts=[]}

var W=0,H=0,q=1,mat=[.05,.23,.18],cam={yaw:0,pitch:.8,hw:60,hh:40,t:[0,0,0]},goal=null,P0=1,P5=1,sx=0,sy=0,eye,Vw,VP,snap=true;
function size(){W=cv.clientWidth;H=cv.clientHeight;if(!W)return;var d=Math.min(devicePixelRatio||1,2)*q;cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
function paint(){var h=getComputedStyle(X).getPropertyValue('--mat').trim();if(/^#\w{6}$/.test(h))mat=[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})}
function camera(d){var g=goal,f=snap||calm?1:1-Math.exp(-d*(g.f||3.2)),da=g.yaw-cam.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));cam.yaw+=da*f;['pitch','hw','hh'].forEach(function(k){cam[k]+=(g[k]-cam[k])*f});for(var i=0;i<3;i++)cam.t[i]+=(g.t[i]-cam.t[i])*f;snap=false;
 var ph=innerWidth<=820,tn=.27,as=W/H,fx=ph?.95:.56,fy=ph?.9:.7;sx=ph?0:.40;sy=ph?0:.06;P5=1/tn;P0=P5/as;var D=Math.max(cam.hw*P0/fx,cam.hh*P5/fy),c=Math.cos(cam.pitch);
 eye=[cam.t[0]+Math.sin(cam.yaw)*c*D,cam.t[1]+Math.sin(cam.pitch)*D,cam.t[2]+Math.cos(cam.yaw)*c*D];Vw=look(eye,cam.t);var n=D*.12,r=D*6;VP=mul([P0,0,0,0,0,P5,0,0,-sx,-sy,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0],Vw)}
function scr(p){var m=VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15],a=pt(m,p);return[(a[0]/w*.5+.5)*W,(.5-a[1]/w*.5)*H]}
function ground(px,py,h){var x=(px/W*2-1-sx)/P0,y=(1-py/H*2-sy)/P5,v=Vw,d=[v[0]*x+v[1]*y-v[2],v[4]*x+v[5]*y-v[6],v[8]*x+v[9]*y-v[10]];if(d[1]>-.02)return null;var t=((h||0)-eye[1])/d[1];return[eye[0]+d[0]*t,eye[2]+d[2]*t]}
function draw(){var root=S.root?S.root():T(0,0,0);
 M.forEach(function(m){var w=m.m?m.m():T(0,0,0);if(m.i>=0){var p=parts[m.i];if(p.s<1){var c=[0,1,2].map(function(k){return(p.lo[k]+p.hi[k])/2});w=mul(mul(mul(T(c[0],c[1],c[2]),Z(Math.max(p.s,.001))),T(-c[0],-c[1],-c[2])),w)}w=mul(root,mul(T(p.ex[0]*p.e,p.ex[1]*p.e,p.ex[2]*p.e),w));m.hid=p.s<.02}else m.hid=false;m.w=w});
 var R=S.shade||40,c=S.mid?S.mid():[0,0,0],l=look([c[0]+SUN[0]*100,SUN[1]*100,c[2]+SUN[2]*100],c),sh=mul([1/R,0,0,0,0,1/R,0,0,0,0,-1/110,0,0,0,-100/110,1],l);
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(dep.p);gl.uniformMatrix4fv(dep.u.uS,false,sh);
 if(!lite)M.forEach(function(m){if(m.on&&!m.hid&&(m.k===0||m.k===2)&&m.n){gl.uniformMatrix4fv(dep.u.uM,false,m.w);gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,m.n)}});
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(mat[0],mat[1],mat[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 var u=main.u;gl.useProgram(main.p);gl.uniformMatrix4fv(u.uV,false,VP);gl.uniformMatrix4fv(u.uS,false,sh);gl.uniform1i(u.uT,0);gl.uniform1i(u.uX,1);gl.uniform3fv(u.uMat,mat);gl.uniform3fv(u.uEye,eye);gl.uniform3fv(u.uSun,SUN);gl.uniform1f(u.uR,1/SM);gl.uniform1f(u.uB,R/SM*2.4);gl.uniform1f(u.uG,S.grid||10);gl.uniform1f(u.uW,cam.hw);gl.uniform1f(u.uD,S.dim||1);gl.uniform2f(u.uC,cam.t[0],cam.t[2]);
 var L=S.lamp?S.lamp():null;gl.uniform3fv(u.uL,L?L[0]:[0,50,0]);gl.uniform1f(u.uI,L?L[1]:0);
 [[1],[0,2],[3,4]].forEach(function(ks,o){gl.depthMask(o===1);if(o===2){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}M.forEach(function(m){if(!m.on||m.hid||!m.n||ks.indexOf(m.k)<0||m.al<=0)return;gl.uniform1i(u.uK,m.k);gl.uniform3fv(u.uE,m.e);gl.uniform1f(u.uA,m.al);gl.uniformMatrix4fv(u.uM,false,m.w);gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,m.n)})});gl.depthMask(true)}
function mt(){mesh(-1,function(g){g.flat(0,0,0,1600,1600,[-1,0,0])},{k:1})}

/* ---- the parts themselves */
var BLK=[.09,.1,.11],SIL=[.74,.77,.79],YEL=[.96,.76,.05],TEAL=[.02,.45,.52],RED=[.78,.13,.12],GOLD=[.85,.66,.25],WHT=[.93,.94,.91],BLU=[.1,.33,.74],GRY=[.34,.37,.39],WC=[[.86,.16,.13],[.96,.76,.05],[.16,.5,.86],[.95,.5,.1],[.2,.72,.42],[.93,.93,.93]];
function uno(g){g.box(0,.1,0,6.9,.2,5.35,TEAL,.03).box(-3.1,.75,-1.35,1.7,1.1,1.25,SIL).box(-2.85,.75,1.75,1.5,1.1,.95,BLK).box(.95,.45,1.05,3.6,.45,.85,BLK).box(1.2,.62,-2.42,2.3,.85,.28,BLK,.02).box(-1.15,.62,-2.42,2,.85,.28,BLK,.02).box(2.15,.62,2.42,1.6,.85,.28,BLK,.02).box(.15,.62,2.42,2,.85,.28,BLK,.02).box(-1.2,.32,-.55,.75,.2,.75,BLK).box(-3,.4,.35,.65,.4,.55,SIL).cyl(-3,.65,.35,.16,.15,'y',RED,12).cyl(-1.75,.5,.95,.3,.6,'y',SIL,16).cyl(-1.75,.5,1.7,.3,.6,'y',SIL,16).box(.5,.215,-.5,2.1,.02,.9,[.75,.88,.88],0);for(var i=0;i<6;i++)g.cyl(2.75+(i%2)*.27,.45,-.25+(i>>1)*.27,.05,.6,'y',GOLD,6)}
function bread(g){g.box(0,.43,0,16.5,.85,5.5,WHT,.08).box(0,.855,0,16.3,.012,.3,[.7,.71,.69],0);[[-2.6,RED],[-1.75,BLU],[1.75,RED],[2.6,BLU]].forEach(function(e){g.flat(0,.868,e[0],15.6,.07,e[1])});for(var i=0;i<63;i++){for(var j=0;j<5;j++){g.flat(-7.87+i*.254,.866,-.38-j*.254,.12,.12,[.12,.13,.13]);g.flat(-7.87+i*.254,.866,.38+j*.254,.12,.12,[.12,.13,.13])}if(i%6<5&&i<60)[-2.3,-2.05,2.05,2.3].forEach(function(z){g.flat(-7.6+i*.258,.866,z,.12,.12,[.12,.13,.13])})}}
function sonar(g){g.box(0,1,0,.2,2,4.5,[.06,.35,.68],.03);[-1.3,1.3].forEach(function(z){g.cyl(.7,1.05,z,.82,1.2,'x',SIL,24,[.12,.13,.14]);g.cyl(1.31,1.05,z,.6,.04,'x',GRY,20)});g.box(.25,1.65,0,.3,.35,1,SIL);for(var i=0;i<4;i++)g.cyl(0,-.35,-.38+i*.254,.05,.9,'y',GOLD,6)}
function wires(g,L,r){L.forEach(function(w,i){g.tube(w,r,WC[(w.c||i)%6]);[w[0],w[w.length-1]].forEach(function(e){g.box(e[0],e[1],e[2],r*3.4,r*5,r*3.4,BLK)})})}

/* ---- 0 Starter: the board's own light, in Morse */
var MO=['.-','-...','-.-.','-..','.','..-.','--.','....','..','.---','-.-','.-..','--','-.','---','.--.','--.-','.-.','...','-','..-','...-','.--','-..-','-.--','--..'];
function starter(){var seq=[],k=0,left=0,U=.2,on=0,ltr=$('#ltr'),mk=$('#mk'),A=[-1.86,1.0,-5.9],led,glow;part([0,8,-1],[0,0,2],[0,7,4]);mt();
 mesh(0,function(g){g.at(-1,.25,-4.2,1.35);uno(g)});led=mesh(0,function(g){g.box(A[0],A[1]-.32,A[2],.42,.2,.26,[1,1,1],.02)},{k:3,e:[.4,.36,.2]});
 mesh(1,function(g){g.at(0,0,4.2);bread(g)});mesh(2,function(g){wires(g,[[[2.2,1.4,-.95],[2.4,4.6,.6],[3.4,3.8,2.6],[3.6,1.2,3.4]],[[1.4,1.4,-.95],[.4,4.2,.8],[-2,3.6,1.6],[-2.6,1.2,1.95]],[[.6,1.4,-7.45],[3.6,5.4,-6],[6.4,4.6,.6],[6.2,1.2,3.6]],[[-5.2,1.2,3.6],[-4.4,2.6,4.2],[-3.4,2.4,4.9],[-3,1.2,5.4]]],.13)});
 glow=mesh(0,function(g){[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(function(e){g.v.push(e[0]*3.1,e[1]*3.1,0,0,0,1,e[0],e[1],0)})},{k:4,e:[1,.78,.2],al:0,m:function(){return mul(mul(T(A[0],A[1],A[2]),RY(cam.yaw)),RX(-cam.pitch))}});
 function set(v){on=v;led.e=v?[1,.93,.6]:[.4,.36,.2];glow.al=v}
 function show(c,j){ltr.textContent=c;mk.innerHTML=MO[c.charCodeAt(0)-65].split('').map(function(m,i){return'<i class="'+(m==='-'?'da':'')+(i<=j?' on':'')+'"></i>'}).join('')}
 function load(){var n=$('#kName').value.toUpperCase().replace(/[^A-Z]/g,'')||'HI';seq=[];n.split('').forEach(function(c){MO[c.charCodeAt(0)-65].split('').forEach(function(m,j,a){seq.push([c,j,1,m==='-'?3*U:U]);seq.push([c,j,0,j===a.length-1?3*U:U])})});seq[seq.length-1][3]=7*U;k=0;left=0;show(seq[0][0],-1);hint(n.split('').map(function(c){return MO[c.charCodeAt(0)-65].replace(/\./g,'•').replace(/-/g,'–')}).join('   '))}
 return{grid:2,shade:16,dim:.8,lamp:function(){return[[A[0],A[1]+.9,A[2]],on]},view:function(){return{yaw:-.3+orb,pitch:.72,hw:10.6,hh:8.6,t:[0,.6,.3]}},wide:function(){return{yaw:-.3+orb,pitch:.5,hw:apart?20:14,hh:11.5,t:[0,4,0]}},
 start:function(){load();$('#kName').oninput=function(){load();dirty=true};if(calm)set(1)},frame:function(d){left-=d;while(left<=0){var z=seq[k];k=(k+1)%seq.length;left+=z[3];set(z[2]);show(z[0],z[1])}}}}

/* ---- 1 Sensor: how far is the hand */
function sensor(){var r=$('#kHand'),now=+r.value,ph=0,X0=-7.2,F=.43,wv=[],shown=-1,SK=[.45,.27,.17],HZ=3.4;part([-4,9,-3],[3,7,-5],[-6,8,3],[4,6,4],[0,0,2],[0,14,4]);mt();var hd;
 mesh(0,function(g){g.at(-15.5,.25,-8.5,1.25);uno(g)});
 mesh(1,function(g){g.at(4.5,0,-10.5,1,.0).box(0,6.4,0,13.4,8.6,.5,[.05,.24,.5],.05).box(0,6.4,.4,12.6,6.8,.4,BLK,.06);[[-6,2.6],[6,2.6],[-6,10.2],[6,10.2]].forEach(function(e){g.cyl(e[0],e[1],.28,.28,.06,'z',GOLD,14)});[-4.5,4.5].forEach(function(x){g.cyl(x,1.1,-.1,.22,2.2,'y',SIL,12).box(x,.12,0,1.8,.24,2.6,GRY)})});
 mesh(1,function(g){[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(function(e){g.v.push(4.5+e[0]*6,6.4+e[1]*3,-9.88,0,0,1,e[0]*.5+.5,.5-e[1]*.5,0)})},{k:2});
 mesh(2,function(g){g.at(-15.2,1.3,3.4,1.35).box(0,1.25,0,.8,2.5,1.5,[.93,.94,.95]);for(var i=0;i<4;i++)for(var j=0;j<3;j++)g.box(.41,.5+i*.5,-.45+j*.45,.03,.28,.28,GRY,0);for(i=0;i<4;i++)g.cyl(0,-.3,-.45+i*.3,.05,.7,'y',GOLD,6)});
 mesh(3,function(g){g.at(-9,1.9,HZ,1.35);sonar(g)});mesh(4,function(g){g.at(-13,0,HZ,.98);bread(g)});
 mesh(5,function(g){wires(g,[[[-12.3,1.5,-5.45],[-11.5,4.5,-3.5],[-10,3.6,.8],[-9.6,1.2,2]],[[-13.2,1.5,-5.45],[-14,4.6,-3.4],[-14.6,3.4,.6],[-14.6,1.2,2]],[[-15,1.5,-11.5],[-10,8,-14],[-4,6,-13],[-1,3,-10.9]],[[-14,1.5,-11.5],[-9,7,-13.4],[-3,4.6,-12.6],[0,2.8,-10.9]]],.15)});
 var hx=function(){return X0+now*F};hd=mesh(-1,function(g){g.box(0,5.7,0,1.7,5.8,6.4,SK,.7).cyl(.1,2.6,0,1.55,2.4,'y',SK,18).cyl(.1,.9,0,2.3,2.2,'y',WHT,22);[[-2.5,10.6,.66],[-.85,12,.7],[.85,11.8,.7],[2.5,10,.6]].forEach(function(f){g.tube([[0,7.6,f[0]],[-.05,9,f[0]*1.18],[0,f[1],f[0]*1.42]],f[2],SK,0,12).ball(0,f[1],f[0]*1.42,f[2],SK)});g.tube([[0,3.9,2.2],[-.1,5.6,4.5],[-.1,7.4,5.7]],.76,SK,0,12).ball(-.1,7.4,5.7,.76,SK)},{m:function(){return mul(mul(T(hx()+1.4,.1,HZ),Z(.72)),RY(.92))},hand:1});
 for(var i=0;i<4;i++)wv.push(mesh(-1,function(g){var L=[];for(var a=-14;a<=14;a++){var t=a/14*.62;L.push([Math.cos(t),0,Math.sin(t)])}g.tube(L,.03,WHT,1)},{k:3,e:[.96,.76,.05]}));
 function put(){wv.forEach(function(m,i){var f=(ph+i/4)%1,R=1.5+f*Math.max(1,hx()-X0-1.2);m.al=(1-f*.8);m.m=function(){return mul(T(X0-.8,3.35,HZ),Z(R))}});var n=Math.round(now);if(n!==shown){shown=n;var c=oc.getContext('2d'),f=getComputedStyle(document.body).fontFamily;c.fillStyle='#04070a';c.fillRect(0,0,256,128);c.fillStyle='#bfeaff';c.font='800 68px '+f;c.fillText(n+' cm',14,68);c.fillRect(14,84,Math.max(3,n/60*228),7);c.font='600 21px '+f;c.fillText('24.6 °C     51 %',14,118);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,otx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,oc)}}
 put();return{grid:4,shade:30,view:function(){return{yaw:.14+orb,pitch:.42,hw:22,hh:14.5,t:[-1.2,4.2,-2]}},wide:function(){return{yaw:.14+orb,pitch:.42,hw:apart?(innerWidth<=820?50:44):30,hh:20,t:[-3,8,-2]}},cm:function(){return shown},tidy:function(o){hd.on=o;wv.forEach(function(m){m.on=o})},
 start:function(){put();r.oninput=function(){dirty=true;if(paused||apart){now=+r.value;put()}}},hover:function(p){var g=ground(p[0],p[1],4);if(g&&Math.abs(g[1]-HZ)<9){var v=(g[0]-X0-1)/F;if(v>0&&v<64){r.value=v;r.oninput()}}},frame:function(d){now+=(+r.value-now)*Math.min(1,d*9);if(Math.abs(r.value-now)<.3)now=+r.value;ph=(ph+d*.8)%1;put()}}}

/* ---- 2 Rover */
var GRIP=140,BRAKE=90,trk=null,own=false,box=null,shut=true;
function rover(){var p={x:0,z:0,a:0},turn=0,vel=0,side=1,lost=0,odo=0,rk,pv,st,bx,lamps=[],stop=false,seen=0,look1=0,li=0,pg=0,lt=0,best=0,laps=0,lastLap=0,warn=0,ride=false,pen=null,dn=null,tl=$('#lap'),bl=$('#best'),shownT='';
 part([0,0,0],[-7,15,0],[8,1,0],[2,9,-8],[4,12,2],[8,17,0],[-3,22,5]);mt();
 rk=mesh(-1,function(){},{k:1});st=mesh(-1,function(){},{k:1});pv=mesh(-1,function(){},{k:1});
 bx=mesh(-1,function(g){g.box(0,5,0,13,10,13,[.72,.52,.32],.15).box(0,10.02,0,2.4,.06,13,[.88,.76,.55],0).box(0,8.6,6.52,2.4,2.8,.05,[.88,.76,.55],0).box(0,8.6,-6.52,2.4,2.8,.05,[.88,.76,.55],0)},{on:false,m:function(){return box?mul(T(box[0],0,box[1]),RY(.3)):T(0,0,0)}});
 mesh(0,function(g){var AC=[.76,.82,.82];g.box(-.5,3.6,0,24,.35,10.5,AC).box(12,3.6,0,2.4,.35,7,AC).box(-.5,7,0,24,.35,10.5,AC).box(12,7,0,2.4,.35,7,AC);[[-11,4],[-11,-4],[0,4.4],[0,-4.4],[10.4,3.6],[10.4,-3.6]].forEach(function(e){g.cyl(e[0],5.3,e[1],.3,3.4,'y',GOLD,10).cyl(e[0],7.25,e[1],.42,.2,'y',SIL,10)});[-7.4,7.4].forEach(function(x){[-1,1].forEach(function(s){g.box(x-1.4,3.35,s*4.1,6.4,1.9,1.9,YEL).cyl(x,3.35,s*5.9,.28,2,'z',WHT,8)})})});
 [-7.4,7.4].forEach(function(x){[-7,7].forEach(function(z){mesh(0,function(g){var s=z>0?1:-1;g.cyl(0,0,0,3.35,2.6,'z',[.12,.13,.14],30,[.17,.18,.19]).cyl(0,0,s*.08,2.25,2.6,'z',YEL,24).cyl(0,0,s*.2,.6,2.6,'z',WHT,12);for(var i=0;i<5;i++){var a=i*1.2566;g.cyl(Math.cos(a)*1.45,Math.sin(a)*1.45,s*.1,.42,2.6,'z',[.2,.17,.05],10)}for(i=0;i<18;i++){a=i/18*6.283;g.at(0,0,0,1,0,0,a).box(3.35,0,0,.25,.5,2.5,[.07,.08,.08],.02)}},{m:function(){return mul(T(x,3.35,z),RZ(-odo/3.35))}})})});
 mesh(1,function(g){g.at(-6.6,7.5,0,1.25);uno(g)});
 mesh(2,function(g){g.box(15.2,2.2,0,2,.25,13.6,[.07,.16,.32],.03).box(13.6,2.9,0,1.6,.3,2,SIL).box(12.9,3.2,0,.3,.9,2,SIL);for(var i=0;i<5;i++)g.box(15.3,1.8,(i-2)*2.9,.9,.6,.9,BLK);g.box(14.6,2.5,0,.5,.4,3,BLK)});
 for(var i=0;i<5;i++)(function(z){lamps.push(mesh(2,function(g){g.cyl(15.6,2.45,z,.5,.4,'y',[1,1,1],14)},{k:3,e:[.25,.3,.32]}))})((i-2)*2.9);
 mesh(3,function(g){g.box(2.2,7.6,0,4.6,.2,4.6,RED,.03).box(1.3,9,0,.5,2.6,2.4,BLK);for(var i=0;i<6;i++)g.box(.55,9,-1+i*.4,1,2.6,.14,BLK,.02);g.box(3.9,8.1,0,.9,.9,2.4,[.1,.36,.7]).box(1.6,8.1,2,1.4,.9,.8,[.1,.36,.7]).box(1.6,8.1,-2,1.4,.9,.8,[.1,.36,.7]).cyl(3,8.2,1.3,.45,1,'y',BLK,14,SIL)});
 mesh(4,function(g){g.box(9,8.4,0,2.4,2.3,1.3,BLU).box(9,8.9,0,3.3,.25,1.3,BLU).cyl(9.4,9.8,0,.5,.6,'y',BLU,14).cyl(9.4,10.2,0,.25,.4,'y',WHT,10)});
 mesh(5,function(g){g.at(.9,.5,0,1.15);sonar(g);g.at(0,0,0).box(0,.1,0,2.2,.25,2.6,WHT)},{m:function(){return mul(T(9.4,10.4,0),RY(look1))}});
 mesh(6,function(g){wires(g,[[[-5,8.7,3],[-3,11,4],[1,10.6,3.6],[3.9,8.8,.8]],[[-4.2,8.7,3],[-2,12,2.4],[2,11.6,1.4],[3.9,8.8,.2]],[[-4,8.7,-3],[0,12.6,-3.6],[6,12.4,-2.6],[9.2,11,-.6]],[[-5,8.7,-3],[0,13.4,-4.2],[6,13,-3.4],[9.2,11,-1]],[[-7,8.7,3],[-2,10.4,6.2],[9,8.6,5.4],[13.6,5.4,2.2],[14.6,2.9,.9]],[[-7,8.7,-3],[-2,10,-6.2],[9,8.4,-5.4],[13.6,5.2,-2.2],[14.6,2.9,-.9]]],.2)});
 function def(){var a=[];for(var i=0;i<=300;i++){var t=i/300*6.28319,r=1+.24*Math.cos(3*t+.5);a.push([57*r*Math.cos(t)-1,38*r*Math.sin(t)])}return even(a)}
 function even(a){var o=[a[0]],c=0;for(var i=1;i<a.length;i++){var dx=a[i][0]-a[i-1][0],dz=a[i][1]-a[i-1][1],l=Math.hypot(dx,dz);while(l&&c+1.25<=l){c+=1.25;o.push([a[i-1][0]+dx*c/l,a[i-1][1]+dz*c/l])}c-=l}return o}
 function soft(a){for(var n=0;n<3;n++){var o=[a[0]];for(var i=0;i<a.length-1;i++){var b=a[i],c=a[i+1];o.push([b[0]*.75+c[0]*.25,b[1]*.75+c[1]*.25],[b[0]*.25+c[0]*.75,b[1]*.25+c[1]*.75])}o.push(a[a.length-1]);a=o}return a}
 function rib(m,a,w,k,y){var g=new Geo(),L=null;a.forEach(function(e,i){var b=a[Math.max(0,i-1)],c=a[Math.min(a.length-1,i+1)],dx=c[0]-b[0],dz=c[1]-b[1],l=Math.hypot(dx,dz)||1,n=[-dz/l*w,dx/l*w],q=[[e[0]+n[0],y,e[1]+n[1]],[e[0]-n[0],y,e[1]-n[1]]];if(L)g.q(L[0],q[0],q[1],L[1],[0,1,0],k);L=q});fill(m,g)}
 function ink(){rib(rk,trk,1.6,[.95,.96,.95],.02);st.on=shut;if(shut){var a=trk[0],b=trk[3],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];rib(st,[[a[0]-n[0]*6,a[1]-n[1]*6],[a[0]+n[0]*6,a[1]+n[1]*6]],.7,YEL,.03)}}
 function near(x,z){var b=1e9,n=0;for(var i=0;i<trk.length;i++){var e=trk[i],d=(e[0]-x)*(e[0]-x)+(e[1]-z)*(e[1]-z);if(d<b){b=d;n=i}}return[Math.sqrt(b),n]}
 function newLap(){pg=0;lt=0}
 function home(){var a=trk[0],b=trk[Math.min(4,trk.length-1)];p={x:a[0],z:a[1],a:Math.atan2(b[1]-a[1],b[0]-a[0])};turn=0;lost=0;li=0;best=0;laps=0;lastLap=0;newLap()}
 function bset(b){box=b;bx.on=!!b;$('#kBox').textContent=b?'Take the box away':'Drop a box';hint(b?'It stops when it sees the box.':'');newLap();dirty=true}
 function mode(on){cv.classList.toggle('draw',on);$('#kDraw').setAttribute('aria-pressed',on);$('#kDraw').textContent=on?'Draw now':'Draw a line';if(on){setRide(false);if(apart)takeApart(false)}}
 function setRide(on){ride=on;$('#kRide').setAttribute('aria-pressed',on);$('#kRide').textContent=on?'Top view':'Ride along';dirty=true}
 function at(e){var g=ground(e[0],e[1]);return g&&[Math.max(-73,Math.min(73,g[0])),Math.max(-50,Math.min(50,g[1]))]}
 function clock(){var t=shut?(lt<10?lt.toFixed(1):lt.toFixed(1)):'';if(t!==shownT){shownT=t;tl.textContent=shut?t+' s':'';bl.textContent=!shut?'Join the ends of your line to time a lap':best?'Lap '+(laps+1)+'. Best '+best.toFixed(2)+' s':'Lap 1'}}
 function step(d){var c=Math.cos(p.a),s=Math.sin(p.a),n=0,sum=0;for(var i=0;i<5;i++){var l=(i-2)*2.9,h=near(p.x+15.2*c-l*s,p.z+15.2*s+l*c)[0]<2.1;lamps[i].e=h?[1,.8,.1]:[.25,.3,.32];if(h){n++;sum+=i-2}}seen=n;
  stop=false;if(box){var dx=box[0]-p.x,dz=box[1]-p.z,f=dx*c+dz*s,l1=-dx*s+dz*c;stop=f>0&&f<34&&Math.abs(l1)<12}
  var top=+$('#kSpd').value,v=top,want;if(n){if(lost>.3&&warn){warn=0;hint('')}lost=0;var er=sum/n/2;if(er)side=er>0?1:-1;want=er*4.4;v*=1-.45*Math.abs(er)}
  else{lost+=d;if(lost>.45&&lost<9&&top>60&&!warn){warn=1;hint('Too fast. It lost the line.')}if(lost<1.6){want=side*3.4;v*=.3}else{var m=near(p.x,p.z),g=trk[m[1]],da=Math.atan2(g[1]-p.z,g[0]-p.x)-p.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(m[0]<8){want=side*3;v*=.2}else{want=Math.max(-4,Math.min(4,da*4));v*=Math.abs(da)>1?.25:.9}}}
  if(stop){v=0;want=0}vel+=Math.max(-(stop?900:BRAKE)*d,Math.min(220*d,v-vel));v=vel;/* tyres only grip so hard: the faster it goes, the wider it has to turn */var most=GRIP/Math.max(v,1);want=Math.max(-most,Math.min(most,want));turn+=(want-turn)*Math.min(1,d*13);p.a+=turn*d;p.x+=v*Math.cos(p.a)*d;p.z+=v*Math.sin(p.a)*d;odo+=v*d;lt+=d;
  /* laps: it has to pass every bit of the line, so cutting a corner doesn't count */
  if(shut){var N=trk.length,bd=1e9,bi=0;for(var o=-26;o<=26;o++){var e=trk[((li+o)%N+N)%N],q=Math.hypot(e[0]-p.x,e[1]-p.z);if(q<bd){bd=q;bi=o}}if(bd<9){li=((li+bi)%N+N)%N;pg+=bi}else{li=near(p.x,p.z)[1];newLap()}if(Math.abs(pg)>=N-1){laps++;lastLap=lt;best=best?Math.min(best,lt):lt;newLap()}}}
 return{grid:10,shade:96,tidy:function(o){rk.on=o;st.on=o&&shut;bx.on=o&&!!box},root:function(){return mul(T(p.x,0,p.z),RY(-p.a))},
 view:function(){var c=Math.cos(p.a),s=Math.sin(p.a);if(!ready)return{yaw:.62,pitch:.52,hw:33,hh:24,t:[2,11,0]};if(ride)return{yaw:Math.atan2(-c,-s)+.12,pitch:.4,hw:21,hh:15,t:[p.x+c*13,5,p.z+s*13],f:4.5};return{yaw:orb*.5,pitch:.93,hw:75,hh:48,t:[0,0,1]}},
 wide:function(){return{yaw:-p.a+.62+orb,pitch:.4,hw:(innerWidth<=820?40:42),hh:25,t:[p.x,14,p.z]}},
 start:function(){if(!trk||!own){trk=def();own=false;shut=true}home();ink();bset(box);mode(false);setRide(false);hint('');clock();
  $('#kDraw').onclick=function(){mode(!cv.classList.contains('draw'))};$('#kRide').onclick=function(){mode(false);if(apart)takeApart(false);setRide(!ride)};
  $('#kBox').onclick=function(){if(box)bset(null);else{var i=near(p.x,p.z)[1]+38;bset(trk[shut?i%trk.length:Math.min(trk.length-1,i)].slice())}};$('#kSpd').oninput=function(){if(warn){warn=0;hint('')}}},
 down:function(e,m){dn=e;pen=!ride&&!apart&&(m||cv.classList.contains('draw'))?[at(e)]:null;if(pen&&!pen[0])pen=null;return!!pen},
 move:function(e){if(!pen)return;var a=at(e),l=pen[pen.length-1];if(!a||Math.hypot(a[0]-l[0],a[1]-l[1])<2)return;pen.push(a);if(pen.length>2){rk.on=st.on=false;pv.on=true;rib(pv,pen,1.6,[.95,.96,.95],.02)}dirty=true},
 up:function(e){var m=pen;pen=null;pv.on=false;rk.on=true;st.on=shut;dirty=true;if(!dn)return;var L=0;if(m)for(var i=1;i<m.length;i++)L+=Math.hypot(m[i][0]-m[i-1][0],m[i][1]-m[i-1][1]);
  if(L>30){var a=m[0],z=m[m.length-1];shut=L>70&&Math.hypot(a[0]-z[0],a[1]-z[1])<22;if(shut)m.push(a);trk=even(soft(m));own=true;ink();bset(null);mode(false);lost=9;li=near(p.x,p.z)[1];best=0;laps=0;newLap();warn=1;shownT='-';clock();hint(shut?'Your track. It goes looking for it.':'It goes looking for your line.')}
  else if(Math.hypot(e[0]-dn[0],e[1]-dn[1])<9&&!cv.classList.contains('draw')&&!ride&&!apart){var b=at(e);if(b)bset(box&&Math.hypot(b[0]-box[0],b[1]-box[1])<14?null:b)}dn=null},
 cancel:function(){pen=dn=null;pv.on=false;rk.on=true;st.on=shut;dirty=true},
 frame:function(d,t){var n=Math.max(1,Math.ceil(d/.012));for(var i=0;i<n;i++)step(d/n);look1=stop?look1*.8:Math.sin(t*3)*.45;clock()},
 info:function(){return{x:p.x,y:p.z,on:seen,stop:stop,ride:ride,laps:laps,best:best,last:lastLap,lost:lost}}}}

/* ---- 3 Motion: a screw, a nut and a counter */
function motion(){var r=$('#kPos'),p=0,v=0,mm=$('#mm'),cnt=$('#cnt'),Y=4.2,ZZ=3,px=function(){return-14+p*.1};part([-3,0,0],[4,0,0],[-3,9,-3],[-3,17,-3],[5,8,-3]);mt();
 mesh(-1,function(g){for(var i=0;i<=28;i++)g.flat(-14+i,.02,ZZ+5.6,.12,i%10?.9:1.7,WHT)},{k:1});var aim=mesh(-1,function(g){[[0,0,0],[-.75,0,1.4],[.75,0,1.4]].forEach(function(e){g.p([e[0],.03,ZZ+6.8+e[2]],[0,1,0],YEL)})},{k:1,m:function(){return T(-14+r.value*.1,0,0)}});
 mesh(0,function(g){g.at(-20.2,Y,ZZ,1.35).box(0,0,0,3.6,4.2,4.2,BLK,.35).box(-1.75,0,0,.7,4.22,4.22,SIL,.35).box(1.75,0,0,.7,4.22,4.22,SIL,.35).at(0,0,0).box(-20.2,.65,ZZ,5.4,1.3,6.2,GRY).cyl(-16.6,Y,ZZ,.95,1.5,'x',SIL,20)});
 mesh(0,function(g){g.cyl(0,0,0,.42,33,'x',SIL,14);[0,1,2,3].forEach(function(s){var L=[];for(var i=0;i<=40*11;i++){var a=i/11*6.283+s*1.571;L.push([-16+i/11*.8,Math.cos(a)*.44,Math.sin(a)*.44])}g.tube(L,.075,[.9,.92,.93],1,4)})},{m:function(){return mul(T(-.3,Y,ZZ),RX(p/8*6.28319))}});
 mesh(0,function(g){g.cyl(0,Y,ZZ,1.15,2.6,'x',GOLD,22).cyl(-1.1,Y,ZZ,1.9,.5,'x',GOLD,22).box(0,Y+1.9,ZZ,3.4,1.5,4.4,YEL).box(0,Y-1.4,ZZ,2.6,1.4,3,GRY);g.p([-.8,.9,ZZ+4.6],[0,0,1],YEL);g.p([.8,.9,ZZ+4.6],[0,0,1],YEL);g.p([0,.05,ZZ+5],[0,0,1],YEL);g.box(0,Y-1.9,ZZ+2.6,1.2,.6,3.6,YEL).box(0,1.6,ZZ+4.3,1.2,1.9,.5,YEL)},{m:function(){return T(px(),0,0)}});
 mesh(1,function(g){g.cyl(20.2,Y,ZZ,2.6,4.6,'x',GRY,30,[.5,.53,.55]).box(20.2,.8,ZZ,4,1.6,5.4,GRY).cyl(17,Y,ZZ,.95,1.7,'x',SIL,20).tube([[22.4,Y-1,ZZ],[25,1.4,ZZ-.5],[24,.3,ZZ-5],[18,.3,ZZ-8]],.24,BLK)});
 mesh(1,function(g){g.cyl(17.9,0,0,2.1,.35,'x',WHT,28);for(var i=0;i<12;i+=2){var a=i*.5236;g.box(17.7,Math.cos(a)*1.5,Math.sin(a)*1.5,.1,.5,.5,BLK,0)}},{m:function(){return mul(T(0,Y,ZZ),RX(p/8*6.28319))}});
 mesh(2,function(g){g.at(-9,.25,-9,1.35);uno(g)});
 mesh(3,function(g){g.at(-9,1.75,-9,1.35).box(.2,.1,0,6.6,.18,5.35,RED,.03);[[-1.1,-1.1],[1.3,-1.1],[-1.1,1.1],[1.3,1.1]].forEach(function(e){g.box(e[0],.45,e[1],1.9,.5,.25,BLK,.02).box(e[0],.75,e[1],2,.14,1.5,[.4,.1,.45],.02).box(e[0]+.2,1.05,e[1],.85,.5,.85,SIL,.05).cyl(e[0]-.65,.9,e[1],.17,.12,'y',GOLD,10)});g.box(3,.5,0,.8,.7,1.4,[.1,.36,.7]).box(-2.8,.4,0,.3,.55,3.6,BLK,.02)});
 mesh(4,function(g){g.at(10,0,-9,1).box(0,2.2,0,7,4.4,4.6,BLK,.5).box(0,2.4,2.32,4.4,1.8,.03,[.8,.82,.82],0).box(-1,4.9,0,.25,1.8,.7,GOLD,.02).box(1,4.9,0,.25,1.8,.7,GOLD,.02).at(0,0,0).tube([[6.6,.6,-9],[3.5,.3,-6],[0,.3,-11],[-3.4,.5,-8],[-4.6,2.9,-9]],.26,BLK)});
 function put(){mm.textContent=p.toFixed(1)+' mm';cnt.textContent=Math.round(p/8*600).toLocaleString('en')+' encoder pulses'}
 return{grid:5,shade:34,view:function(){return{yaw:-.16+orb,pitch:.55,hw:25,hh:14,t:[.6,2.4,-.6]}},wide:function(){return{yaw:-.16+orb,pitch:.5,hw:apart?(innerWidth<=820?56:48):33,hh:20,t:[1,8,-1]}},
 start:function(){p=0;v=0;put();hint('Counted at 8 mm of travel for each turn of the screw.');r.oninput=function(){dirty=true;if(paused||apart){p=+r.value;v=0;put()}};if(calm)r.oninput()},
 frame:function(d){for(var n=Math.ceil(d/.03),i=0;i<n;i++){var h=d/n,to=+r.value,g=to-p,vm=Math.min(170,Math.sqrt(840*Math.abs(g))),w=(g>0?1:-1)*vm;v+=Math.max(-900*h,Math.min(900*h,w-v));if(Math.abs(g)<.25&&Math.abs(v)<30){p=to;v=0}else p+=v*h;p=Math.max(0,Math.min(280,p))}put()}}}

/* ---- running it */
var KT=$$('.kt'),TB=$$('.kn button',X),price=$('#kT'),what=$('#kP'),lab=$('#labs'),S=null,ready=false,paused=calm,apart=false,orb=0,timers=[],see=false,run=false,last=0,dirty=true;
var HEAD=[['Type your name.','It blinks.','This is the Starter Kit. The small light on the board flashes your name in Morse code.'],['Move your hand.','It measures.','This is the Sensor and Display Kit. It bounces sound off your hand and shows how far away it is.'],['Draw a line.','It follows.',"This is the Rover Kit. Drag on the mat to draw a track, and the robot's five sensors find it."],['Pick a spot.','It goes there.','This is the Motion and Control Kit. The motor turns the screw, and the encoder counts every turn.']];
var kes=function(n){return'KES '+n.toLocaleString('en')},kit=KT.map(function(k){return{name:$('h3',k).textContent,parts:$$('.mat li',k).map(function(l){return{n:$('span',l).textContent,p:+l.dataset.p}})}});
function hint(t){$('#kHint').textContent=t}
function wait(f,ms){timers.push(setTimeout(f,ms))}
function sum(){return kit[cur].parts.reduce(function(a,b){return a+b.p},0)}
function tags(){lab.innerHTML='<svg aria-hidden="true"></svg>'+kit[cur].parts.map(function(p){return'<div><b>'+p.n+'</b>'+kes(p.p)+'</div>'}).join('')}
/* names sit in two columns beside the kit, each with a line to its part */
function place(){var ph=innerWidth<=820,L=ph?14:W*.43,R=W-(ph?14:Math.max(24,(W-1240)/2)),top=ph?8:110,bot=H-(ph?8:128),w=ph?112:150,root=S.root?S.root():T(0,0,0),a=parts.map(function(p,i){var c=[0,1,2].map(function(k){return(p.lo[k]+p.hi[k])/2+p.ex[k]*p.e});var s=scr(pt(root,c));return{i:i,x:s[0],y:s[1]}}).sort(function(a,b){return a.x-b.x}),h=Math.floor(a.length/2),D=$$('div',lab),ln='';
 [a.slice(0,h),a.slice(h)].forEach(function(c,k){c.sort(function(a,b){return a.y-b.y});var y0=top;c.forEach(function(e){D[e.i].style.width=w+'px';e.h=D[e.i].offsetHeight+8;e.t=Math.max(e.y-22,y0);y0=e.t+e.h});for(var i=c.length-1,m=bot;i>=0;i--){c[i].t=Math.min(c[i].t,m-c[i].h);m=c[i].t}
  c.forEach(function(e){var d=D[e.i],x=k?R-w:L;d.style.cssText='width:'+w+'px;transform:translate('+x+'px,'+Math.max(0,e.t)+'px);text-align:'+(k?'right':'left');var bx=k?R-d.firstChild.offsetWidth*0-w+(ph?0:20):L+w-(ph?0:20);ln+='<path d="M'+bx+' '+(Math.max(0,e.t)+11)+'L'+e.x+' '+e.y+'"/><circle cx="'+e.x+'" cy="'+e.y+'" r="3.5"/>'})});$('svg',lab).innerHTML=ln}
function takeApart(on){if(!ready)return;apart=on;X.dataset.apart=on?1:0;if(S.tidy)S.tidy(!on);if(on&&innerWidth<=820){var r=cv.getBoundingClientRect();if(r.top<130||r.bottom>innerHeight)scrollTo({top:r.top+scrollY-150,behavior:calm?'instant':'smooth'})}$('#kAgain').textContent=on?'Put it together':'Take it apart';parts.forEach(function(p,i){wait(function(){p.to=on?1:0;dirty=true},calm?0:i*55)});if(!on)orb=0;what.textContent=on?kit[cur].parts.length+' parts, pulled apart':kit[cur].name+', '+kit[cur].parts.length+' parts';dirty=true}
function done(){ready=true;X.dataset.ready=1;price.textContent=kes(sum());what.textContent=kit[cur].name+', '+kit[cur].parts.length+' parts';S.start();dirty=true}
function build(quick){if(dead)return;timers.forEach(clearTimeout);timers=[];ready=false;apart=false;orb=0;X.dataset.ready=0;X.dataset.apart=0;$('#kAgain').textContent='Take it apart';cv.classList.remove('draw');size();if(!W)return;paint();wipe();S=null;S=[starter,sensor,rover,motion][cur]();tags();hint('');snap=true;dirty=true;
 if(quick||calm){done();return}
 var K=kit[cur].parts,t=0;price.textContent='KES 0';what.textContent='Building it';parts.forEach(function(p,i){p.e=p.to=1;p.s=0;wait(function(){p.pop=1},i*50)});
 parts.forEach(function(p,i){wait(function(){p.to=0;t+=K[i].p;price.textContent=kes(t);what.textContent=K[i].n},750+i*340)});wait(done,750+parts.length*340+350)}
function pick(i){cur=i;X.dataset.kit=i;TB.forEach(function(b,n){b.setAttribute('aria-pressed',n===i)});var h=HEAD[i];$('#kH').innerHTML=h[0]+' <br><em>'+h[1]+'</em>';$('#kL').textContent=h[2];cv.setAttribute('aria-label','The '+kit[i].name+' in 3D, building itself and then working');$$('[data-c]',X).forEach(function(c){c.hidden=+c.dataset.c!==i});KT.forEach(function(k,n){k.hidden=n!==i})}
TB.forEach(function(b,i){b.onclick=function(){if(dead)return;pick(i);build();if(innerWidth<=820)scrollTo({top:X.getBoundingClientRect().top+scrollY,behavior:calm?'instant':'smooth'})}});
$('#kAgain').onclick=function(){takeApart(!apart)};
var pb=$('#kPause');function pl(){pb.textContent=paused?'Play':'Pause';pb.setAttribute('aria-pressed',paused)}pl();pb.onclick=function(){paused=!paused;if(!paused&&apart)takeApart(false);pl()};
$('#kGet').onclick=function(){$('#kitparts').scrollIntoView({behavior:calm?'instant':'smooth'})};
if(calm)$('#kRide').hidden=true;
/* pointer: draw or tap on the mat, or drag sideways to turn the kit round */
var dr=null;function xy(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
cv.onpointerdown=function(e){if(!ready||e.button)return;var a=xy(e),d=S.down&&S.down(a,e.pointerType==='mouse');dr={x:a[0],o:orb,d:d};if(d||e.pointerType==='mouse')try{cv.setPointerCapture(e.pointerId)}catch(_){}};
cv.onpointermove=function(e){var a=xy(e);if(!dr){if(ready&&S.hover&&e.pointerType==='mouse'&&!apart)S.hover(a);return}if(dr.d){S.move(a);return}if(cur===2&&!apart)return;orb=Math.max(-2.6,Math.min(2.6,dr.o-(a[0]-dr.x)*.008));dirty=true};
cv.onpointerup=function(e){if(dr&&S.up)S.up(xy(e));dr=null};cv.onpointercancel=function(){if(dr&&S.cancel)S.cancel();dr=null};
var slow=0,cnt=0,force=/[?&]3d\b/.test(location.search);
function giveUp(){dead=true;timers.forEach(clearTimeout);window.__kit=null;cv.onpointerdown=cv.onpointermove=cv.onpointerup=null;START=cur;flat()}
function tick(n){if(dead)return;if(!see||document.hidden){run=false;return}requestAnimationFrame(tick);var raw=(n-last)/1000||0,d=Math.min(.25,Math.max(0,raw));last=n;if(!S)return;
 /* a slow phone gets fewer pixels, never a slower robot */
 if(!force&&d<.25){slow+=d;cnt++;if(cnt===40||(cnt>=10&&slow/cnt>.045)){var av=slow/cnt;slow=cnt=0;if(av>.026&&q>.5){q=Math.max(.5,q*(av>.045?.6:.8));size();dirty=true}else if(av>.034&&!lite){lite=true;dirty=true}else if(av>.075){giveUp();return}}}
 var moving=false;parts.forEach(function(p){if(p.pop&&p.s<1){p.s=Math.min(1,p.s+d*5);moving=true}var g=p.to-p.e;if(calm){if(g){p.e=p.to;moving=true}return}if(Math.abs(g)>.002||Math.abs(p.v)>.02){for(var i=0;i<4;i++){var h=Math.min(d,.05)/4;p.v+=((p.to-p.e)*170-p.v*19)*h;p.e+=p.v*h}moving=true}else{p.e=p.to;p.v=0}});
 if(ready&&!paused&&!apart&&!parts.some(function(p){return p.e>.03})){S.frame(d,n/1000);moving=true}
 goal=!ready||!apart?S.view():S.wide();if(!ready&&cur!==2)goal=S.wide();
 var dy=goal.yaw-cam.yaw,far=Math.abs(Math.sin(dy))+Math.abs(goal.pitch-cam.pitch)+Math.abs(goal.hw-cam.hw)/40+Math.hypot(goal.t[0]-cam.t[0],goal.t[1]-cam.t[1],goal.t[2]-cam.t[2])/40;
 if(!moving&&!dirty&&far<.002)return;dirty=false;camera(d);draw();if(apart)place()}
function go(){if(!run&&see&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(tick)}}
document.addEventListener('visibilitychange',go);
new IntersectionObserver(function(e){see=e[e.length-1].isIntersecting;if(see&&(!S||!W))build();go()}).observe(X);
new MutationObserver(function(){paint();dirty=true}).observe(document.documentElement,{attributes:true});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(cv.clientWidth&&(cv.clientWidth!==W||cv.clientHeight!==H)){size();dirty=true;if(!S)build()}},150)});
pick(2);window.__kit={grip:function(g,b){GRIP=g;BRAKE=b},pick:function(i,k){pick(i);build(k)},state:function(){return S&&S.info?S.info():null},cm:function(){return S.cm()},to:function(x,z){var r=cv.getBoundingClientRect(),a=scr([x,0,z]);return[a[0]+r.left,a[1]+r.top]},gl:true,q:function(){return q},giveUp:giveUp};
})();
