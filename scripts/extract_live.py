"""One-off: turn saved copies of the live www.venturacars.my pages into content JSON.
Usage: python3 -I scripts/extract_live.py <saved-pages-dir> <out-dir>
"""
import re, json, sys, glob, os
from bs4 import BeautifulSoup, Comment

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

def rsc(h):
    chunks = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)</script>', h, re.S)
    return ''.join(json.loads('"' + c + '"') for c in chunks)

def client_props(s, key):
    for m in re.finditer(r'\["\$","\$L[0-9a-z]+",(?:null|"[^"]*"),\{', s):
        start = m.end() - 1
        depth = 0; i = start; ins = False; esc = False
        while i < len(s):
            c = s[i]
            if ins:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == '"': ins = False
            else:
                if c == '"': ins = True
                elif c == '{': depth += 1
                elif c == '}':
                    depth -= 1
                    if depth == 0: break
            i += 1
        try:
            p = json.loads(s[start:i + 1])
        except Exception:
            continue
        if key in p:
            return p
    return None

def clean(el):
    for c in el.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()
    for t in el.find_all(['script', 'style', 'template', 'noscript', 'link']):
        t.decompose()
    for t in el.find_all(attrs={'hidden': True}):
        if t.get('id', '').startswith('S:'):
            t.decompose()
    return el

def island(el, name):
    new = BeautifulSoup(f'<div data-island="{name}"></div>', 'html.parser').div
    el.replace_with(new)

def head_meta(soup):
    h = {}
    h['title'] = soup.title.string if soup.title else ''
    for m in soup.head.find_all('meta'):
        k = m.get('name') or m.get('property')
        if k and k not in ('viewport', 'next-size-adjust'):
            h[k] = m.get('content')
    c = soup.head.find('link', rel='canonical')
    h['canonical'] = c['href'] if c else None
    return h

pages = sorted(glob.glob(f'{SRC}/pages/*.html') + glob.glob(f'{SRC}/pages_color/*.html'))
footer_saved = False
for p in pages:
    name = os.path.basename(p)[:-5]
    if '__' in name:
        slug, color = name.split('__')
        route = f'/cars/{slug}/{color}'
    else:
        route = name.replace('_', '/')
        route = '/' if route == '/index' else route
    h = open(p).read()
    s = rsc(h)
    soup = BeautifulSoup(h, 'lxml')
    out = {'route': route, 'head': head_meta(soup), 'jsonld': [], 'islands': {}}
    for sc in soup.find_all('script', type='application/ld+json'):
        d = json.loads(sc.string)
        if d.get('@type') == 'Organization':
            continue
        out['jsonld'].append(d)
    body = soup.body
    footer = body.find('footer')
    if not footer_saved:
        open(f'{OUT}/_footer.html', 'w').write(str(clean(footer)))
        footer_saved = True
    footer.decompose()
    if route == '/':
        hero = body.find('div', class_='hero-wrapper')
        hero.find('nav').decompose()
        bar = hero.select_one('div.w-full.max-w-6xl.mx-auto')
        island(bar, 'bookingBar')
        main = body.find('main')
        secs = main.find_all('section')
        island(secs[0], 'fleet'); island(secs[1], 'whyChoose'); island(secs[2], 'happyCustomers')
        out['hero'] = str(clean(hero))
        out['main'] = str(clean(main))
    else:
        main = body.find('main')
        if route == '/cars':
            grid = main.select_one('div.grid.grid-cols-1.sm\\:grid-cols-2').parent
            island(grid, 'carsGrid')
            out['islands']['carsGrid'] = client_props(s, 'hrefs')
        elif route.startswith('/cars/'):
            g = main.select_one('div.grid.grid-cols-1.lg\\:grid-cols-5')
            island(g, 'carDetail')
            out['islands']['carDetail'] = client_props(s, 'colorGroups')
        elif route == '/booking-form':
            island(main.find('section', id='booking-form'), 'bookingForm')
        elif route == '/faq':
            island(main.find('section', id='faqs'), 'faq')
            out['islands']['faq'] = client_props(s, 'faqs')
        elif route == '/reviews':
            island(main.select_one('div.columns-2'), 'reviewPhotos')
            out['islands']['reviewPhotos'] = client_props(s, 'reviews')
        out['main'] = str(clean(main))
    fn = 'index' if route == '/' else route.strip('/').replace('/', '__')
    json.dump(out, open(f'{OUT}/{fn}.json', 'w'), ensure_ascii=False, indent=1)
    print(route, len(out['main']), list(out['islands']), [ (k, bool(v)) for k,v in out['islands'].items()])
