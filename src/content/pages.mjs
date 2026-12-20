// Seiteninhalte: Startseite, Über uns, FAQ, Rechtliches (DE / EN)
import { SITE } from './site.mjs';
import { SERVICES } from './services.mjs';

const COUNT = String(SERVICES.length);
const A = SITE.address;
const mail = (m) => `<a href="mailto:${m}">${m}</a>`;
const ext = (href, text) => `<a href="${href}" rel="noopener" target="_blank">${text}</a>`;

export const HOME = {
  de: {
    title: 'Gebäudereinigung Kufstein – Meisterbetrieb | Kufsteiner GmbH',
    desc: 'Gebäudereinigung in Kufstein und Umgebung: Fassaden, Fenster, Büros, Hotels, Ferienwohnungen, Trockeneisstrahlen. Meisterbetrieb seit 2006. Jetzt anfragen.',
    eyebrow: 'Gebäudereinigung · Kufstein · seit 2006',
    h1: ['Ihr ', 'Meisterbetrieb', ' für Sauberkeit, die begeistert.'],
    lead: 'Ihr Meisterbetrieb für Denkmal-, Fassaden- und Gebäudereinigung in Kufstein – familiär geführt. Mit über 20 Jahren Erfahrung reinigen wir Büros, Hotels, Wohnanlagen, Ferienwohnungen und Privathäuser – gründlich und verlässlich.',
    trust: ['Meisterbetrieb aus Kufstein', '20+ Jahre Erfahrung', 'Kostenloses Angebot'],
    badge: ['Meisterbetrieb', 'seit 2006'],
    servicesEyebrow: 'Unsere Leistungen',
    servicesTitle: 'Alles für ein sauberes Objekt – aus einer Hand',
    servicesLead: 'Von der wöchentlichen Büroreinigung bis zum Trockeneisstrahlen: Wählen Sie eine Leistung und sehen Sie, was enthalten ist.',
    whyEyebrow: 'Warum Kufsteiner',
    whyTitle: 'Ein Meisterbetrieb, der seine Region kennt',
    whyText: 'Streusplitt im Frühjahr, Wechseltage in der Hochsaison, Algen an der Nordfassade: Als Familienbetrieb sind wir in Kufstein zu Hause und wissen, was Gebäude hier brauchen. Sie sprechen direkt mit uns, bekommen ein klares Angebot und fixe Termine.',
    why: [
      ['shield-check', 'Verlässlich', 'Klares Angebot, fixe Termine und ein fester Ansprechpartner.'],
      ['landmark', 'Meisterbetrieb', 'Fachwissen und Erfahrung mit Fassaden, Naturstein und historischen Objekten.'],
      ['leaf', 'Materialschonend', 'Reinigungsmittel aus der EU, passend zur Oberfläche.'],
      ['users', 'Persönlich', 'Wir schauen uns Ihr Objekt an und planen die Reinigung danach.'],
    ],
    processEyebrow: 'So arbeiten wir',
    processTitle: 'In 4 Schritten zum sauberen Objekt',
    process: [
      ['mouse-pointer-click', 'Anfrage in 60 Sekunden', 'Klicken Sie an, was Sie brauchen – per Formular oder WhatsApp.'],
      ['clipboard-check', 'Kostenlose Einschätzung', 'Wir melden uns, besichtigen bei Bedarf und senden ein Angebot.'],
      ['calendar-days', 'Termin nach Wunsch', 'Wir planen so, dass Ihr Alltag oder Betrieb weiterläuft.'],
      ['badge-check', 'Gemeinsame Kontrolle', 'Am Ende prüfen wir das Ergebnis mit Ihnen.'],
    ],
    quoteEyebrow: 'Kostenloses Angebot',
    faqEyebrow: 'Fragen',
    faqTitle: 'Häufige Fragen',
    allFaq: 'Alle Fragen',
    kband: ['Aus Kufstein', 'Zuhause unter der Festung – seit 2006', 'Wir sind ein Kufsteiner Meisterbetrieb: kurze Wege, schnelle Termine und Ansprechpartner, die Sie persönlich kennen.', 'Festung Kufstein über der Altstadt'],
    areaEyebrow: 'Einsatzgebiet',
    areaTitle: 'Kufstein und Umgebung',
    areaText: 'Wir arbeiten in Kufstein, im Tiroler Unterland und in der Region Wilder Kaiser. Ihr Ort ist nicht dabei? Fragen Sie einfach nach.',
  },
  en: {
    title: 'Master-Certified Cleaning Company in Kufstein | Kufsteiner GmbH',
    desc: 'Professional cleaning in Kufstein and the surrounding area: facades, windows, offices, hotels, holiday apartments, dry ice blasting. Master-certified, since 2006.',
    eyebrow: 'Building cleaning · Kufstein · since 2006',
    h1: ['', 'Master-certified', ' cleaning that impresses.'],
    lead: 'Your master-certified family business (Meisterbetrieb) for monument, facade and building cleaning in Kufstein. With over 20 years of experience we clean offices, hotels, residential complexes, holiday apartments and private homes – thoroughly and reliably.',
    trust: ['Austrian Meisterbetrieb', '20+ years of experience', 'Free quote'],
    badge: ['Meisterbetrieb', 'since 2006'],
    servicesEyebrow: 'Our services',
    servicesTitle: 'Everything for a clean property – from one provider',
    servicesLead: 'From weekly office cleaning to dry ice blasting: pick a service and see what is included.',
    whyEyebrow: 'Why Kufsteiner',
    whyTitle: 'A master-certified business that knows its region',
    whyText: 'Grit in spring, changeover days in high season, algae on the north facade: Kufstein is our home and we know what buildings here need. You talk to us directly and get a clear quote and fixed appointments.',
    why: [
      ['shield-check', 'Reliable', 'Clear quote, fixed appointments and one contact person.'],
      ['landmark', 'Master-certified', 'Expertise and experience with facades, natural stone and historic properties.'],
      ['leaf', 'Gentle on materials', 'EU cleaning products matched to the surface.'],
      ['users', 'Personal', 'We look at your property and plan the cleaning around it.'],
    ],
    processEyebrow: 'How we work',
    processTitle: 'A clean property in 4 steps',
    process: [
      ['mouse-pointer-click', 'Request in 60 seconds', 'Click what you need – via form or WhatsApp.'],
      ['clipboard-check', 'Free assessment', 'We get back to you, visit if needed and send a quote.'],
      ['calendar-days', 'Scheduled for you', 'We plan so that your daily life or business carries on.'],
      ['badge-check', 'Joint check', 'At the end we check the result together with you.'],
    ],
    quoteEyebrow: 'Free quote',
    faqEyebrow: 'Questions',
    faqTitle: 'Frequently asked questions',
    allFaq: 'All questions',
    kband: ['From Kufstein', 'At home below the fortress – since 2006', 'We are a Kufstein Meisterbetrieb: short distances, quick appointments and people you know personally.', 'Kufstein Fortress above the old town'],
    areaEyebrow: 'Service area',
    areaTitle: 'Kufstein and the surrounding area',
    areaText: 'We work in Kufstein, the Tyrolean Unterland and the Wilder Kaiser region. Your town is not listed? Just ask.',
  },
};

