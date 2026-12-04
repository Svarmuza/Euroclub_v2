// Drugi prolaz arhive: harmonike koje dopuštaju samo jednu otvorenu stavku (FAQ i sl.)
// otvaraju se jedna po jedna; svaki par naslov + sadržaj dodaje se u JSON i Markdown stranice.
// Upotreba: node scripts/arhiva/arhiviraj-harmonike.mjs <mapa-arhive>
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const dir = process.argv[2];
if (!dir) { console.error('Upotreba: arhiviraj-harmonike.mjs <mapa-arhive>'); process.exit(1); }
const BASE = 'https://www.euroclub.hr';
const rows = fs.readFileSync(path.join(dir, 'indeks.csv'), 'utf8').trim().split('\n').slice(1)
  .map(l => l.match(/"((?:[^"]|"")*)"/g).map(c => c.slice(1, -1).replace(/""/g, '"')));
// stupci: putanja,konacni,http,jezik,naslov,znakova,otisak,datoteka,alias,greska
const pages = rows.filter(r => r[8] === 'ne').map(r => ({ putanja: r[0], datoteka: r[7] }));

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'hr-HR' });
await ctx.addInitScript(() => { try { localStorage.setItem('euroclub_cookie_consent', JSON.stringify({ necessary: 'granted', analytics: 'denied', marketing: 'denied' })); } catch {} });
await ctx.route(/googletagmanager|google-analytics|facebook\.net|connect\.facebook|doubleclick|clarity|hotjar|replit\.com/, r => r.abort());

let updated = 0, items = 0;
const queue = [...pages];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const pg = queue.shift();
    const page = await ctx.newPage();
    try {
      await page.goto(BASE + pg.putanja, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(800);
      const triggers = page.locator('main button[aria-expanded]:not(header *):not(footer *):not(nav *)');
      const n = await triggers.count();
      if (!n) continue;
      const pairs = [];
      for (let i = 0; i < n; i++) {
        const t = triggers.nth(i);
        try {
          if (await t.getAttribute('aria-expanded') !== 'true') { await t.click({ timeout: 3000 }); await page.waitForTimeout(250); }
          const pair = await t.evaluate(b => {
            const id = b.getAttribute('aria-controls');
            const panel = id && document.getElementById(id);
            const item = b.closest('[data-state], [data-orientation], li, div');
            const body = panel ? panel.innerText : (item ? item.innerText.replace(b.innerText, '') : '');
            return { naslov: b.innerText.trim(), sadrzaj: (body || '').trim() };
          });
          if (pair.naslov && pair.sadrzaj) pairs.push(pair);
        } catch {}
      }
      if (!pairs.length) continue;
      const file = path.join(dir, pg.datoteka);
      const rec = JSON.parse(fs.readFileSync(file, 'utf8'));
      rec.harmonike = pairs;
      fs.writeFileSync(file, JSON.stringify(rec, null, 2));
      const md = file.replace(/\.json$/, '.md');
      const block = ['', '## Harmonike (pitanja i odgovori)', '', ...pairs.flatMap(p => [`### ${p.naslov}`, '', p.sadrzaj, ''])].join('\n');
      const old = fs.readFileSync(md, 'utf8').split('\n## Harmonike (pitanja i odgovori)')[0].replace(/\n+$/, '\n');
      fs.writeFileSync(md, old + block);
      updated++; items += pairs.length;
    } catch (e) {
      console.warn('!', pg.putanja, String(e.message).slice(0, 120));
    } finally { await page.close(); }
  }
}));
await browser.close();
console.log(`Harmonike: ${updated} stranica, ${items} stavki`);
