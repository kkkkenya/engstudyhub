"""Puts the new Membership and Starter Kit pages into new.html. Run after projects.py and before pages.py."""
import json
from pathlib import Path
from urllib.parse import quote
M=Path(__file__).resolve().parent;f=M.parent/'new.html';s=f.read_text('utf8')
EXT='target="_blank" rel="noopener noreferrer"';DC=f'href="https://discord.gg/7yUz2rXumm" {EXT}'
wa=lambda t:f'href="https://wa.me/254745947704?text={quote(t)}" {EXT}'
faq=lambda q:'<div class="faq">'+''.join(f'<div class="faq-item" data-open="false"><button class="faq-q" aria-expanded="false">{a} <i>+</i></button><div class="faq-a">{b}</div></div>' for a,b in q)+'</div>'
TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg>'

# ---------------------------------------------------------------- Membership
PLANS=['Free','Gacrux','Mimosa','Acrux']
NEED=[(1,'Past papers, CATs and notes for my units',1),(0,'Homework help and study rooms',0),(2,'Crux most days, up to 40 AI actions a day',0),(3,'Crux all day, up to 80 AI actions a day',0),(2,'The full steps for a project, with Nairobi parts and prices',0),(2,'A squad to build with',0),(3,'The strongest models in the Crux desktop app',0)]
ROWS=[('Homework help and study rooms',1,1,1,1),('Overviews of all 12 projects',1,1,1,1),('Past papers, CATs and notes',0,1,1,1),('Crux AI actions a day','15','15','40','80'),('Full project steps, with Nairobi parts and prices',0,0,1,1),('Squad channels',0,0,1,1),('Worked solutions, hackathons and portfolio reviews',0,0,1,1),('The strongest models in the Crux desktop app',0,0,0,1)]
cell=lambda v:v if isinstance(v,str) else (TICK+'<span class="sr">Yes</span>' if v else '<i aria-hidden="true"></i><span class="sr">No</span>')
row=lambda r:f'<tr role="row"><th role="rowheader" scope="row">{r[0]}</th>'+''.join(f'<td role="cell" data-n="{PLANS[i]}">{cell(v)}</td>' for i,v in enumerate(r[1:]))+'</tr>'
SEND=[('Gacrux','50','Gacrux'),('Mimosa','500','Mimosa'),('Acrux','999','Acrux'),('Gacrux to Mimosa','350','Upgrade'),('Mimosa to Acrux','499','Acrux upgrade')]
MQ=[('Gacrux or Mimosa?',"Start on Gacrux. It opens the unit libraries, and Crux gives you 15 AI actions and 2 downloads a day. If you hit those limits, or want the project steps and the squads, pay KES 350 more for Mimosa. That comes to KES 400 for the semester."),
('Mimosa or Acrux?','Acrux is for people who use Crux all day. It has everything in Mimosa, 80 AI actions a day where Mimosa has 40, and every hosted model in the Crux desktop app.'),
('What is an AI action?','One thing Crux does with AI, like a worked solution or an answer to a follow-up.'),
('Does it renew by itself?','No. You pay once by M-Pesa. Mimosa lasts 120 days, and the bot reminds you a week before it ends. If you paid KES 800 for Mimosa before 5 November 2026, it never expires.'),
('Can I pay in parts?',"Yes. Pay KES 50 for Gacrux now and KES 350 for Mimosa when you're ready. If that's still hard this week, message us and we'll sort something out."),
('Can I get Mimosa without paying?',"Yes. Share 10 files the Hub doesn't have and you get Mimosa free until the semester ends."),
("What if it isn't for me?","Tell us within 7 days of paying. We refund you in full and close your access."),
('Which universities is it for?','Any student at a Kenyan university can join. The unit libraries are made for engineering students, at KU, JKUAT, UoN, TUK and others.')]
MEMBER=f'''<!-- ==================== PAGE: MEMBERSHIP ==================== -->
<div class="page" data-page="/membership" hidden>
<section class="plib" data-dark><div class="wrap g"><h1 class="h1">Start free. <br><em>Pay if it helps.</em></h1><div><p class="lede">Every unit library is open for your first 7 days. After that, plans start at KES 50 a semester.</p><div class="acts" style="margin-top:24px"><a class="btn btn--tape" {DC}>Join free on Discord</a></div></div></div></section>
<section class="band"><div class="wrap g need" id="need"><fieldset><legend class="h2">What do you need this semester?</legend>{''.join(f'<label><input type="checkbox" value="{l}"{" checked" if c else ""}><span class="bx">{TICK}</span><span>{t}</span></label>' for l,t,c in NEED)}</fieldset>
<div class="ans" aria-live="polite"><p class="an" id="nName">Gacrux</p><p class="ap" id="nPrice">KES 50 <small>a semester</small></p><p class="at" id="nText">The cheapest plan that covers what you ticked. Your first 7 days are free.</p><p class="at" id="nUp"></p><a class="btn btn--tape" id="nGo" {DC}>Start your free week</a></div></div></section>
<section class="band band--panel" style="border:0"><div class="wrap"><h2 class="h2">Compare every plan</h2><p class="lede cmpl">Your free week opens everything in Gacrux. The Free column is what stays open if you don't pay after it.</p>
<table class="plt" id="plt" role="table" data-pick="1"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col"><span class="sr">What you get</span></th>{''.join(f'<th role="columnheader" scope="col">{n}<small>KES {p}</small></th>' for n,p in zip(PLANS,('0','50','500','999')))}</tr></thead><tbody role="rowgroup">{''.join(map(row,ROWS))}</tbody></table><p class="small">Prices are for one semester.</p></div></section>
<section class="band"><div class="wrap"><h2 class="h2 mb">Pay by M-Pesa, <em>once a semester</em></h2><div class="g pay"><ol class="how"><li><p class="num">0745947704 <button class="btn" type="button" data-copy="0745947704" aria-live="polite">Copy</button></p><p>Join the Discord first, then send the amount for your plan. The name shows as Peter Mwangi.</p></li><li><h3>Tap "I've paid"</h3><p>It's in #plans on the Discord. Paste the code from your M-Pesa SMS and type your plan.</p></li><li><h3>Get a DM</h3><p>We check the code and open your access, usually within minutes.</p></li></ol>
<table class="send"><thead><tr><th scope="col">Plan</th><th scope="col">Send</th><th scope="col">Type</th></tr></thead><tbody>{''.join(f'<tr><th scope="row">{a}</th><td>KES {b}</td><td>{c}</td></tr>' for a,b,c in SEND)}</tbody></table></div></div></section>
<section class="band band--panel" style="border:0"><div class="wrap g fee"><figure><img src="/new/img/meetup-960.webp" srcset="/new/img/meetup-480.webp 480w, /new/img/meetup-960.webp 960w, /new/img/meetup-1440.webp 1440w" sizes="(min-width:821px) 55vw, 100vw" width="960" height="718" loading="lazy" decoding="async" alt="Hub members working at a long table during an event"></figure><div><h2 class="h2">What your fee <em>pays for</em></h2><ul class="fl"><li>More past papers, notes and project guides</li><li>Build nights, competitions and meetups</li><li>Engineers who come in to run sessions</li><li>The hosting and tools that keep the Hub open</li></ul><h3 class="h3x">When not to pay</h3><p class="txt">Keep your money if you graduate this semester, if you want a finished project handed to you, or if the free week didn't help.</p></div></div></section>
<section class="band"><div class="wrap g"><div style="grid-column:1/5"><h2 class="h2" style="margin-bottom:18px">Questions</h2><a class="btn" {wa("Hi, I have a question about the plans")}>Ask on WhatsApp</a></div><div class="fq">{faq(MQ)}</div></div></section>
</div>

'''

