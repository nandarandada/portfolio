/**
 * Imprint (Impressum, § 5 DDG) and privacy policy (Datenschutzerklärung, GDPR).
 *
 * Written from what the site actually does (checked 2026-12-03; hosting on Cloudflare added 2026-12-07,
 * its EU–US Data Privacy Framework compliance taken from Cloudflare's privacy policy): no cookies, no analytics or
 * tracking, no embeds, fonts served from the site itself, the only browser storage is the scroll
 * position in sessionStorage, the demo email fields in two case studies send nothing, and email
 * goes to a Gmail address. Update the text if any of that changes.
 *
 * Fields left `undefined` are facts the site doesn't know yet; the page marks them "to be
 * completed" until they are filled in here. This is a starting point, not legal advice: have it
 * checked (a lawyer, or a generator such as e-recht24) before publishing.
 *
 * German is the legally relevant version; English is shown on every other language.
 */

export const legalDetails = {
  name: 'Fernanda Rosa',
  business: 'Frosa',
  /** Street and number, e.g. 'Hauptstraße 1' — required for the imprint. */
  street: 'Husarenstraße 20' as string | undefined,
  /** Postcode and city, e.g. '69117 Heidelberg' — required for the imprint. */
  city: '69121 Heidelberg' as string | undefined,
  country: { de: 'Deutschland', en: 'Germany' },
  email: 'f.rosa.design@gmail.com',
  /** VAT ID (USt-IdNr.), only if there is one; leave undefined otherwise and the line is left out. */
  vatId: undefined as string | undefined,
  /** The company that hosts the site, with its address, e.g. 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA'. */
  host: 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA' as string | undefined,
  /** The month the privacy policy was last checked against the site. */
  updated: { de: 'Dezember 2026', en: 'December 2026' },
};

export type LegalBlock = { title: string; paragraphs: (string | LegalPart[])[] };
/** A paragraph built from text and the details above (so a missing one can be marked). */
export type LegalPart = string | { field: 'address' | 'email' | 'host' | 'vatId' };

type LegalText = { title: string; intro?: string; blocks: LegalBlock[] };

