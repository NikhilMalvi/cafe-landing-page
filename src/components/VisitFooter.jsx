import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import { formatTime12h, getCafeNow } from '../utils/time.js';

function formatHoursRow(entry) {
  if (entry.closed) return 'Closed';
  if (entry.open && entry.close) {
    return `${formatTime12h(entry.open)} – ${formatTime12h(entry.close)}`;
  }
  return entry.display;
}

export default function VisitFooter({ cafe, hasReviews = false }) {
  const { dayIndex: todayIndex } = getCafeNow(cafe.timeZone);
  const [notice, setNotice] = useState(null);

  const showNotice = (label) => {
    setNotice(`Sample mode: update ${label} in src/data/cafe.js before launch`);
  };

  return (
    <footer
      id="visit"
      className="surface-dark section section-divider-dark site-footer"
      aria-labelledby="visit-heading"
    >
      <div className="container">
        <div className="visit-top-row">
          <div className="visit-title-block">
            <h2 id="visit-heading" className="display-section">
              Visit <em>us</em>
            </h2>
            <p className="visit-address">{cafe.address}</p>
          </div>

          <div className="visit-cta-group">
            <a href="#book" className="btn btn-brass">
              Reserve a table
            </a>
            {cafe.googleMapsUrl ? (
              <a
                href={cafe.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-dark"
              >
                <span>Get directions</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary-dark"
                onClick={() => showNotice('Google Maps link')}
              >
                <span>Get directions</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="footer-main-grid">
          <div className="footer-hours-col">
            <h3 className="footer-col-heading">Opening hours</h3>
            <ul className="hours-list">
              {cafe.hours.map((entry) => {
                const isToday = entry.dayIndex === todayIndex;
                return (
                  <li
                    key={entry.day}
                    className={`hours-row${isToday ? ' is-today' : ''}`}
                    aria-current={isToday ? 'date' : undefined}
                  >
                    <span className="hours-day">
                      {isToday && <span className="status-dot is-open" aria-hidden="true" />}
                      <span>{entry.day}</span>
                      {isToday && <span className="today-pill">Today</span>}
                    </span>
                    <span className="tabular">{formatHoursRow(entry)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="footer-meta-note">Time zone: {cafe.timeZoneLabel}</p>
          </div>

          <div className="footer-contact-col">
            <h3 className="footer-col-heading">Contact</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-row">
                <span className="footer-contact-label">Phone</span>
                {cafe.phoneHref ? (
                  <a href={`tel:${cafe.phoneHref}`} className="footer-contact-link tabular">
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.phoneDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="footer-contact-link footer-link-btn tabular"
                    onClick={() => showNotice('phone number')}
                  >
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.phoneDisplay}</span>
                  </button>
                )}
              </li>

              <li className="footer-contact-row">
                <span className="footer-contact-label">WhatsApp</span>
                {cafe.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${cafe.whatsappNumber.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link tabular"
                  >
                    <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.whatsappDisplay}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="footer-contact-link footer-link-btn tabular"
                    onClick={() => showNotice('WhatsApp number')}
                  >
                    <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.whatsappDisplay}</span>
                  </button>
                )}
              </li>

              <li className="footer-contact-row">
                <span className="footer-contact-label">Instagram</span>
                {cafe.instagramUrl ? (
                  <a
                    href={cafe.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link"
                  >
                    <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.instagramHandle}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="footer-contact-link footer-link-btn"
                    onClick={() => showNotice('Instagram URL')}
                  >
                    <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{cafe.instagramHandle}</span>
                  </button>
                )}
              </li>
            </ul>

            {notice && (
              <p className="footer-meta-note" role="status" aria-live="polite">
                {notice}
              </p>
            )}
          </div>

          <nav className="footer-explore-col" aria-label="Footer navigation">
            <h3 className="footer-col-heading">Explore</h3>
            <ul className="footer-explore-list">
              <li>
                <a href="#menu" className="footer-nav-link">Menu through the day</a>
              </li>
              <li>
                <a href="#rhythm" className="footer-nav-link">Three shifts of light</a>
              </li>
              <li>
                <a href="#story" className="footer-nav-link">Our story</a>
              </li>
              <li>
                <a href="#gallery" className="footer-nav-link">Inside the room</a>
              </li>
              <li>
                <a href="#craft" className="footer-nav-link">Sourcing &amp; kitchen</a>
              </li>
              <li>
                <a href="#gatherings" className="footer-nav-link">The long table</a>
              </li>
              {hasReviews && (
                <li>
                  <a href="#reviews" className="footer-nav-link">Guest notes</a>
                </li>
              )}
              <li>
                <a href="#faq" className="footer-nav-link">Good to know</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand-meta">
            <span className="footer-brand-name">{cafe.name}</span>
            <span className="footer-brand-city">{cafe.city}</span>
          </div>

          <div className="footer-bottom-right">
            {cafe.isSampleData && (
              <span className="footer-sample-text">
                Sample preview data — edit src/data/cafe.js
              </span>
            )}
            <a href="#top" className="footer-back-top">
              <span>Back to top</span>
              <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
