import { describe, expect, it } from 'vitest'
import { fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Sitemap from './Sitemap.jsx'
import { LOESUNGEN } from '../data.js'

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/sitemap']}>
      <Sitemap />
    </MemoryRouter>
  )

describe('Sitemap', () => {
  it('zeigt den Baum mit allen Hauptseiten und Projekten', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('.sitemap-tree a')].map((a) => a.getAttribute('href'))

    expect(container.querySelector('.sitemap-root a')).toHaveAttribute('href', '/')
    for (const path of ['/about', '/portfolio', '/stack', '/contact', '/sitemap']) {
      expect(hrefs).toContain(path)
    }
    for (const project of LOESUNGEN) {
      expect(hrefs).toContain(`/portfolio/${project.id}`)
    }
    // ana sayfa kökte bir kez, ağaçta tekrar listelenmez
    expect(hrefs.filter((h) => h === '/')).toHaveLength(0)
  })

  it('Rechtliches öffnet die Modals per Event statt Navigation', () => {
    const { container } = renderPage()
    const buttons = [...container.querySelectorAll('.sitemap-tree .sitemap-label--action')].map((b) =>
      b.textContent.trim()
    )

    expect(buttons).toEqual(['Datenschutzerklärung', 'Cookie-Einstellungen'])
  })

  it('Ordner lassen sich zu- und aufklappen', () => {
    const { container } = renderPage()
    const toggle = container.querySelector('.sitemap-toggle')
    const panel = container.querySelector(`#${toggle.getAttribute('aria-controls')}`)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(panel).not.toHaveClass('is-collapsed')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveClass('is-collapsed')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(panel).not.toHaveClass('is-collapsed')
  })
})
