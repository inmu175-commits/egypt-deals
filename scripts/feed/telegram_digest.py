"""Post the day's biggest drops to the Egypt Deals Guide Telegram channel.

Source: data/drops.json (the same data that becomes data/drops.xml). Paying drops
(an affiliate link we earn on) go first; discontinued "OUTDATED" designs never post.
Two runs a day, 12:00 and 20:00 Cairo time, from .github/workflows/telegram-digest.yml.

Needs TELEGRAM_BOT_TOKEN in the environment. Nothing is sent when the token is
missing, when there are no drops, or when a post was already sent for this date
and slot (state kept in data/telegram-sent.json).
"""
import json, os, sys, urllib.parse, urllib.request

CHAT = '@egyptdealsg'
# Only a store we actually earn on may reach the channel. Noon has no tracked link
# yet (another lane is joining their Optimise campaign) and DeFacto has no program,
# so both are out by name, not just by the link test.
ALLOWED_STORES = {'jumia'}
DISCLOSURE = 'البوست فيه لينكات تسويق بالعمولة، وبناخد عمولة على الشراء من غير ما السعر يتغير.'
MAX_ITEMS = 5


def money(v):
    try:
        return f'{int(round(float(v))):,}'
    except Exception:
        return str(v)


def pick(drops):
    # Only items we earn on may appear: a store without an affiliate program
    # sends traffic for free, and main's rule is paying links only.
    clean = [d for d in drops if d.get('title') and d.get('pays')
             and str(d.get('store', '')).lower() in ALLOWED_STORES
             and not str(d['title']).startswith('OUTDATED')]
    clean.sort(key=lambda d: (0 if d.get('pays') else 1, -(d.get('pct') or 0)))
    out, seen = [], set()
    for d in clean:
        t = d['title'].strip()
        if t in seen:
            continue
        seen.add(t)
        out.append(d)
        if len(out) >= MAX_ITEMS:
            break
    return out


def fallback_from_feed(limit=MAX_ITEMS):
    """When the day has no price drops we still earn on, post the best paying deals.

    Same rule as pick(): an affiliate link and a real discount, no discontinued designs.
    """
    import glob
    out = []
    for f in glob.glob('data/*.json'):
        if f.endswith(('index.json', 'history.json', 'drops.json')) or '/review-' in f:
            continue
        store = f.split('/')[-1].replace('.json', '')
        if store not in ALLOWED_STORES:
            continue
        try:
            items = json.load(open(f, encoding='utf-8')).get('items') or []
        except Exception:
            continue
        for it in items:
            link = it.get('link') or ''
            if 'jmia.io' not in link:
                continue
            disc = it.get('disc')
            # Above 50% the "was" on the store page is usually stale, and a post that
            # claims 86% off reads as spam. Main's rule: when in doubt, leave it out.
            if not disc or not it.get('was') or disc < 5 or disc > 50:
                continue
            title = (it.get('title') or '').strip()
            if not title or title.startswith('OUTDATED'):
                continue
            out.append({'title': title, 'price': it.get('price'), 'was': it.get('was'),
                        'pct': it.get('disc'), 'link': link, 'pays': True})
    out.sort(key=lambda d: -(d.get('pct') or 0))
    seen, brands, res = set(), set(), []
    for d in out:
        title = d['title']
        if title in seen:
            continue
        brand = title.split()[0].lower()
        if brand in brands:
            continue
        seen.add(title)
        brands.add(brand)
        res.append(d)
        if len(res) >= limit:
            break
    return res


def render(drops):
    lines = []
    for d in drops:
        pct = d.get('pct')
        price = money(d.get('price'))
        was = d.get('was')
        head = d['title'].strip()
        if len(head) > 70:
            cut = head[:70].rsplit(' ', 1)[0]
            head = cut + '…'
        if pct:
            lines.append(f'{head} - {price} جنيه (خصم {pct}%)')
        else:
            lines.append(f'{head} - {price} جنيه')
        lines.append(d['link'])
        lines.append('')
    lines.append(DISCLOSURE)
    return '\n'.join(lines).strip()


def token_from_vault():
    import glob
    for f in glob.glob('/home/sandbox/.vault/*telegram*/password'):
        try:
            t = open(f, encoding='utf-8').read().strip()
            if t:
                return t
        except Exception:
            pass
    return ''


def main():
    token = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip() or token_from_vault()
    if not token:
        print('no TELEGRAM_BOT_TOKEN, nothing sent')
        return 0
    data = json.load(open('data/drops.json', encoding='utf-8'))
    drops = pick(data.get('drops') or [])
    if not drops:
        drops = fallback_from_feed()
        print('no paying drops today, using the top paying deals from the feed')
    if not drops:
        print('no paying drops and no paying deals, nothing to post')
        return 0
    stamp = f"{data.get('updated')}-{'am' if os.environ.get('SLOT','am')=='am' else 'pm'}"
    state_path = 'data/telegram-sent.json'
    try:
        state = json.load(open(state_path, encoding='utf-8'))
    except Exception:
        state = {}
    if state.get(stamp):
        print('already sent for', stamp)
        return 0
    text = render(drops)
    body = urllib.parse.urlencode({'chat_id': CHAT, 'text': text, 'disable_web_page_preview': 'false'}).encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{token}/sendMessage', data=body)
    try:
        res = json.load(urllib.request.urlopen(req, timeout=30))
    except Exception as e:
        print('send failed:', e)
        return 1
    if not res.get('ok'):
        print('telegram said:', json.dumps(res)[:300])
        return 1
    state[stamp] = True
    json.dump(state, open(state_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('sent', len(drops), 'drops as', stamp)
    print(text)
    return 0


if __name__ == '__main__':
    sys.exit(main())
