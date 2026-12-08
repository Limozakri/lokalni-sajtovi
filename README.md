# Platforma za sajtove lokalnih biznisa

Jedna aplikacija služi sajtove svih klijenata. Svaki klijent ima:
- svoj domen;
- admin panel na `njegovdomen.me/admin`;
- svoj raspored sekcija po branši.

Sajt se pravi **na serveru**, pa Google i AI pretraživači (ChatGPT, Claude, Perplexity) vide sav sadržaj bez JavaScript-a. Kad vlasnik sačuva izmjenu u adminu:
1. sajt, `llms.txt`, `sitemap.xml` i strukturirani podaci se odmah osvježe;
2. Bing i ostali pretraživači u IndexNow mreži dobiju obavještenje.

## Šta je u kodu

| Dio | Gdje |
|---|---|
| Javni sajt (HTML sa servera) | `app/route.js`, `lib/site.mjs`, `public/assets/render.js` |
| Interaktivnost (korpa, termini, forme) | `public/assets/site-client.js` |
| Admin panel | `app/admin/route.js`, `public/assets/admin.js` |
| SEO fajlovi | `app/robots.txt`, `app/sitemap.xml`, `app/llms.txt`, `app/indexnow.txt` |
| API za admin (login, čuvanje, slike, prijave) | `app/api/admin/*`, `app/api/auth/*` |
| API za posjetioce (prijave, slobodni termini) | `app/api/public/*` |
| Baza | `lib/db.mjs` (Supabase u produkciji, JSON fajl lokalno), `supabase/schema.sql` |
| Demo sadržaj 14 biznisa | `scripts/seed-content.mjs` |

Server sam provjerava sve što stiže sa sajta:
- cijene u korpi računa iz baze i ne vjeruje pregledaču;
- termin mora biti u radnom vremenu i slobodan, pa nema duplog zakazivanja;
- forme imaju zamku za botove;
- broj slanja po IP adresi je ograničen.

## Lokalno pokretanje

```bash
npm install
npm run seed          # 14 demo biznisa, nalozi vlasnik@<slug>.me / demo123
npm run dev           # http://localhost:3000
```

- Spisak sajtova je na `http://localhost:3000`.
- Pojedinačni sajt je na `/?b=rod`, a njegov admin na `/admin?b=rod`.
- Bez Supabase podešavanja podaci se čuvaju u `data/db.json`, a slike u `data/uploads/`.

## Postavljanje online (jednom)

### 1. Baza: Supabase (besplatan plan je dovoljan za početak)
1. Napravi projekat na supabase.com, region Frankfurt.
2. U SQL Editor-u otvori New query, nalijepi sadržaj fajla `supabase/schema.sql` i klikni Run.
3. U Settings › API kopiraj `Project URL` i `service_role` ključ. Taj ključ je tajna i ide samo na server.

### 2. Kod na GitHub
Napravi privatni repo i otpremi ovaj folder: `git push`.

### 3. Hosting: Vercel (besplatan plan za start)
1. Na vercel.com izaberi Add New › Project i uvezi repo.
2. U Environment Variables upiši vrijednosti iz `.env.example`:
   - `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`;
   - `SESSION_SECRET`: nasumičan tekst od bar 32 znaka;
   - `INDEXNOW_KEY`: 32 nasumična slova i broja;
   - po želji `RESEND_API_KEY` i `NOTIFY_FROM` za email obavještenja.
3. Klikni Deploy. Dobijaš adresu tipa `tvoja-platforma.vercel.app`.

### 4. Ubaci demo sadržaj u bazu
Na svom računaru, u folderu projekta, napravi fajl `.env.local` sa `SUPABASE_URL` i `SUPABASE_SERVICE_KEY`, pa pokreni:

```bash
node --env-file=.env.local scripts/seed.mjs
```

## Novi klijent (svaki put)

**1. Napravi nalog i sajt** (kopija demo šablona iste branše):

```bash
node --env-file=.env.local scripts/create-owner.mjs --slug pekara-x --from rod --email vlasnik@pekarax.me --password JakaLozinka123 --domain pekarax.me
```

Šabloni za `--from`: chic, alfa, marun, bascarsija, coffee, rod, extradent, better, naz, big, phenix, advokat, proconto, julija.

**2. Poveži domen**
1. U Vercel-u otvori projekat, pa Settings › Domains, i dodaj `pekarax.me` i `www.pekarax.me`.
2. Vercel pokaže DNS zapise (A zapis i CNAME). Upiši ih kod registrara domena.
3. HTTPS se uključi sam.

**3. Predaj klijentu**
Pošalji mu adresu `pekarax.me/admin`, email i lozinku. Lozinku mijenja sam u Podešavanjima.

**4. Prijavi sajt pretraživačima (jednom po domenu)**
- **Google Search Console**: dodaj domen i pod Sitemaps upiši `sitemap.xml`.
- **Bing Webmaster Tools**: uvezi podatke iz Google Search Console. ChatGPT pretraga koristi Bing.
- **Google Business profil** klijenta: upiši link sajta.

Kasnije izmjene klijent radi sam u adminu i one se same objavljuju.

## Šta vlasnik može u adminu

- **Način rada:** online prodaja ili zakazivanje, ili samo prezentacija.
- **Sekcije:** uključi i isključi, mijenjaj redoslijed, dodaj (14 vrsta) i uređuj sadržaj.
- **Izgled:** stil slova, boje, logo, glavna fotografija, uz pregled uživo.
- **Tekstovi:** kontakt i radno vrijeme.
- **SEO:** naslov i opis, provjera u 11 tačaka, ručno obavještavanje pretraživača.
- **Prijave:** porudžbine, rezervacije, termini i upiti sa statusima. Na email ako je podešen Resend.
- **Podešavanja:** promjena lozinke, rezervna kopija i vraćanje iz kopije.

## Napomene

- Sadržaj iz admina se objavljuje odmah. Izmjene napravljene direktno u bazi ili skriptom vide se najkasnije za sat vremena, ili odmah čim vlasnik bilo šta sačuva.
- Na adresi same platforme (`?b=slug`) sajtovi imaju `noindex`, da Google ne bi indeksirao duplikate. Indeksira se samo domen klijenta.
- Sesije traju 30 dana. Bez HTTPS-a kolačić nije označen kao siguran, što je samo za lokalni rad.
