import { useEffect, useState } from 'react'
import { CiGrid31 } from 'react-icons/ci'
import { SlLayers } from 'react-icons/sl'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import StackLayers from '../components/StackLayers.jsx'
import { LOGOS } from '../data.js'
import { LuFlaskConical, LuBrain } from 'react-icons/lu'

const THE_SVG = 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const LOGO_SRC = Object.fromEntries(LOGOS.map((logo) => [logo.name, logo.src]))
const LOGO_TONE = Object.fromEntries(LOGOS.map((logo) => [logo.name, logo.tone]))

// LOGOS listesinde olmayan ek ikonlar
const EXTRA_SRC = {
  WPF: `${DEVICON}/dot-net/dot-net-original.svg`,
  WinForms: `${DEVICON}/dot-net/dot-net-original.svg`,
  XAML: 'https://raw.githubusercontent.com/vscode-icons/vscode-icons/master/icons/file_type_xaml.svg',
  Vitest: `${THE_SVG}/vitest/default.svg`,
  Moq: `${THE_SVG}/moq/default.svg`,
  Axios: 'https://cdn.simpleicons.org/axios',
}

const src = (name) => LOGO_SRC[name] ?? EXTRA_SRC[name] ?? null

const GROUPS = [
  {
    title: 'Backend',
    items: [
      'C#',
      '.NET',
      { name: 'ASP.NET Core', src: LOGO_SRC['.NET Core'] },
      { name: 'ASP.NET MVC', src: `${DEVICON}/dot-net/dot-net-original.svg` },
      { name: 'SignalR', src: `${THE_SVG}/azure-signalr/default.svg` },
      { name: 'gRPC', src: `${THE_SVG}/grpc/default.svg` },
      'JWT',
      'Node.js',
      'Express.js',
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'JavaScript', src: LOGO_SRC.JS },
      { name: 'TypeScript', src: LOGO_SRC.TS },
      'React.js',
      'Vite',
      'HTML5',
      'CSS',
      'Tailwind CSS',
      'Bootstrap 5',
      'Blazor',
    ],
  },
  {
    title: 'Datenbanken',
    items: [
      { name: 'SQL Server', src: LOGO_SRC.MSSQL },
      { name: 'EF Core', src: LOGO_SRC.EFCore },
      'Redis',
    ],
  },
  {
    title: 'Desktop',
    items: ['WPF', 'XAML', 'WinForms'],
  },
  {
    title: 'AI & LLM (RAG-Architektur)',
    items: ['Ollama', 'Qdrant', { name: 'Semantic Kernel', Icon: LuBrain }, 'OpenRouter'],
  },
  {
    title: 'Testing',
    items: [{ name: 'xUnit', Icon: LuFlaskConical }, 'Vitest', 'Moq', 'Postman'],
  },
  {
    title: 'DevOps & Cloud & Werkzeuge',
    items: [
      'Docker',
      'GitHub',
      'GitHub Actions',
      'Git',
      'Azure',
      'Vercel',
      'Hugging Face',
      'Google Analytics',
      'npm',
      'Visual Studio',
      'VS Code',
      'GitHub Copilot',
      'Cursor',
      'DeepSeek',
      'AntiGravity',
    ],
  },
  {
    title: 'Weiterbildung',
    boxed: true,
    items: [
      { name: 'Angular', note: 'in der\nWeiterbildung' },
      { name: 'Flutter', note: 'in der\nWeiterbildung' },
      { name: 'Dart', note: 'in der\nWeiterbildung' },
    ],
  },
]

