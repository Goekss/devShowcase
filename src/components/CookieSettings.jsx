import { useState, useEffect } from 'react';
import { getConsent, saveConsent, loadGoogleAnalytics, disableGoogleAnalytics } from '../consent.js';
import { COOKIE_COPY } from '../content/legal.js';

const { settings } = COOKIE_COPY;

export default function CookieSettings({ isOpen, onClose }) {
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const consent = getConsent();
    setAnalytics(consent ? consent.analytics : false);
  }, [isOpen]);

  if (!isOpen) return null;

  const apply = (value) => {
    saveConsent(value);
    if (value) {
      loadGoogleAnalytics();
    } else {
      disableGoogleAnalytics();
    }
    window.dispatchEvent(new Event('consent-resolved'));
    onClose();
  };

  return (
    <div className="legal-modal" role="dialog" aria-modal="true" aria-label={settings.title}>
      <div className="legal-modal-panel consent-settings">
        <div className="legal-modal-head">
          <div className="legal-modal-head-text">
            <h1>{settings.title}</h1>
          </div>
          <button onClick={onClose} className="legal-modal-close" aria-label="Schließen">
            ✕
          </button>
        </div>

        <div className="legal-modal-body" data-lenis-prevent>
          <p className="consent-settings-intro">{settings.intro}</p>

          <p className="consent-settings-meta">
            {settings.controllerLabel} {settings.controller.name}, E-Mail:{' '}
            <a className="consent-settings-link" href={`mailto:${settings.controller.email}`}>
              {settings.controller.email}
            </a>
          </p>
          <p className="consent-settings-meta">
            {settings.moreInfoLabel}{' '}
            <button
              type="button"
              className="consent-settings-link"
              onClick={() => window.dispatchEvent(new Event('open-datenschutz'))}
            >
              {settings.privacyLinkLabel}
            </button>
          </p>

          <div className="consent-category">
            <div className="consent-category-head">
              <span className="consent-category-name">{settings.categories.necessary.name}</span>
              <span className="consent-category-state consent-category-state--on">
                {settings.categories.necessary.state}
              </span>
            </div>
            <p className="consent-category-desc">{settings.categories.necessary.description}</p>
          </div>

          <div className="consent-category">
            <div className="consent-category-head">
              <span className="consent-category-name">{settings.categories.analytics.name}</span>
            </div>
            <p className="consent-category-desc">{settings.categories.analytics.description}</p>
            <div className="consent-category-control">
              <span className="consent-toggle-label" id="consent-analytics-label">
                {settings.categories.analytics.toggleLabel}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={analytics}
                aria-labelledby="consent-analytics-label"
                className={`consent-toggle${analytics ? ' is-on' : ''}`}
                onClick={() => setAnalytics((v) => !v)}
              >
                <span className="consent-toggle-knob" />
              </button>
            </div>
          </div>

          <div className="consent-settings-actions">
            <button onClick={() => apply(false)} className="consent-btn consent-btn--ghost">
              {settings.buttons.necessary}
            </button>
            <button onClick={() => apply(analytics)} className="consent-btn consent-btn--primary">
              {settings.buttons.save}
            </button>
            <button onClick={() => apply(true)} className="consent-btn consent-btn--ghost">
              {settings.buttons.acceptAll}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
