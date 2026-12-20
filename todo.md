# kufsteiner-gebaeudereinigung.at – Modernisierung (wie kufsteiner.rs)

> **Für Claude, beim Öffnen dieses Projekts zuerst lesen.**
> Das Schwesterprojekt **kufsteiner.rs** (`C:\DEV\kufsteiner`) wurde im Dez. 2026 komplett neu gebaut und ist live.
> Es hat PageSpeed Mobil 100/100/100/100, ein Klick-Formular mit eigenem `mailer.php` und Auto-Deploy.
> **Dieses Projekt (Tirol/Österreich) bekommt dasselbe Paket.** Das rs-Projekt ist die Vorlage: Code von dort übernehmen und anpassen, nicht neu erfinden.
> Milos will langsam vorgehen: **Schritt für Schritt, auf Deutsch, einfach erklärt.** Milos committet und pusht selbst. Keine Claude-/Co-Authored-By-Zeilen.

Status-Legende: `[x]` erledigt · `[ ]` offen · `[?]` wartet auf Info von Milos/Kunde

---

## 0. Stand 20.12.2026 (zuerst lesen)

**Neue Seite ist LIVE (20.12.2026, GitHub Actions grün).** Alte Dateien liegen noch im Repo-Root und auf dem Server, Aufräumen siehe Phase 7.

- Ansehen: `npm run dev` → http://localhost:8080 · Prüfen: `npm test`
- 40 Seiten (DE + EN), 13 Leistungen, Formular + mailer.php lokal getestet
- `npm run test:e2e`: Edge startete am 20.12. nicht automatisiert. Mit Playwrights `chrome-headless-shell.exe` über `CHROME_PATH` läuft der Test.

**Entschieden (Milos):**
- Alle 3 Nummern zeigen: 0676 3306650 = Hauptnummer, 0676 4206012 = Geschäftsführung, 05372 65586 = Festnetz
- Anfragen gehen an beide Adressen: office@reinigung-kufstein.tirol + veselinovic@kufnet.at
- Kein 24/7, normale Zeiten: Mo–Fr 08–17 (stand so auf der alten Seite)
- "Meisterbetrieb" groß in der Hauptüberschrift der Startseite, dazu in Über uns, Leistungen, FAQ, Footer und Mail-Signatur (EN: "master-certified"). "Meisterbetrieb seit 2006" von Milos bestätigt (20.12.2026)
- Wunsch Geschäftsführung: Kufstein-Foto (img/kufstein-bg.jpg, Festung) als Bildband auf der Startseite zwischen Leistungen und "Warum wir" (20.12.2026). Foto ist von Pixabay (Milos)
- [x] Repo aufgeräumt (20.12.2026), Server-Aufräumen siehe Phase 7
- Gebiet Kufstein und Umgebung, Domain läuft über SkyHosting

**Von Claude so angenommen, bitte bestätigen:**
- [x] WhatsApp bleibt 0676 4206012 (bestätigt)
- [x] Fahrzeugreinigung: bietet Kufsteiner AT nicht an. Idee: CarClean als Partner verlinken
- [?] Milos klärt zuerst, ob CarClean einverstanden ist. Vorher nichts einbauen
- [x] Gründungsjahr 2006 (bestätigt, passt zu kufsteiner.rs)
- [?] „20+ Jahre Erfahrung“ von der alten Seite übernommen
- [?] Ortsliste in `site.mjs` → `areas`
- Adresse ohne www, Gewerbe + Büro zu einer Leistung zusammengelegt, Instagram weggelassen (Link war ungültig)

**Logo:** neues AT-Logo aus `img/logo/kufsteiner-logo02.jpg`, `npm run logo` erzeugt alle Varianten. Wenn möglich Vektor-Datei (SVG/AI/PDF) vom Grafiker besorgen.
**Extern:** Seite lädt nichts von fremden Servern (nur Google Maps nach Klick).

