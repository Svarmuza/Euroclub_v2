#!/usr/bin/env python3
"""F0-3: popis svih javnih URL-ova live stranice s odlukom za web 2027.

Ulaz: App.tsx live stranice, sitemap URL-ovi, indeks arhive, polazno stanje (GSC/GA4).
Izlaz: CSV (jedan redak po URL-u) na stdout.
Upotreba: popis-url.py <App.tsx> <indeks.csv> <polazno-stanje.json> <sitemap.xml> > popis-url.csv
"""
import csv, json, re, sys
from collections import defaultdict
from urllib.parse import urlparse

app, indeks, polazno, sitemap = sys.argv[1:5]
src = open(app).read()
routes = re.findall(r'<Route path="([^"]+)"\s+component=\{(?:React\.lazy\(\(\) => import\("([^"]+)"\)\)|(\w+))\}', src)
SKIP = re.compile(r'^/(admin|api)|login|test|preview|:')
sm = {urlparse(u).path.rstrip('/') or '/' for u in re.findall(r'<loc>([^<]+)</loc>', open(sitemap).read())}

# Promet (GSC klikovi po stranici, GA4 sesije po ulaznoj stranici)
p = json.load(open(polazno))
gsc = defaultdict(int)
for r in p.get('gsc', {}).get('top_stranice', []):
    gsc[urlparse(r['stranica']).path.rstrip('/') or '/'] += r['klikovi']
ga = defaultdict(int)
for r in p.get('ga4', {}).get('ulazne_stranice', []):
    ga[r[0].rstrip('/') or '/'] += r[1]

arh = {}
for r in csv.DictReader(open(indeks)):
    arh[r['putanja'].rstrip('/') or '/'] = r

# Vrsta stranice u novoj strukturi (poglavlje 4.4 plana). Redoslijed provjera je bitan.
RULES = [
    ('blog', r'blog'),
    ('sustav: potvrda lokacije', r'location-?confirm|potvrda-lokacije'),
    ('ukida se (404 stranica)', r'not-found'),
    ('rezervacija', r'reserv|rezerv|prenot|foglal|zarezerw|bronir'),
    ('termini i cijene', r'cijene|price|preise|prezzi|tarif|/arak|cennik|tseny|cene'),
    ('pitanja i odgovori', r'faq|pitanja|chast|gyik|frequent'),
    ('smještaj i prehrana', r'smjestaj|accommodation|unterkunft|alloggio|hebergement|szallas|zakwater|razmesh'),
    ('dan u kampu', r'raspored|daily|tagesablauf|routine|journalier|napi-|harmonogram|rasporyad|raspisan'),
    ('za škole i profesore', r'teacher|enseignant|tanari'),
    ('privatnost', r'privacy'),
    ('o nama', r'o-nama|about|uber-uns|chi-siamo|a-propos|rolunk|/o-nas|onaspage|dlaczego'),
    ('o nama (spaja se)', r'zasto|why|miert'),
    ('program: adventure paket', r'advent|abenteuer|avventura|aventure|kaland|przygod|priklyuch'),
    ('program: teen challenger', r'teen-?challenger|defi-ado'),
    ('program: junior animator', r'animator|animateur|counselor|javnog-nastupa'),
    ('program: engleski (oxford)', r'oxford|engleskog|english|anglais|angol|angliysk'),
    ('program: sport', r'sport'),
    ('program: digitalna akademija', r'digital|numerique|tsifrov|digitalis'),
    ('program: art & fashion', r'art-?fashion|glamour|arte-moda|kunst-mode|arts-glamour|muveszet|iskusstv'),
    ('program: leadership', r'leadership|vezetes|liderstv'),
    ('program: talijanski jezik', r'talijansk|italian|italien|olasz|italyan'),
    ('program: njemački jezik', r'njemack|german|deutsch|nemet|allemand|tedesco|nemetsk'),
    ('program: francuski jezik', r'francusk|french|francais|franzoes|francia|frantsuz|francese'),
    ('program: hrvatski jezik', r'hrvatsk|croat|kroatisch|horvat|khorvat'),
    ('program: sea sun fun', r'sea-?sun-?fun|mer-soleil'),
    ('teen (13–17)', r'teen|tinejdz|tini|ado|molodezh|mlodziez|podrostk|programma-teen'),
    ('junior (7–12)', r'junior|djecu|children|detsk|dzieci|gyerek|programi|programs|programme|programok|programmy|programmi'),
    ('naslovnica', r'home|^/$|^/[a-z]{2}/?$|languageredirect'),
]
def vrsta(path, comp):
    key = f'{path} {comp}'.lower()
    for name, rx in RULES:
        if re.search(rx, key):
            return name
    return '?'

