# Popis URL-ova live stranice i odluke za web 2027 (F0-3)

Izvor: router live stranice (`client/src/App.tsx`, commit `888be524`), `sitemap.xml`, arhiva od 4.12.2026., promet iz Search Consolea i GA4 (12 mjeseci). Cijeli popis: `popis-url.csv`.

## Zbroj

| Odluka | URL-ova |
|---|---|
| čeka odluku o jeziku (F4-2) | 107 |
| ostaje, isti URL | 86 |
| 301 preusmjeravanje | 59 |
| ostalo | 3 |
| **Ukupno** | **255** |

Pravilo: svaka stranica nove strukture ima jedan URL po jeziku. Gdje danas postoji više URL-ova za istu vrstu stranice, ostaje onaj s najviše prometa, a ostali dobivaju 301. Postojeći URL-ovi se ne mijenjaju, da se ne izgubi pozicija u pretrazi.

## HR (lansiranje)

| URL | Stranica 2027 | Odluka |
|---|---|---|
| `/hr/blog` | blog | ostaje, isti URL (lansiranje) |
| `/hr/dnevni-raspored` | dan u kampu | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-za-djecu` | junior (7–12) | ostaje, isti URL (lansiranje) |
| `/hr` | naslovnica | ostaje, isti URL (lansiranje) |
| `/hr/o-nama` | o nama | ostaje, isti URL (lansiranje) |
| `/hr/zasto-euroclub` | o nama (spaja se) | spaja se u „O nama”; 301 na novu O nama stranicu |
| `/hr/najcesca-pitanja` | pitanja i odgovori | ostaje, isti URL (lansiranje) |
| `/hr/adventure-paket` | program: adventure paket | ostaje, isti URL (lansiranje) |
| `/hr/glamour-fashion-kamp` | program: art & fashion | ostaje, isti URL (lansiranje) |
| `/hr/kamp-digitalnih-vjestina` | program: digitalna akademija | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-engleskog-jezika` | program: engleski (oxford) | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-francuskog-jezika` | program: francuski jezik | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-hrvatskog-jezika` | program: hrvatski jezik | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-javnog-nastupa` | program: junior animator | ostaje, isti URL (lansiranje) |
| `/hr/leadership-ljetni-kamp` | program: leadership | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-njemackog-jezika` | program: njemački jezik | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-sportski-kamp` | program: sport | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-talijanskog-jezika` | program: talijanski jezik | ostaje, isti URL (lansiranje) |
| `/hr/teen-challenger` | program: teen challenger | ostaje, isti URL (lansiranje) |
| `/hr/rezervacija` | rezervacija | ostaje, isti URL (lansiranje) |
| `/hr/smjestaj` | smještaj i prehrana | ostaje, isti URL (lansiranje) |
| `/hr/ljetni-kamp-za-tinejdzere` | teen (13–17) | ostaje, isti URL (lansiranje) |
| `/hr/cijene` | termini i cijene | ostaje, isti URL (lansiranje) |
| `/hr/junior-programi` | junior (7–12) | 301 → /hr/ljetni-kamp-za-djecu |
| `/hr/programi` | junior (7–12) | 301 → /hr/ljetni-kamp-za-djecu |
| `/hr/teen-programi` | teen (13–17) | 301 → /hr/ljetni-kamp-za-tinejdzere |
| `/hr/teen-programs` | teen (13–17) | 301 → /hr/ljetni-kamp-za-tinejdzere |

## EN (lansiranje)

