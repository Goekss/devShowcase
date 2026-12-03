import { useState, useEffect, useRef } from 'react'
import Footer from '../components/Footer.jsx'
import SplitText from '../components/SplitText.jsx'
import { CONTACT} from '../data.js'

export default function Contact() {
  const [type, setType] = useState(null)
  const [budget, setBudget] = useState(null)
  const [sent, setSent] = useState(false)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }, [])

  // Form "Senden" → kullanıcının yazdıkları mailto ile bana gelsin
  const submit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const details = String(data.get('details') || '').trim()

    const subject = `Kontaktanfrage${name ? ` von ${name}` : ''}`
    const body =
      `Name: ${name}\n` +
      `E-Mail: ${email}\n\n` +
      `${details}`

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)

    // Yönlendirme hissi: %0 → %100 sayacı
    setProgress(0)
    if (timerRef.current) clearInterval(timerRef.current)
    let p = 0
    timerRef.current = setInterval(() => {
      p = Math.min(100, p + 5)
      setProgress(p)
      if (p >= 100) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }, 45)
  }

  return (
    <div className="app">
      <main className="app-main contact-page">
        <h1 className="page-title">
          <SplitText text="Kontakt" mode="letter" />
        </h1>
        <div className="page-body">
          <div className="contact-grid">
            <div>
              <div className="contact-links">
                <span>Telefon</span>
                <a href={`tel:${CONTACT.phone.replace(/[^0-9+]/g, '')}`}>
                  {CONTACT.phone}
                </a>
                <span>E-Mail</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </div>
            <div className="form-box">
              <form onSubmit={submit}>
                <div className="form-field">
                  <label>Vollständiger Name</label>
                  <input type="text" name="name" required placeholder="Ihr Name" />
                </div>
                <div className="form-field">
                  <label>E-Mail</label>
                  <input type="email" name="email" required placeholder="Ihre E-Mail" />
                </div>
                <div className="form-field">
                  <label>Mehr Details</label>
                  <textarea name="details" rows={5} placeholder="Erzählen Sie mir von Ihrem Projekt…" />
                </div>
                <button className="submit-btn" type="submit">
                  {sent && progress < 100 && <span className="btn-spinner" aria-hidden="true" />}
                  {sent
                    ? (progress < 100 ? `Weiterleitung… ${progress}%` : 'Weitergeleitet 100%')
                    : 'Senden'}
                </button>
                
              </form>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  )
}
