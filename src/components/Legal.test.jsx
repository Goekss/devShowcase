import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import DatenschutzModal from './DatenschutzModal.jsx'
import CookieSettings from './CookieSettings.jsx'
import CookieBanner from './CookieBanner.jsx'
import { DATENSCHUTZ, COOKIE_COPY } from '../content/legal.js'

describe('DatenschutzModal', () => {
  it('rendert alle Abschnitte aus dem Inhaltsmodul', () => {
    const { container } = render(<DatenschutzModal isOpen onClose={() => {}} />)
    const headings = [...container.querySelectorAll('.legal-modal-body h2')].map((h) => h.textContent)

    expect(headings).toEqual(DATENSCHUTZ.sections.map((s) => s.title))
    expect(container.querySelector('.legal-modal-head h1').textContent).toBe(DATENSCHUTZ.title)
  })

  it('zeigt keine "undefined"-Reste (Verantwortlicher ohne Adresse)', () => {
    const { container } = render(<DatenschutzModal isOpen onClose={() => {}} />)
    expect(container.textContent).not.toMatch(/undefined/)
  })

  it('rendert Links als externe Links und Zeilenumbrüche', () => {
    const { container } = render(<DatenschutzModal isOpen onClose={() => {}} />)
    const links = [...container.querySelectorAll('.legal-modal-body a')]

    expect(links.length).toBeGreaterThan(0)
    links.forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', 'noopener noreferrer')
      expect(a.getAttribute('href')).toMatch(/^https:\/\//)
    })
    expect(container.querySelectorAll('.legal-modal-body br').length).toBeGreaterThan(0)
  })
})

describe('CookieSettings', () => {
  it('rendert Verantwortlichen, Kategorien und Aktionen aus dem Inhaltsmodul', () => {
    const { container } = render(<CookieSettings isOpen onClose={() => {}} />)
    const names = [...container.querySelectorAll('.consent-category-name')].map((n) => n.textContent)

    expect(names).toEqual([
      COOKIE_COPY.settings.categories.necessary.name,
      COOKIE_COPY.settings.categories.analytics.name,
    ])
    expect(container.querySelector('.legal-modal-head h1').textContent).toBe(
      COOKIE_COPY.settings.title
    )
    expect(container.textContent).toContain(COOKIE_COPY.settings.controller.name)
    expect(container.textContent).not.toMatch(/undefined/)
    expect(container.querySelector('a[href^="mailto:"]')).toBeInTheDocument()

    const buttons = [...container.querySelectorAll('.consent-settings-actions button')].map((b) =>
      b.textContent.trim()
    )
    expect(buttons).toEqual([
      COOKIE_COPY.settings.buttons.necessary,
      COOKIE_COPY.settings.buttons.save,
      COOKIE_COPY.settings.buttons.acceptAll,
    ])
  })

  it('Analytics-Schalter ist standardmäßig aus und beschriftet', () => {
    localStorage.clear()
    const { container } = render(<CookieSettings isOpen onClose={() => {}} />)
    const toggle = container.querySelector('.consent-toggle')

    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(container.querySelector('.consent-toggle-label').textContent).toBe(
      COOKIE_COPY.settings.categories.analytics.toggleLabel
    )
  })

  it('Datenschutz-Link öffnet die Datenschutzerklärung', () => {
    const handler = vi.fn()
    window.addEventListener('open-datenschutz', handler)
    const { container } = render(<CookieSettings isOpen onClose={() => {}} />)

    fireEvent.click(container.querySelectorAll('.consent-settings-link')[1])

    expect(handler).toHaveBeenCalled()
    window.removeEventListener('open-datenschutz', handler)
  })
})

describe('CookieBanner', () => {
  it('zeigt den Hinweistext mit Datenschutz-Button', () => {
    localStorage.clear()
    const onOpenPrivacy = vi.fn()
    render(<CookieBanner onOpenSettings={() => {}} onOpenPrivacy={onOpenPrivacy} />)

    const text = document.querySelector('.consent-text')
    expect(text.textContent).toContain('Diese Website verwendet Cookies')
    expect(text.textContent).toContain(COOKIE_COPY.banner.privacyLabel)

    fireEvent.click(screen.getByRole('button', { name: COOKIE_COPY.banner.privacyLabel }))
    expect(onOpenPrivacy).toHaveBeenCalled()
  })
})
