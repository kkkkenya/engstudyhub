"""Local only: serves design/ and, for anything not there, public/redesign (images, units, Crux)."""
import http.server
from pathlib import Path
import sys
D = Path(__file__).resolve().parent
LIVE = 'live' in sys.argv  # python serve.py live : only what ships, on 4191
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        if LIVE: self.directory = str(D.parent / 'public' / 'redesign'); return super().translate_path(p)
        self.directory = str(D); a = super().translate_path(p)
        if Path(a).exists(): return a
        self.directory = str(D.parent / 'public' / 'redesign'); return super().translate_path(p)
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
class Server(http.server.ThreadingHTTPServer): request_queue_size = 128  # the default of 5 refused files on busy pages
if __name__ == '__main__': Server(('127.0.0.1', 4191 if LIVE else 4188), H).serve_forever()
