import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import ScrollLetterOpacity from '../components/ScrollLetterOpacity.jsx'
import useSlideUp from '../useSlideUp.js'
import { LOESUNGEN } from '../data.js'
import CategoryTag from '../components/CategoryTag.jsx'

const ROLL_TEXT = 'Live Demo'

const AiIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512" {...props}>
    <defs>
      <linearGradient id="aiGeminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285f4" />
        <stop offset="50%" stopColor="#9b72cb" />
        <stop offset="100%" stopColor="#d96570" />
      </linearGradient>
    </defs>
    <path
      className="ai-star ai-star--sm"
      fill="url(#aiGeminiGrad)"
      d="m320 192l-85.333-32L320 127.968l32-85.301l32.03 85.301L469.333 160l-85.303 32L352 277.333z"
    />
    <path
      className="ai-star ai-star--lg"
      fill="url(#aiGeminiGrad)"
      d="M149.333 362.667L42.667 320l106.666-42.667L192 170.667l42.667 106.666L341.333 320l-106.666 42.667L192 469.333z"
    />
  </svg>
)

export default function Portfolio() {
  useSlideUp('.portfolio-grid .project')

  return (
    <div className="app">
      
      <main className="app-main portfolio-page">
        
        <h1 className="page-title">
          <SplitText text="Projekte & Lösungen" mode="letter" />
        </h1>
        <div className="page-body">
          <ScrollLetterOpacity
            className="page-intro"
            offset={0.288}
            text="Auf dieser Seite findest du eine Auswahl meiner Arbeiten aus den Bereichen Industrieautomatisierung, Full-Stack-Entwicklung und klassischer Unternehmenssoftware. Die Projekte sind bewusst unterschiedlich gewählt: Sie reichen von Anwendungen mit direkter Hardware- und Anlagenanbindung über moderne, mandantenfähige SaaS-Backends bis hin zu klassischen Desktop- und Web-Lösungen für den Unternehmensalltag. Dabei geht es mir nicht um die Zahl der Features, sondern um die Frage, ob eine Lösung im echten Einsatz trägt – mit klaren Zuständen, nachvollziehbarer Architektur und wartbarem Code. Jedes Projekt ist aus einer konkreten Anforderung entstanden und dokumentiert einen klaren Prozess: von der Analyse über die technische Entscheidung bis zur Umsetzung und, wo sinnvoll, zum Deployment. Die Detailbeschreibungen, Screenshots und technischen Hintergründe findest du jeweils direkt beim Projekt. Dieser Abschnitt soll dir vor allem eines geben: einen ersten Eindruck von der Bandbreite meiner Arbeit und von dem Anspruch, der hinter jedem Projekt steht."
          />
          <div className="portfolio-grid">

            {/* Her proje için bir kart. p = proje, i = sırası */}
            {LOESUNGEN.map((p, i) => (
              <div
                className={`project${i === 2 ? ' project-wide' : ''}`}
                key={p.id}
              >
                {/* Kartın tamamını tıklanabilir yapar; canlı demo linki üstte kaldığı için iç içe <a> oluşmaz */}
                <Link
                  to={`/portfolio/${p.id}`}
                  className="project-link"
                  aria-label={p.title}
                />
                 
                <div className="project-img">
                  
                  <img
                    src={`/${p.images[0].src}`}
                    alt={p.images[0].alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="project-meta">
                  <div className="project-title-group">
                    <span className="project-name-roll">
                      <span className="project-name">{p.title}</span>
                      <span className="project-name" aria-hidden="true">{p.title}</span>
                    </span>
                    {p.aiIcon && (
                      <span className="ai-mark" title="KI-Projekt">
                        <AiIcon className="ai-brain" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div className="project-meta-right">
                    <div className="project-tags">
                      <CategoryTag slug={p.kategorie} className="project-type" />
                    </div>
                    {p.labLink && (
                      <a
                        className="project-live"
                        href={p.labLink.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg
                          className="live-border"
                          viewBox="0 0 100 20"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <rect
                            x="0.75"
                            y="0.75"
                            width="98.5"
                            height="18.5"
                            rx="9"
                            ry="9"
                            pathLength="100"
                          />
                        </svg>
                        <span className="live-roll">
                          {ROLL_TEXT.split('').map((char, i) => (
                            <span key={i} style={{ transitionDelay: `${i * 0.05}s` }}>
                              {char === ' ' ? '\u00A0' : char}
                            </span>
                          ))}
                        </span>
                        <span className="live-roll live-roll2" aria-hidden="true">
                          {ROLL_TEXT.split('').map((char, i) => (
                            <span key={i} style={{ transitionDelay: `${i * 0.05}s` }}>
                              {char === ' ' ? '\u00A0' : char}
                            </span>
                          ))}
                        </span>
                        <span className="live-static" aria-hidden="true">
                          <span>Live</span>
                          <span>Demo</span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
        <Footer />
      </main>
    </div>
  )
}