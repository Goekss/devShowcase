import { Link } from 'react-router-dom';
import { CONTACT, FOOTER_ICON } from '../data.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="footer">
        <div className="footer-line" />

        <div className="footer-row">
          <p className="footer-copy">
            © {year} Onur Gökhan Biçer · Alle Rechte vorbehalten
          </p>

          <div className="footer-icons">
            {FOOTER_ICON.map(({ name, href, src, mono }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                 aria-label={name} title={name}>
                <img src={src} alt="" loading="lazy"
                     className={`footer-icon${mono ? ' is-mono' : ''}`} />
              </a>
            ))}
          </div>

          <div className="footer-links">
            <button type="button" onClick={() => window.dispatchEvent(new Event('open-datenschutz'))}>Datenschutzerklärung</button>
            <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}>Cookie-Einstellungen</button>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </footer>
    </>
  );
}