TIER = {'hr': 1, 'en': 2, 'de': 3, 'sl': 3}
def jezik(path):
    m = re.match(r'^/([a-z]{2})(/|$)', path)
    return m.group(1) if m else ''

# Kanonski URL po (jezik, vrsta): onaj iz sitemapa, inače onaj s najviše prometa, inače prvi
rows = []
for path, lazy, comp in routes:
    if SKIP.search(path):
        continue
    path = path.rstrip('/') or '/'
    rows.append({'putanja': path, 'komponenta': comp or lazy, 'jezik': jezik(path)})
seen = set(); uniq = []
for r in rows:
    if r['putanja'] in seen: continue
    seen.add(r['putanja']); uniq.append(r)
for r in uniq:
    r['vrsta_2027'] = vrsta(r['putanja'], r['komponenta'])
    r['u_sitemapu'] = 'da' if r['putanja'] in sm else 'ne'
    r['gsc_klikovi_top30'] = gsc.get(r['putanja'], '')
    r['ga4_ulazne_sesije_top30'] = ga.get(r['putanja'], '')
    a = arh.get(r['putanja'], {})
    r['arhiva'] = a.get('datoteka', '')
    r['arhiva_znakova'] = a.get('znakova', '')

groups = defaultdict(list)
for r in uniq:
    groups[(r['jezik'], r['vrsta_2027'])].append(r)
for (lang, v), g in groups.items():
    g.sort(key=lambda r: (-(int(r['gsc_klikovi_top30'] or 0) + int(r['ga4_ulazne_sesije_top30'] or 0)), r['u_sitemapu'] != 'da', len(r['putanja'])))
    canon = g[0]['putanja']
    for r in g:
        r['kanonski_url'] = canon
        tier = TIER.get(lang, 4 if lang else 0)
        if r['putanja'] == '/':
            d = 'ostaje: preusmjerava na /hr ili jezik preglednika'
        elif v.startswith('ukida se'):
            d = '301 na naslovnicu jezika'
        elif v.startswith('sustav'):
            d = 'ostaje u starom backendu (nije SEO stranica)'
        elif lang == '':
            d = '301 na HR stranicu iste vrste'
        elif r['putanja'] != canon:
            d = f'301 → {canon}'
        elif tier == 4:
            d = 'čeka odluku F4-2 (prijevod ili 301 na EN)'
        elif v == 'o nama (spaja se)':
            d = 'spaja se u „O nama”; 301 na novu O nama stranicu'
        else:
            d = 'ostaje, isti URL' + (' (lansiranje)' if tier in (1, 2) else ' (ožujak)')
        r['odluka'] = d
        r['razred_jezika'] = tier or ''

cols = ['jezik', 'razred_jezika', 'putanja', 'vrsta_2027', 'odluka', 'kanonski_url', 'u_sitemapu', 'gsc_klikovi_top30', 'ga4_ulazne_sesije_top30', 'komponenta', 'arhiva', 'arhiva_znakova']
uniq.sort(key=lambda r: (r['razred_jezika'] or 9, r['jezik'], r['vrsta_2027'], r['putanja']))
w = csv.DictWriter(sys.stdout, fieldnames=cols, extrasaction='ignore')
w.writeheader(); w.writerows(uniq)
