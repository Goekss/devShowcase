import { useEffect, useState } from 'react'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import { LAYERS } from '../techLayers.js'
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

const normalizeName = (value) =>
  value.toLowerCase().replace(/\.jsx?$/, '').replace(/[^a-z0-9]/g, '')

// Blok 2 katmanlarindaki rol/aciklama metinlerine isimle ulas.
const TOOL_DETAILS = new Map()
LAYERS.forEach((layer) => {
  ;[...layer.leftTools, ...layer.rightTools].forEach((tool) => {
    const key = normalizeName(tool.name)
    if (!TOOL_DETAILS.has(key)) TOOL_DETAILS.set(key, tool)
  })
})

const GROUPS = [
  {
    title: 'Backend & APIs',
    items: [
      'C#',
      '.NET',
      { name: 'ASP.NET Core', src: LOGO_SRC['.NET Core'] },
      { name: 'ASP.NET MVC', src: `${DEVICON}/dot-net/dot-net-original.svg` },
      { name: 'SignalR', src: `${THE_SVG}/azure-signalr/default.svg` },
      { name: 'gRPC', src: `${THE_SVG}/grpc/default.svg` },
      'JWT',
      { name: 'FluentValidation', src: LOGO_SRC['.NET'] },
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
      'Three.js',
    ],
  },
  {
    title: 'Datenbank & Caching',
    items: [
      { name: 'SQL Server', src: LOGO_SRC.MSSQL },
      { name: 'PSQL', src: LOGO_SRC.PostgreSQL },
      
      { name: 'MySQL', src: LOGO_SRC.MySQL },
      
      { name: 'EF Core', src: LOGO_SRC.EFCore },
      'Redis',
      { name: 'Qdrant', src: LOGO_SRC.Qdrant },
    ],
  },
  {
    title: 'Desktop & HMI',
    items: [
      'WPF',
      'XAML',
      'WinForms',
      { name: 'TwinCAT 3', src: 'https://api.nuget.org/v3-flatcontainer/beckhoff.twincat.tceventloggeradsproxy.net/2.10.2/icon' },
    ],
  },
  {
    title: 'AI & LLMs (RAG-Architektur)',
    items: [
      'Ollama',
      { name: 'Gemini', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/gemini/default.svg' },
      { name: 'Semantic Kernel', Icon: LuBrain },
      'OpenRouter',
      'Hugging Face',
      'GitHub Copilot',
      'DeepSeek',
      { name: 'Codex', src: `${THE_SVG}/codex/default.svg`, tone: 'black' },
      { name: 'Qwen 3.8', src: `${THE_SVG}/qwen/default.svg` },
      { name: 'Claude', src: `${THE_SVG}/claude/default.svg` },
    ],
  },
  {
    title: 'Testing & CI/CD',
    items: [{ name: 'xUnit', Icon: LuFlaskConical }, 'Vitest', 'Moq', 'Postman', 'GitHub Actions'],
  },
  {
    title: 'Cloud & Deployment & Observability',
    items: [
      'Docker',
      'GitHub',
      'Git',
      'Azure',
      'Vercel',
      { name: 'GitHub Pages', src: LOGO_SRC.GitHub, tone: LOGO_TONE.GitHub },
      'Google Analytics',
      'npm',
      'Visual Studio',
      'VS Code',
      'Cursor',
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
  const [selected, setSelected] = useState(null)

  // Görünür alana giren kategori yukarı kayarak belirir (sayfa açılışında da çalışır).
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
  }, [])

  // Blok 2'deki bilgi paneli: secim varken Escape ve disari tiklama kapatir.
  useEffect(() => {
    if (!selected) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    const onPointerDown = (e) => {
      if (typeof e.target.closest !== 'function') return
      if (e.target.closest('.tsl-inspector, .stack-item, .stack-section-title')) return
      setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [selected])

  const renderSection = (group, groupIndex) => (
    <section
      className="stack-section"
      key={group.title}
      style={{ '--i': groupIndex }}
    >
      <h2
        className="stack-section-title"
        role="button"
        tabIndex={0}
        onClick={() => setSelected({ group: group.title })}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setSelected({ group: group.title })
          }
        }}
      >
        {group.title}
      </h2>
      <div className="stack-icons">
        {group.items.map((entry, itemIndex) => {
          const name = typeof entry === 'string' ? entry : entry.name
          const note = typeof entry === 'string' ? null : entry.note
          const tone = typeof entry === 'string' ? LOGO_TONE[name] : (entry.tone ?? LOGO_TONE[name])
          const Icon = entry.Icon ?? null
          const iconSrc = Icon ? null : (entry.src ?? src(name))
          if (!Icon && !iconSrc) return null
          const isSelected = selected?.group === group.title && selected?.name === name
          return (
            <div
              className={`stack-item${group.boxed ? ' stack-item--boxed' : ''}${isSelected ? ' is-selected' : ''}`}
              key={name}
              style={{ '--j': itemIndex }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => setSelected({ group: group.title, name })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected({ group: group.title, name })
                }
              }}
            >
              {Icon ? (
                <Icon className="stack-item-stroke" aria-hidden="true" />
              ) : (
                <img
                  src={iconSrc}
                  alt={name}
                  loading="lazy"
                  className={[
                    tone ? `logo-tone-${tone}` : '',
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
  // 1. satır → 3 kolon (Backend/Frontend) + 1 kolon (Datenbank & Caching)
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
      {card(['Backend & APIs', 'Frontend'], 'stack-card--backend')}
      {card(['AI & LLMs (RAG-Architektur)'], 'stack-card--db')}
      {card(['Cloud & Deployment & Observability'], 'stack-card--devops')}
      <div className="stack-side stack-side--desktop">
        {card(['Desktop & HMI'], 'stack-card--side')}
        {card(['Weiterbildung'], 'stack-card--side')}
      </div>
      <div className="stack-side stack-side--ai">
        {card(['Datenbank & Caching'], 'stack-card--side')}
        {card(['Testing & CI/CD'], 'stack-card--side')}
      </div>
    </>
  )

  const activeGroup = selected ? GROUPS.find((g) => g.title === selected.group) : null
  const activeItem =
    activeGroup && selected?.name
      ? activeGroup.items.find(
          (item) => (typeof item === 'string' ? item : item.name) === selected.name,
        )
      : null
  let detail = null
  if (activeGroup) {
    const tool = selected.name ? TOOL_DETAILS.get(normalizeName(selected.name)) : null
    const note = activeItem && typeof activeItem !== 'string' ? activeItem.note : null
    let Icon = null
    let iconSrc = null
    if (activeItem) {
      if (typeof activeItem === 'string') {
        iconSrc = src(activeItem)
      } else {
        Icon = activeItem.Icon ?? null
        iconSrc = Icon ? null : (activeItem.src ?? src(activeItem.name))
      }
    }
    detail = {
      tag: activeItem ? activeGroup.title : 'Kompetenzbereich',
      title: activeItem ? selected.name : activeGroup.title,
      desc: tool?.desc ?? note ?? '',
      role: tool
        ? `Rolle: ${tool.role}`
        : activeItem
          ? ''
          : `Tools: ${activeGroup.items
              .map((item) => (typeof item === 'string' ? item : item.name))
              .join(' • ')}`,
      Icon,
      iconSrc,
    }
  }

  return (
    <div className="app">
      <main className="app-main stack-page">
        <h1 className="page-title">
          <SplitText text="Kompetenzen" mode="letter" />
        </h1>
        <div className="page-body">
          <p className="stack-note">
          Mein Schwerpunkt liegt im Backend: .NET, C#, Microsoft SQL Server und EF Core. Frontends baue ich mit React und TypeScript.
          </p>
          <div className="stack-grid">{blocks}</div>
        </div>
        <Footer />
      </main>
      <aside
        className={`tsl-inspector${detail ? ' is-visible' : ''}`}
        aria-live="polite"
        aria-hidden={detail ? undefined : 'true'}
      >
          {detail && (
            <>
              <div className="tsl-inspector-header">
                {(detail.Icon || detail.iconSrc) && (
                  <div className="tsl-inspector-icon">
                    {detail.Icon ? (
                      <detail.Icon aria-hidden="true" />
                    ) : (
                      <img className="tsl-tool-img" src={detail.iconSrc} alt="" />
                    )}
                  </div>
                )}
                <div className="tsl-inspector-meta">
                  <span className="tsl-inspector-tag" style={{ background: '#eff6ff' }}>
                    {detail.tag}
                  </span>
                  <h3 className="tsl-inspector-title">{detail.title}</h3>
                </div>
                <button
                  type="button"
                  className="tsl-inspector-close"
                  aria-label="Schließen"
                  onClick={() => setSelected(null)}
                >
                  &times;
                </button>
              </div>
              {detail.desc && <p className="tsl-inspector-desc">{detail.desc}</p>}
              {detail.role && <div className="tsl-inspector-role">{detail.role}</div>}
            </>
          )}
      </aside>
    </div>
  )
}
