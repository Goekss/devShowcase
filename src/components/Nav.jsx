import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE } from '../data.js'
import { getConsent } from '../consent.js'

const CITY_CACHE_KEY = 'city'



export default function Nav() {
  const [time, setTime] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // Fällt auf die Stadt des Betreibers zurück, solange keine Einwilligung vorliegt.
  const [city, setCity] = useState(SITE.city)

  // Tema değişimi: renkler anında değişir, eski arka plan rengiyle kaplanan
  // bir katman yalnızca opacity ile sönerek yumuşak bir cross-fade verir
  // (backdrop-filter yeniden hesaplanmadığı için takılmaz).
  const applyTheme = (next) => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const prevBg = getComputedStyle(root).getPropertyValue('--bg').trim()
    root.dataset.theme = next
    setTheme(next)
    if (reduced || !prevBg) return
    const layer = document.createElement('div')
    layer.className = 'theme-fade-layer'
    layer.style.background = prevBg
    document.body.appendChild(layer)
    requestAnimationFrame(() => {
      layer.style.opacity = '0'
    })
    window.setTimeout(() => layer.remove(), 1320)
  }




  // Stadt nur mit Einwilligung per IP ermitteln (sonst keine IP-Weitergabe).
  useEffect(() => {
    let cancelled = false

    const resolveCity = () => {
      const consent = getConsent()
      if (!consent || !consent.analytics) {
        sessionStorage.removeItem(CITY_CACHE_KEY)
        setCity(SITE.city)
        return
      }

      // Pro Tab nur eine Anfrage (Free-Tier-Rate-Limit von ipapi.co).
      const cached = sessionStorage.getItem(CITY_CACHE_KEY)
      if (cached) {
        setCity(cached)
        return
      }

      fetch('https://ipapi.co/json/')
        .then((res) => res.json())
        .then((data) => {
          if (cancelled || !data.city) return
          setCity(data.city)
          sessionStorage.setItem(CITY_CACHE_KEY, data.city)
        })
        .catch(() => {})
    }

    resolveCity()
    window.addEventListener('consent-resolved', resolveCity)
    return () => {
      cancelled = true
      window.removeEventListener('consent-resolved', resolveCity)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])


  useEffect(() => {
    const update = () => {
      try {
        // Besucherzeit: keine feste Zeitzone -> Ortszeit des Geräts.
        const t = new Date().toLocaleTimeString('de-DE', {
          hour: 'numeric',
          minute: '2-digit',
        })
        setTime(t)
      } catch {
        setTime('12:50 PM')
      }
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <nav className="nav">
      <div className="nav-left">
        {isHome ? (
          <Link to="/" className="nav-logo">
            {SITE.name}
          </Link>
        ) : (
          <Link to="/" className="nav-logo nav-back">
            <svg
              className="nav-back-arrow"
              viewBox="0 0 18 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M 17.333 7 L 3.042 7 L 9.167 0.875 L 8.397 0 L 0.813 7.5 L 8.397 15 L 9.167 14.125 L 3.042 8 L 17.333 8 Z"
                fill="currentColor"
              />
            </svg>
            <span className="nav-back-roll">
              <span className="nav-back-line">Zurück</span>
              <span className="nav-back-line" aria-hidden="true">Zurück</span>
            </span>
          </Link>
        )}
        <span className="nav-position">{SITE.role}</span>
      </div>
      <div className="nav-center">
        <span className="nav-clock">
          {city} <span className="nav-dot" /> {time}
        </span>
        <label className="power-switch">
          <input
            type="checkbox"
            aria-label="Design umschalten"
            checked={theme === 'dark'}
            onChange={(e) => applyTheme(e.target.checked ? 'dark' : 'light')}
          />
          <span className="button">
            <svg className="power-off" viewBox="0 0 150 150" aria-hidden="true">
              <line className="line" x1="75" y1="34" x2="75" y2="58" />
              <circle className="circle" cx="75" cy="80" r="35" />
            </svg>
            <svg className="power-on" viewBox="0 0 150 150" aria-hidden="true">
              <line className="line" x1="75" y1="34" x2="75" y2="58" />
              <circle className="circle" cx="75" cy="80" r="35" />
            </svg>
          </span>
        </label>
      </div>
    </nav>
  )
}

