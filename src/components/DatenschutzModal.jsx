import { DATENSCHUTZ } from '../content/legal.js'

// Rendert einen Absatz aus Bausteinen (Text, Zeilenumbruch, Link, Fettdruck).
function RichParagraph({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part
    if (part.br) return <br key={`br-${i}`} />
    if (part.strong) return <strong key={`st-${i}`}>{part.strong}</strong>
    if (part.href) {
      const external = part.external !== false
      return (
        <a
          key={`a-${i}`}
          href={part.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {part.label || part.href}
        </a>
      )
    }
    return null
  })
}

function Paragraphs({ items }) {
  return items.map((parts, i) => (
    <p key={i}>
      <RichParagraph parts={parts} />
    </p>
  ))
}

export default function DatenschutzModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div
      className="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-label={DATENSCHUTZ.title}
    >
      <div className="legal-modal-panel">
        <div className="legal-modal-head">
          <div className="legal-modal-head-text">
            <h1>{DATENSCHUTZ.title}</h1>
            {DATENSCHUTZ.stand && (
              <p className="legal-modal-stand">Stand: {DATENSCHUTZ.stand}</p>
            )}
          </div>
          <button onClick={onClose} className="legal-modal-close" aria-label="Schließen">
            ✕
          </button>
        </div>

        <div className="legal-modal-body" data-lenis-prevent>
          {DATENSCHUTZ.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs && <Paragraphs items={section.paragraphs} />}
              {section.list && (
                <ul className="legal-list">
                  {section.list.map((parts, i) => (
                    <li key={i}>
                      <RichParagraph parts={parts} />
                    </li>
                  ))}
                </ul>
              )}
              {section.after && <Paragraphs items={section.after} />}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

