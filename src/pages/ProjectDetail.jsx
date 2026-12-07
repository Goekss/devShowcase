import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { flushSync } from 'react-dom'
import Footer from '../components/Footer.jsx'
import { ArrowIcon } from '../components/ArrowIcon.jsx'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { LOESUNGEN, PROJECT_STATUS } from '../data.js'
import CategoryTag from '../components/CategoryTag.jsx'
import RichText from '../components/RichText.jsx'
import TechStack from '../components/TechStack.jsx'

function ExploreTicker() {
  const items = Array.from({ length: 6 })
  return (
    <div className="detail-ticker" aria-hidden="true">
      <div className="detail-ticker-track">
        {items.map((_, i) => (
          <span className="detail-ticker-item" key={i}>
            Die ganze Geschichte entdecken{' '}
            <span className="detail-ticker-dash">–</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function NavCard({ project, dir }) {
  if (!project) return <span className="detail-nav-empty" />
  return (
    <Link to={`/portfolio/${project.id}`} className={`detail-nav detail-nav-${dir}`}>
      <span className="detail-nav-label">
        <span className="detail-nav-roll">
          <span className="detail-nav-line">{project.title}</span>
          <span className="detail-nav-line" aria-hidden="true">{project.title}</span>
        </span>
      </span>
      <span className="detail-nav-arrow">
        <ArrowIcon />
      </span>
    </Link>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const [slide, setSlide] = useState(0)
  const idx = LOESUNGEN.findIndex((p) => p.id === slug)
  if (idx === -1) return null
  const project = LOESUNGEN[idx]
  const prev = idx > 0 ? LOESUNGEN[idx - 1] : null
  const next = idx < LOESUNGEN.length - 1 ? LOESUNGEN[idx + 1] : null
  const images = project.images ?? []
  const heroImage = images[slide] ?? images[0]
  const hasGallery = images.length > 1
  // Görsel geçişi sayfa geçişiyle aynı: View Transitions + aynı süre/easing
  const changeSlide = (nextIndex) => {
    const nextSlide = (nextIndex + images.length) % images.length
    const isMobile =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 699px)').matches
    if (isMobile || typeof document === 'undefined' || !document.startViewTransition) {
      setSlide(nextSlide)
      return
    }
    document.documentElement.classList.add('image-view-transition')
    const transition = document.startViewTransition(() => {
      flushSync(() => setSlide(nextSlide))
    })
    transition.finished.finally(() => {
      document.documentElement.classList.remove('image-view-transition')
    })
  }
  const goTo = (dir) => changeSlide(slide + dir)

  // About sayfasındaki slide-up efekti: bölümler görünür alana girince yukarı kayar
  useEffect(() => {
    const els = document.querySelectorAll(
      '.detail-facts-row, .detail-ticker, .detail-sections .detail-section, .detail-bottom',
    )
    if (!els.length) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  return (
    <div className="app">
      <main className="app-main project-detail">
        <div className="detail-heading">
          <h1 className="detail-title">{project.title}</h1>
          <CategoryTag slug={project.kategorie} className="detail-type" />
          <div className="detail-hero">
            {heroImage && (
              <img
                src={`/${heroImage.src}`}
                alt={heroImage.alt ?? project.title}
                decoding="async"
              />
            )}
            {hasGallery && (
              <div className="detail-hero-dots">
                {images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    className={`detail-hero-dot${i === slide ? ' is-active' : ''}`}
                    onClick={() => changeSlide(i)}
                    aria-label={`Bild ${i + 1}`}
                    aria-current={i === slide}
                  />
                ))}
              </div>
            )}
          </div>
          {hasGallery && (
            <div className="detail-hero-controls">
              <button
                type="button"
                className="detail-hero-nav detail-hero-nav--prev"
                onClick={() => goTo(-1)}
                aria-label="Vorheriges Bild"
              >
                <LuChevronLeft />
              </button>
              <button
                type="button"
                className="detail-hero-nav detail-hero-nav--next"
                onClick={() => goTo(1)}
                aria-label="Nächstes Bild"
              >
                <LuChevronRight />
              </button>
            </div>
          )}
        </div>

        <div className="detail-facts-row">
          <p className="detail-intro"><RichText text={project.lead} /></p>
          <div className="detail-facts">
            <div className="detail-fact">
              <span className="detail-fact-label">Rolle</span>
              <span className="detail-fact-value"><RichText text={project.rolle} /></span>
            </div>
            <div className="detail-fact">
              <span className="detail-fact-label">Status</span>
              <span className="detail-fact-value">
                <span className={`status-pill status-pill--${project.status}`}>
                  {PROJECT_STATUS[project.status] ?? project.status}
                </span>
              </span>
            </div>
            <div className="detail-fact">
              <span className="detail-fact-label">Tech</span>
              <span className="detail-fact-value detail-fact-tech">
                <TechStack tech={project.tech} />
                {project.labLink && (
                  <a
                    className="detail-demo"
                    href={project.labLink.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="detail-demo-label">
                      <span className="detail-demo-roll">
                        <span className="detail-demo-line">Live &ndash; Demo</span>
                        <span className="detail-demo-line" aria-hidden="true">
                          Live &ndash; Demo
                        </span>
                      </span>
                    </span>
                    <span className="detail-demo-arrow">
                      <ArrowIcon />
                    </span>
                  </a>
                )}
              </span>
            </div>
          </div>
        </div>

        <ExploreTicker />

        <div className="detail-sections">
          <div className="detail-section">
            <h3 className="detail-section-title">Herausforderung</h3>
            <p className="detail-section-body"><RichText text={project.problem} /></p>
          </div>
          <div className="detail-section">
            <h3 className="detail-section-title">Zielsetzung</h3>
            <p className="detail-section-body"><RichText text={project.ansatz} /></p>
          </div>
          <div className="detail-section">
            <h3 className="detail-section-title">Ergebnisse</h3>
            <p className="detail-section-body"><RichText text={project.ergebnis} /></p>
          </div>
        </div>
        <div className="detail-bottom">
          <NavCard project={prev} dir="prev" />
          <NavCard project={next} dir="next" />
        </div>

        <Footer />
      </main>
    </div>
  )
}
