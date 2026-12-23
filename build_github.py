#!/usr/bin/env python3
"""Build the GitHub Pages copy of 題卡對決 from the single-file index.html.
The GitHub copy moves the game script into app.js and adds a Content Security Policy,
so the page only runs its own code and only connects to its own site and the two MQTT servers.
Usage: python3 build_github.py <repo dir>   (writes index.html and app.js there; copy cards.json yourself)"""
import re, sys, pathlib
src = pathlib.Path(__file__).with_name('index.html').read_text(encoding='utf-8')
out = pathlib.Path(sys.argv[1])
m = re.search(r'<script>\n([\s\S]*)</script>', src)
assert m, 'inline script not found'
js = m.group(1)
csp = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
       "font-src https://fonts.gstatic.com; img-src 'self' data:; worker-src 'self' blob:; "
       "connect-src 'self' wss://broker.hivemq.com:8884 wss://broker.emqx.io:8084; "
       "object-src 'none'; base-uri 'none'; form-action 'none'")
html = src[:m.start()] + '<script src="app.js"></script>' + src[m.end():]
html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">\n<meta name="referrer" content="no-referrer">' % csp, 1)
assert 'Content-Security-Policy' in html
(out / 'index.html').write_text(html, encoding='utf-8')
(out / 'app.js').write_text(js, encoding='utf-8')
print('wrote', out / 'index.html', 'and app.js', len(js), 'bytes')