export const ABOUT = {
  de: {
    title: 'Über uns – Meisterbetrieb aus Kufstein | Kufsteiner GmbH',
    desc: 'Die Kufsteiner GmbH ist ein familiär geführter Meisterbetrieb für Denkmal-, Fassaden- und Gebäudereinigung in Kufstein, Tirol. Lernen Sie uns kennen.',
    eyebrow: 'Über uns',
    h1: 'Ihr Meisterbetrieb aus Kufstein',
    lead: 'Sauberkeit, die Geschichte bewahrt – seit 2006.',
    story: [
      ['Wer wir sind', 'Die Kufsteiner Denkmal-, Fassaden- und Gebäudereinigung GmbH ist ein familiär geführter Meisterbetrieb mit Sitz in der Kaiserjägerstraße in Kufstein. Fassaden und Denkmäler stehen schon im Firmennamen. Heute bieten wir viel mehr: von der Büroreinigung über Hotels und Ferienwohnungen bis zum Trockeneisstrahlen.'],
      ['Wie wir arbeiten', 'Wir sehen uns jedes Objekt einzeln an, machen einen klaren Plan und führen ihn gründlich aus. Dabei setzen wir auf moderne Maschinen und Reinigungsmittel aus der EU, die zum Material passen. Unser Ziel ist Sauberkeit, die anhält – nicht nur ein kurzer Effekt.'],
    ],
    valuesTitle: 'Darauf können Sie sich verlassen',
    values: [
      ['shield-check', 'Zuverlässigkeit', 'Wir kommen, wenn wir es sagen, und machen, was vereinbart ist.'],
      ['award', 'Qualität', 'Gründliche Arbeit vom Meisterbetrieb und eine Kontrolle am Ende jedes Auftrags.'],
      ['leaf', 'Verantwortung', 'Schonender Umgang mit Materialien und Umwelt.'],
      ['hand-heart', 'Vertrauen', 'Wir behandeln Ihre Räume wie unsere eigenen – diskret und respektvoll.'],
    ],
    placesTitle: 'Kufstein und Kruševac',
    places: [['kufstein-bg', 'Kufstein, Österreich', 'Unser Sitz und unser Einsatzgebiet.'], ['krusevac', 'Kruševac, Serbien', `Standort unseres Schwesterunternehmens <a href="${SITE.rs.url}" target="_blank" rel="noopener">Kufsteiner d.o.o.</a>`]],
    facts: [['2006', 'gegründet in Kufstein'], ['20+', 'Jahre Erfahrung'], [COUNT, 'Leistungsbereiche'], ['2', 'Länder: Österreich und Serbien']],
  },
  en: {
    title: 'About us – Meisterbetrieb from Kufstein | Kufsteiner GmbH',
    desc: 'Kufsteiner GmbH is a master-certified family business for monument, facade and building cleaning in Kufstein, Tyrol. Get to know us and how we work.',
    eyebrow: 'About us',
    h1: 'Your master-certified business from Kufstein',
    lead: 'Cleanliness that preserves history – since 2006.',
    story: [
      ['Who we are', 'Kufsteiner Denkmal-, Fassaden- und Gebäudereinigung GmbH is a master-certified family business (Austrian “Meisterbetrieb”) based in Kaiserjägerstraße in Kufstein. Monuments and facades are in our company name; today we offer much more: from office cleaning, hotels and holiday apartments to dry ice blasting.'],
      ['How we work', 'We look at every property individually, make a clear plan and carry it out thoroughly. We rely on modern machines and EU cleaning products that suit the material. Our goal is cleanliness that lasts – not just a short-lived effect.'],
    ],
    valuesTitle: 'What you can rely on',
    values: [
      ['shield-check', 'Reliability', 'We arrive when we say and do what we agreed.'],
      ['award', 'Quality', 'Master-certified, thorough work and a check at the end of every job.'],
      ['leaf', 'Responsibility', 'Care for materials and the environment.'],
      ['hand-heart', 'Trust', 'We treat your space like our own – discreetly and respectfully.'],
    ],
    placesTitle: 'Kufstein and Kruševac',
    places: [['kufstein-bg', 'Kufstein, Austria', 'Our home and service area.'], ['krusevac', 'Kruševac, Serbia', `Home of our sister company <a href="${SITE.rs.url}" target="_blank" rel="noopener">Kufsteiner d.o.o.</a>`]],
    facts: [['2006', 'founded in Kufstein'], ['20+', 'years of experience'], [COUNT, 'service areas'], ['2', 'countries: Austria and Serbia']],
  },
};

