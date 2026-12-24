"""python new/check2.py webkit|chromium lib|plans|crux [phone|narrow|laptop] : does each new part work, on a phone, a narrow laptop window and a laptop"""
import sys
from playwright.sync_api import sync_playwright
E, K = sys.argv[1:3]; ONLY = sys.argv[3:]
bad = []; n = 0


def ok(c, m):
    global n
    n += 1
    if not c:
        bad.append(m)


U = 'http://localhost:4188/'
with sync_playwright() as p:
    b = getattr(p, E).launch()
    for dev, o in (('phone', dict(viewport={'width': 390, 'height': 844}, has_touch=True)), ('narrow laptop', dict(viewport={'width': 850, 'height': 700})), ('laptop', dict(viewport={'width': 1440, 'height': 900}))):
        if ONLY and dev.split()[0] not in ONLY: continue
        c = b.new_context(**o); g = c.new_page(); g.set_default_timeout(9000); g.set_default_navigation_timeout(25000); er = []
        g.on('pageerror', lambda x: er.append(str(x))); g.on('response', lambda r: r.status >= 400 and er.append(r.url)); J = g.evaluate
        if K == 'lib':
            g.goto(U + 'new.html#/projects'); g.wait_for_timeout(500); N = lambda: g.locator('#pGrid .pt').count()
            ok(N() == 12, dev + ' 12 shown'); ok(J("document.querySelectorAll('#pGrid svg').length") == 12 and J("[...document.querySelectorAll('#pGrid svg')].every(s=>s.children.length>=2)"), dev + ' 12 drawings')
            k = J("[...document.querySelectorAll('#pGrid .pf b')].map(x=>+x.textContent.replace(/\\D/g,''))"); ok(k == sorted(k), dev + ' cheapest first')
            g.fill('#pSearch', 'arduino'); ok(0 < N() < 12, dev + ' search'); g.fill('#pSearch', 'zzz'); ok(N() == 0 and g.locator('#pNone').is_visible(), dev + ' empty message'); g.click('#pReset'); ok(N() == 12, dev + ' reset')
            g.click('[data-set=year][value="Year 1"]'); ok(N() == 1, dev + f' year 1 {N()}'); g.click('[data-set=year][value="Year 1"]'); ok(N() == 12, dev + ' year off')
            J("(()=>{const r=document.querySelector('#pMax');r.value=1500;r.dispatchEvent(new Event('input'))})()"); ok(N() == 4 and 'KES 1,500' in g.inner_text('#pMaxV'), dev + f' budget {N()}'); g.click('#pClear'); ok(N() == 12, dev + ' clear')
            g.select_option('#fDisc', 'Civil Engineering'); ok(N() == 1, dev + ' field'); g.select_option('#fDisc', '')
            for i in range(12):
                t = g.locator('#pGrid .pt').nth(i); t.click(); ok(g.locator('#pd').is_visible() and g.inner_text('#pdTitle') == t.locator('.pn').inner_text(), dev + f' opens {i}'); ok(J("document.querySelector('#pdBody').scrollWidth<=document.querySelector('#pdBody').clientWidth"), dev + f' sheet {i} too wide'); ok('project=' in g.url, dev + ' link'); g.keyboard.press('Escape'); g.wait_for_timeout(40); ok(not J("document.querySelector('#pd').open") and 'project=' not in g.url, dev + f' escape {i}')
            g.locator('#pGrid .pt').first.click(); a = g.inner_text('#pdTitle'); g.locator('.pd-n').click(); ok(g.inner_text('#pdTitle') != a and J("document.querySelector('#pdBody').scrollTop") == 0, dev + ' next project'); g.click('.pdx'); ok(not g.locator('#pd').is_visible(), dev + ' close button')
            g.goto('about:blank'); g.goto(U + 'new.html?project=9#/projects'); g.wait_for_timeout(500); ok('wind tunnel' in g.inner_text('#pdTitle'), dev + ' shared link')
            g.goto('about:blank'); g.goto(U + 'new.html'); g.wait_for_timeout(500); g.locator('.pl button').nth(3).click(); g.wait_for_timeout(300); ok(g.locator('#pd').is_visible() and '#/projects' in g.url, dev + ' opened from home'); g.locator('.pd-l a[href="#/membership"]').click(); g.wait_for_timeout(300); ok(not J("document.querySelector('#pd').open") and g.locator('[data-page="/membership"]').first.is_visible(), dev + ' compare plans')
        if K == 'plans':
            for page in ('new.html', 'new-crux.html'):
                t = dev + ' ' + page; g.goto(U + page); g.wait_for_timeout(600); S = lambda: int(J("document.querySelector('.xs').dataset.s"))
                J("(()=>{const r=document.querySelector('.xs').getBoundingClientRect();scrollTo({top:r.top+scrollY+20,behavior:'instant'})})()"); g.wait_for_timeout(500); ok(S() == 0, t + ' start')
                g.wait_for_timeout(3000); ok(S() == 1, t + f' moves by itself, at {S()}'); g.wait_for_timeout(5200); ok(S() == 2, t + f' moves again, at {S()}')
                g.click('.jump .pp'); q = S(); g.wait_for_timeout(5600); ok(S() == q, t + ' pause')
                g.locator('.jump button').nth(0).click(); g.wait_for_timeout(1300); ok(S() == 1, t + f' tap a star, at {S()}')
                if dev != 'phone':
                    g.mouse.move(200, 400); seen = {S()}
                    for i in range(40):
                        g.mouse.wheel(0, 110); g.wait_for_timeout(60); seen.add(S())
                    ok({2, 3, 4, 5} <= seen, t + f' mouse wheel {seen}'); g.wait_for_timeout(900); ok(J("document.querySelector('.xs').getBoundingClientRect().bottom") < o['viewport']['height'], t + ' wheel leaves the section')
        if K == 'crux':
            g.goto(U + 'new-crux.html'); g.wait_for_timeout(700); r = J("(()=>{const s=document.querySelector('#stage').parentElement.getBoundingClientRect();return[s.top+scrollY,s.height-innerHeight]})()")
            J(f"scrollTo({{top:{r[0] + r[1] * .995},behavior:'instant'}})"); g.wait_for_timeout(1800)
            ok(J("[...document.querySelectorAll('.obk li')].slice(-3).every(e=>getComputedStyle(e).opacity>.95)"), dev + ' solution shown')
            q = J("(()=>{const a=document.querySelector('.obk .pr').getBoundingClientRect(),h=document.querySelector('.hdr').getBoundingClientRect(),c=document.querySelector('#caps').getBoundingClientRect(),l=[...document.querySelectorAll('.obk .pr>ol')].pop().getBoundingClientRect();return[a.top-h.bottom,c.top-a.bottom,a.left,innerWidth-a.right,a.bottom-l.bottom]})()"); ok(min(q) >= 0, dev + f' book fits {[round(x) for x in q]}')
            J("document.querySelector('.dev').scrollIntoView({block:'center',behavior:'instant'})"); g.wait_for_timeout(1200); cur = lambda: J("[...document.querySelectorAll('.jobs button')].findIndex(b=>b.hasAttribute('aria-current'))")
            ok(cur() == 0, dev + ' first screen'); g.wait_for_timeout(6600); ok(cur() == 1, dev + f' screens move, at {cur()}')
            g.click('.sbar .pp')
            for i in range(6):
                J(f"__show.set({i},1)"); g.wait_for_timeout(3300); q = J("(()=>{const D=document.querySelector('.dev').getBoundingClientRect(),A=[...document.querySelectorAll('.lift,.ltag')].map(e=>e.getBoundingClientRect());return[Math.min(...A.map(a=>a.left)),innerWidth-Math.max(...A.map(a=>a.right)),Math.min(...A.map(a=>a.top))-D.top,D.bottom-Math.max(...A.map(a=>a.bottom)),A[1].top-A[2].bottom]})()"); ok(min(q) >= 0, dev + f' screen {i} parts fit {[round(x) for x in q]}'); ok(J("[...document.querySelectorAll('.lift,.ltag')].every(e=>getComputedStyle(e).opacity>.95)"), dev + f' screen {i} parts shown')
            q = cur(); g.click('.sbar .nx'); ok(cur() == (q + 1) % 6, dev + ' next'); g.click('.sbar .pv'); ok(cur() == q, dev + ' back')
            ok('0.10.0' in g.inner_text('#dl-facts') and '0.9.0' not in g.inner_text('body'), dev + ' version')
        ok(J('document.documentElement.scrollWidth-innerWidth') <= 0, dev + ' sideways scroll'); ok(not er, dev + f' errors {er[:3]}'); c.close()
    b.close()
print(E, K, *ONLY, n - len(bad), '/', n, 'passed'); [print('  FAIL', x) for x in bad]; sys.exit(bool(bad))
