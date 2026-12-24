"""python fonts.py <folder of @fontsource-variable/manrope> : cuts Manrope (SIL OFL 1.1) into the three fixed weights the site uses.
Fixed weights because the variable file came out thin in WebKit."""
import shutil,sys;from pathlib import Path
from fontTools.ttLib import TTFont;from fontTools.varLib.instancer import instantiateVariableFont
src=Path(sys.argv[1]);out=Path(__file__).parent/'fonts'
for w in(400,600,800):
    f=instantiateVariableFont(TTFont(src/'files/manrope-latin-wght-normal.woff2'),{'wght':w});f['OS/2'].usWeightClass=w;f.flavor='woff2';p=out/f'manrope-{w}.v1.woff2';f.save(p);print(p.name,p.stat().st_size)
shutil.copy(src/'LICENSE',out/'manrope-LICENSE.txt')