**Fehler aus der rs-Vorlage: am 20.12.2026 auch in kufsteiner.rs behoben** (Milos committet dort selbst). Dazu: Silbentrennung der Überschriften erst ab 340 px statt 360 px (beide Projekte).
- [x] Formular Schritt 5 am Handy zu breit (DE bei 390 px: 421 px). Fix: CSS-Block „Formular am Handy“ am Ende von `main.css` übernehmen
- [x] „häufige fragen“ klein geschrieben auf den deutschen Leistungsseiten (`servicePage` in `templates.mjs`)
- [x] `build/test-form.mjs`: prüft jetzt auch die Fehlermeldung und bricht bei Fehlern ab

**Vor dem Go-live:**
- [x] Postfach `anfrage@kufsteiner-gebaeudereinigung.at` erstellt (Absender des Formulars)
- [ ] SPF/DKIM für die Domain in cPanel → Email Deliverability prüfen
- [ ] FTP-Account nur für den Ordner dieser Domain + 3 GitHub-Secrets. Deploy startet bei Push auf `master`
- [x] Serverstandort laut SkyHosting: EU (Scaleway, Frankreich/Niederlande), steht so im Datenschutz
- [ ] Auftragsverarbeitungsvertrag (Art. 28 DSGVO) mit SkyHosting anfragen. Firma sitzt in Serbien: auch fragen, ob von dort auf Daten zugegriffen wird
- [ ] Impressum/Datenschutz rechtlich prüfen lassen

---

## 1. Ist-Zustand (alte Seite, Stand Mai 2026)

- Altes Bootstrap-Template wie früher bei rs: `index.html`, `about.html`, `service.html`, `contact.html`, `impressum.html`, `datenschutz.html`, `send_mail.html`, `404.html` im Root (= **Deutsch**), dazu `en/` (Englisch)
- jQuery, Bootstrap, Font Awesome, Owl, WOW, tempus-dominus, **Google Fonts extern** (Inter + Roboto)
- Formular über **Formspree** `mzdkqavz` (`js/cookie-mailer.js`). Bei rs kamen deswegen leere Anfragen und Spam. Hier ist mit demselben Problem zu rechnen.
- **15 Leistungen** (eine mehr als rs): Grund-/Baustellenreinigung, Fenster & Fassade, Hotel/Küche/Gastro, Boden & Garage, Ordinationen/Reinräume/Fitness, Tiefenreinigung, Apartments, Privatobjekte, Unterhalts-/Büroreinigung, Gewerbe-/Firmenpflege, Gartenpflege, Stiegenhaus, Fahrzeuge, **Trockeneisstrahlen** (gibt es in AT, nicht in RS), Ozon
- `img/booking.webm` (Video-Quelle), angeblich auch ein Trockeneis-Video (Commit 46a1251, prüfen wo)

### Fehler in der alten Seite (beim Umbau beheben)
- [ ] Noch **rs-Daten** drin: `mailto:info@kufsteiner.rs` (2×) und `tel:+38166269269` (2×)
- [ ] **„Max Mustermann"** (Fake-Team) entfernen. Bei rs wurden Fake-Team, Fake-Bewertungen und Fake-Zahlen (50/500/1000) komplett entfernt.
- [ ] Mehrere E-Mails und Telefone gemischt: `office@reinigung-kufstein.tirol` (40×), `veselinovic@kufnet.at` (4×), `+43 676 3306650` (42×), `+43 676 4206012` (27×, WhatsApp), `+43 5372 65586` (1×). Mit Milos klären, welche wofür.
- [ ] Aussage **„24 Stunden, 7 Tage die Woche"** vom Kunden bestätigen lassen

---

## 2. Ziel-Architektur (1:1 wie kufsteiner.rs)

Diese Dateien aus `C:\DEV\kufsteiner` übernehmen und anpassen:

