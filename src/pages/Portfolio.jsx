import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import ScrollLetterOpacity from '../components/ScrollLetterOpacity.jsx'
import useSlideUp from '../useSlideUp.js'
import { LOESUNGEN } from '../data.js'
import CategoryTag from '../components/CategoryTag.jsx'

const ROLL_TEXT = 'Live Demo'

/* Beyin (AI) ikonu: ayrı dosya gerekmez, burada tanımlı */
const AiIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
    <path
      fill="currentColor"
      d="M16.4 21h-2.154l-2-5H5.754l-2 5H1.6L8 5h2zm4.6-9v9h-2v-9zM6.554 14h4.892L9 7.885zM19.529 2.32a.507.507 0 0 1 .942 0l.253.61a4.37 4.37 0 0 0 2.25 2.327l.717.32a.53.53 0 0 1 0 .962l-.758.338a4.36 4.36 0 0 0-2.22 2.25l-.246.566a.506.506 0 0 1-.934 0l-.247-.565a4.36 4.36 0 0 0-2.219-2.251l-.76-.338a.53.53 0 0 1 0-.963l.718-.32a4.37 4.37 0 0 0 2.251-2.325z"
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
                        <AiIcon className="ai-brain" width="24" height="24" aria-hidden="true" />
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