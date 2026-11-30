# -*- coding: utf-8 -*-
"""Test ścieżek trybu klikalnego: uruchamia serwer bez kluczy API (jak smoke.py) i przechodzi aplikację skryptem testy/sciezki.js
(Playwright). Uruchomienie: python3 testy/sciezki.py   (kod wyjścia 0 = brak cudzych danych, odpowiedzi „nie załatwię” i błędów JS)"""
import os, subprocess, sys, tempfile, time, urllib.request
from smoke import KORZEN, wolny_port

def main():
    port = wolny_port()
    env = {k: v for k, v in os.environ.items() if not k.endswith('_API_KEY')}   # bez kluczy: tryb skryptowy, nic nie trafia do płatnych API
    env.update(BEZ_ENV='1', POPRAWKI='', HOST='127.0.0.1', PORT=str(port), AGENT_LOG=os.path.join(tempfile.gettempdir(), 'mobywatel-sciezki.log'))
    srv = subprocess.Popen([sys.executable, os.path.join(KORZEN, 'serwer', 'server.py')], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try: urllib.request.urlopen('http://127.0.0.1:%d/api/health' % port, timeout=1); break
            except OSError: time.sleep(0.2)
        return subprocess.call(['node', os.path.join(KORZEN, 'testy', 'sciezki.js'), 'http://127.0.0.1:%d' % port])
    finally:
        srv.terminate(); srv.wait(5)

if __name__ == '__main__': sys.exit(main())
