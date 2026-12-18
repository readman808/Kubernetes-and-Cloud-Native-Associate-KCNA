#!/usr/bin/env python3
"""Bundle one pack into a single self-contained HTML file (works from file:// and offline).

usage: python3 games/tools/build.py linux-essentials [output-name.html]
"""
import json, pathlib, re, sys
games = pathlib.Path(__file__).resolve().parent.parent
pack = games / sys.argv[1]
html = (pack / 'index.html').read_text()
bank_path = pack / 'content' / 'bank.json'
bank = ''
if bank_path.exists():
    bank = json.dumps(json.loads(bank_path.read_text()), separators=(',', ':'), ensure_ascii=False).replace('</', '<\\/')

def read(rel): return (pack / rel).read_text()
def inline_script(m):
    src = m.group(1); body = read(src).replace('</script', '<\\/script')
    extra = ('\n<script>window.CONTENT.bank=' + bank + ';</script>') if src.endswith('content/pack.js') and bank else ''
    return '<script>\n' + body + '\n</script>' + extra
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>\n' + read(m.group(1)) + '\n</style>', html)
html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
name = sys.argv[2] if len(sys.argv) > 2 else sys.argv[1] + '-arcade.html'
out = pack / name
out.write_text(html)
print(out, round(out.stat().st_size / 1000), 'KB')
