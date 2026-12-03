// ============================================================================
// Inhalte / Texte für Rechtliches (Datenschutzerklärung, Cookie-Hinweise)
// ----------------------------------------------------------------------------
// Absichtlich hier und nicht im JSX: Texte können ohne Code-Änderung angepasst
// werden. Absätze sind Arrays aus Bausteinen:
//   'Text'                      → normaler Text
//   { br: true }                → Zeilenumbruch
//   { href, label? }            → Link (extern öffnet in neuem Tab)
//   { strong: 'Text' }          → fett hervorgehoben
// Optional pro Abschnitt: list: [ [parts], ... ] → Aufzählung
//
// WICHTIG: Bei inhaltlichen Änderungen an Einwilligung/Verarbeitung
// CONSENT_VERSION in consent.js erhöhen, damit erneut gefragt wird.
// ============================================================================

const GITHUB_PRIVACY = {
  href: 'https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement',
}
const GOOGLE_PRIVACY = { href: 'https://policies.google.com/privacy' }

// Verantwortlicher – wird in der Datenschutzerklärung UND in den
// Cookie-Einstellungen verwendet, damit beides identisch bleibt.
// Bewusst nur Name + E-Mail (rein private Portfolio-Website, keine
// geschäftsmäßige Nutzung). Wird die Seite kommerziell genutzt, muss laut
// § 5 DDG zusätzlich ein vollständiges Impressum mit Anschrift erscheinen –
// dann `address` wieder ergänzen.
export const VERANTWORTLICHER = {
  name: 'Onur Gökhan Bicer',
  email: 'gokhanbicer@mail.de',
}

// Zuständige Aufsichtsbehörde für den Sitz des Verantwortlichen (Stuttgart,
// Baden-Württemberg). Adresse geprüft am 02.12.2026:
// https://www.baden-wuerttemberg.datenschutz.de/kontakt-aufnehmen/
const AUFSICHTSBEHOERDE = {
  name: 'Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg',
  lines: [
    'Heilbronner Straße 35',
    '70191 Stuttgart',
    'Telefon: 0711 / 61 55 41 – 0',
    'E-Mail: poststelle@lfdi.bwl.de',
  ],
}