| Datei/Ordner | Zweck | Anpassung AT |
|---|---|---|
| `package.json` | Scripts: build, serve, dev, check, test, test:e2e, logo | Name ändern |
| `.gitignore` | node_modules, .cache, dist | – |
| `build/build.mjs` | src → dist: Bilder (sharp AVIF/WebP), CSS inline (lightningcss), JS (esbuild), Sitemap, robots, llms.txt, .htaccess, mailer.php, OG-Bilder | Sprachen nur DE+EN |
| `build/check.mjs` | Prüft dist: Links, Bilder, Titel ≤70, Desc ≤170, 1×h1, canonical, hreflang, JSON-LD, Platzhalter | hreflang-Anzahl: **≥3** statt ≥4 (de, en, x-default) |
| `build/router.php` | lokaler `php -S` Router mit gzip | – |
| `build/test-form.mjs` | Puppeteer-E2E des Klick-Formulars (Edge lokal, `CHROME_PATH` in CI) | Start-URL anpassen |
| `build/logo.mjs` | Logo-Kit (Kleeblatt + Outfit-Schriftzug) + Favicons | Firmenname gleich, prüfen ob Logo identisch |
| `src/content/site.mjs` | SITE-Daten, LANGS, ROUTES, REDIRECTS, UI-Texte, QUOTE-Texte | **komplett AT-Daten** |
| `src/content/services.mjs` | Leistungen mit Texten pro Sprache | **15 Leistungen**, Texte für Tirol |
| `src/content/pages.mjs` | Home, About, FAQ, Impressum, Datenschutz | **österreichisches Recht** |
| `src/templates.mjs` | Layout, Header (Mega-Menü), Footer, Formular, alle Seiten, Schema | Sprachumschalter DE/EN |
| `src/assets/css/main.css` | Design-System inkl. **Kontrast-Design** (dunkle Hero-Bereiche) | Farben gleich lassen |
| `src/assets/js/main.js` | Header, Menü, Reveal, Lazy-Video (+ Handy-Version), Map Click-to-load, Formular-Logik | – |
| `src/mailer.php` | eigener Mailer (siehe Abschnitt 4) | MAIL_TO/FROM, ALLOWED_HOSTS |
| `src/htaccess.txt` | cPanel-PHP-Handler-Block, HTTPS, www/non-www, Redirects, Security-Header/CSP, Cache | Domain |
| `.github/workflows/deploy.yml` | Test → Build → FTPS-Deploy | Secrets dieses Projekts |

### Sprachen & URLs (Unterschied zu rs)
- **Deutsch = Root** (`/`), Englisch unter `/en/`. **Kein Serbisch.**
- `html lang="de-AT"`, og:locale `de_AT` / `en_US`; hreflang `de`, `en`, `x-default` → `/`
- Saubere Ordner-URLs, z. B. `/leistungen/fenster-und-fassadenreinigung/`, `/ueber-uns/`, `/kontakt/`, `/faq/`, `/impressum/`, `/datenschutz/`; EN: `/en/services/...`
- **301-Weiterleitungen** von allen alten `.html` (auch `en/*.html`, `send_mail.html`) → neue URLs (REDIRECTS in site.mjs)
- Domain: `kufsteiner-gebaeudereinigung.at`. **www oder ohne www?** [?] Vor dem Bau klären (Search Console / alte Sitemap prüfen) und in .htaccess + SITE.url festlegen

---

## 3. Arbeitsplan (Reihenfolge wie bei rs)

### Phase 0: Vorbereitung
- [?] Fragen an Milos/Kunde (Abschnitt 7) klären
- [x] Projekt-Gerüst aus `C:\DEV\kufsteiner` kopieren (ohne node_modules, dist, .cache, alte Dateien), `npm install`
- [x] Bilder aus `img/` + `img/services/` als Quelle übernehmen (bleiben im Repo, `img/` wird NICHT deployed)

### Phase 1: Inhalte
- [x] `site.mjs`: Kufsteiner GmbH, Kaiserjägerstraße 26, 6330 Kufstein, FN 333706 w, UID, Telefon/WhatsApp/E-Mail, Öffnungszeiten, Social, **Einsatzgebiet Tirol** [?], Geo-Koordinaten (Google-Maps-Embed des Firmeneintrags verwenden wie bei rs, `hl=de`/`en`)
- [x] `services.mjs`: 13 statt 15 Leistungen DE+EN (title, desc, intro, 6× includes, 3× benefits, ideal, 2× FAQ)
- [x] `pages.mjs`: Home, Über uns (ohne Fake-Team), FAQ (8), **Impressum nach § 5 ECG / § 25 MedienG** (Firmenbuchnummer, Firmenbuchgericht, UID, Gewerbe/GISA, Kammer WKO Tirol, Aufsichtsbehörde), **Datenschutz nach DSGVO/DSG** (Aufsichtsbehörde: Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien). Keine Cookies/Tracking → kein Cookie-Banner nötig
- [x] Texte für Tirol/Kufstein lokal formulieren (nicht 1:1 aus rs übersetzen: andere Region, andere Kunden, z. B. Tourismus/Hotellerie/Apartments stärker)

