import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'

const PROFILE = [
  'Leidenschaft für Softwareentwicklung und KI: Anforderungsanalyse in Abstimmung mit Fachabteilungen, Planung, Entwicklung, Weiterentwicklung und Optimierung von Anwendungen.',
  'Full-Stack-Entwickler mit Erfahrung in webbasierten Anwendungen (Frontend & Backend) mit C#, .NET, SQL Server, JavaScript/TypeScript und React sowie praktischer Erfahrung in der KI-Integration (RAG, LLMs).',
  'Fachinformatiker für Anwendungsentwicklung (IHK) mit betriebswirtschaftlichem Hintergrund (BWL-Studium).',
  'Mehrjähriges ehrenamtliches Engagement in der Jugendarbeit mit ausgeprägter sozialer Kompetenz, Kommunikationsfähigkeit und Offenheit für konstruktive Kritik.',
]

const TIMELINE = [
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
    desc: 'Abschluss: Fachinformatiker für Anwendungsentwicklung (IHK). Eigenverantwortliche Konzeption und Umsetzung der internen CRM-Lösung CrmAPP mit 4+ Modulen (Kundenverwaltung, Projektverwaltung, Berichtswesen): C#, ASP.NET MVC, EF Code-First inkl. Migrationen, SQL Server, JavaScript/jQuery, Bootstrap 5/CSS/SCSS, MailKit, SignalR. Mehrstufiges Sicherheitskonzept (2FA, Lockout, RBAC); ca. 18 % Ersparnis bei Lizenz- und Dienstleisterkosten; Einarbeitung von 2 neuen Auszubildenden inkl. Aufgabenverteilung und Code-Reviews.',
    tags: ['C#', 'ASP.NET MVC', 'EF Code-First', 'SQL Server', 'SignalR'],
  },
  {
    date: 'Sept. 2025 – Dez. 2025',
    title: 'Anwendungsentwickler',
    place: 'NeTec GmbH, Stuttgart',
    desc: 'Übernahme nach der Ausbildung: Anforderungsanalyse, Entwicklung, Fehleranalyse, Unit-Tests, Entwicklungsdokumentation und Wartung.',
    tags: [],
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
        name: 'Klinikum Stuttgart',
        desc: 'Krankenhausverwaltung für Patienten, Termine, Ärzte und Fachabteilungen – 15 WinForms-Formulare, Demo-Modus mit automatischer DB-Initialisierung.',
        tech: 'C#, .NET Framework 4.7.2, WinForms, SQL Server, ADO.NET',
        links: [{ label: 'Code', href: 'https://github.com/Goekss/Klinikum_Stuttgart' }],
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
    ],
    tags: [],
  },
]

const SKILL_GROUPS = [
  {
    title: 'Backend',
    items: 'C#, .NET Framework 4.7.2/4.8, .NET 6–11, ASP.NET Core (MVC, Web API, REST API), EF Core / EF 6, Blazor, Razor Views, MailKit, SignalR, gRPC',
  },
  {
    title: 'Frontend',
    items: 'Angular, React, TypeScript, JavaScript, Node.js, Express.js, Vite, HTML5, CSS3/SCSS, Tailwind CSS, Bootstrap 5',
  },
  {
    title: 'Desktop-Anwendungen',
    items: 'WPF (MVVM), WinForms',
  },
  {
    title: 'Datenbanken',
    items: 'Microsoft SQL Server, PostgreSQL, Redis',
  },
  {
    title: 'KI & LLM',
    items: 'RAG-Architekturen, Semantic Kernel, Ollama, Qdrant, OpenRouter (Cloud-LLM-Zugriff)',
  },
  {
    title: 'KI-Werkzeuge',
    items: 'Codex, GitHub Copilot, Google Gemini, DeepSeek, Claude Code, Antigravity, Cursor',
  },
  {
    title: 'Testing & Debugging',
    items: 'xUnit-Tests, Moq, Vitest, Testcontainers, Postman, Swagger/OpenAPI, Oberflächentests, Code-Reviews, Fehleranalyse',
  },
  {
    title: 'DevOps & Tools',
    items: 'Azure VM, Vercel, Docker, Git, GitHub, GitHub Actions, CI/CD, Visual Studio, VS Code',
  },
  {
    title: 'Dokumentation',
    items: 'Produkt- und Betriebsdokumentation, technische Dokumentation (Markdown, Mermaid)',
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
                <p className="resume-role">Softwareentwickler · C#/.NET · React · KI (RAG / Semantic Kernel)</p>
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
              <h2 className="resume-section-title">Werdegang 2016 – heute</h2>
              <ol className="resume-timeline">
                {TIMELINE.map((item) => (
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
              <div className="resume-skills">
                {SKILL_GROUPS.map((group) => (
                  <div className="resume-skill-group" key={group.title}>
                    <p className="resume-skill-title">{group.title}</p>
                    <p className="resume-text">{group.items}</p>
                  </div>
                ))}
              </div>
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
