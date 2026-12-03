import { beforeEach, describe, expect, it, vi } from 'vitest'

const loadConsent = async (measurementId) => {
  vi.resetModules()
  if (measurementId) vi.stubEnv('VITE_GA_MEASUREMENT_ID', measurementId)
  else vi.stubEnv('VITE_GA_MEASUREMENT_ID', '')
  return import('./consent.js')
}

const pageViews = () =>
  (window.dataLayer || []).map((entry) => Array.from(entry)).filter((c) => c[0] === 'event' && c[1] === 'page_view')

describe('consent / Google Analytics', () => {
  beforeEach(() => {
    localStorage.clear()
    window.dataLayer = []
    document.querySelectorAll('script[src*="googletagmanager"]').forEach((s) => s.remove())
  })

  it('ohne Measurement ID wird nichts geladen', async () => {
    const consent = await loadConsent()

    expect(consent.isAnalyticsConfigured()).toBe(false)
    expect(consent.loadGoogleAnalytics()).toBe(false)
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull()
  })

  it('mit ID: lädt gtag und zählt jeden Pfad genau einmal', async () => {
    const consent = await loadConsent('G-ABC123XYZ')
    consent.saveConsent(true)

    expect(consent.isAnalyticsConfigured()).toBe(true)
    expect(consent.loadGoogleAnalytics()).toBe(true)
    expect(document.querySelector('script[src*="G-ABC123XYZ"]')).not.toBeNull()

    const calls = window.dataLayer.map((entry) => Array.from(entry))
    expect(calls.some((c) => c[0] === 'config' && c[1] === 'G-ABC123XYZ')).toBe(true)
    expect(pageViews()).toHaveLength(1)

    consent.trackPageView(window.location.pathname)
    expect(pageViews()).toHaveLength(1)

    consent.trackPageView('/portfolio')
    expect(pageViews()).toHaveLength(2)
  })

  it('ohne Einwilligung werden keine Seitenaufrufe gezählt', async () => {
    const consent = await loadConsent('G-ABC123XYZ')
    consent.loadGoogleAnalytics()

    consent.trackPageView('/about')
    expect(pageViews()).toHaveLength(0)
  })

  it('speichert Einwilligung mit Version und Zeitstempel (Nachweis)', async () => {
    const consent = await loadConsent()
    const saved = consent.saveConsent(true)

    expect(saved.version).toBe(consent.CONSENT_VERSION)
    expect(saved.analytics).toBe(true)
    expect(saved.givenAt).toMatch(/^\d{4}-\d{2}-\d{2}T/)
    expect(consent.getConsent()).toMatchObject({ analytics: true })
  })

  it('Widerruf entfernt Skript und Analyse-Cookies', async () => {
    const consent = await loadConsent('G-ABC123XYZ')
    consent.saveConsent(true)
    consent.loadGoogleAnalytics()
    document.cookie = '_ga=GA1.1.123; path=/'

    consent.disableGoogleAnalytics()

    expect(document.querySelector('script[src*="G-ABC123XYZ"]')).toBeNull()
    expect(document.cookie).not.toContain('_ga=')
    expect(window['ga-disable-G-ABC123XYZ']).toBe(true)
  })
})
