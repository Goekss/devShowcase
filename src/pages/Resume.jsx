import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import useSlideUp from '../useSlideUp.js'

const PROFILE = [
  'Leidenschaft für Softwareentwicklung und KI: Anforderungsanalyse in Abstimmung mit Fachabteilungen, Planung, Entwicklung, Weiterentwicklung und Optimierung von Anwendungen.',
  'Full-Stack-Entwickler mit Erfahrung in webbasierten Anwendungen (Frontend & Backend) mit C#, .NET, SQL Server, JavaScript/TypeScript und React sowie praktischer Erfahrung in der KI-Integration (RAG, LLMs).',
  'Fachinformatiker für Anwendungsentwicklung (IHK) mit betriebswirtschaftlichem Hintergrund (BWL-Studium).',
  'Mehrjähriges ehrenamtliches Engagement in der Jugendarbeit mit ausgeprägter sozialer Kompetenz, Kommunikationsfähigkeit und Offenheit für konstruktive Kritik.',
]

const TIMELINE = [
  {
    date: 'Sept. 2004 – Juli 2007',
    title: 'Abitur',
    place: 'Zühtü Özkardaşlar Gymnasium, Türkei',
    desc: 'Hochschulzugangsberechtigung – in Deutschland staatlich anerkannt, beglaubigte Übersetzung vorhanden.',
    tags: [],
  },
  {
    date: 'Sept. 2008 – Okt. 2010',
    title: 'Studium der Betriebswirtschaftslehre',
    place: 'Universität Balıkesir, Türkei',
    desc: 'In Deutschland staatlich anerkannt, beglaubigte Übersetzung vorhanden.',
    tags: [],
  },
  {
    date: 'Feb. 2011 – Okt. 2014',
    title: 'Pharmareferent',
    place: 'Celtis İlaç San. ve Tic. A.Ş., Türkei',
    desc: 'CRM-gestützte Analyse regionaler Absatz- und Abverkaufsdaten von Arzneimitteln (Excel, Power BI).',
    tags: ['Excel', 'Power BI'],
  },
  {
    date: 'Okt. 2016 – Juli 2018',
    title: 'Deutsch-Intensivkurse & TestDaF',
    place: 'Universität Stuttgart – IZ / Anglo-German Institute',
    desc: 'Ankunft in Deutschland und intensive Sprachvorbereitung mit TestDaF-Zertifikat (C1).',
    tags: ['TestDaF C1'],
  },
  {
    date: 'Juli 2017 – Juni 2021',
    title: 'Werkstudent & Ferienbeschäftigung',
    place: 'Daimler AG, Sindelfingen',
    desc: 'Produktionsmitarbeiter in der Fahrzeugproduktion – Einblicke in Prozesse und Arbeitsabläufe eines globalen Automobilherstellers.',
    tags: [],
  },
  {
    date: 'Sept. 2018 – Sept. 2021',
    title: 'BWL-Studium',
    place: 'Hochschule Kempten',
    desc: 'Betriebswirtschaftliches Studium – Studienabbruch zugunsten der IT-Ausbildung.',
    tags: [],
  },
  {
    date: 'Feb. 2022 – Aug. 2022',
    title: 'Elektrohelfer',
    place: 'R+S Solutions GmbH, Stuttgart',
    desc: 'Netzwerk- und Gebäudetechnik, u. a. bei der Tesla-Niederlassung in Ulm.',
    tags: [],
  },
  {
    date: 'Sept. 2022 – Aug. 2025',
    title: 'Duale Ausbildung – Fachinformatiker für Anwendungsentwicklung',
    place: 'IT Schule Stuttgart · Ausbildungsbetrieb NeTec GmbH',
    desc: 'Abschluss: Fachinformatiker für Anwendungsentwicklung (IHK). Eigenverantwortliche Konzeption und Umsetzung der internen CRM-Plattform CrmAPP (Start im 2. Ausbildungsjahr): Kunden-, Personal- und Projektverwaltung, Dokumentenarchiv (bis 50 MB, MIME-Prüfung), Management-Dashboard (ApexCharts/Chart.js) und REST-Web-API für React-Clients. Technik: C#, .NET Framework 4.7.2, ASP.NET MVC 5, ASP.NET Web API 2, EF 6 Code-First mit Migrations, SQL Server, Razor Views, Bootstrap 5, SCSS, JavaScript/jQuery, MailKit, ClosedXML. Sicherheit: 2FA per E-Mail (6-stelliger Code, 5 Min. gültig), Lockout nach 3 Fehlversuchen, RBAC, CSRF-Schutz. Ca. 18 % Ersparnis bei Lizenz- und Dienstleisterkosten; Einarbeitung von 2 neuen Auszubildenden inkl. Aufgabenverteilung und Code-Reviews.',
    tags: ['C#', 'ASP.NET MVC 5', '.NET Framework 4.7.2', 'EF 6', 'SQL Server', 'Web API 2', 'JavaScript', 'React', 'SCSS', 'REST API'],
    links: [
      { label: 'Code (GitHub)', href: 'https://github.com/Goekss/CrmAPP' },
      { label: 'Projektdetails', href: '/portfolio/crm-anwendung' },
    ],
  },
  {
    date: 'Sept. 2025 – Dez. 2025',
    title: 'Full-Stack-Softwareentwickler',
    place: 'NeTec GmbH, Stuttgart',
    desc: 'Übernahme nach der Ausbildung und Weiterführung von CrmAPP als Full-Stack-Entwickler: Weiterentwicklung und Wartung, automatische Tests, Fehleranalyse, Anforderungsanalyse und Entwicklungsdokumentation. Vollständige CI/CD-Pipeline mit Versionsverwaltung (Git/GitHub) und On-Premises-Deployment auf einem eigenen Server.',
    tags: ['Git/GitHub', 'CI/CD', 'Deployment', 'Unit-Tests'],
    links: [
      { label: 'Code (GitHub)', href: 'https://github.com/Goekss/CrmAPP' },
      { label: 'Projektdetails', href: '/portfolio/crm-anwendung' },
    ],
  },
  {
    date: 'Jan. 2026 – heute',
    title: 'Full-Stack-Softwareentwickler',
    place: 'Eigene Projekte und Lösungen',
    desc: 'Mehrere Projekte veröffentlicht (weitere auf GitHub & Portfolio):',
    projects: [
      {
        name: 'PLC-OptiFlow',
        desc: 'Industrie-WPF-HMI (MVVM) für eine simulierte Kesselanlage mit Alarmmanagement und Trendanzeige.',
        tech: 'C#, .NET 11, WPF, gRPC, TwinCAT/ADS, OPC UA, i18n · 10 xUnit-Tests, Oberflächentests',
        links: [{ label: 'Code', href: 'https://github.com/Goekss/PLC-OptiFlow' }],
      },
      {
        name: 'LagerKompass (in Entwicklung)',
        desc: 'Lagerverwaltung als modularer Monolith mit Bestandsführung, Lagerbewegungen und Rollenkonzept – Backend fertig, 60 API-Tests; responsive Angular-PWA inkl. 3D-Lageransicht.',
        tech: 'Angular, TypeScript, .NET 10, EF Core, PostgreSQL, SignalR, Three.js (60 FPS), i18n',
        links: [],
      },
      {
        name: 'Vista.Core & Vista.CoreX',
        desc: 'Mandantenfähiges CRM für KMU mit lokalem KI-Assistenten (RAG), 2FA, Rollenkonzept und Mandantentrennung.',
        tech: 'C#/.NET 9, Semantic Kernel, EF Core, SQL Server, Qdrant, Ollama, Redis, SignalR, React, Docker, Azure VM, GitHub Actions',
        links: [
          { label: 'Live (Mock)', href: 'https://goekss.github.io/CoreX-Demo/' },
          { label: 'Backend', href: 'https://github.com/Goekss/Vista.Core' },
          { label: 'Frontend', href: 'https://github.com/Goekss/Vista.CoreX' },
        ],
      },
      {
        name: 'GoAI ChatLab',
        desc: 'Web-Chat-Assistent für mehrere LLMs mit Dokumenten- und Bildanalyse.',
        tech: 'React, Node.js, Express.js, OpenRouter, Vercel / GitHub Actions',
        links: [
          { label: 'Live', href: 'https://goekss.github.io/GoAI-ChatLab/' },
          { label: 'Code', href: 'https://github.com/Goekss/GoAI-ChatLab' },
        ],
      },
      {
        name: 'Klinikum Stuttgart',
        desc: 'Krankenhausverwaltung für Patienten, Termine, Ärzte und Fachabteilungen – 15 WinForms-Formulare, Demo-Modus mit automatischer DB-Initialisierung.',
        tech: 'C#, .NET Framework 4.7.2, WinForms, SQL Server, ADO.NET',
        links: [{ label: 'Code', href: 'https://github.com/Goekss/Klinikum_Stuttgart' }],
      },
    ],
    tags: [],
  },
]