export const DATENSCHUTZ = {
  title: 'Datenschutzerklärung',
  stand: '02.12.2026',
  sections: [
    {
      title: '1. Allgemeine Hinweise',
      paragraphs: [
        [
          'Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen (Art. 4 Nr. 1 DSGVO). Diese Datenschutzerklärung informiert Sie gemäß der Datenschutz-Grundverordnung (DSGVO), dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG) und dem Digitale-Dienste-Gesetz (DDG) über die Verarbeitung personenbezogener Daten beim Besuch dieser Website.',
        ],
        [
          'Diese Website ist eine rein persönliche Portfolio-Website. Es findet keine Benutzerregistrierung statt, es werden keine Benutzerkonten geführt und es wird keine eigene Datenbank mit Nutzerdaten betrieben. Personenbezogene Daten werden nur in dem nachfolgend beschriebenen Umfang verarbeitet.',
        ],
      ],
    },
    {
      title: '2. Verantwortliche Stelle',
      paragraphs: [
        [
          'Verantwortlich für die Datenverarbeitung auf dieser Website ist:',
          { br: true },
          VERANTWORTLICHER.name,
          { br: true },
          `E-Mail: ${VERANTWORTLICHER.email}`,
        ],
      ],
    },
    {
      title: '3. Hosting und Bereitstellung der Website',
      paragraphs: [
        [
          'Diese Website wird über GitHub Pages bereitgestellt. Anbieter ist:',
          { br: true },
          'GitHub, Inc.',
          { br: true },
          '88 Colin P. Kelly Jr. Street',
          { br: true },
          'San Francisco, CA 94107',
          { br: true },
          'USA',
        ],
        [
          'Beim Aufruf der Website werden technische Zugriffsdaten (u.\u00a0a. die IP-Adresse des Besuchers) durch den Hosting-Anbieter verarbeitet. GitHub weist darauf hin, dass beim Aufruf von GitHub-Pages-Websites die IP-Adresse des Besuchers aus Sicherheitsgründen protokolliert und gespeichert werden kann. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der sicheren und stabilen Bereitstellung der Website).',
        ],
        [
          'Mit GitHub, Inc. wurde ein Data Processing Addendum (DPA) gemäß Art. 28 DSGVO geschlossen. Die Übermittlung personenbezogener Daten in die USA erfolgt auf Grundlage der Standardvertragsklauseln der EU-Kommission gemäß Art. 46 Abs. 2 lit. c DSGVO bzw. – soweit einschlägig – auf Grundlage des EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission vom 10.07.2023).',
        ],
        ['Weitere Informationen finden Sie in der Datenschutzerklärung von GitHub: ', GITHUB_PRIVACY, '.'],
      ],
    },
    {
      title: '4. Kontaktaufnahme per E-Mail',
      paragraphs: [
        [
          'Auf dieser Website werden direkte E-Mail-Links (mailto:) verwendet. Ein eigenständiges Kontaktformular mit Backend existiert nicht. Beim Anklicken eines E-Mail-Links öffnet sich das auf Ihrem Gerät eingerichtete E-Mail-Programm; die Website selbst versendet dabei keine Nachricht.',
        ],
        [
          'Wenn Sie uns freiwillig eine E-Mail senden, verarbeiten wir die von Ihnen übermittelten personenbezogenen Daten (z.\u00a0B. E-Mail-Adresse, Name und Inhalt der Nachricht) ausschließlich zum Zweck der Bearbeitung und Beantwortung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage mit der Anbahnung oder Durchführung eines Vertragsverhältnisses zusammenhängt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung Ihrer Anfrage).',
        ],
        [
          'Die per E-Mail übermittelten Daten werden gelöscht, sobald die Anfrage abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen (in der Regel spätestens nach 6 Monaten, bei steuerlich relevanten Vorgängen nach den gesetzlichen Fristen von 6 bzw. 10 Jahren).',
        ],
      ],
    },
    {
      title: '5. Google Analytics 4',
      paragraphs: [
        [
          'Diese Website verwendet – nur nach Ihrer ausdrücklichen Einwilligung – Google Analytics 4, einen Webanalysedienst von Google. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland („Google“).',
        ],
        [
          'Google Analytics verwendet Cookies und ähnliche Technologien, die eine Analyse der Benutzung der Website ermöglichen. Die dabei erzeugten Informationen über Ihre Benutzung dieser Website können an einen Server von Google übertragen und dort gespeichert werden. Dabei kann es sich auch um Server in den USA handeln.',
        ],
        [
          'Google Analytics wird ausschließlich nach vorheriger, freiwilliger Einwilligung aktiviert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO sowie, soweit der Zugriff auf Informationen auf Ihrem Endgerät betroffen ist, § 25 Abs. 1 TDDDG. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (siehe Abschnitt „Widerruf der Einwilligung“).',
        ],
        [
          'Im Rahmen von Google Analytics 4 werden insbesondere folgende Daten verarbeitet: gekürzte IP-Adresse (IP-Anonymisierung), ungefährer Standort (Stadt-Ebene), Geräte- und Browserinformationen, Betriebssystem, besuchte Seiten, Verweildauer, Interaktionen sowie technische Informationen zum Zugriff. Eine Weitergabe der Daten an Dritte erfolgt nicht zu Werbezwecken; die Daten werden jedoch durch Google als Auftragsverarbeiter verarbeitet.',
        ],
        [
          'Die Speicherdauer der durch Google Analytics 4 erhobenen Daten beträgt standardmäßig 2 Monate und kann – je nach Konfiguration – bis zu 14 Monate betragen. Nach Ablauf dieser Frist werden die Daten gelöscht bzw. anonymisiert.',
        ],
        [
          'Mit Google wurde ein Auftragsverarbeitungsvertrag (AVV) gemäß Art. 28 DSGVO sowie die Google-Datenverarbeitungsbedingungen geschlossen. Die Übermittlung personenbezogener Daten in die USA erfolgt auf Grundlage der Standardvertragsklauseln der EU-Kommission gemäß Art. 46 Abs. 2 lit. c DSGVO bzw. – soweit einschlägig – auf Grundlage des EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission vom 10.07.2023). Trotz dieser Garantien besteht das Risiko, dass US-amerikanische Behörden auf die übermittelten Daten zugreifen können.',
        ],
        ['Weitere Informationen zum Datenschutz bei Google finden Sie unter: ', GOOGLE_PRIVACY, '.'],
      ],
    },
    {
      title: '6. Cookies und Einwilligungsverwaltung',
      paragraphs: [
        [
          'Diese Website verwendet Cookies und ähnliche Technologien. Wir unterscheiden zwischen technisch notwendigen Technologien und optionalen Analyse-Technologien.',
        ],
        [
          'Technisch notwendige Technologien sind für den Betrieb der Website erforderlich und werden ohne Einwilligung verwendet (§ 25 Abs. 2 Nr. 2 TDDDG). Optionale Analyse-Technologien (Google Analytics 4) werden erst nach Ihrer ausdrücklichen Einwilligung aktiviert (§ 25 Abs. 1 TDDDG i.\u00a0V.\u00a0m. Art. 6 Abs. 1 lit. a DSGVO).',
        ],
        [
          'Ihre Auswahl wird lokal in Ihrem Browser (Local Storage, Schlüssel: „cookie-consent“) gespeichert, damit Ihre Entscheidung bei späteren Besuchen berücksichtigt wird. Eine Einwilligung gilt nicht automatisch dauerhaft; bei wesentlichen Änderungen der Einwilligungsbedingungen wird erneut eine Entscheidung eingeholt. Sie können Ihre Auswahl jederzeit über die „Cookie-Einstellungen“ im Footer dieser Website ändern oder widerrufen.',
        ],
      ],
    },
    {
      title: '7. Speicherdauer',
      paragraphs: [
        [
          'Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Verarbeitungszweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Im Einzelnen:',
        ],
      ],
      list: [
        [
          { strong: 'Hosting-Logs (GitHub Pages):' },
          ' in der Regel maximal 30 Tage, sofern keine Sicherheitsvorfälle eine längere Speicherung erfordern.',
        ],
        [
          { strong: 'E-Mail-Korrespondenz:' },
          ' bis zur abschließenden Bearbeitung der Anfrage, in der Regel spätestens nach 6 Monaten; bei steuerlich relevanten Vorgängen gemäß gesetzlicher Aufbewahrungsfristen (6 bzw. 10 Jahre).',
        ],
        [
          { strong: 'Google Analytics 4:' },
          ' standardmäßig 2 Monate, maximal 14 Monate (siehe Abschnitt 5).',
        ],
        [
          { strong: 'Einwilligungsnachweis (Local Storage):' },
          ' bis zum Widerruf bzw. bis zur Löschung durch den Nutzer.',
        ],
      ],
      after: [
        [
          'Soweit uns keine konkreten Fristen bekannt sind, gilt: Die Daten werden gelöscht, sobald der Zweck der Verarbeitung entfallen ist.',
        ],
      ],
    },
    {
      title: '8. Rechte der betroffenen Personen',
      paragraphs: [
        [
          'Ihnen stehen nach der DSGVO – soweit die jeweiligen Voraussetzungen vorliegen – folgende Rechte zu:',
        ],
        [
          'Recht auf Auskunft (Art. 15 DSGVO), Recht auf Berichtigung (Art. 16 DSGVO), Recht auf Löschung (Art. 17 DSGVO), Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO), Recht auf Datenübertragbarkeit (Art. 20 DSGVO), Widerspruchsrecht (Art. 21 DSGVO), Recht auf Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO) sowie ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde (Art. 77 DSGVO).',
        ],
        [
          { strong: 'Widerspruchsrecht (Art. 21 DSGVO):' },
          { br: true },
          'Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Sie betreffender personenbezogener Daten, die aufgrund von Art. 6 Abs. 1 lit. f DSGVO erfolgt, Widerspruch einzulegen. Legen Sie Widerspruch ein, werden wir Ihre personenbezogenen Daten nicht mehr verarbeiten, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.',
        ],
        [
          { strong: 'Beschwerderecht (Art. 77 DSGVO):' },
          { br: true },
          'Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig ist in der Regel die Aufsichtsbehörde Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder unseres Sitzes. Für uns zuständig ist:',
        ],
        [AUFSICHTSBEHOERDE.name, { br: true }, ...AUFSICHTSBEHOERDE.lines.flatMap((line, i, arr) => (i < arr.length - 1 ? [line, { br: true }] : [line]))],
        [
          'Zur Ausübung Ihrer Rechte können Sie sich jederzeit an die unter „Verantwortliche Stelle“ genannten Kontaktdaten wenden.',
        ],
      ],
    },
    {
      title: '9. Widerruf der Einwilligung',
      paragraphs: [
        [
          'Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt. Um Ihre Cookie-Einwilligung zu ändern oder zu widerrufen, öffnen Sie die „Cookie-Einstellungen“ über den Link im Footer dieser Website.',
        ],
        [
          'Nach Widerruf werden keine Analyse-Cookies mehr gesetzt und Google Analytics wird nicht mehr geladen. Sie können zusätzlich die Löschung bereits erhobener Daten verlangen. Die bis zum Widerruf erfolgte Verarbeitung bleibt rechtmäßig.',
        ],
      ],
    },
    {
      title: '10. Datensicherheit',
      paragraphs: [
        [
          'Diese Website wird über HTTPS (TLS-Verschlüsselung) ausgeliefert. Eine absolute Sicherheit der Datenübertragung im Internet kann jedoch nicht garantiert werden.',
        ],
      ],
    },
    {
      title: '11. Aktualität und Änderungen',
      paragraphs: [
        [
          'Diese Datenschutzerklärung kann bei rechtlichen, technischen oder organisatorischen Änderungen angepasst werden. Es gilt jeweils die hier veröffentlichte Fassung. Es wird empfohlen, die Datenschutzerklärung regelmäßig zu überprüfen.',
        ],
      ],
    },
  ],
}