# ---------------------------------------------------------------- Starter Kit. Every part is drawn, so the picture shows what you get.
pins=lambda x,y,n,d=5:''.join(f'<path class="w" d="M{x+i*d} {y}v4"/>' for i in range(n))
DRAW={
'uno':'<path class="o" d="M14 14h84l8 8v44l-8 6H14z"/><path class="y" d="M6 22h20v16H6zM8 54h18v12H8z"/><path d="M46 46h42v11H46z"/><circle cx="38" cy="30" r="4"/>'+pins(48,18,10)+pins(54,65,8),
'bread':'<rect class="o" x="8" y="18" width="104" height="46" rx="4"/><path class="y" d="M14 24h92"/><path d="M14 58h92M8 41h104"/>'+pins(16,30,19)+pins(16,47,19),
'wires':'<path class="y" d="M12 62C24 8 46 8 52 40s24 30 34-22"/><path d="M22 66C38 22 58 18 66 44s22 22 34-14"/><path d="M34 70c14-26 34-30 44-14s18 10 30-6"/><path class="y" d="M12 62v8M86 18v-8"/><path d="M22 66v8M100 30v-8M34 70v6M108 50v-8"/>',
'oled':'<rect class="o" x="26" y="12" width="68" height="58" rx="4"/><path class="y" d="M32 28h56v32H32z"/><path d="M39 38h22M39 47h14M66 52l6-10 6 6 5-9"/>'+pins(50,16,4,7),
'dht':'<rect class="o" x="38" y="8" width="44" height="50" rx="4"/><path class="w" d="M45 18h30M45 26h30M45 34h30M45 42h30M45 50h30M54 14v40M66 14v40"/><path class="y" d="M46 58v14M55 58v14M65 58v14M74 58v14"/>',
'sonar':'<rect class="o" x="10" y="16" width="100" height="44" rx="4"/><circle class="y" cx="34" cy="38" r="16"/><circle class="y" cx="86" cy="38" r="16"/><circle cx="34" cy="38" r="8"/><circle cx="86" cy="38" r="8"/><path d="M49 60v12M56 60v12M64 60v12M71 60v12"/>',
'car':'<path class="o" d="M34 20h52l8 10v20l-8 10H34l-8-10V30z"/><rect class="y" x="28" y="6" width="22" height="12" rx="3"/><rect class="y" x="70" y="6" width="22" height="12" rx="3"/><rect class="y" x="28" y="62" width="22" height="12" rx="3"/><rect class="y" x="70" y="62" width="22" height="12" rx="3"/><path d="M42 34h36M42 46h36"/>',
'line':'<rect class="o" x="8" y="26" width="104" height="26" rx="4"/>'+''.join(f'<circle class="y" cx="{22+i*19}" cy="39" r="6"/>' for i in range(5))+'<path d="M46 26V14M53 26V14M60 26V14M67 26V14M74 26V14"/>',
'bridge':'<rect class="o" x="24" y="10" width="72" height="60" rx="4"/><path class="y" d="M42 16h36v20H42z"/><path d="M49 16v20M56 16v20M64 16v20M71 16v20M30 46h12v14H30zM78 46h12v14H78zM50 52h20v10H50z"/>',
'servo':'<rect class="o" x="30" y="30" width="58" height="38" rx="3"/><path d="M20 40h10M88 40h10v8H88M20 40v8h10"/><circle cx="46" cy="24" r="6"/><path class="y" d="M46 18l34-10 3 7-34 14"/>',
'step':'<rect class="o" x="8" y="18" width="44" height="44" rx="4"/><circle cx="30" cy="40" r="11"/><path class="y" d="M52 36h60v8H52z"/><path class="w" d="M58 36l4 8M66 36l4 8M74 36l4 8M82 36l4 8M90 36l4 8M98 36l4 8"/>',
'enc':'<circle class="o" cx="56" cy="40" r="28"/><circle class="y" cx="56" cy="40" r="14"/><circle cx="56" cy="40" r="4"/><path d="M84 46c12 0 8 18 22 18"/><path class="w" d="M56 16v6M56 58v6M32 40h6M74 40h6M39 23l4 4M69 53l4 4M39 57l4-4M69 27l4-4"/>',
'cnc':'<rect class="o" x="14" y="8" width="92" height="64" rx="4"/>'+''.join(f'<path class="y" d="M{x} {y}h26v20h-26z"/><circle cx="{x+13}" cy="{y+10}" r="4"/>' for x in(26,66) for y in(15,45)),
'psu':'<rect class="o" x="16" y="16" width="46" height="46" rx="6"/><path d="M28 16V6M50 16V6"/><path class="y" d="M62 42c18 0 10 26 26 26s6-34 18-34"/><path d="M104 30h10v8h-10z"/><path class="w" d="M26 32h26M26 42h18"/>'}
P=dict(uno=('Arduino Uno R3',1200),bread=('Breadboard, 830 points',200),wires=('60 jumper wires',500),oled=('0.96″ OLED display',550),dht=('DHT22 temperature and humidity sensor',600),sonar=('HC-SR04 distance sensor',200),car=('4WD robot car chassis',1800),line=('5-channel line tracking module',600),bridge=('L298N motor driver',500),servo=('SG90 micro servo',300),mm=('Jumper wire set',150),step=('NEMA 17 stepper with 300 mm lead screw',3200),enc=('Rotary encoder, 600 pulses a turn',2200),cnc=('CNC Shield V3 with 4 A4988 drivers',1100),psu=('12 V, 2 A power adapter',600))
DRAW['mm']=DRAW['wires']
KITS=[('Starter Kit','Blink your name',1900,'uno bread wires',"A board, somewhere to plug things in, and the wires. There's no soldering."),
('Sensor and Display Kit','Measure things',3250,'uno oled dht sonar bread wires','Read temperature, humidity and distance, and show them on a small screen.'),
('Rover Kit','Build a robot',4750,'car uno line bridge servo sonar mm','A four-wheel robot that follows a line and avoids walls.'),
('Motion and Control Kit','Move to the millimetre',8300,'step enc uno cnc psu','A motor turns a lead screw, and the encoder tells you where it is.')]
for n,_,t,ps,_2 in KITS:assert sum(P[k][1] for k in ps.split())==t,(n,t)
part=lambda k,i:f'<li style="--i:{i}" data-p="{P[k][1]}"><svg class="art" viewBox="0 0 120 80" fill="none" aria-hidden="true">{DRAW[k]}</svg><span>{P[k][0]}</span><b>KES {P[k][1]:,}</b></li>'
order=lambda n,t:wa(f'Hi, I want the {n} (KES {t:,})')
kit=lambda i,k:f'''<article class="kt" data-kit="{i}"><h3 class="h3x">{k[0]}</h3><p class="txt">{k[4]}</p><ul class="mat n{len(k[3].split())}">{''.join(part(p,j) for j,p in enumerate(k[3].split()))}</ul>
<label class="addm"><input type="checkbox" data-t="{k[2]}" data-n="{k[0]}"><span class="bx">{TICK}</span><span>Add Mimosa for KES 500: full steps for the 12 projects in the library, and squad channels, for a semester</span></label><div class="tot"><p aria-live="polite"><b>KES {k[2]:,}</b> <span>for the parts</span></p><a class="btn btn--primary" {order(k[0],k[2])}>Order on WhatsApp</a></div></article>'''
PARTS=[('A7672E 4G LTE module','5,500'),('NEMA 17 with 300 mm lead screw','3,200'),('Rotary encoder, 600 pulses a turn','2,200'),('4WD robot car chassis','1,800'),('NEMA 17 stepper motor','1,600'),('Mastech MAS830 multimeter','1,500'),('A2212 1400KV brushless motor','1,400'),('CNC Shield V3 with 4 A4988 drivers','1,100'),('MG946R metal gear servo','950'),('12 V DC motor','800'),('Male-to-female jumper wires','from 150'),('LEDs, resistors and capacitors','from 5')]
KQ=[('Do I need a kit to use the project library?','No. Anyone can read the project overviews, and each one says what it needs. The kits save you the trip to find the parts.'),
("Can I order parts that aren't listed?","Yes. ArduinoTech Kenya stocks boards, sensors, displays, motors, wireless modules and tools. Send us your list and we'll price it."),
('What if a part is out of stock?','We tell you before you pay and offer the closest alternative.'),
('What if a part arrives faulty?','Tell us in the same WhatsApp chat. We take it back to the supplier under their warranty and get it replaced.'),
('How much is delivery?','It depends on where you are. We agree the cost with you before you pay.')]
KIT=f'''<!-- ==================== PAGE: STARTER KIT ==================== -->
<div class="page" data-page="/starter-kit" hidden>
<section class="kitx" id="kitx" data-dark data-kit="2"><div class="wrap kx">
<div class="kh"><h1 class="h1" id="kH">Draw a line. <br><em>It follows.</em></h1><p class="lede" id="kL">This is the Rover Kit. Drag on the mat to draw a track, and the robot's five sensors find it.</p></div>
<svg class="scene" id="scene" role="img" aria-label="The Rover Kit, building itself and then following a line" fill="none"></svg>
<div class="stage"><canvas id="gl" role="img" aria-label="The Rover Kit in 3D"></canvas><div id="labs"></div>
<div class="ro r0" aria-hidden="true"><b id="ltr"></b><span id="mk"></span></div><div class="ro r2"><b id="lap"></b><span id="best"></span></div><div class="ro r3"><b id="mm"></b><span id="cnt"></span></div></div>
<div class="kc">
<div data-c="0" hidden><label for="kName">Your name</label><input id="kName" type="text" maxlength="10" value="Amina" autocomplete="off" autocapitalize="words" spellcheck="false"></div>
<div data-c="1" hidden><label for="kHand">Move the hand</label><input id="kHand" type="range" min="4" max="60" value="42"></div>
<div data-c="2"><button type="button" class="btn btn--line" id="kDraw">Draw a line</button><button type="button" class="btn btn--line" id="kBox">Drop a box</button><button type="button" class="btn btn--line g3" id="kRide" aria-pressed="false">Ride along</button><label for="kSpd" class="g3">Speed. How fast before it loses the line?</label><input class="g3" id="kSpd" type="range" min="20" max="120" value="42"></div>
<div data-c="3" hidden><label for="kPos">Send it to</label><input id="kPos" type="range" min="0" max="280" value="200"></div>
<p class="khint" id="kHint" aria-live="polite"></p></div>
<div class="kb"><p><b id="kT">KES 4,750</b><span id="kP">Rover Kit</span></p><button type="button" class="btn btn--tape" id="kGet">See the parts</button><button type="button" class="kq2" id="kAgain">Build it again</button><button type="button" class="kq2" id="kPause" aria-pressed="false">Pause</button><button type="button" class="kq2" id="kSee">Get the code</button></div>
<div class="kn" role="group" aria-label="The four kits">{''.join(f'<button type="button" aria-pressed="{str(i==2).lower()}"><b>{k[1]}</b><span>{k[0]}, KES {k[2]:,}</span></button>' for i,k in enumerate(KITS))}</div>
</div></section>
<section class="band" id="kitparts"><div class="wrap"><h2 class="h2 mb">What's in the kit</h2>{''.join(kit(i,k) for i,k in enumerate(KITS))}</div></section>
<section class="band" id="kitcode" style="padding-top:0"><div class="wrap cd"><div><h2 class="h2" id="kCodeT">The code</h2><p class="txt">This is an Arduino sketch for the real kit. It changes with what you set above. The wiring is at the top.</p><button type="button" class="btn btn--primary" id="kCopy">Copy the code</button></div><pre id="kCode" tabindex="0" aria-label="Arduino code"></pre></div></section>
<section class="band band--panel" style="border:0"><div class="wrap"><h2 class="h2 mb">How to <em>get yours</em></h2><div class="say3 even"><div><h3>Send the order</h3><p>Message us on WhatsApp. We check the stock and send you the final total before you pay, because the supplier's prices can change.</p></div><div><h3>Pay</h3><p>Pay by M-Pesa, or when you collect.</p></div><div><h3>Collect it or have it sent</h3><p>Allow a day for us to get the parts. After that it's same-day in Nairobi, or 1 to 3 days upcountry.</p></div></div><p class="small">Collect from Travis Business Center, 3rd floor, room A3, Mfangano Street, Nairobi CBD. It's the building with Quickmart Mfangano, behind Afya Centre.</p></div></section>
<section class="band"><div class="wrap g single"><div><h2 class="h2">Need just <em>one part?</em></h2><p class="lede">These are some of the parts <a href="https://arduinotech.co.ke" {EXT}>ArduinoTech Kenya</a> sells. Send us a list, or your project, and we'll price the parts.</p><a class="btn btn--primary" {wa("Hi, I want to order these parts: ")}>Send your list</a></div><ul class="ul">{''.join(f'<li><span class="nm">{a}</span><span>{"from KES "+b[5:] if b.startswith("from") else "KES "+b}</span></li>' for a,b in PARTS)}</ul></div></section>
<section class="band band--panel" style="border:0"><div class="wrap g"><div style="grid-column:1/5"><h2 class="h2" style="margin-bottom:18px">Questions</h2></div><div class="fq">{faq(KQ)}</div></div></section>
</div>

'''
def cut(a,b,new):
    global s
    assert s.count(a)==1,(a,s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
A='<!-- ==================== PAGE: MEMBERSHIP ==================== -->'
if A not in s:s=s.replace('<div class="page" data-page="/membership" hidden>',A+'<div class="page" data-page="/membership" hidden>',1)
cut(A,'<!-- ==================== PAGE: SHOWCASE',MEMBER+KIT)
x='<a class="btn btn--line" href="#/projects">Open the project library</a>';assert s.count(x)==1;s=s.replace(x,'<div class="acts">'+x+'<a class="btn btn--line" href="#/starter-kit">Play with the robot kit</a></div>')
x='Read what each one takes for free, then pick yours.</p>';assert s.count(x)==1;s=s.replace(x,x[:-4]+' Need parts? <a href="#/starter-kit" style="color:#fff">Try the starter kits</a>.</p>')
x='<link rel="stylesheet" href="/new/projects.css">';assert s.count(x)==1;s=s.replace(x,x+'<link rel="stylesheet" href="/new/join.css"><link rel="stylesheet" href="/new/kit.css">')
x='<script src="/new/home.js" defer></script>';assert s.count(x)==1;s=s.replace(x,x+'<script src="/new/join.js" defer></script><script src="/new/kit-code.js" defer></script><script src="/new/kit.js" defer></script>')
f.write_text(s,'utf8');print('membership and starter kit in')
