// Arhiva sadržaja live stranice euroclub.hr prije redizajna 2027.
// Renderira svaku javnu stranicu (svi jezici) u pravom pregledniku i sprema
// tekst, naslove, meta podatke, slike i poveznice kao JSON + čitljivi Markdown.
// Ništa se ne mijenja na live stranici; samo GET zahtjevi.
//
// Upotreba: node scripts/arhiva/arhiviraj-live.mjs <izlazna-mapa> <App.tsx> [--screens <mapa>]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright';

const BASE = 'https://www.euroclub.hr';
const [outDir, appTsx] = process.argv.slice(2);
const screensIdx = process.argv.indexOf('--screens');
const screensDir = screensIdx > 0 ? process.argv[screensIdx + 1] : null;
if (!outDir || !appTsx) { console.error('Upotreba: arhiviraj-live.mjs <izlaz> <App.tsx> [--screens <mapa>]'); process.exit(1); }

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 EuroclubArhiva/1.0';
const SKIP = /^\/(admin|api)|login|test|preview|location-confirm|potvrda-lokacije|:/;

async function getText(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`${url} → ${r.status}`);
  return r.text();
}

// 1. Popis URL-ova: rute iz routera + sitemap + blog objave
const routes = [...fs.readFileSync(appTsx, 'utf8').matchAll(/<Route path="([^"]+)"/g)].map(m => m[1]).filter(p => !SKIP.test(p));
const sitemap = [...(await getText(`${BASE}/sitemap.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const blog = {};
for (const lang of ['hr', 'en']) {
  try {
    blog[lang] = JSON.parse(await getText(`${BASE}/api/blog/posts?lang=${lang}`));
  } catch (e) { blog[lang] = []; console.warn('blog', lang, e.message); }
}
const blogPaths = Object.entries(blog).flatMap(([lang, posts]) => posts.map(p => `/${lang}/blog/${p.slug}`));
const paths = [...new Set([...routes, ...sitemap, ...blogPaths].map(p => p.replace(/\/+$/, '') || '/'))].sort();
console.log(`URL-ova za arhivu: ${paths.length} (router ${routes.length}, sitemap ${sitemap.length}, blog ${blogPaths.length})`);

fs.mkdirSync(path.join(outDir, 'stranice'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'blog'), { recursive: true });
for (const [lang, posts] of Object.entries(blog)) fs.writeFileSync(path.join(outDir, 'blog', `objave-${lang}.json`), JSON.stringify(posts, null, 2));
if (screensDir) fs.mkdirSync(screensDir, { recursive: true });

// 2. Renderiranje
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1366, height: 900 }, locale: 'hr-HR' });
// Privola za kolačiće unaprijed odbijena, da banner ne ulazi u tekst i da se ne šalju marketinški događaji.
await ctx.addInitScript(() => {
  try { localStorage.setItem('euroclub_cookie_consent', JSON.stringify({ necessary: 'granted', analytics: 'denied', marketing: 'denied' })); } catch {}
});
await ctx.route(/googletagmanager|google-analytics|facebook\.net|connect\.facebook|doubleclick|clarity|hotjar|replit\.com/, r => r.abort());

const results = [];
const seenFinal = new Map();

async function archive(p) {
  const page = await ctx.newPage();
  const rec = { putanja: p, url: BASE + p };
  try {
    const resp = await page.goto(BASE + p, { waitUntil: 'domcontentloaded', timeout: 45000 });
    rec.http = resp?.status();
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1200);
    // Otvori harmonike/padajuće sadržaje (FAQ i sl.) da njihov tekst uđe u arhivu
    for (let i = 0; i < 3; i++) {
      const n = await page.evaluate(() => {
        const root = document.querySelector('main') || document.body;
        const btns = [...root.querySelectorAll('button[aria-expanded="false"], [data-state="closed"][role="button"], summary')];
        btns.forEach(b => { try { b.tagName === 'SUMMARY' ? b.parentElement.open = true : b.click(); } catch {} });
        return btns.length;
      });
      if (!n) break;
      await page.waitForTimeout(400);
    }
    rec.konacni_url = page.url();
    Object.assign(rec, await page.evaluate(() => {
      const meta = n => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute('content') ?? null;
      const main = document.querySelector('main') || document.body;
      const clone = main.cloneNode(true);
      clone.querySelectorAll('header, footer, nav, script, style, noscript, [role="dialog"], [id*="cookie" i], [class*="cookie" i]').forEach(e => e.remove());
      const holder = document.createElement('div');
      holder.style.cssText = 'position:absolute;left:-99999px;width:1366px';
      holder.appendChild(clone); document.body.appendChild(holder);
      const tekst = clone.innerText.replace(/\n{3,}/g, '\n\n').trim();
      holder.remove();
      const abs = u => { try { return new URL(u, location.href).href; } catch { return u; } };
      return {
        jezik: document.documentElement.lang || null,
        naslov: document.title,
        opis: meta('description'),
        og_naslov: meta('og:title'),
        og_opis: meta('og:description'),
        og_slika: meta('og:image'),
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
        hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => ({ jezik: l.hreflang, url: l.href })),
        naslovi: [...main.querySelectorAll('h1,h2,h3,h4')].filter(h => !h.closest('header,footer,nav')).map(h => ({ razina: +h.tagName[1], tekst: h.innerText.trim() })).filter(h => h.tekst),
        tekst,
        slike: [...main.querySelectorAll('img')].filter(i => !i.closest('header,footer,nav')).map(i => ({ src: abs(i.currentSrc || i.src), alt: i.alt || '' })),
        videi: [...main.querySelectorAll('video source, video[src], iframe[src]')].map(v => abs(v.src || v.getAttribute('src'))),
        poveznice: [...main.querySelectorAll('a[href]')].filter(a => !a.closest('header,footer,nav')).map(a => ({ href: abs(a.getAttribute('href')), tekst: a.innerText.trim() })).filter(a => a.tekst),
        json_ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent); } catch { return s.textContent; } }),
      };
    }));
    rec.otisak = crypto.createHash('sha256').update(rec.tekst || '').digest('hex').slice(0, 16);
    if (screensDir && /^\/(hr|en)(\/|$)/.test(p)) {
      const name = p.replace(/^\//, '').replace(/\//g, '__') || 'root';
      await page.screenshot({ path: path.join(screensDir, `${name}.jpg`), fullPage: true, type: 'jpeg', quality: 55 }).catch(() => {});
    }
  } catch (e) {
    rec.greska = String(e.message || e).slice(0, 300);
  } finally {
    await page.close();
  }
  return rec;
}

const queue = [...paths];
let done = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const p = queue.shift();
    const rec = await archive(p);
    results.push(rec);
    done++;
    if (done % 25 === 0) console.log(`  ${done}/${paths.length}`);
  }
}));
await browser.close();

// 3. Zapis: jedna datoteka po konačnom URL-u; aliasi se samo bilježe
results.sort((a, b) => a.putanja.localeCompare(b.putanja));
const index = [];
for (const r of results) {
  const final = r.konacni_url ? new URL(r.konacni_url).pathname.replace(/\/+$/, '') || '/' : r.putanja;
  const key = `${final}#${r.otisak ?? 'x'}`;
  const slug = final.replace(/^\//, '').replace(/\//g, '__') || 'root';
  const file = `stranice/${slug}.json`;
  const alias = seenFinal.has(key);
  index.push({ putanja: r.putanja, konacni: final, http: r.http ?? '', jezik: r.jezik ?? '', naslov: r.naslov ?? '', znakova: (r.tekst || '').length, otisak: r.otisak ?? '', datoteka: alias ? seenFinal.get(key) : file, alias: alias ? 'da' : 'ne', greska: r.greska ?? '' });
  if (alias) continue;
  seenFinal.set(key, file);
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(r, null, 2));
  const md = [
    `# ${r.naslov ?? final}`,
    '',
    `- URL: ${BASE}${final}`,
    `- Jezik: ${r.jezik ?? '?'}`,
    `- Opis (meta): ${r.opis ?? '—'}`,
    `- Arhivirano: ${new Date().toISOString()}`,
    r.greska ? `- GREŠKA: ${r.greska}` : null,
    '',
    '## Tekst',
    '',
    r.tekst ?? '',
    '',
    '## Slike',
    '',
    ...(r.slike ?? []).map(s => `- ${s.src}${s.alt ? ` — alt: ${s.alt}` : ''}`),
    '',
  ].filter(l => l !== null).join('\n');
  fs.writeFileSync(path.join(outDir, file.replace(/\.json$/, '.md')), md);
}
const cols = Object.keys(index[0]);
const esc = v => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync(path.join(outDir, 'indeks.csv'), [cols.join(','), ...index.map(r => cols.map(c => esc(r[c])).join(','))].join('\n') + '\n');
const errs = index.filter(r => r.greska || (r.http && r.http >= 400));
console.log(`Gotovo: ${index.length} URL-ova, ${seenFinal.size} jedinstvenih stranica, grešaka: ${errs.length}`);
errs.slice(0, 20).forEach(e => console.log('  !', e.putanja, e.http, e.greska));