export const FAQ = {
  de: {
    title: 'Häufige Fragen zur Reinigung | Kufsteiner GmbH Kufstein',
    desc: 'Antworten zu Kosten, Einsatzgebiet, Terminen, Reinigungsmitteln und regelmäßiger Reinigung für Firmen und Wohnanlagen. Kufsteiner GmbH, Kufstein.',
    eyebrow: 'FAQ',
    h1: 'Was Sie vor der Reinigung wissen sollten',
    lead: 'Ihre Frage ist nicht dabei? Rufen Sie an oder senden Sie uns eine Anfrage.',
    items: [
      ['Was kostet eine Reinigung in Kufstein?', 'Der Preis hängt von Leistung, Fläche, Zustand und Häufigkeit ab. Deshalb bekommen Sie ein individuelles Angebot – kostenlos und unverbindlich. Die Anfrage über das Formular dauert rund 60 Sekunden.'],
      ['In welchen Orten sind Sie tätig?', `In Kufstein und Umgebung, zum Beispiel in ${SITE.areas.slice(1, -1).join(', ')} und ${SITE.areas.at(-1)}. Liegt Ihr Objekt woanders in Tirol, fragen Sie bitte an.`],
      ['Wie schnell bekomme ich einen Termin?', 'Das hängt von Umfang und Saison ab. Wenn es eilt, wählen Sie im Formular „Dringend“ oder rufen Sie an. Dann suchen wir den nächstmöglichen Termin.'],
      ['Wann sind Sie erreichbar?', 'Montag bis Freitag von 08:00 bis 17:00 Uhr. Eine Anfrage über das Formular können Sie jederzeit senden. Arbeiten am Wochenende oder außerhalb der Bürozeiten sind nach Vereinbarung möglich.'],
      ['Bringen Sie Geräte und Reinigungsmittel mit?', 'Ja. Wir bringen Maschinen, Geräte und passende Reinigungsmittel mit. Bei manchen Arbeiten brauchen wir vor Ort Strom und Wasser.'],
      ['Arbeiten Sie auch für Hausverwaltungen und Firmen?', 'Ja. Für Büros, Betriebe und Wohnanlagen vereinbaren wir eine regelmäßige Reinigung mit festem Umfang und festen Abständen.'],
      ['Kommen Sie vor dem Angebot vorbei?', 'Bei größeren oder besonderen Arbeiten sehen wir uns das Objekt kostenlos an. Bei kleineren Aufträgen genügen oft ein paar Fotos per WhatsApp.'],
      ['Was bringt mir ein Meisterbetrieb?', 'Die Denkmal-, Fassaden- und Gebäudereinigung ist in Österreich ein reglementiertes Handwerk. Als Meisterbetrieb kennen wir Materialien, Reinigungsmittel und Verfahren und wählen aus, was zu Ihrer Oberfläche passt.'],
      ['Was ist Trockeneisstrahlen?', 'Dabei werden Pellets aus gefrorenem CO₂ mit Druckluft auf eine Oberfläche gestrahlt. Fett, Farbe oder Ruß platzen ab, das Eis verdampft. Es bleiben weder Wasser noch Strahlmittel zurück.'],
    ],
  },
  en: {
    title: 'Cleaning FAQ | Kufsteiner GmbH Kufstein',
    desc: 'Answers about cost, service area, appointments, cleaning products and regular cleaning for companies and residential buildings. Kufsteiner GmbH, Kufstein.',
    eyebrow: 'FAQ',
    h1: 'What you should know before we clean',
    lead: 'Your question is not listed? Call us or send a request.',
    items: [
      ['How much does cleaning in Kufstein cost?', 'The price depends on the service, area, condition and frequency. That is why you receive an individual quote – free and without obligation. The online request takes about 60 seconds.'],
      ['Which towns do you serve?', `Kufstein and the surrounding area, for example ${SITE.areas.slice(1, -1).join(', ')} and ${SITE.areas.at(-1)}. If your property is elsewhere in Tyrol, please ask.`],
      ['How quickly can I get an appointment?', 'That depends on the scope and the season. If it is urgent, choose “Urgent” in the form or call us and we will look for the next available slot.'],
      ['When can I reach you?', 'Monday to Friday from 08:00 to 17:00. You can send a request via the form at any time. Work on weekends or outside office hours is possible by arrangement.'],
      ['Do you bring equipment and cleaning products?', 'Yes. We bring machines, equipment and suitable cleaning products. For some jobs we need electricity and water on site.'],
      ['Do you work for property managers and companies?', 'Yes. For offices, businesses and residential complexes we agree on regular cleaning with a fixed scope and fixed intervals.'],
      ['Do you visit before quoting?', 'For larger or special jobs we look at the property free of charge. For smaller ones a few photos via WhatsApp are often enough.'],
      ['What is a Meisterbetrieb?', 'It is the Austrian term for a business run to master craftsman level. Monument, facade and building cleaning is a regulated trade in Austria. We know materials, products and methods and choose what suits your surface.'],
      ['What is dry ice blasting?', 'Pellets of frozen CO₂ are blasted onto a surface with compressed air. Grease, paint or soot flake off and the ice evaporates. Neither water nor blasting media are left behind.'],
    ],
  },
};