### Phase 2: Design & Technik
- [x] Kontrast-Design wie rs: dunkle Hero-/Seiten-Hero-Bereiche, „Warum wir" dunkel, getönter Hintergrund `#f3f5fb`, Punkt-Texturen
- [x] Footer-Credit: „Webdesign **dimit**" → https://dimit.at (EN: „Website by")
- [x] Alles lokal: Outfit-Font (nur Überschriften), Systemschrift für Text, Lucide-Icon-Sprite + Simple Icons. **Kein** Google Fonts / Bootstrap / jQuery / Font Awesome
- [x] Hero-Video: Desktop `hero.webm/mp4` (~0,7–1,2 MB, 20 s, 1280 px) + **Handy-Version** `hero-sm.webm/mp4` (360×480 Hochformat, 2-Pass ~100–130 kbit/s, ~300 KB), lädt erst beim Scrollen. ffmpeg ist installiert (WinGet Gyan.FFmpeg)
- [x] Trockeneis-Video für die Trockeneis-Leistungsseite

### Phase 3: Formular + mailer.php
- [x] 5-Schritt-Klick-Assistent übernehmen (Leistung → Objekt → Größe → Wann → Kontakt). Nur 3 Pflichtfelder (Name, Telefon/E-Mail, Ort), Rest per Klick. Vorauswahl per `data-preselect` / `?usluga=`. Der Parameter heißt bei rs `usluga`, für AT ggf. `?leistung=`
- [x] WhatsApp-Alternative im Formular (Nachricht wird aus der Auswahl gebaut)
- [ ] Formspree danach **löschen** (Account von Milos)

### Phase 4: SEO & GEO
- [x] Schema.org @graph: WebSite, WebPage, LocalBusiness + CleaningService (OfferCatalog mit 15 Leistungen, openingHours, geo, sameAs, areaServed Tirol), Service je Unterseite, FAQPage, BreadcrumbList, ItemList, AboutPage, ContactPage. `parentOrganization`/Beziehung zu Kufsteiner d.o.o. (kufsteiner.rs) gegenseitig verlinken [?]
- [x] Meta: Titel ≤70, Description ≤170, canonical, hreflang, OG/Twitter mit eigenem OG-Bild je Sprache, `geo.region` = **AT-7** (Tirol), geo.position, ICBM
- [x] `robots.txt` (KI-Crawler erlaubt, `Disallow: /mailer.php`), `sitemap.xml` mit xhtml:link-Alternates, `llms.txt`
- [x] Interne Verlinkung, Breadcrumbs, verwandte Leistungen

### Phase 5: Tests lokal
- [ ] `npm test` grün (Build + check), `npm run test:e2e` grün (vorher `npm run dev` in 2. Terminal)
- [ ] Lighthouse lokal Mobil: Ziel 100/100/100/100 (bei rs: inline CSS, nur outfit-700 preload, LCP-Bild eager, keine Opacity-Animation am Hero-h1, keine blur()-Filter)

