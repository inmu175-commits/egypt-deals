"""Turn an article guide draft (markdown) into a page in the house style.

Usage (repo root, workspace box):
    python3 scripts/build_guide_pages.py            # builds every entry in PAGES
    python3 scripts/build_guide_pages.py roto       # builds one

The draft stays the source of the words; this only adds the head, the tables, the CTA links and
the disclosure/links footer that every guide page carries. Prices are written into the page on
purpose here: an article guide is a dated read of the product page, and the draft's own line says
which day it was read. Re-verify the price on the product page before publishing, then set
VERIFIED below so the page states the day it was checked again.
"""
import html
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = '/downloads'
VERIFIED = '21 ديسمبر 2026'

HEAD = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<style>body{font-family:system-ui,Tahoma,sans-serif;max-width:760px;margin:auto;padding:14px;'
        'line-height:1.7;background:#f6f6f6;color:#1b1b1b}h1{color:#FF6A00}li{list-style:none;'
        'background:#fff;margin:8px 0;padding:10px;border-radius:10px}a{color:#c24f00}'
        '.n{font-size:13px;color:#555}</style><link rel="stylesheet" href="fonts/fonts.css">'
        '<style>body,button,input,select,textarea{font-family:\'Cairo\',\'Outfit\',system-ui,sans-serif}'
        'h1,h2,h3{font-family:\'Outfit\',\'Cairo\',sans-serif;font-weight:800}body{font-weight:500;'
        '-webkit-font-smoothing:antialiased}table{border-collapse:collapse;width:100%;font-size:14px;'
        'background:#fff}th,td{border:1px solid #e6e6e6;padding:8px;text-align:right;vertical-align:top}'
        'th{background:#fff3e6}.wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}'
        '.wrap table{min-width:max-content}h2{color:#FF6A00;margin-top:26px}p,li{line-height:1.85}'
        '.meta{font-size:13px;color:#666}.cta{display:inline-block;background:#FF6A00;color:#fff;'
        'text-decoration:none;font-weight:700;padding:10px 16px;border-radius:10px}'
        'ul.plain{padding:0}ul.plain li{display:block;background:#fff;margin:8px 0;padding:10px;'
        'border-radius:10px}</style>')

PAGES = [
    ('roto-blue-pens.html', 'roto-blue-pens-ar-20456ed0.md'),
    ('a4-paper-5-reams.html', 'a4-paper-5-reams-ar-01e142bb.md'),
    ('arion-steam-iron.html', 'arion-steam-iron-ar-65942e0e.md'),
]

INTERNAL = 'inmu175-commits.github.io'


def link(text, url):
    rel = '' if INTERNAL in url else ' rel="nofollow sponsored noopener" target="_blank"'
    return '<a href="%s"%s>%s</a>' % (html.escape(url, quote=True), rel, text)


def inline(s):
    s = html.escape(s, quote=False)
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)', lambda m: link(m.group(1), m.group(2)), s)


def build(src, out):
    lines = open(os.path.join(SRC, src), encoding='utf-8').read().split('\n')
    title = desc = None
    body, ul, table = [], [], []
    for raw in lines:
        ln = raw.rstrip()
        if not ln.strip():
            if ul:
                body.append('<ul class="plain">' + ''.join(ul) + '</ul>'); ul = []
            if table:
                body.append(table_html(table)); table = []
            continue
        if ln.startswith('# '):
            title = ln[2:].strip(); continue
        if ln.startswith('> meta description:'):
            desc = ln.split(':', 1)[1].strip(); continue
        if ln.startswith('## '):
            if ul:
                body.append('<ul class="plain">' + ''.join(ul) + '</ul>'); ul = []
            if table:
                body.append(table_html(table)); table = []
            body.append('<h2>%s</h2>' % inline(ln[3:].strip())); continue
        if ln.startswith('|'):
            cells = [c.strip() for c in ln.strip().strip('|').split('|')]
            if set(''.join(cells)) <= set('-: '):
                continue
            table.append(cells); continue
        if ln.startswith('- '):
            if table:
                body.append(table_html(table)); table = []
            ul.append('<li>%s</li>' % inline(ln[2:].strip())); continue
        if ul:
            body.append('<ul class="plain">' + ''.join(ul) + '</ul>'); ul = []
        if table:
            body.append(table_html(table)); table = []
        txt = inline(ln.strip())
        if txt.startswith('<a href='):
            body.append('<p class="cta">%s</p>' % txt)
        elif txt.startswith('تنبيه:'):
            body.append('<p class="n">%s</p>' % txt)
        else:
            body.append('<p>%s</p>' % txt)
    if ul:
        body.append('<ul class="plain">' + ''.join(ul) + '</ul>')
    if table:
        body.append(table_html(table))
    # the draft closes with a link back to guides.html; the footer already carries it
    body = [b for b in body if not (b.startswith('<p>') and 'guides.html' in b and 'كل أدلة الشراء' in b)]

    # state the day the price was checked again, next to the draft's own read date
    for i, b in enumerate(body):
        if b.startswith('<p>') and ('اتقرا من صفحة' in b or 'اتقروا من صفحة' in b):
            many = 'اتقروا' in b
            tail = (' اتأكدنا منهم تاني يوم %s وهما زي ما هما.' % VERIFIED) if many else \
                   (' اتأكدنا منه تاني يوم %s وهو زي ما هو.' % VERIFIED)
            body[i] = b[:-4] + tail + '</p>'
            break

    head = (HEAD + '<meta name="description" content="%s"><title>%s | دليل العروض</title></head><body>\n'
            % (html.escape(desc or '', quote=True), html.escape(title or '', quote=False)))
    top = ('<p class="meta"><a href="https://inmu175-commits.github.io/egypt-deals/guides.html">كل الأدلة</a>'
           ' · تحديث %s</p>\n' % VERIFIED)
    foot = ('\n<p><a href="https://inmu175-commits.github.io/egypt-deals/guides.html">كل الأدلة</a> | '
            '<a href="index.html">الرئيسية</a> | <a href="disclosure.html">الإفصاح</a></p>\n</body></html>\n')
    open(os.path.join(ROOT, out), 'w', encoding='utf-8').write(head + top + '\n'.join(body) + foot)
    return out, title


def table_html(rows):
    h = ''.join('<th>%s</th>' % inline(c) for c in rows[0])
    b = ''.join('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>' for r in rows[1:])
    return '<div class="wrap"><table><tr>%s</tr>%s</table></div>' % (h, b)


if __name__ == '__main__':
    pick = sys.argv[1] if len(sys.argv) > 1 else None
    for out, src in PAGES:
        if pick and pick not in out:
            continue
        print(*build(src, out))