// ---------------------------------------------------------------------------
// Rechtliches – Abschnitte als [Überschrift, HTML]
// ---------------------------------------------------------------------------
const phoneList = (l) => SITE.phones.map((p) => `<li>${p.label[l]}: <a href="tel:${p.tel}">${p.display}</a></li>`).join('');
const controller = (l) => `<p><strong>${SITE.legalName}</strong><br>${A.street}, ${A.zip} ${A.city}, ${l === 'de' ? 'Österreich' : 'Austria'}<br>${l === 'de' ? 'E-Mail' : 'Email'}: ${mail(SITE.email)}<br>${l === 'de' ? 'Telefon' : 'Phone'}: <a href="tel:${SITE.phone}">${SITE.phoneIntl}</a></p>`;
const RIS = ext('https://www.ris.bka.gv.at', 'www.ris.bka.gv.at');
const DSB = ext('https://www.dsb.gv.at', 'www.dsb.gv.at');

export const IMPRINT = {
  de: {
    title: 'Impressum | Kufsteiner GmbH', h1: 'Impressum',
    desc: 'Impressum der Kufsteiner Denkmal-, Fassaden- und Gebäudereinigung GmbH, Kufstein: Firmenbuch, UID, Kontakt und Offenlegung.',
    sections: [
      ['Informationen gemäß § 5 ECG, § 14 UGB, § 63 GewO und § 25 MedienG', `<p><strong>${SITE.legalName}</strong><br>${A.street}<br>${A.zip} ${A.city}, Österreich</p>`],
      ['Kontakt', `<ul>${phoneList('de')}<li>E-Mail: ${mail(SITE.email)}</li><li>E-Mail: ${mail(SITE.email2)}</li></ul>`],
      ['Unternehmensdaten', `<ul><li>Rechtsform: Gesellschaft mit beschränkter Haftung (GmbH)</li><li>Sitz: ${A.city}</li><li>Firmenbuchnummer: ${SITE.fn}</li><li>Firmenbuchgericht: ${SITE.court}</li><li>UID-Nummer: ${SITE.uid}</li><li>Geschäftsführung: ${SITE.ceo}</li><li>Unternehmensgegenstand: Denkmal-, Fassaden- und Gebäudereinigung</li></ul>`],
      ['Gewerbe und Aufsicht', `<ul><li>Mitglied der Wirtschaftskammer Tirol</li><li>Gewerbebehörde: Bezirkshauptmannschaft Kufstein</li><li>Anwendbare Vorschriften: Gewerbeordnung 1994 (GewO), abrufbar unter ${RIS}</li><li>Verleihungsstaat: Österreich</li></ul>`],
      ['Offenlegung gemäß § 25 Mediengesetz', `<p>Medieninhaber und Herausgeber: ${SITE.legalName}, ${A.city}.</p><p>Grundlegende Richtung: Information über das Unternehmen und seine Reinigungsleistungen.</p>`],
      ['Haftung für Inhalte und Links', '<p>Wir erstellen die Inhalte dieser Website mit Sorgfalt, übernehmen aber keine Gewähr für Vollständigkeit, Richtigkeit und Aktualität. Für Inhalte verlinkter externer Websites sind deren Betreiber verantwortlich. Werden uns Rechtsverletzungen bekannt, entfernen wir den Link umgehend.</p>'],
      ['Urheberrecht und Bildnachweis', '<p>Texte, Grafiken, Logo und Gestaltung dieser Website sind urheberrechtlich geschützt. Eine Verwendung über die gesetzlichen Grenzen hinaus braucht unsere schriftliche Zustimmung. Ein Teil der Fotos stammt von Pexels und Pixabay.</p>'],
    ],
  },
  en: {
    title: 'Imprint | Kufsteiner GmbH', h1: 'Imprint',
    desc: 'Imprint of Kufsteiner Denkmal-, Fassaden- und Gebäudereinigung GmbH, Kufstein: company register, VAT ID, contact and disclosure.',
    sections: [
      ['Information under Austrian law (§ 5 ECG, § 14 UGB, § 63 GewO, § 25 MedienG)', `<p><strong>${SITE.legalName}</strong><br>${A.street}<br>${A.zip} ${A.city}, Austria</p>`],
      ['Contact', `<ul>${phoneList('en')}<li>Email: ${mail(SITE.email)}</li><li>Email: ${mail(SITE.email2)}</li></ul>`],
      ['Company details', `<ul><li>Legal form: limited liability company (GmbH)</li><li>Registered office: ${A.city}</li><li>Company register number: ${SITE.fn}</li><li>Register court: ${SITE.court}</li><li>VAT ID: ${SITE.uid}</li><li>Management: ${SITE.ceo}</li><li>Business: cleaning of monuments, facades and buildings</li></ul>`],
      ['Trade and supervision', `<ul><li>Member of the Tyrolean Economic Chamber (Wirtschaftskammer Tirol)</li><li>Trade authority: Bezirkshauptmannschaft Kufstein</li><li>Applicable regulations: Austrian Trade Act 1994 (GewO), available at ${RIS}</li><li>Country of award: Austria</li></ul>`],
      ['Disclosure under § 25 Austrian Media Act', `<p>Media owner and publisher: ${SITE.legalName}, ${A.city}.</p><p>Purpose: information about the company and its cleaning services.</p>`],
      ['Liability for content and links', '<p>We create the content of this website with care but accept no liability for completeness, accuracy or timeliness. The operators of linked external websites are responsible for their content. If we become aware of an infringement, we remove the link immediately.</p>'],
      ['Copyright and image credits', '<p>Texts, graphics, logo and design of this website are protected by copyright. Any use beyond what the law permits requires our written consent. Some of the photos are from Pexels and Pixabay.</p>'],
    ],
  },
};

