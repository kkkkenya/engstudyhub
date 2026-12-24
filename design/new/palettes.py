"""Writes pal.css: the green (chosen 24 Dec 2026), light and dark. Stops if a text pair is hard to read. python palettes.py"""
from pathlib import Path
# name: ground, ground lighter, accent, accent darker, text on ground, faint text on ground, tint, wash, muted | dark: page, raised, panel, accent, accent text, muted, text
P={
'green':  ('#0C3B2E','#114C3B','#0B6B4B','#084F38','#D9E7DF','#8DB0A1','#EDF4EF','#E3F0E8','#50605A','#0A1310','#101C18','#0F1B17','#6FD3A8','#9BE3C4','#9DB0A8','#E8F0EC'),
}
def L(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];c=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c];return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):a,b=sorted((L(a),L(b)));return(b+.05)/(a+.05)
T='#F2C200';out=['/* made by palettes.py, do not edit by hand */'];low=99
for n,(m,m2,a,ad,on,of,ti,wa,mu,dp,dr,dn,da,dt,dm,di) in P.items():
    for x,y in((a,'#FFFFFF'),(ad,wa),(mu,'#FFFFFF'),(mu,ti),(on,m),(on,m2),(of,m),(T,m),(da,dp),(dt,dn),(dm,dp),(dm,dr),(di,dr),('#0B1511',da)):
        c=cr(x,y);low=min(low,c);assert c>=4.5,(n,x,y,round(c,2))
    rgb=lambda h:','.join(str(int(h[i:i+2],16)) for i in(1,3,5));s='' if n=='green' else f'[data-pal={n}]'
    out.append(f':root{s}{{--mat:{m};--mat-2:{m2};--acc:{a};--acc-d:{ad};--on-acc:#fff;--on:{on};--on-low:{of};--night:{dp};--mat-rgb:{rgb(m)};--tape:{T};--paper:#FFFFFF;--paper-2:#FFFFFF;--panel:{ti};--bg-2:{ti};--blue:{a};--blue-ink:{ad};--blue-wash:{wa};--muted:{mu};--ink:#0B1511;--h-bg:#FFFFFF;--h-fg:#0B1511;--h-track:rgba({rgb(m)},.06)}}')
    out.append(f':root{s}[data-theme=dark]{{--paper:{dp};--paper-2:{dr};--panel:{dn};--bg-2:{dn};--blue:{da};--blue-ink:{dt};--blue-wash:rgba({rgb(da)},.13);--muted:{dm};--ink:{di};--h-bg:{dp};--h-fg:{di};--h-track:rgba(255,255,255,.06);--acc:{da};--acc-d:{dt};--on-acc:#0B1511}}')
(Path(__file__).parent/'pal.css').write_text('\n'.join(out)+'\n','utf8');print(len(P),'colour options, lowest contrast',round(low,2))
