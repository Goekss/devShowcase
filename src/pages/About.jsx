import { useEffect } from 'react'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import ScrollLetterOpacity from '../components/ScrollLetterOpacity.jsx'
import { TESTIMONIALS, EXPERIENCE, SKILLS } from '../data.js'

function SkillsTicker() {
  const items = [...SKILLS, ...SKILLS]
  return (
    <div className="skills-ticker" aria-label="Fähigkeiten">
      <div className="skills-track">
        {items.map((s, i) => (
          <span className="skills-item" key={i}>
           <img src={s.src} loading="lazy" decoding="async" alt={s.name ?? ''} />
            
 
          </span>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  useEffect(() => {
    const els = document.querySelectorAll(
      '.testimonials .testimonial, .experience .exp-row',
    )
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'))
      return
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
  }, [])

  return (
    <div className="app">
      <main className="app-main">
        <h1 className="page-title">
          <SplitText text="Über mich" mode="letter" />
        </h1>
        <div className="page-body">
          <ScrollLetterOpacity
            className="About-intro"
            mode="word"
            delay={0.012}
            text="Die Reise einer Leidenschaft

          Hallo, ich bin Gökhan, Full-Stack-Softwareentwickler aus Stuttgart.

          Mein Weg in die Softwareentwicklung war nicht der kürzeste, aber für mich der richtige. Nach meinem BWL-Studium in der Türkei habe ich mich entschieden, einer Leidenschaft zu folgen, die mich schon lange begleitet hat: dem Programmieren. Ich habe die Ärmel hochgekrempelt und angefangen zu lernen, Schritt für Schritt. Diese ersten Zeilen Code wurden zu den Grundbausteinen eines Weges, auf dem ich bis heute aufbaue.

          2016 kam ich für die Universität Stuttgart nach Deutschland. In einem neuen Land bei null anzufangen war nicht leicht. Die ersten zwei Jahre verbrachte ich am Sprachzentrum der Universität und erreichte mit dem TestDaF das C1-Niveau. Danach begann ich ein BWL-Studium, zunächst an der Universität Stuttgart, später an der Hochschule Kempten. Parallel dazu arbeitete ich als Werkstudent bei Daimler in der Fahrzeugproduktion und lernte die deutsche Arbeitskultur aus nächster Nähe kennen.

          Mit der Zeit wurde mir jedoch eines immer klarer: Ich wollte nicht nur verwalten, sondern selbst etwas aufbauen. Also traf ich eine bewusste Entscheidung für einen erfolgreichen Quereinstieg in die IT: Ich verließ die Hochschule, stellte meine Leidenschaft an die erste Stelle und begann eine duale Ausbildung zum Fachinformatiker für Anwendungsentwicklung, die ich 2025 mit dem IHK-Abschluss beendete. Diese Entscheidung war einer der mutigsten und zugleich richtigsten Schritte meines Lebens.

          Heute entwickle ich aus Leidenschaft als Freelancer moderne Software mit C#/.NET und React – von mandantenfähigen B2B-SaaS-Plattformen bis hin zu intelligenten KI-Assistenten. Mein BWL-Hintergrund hilft mir dabei, Software nicht nur technisch, sondern auch betriebswirtschaftlich und lösungsorientiert zu denken.

          Abseits des Bildschirms haben Musik und Menschen schon immer einen besonderen Platz in meinem Leben eingenommen. In der Vergangenheit habe ich Kindern Gitarrenunterricht gegeben, einen Seniorenchor geleitet und mich ehrenamtlich in der Kinder- und Jugendarbeit engagiert. Diese Erfahrungen haben mich Geduld, Verantwortung und vor allem aktives Zuhören gelehrt – Werte, die mir bis heute extrem wichtig sind. Auch heute spielt Musik eine zentrale Rolle in meinem Alltag: Mit meiner eigenen Band stehe ich regelmäßig auf der Bühne und gebe Live-Konzerte."
                    />
          <div className="About-photo">
            <img src="/images/portrait.jpg" alt="Porträt" />
          </div>

          <p className="section-label">Referenzen</p>
          <div className="testimonials">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial" key={t.name}>
                <p className="quote-mark" aria-hidden="true">❛❛</p>
                <p className="quote">{t.quote}</p>
                <p className="who-line">
                  <span className="who">{t.name}</span>
                  <span className="company">{t.company}</span>
                </p>
              </div>
            ))}
          </div>

          <p className="section-label">Berufserfahrung</p>
          <div className="experience">
            {EXPERIENCE.map((e) => (
              <div className="exp-row" key={e.company}>
                <div className="exp-left">
                  <div className="exp-date">{e.date}</div>
                  <div className="exp-role-company">
                    <p className="exp-role">{e.role}</p>
                    <p className="exp-company">{e.company}</p>
                  </div>
                </div>
                <p className="exp-desc">
                {e.desc.split(new RegExp(`(${(e.highlight || []).join("|")})`, "gi")).map((part, i) =>
                  (e.highlight || []).some(
                    word => word.toLowerCase() === part.toLowerCase()
                  ) ? (
                    <strong key={i} style={{
                        fontFamily: '"Eurostile", "Gotham", sans-serif',
                        fontWeight: 700,
                        letterSpacing: "3px",
                        textTransform: "uppercase",
                        fontSize: "18px",
                        color: "#e82127",
                        transform: "scaleX(1.15)"}}>{part}</strong>
                  ) : (
                    part
                  )
                )}
              </p>
              </div>
            ))}
          </div>
        </div>

        <SkillsTicker />

        <Footer />
      </main>
    </div>
  )
}