export const imprint: Record<'de' | 'en', LegalText> = {
  de: {
    title: 'Impressum',
    blocks: [
      { title: 'Angaben gemäß § 5 DDG', paragraphs: [[{ field: 'address' }]] },
      { title: 'Kontakt', paragraphs: [['E-Mail: ', { field: 'email' }]] },
      { title: 'Umsatzsteuer-ID', paragraphs: [['Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: ', { field: 'vatId' }]] },
      { title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', paragraphs: [[{ field: 'address' }]] },
      {
        title: 'Verbraucherstreitbeilegung',
        paragraphs: ['Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'],
      },
      {
        title: 'Inhalte und Rechte',
        paragraphs: [
          'Die gezeigten Projekte entstanden für die jeweils genannten Kundinnen und Kunden. Marken, Logos und Produktnamen gehören ihren jeweiligen Inhaberinnen und Inhabern. Fiktive Beispiele sind auf den Seiten als solche gekennzeichnet.',
        ],
      },
    ],
  },
  en: {
    title: 'Imprint',
    intro: 'The legal notice required for German websites (Impressum). The German version is the binding one.',
    blocks: [
      { title: 'Information under § 5 DDG', paragraphs: [[{ field: 'address' }]] },
      { title: 'Contact', paragraphs: [['Email: ', { field: 'email' }]] },
      { title: 'VAT ID', paragraphs: [['VAT identification number under § 27 a UStG: ', { field: 'vatId' }]] },
      { title: 'Responsible for the content under § 18 (2) MStV', paragraphs: [[{ field: 'address' }]] },
      {
        title: 'Consumer dispute resolution',
        paragraphs: ['I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.'],
      },
      {
        title: 'Content and rights',
        paragraphs: [
          'The projects shown were made for the clients named on each page. Brands, logos and product names belong to their owners. Fictional examples are marked as such on the pages.',
        ],
      },
    ],
  },
};

export const privacy: Record<'de' | 'en', LegalText> = {
  de: {
    title: 'Datenschutz',
    intro: 'Diese Website sammelt so wenig wie möglich: keine Cookies, keine Analyse, kein Tracking, keine eingebetteten Inhalte von Dritten.',
    blocks: [
      { title: 'Verantwortliche', paragraphs: [[{ field: 'address' }], ['E-Mail: ', { field: 'email' }]] },
      {
        title: 'Hosting und Server-Logfiles',
        paragraphs: [
          ['Diese Website wird gehostet bei: ', { field: 'host' }, '.'],
          'Beim Aufruf einer Seite übermittelt Ihr Browser technisch notwendige Daten an den Server: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem. Der Hosting-Anbieter speichert sie in Logfiles, um die Website sicher und stabil auszuliefern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Betrieb). Die Daten werden nicht mit anderen Daten zusammengeführt.',
          'Der Hosting-Anbieter Cloudflare, Inc. hat seinen Sitz in den USA; die Daten können daher auch in den USA verarbeitet werden. Die Übermittlung stützt sich auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework (Art. 45 DSGVO), nach dem Cloudflare zertifiziert ist.',
        ],
      },
      {
        title: 'Schriften',
        paragraphs: ['Alle Schriften werden von dieser Website selbst geladen. Es besteht keine Verbindung zu Google Fonts oder anderen Schriftanbietern.'],
      },
      {
        title: 'Speicherung im Browser',
        paragraphs: [
          'Die Website setzt keine Cookies. Sie speichert nur die Scrollposition jeder Seite im Session Storage Ihres Browsers, damit Sie beim Zurückgehen an derselben Stelle landen. Diese Angabe verlässt Ihr Gerät nicht und wird gelöscht, wenn Sie den Tab schließen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.',
        ],
      },
      {
        title: 'Kontakt per E-Mail',
        paragraphs: [
          'Wenn Sie mir schreiben, verarbeite ich Ihre Nachricht und Ihre Kontaktdaten, um zu antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Die E-Mail-Adresse wird über Gmail (Google) betrieben; Ihre Nachricht wird dort gespeichert. Ich lösche sie, wenn sie nicht mehr benötigt wird und keine Aufbewahrungspflicht besteht.',
        ],
      },
      {
        title: 'Formulare in den Fallstudien',
        paragraphs: ['Die E-Mail-Felder in den Fallstudien sind Demonstrationen. Sie prüfen die Eingabe nur im Browser und senden nichts.'],
      },
      {
        title: 'Links zu anderen Websites',
        paragraphs: [
          'Links zu LinkedIn, Instagram, Behance und Websites von Kundinnen und Kunden werden erst beim Anklicken geöffnet. Dann gelten die Datenschutzbestimmungen der jeweiligen Anbieter.',
        ],
      },
      {
        title: 'Ihre Rechte',
        paragraphs: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Schreiben Sie dazu an die oben genannte E-Mail-Adresse. Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy',
    intro: 'This website collects as little as possible: no cookies, no analytics, no tracking, no embedded third-party content. The German version is the binding one.',
    blocks: [
      { title: 'Controller', paragraphs: [[{ field: 'address' }], ['Email: ', { field: 'email' }]] },
      {
        title: 'Hosting and server logs',
        paragraphs: [
          ['This website is hosted by: ', { field: 'host' }, '.'],
          'When you open a page, your browser sends technically necessary data to the server: IP address, date and time, the page requested, referrer, browser and operating system. The hosting provider keeps them in log files to deliver the site securely and reliably. The legal basis is Art. 6(1)(f) GDPR (a legitimate interest in secure operation). The data is not combined with other data.',
          'The hosting provider, Cloudflare, Inc., is based in the USA, so the data may also be processed there. The transfer relies on the EU Commission’s adequacy decision for the EU–US Data Privacy Framework (Art. 45 GDPR), under which Cloudflare is certified.',
        ],
      },
      { title: 'Fonts', paragraphs: ['All fonts are loaded from this website itself. There is no connection to Google Fonts or any other font service.'] },
      {
        title: 'Storage in your browser',
        paragraphs: [
          'The site sets no cookies. It only keeps each page’s scroll position in your browser’s session storage, so going back returns you to the same place. This never leaves your device and is deleted when you close the tab. The legal basis is § 25(2) no. 2 TDDDG.',
        ],
      },
      {
        title: 'Contact by email',
        paragraphs: [
          'If you write to me, I process your message and contact details to reply (Art. 6(1)(b) or (f) GDPR). The email address runs on Gmail (Google), where your message is stored. I delete it when it is no longer needed and no retention duty applies.',
        ],
      },
      {
        title: 'Forms in the case studies',
        paragraphs: ['The email fields in the case studies are demonstrations. They only check the input in your browser and send nothing.'],
      },
      {
        title: 'Links to other websites',
        paragraphs: ['Links to LinkedIn, Instagram, Behance and clients’ websites only open when clicked. Those providers’ privacy policies then apply.'],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You have the right of access, rectification, erasure, restriction of processing, data portability and objection (Art. 15 to 21 GDPR). Write to the email address above. You can also complain to a data protection supervisory authority, for example the State Commissioner for Data Protection and Freedom of Information of Baden-Württemberg.',
        ],
      },
    ],
  },
};
