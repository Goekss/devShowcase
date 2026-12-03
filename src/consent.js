// ============================================================================
// Einwilligungsverwaltung (Cookie Consent) + Google Analytics 4
// ============================================================================

// Measurement ID kommt aus der Umgebung (z. B. .env: VITE_GA_MEASUREMENT_ID=G-XXXXXXX).
// Solange keine gültige ID gesetzt ist, wird GA nicht geladen (Platzhalter bleibt inaktiv).
const GA_ID_PLACEHOLDER = 'G-XXXXXXXXXX';
export const GA_MEASUREMENT_ID =
  (import.meta.env && import.meta.env.VITE_GA_MEASUREMENT_ID) || GA_ID_PLACEHOLDER;

export const isAnalyticsConfigured = () =>
  /^G-[A-Z0-9]{6,}$/i.test(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== GA_ID_PLACEHOLDER;

// Einwilligungsversion: Bei wesentlichen Änderungen der Einwilligungsbedingungen
// erhöhen, damit Besucher erneut um eine Entscheidung gebeten werden.
// v2: Datenschutzerklärung/Cookie-Texte überarbeitet (12/2026).
export const CONSENT_VERSION = 2;

const CONSENT_KEY = 'cookie-consent';

// Letzter gezählter Pfad: verhindert doppelte page_views beim Start.
let lastTrackedPath = null;

export function getConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    return { analytics: !!parsed.analytics, givenAt: parsed.givenAt || null };
  } catch {
    return null;
  }
}

// Nachweispflicht (Art. 7 Abs. 1 DSGVO): Zeitpunkt der Einwilligung mitspeichern.
export function saveConsent(analytics) {
  const consent = {
    version: CONSENT_VERSION,
    analytics: !!analytics,
    givenAt: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  return consent;
}

// Beim Widerruf auch die von Google gesetzten Cookies entfernen.
function clearAnalyticsCookies() {
  if (typeof document === 'undefined' || !document.cookie) return;
  const names = document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0].trim())
    .filter(Boolean);
  for (const name of names) {
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`;
  }
}

function scriptAlreadyLoaded() {
  return !!document.querySelector(`script[src*="${GA_MEASUREMENT_ID}"]`);
}

export function loadGoogleAnalytics() {
  if (!isAnalyticsConfigured()) return false;

  if (!scriptAlreadyLoaded()) {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.async = true;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    // Seitenaufrufe zählen wir selbst (SPA), siehe trackPageView().
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
  } else {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  }

  // Nach (erneuter) Einwilligung den aktuellen Aufruf nachziehen.
  lastTrackedPath = null;
  trackPageView(window.location.pathname);
  return true;
}

// SPA: jede interne Navigation ist ein eigener Seitenaufruf.
export function trackPageView(path) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (!isAnalyticsConfigured()) return;
  const consent = getConsent();
  if (!consent || !consent.analytics) return;
  if (path === lastTrackedPath) return;
  lastTrackedPath = path;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function disableGoogleAnalytics() {
  // Offizielle Methode: weitere Treffer für diese Property verhindern.
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  lastTrackedPath = null;
  // Bereits injiziertes Skript entfernen, damit es bei einem Neuladen nicht
  // erneut initialisiert wird (Basic Consent Mode: kein GA ohne Einwilligung).
  const script = document.querySelector(`script[src*="${GA_MEASUREMENT_ID}"]`);
  if (script) script.remove();
  // Widerruf = keine Analyse-Cookies mehr auf dem Gerät.
  clearAnalyticsCookies();
}