const SKILL_LEVELS = [
  {
    level: 'Schwerpunkt',
    groups: [
      {
        title: 'Backend',
        items: 'C#, .NET 6–11 & .NET Framework 4.7.2/4.8, ASP.NET Core (MVC, Web API, REST API), EF Core / EF 6, SQL Server, SignalR, gRPC',
      },
      {
        title: 'Frontend',
        items: 'React, TypeScript, JavaScript, HTML5, CSS3/SCSS, Tailwind CSS, Bootstrap 5, Vite',
      },
      {
        title: 'Desktop & Industrie',
        items: 'WPF (MVVM), WinForms, TwinCAT/ADS, OPC UA',
      },
      {
        title: 'KI & LLM',
        items: 'RAG-Architekturen, Semantic Kernel, Ollama, Qdrant, OpenRouter (Cloud-LLM-Zugriff)',
      },
      {
        title: 'Architektur & Qualität',
        items: 'Schichtarchitektur (Clean Architecture), Modulmonolith, Multi-Tenancy, REST-API-Design, Dependency Injection, MVC/MVVM, SOLID, ADRs, Code-Reviews',
      },
      {
        title: 'Tests & DevOps',
        items: 'xUnit, Moq, Vitest, Playwright, Testcontainers, Postman, Swagger/OpenAPI, Git/GitHub, GitHub Actions, Docker, CI/CD, Azure VM, Vercel',
      },
    ],
  },
  {
    level: 'Auch eingesetzt',
    groups: [
      {
        title: 'Weitere Technologien',
        items: 'Node.js, Express.js, Blazor, Razor Views, PostgreSQL, Redis, MailKit, ClosedXML, technische Dokumentation (Markdown, Mermaid)',
      },
    ],
  },
  {
    level: 'Grundkenntnisse',
    groups: [
      {
        title: 'Aus Weiterbildung & Studium',
        items: 'Angular, Flutter, Dart, Python (NumPy, Pandas, scikit-learn)',
      },
    ],
  },
]

