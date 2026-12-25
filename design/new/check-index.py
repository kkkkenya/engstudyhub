"""python new/check-index.py : what Google may list. Unit pages without files are noindex and out of the sitemap, everything else is in it, and no project page has an empty papers list"""
import re
from pathlib import Path
P=Path(__file__).resolve().parents[2]/'public/redesign';S='https://www.engineeringhub.site'
sm=re.findall('<loc>(.*?)</loc>',(P/'sitemap.xml').read_text('utf8'));assert len(sm)==len(set(sm)),'repeats in the sitemap'
n=[0,0]
for f in P.rglob('index.html'):
    s=f.read_text('utf8');u=S+'/'+(f.parent.relative_to(P).as_posix()+'/' if f.parent!=P else '');e='class="stat">No files yet<' in s;n[e]+=1
    if u==S+'/next/':assert 'noindex' in s and u not in sm;n[0]-=1;continue  # an older page, hidden on purpose
    if 'noindex' not in s and not e and f'canonical" href="{u}"' not in s:print('no own canonical, skipped:',u);n[0]-=1;continue
    assert e==('name="robots" content="noindex' in s),('noindex',u);assert e!=(u in sm),('sitemap',u)
    assert 'Past papers and notes</h2><ul></ul>' not in s,('empty list',u)
assert n[0]==len(sm),(n,len(sm));print('ok:',n[0],'pages for Google,',n[1],'empty unit pages kept out')
