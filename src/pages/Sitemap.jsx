import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import { LOESUNGEN, SITE } from '../data.js'

const legal = (label, event, path) => ({ label, path, action: event })

function buildTree() {
  return [
    { label: 'Über mich', path: '/about', to: '/about' },
    {
      label: 'Portfolio',
      path: '/portfolio',
      to: '/portfolio',
      children: LOESUNGEN.map((p) => ({
        label: p.title,
        path: `/portfolio/${p.id}`,
        to: `/portfolio/${p.id}`,
      })),
    },
    { label: 'Kompetenzen', path: '/stack', to: '/stack' },
    { label: 'Lebenslauf', path: '/resume', to: '/resume' },
    { label: 'Kontakt', path: '/contact', to: '/contact' },
    { label: 'Sitemap', path: '/sitemap', to: '/sitemap' },
    {
      label: 'Rechtliches',
      path: '/rechtliches',
      children: [
        legal('Datenschutzerklärung', 'open-datenschutz', '/datenschutz'),
        legal('Cookie-Einstellungen', 'open-cookie-settings', '/cookie-einstellungen'),
      ],
    },
  ]
}

const panelId = (path) => `sitemap${path.replace(/[^a-z0-9]+/gi, '-')}`

function Leaf({ label, path, to, action, current }) {
  return (
    <div className="sitemap-row">
      {to ? (
        <Link to={to} className="sitemap-label" aria-current={current ? 'page' : undefined}>
          {label}
        </Link>
      ) : action ? (
        <button
          type="button"
          className="sitemap-label sitemap-label--action"
          onClick={() => window.dispatchEvent(new Event(action))}
        >
          {label}
        </button>
      ) : (
        <span className="sitemap-label">{label}</span>
      )}
      <span className="sitemap-path">{path}</span>
    </div>
  )
}

function Branch({ nodes, pathname, collapsed, onToggle }) {
  return (
    <ul className="sitemap-tree">
      {nodes.map((node) => {
        const isFolder = Array.isArray(node.children)
        const isCollapsed = isFolder && collapsed.has(node.path)

        return (
          <li key={node.path}>
            {isFolder ? (
              <div className="sitemap-row sitemap-row--folder">
                <button
                  type="button"
                  className="sitemap-toggle"
                  aria-expanded={!isCollapsed}
                  aria-controls={panelId(node.path)}
                  onClick={() => onToggle(node.path)}
                >
                  <span className="sitemap-chevron" aria-hidden="true" />
                  <span className="sitemap-label sitemap-label--dir">{node.label}</span>
                </button>
                {node.to ? (
                  <Link to={node.to} className="sitemap-path sitemap-path--link">
                    {node.path}
                  </Link>
                ) : (
                  <span className="sitemap-path">{node.path}</span>
                )}
              </div>
            ) : (
              <Leaf {...node} current={node.to === pathname} />
            )}

            {isFolder && (
              <div
                className={`sitemap-children${isCollapsed ? ' is-collapsed' : ''}`}
                id={panelId(node.path)}
              >
                <div className="sitemap-children-inner">
                  <Branch
                    nodes={node.children}
                    pathname={pathname}
                    collapsed={collapsed}
                    onToggle={onToggle}
                  />
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Sitemap() {
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(() => new Set())

  const toggle = (path) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  return (
    <div className="app">
      <main className="app-main sitemap-page">
        <h1 className="page-title">
          <SplitText text="Sitemap" mode="letter" />
        </h1>

        <div className="page-body">
          <p className="sitemap-intro">
            Alle Seiten dieser Website als Verzeichnisbaum. Ordner lassen sich auf- und zuklappen,
            jeder Eintrag führt direkt zur jeweiligen Seite; die Pfade in Grau zeigen die
            tatsächliche Adresse.
          </p>

          <nav className="sitemap" aria-label="Sitemap">
            <div className="sitemap-root">
              <Link to="/" className="sitemap-label sitemap-label--root">
                {SITE.title}
              </Link>
              <span className="sitemap-path">/</span>
            </div>

            <Branch
              nodes={buildTree()}
              pathname={pathname}
              collapsed={collapsed}
              onToggle={toggle}
            />
          </nav>
        </div>

        <Footer />
      </main>
    </div>
  )
}
