# Arhiva live stranice euroclub.hr — 4.12.2026.

Snimka svih javnih stranica live stranice (lokacija Brodarica, sezone 2026/2027) prije redizajna 2027.
**Ne briše se i ne mijenja.** Novi tekstovi za web 2027 nastaju kao nove verzije; ova arhiva je verzija 0.

## Sadržaj

| Datoteka | Što je |
|---|---|
| `indeks.csv` | Svaki arhivirani URL: konačni URL, HTTP status, jezik, naslov, broj znakova, otisak teksta, datoteka; `alias=da` znači da URL prikazuje istu stranicu kao neki drugi |
| `stranice/*.json` | Po stranici: naslov, meta opis, canonical, hreflang, naslovi (h1–h4), cijeli vidljivi tekst, slike s opisima, videi, poveznice, strukturirani podaci; polje `harmonike` sadrži svako pitanje i odgovor otvoren jedan po jedan (19 stranica, 224 stavke) |
| `stranice/*.md` | Isti tekst u čitljivom obliku |
| `blog/objave-hr.json`, `blog/objave-en.json` | Blog objave u cijelosti, kako ih vraća javni API |
| `popis-url.csv` | Popis URL-ova s odlukom za web 2027 (zadatak F0-3) |

Snimke zaslona HR i EN stranica (preveliko za git): `/home/sasa/euroclub-handover/arhiva-web-2026-12-04/screenshots/`.

Izvorni kod te verzije stranice: repo `Svarmuza/ECv1_12mj`, commit `888be524` (main, 4.12.2026.).

## Ograničenja

- Tekst unutar vrtuljaka (slideri iskustava i sl.) zabilježen je samo za slajd vidljiv u trenutku snimanja; potpuni tekst je u izvornom kodu na gornjem commitu.
- Zaglavlje, podnožje i izbornik nisu u tekstu pojedine stranice (zajednički su svim stranicama).
- Kolačići odbijeni, analitika blokirana tijekom snimanja; nijedan događaj nije poslan u GA4 ni Meta.

## Ponovno snimanje

```bash
CHROMIUM_PATH=<chrome-headless-shell> node scripts/arhiva/arhiviraj-live.mjs <izlazna-mapa> <App.tsx> [--screens <mapa>]
node scripts/arhiva/arhiviraj-harmonike.mjs <izlazna-mapa>
python3 scripts/arhiva/popis-url.py <App.tsx> <indeks.csv> <polazno-stanje.json> <sitemap.xml> > popis-url.csv
```
