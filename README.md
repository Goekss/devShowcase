# devShowcase — V3 Portfolio

Persönliche Developer-Portfolio-Website: React-SPA mit handgeschriebenem CSS, ruhigen Scroll- und Hover-Animationen, Dark-/Light-Mode und einer DSGVO-konformen Cookie-Einwilligung (Google Analytics 4 nur nach Opt-in).

> **Live:** [www.onurgokhanbicer.de](https://www.onurgokhanbicer.de)

<table align="center">
  <tr>
    <td align="center" width="88"><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" title="JavaScript"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/javascript/default.svg" alt="JavaScript" /></a><br /><sub><b>JavaScript</b></sub></td>
    <td align="center" width="88"><a href="https://react.dev" title="React 19"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/react/default.svg" alt="React" /></a><br /><sub><b>React 19</b></sub></td>
    <td align="center" width="88"><a href="https://vitejs.dev" title="Vite 8"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/vitejs/default.svg" alt="Vite" /></a><br /><sub><b>Vite 8</b></sub></td>
    <td align="center" width="88"><a href="https://reactrouter.com" title="React Router 7"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/react-router/default.svg" alt="React Router" /></a><br /><sub><b>Router 7</b></sub></td>
    <td align="center" width="88"><a href="https://tailwindcss.com" title="Tailwind CSS 4"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/tailwind-css/default.svg" alt="Tailwind CSS" /></a><br /><sub><b>Tailwind 4</b></sub></td>
    <td align="center" width="88"><a href="https://vitest.dev" title="Vitest 5"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/vitest/default.svg" alt="Vitest" /></a><br /><sub><b>Vitest 5</b></sub></td>
    <td align="center" width="88"><a href="https://developer.mozilla.org/en-US/docs/Web/CSS" title="CSS3"><img height="20" src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/css3/default.svg" alt="CSS3" /></a><br /><sub><b>CSS3</b></sub></td>
  </tr>
</table>

---

## Inhalt

- [Features](#features)
- [Tech-Stack](#tech-stack)
- [Projektstruktur](#projektstruktur)
- [Erste Schritte](#erste-schritte)
- [Skripte](#skripte)
- [Inhalte pflegen](#inhalte-pflegen)
- [Datenschutz & Cookie-Consent](#datenschutz--cookie-consent)
- [Tests](#tests)
- [Deployment](#deployment)

---

## Features

| Bereich | Details |
|---|---|
| **Startseite** | Hero-Headline, die beim Hover in die Navigationstitel übergeht (Buchstaben-Animation), 6-Karten-Grid als Einstieg in alle Bereiche, doppelter Logo-Ticker |
| **Seiten** | `/` · `/about` · `/portfolio` · `/portfolio/:slug` · `/stack` · `/contact` · `/sitemap` (unbekannte Routen → Startseite) |
| **Portfolio** | 8 Projekte in 4 Kategorien (HMI & Industrie, Web, Business CRM, Desktop), Detailseiten mit Bildergalerie und Projektdaten (Rolle, Status, Tech) |
| **Theme** | Dark/Light-Umschalter als „Power-Switch", sanfter Cross-Fade, Wahl in `localStorage` |
| **Motion** | Lenis Smooth-Scroll, gestaffelte Einblend-Animationen (`riseIn` / `riseInGlass`), Hover-Roll-Titel, View-Transitions beim Seitenwechsel (CSS-Fallback auf Mobil) |
| **Barrierefreiheit** | `prefers-reduced-motion` wird respektiert, dekorative Elemente sind `aria-hidden`, Fokus-Stile erhalten |
| **Sprache** | Deutsch (Inhalte in `src/data.js` / `src/content/legal.js`) |
| **Recht** | Cookie-Banner, Einstellungs-Dialog, Datenschutz-Modal, Einwilligungs-Versionierung |

## Tech-Stack

| Bereich | Verwendet |
|---|---|
| Sprache | **JavaScript (ES2022+)**, JSX — bewusst kein TypeScript |
| UI | **React 19** (Komponenten als Funktionskomponenten mit Hooks) |
| Build | **Vite 8** (Rolldown) + `@vitejs/plugin-react` 6 |
| Routing | **React Router 7** (`BrowserRouter`, `Routes`, `Route`) |
| Scroll | **Lenis** 1.3 |
| Styling | **eigenes CSS** (`src/styles.css`, ~2.800 Zeilen) + **Tailwind 4** (Preflight/Reset und einzelne Utilities) |
| Icons | `react-icons` (eigene SVGs für Gitarre, Pfeile, Power-Switch) |
| Tests | **Vitest 5** + **jsdom 31** + Testing Library |

**Voraussetzungen:** Node.js **≥ 24.15** (getestet mit 26.12.1) und npm.

## Projektstruktur

```text
.
├─ public/
│  ├─ fonts/            # Open Sauce Sans/Two (woff2)
│  ├─ images/           # Portrait, Grain-Overlay, Favicon
│  └─ projekte/         # Projekt-Screenshots (PNG)
├─ src/
│  ├─ components/       # 14 Komponenten (Hero, Nav, Footer, Cookie-UI, SplitText, …)
│  ├─ content/legal.js  # Impressum-/Datenschutz-Texte
│  ├─ pages/            # Home, About, Portfolio, ProjectDetail, Stack, Contact, Sitemap
│  ├─ test/setup.js     # jsdom-Polyfills (Observer, matchMedia, scrollTo)
│  ├─ App.jsx           # Routing, Seiten-Übergänge, Lenis, Legal-Modals
│  ├─ main.jsx          # Einstiegspunkt
│  ├─ data.js           # SITE, Projekte, Erfahrung, Skills, Kontakt … (zentrale Inhalte)
│  ├─ consent.js        # Cookie-Consent + Google Analytics 4
│  ├─ styles.css        # komplettes Design-System
│  └─ DSGVO.md          # interner Datenschutz-Auftrag
├─ index.html           # Theme-Bootstrap vor dem ersten Paint
├─ vite.config.js       # Dev-Server 5199, `base: './'`
├─ vitest.config.js
└─ package.json
```

## Erste Schritte

```bash
npm install
npm run dev        # http://localhost:5199 (auch im LAN erreichbar)
```

## Skripte

| Befehl | Zweck |
|---|---|
| `npm run dev` | Dev-Server mit HMR auf Port **5199** (`strictPort`) |
| `npm run build` | Produktions-Build nach `dist/` |
| `npm run preview` | Build lokal ansehen (Port 5199) |
| `npm test` | Tests einmalig ausführen (Vitest) |
| `npm run test:watch` | Tests im Watch-Modus |

## Inhalte pflegen

- **Texte, Projekte, Erfahrung, Skills, Kontaktdaten:** `src/data.js`
- **Rechtstexte:** `src/content/legal.js`
- **Bilder:** nach `public/projekte/` legen und in `data.js` **relativ zu `public/`** referenzieren, z. B. `{ src: 'projekte/mein-bild.png' }` — die Seiten setzen selbst ein führendes `/` davor.
- **CV-Link:** `RESUME_URL` in `data.js` (derzeit Platzhalter `#00000`).
- **Standort/Zeit:** Stadt wird beim ersten Besuch über `https://ipapi.co/json/` ermittelt und in `localStorage` (`City`) zwischengespeichert; die Uhr läuft in `Europe/Berlin`.

## Datenschutz & Cookie-Consent

- `src/consent.js` verwaltet die Einwilligung (`localStorage`-Key `cookie-consent`) inklusive Zeitstempel als Nachweis (Art. 7 Abs. 1 DSGVO).
- **Google Analytics 4 wird ausschließlich nach Zustimmung geladen.** Ohne gültige Measurement-ID bleibt GA deaktiviert.
- Widerruf entfernt die GA-Skripte und löscht `_ga*`-Cookies; SPA-Seitenaufrufe werden manuell als `page_view` gezählt.
- Bei inhaltlichen Änderungen der Einwilligung `CONSENT_VERSION` erhöhen — Besucher werden dann erneut gefragt.

Measurement-ID setzen (optional, `.env`):

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

> Aktuell ist **keine** ID gesetzt — es werden keine Analyse-Daten erhoben.

## Tests

21 Tests in 6 Dateien (Komponenten-Rendering, Legal-Texte, Sitemap-Baum, Consent-Logik):

```bash
npm test
```

## Deployment

Das Projekt ist eine **SPA** mit `BrowserRouter`. Beim Hosten sind zwei Dinge nötig:

1. **SPA-Fallback**: unbekannte Pfade müssen `index.html` liefern, sonst geben direkte Aufrufe wie `/portfolio/photo-blog` einen 404.
2. **`base` / `basename`**: Bei GitHub Pages unter `https://<user>.github.io/<repo>/` muss `vite.config.js` (`base: '/<repo>/'`) und der Router (`basename`) angepasst werden.

**Aktuelles Setup (Produktion):**

- Gehostet auf **GitHub Pages** mit eigener Domain **`www.onurgokhanbicer.de`** (Domain liegt auf Root-Ebene → `base: './'` genügt, kein `basename` nötig).
- Deployment läuft über `.github/workflows/deploy.yml` (Build + Tests bei jedem Push auf `main`).
- `public/CNAME` enthält die Domain, `public/404.html` + Restore-Skript in `index.html` fangen Deep-Links ab.

---

© 2026 Onur Gökhan Biçer — Alle Rechte vorbehalten.
[LinkedIn](https://www.linkedin.com/in/onur-g%C3%B6khan-bicer-b011b1380/) · [Xing](https://www.xing.com/profile/OnurGoekhan_Bicer/web_profiles) · [GitHub](https://github.com/Goekss)