| URL | Stranica 2027 | Odluka |
|---|---|---|
| `/en/blog` | blog | ostaje, isti URL (lansiranje) |
| `/en/daily-routine` | dan u kampu | ostaje, isti URL (lansiranje) |
| `/en/summer-camp-for-children` | junior (7–12) | ostaje, isti URL (lansiranje) |
| `/en` | naslovnica | ostaje, isti URL (lansiranje) |
| `/en/about-us` | o nama | ostaje, isti URL (lansiranje) |
| `/en/faq` | pitanja i odgovori | ostaje, isti URL (lansiranje) |
| `/en/adventure-package` | program: adventure paket | ostaje, isti URL (lansiranje) |
| `/en/glamour-summer-academy` | program: art & fashion | ostaje, isti URL (lansiranje) |
| `/en/digital-academy` | program: digitalna akademija | ostaje, isti URL (lansiranje) |
| `/en/english-summer-camp` | program: engleski (oxford) | ostaje, isti URL (lansiranje) |
| `/en/french-summer-camp-croatia` | program: francuski jezik | ostaje, isti URL (lansiranje) |
| `/en/learn-croatian-in-croatia` | program: hrvatski jezik | ostaje, isti URL (lansiranje) |
| `/en/teen-summer-counselor-camp` | program: junior animator | ostaje, isti URL (lansiranje) |
| `/en/summer-teen-leadership-camp` | program: leadership | ostaje, isti URL (lansiranje) |
| `/en/german-summer-camp-croatia` | program: njemački jezik | ostaje, isti URL (lansiranje) |
| `/en/sea-sun-fun` | program: sea sun fun | ostaje, isti URL (lansiranje) |
| `/en/sports-summer-camp` | program: sport | ostaje, isti URL (lansiranje) |
| `/en/italian-summer-camp-croatia` | program: talijanski jezik | ostaje, isti URL (lansiranje) |
| `/en/teen-challenger` | program: teen challenger | ostaje, isti URL (lansiranje) |
| `/en/reservation` | rezervacija | ostaje, isti URL (lansiranje) |
| `/en/accommodation` | smještaj i prehrana | ostaje, isti URL (lansiranje) |
| `/en/summer-camp-for-teens` | teen (13–17) | ostaje, isti URL (lansiranje) |
| `/en/prices` | termini i cijene | ostaje, isti URL (lansiranje) |
| `/en/teacher-form` | za škole i profesore | ostaje, isti URL (lansiranje) |
| `/en/junior-camp` | junior (7–12) | 301 → /en/summer-camp-for-children |
| `/en/junior-programs` | junior (7–12) | 301 → /en/summer-camp-for-children |
| `/en/programs` | junior (7–12) | 301 → /en/summer-camp-for-children |
| `/en/oxford-english` | program: engleski (oxford) | 301 → /en/english-summer-camp |
| `/en/teen-program` | teen (13–17) | 301 → /en/summer-camp-for-teens |
| `/en/teen-programs` | teen (13–17) | 301 → /en/summer-camp-for-teens |

## Nove stranice (nemaju današnji URL)

| Stranica | Prijedlog HR URL-a | Prijedlog EN URL-a |
|---|---|---|
| Kamp u Vodicama | `/hr/ljetni-kamp-vodice` | `/en/summer-camp-vodice-croatia` |
| Sigurnost i nadzor | `/hr/sigurnost` | `/en/safety` |
| Prijevoz | `/hr/prijevoz` | `/en/transport` |
| Iskustva | `/hr/iskustva` | `/en/reviews` |
| Za škole i profesore | `/hr/za-skole-i-profesore` | `/en/teacher-form (postoji)` |
| Kontakt | `/hr/kontakt` | `/en/contact` |
| Preselili smo se u Vodice | `/hr/euroclub-brodarica-vodice` | `/en/euroclub-moved-to-vodice` |
| Euroclub ukratko (činjenice za AI i medije) | `/hr/euroclub-ukratko` | `/en/euroclub-facts` |

## Greške na današnjoj live stranici (pronađene arhiviranjem)

- **29 URL-ova iz `sitemap.xml` prikazuje praznu stranicu** (HTTP 200, bez sadržaja), jer ih router ne poznaje. Google ih indeksira kao prazne stranice:
  `/de/about`, `/de/programme`, `/de/reservation`, `/fr/camp-ete-adolescents`, `/fr/camp-ete-enfants`, `/it/about`, `/it/accommodation`, `/it/adventure-package`, `/it/art-fashion`, `/it/croatian-camp`, `/it/daily-routine`, `/it/digital-academy`, `/it/french-camp`, `/it/german-camp`, `/it/italian-camp`, `/it/junior-programmi`, `/it/leadership`, `/it/prices`, `/it/reservation`, `/it/sports-academy`, `/it/teen-programmi`, `/pl/about`, `/pl/accommodation`, `/pl/daily-routine`, `/pl/junior-animator`, `/pl/programy`, `/pl/zarezerwuj`, `/sl/prices`, `/sl/sports-academy`
- **4 talijanske stranice se ruše** s porukom „Something went wrong”: `/it/campo-junior`, `/it/chi-siamo`, `/it/pacchetto-avventura`, `/it/routine-giornaliera`
- **Nepostojeći URL vraća 200** umjesto 404 (provjereno na `/hr/ova-stranica-ne-postoji-xyz`).
- `robots.txt` i `llms.txt` vraćaju HTML aplikacije umjesto teksta.

Postojeća pravila preusmjeravanja (194) u `server/url-redirects.ts` i `server/additional-404-redirects.ts` prenose se u novi web (F3-5).