export const PRIVACY = {
  de: {
    title: 'Datenschutzerklärung | Kufsteiner GmbH', h1: 'Datenschutzerklärung',
    desc: 'Datenschutzerklärung der Kufsteiner GmbH: welche Daten diese Website verarbeitet, wofür, auf welcher Rechtsgrundlage und welche Rechte Sie haben.',
    sections: [
      ['1. Verantwortlicher', controller('de')],
      ['2. Keine Cookies, kein Tracking', '<p>Diese Website verwendet <strong>keine Cookies für Tracking, Analyse oder Werbung</strong>. Schriften, Bilder und Skripte kommen von unserem eigenen Webserver.</p><p>Das Anfrageformular speichert Ihre Eingaben vorübergehend im Browser (sessionStorage), damit sie beim Neuladen nicht verloren gehen. Diese Daten werden beim Schließen des Tabs oder nach dem Absenden gelöscht.</p>'],
      ['3. Server-Logfiles', '<p>Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technische Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Angaben zum Browser. Das ist für den sicheren und stabilen Betrieb nötig. Rechtsgrundlage ist unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).</p>'],
      ['4. Anfrageformular, E-Mail und Telefon', '<p>Bei einer Anfrage verarbeiten wir Ihre Angaben: Name, Telefon und/oder E-Mail, Ort, gewählte Leistungen, Art und Größe des Objekts, Wunschtermin und Anmerkung. Wir verwenden sie, um zu antworten und ein Angebot zu erstellen. Rechtsgrundlage sind vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO).</p><p>Die Anfrage wird per E-Mail an unsere Postfächer gesendet und zusätzlich als Sicherung auf dem Webserver gespeichert. Geben Sie eine E-Mail-Adresse an, erhalten Sie eine Bestätigung. Zum Schutz vor Missbrauch speichern wir vorübergehend einen gekürzten Hash-Wert Ihrer IP-Adresse (Art. 6 Abs. 1 lit. f DSGVO).</p><p>Wir speichern Anfragen so lange, wie es für die Bearbeitung nötig ist. Kommt ein Auftrag zustande, gelten die gesetzlichen Aufbewahrungsfristen, insbesondere sieben Jahre nach § 132 BAO.</p>'],
      ['5. Hosting und Empfänger', `<p>Die Website wird beim Anbieter SkyHosting (Serbien) betrieben. Nach Angaben des Anbieters liegen die Daten in Rechenzentren innerhalb der EU (Scaleway, Frankreich und Niederlande). Zugriff auf Ihre Daten haben außerdem die Anbieter unserer E-Mail-Postfächer. Wir verkaufen Ihre Daten nicht und geben sie nicht für Werbung weiter.</p>`],
      ['6. WhatsApp', '<p>Wenn Sie uns über WhatsApp schreiben, öffnet sich die App bzw. Website von WhatsApp. Dort verarbeitet WhatsApp Ireland Limited Ihre Daten nach eigenen Bestimmungen. Sie können uns jederzeit stattdessen anrufen, eine E-Mail schreiben oder das Formular verwenden.</p>'],
      ['7. Google Maps', '<p>Die Karte wird <strong>erst nach Ihrem Klick auf „Karte anzeigen“</strong> geladen. Dann werden Daten wie Ihre IP-Adresse an Google übertragen, auch in die USA. Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO).</p>'],
      ['8. Ihre Rechte', `<p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung können Sie jederzeit für die Zukunft widerrufen. Schreiben Sie dazu an ${mail(SITE.email)}.</p><p>Außerdem können Sie sich bei der Aufsichtsbehörde beschweren: Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien, ${DSB}.</p>`],
      ['9. Sicherheit', '<p>Die Website wird ausschließlich verschlüsselt über HTTPS übertragen.</p>'],
    ],
  },
  en: {
    title: 'Privacy policy | Kufsteiner GmbH', h1: 'Privacy policy',
    desc: 'Privacy policy of Kufsteiner GmbH: which data this website processes, why, on what legal basis and what rights you have.',
    sections: [
      ['1. Controller', controller('en')],
      ['2. No cookies, no tracking', '<p>This website uses <strong>no cookies for tracking, analytics or advertising</strong>. Fonts, images and scripts come from our own web server.</p><p>The quote form temporarily stores your entries in the browser (sessionStorage) so they are not lost when you reload. This data is deleted when you close the tab or after sending.</p>'],
      ['3. Server log files', '<p>When you visit the website, our hosting provider processes technical data: IP address, date and time, requested page and browser details. This is necessary for secure and stable operation. The legal basis is our legitimate interest (Art. 6(1)(f) GDPR).</p>'],
      ['4. Quote form, email and phone', '<p>When you send a request we process the data you enter: name, phone and/or email, town, selected services, type and size of the property, preferred timing and note. We use it to reply and prepare a quote. The legal basis is pre-contractual measures (Art. 6(1)(b) GDPR).</p><p>The request is sent to our mailboxes by email and also stored on the web server as a backup. If you provide an email address, you will receive a confirmation. To prevent abuse we temporarily store a truncated hash of your IP address (Art. 6(1)(f) GDPR).</p><p>We keep requests for as long as needed to handle them. If an order results, statutory retention periods apply, in particular seven years under § 132 of the Austrian Federal Fiscal Code (BAO).</p>'],
      ['5. Hosting and recipients', '<p>The website is hosted by SkyHosting (Serbia). According to the provider, the data is stored in data centres within the EU (Scaleway, France and the Netherlands). The providers of our mailboxes also have access to your data. We do not sell your data or share it for advertising.</p>'],
      ['6. WhatsApp', '<p>If you message us via WhatsApp, the WhatsApp app or website opens. WhatsApp Ireland Limited processes your data there under its own terms. You can always call us, send an email or use the form instead.</p>'],
      ['7. Google Maps', '<p>The map is loaded <strong>only after you click “Show map”</strong>. Data such as your IP address is then transferred to Google, including to the USA. The legal basis is the consent you give by clicking (Art. 6(1)(a) GDPR).</p>'],
      ['8. Your rights', `<p>You have the right to access, rectification, erasure, restriction of processing, data portability and objection. You can withdraw consent at any time for the future. Please write to ${mail(SITE.email)}.</p><p>You can also lodge a complaint with the supervisory authority: Austrian Data Protection Authority, Barichgasse 40–42, 1030 Vienna, ${DSB}.</p>`],
      ['9. Security', '<p>This website is served exclusively over encrypted HTTPS.</p>'],
    ],
  },
};