### Phase 6: Deployment (GitHub Actions wie rs)
- [ ] Hosting: **SkyHosting cPanel**, dasselbe Konto wie kufsteiner.rs (Benutzer `kufstein`). Domain-Ordner: `/home/kufstein/kufsteiner-gebaeudereinigung.at` (bestätigt 20.12.2026). CSV landet damit in `/home/kufstein/kufsteiner-at-anfragen.csv`. PHP 8.4 läuft dort schon.
- [x] Alte `.htaccess` geprüft: nur der cPanel-Block mit ea-php84, identisch mit unserem (20.12.2026). **cPanel-PHP-Handler-Block (ea-php84) muss erhalten bleiben**
- [x] FTP-Account angelegt: `deploy@kufsteiner-gebaeudereinigung.at`, zeigt auf den Domain-Ordner, Server `ftp.kufsteiner.rs`, Port 21 (FTPS explizit)
- [x] 3 GitHub-Secrets eingetragen (20.12.2026): `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (Passwort nie an Claude schicken lassen)
- [ ] Backup des alten Ordners herunterladen (Milos)
- [x] **Erledigt 20.12.2026:** Eintrag in cPanel Git Version Control entfernt und `.git` im Domain-Ordner gelöscht (von Milos). Dort nie wieder ein Repo für diesen Ordner einrichten.
- [x] E-Mail-Zustellbarkeit: SPF, DKIM, DMARC (p=none) und PTR in cPanel alle "Valid" (20.12.2026)

### SEO/GEO-Ausbau (20.12.2026)
- [x] Head: robots max-snippet/-video, og:image:type/alt pro Seite, twitter:image:alt, application-name
- [x] Schema: Meisterbetrieb als hasCredential, Firmenbuchnummer, Geschäftsführung (Person), slogan, knowsAbout, mehrere Bilder; WebPage mit Bild, dateModified, Breadcrumb-Verweis, AboutPage/ContactPage/CollectionPage; Service mit Leistungsumfang + Zielgruppe
- [x] Sitemap mit Bildern, lastmod aus Git (ändert sich nur bei echten Änderungen)
- [x] robots.txt: eine Gruppe für alle Bots inkl. KI-Bots, /mailer.php für alle gesperrt
- [x] llms.txt mit Fakten + FAQ, neu llms-full.txt (alle Leistungen DE/EN + FAQ)
- [x] IndexNow: Schlüsseldatei + Ping an Bing & Co. nach jedem Deploy
- [x] (20.12.2026: Sitemap 40 Seiten, IndexNow HTTP 202) Milos: Bing Webmaster Tools (Import aus Search Console), wichtig für ChatGPT/Copilot
- [ ] Milos/Kunde: WKO Firmen A-Z, Herold.at, Apple Business Connect: gleiche Daten (Name, Adresse, Telefon, Website)
- [ ] Kunde: Google-Bewertungen sammeln (Link aus dem Business Profile an zufriedene Kunden)

### Phase 7: Nach Go-live
- [x] Testanfrage live (20.12.2026): Kundenbestätigung kam an, CSV in /home/kufstein erstellt
- [?] Kunde bestätigt Eingang bei office@reinigung-kufstein.tirol und veselinovic@kufnet.at
- [ ] Alte URLs → Weiterleitung prüfen, 404-Seite prüfen (im Browser, nicht per curl!)
- [x] PageSpeed live (20.12.2026): 100/100/100/100, Agentic browsing 3/3
- [x] Sitemap in Search Console aktualisiert (20.12.2026). [ ] Startseite + /en/ „Indexierung beantragen“. Search Console: Domain-Property, neue Sitemap einreichen (alte entfernen, wenn neue grün), Startseiten „Indexierung beantragen"
- [ ] Rich-Results-Test (FAQ-Rich-Results zeigt Google seit 2023 nur Behörden/Gesundheit, das ist normal)
- [x] Alte Dateien aus dem Repo gelöscht (20.12.2026): Root-HTML, en/, css/, js/, alte robots/sitemap/404 und unbenutzte Bilder. In `img/` bleiben nur die Quellbilder für den Build (+ Original trockeneis-video.mp4)
- [x] (20.12.2026 erledigt) Alte Dateien auf dem Server löschen (FTP-Deploy löscht nichts!): css/, js/, img/, alte *.html. **Nicht** löschen: `.well-known`, `.ftp-deploy-sync-state.json`, `.htaccess`, neue Dateien
- [x] Google Business Profile: Website-Link bleibt gleich (Domain unverändert). [ ] Öffnungszeiten/Telefon abgleichen. Google Business Profile aktualisieren, Bewertungen sammeln → später `aggregateRating`

---

## 4. mailer.php: so funktioniert er bei rs (übernehmen)

- Token-Endpunkt `GET ?token=1` → HMAC-Zeit-Token. Formular muss **mind. 4 s, max. 2 h** offen sein
- Honeypot-Feld `website`, Origin/Referer-Host-Check (`ALLOWED_HOSTS`), Rate-Limit **5/h pro IP** (Datei im System-Temp), Link-Spam-Filter
- multipart `mail()` mit `-f` Absender, **Bestätigung an den Kunden in seiner Sprache**
- CSV-Backup außerhalb von public_html (`dirname(__DIR__)/…-anfragen.csv`)
- Dev-Modus auf localhost: schreibt `.eml` nach `%TEMP%/kufsteiner-mails` statt zu senden
- Ohne mbstring (eigene `u_sub/u_len/mime`), PHP-8.4-sicheres `fputcsv(..., ',', '"', '')`, `display_errors` aus
- Labels werden beim Build per Platzhalter `'/*LABELS*/'` eingesetzt

---

## 5. Stolperfallen aus kufsteiner.rs (nicht wiederholen!)

- ⚠️ **Live-Server nie mit vielen curl-Anfragen testen.** Die SkyHosting-Firewall hat Milos' IP gesperrt. Curls Standard-User-Agent bekommt außerdem 406 (ModSecurity). Live nur im Browser oder mit PageSpeed prüfen.
- lightningcss: `targets` als feste Zahlen, **nicht** `browserslistToTargets`
- Lokales PHP hat kein mbstring → im Mailer nicht verwenden
- Rate-Limit lokal nach vielen Tests: Datei `kuf_rl_*` in `%TEMP%` löschen, sonst 429 im E2E
- Mobile Leiste unten überdeckte die Formular-Buttons → wird ausgeblendet, solange das Formular sichtbar ist (`quoteVisible`, oben deklariert wegen TDZ)
- E2E-Screenshots nur mit Ordner-Argument (`node build/test-form.mjs <ordner>`), sonst landen PNGs im Projekt
- Google-Maps-Embed: Sprache per `hl`-Teil (`!1sde!2sat`), Karte erst nach Klick laden (Datenschutz)
- Bash-Heredocs mit Backticks/Regex lösen manchmal den Sicherheits-Check aus → stattdessen Edit-Tool oder Skript im Scratchpad
- FTP-Deploy (SamKirkland/FTP-Deploy-Action@v4.3.5) braucht `.ftp-deploy-sync-state.json` auf dem Server → nie löschen

## 6. Was Milos bei rs gut fand
Modernes Design mit dunklen Akzenten, Video auch am Handy, stabiles Auto-Deploy, Formular per Klick. Kein Hell/Dunkel-Schalter (Header zu voll), bewusst so entschieden.

---

## 7. Offene Fragen an Milos/Kunde (vor dem Start)

1. Welche **Telefonnummer** ist Haupt-/WhatsApp-Nummer? (+43 676 3306650 / +43 676 4206012 / +43 5372 65586)
2. Welche **E-Mail** empfängt Anfragen: `office@reinigung-kufstein.tirol` oder eine Adresse auf `kufsteiner-gebaeudereinigung.at`? (Absender des Mailers muss zur Hosting-Domain passen, wegen SPF)
3. **Einsatzgebiet** in Tirol (z. B. Kufstein, Wörgl, Kitzbühel, Kufsteinerland, Innsbruck?)
4. Gibt es wirklich **24/7**-Service?
5. **Öffnungszeiten**, Gründungsjahr, UID-Nummer, Gewerbe (GISA), Geschäftsführer für das Impressum
6. Stimmen alle **15 Leistungen** (inkl. Trockeneisstrahlen + Ozon)?
7. Echte Zahlen/Bewertungen vorhanden? Sonst keine Zahlen erfinden
8. www oder ohne www? Läuft die Domain schon auf SkyHosting (Transfer von Herold abgeschlossen)?
9. Social-Media-Links (Facebook/Instagram für AT?), Google-Business-Profil vorhanden?