const LANGUAGES = [
  { name: 'Deutsch', level: 'fließend (C1, TestDaF)' },
  { name: 'Englisch', level: 'B1' },
  { name: 'Türkisch', level: 'Muttersprache' },
]

const ENGAGEMENT = [
  {
    org: 'Stadtjugendring Stuttgart e. V.',
    role: 'Grundausbildung zum Gruppenleiter für Kinder und Jugendliche',
  },
  {
    org: 'Kultur- und Sozialinitiative für Kinder und Jugendliche e. V.',
    role: 'Gitarrenlehrer – Leitung von Gitarrenkursen für Kinder zwischen 8 und 14',
  },
  {
    org: 'Caritasverband Stuttgart e. V.',
    role: 'Chorleitung – Kursleitung einer Seniorengruppe',
  },
]

const CONTINUING_EDUCATION = [
  'Angular, React und Flutter – velpTEC (geförderte Weiterbildung, bis 02.2027)',
  'Modern TypeScript (Udemy)',
  'C# OOP, Entity Framework und .NET Web API – RESTful API (Udemy)',
  'Grundlagen der Netzwerktechnik: IP, Subnetting (YouTube)',
  'Frontend Camp: HTML5, CSS3, Bootstrap, JavaScript, React, Express.js (Udemy)',
  'Data Science & Machine Learning: Python für Datenanalyse (NumPy, Pandas), Datenvisualisierung (Matplotlib, Seaborn), scikit-learn (Regression, Klassifikation, Clustering) (Udemy)',
]

