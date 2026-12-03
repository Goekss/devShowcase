import { useState, useEffect } from 'react';
import { getConsent, saveConsent, loadGoogleAnalytics } from '../consent.js';
import { COOKIE_COPY } from '../content/legal.js';

const { banner } = COOKIE_COPY;

export default function CookieBanner({ onOpenSettings, onOpenPrivacy }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent) {
      if (consent.analytics) loadGoogleAnalytics();
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    const hide = () => setIsVisible(false);
    window.addEventListener('consent-resolved', hide);
    return () => window.removeEventListener('consent-resolved', hide);
  }, []);

  // Solange keine Auswahl getroffen wurde, ist die Seite dahinter tabu
  // (kein Klick, kein Hover, keine Tab-Fokus-Falle).
  useEffect(() => {
    if (!isVisible) return undefined;
    const targets = Array.from(
      document.querySelectorAll('#root > .app, #root > .nav, #root > .top-blur'),
    );
    targets.forEach((el) => el.setAttribute('inert', ''));
    return () => targets.forEach((el) => el.removeAttribute('inert'));
  }, [isVisible]);

  const acceptAll = () => {
    saveConsent(true);
    loadGoogleAnalytics();
    window.dispatchEvent(new Event('consent-resolved'));
    setIsVisible(false);
  };

  const necessaryOnly = () => {
    saveConsent(false);
    window.dispatchEvent(new Event('consent-resolved'));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="consent-overlay">
      <div className="consent-card">
        <p className="consent-text">
          {banner.parts.map((part, i) => {
            if (typeof part === 'string') return part;
            if (part.privacy) {
              return (
                <button key={i} type="button" className="consent-link" onClick={onOpenPrivacy}>
                  {banner.privacyLabel}
                </button>
              );
            }
            return null;
          })}
        </p>
        <div className="consent-actions">
          <button onClick={onOpenSettings} className="consent-btn consent-btn--ghost">
            {banner.buttons.settings}
          </button>
          <button onClick={necessaryOnly} className="consent-btn consent-btn--ghost">
            {banner.buttons.necessary}
          </button>
          <button onClick={acceptAll} className="consent-btn consent-btn--primary">
            {banner.buttons.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
