
/* ===== PROJEKTE: DATEN ===== */
const LOESUNGENData = [
  {
    title: "Vista.Core + Vista.CoreX",
    subtitle: "B2B SaaS (KMU) · Lokales RAG · Multi-Tenancy",
    aiIcon: true,
    aiIconDelayed: true,
    labLink: { href: "https://goekss.github.io/CoreX-Demo/", text: "Live View" },
    images: [
      { src: "CoreXDark.png", alt: "Vista.CoreX – Dashboard im Dark Mode" },
      { src: "CoreXLight.png", alt: "Vista.CoreX – Dashboard im Light Mode" }
    ],
    lead: "Modulare B2B-SaaS-Lösung für KMU mit entkoppeltem .NET 9 Backend und React-Frontend. Ergänzt durch einen lokalen RAG-Assistenten, um Datenverarbeitung ohne Drittanbieter-Cloud im eigenen Netzwerk zu halten.",
    problem: "KMU stehen vor dem Dilemma, KI-Funktionen auf internen Dokumenten nutzen zu wollen, während sensible Geschäftsdaten aus Datenschutz- und Compliance-Gründen nicht an externe Cloud-APIs abfließen dürfen.",
    ansatz: "Privacy-by-Design: Lokale Inferenz über <code>Ollama</code> und <code>Qdrant</code>, orchestriert via <code>Semantic Kernel</code>. Das Backend erzwingt strikte Mandantentrennung direkt über globale EF Core Query Filter. Entkoppelte React-SPA mit SignalR-WebSockets für Echtzeit-Interaktion.",
    ergebnis: "Funktionsfähige SaaS-Basis mit 10+ Fachmodulen (Kunden, Tickets, Projekte, Chat). Mandanten-Isolation durch 6 xUnit-Integrationstests abgesichert. Vollständig per Docker Compose reproduzierbar &ndash; die Datenverarbeitung bleibt lokal im Haus.",
    rolle: "Eigenverantwortliche Konzeption und Full-Stack-Umsetzung: API- und Datenmodellierung in .NET 9, RAG-Pipeline-Integration sowie modulare Frontend-Entwicklung in React.",
    tech: "C#,.NET, EF Core, SQL Server, JavaScript, React, Vite, Axios, Bootstrap, Swagger, Redis, Docker, Azure, xUnit, GitHub Actions, SignalR, JWT, Recharts, Ollama, Qdrant, Semantic Kernel, Visual Studio, VS Code",
    status: "ongoing",
    github: "https://github.com/Goekss/Vista.CoreX",
    kategorie: "ki-saas"
  },
  {
    title: "GoAI ChatLab",
    subtitle: "100% Kostenfrei · Ohne Abo · Document & Vision",
    aiIcon: true,
    aiIconDelayed: true,
    labLink: { href: "https://goekss.github.io/GoAI-ChatLab/", text: "Live Preview" },
    images: [
      { src: "GoAI1.png", alt: "GoAI ChatLab – Chat-Oberfläche" },
      { src: "GoAI3.png", alt: "GoAI ChatLab – Datei-Upload und Antwortansicht" }
    ],
    lead: "Multimodale KI-Plattform mit clientseitiger Dokumenten- und Bildanalyse (PDF, Office, Vision) &ndash; 100% kostenfrei, ohne Paywalls und ohne monatliche Abogebühren.",
    problem: "Kommerzielle KI-Tools binden Nutzer an teure Monatsabos (20$+), während frei zugängliche Top-Modelle oft an komplizierten Oberflächen scheitern. Zudem riskieren typische Gratis-Web-Demos API-Key-Leaks im Browser oder Serverüberlastungen bei großen Datei-Uploads.",
    ansatz: "Freier KI-Zugang ohne Abo: Intelligente Bündelung leistungsfähiger <code>OpenRouter</code>-Modelle (Llama, Qwen, StepFun) in einer einheitlichen Oberfläche. Client-side Parsing (<code>PDF, Word, Excel, Vision</code>) hält das Backend schlank und eliminiert Serverkosten; der <code>Express-Proxy</code> schützt sensible API-Keys.",
    ergebnis: "Frei zugängliche, multimodale Open-Source-Lösung für jedermann: Keine Paywalls, keine Abos &ndash; das Geld bleibt im Geldbeutel! Minimaler Server-Footprint und automatisiert per CI/CD auf <code>GitHub Pages</code> bereitgestellt.",
    rolle: "Vollständig eigenes Konzept und eigenverantwortliche Full-Stack-Entwicklung von Grund auf: <code>React 19</code> Frontend (Glassmorphism), zustandsloser <code>Express-Proxy</code>, clientseitige Parsing-Pipeline und CI/CD-Deployment.",
    tech: "React, Node.js, Express.js, JavaScript,TypeScript, HTML5, CSS3, GitHub Actions, Docker, REST APIs, Client-side File Parsing, OpenRouter, VS Code",
    status: "completed",
    github: "https://github.com/Goekss/GoAI-ChatLab",
    kategorie: "ki-saas"
  },
  {
    title: "Portfolio Website",
    subtitle: "Persönliches Web-Portfolio · DSGVO-konform",
    images: [
      { src: "portfolio1.png", alt: "Portfolio Website – Startseite" },
      { src: "portfolio2.png", alt: "Portfolio Website – Projektübersicht" }
    ],
    lead: "Meine persönliche Web-Plattform &ndash; vollständig von Grund auf eigenständig entwickelt, um Softwareprojekte, Weiterbildungen und Arbeitszeugnisse interaktiv an einem zentralen Ort zu präsentieren.",
    problem: "Klassische, statische Lebensläufe können die tatsächlichen Fähigkeiten, den Qualitätsanspruch und die technische Tiefe eines Entwicklers oft nur unzureichend vermitteln. Es fehlte ein moderner Online-Raum, um Live-Projekte, Code-Ästhetik und Nachweise transparent erlebbar zu machen.",
    ansatz: "Vollständige Eigenentwicklung ohne Framework-Abhängigkeiten: Dynamisches <code>contentMap</code>- und <code>Overlay-Routing</code> ohne Seiten-Reloads, flüssige <code>Parallax</code>- und <code>Mauszeiger-Glow</code>-Tiefeneffekte sowie direkte <code>iframe</code>-PDF-Vorschau für Zeugnisse und Zertifikate. Strikte <code>DSGVO</code>-Konformität.",
    ergebnis: "Ein dynamischer, visuell ansprechender persönlicher Hub mit flüssigen Parallax-Effekten &ndash; genau das Ergebnis, das ich von Anfang an als Ziel vor Augen hatte. Blitzschnelle Ladezeiten, null Wartungsaufwand und stabil auf <code>GitHub Pages</code> gehostet.",
    rolle: "Vollständig eigene Vision, UI/UX-Konzeption und eigenverantwortliche Entwicklung von Grund auf: Semantische HTML5-Struktur, modulares CSS3-Design-System und ereignisgesteuerte JavaScript-Architektur.",
    tech: "HTML5, CSS3, JavaScript, Bootstrap, GitHub Actions, VS Code",
    status: "completed",
    github: "https://github.com/Goekss/Web-Portfolio",
    kategorie: "web-design"
  },
  {
    title: "CRMApp-Nova",
    subtitle: "React SPA · REST-API-Entkopplung · Kanban & JWT",
    images: [
      { src: "vistaperson.png", alt: "VISTA – Personenverwaltung im React-Frontend" },
      { src: "vistakanban.png", alt: "VISTA – Kanban-Board Ansicht" }
    ],
    lead: "Moderne React-SPA zur Entkopplung und Modernisierung des bestehenden ASP.NET-Backends (CrmAPP) &ndash; dynamische Datenverarbeitung über REST-Endpunkte und Kanban-Board.",
    problem: "Klassisch serverseitig gerenderte MVC-Anwendungen bieten keine zeitgemäße, flüssige Single-Page-Experience. Die Herausforderung: Das bewährte Backend und die Datenlogik unverändert beizubehalten, während ein völlig entkoppeltes, reaktionsschnelles Frontend aufgesetzt wird.",
    ansatz: "Decoupled Architecture: <code>React</code> mit <code>React Router</code> für clientseitiges Routing und <code>JWT</code>-Auth direkt gegen die eigene <code>ASP.NET Web API</code>. Vollständiges Personen-CRUD, gezieltes State-Management via Drag-&-Drop-<code>Kanban-Board</code> sowie Anbindung externer Schnittstellen wie <code>OpenWeatherMap</code>.",
    ergebnis: "Stabile, hochperformante SPA, die beweist, wie ein bestehendes Enterprise-Backend ohne Refactoring mit einem modernen Frontend kombiniert werden kann. Modulare Komponentenstruktur, sofort einsatzbereit für Präsentationen.",
    rolle: "Vollständig eigenes Frontend-Konzept und eigenständige Umsetzung: UI/UX-Design, komponentenbasierte React-Architektur, REST-API-Integration und State-Management.",
    tech: "React, React Router, JavaScript, HTML5, CSS3, JWT, REST APIs, VS Code",
    status: "ongoing",
    github: "https://github.com/Goekss/CrmAppNova",
    kategorie: "business-crm"
  },
  {
    title: "CRM-Anwendung",
    subtitle: "IHK-Abschlussprojekt · Enterprise CRM · C# / ASP.NET",
    images: [
      { src: "crmlogin.png", alt: "CRM-Anwendung – Login mit Zwei-Faktor-Authentifizierung" },
      { src: "crmpanel.png", alt: "CRM-Anwendung – Admin-Dashboard" }
    ],
    lead: "Zentrale Inhouse-Management-Plattform (Single Source of Truth) zur Konsolidierung verteilter Unternehmensdaten &ndash; konzipiert und entwickelt als offizielles IHK-Abschlussprojekt.",
    problem: "Isolierte Datensilos (Excel-Tabellen, E-Mail-Notizen) führten zu Ineffizienzen, Kommunikationsverlusten und Datenschutzrisiken. Gefragt war eine maßgeschneiderte Inhouse-Lösung mit rollenbasierter Zugriffskontrolle &ndash; unabhängig von teuren SaaS-Enterprise-Lizenzen.",
    ansatz: "Hybride Architektur: <code>ASP.NET MVC 5</code> mit <code>Entity Framework 6 (Code-First)</code> und integrierter <code>RESTful Web API</code> für moderne Clients (z.&nbsp;B. React). Praxisnahes Sicherheitskonzept: <code>2FA via MailKit</code>, automatischer <code>Brute-Force Lockout</code> nach 3 Fehlversuchen und <code>RBAC</code>. Interaktives Dashboard via <code>ApexCharts</code> und automatisierter Excel-Export via <code>ClosedXML</code>.",
    ergebnis: "Erfolgreich abgenommenes, audit-sicheres Enterprise-System mit 4+ Kernmodulen. Kosteneffiziente In-House-Lösung: <code>ca. 18% Ersparnis</code> bei Lizenz- und Dienstleisterkosten. Bildet zugleich die solide API-Basis für das spätere React-Frontend (Vista).",
    rolle: "Vollständig eigenverantwortliche Konzeption und Umsetzung aller Schichten von Grund auf: Relationales Datenbankdesign, Backend- und API-Architektur, Sicherheitsinfrastruktur sowie Benutzeroberfläche.",
    tech: "C#, ASP.NET MVC, EF Core, JavaScript, HTML5, CSS3, Tailwind CSS, SQL Server, jQuery,JWT, Twilio, MailKit, RESTful APIs, GitHub, Visual Studio",
    status: "completed",
    github: "https://github.com/Goekss/CrmAPP",
    kategorie: "business-crm"
  },
  {
    title: "PLC-OptiFlow",
    subtitle: "WPF HMI · Simulierte Kesselanlage · gRPC Backend",
    images: [
      {src: "PlcHmi1.png", alt: "PLC-OptiFlow – Übersicht des Kessel-Dashboards" },
      {src: "PlcHmi2.png", alt: "PLC-OptiFlow – Trenddiagramm der Live-Temperatur" }
    ],
    lead: "Modernes WPF-HMI für eine simulierte Kesselanlage &ndash; als Portfolio-Referenz gebaut. Klare Zustände, Grenzwerte, Alarme und ein nachvollziehbarer Temperaturtrend: wenige, aber vollständig funktionierende Funktionen statt vieler halbfertiger Features.",
    problem: "Industrielle Bedienoberflächen (HMI) sind oft teuer und schwer testbar. Gefragt war eine saubere Referenz, die zeigt, wie ein WPF-Client per gRPC mit einem unabhängigen Backend kommuniziert &ndash; inklusive realistischem Prozessmodell (Kesselphysik) statt starrer Demo-Daten.",
    ansatz: "Klare Schichtentrennung: Der <code>MVVM</code>-WPF-Client (<code>OptiCHmiApp</code>) spricht ausschließlich über <code>IPlcService</code> mit dem Backend (<code>OptiCHmiApp.Backend</code>) &ndash; das Backend rechnet die Kesselphysik, der Client zeigt und steuert. Ohne laufendes Backend wechselt ein <code>FallbackPlcService</code> automatisch in den Simulationsmodus. Dazu feste Statusleiste, Alarmbanner, Prozessschema mit Flussanimation, Grenzwert-Kadran (80/90 °C), Notaus mit Verriegelung sowie Hell/Dunkel und fünf Sprachen (DE, EN, IT, FR, TR) zur Laufzeit.",
    ergebnis: "Vollständig funktionierendes HMI mit Übersicht, Alarmen, Handbetrieb und Einstellungen. 10 xUnit-Tests sichern Physik (Heizen/Kühlen), 80/90 °C-Alarmschwellen, Notaus-Kette, Zielabschaltung und Navigation ab. TwinCAT-3.1-PLC (OOP), ADS-Anbindung und OPC-UA-Server sind implementiert; geplant sind SignalR + React und OxyPlot/LiveCharts2.",
    rolle: "Eigenverantwortliche Konzeption und Full-Stack-Umsetzung: Architektur, gRPC-Schnittstelle, Kessel-Simulation, MVVM-UI (<code>OptiCHmiApp</code>) und Tests.",
    tech: "C#, .NET, WPF, XAML, MVVM, ASP.NET Core, gRPC, Protobuf, xUnit, TwinCAT 3.1, OPC UA, ADS, Visual Studio",
    status: "completed",
    github: "https://github.com/Goekss/PLC-OptiFlow",
    kategorie: "industrie-desktop"
  },
  {
    title: "Klinik Raum Stuttgart",
    subtitle: "Desktop-Praxissoftware · C# WinForms · MS SQL Server",
    images: [
      { src: "klinikall.png", alt: "Klinik Raum Stuttgart – Übersicht der Verwaltung" },
      { src: "klinik3.png", alt: "Klinik Raum Stuttgart – Detailansicht" }
    ],
    lead: "Kompakte Desktop-Praxissoftware zur Digitalisierung des medizinischen Alltags &ndash; mit 3 rollenbasierten Arbeitsbereichen (Patient, Arzt, Sekretariat) und relationalem MS SQL Server.",
    problem: "Manuelle Terminvergabe und unstrukturierte Patientenakten führten zu Terminüberschneidungen und hohem Abstimmungsaufwand. Gefragt war eine fehlertolerante Desktop-Lösung, die die spezifischen Anforderungen von Patienten, Ärzten und Praxispersonal in einer Anwendung bündelt.",
    ansatz: "Rollenbasierte Desktop-Architektur mit <code>C# Windows Forms</code>: Drei spezialisierte Module für <code>Patienten</code> (Terminbuchung & Beschwerden), <code>Ärzte</code> (Tagesplan & Anamnese) und <code>Sekretariat</code> (Slot-Generierung, Abteilungs-CRUD & Rundschreiben). Direkte, transaktionssichere Datenanbindung mit parametrisierten Abfragen an den <code>Microsoft SQL Server</code>.",
    ergebnis: "Ausgereifte Desktop-Praxissoftware, mit der <code>Arztpraxen und Kliniken</code> ihren gesamten Ablauf &ndash; von der Patientenaufnahme über die Terminvergabe bis zur Behandlungsübersicht (Arzt, Patient, Sekretariat) &ndash; reibungslos organisieren können. Bildete zugleich das fundierte Fundament für relationales Datenbankdesign und C#-Architektur.",
    rolle: "Vollständig eigenständige Konzeption und Desktop-Entwicklung aller Schichten von Grund auf: Windows-Forms-UI-Design, relationale Datenzugriffsschicht und SQL-Server-Datenbankdesign.",
    tech: "C#, .NET Framework, Windows Forms, SQL Server, Visual Studio",
    status: "completed",
    github: "https://github.com/Goekss/Klinikum_Stuttgart",
    kategorie: "industrie-desktop"
  },
  {
    title: "Photo BLOG",
    subtitle: "Pure CSS · Mobile-First · Grid & Flexbox",
    images: [
      { src: "perpage1.png", alt: "Photo Blog – Startseite mit Bildergalerie" },
      { src: "perpage2.png", alt: "Photo Blog – Responsive Mobilansicht" }
    ],
    lead: "Responsives Fotoblog-Interface mit Fokus auf purem CSS-Layout-Handwerk &ndash; vollständig ohne Frameworks oder JavaScript-Abhängigkeiten realisiert.",
    problem: "Viele moderne Frontends greifen selbst für elementare Layouts reflexartig zu schwergewichtigen UI-Frameworks. Ziel war es, ein pixelgenaues, visuell ansprechendes Galerie-Layout ausschließlich mit nativen CSS-Mechanismen zu konstruieren.",
    ansatz: "Konsequenter <code>Mobile-First</code>-Ansatz mit fluiden <code>CSS Grid</code>- und <code>Flexbox</code>-Systemen. Eigene Breakpoint-Hierarchie, typografische Skalierung und Bildoptimierung ohne Zuhilfenahme externer CSS-Bibliotheken.",
    ergebnis: "Pixel-stabiles, barrierefreies und extrem performantes Layout von <code>320px bis 4K</code>. Diente als fundierte handwerkliche Basis für alle späteren Frontends (wie Vista.CoreX und GoAI).",
    rolle: "Vollständig eigenes Layoutkonzept, visuelle Bildkomposition und eigenständige Umsetzung mit semantischem <code>HTML5</code> und modernem <code>CSS3</code>.",
    tech: "HTML5, CSS3, VS Code",
    status: "completed",
    github: "#",
    kategorie: "web-design"
  }
];