const CONTACT = {
  address: 'Schlosserstr. 44, 70180 Stuttgart',
  phone: '+49 152 38994294',
  phoneHref: 'tel:+4915238994294',
  email: 'gokhanbicer@mail.de',
  birth: 'geboren am 15.06.1990',
  status: 'Niederlassungserlaubnis · Führerschein Klasse B',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/onur-g%C3%B6khan-bicer-b011b1380/' },
    { label: 'GitHub', href: 'https://github.com/Goekss' },
    { label: 'www.onurgokhanbicer.de', href: 'https://www.onurgokhanbicer.de' },
  ],
}

export default function Resume() {
  useSlideUp('.resume-section, .resume-tl-item, .resume-item')

  return (
    <div className="app resume-page">
      <main className="app-main">
        <h1 className="page-title">
          <SplitText text="Lebenslauf" mode="letter" />
        </h1>

        <div className="page-body">
          <div className="resume-sheet">
            <header className="resume-header">
              <div>
                <p className="resume-name">Onur Gökhan Biçer</p>
                <p className="resume-role">Full-Stack-Softwareentwickler · C#/.NET · React · KI (RAG / Semantic Kernel)</p>
                <p className="resume-status">
                  <span className="resume-status-dot" aria-hidden="true" />
                  Verfügbar für eine Festanstellung · {CONTACT.address}
                </p>
              </div>
              <div className="resume-actions">
                <button type="button" className="resume-print-btn" onClick={() => window.print()}>
                  Als PDF speichern
                </button>
              </div>
            </header>

            <ul className="resume-contact">
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              {CONTACT.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="resume-meta">
              {CONTACT.birth} · {CONTACT.status}
            </p>

            <section className="resume-section">
              <h2 className="resume-section-title">Profil</h2>
              <ul className="resume-list">
                {PROFILE.map((line) => (
                  <li key={line} className="resume-text">{line}</li>
                ))}
              </ul>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Werdegang</h2>
              <ol className="resume-timeline">
                {[...TIMELINE].reverse().map((item) => (
                  <li className="resume-tl-item" key={item.date}>
                    <span className="resume-tl-dot" aria-hidden="true" />
                    <p className="resume-tl-date">{item.date}</p>
                    <div className="resume-tl-body">
                      <p className="resume-tl-title">{item.title}</p>
                      <p className="resume-tl-place">{item.place}</p>
                      <p className="resume-text">{item.desc}</p>
                      {item.tags?.length > 0 && (
                        <div className="resume-tl-tags">
                          {item.tags.map((tag) => (
                            <span className="resume-tag" key={tag}>{tag}</span>
                          ))}
                        </div>
                      )}
                      {item.links?.length > 0 && (
                        <p className="resume-project-links">
                          {item.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target={link.href.startsWith('http') ? '_blank' : undefined}
                              rel="noreferrer"
                            >
                              {link.label}
                            </a>
                          ))}
                        </p>
                      )}
                      {item.projects?.length > 0 && (
                        <ul className="resume-projects">
                          {item.projects.map((project) => (
                            <li key={project.name}>
                              <p className="resume-project-name">{project.name}</p>
                              <p className="resume-text">{project.desc}</p>
                              <p className="resume-text resume-tech">{project.tech}</p>
                              {project.links?.length > 0 && (
                                <p className="resume-project-links">
                                  {project.links.map((link) => (
                                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                                      {link.label}
                                    </a>
                                  ))}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">IT-Kenntnisse</h2>
              {SKILL_LEVELS.map((tier) => (
                <div className="resume-skill-tier" key={tier.level}>
                  <p className="resume-skill-level">{tier.level}</p>
                  <div className="resume-skills">
                    {tier.groups.map((group) => (
                      <div className="resume-skill-group" key={group.title}>
                        <p className="resume-skill-title">{group.title}</p>
                        <p className="resume-text">{group.items}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Sprachen</h2>
              <p className="resume-text">
                {LANGUAGES.map((lang) => `${lang.name}: ${lang.level}`).join(' · ')}
              </p>
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Soziales Engagement</h2>
              {ENGAGEMENT.map((item) => (
                <div className="resume-item" key={item.org}>
                  <p className="resume-item-role">{item.org}</p>
                  <p className="resume-text">{item.role}</p>
                </div>
              ))}
            </section>

            <section className="resume-section">
              <h2 className="resume-section-title">Weiterbildung</h2>
              <ul className="resume-list">
                {CONTINUING_EDUCATION.map((line) => (
                  <li key={line} className="resume-text">{line}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
