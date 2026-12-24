"""python check-code.py [0-3 ...] : compiles the page's Arduino sketches for a real Uno with PlatformIO"""
import subprocess as s,sys,pathlib,tempfile
W=pathlib.Path(tempfile.gettempdir())/'kitcode';L={1:['adafruit/Adafruit SSD1306','adafruit/Adafruit GFX Library','adafruit/DHT sensor library','adafruit/Adafruit Unified Sensor'],2:['arduino-libraries/Servo'],3:['waspinator/AccelStepper']};bad=0
for i in map(int,sys.argv[1:] or '0123'):
    d=W/str(i);(d/'src').mkdir(parents=True,exist_ok=True)
    c=s.run(['node','-e',f"process.stdout.write(require('./kit-code.js')({i},{{name:'AMINA',pwm:120,mm:200}}))"],capture_output=True,text=True,check=True).stdout
    (d/'src'/'main.ino').write_text(c+'\n',encoding='utf8')
    (d/'platformio.ini').write_text('[env:uno]\nplatform=atmelavr\nboard=uno\nframework=arduino\nbuild_flags=-Wall\nlib_deps=\n'+''.join(f'  {x}\n' for x in L.get(i,[])))
    r=s.run(['uvx','--python',sys.executable,'platformio','run','-d',str(d)],capture_output=True,text=True,encoding='utf8',errors='replace');o=r.stdout+r.stderr
    print(i,'OK' if r.returncode==0 else 'FAIL',*[l for l in o.splitlines() if 'main.ino' in l and('warning' in l or 'error' in l) or l.startswith(('RAM:','Flash:'))],sep='\n  ')
    if r.returncode:bad=1;print(o[-1800:])
sys.exit(bad)
