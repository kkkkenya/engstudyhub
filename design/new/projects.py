"""Puts the new project library into new.html. Run after build.py and before pages.py."""
import re
from pathlib import Path
M=Path(__file__).resolve().parent;f=M.parent/'new.html';s=f.read_text('utf8')
def cut(s,a,b,new):
    assert s.count(a)==1,(a,s.count(a));i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
btn=lambda k,vs:''.join(f'<button type="button" data-set="{k}" value="{v}" aria-pressed="false">{v}</button>' for v in vs)
PAGE=f'''<!-- ==================== PAGE: PROJECTS ==================== -->
<div class="page" data-page="/projects" hidden>
<section class="plib" data-dark><div class="wrap g"><h1 class="h1">Build it <em>yourself</em></h1><p class="lede">Twelve engineering projects, from KES 700 to KES 4,500. Read what each one takes for free, then pick yours.</p></div></section>
<section class="band"><div class="wrap">
<div class="pone" id="pFirst"><div class="pa"></div><div><h2 class="h2">Never built anything?</h2><p>Start with the traffic light. It's a first-year project: an Arduino, some LEDs and a push button for people crossing.</p><button type="button" class="btn btn--primary" data-pid="5">See the traffic light</button></div></div>
<div class="pfind"><div><label class="sr" for="pSearch">Search projects</label><input id="pSearch" type="search" placeholder="Search: Arduino, bridge, water" autocomplete="off" enterkeyhint="search"></div>
<div class="pmax"><label for="pMax">I can spend up to <output id="pMaxV" for="pMax"></output></label><input id="pMax" type="range" min="700" max="4500" step="100"></div></div>
<div class="pch"><span class="sr">Year</span>{btn('year',['Year 1','Year 2','Year 3'])}<span class="gap"></span>{btn('diff',['Beginner','Intermediate','Advanced'])}</div>
<div class="pcnt"><b id="pCount" aria-live="polite"></b><button type="button" id="pClear" hidden>Clear filters</button><label class="sr" for="fDisc">Field</label><select id="fDisc"></select><label class="sr" for="pSort">Order</label><select id="pSort"><option value="cheap">Cheapest first</option><option value="easy">Easiest first</option><option value="year">By year</option></select></div>
<ul class="pgrid" id="pGrid"></ul>
<div class="pnone" id="pNone" hidden><p>No project fits all of that.</p><button type="button" class="btn" id="pReset">Show all 12</button></div>
<div class="phelp"><div><h2>Can't decide?</h2><p>Tell us your year and your budget, and we'll suggest one.</p></div><a class="btn" href="https://wa.me/254745947704?text=Hi%2C%20help%20me%20pick%20a%20project.%20My%20year%20and%20budget%3A%20" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div>
</div></section></div>

<!-- One project -->
<dialog id="pd" aria-labelledby="pdTitle"><button class="pdx" type="button" data-close aria-label="Close project"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div id="pdBody"></div></dialog>

'''
s=cut(s,'<!-- ==================== PAGE: PROJECTS ==================== -->','<div class="page" data-page="/membership"',PAGE)
i=s.index('  var pState = ');j=s.rindex('/* ====',0,s.index('EVENTS',i));s=s[:i]+(M/'projects.js').read_text('utf8')+'\n  '+s[j:]
s=cut(s,'  function setupProjectsPage() {\n    fillSelect($("#fDisc"), "All disciplines"','  /* ====','')
s=s.replace('<link rel="stylesheet" href="/new/plans.css">','<link rel="stylesheet" href="/new/plans.css"><link rel="stylesheet" href="/new/projects.css">')
i=s.index('  var PROJECTS = [');j=s.index('  ];',i);s=s[:i]+s[i:j].replace(' — ',', ')+s[j:]
f.write_text(s,'utf8');print('project library in')