export const COOKIE_COPY = {
  banner: {
    // Baustein { privacy: true } wird als "Datenschutzerklärung"-Button gerendert
    parts: [
      'Diese Website verwendet Cookies und ähnliche Technologien. Technisch notwendige Cookies sind für den Betrieb der Website erforderlich. Mit Ihrer Einwilligung verwenden wir Google Analytics, um die Nutzung unserer Website statistisch auszuwerten und unser Angebot zu verbessern. Sie können Ihre Einwilligung jederzeit widerrufen oder ändern. Weitere Informationen finden Sie in unserer ',
      { privacy: true },
      '.',
    ],
    privacyLabel: 'Datenschutzerklärung',
    buttons: {
      settings: 'Einstellungen',
      necessary: 'Nur notwendige Cookies',
      acceptAll: 'Alle akzeptieren',
    },
  },
  settings: {
    title: 'Cookie-Einstellungen',
    intro: 'Hier können Sie Ihre Einwilligungen verwalten und jederzeit ändern oder widerrufen.',
    controllerLabel: 'Verantwortlicher:',
    controller: VERANTWORTLICHER,
    moreInfoLabel: 'Weitere Informationen:',
    privacyLinkLabel: 'Datenschutzerklärung',
    categories: {
      necessary: {
        name: 'Technisch notwendige Cookies',
        state: 'Immer aktiv',
        description:
          'Diese sind für den Betrieb der Website erforderlich und können nicht deaktiviert werden.',
      },
      analytics: {
        name: 'Google Analytics 4',
        description:
          'Optional. Wird erst nach Ihrer ausdrücklichen Einwilligung aktiviert und dient der statistischen Auswertung der Website-Nutzung.',
        toggleLabel: 'Google Analytics 4 aktivieren',
      },
    },
    // Reihenfolge wie im Entwurf: nur notwendige · speichern · alle akzeptieren
    buttons: {
      necessary: 'Nur notwendige Cookies',
      save: 'Einstellungen speichern',
      acceptAll: 'Alle akzeptieren',
    },
  },
}
