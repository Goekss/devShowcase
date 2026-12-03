import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Nav from './Nav.jsx'
import { getConsent } from '../consent.js'

vi.mock('../consent.js', () => ({ getConsent: vi.fn() }))

const renderNav = () =>
  render(
    <MemoryRouter>
      <Nav />
    </MemoryRouter>
  )

describe('Nav – Stadt', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('zeigt ohne Einwilligung Stuttgart und ruft keine IP-API auf', () => {
    getConsent.mockReturnValue(null)
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const { container } = renderNav()

    expect(container.querySelector('.nav-clock')).toHaveTextContent('Stuttgart')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('ermittelt die Stadt per IP, wenn die Einwilligung vorliegt', async () => {
    getConsent.mockReturnValue({ analytics: true, givenAt: '2026-01-01T00:00:00.000Z' })
    const fetchSpy = vi.fn().mockResolvedValue({ json: async () => ({ city: 'Hamburg' }) })
    vi.stubGlobal('fetch', fetchSpy)

    renderNav()

    await waitFor(() => expect(screen.getByText(/Hamburg/)).toBeInTheDocument())
    expect(fetchSpy).toHaveBeenCalledWith('https://ipapi.co/json/')
  })

  it('fällt bei fehlgeschlagener Abfrage auf Stuttgart zurück', async () => {
    getConsent.mockReturnValue({ analytics: true, givenAt: '2026-01-01T00:00:00.000Z' })
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))

    const { container } = renderNav()

    await waitFor(() => expect(fetch).toHaveBeenCalled())
    expect(container.querySelector('.nav-clock')).toHaveTextContent('Stuttgart')
  })
})
