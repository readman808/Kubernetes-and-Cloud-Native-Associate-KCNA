#!/usr/bin/env python3
"""Bundle the game into one self-contained HTML file that works from file:// and offline."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text()
css = (root / 'style.css').read_text()
bank = json.dumps(json.loads((root / 'content/bank.json').read_text()), separators=(',', ':'), ensure_ascii=False).replace('</', '<\\/')
def script(p): return '<script>\n' + (root / p).read_text().replace('</script', '<\\/script') + '\n</script>'
html = re.sub(r'<link rel="stylesheet" href="style.css">', lambda m: '<style>\n' + css + '\n</style>', html)
html = html.replace('<script src="content/linux-essentials.js"></script>', script('content/linux-essentials.js') + '\n<script>window.CONTENT.bank=' + bank + ';</script>')
html = html.replace('<script src="js/shell.js"></script>', script('js/shell.js'))
html = html.replace('<script src="js/app.js"></script>', script('js/app.js'))
out = root / 'linux-essentials-arcade.html'
out.write_text(html)
print(out, round(out.stat().st_size / 1024), 'KB')
