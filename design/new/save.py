import time
def save(f,s):
    """writes only when the text changed, and tries again if Windows has the file locked for a moment"""
    if f.exists() and f.read_bytes()==s.encode('utf8'):return
    for t in range(20):
        try:f.write_bytes(s.encode('utf8'));return
        except OSError:
            if t==19:raise
            time.sleep(.25)