export default function Stack() {
  // İki mod arasında geçiş: false = mevcut ızgara, true = ikinci görünüm
  const [secondMode, setSecondMode] = useState(false)

  // Görünür alana giren kategori yukarı kayarak belirir (sayfa açılışında da çalışır).
  // Mod değişince bölümler yeniden oluştuğu için efekt tekrar çalışmalı.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.stack-section'))
    if (!els.length) return undefined
    let frame = 0
    const check = () => {
      frame = 0
      const limit = window.innerHeight * 0.9
      els.forEach((el) => {
        if (el.classList.contains('in')) return
        if (el.getBoundingClientRect().top < limit) el.classList.add('in')
      })
    }
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [secondMode])

  // Mod değişiminde sayfa yüksekliği değişiyor; Lenis'in limitini tazele.
  useEffect(() => {
    const id = window.requestAnimationFrame(() =>
      window.dispatchEvent(new Event('resize')),
    )
    return () => window.cancelAnimationFrame(id)
  }, [secondMode])

  const renderSection = (group, groupIndex) => (
    <section
      className="stack-section"
      key={group.title}
      style={{ '--i': groupIndex }}
    >
      <h2 className="stack-section-title">{group.title}</h2>
      <div className="stack-icons">
        {group.items.map((entry, itemIndex) => {
          const name = typeof entry === 'string' ? entry : entry.name
          const note = typeof entry === 'string' ? null : entry.note
          const Icon = entry.Icon ?? null
          const iconSrc = Icon ? null : (entry.src ?? src(name))
          if (!Icon && !iconSrc) return null
          return (
            <div className={`stack-item${group.boxed ? ' stack-item--boxed' : ''}`} key={name} style={{ '--j': itemIndex }}>
              {Icon ? (
                <Icon className="stack-item-stroke" aria-hidden="true" />
              ) : (
                <img
                  src={iconSrc}
                  alt={name}
                  loading="lazy"
                  className={[
                    LOGO_TONE[name] ? `logo-tone-${LOGO_TONE[name]}` : '',
                    name === 'gRPC' ? 'stack-item-img--grpc logo-tone-white' : '',
                  ].filter(Boolean).join(' ') || undefined}
                />
              )}
              <span className="stack-item-name">{name}</span>
              {note && <span className="stack-item-note">{note}</span>}
            </div>
          )
        })}
      </div>
    </section>
  )

  // Ana sayfa ızgarasıyla aynı dağılım:
  // 1. satır → 3 kolon (Backend/Frontend) + 1 kolon (Datenbanken)
  // 2. satır → 2 kolon (DevOps) + iki dar kolon, her biri kartları alt alta taşır
  const card = (titles, className) => (
    <div className={`stack-card ${className}`} key={titles.join('-')}>
      {titles.map((title, i) => {
        const group = GROUPS.find((g) => g.title === title)
        if (!group) return null
        return renderSection(group, i)
      })}
    </div>
  )

  const blocks = (
    <>
      {card(['Backend', 'Frontend'], 'stack-card--backend')}
      {card(['Datenbanken'], 'stack-card--db')}
      {card(['DevOps & Cloud & Werkzeuge'], 'stack-card--devops')}
      <div className="stack-side stack-side--desktop">
        {card(['Desktop'], 'stack-card--side')}
        {card(['Weiterbildung'], 'stack-card--side')}
      </div>
      <div className="stack-side stack-side--ai">
        {card(['AI & LLM (RAG-Architektur)'], 'stack-card--side')}
        {card(['Testing'], 'stack-card--side')}
      </div>
    </>
  )

  return (
    <div className="app">
      <main className="app-main stack-page">
        <h1 className="page-title">
          <SplitText text="Kompetenzen" mode="letter" />
        </h1>
        <div className="page-body">
          <div className="view-toggle" role="group" aria-label="Ansicht wechseln">
            <button
              type="button"
              className={`view-toggle-btn${secondMode ? '' : ' is-active'}`}
              aria-pressed={!secondMode}
              aria-label="Rasteransicht"
              title="Rasteransicht"
              onClick={() => setSecondMode(false)}
            >
              <CiGrid31 aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`view-toggle-btn${secondMode ? ' is-active' : ''}`}
              aria-pressed={secondMode}
              aria-label="Layer-Ansicht"
              title="Layer-Ansicht"
              onClick={() => setSecondMode(true)}
            >
              <SlLayers aria-hidden="true" />
            </button>
          </div>
          {secondMode ? (
            <StackLayers />
          ) : (
            <div className="stack-grid">{blocks}</div>
          )}
        </div>
        <Footer />
      </main>
    </div>
  )
}
