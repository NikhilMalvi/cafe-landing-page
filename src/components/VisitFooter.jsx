import { useState } from 'react';
import { ArrowUpRight, Instagram, Phone } from 'lucide-react';
import { formatTime12h, getCafeNow } from '../utils/time.js';
import { useReveal } from '../hooks/useReveal.js';

function formatHoursRow(entry) {
  if (entry.closed) return 'Closed';
  if (entry.open && entry.close) {
    return `${formatTime12h(entry.open)} – ${formatTime12h(entry.close)}`;
  }
  return entry.display;
}

export default function VisitFooter({ cafe, sectionNumber = '10', hasReviews = true }) {
  const { dayIndex: todayIndex } = getCafeNow(cafe.timeZone);
  const [notice, setNotice] = useState(null);
  const [ref, visible] = useReveal(0.08);

  const showNotice = (label) => {
    setNotice(`Sample mode: update ${label} in src/data/cafe.js before going live.`);
  };

  return (
    <footer
      id="visit"
      className="surface-dark section section-divider-dark site-footer grain-surface"
      aria-labelledby="visit-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="visit-header">
          <p className="section-index-row tabular">
            <span>{sectionNumber}</span>
            <span className="section-index-rule" aria-hidden="true" />
            <span>Location and hours</span>
          </p>
          <h2 id="visit-heading" className="heading-section">
            Visit us
          </h2>
        </div>

        <div className="visit-grid">
          <div>
            <h3 className="visit-subheading">Opening hours</h3>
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
                      {isToday && <span className="tabular">(Today)</span>}
                    </span>
                    <span className="tabular">{formatHoursRow(entry)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="placeholder-notice">
              Time zone: {cafe.timeZoneLabel}
            </p>
          </div>

          <div className="visit-details">
            <div className="detail-block">
              <h3 className="visit-subheading">Address</h3>
              <p className="detail-value">{cafe.address}</p>
              <div className="visit-actions">
                {cafe.googleMapsUrl ? (
                  <a
                    href={cafe.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sheen"
                  >
                    <span>Get directions</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-sheen"
                    onClick={() => showNotice('Google Maps link')}
                  >
                    <span>Get directions</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="detail-block">
              <h3 className="visit-subheading">Phone</h3>
              {cafe.phoneHref ? (
                <a href={`tel:${cafe.phoneHref}`} className="detail-link tabular">
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{cafe.phoneDisplay}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="detail-link detail-link-btn tabular"
                  onClick={() => showNotice('phone number')}
                >
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{cafe.phoneDisplay}</span>
                </button>
              )}
            </div>

            <div className="detail-block">
              <h3 className="visit-subheading">Instagram</h3>
              {cafe.instagramUrl ? (
                <a
                  href={cafe.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-link"
                >
                  <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{cafe.instagramHandle}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="detail-link detail-link-btn"
                  onClick={() => showNotice('Instagram URL')}
                >
                  <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{cafe.instagramHandle}</span>
                </button>
              )}
            </div>

            {notice && (
              <p className="placeholder-notice" role="status" aria-live="polite">
                {notice}
              </p>
            )}
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          {cafe.name}
        </p>

        <nav className="footer-quick-nav" aria-label="Page sections">
          <a href="#menu" className="footer-nav-link">Menu</a>
          <a href="#rhythm" className="footer-nav-link">Daily rhythm</a>
          <a href="#story" className="footer-nav-link">Our story</a>
          <a href="#craft" className="footer-nav-link">Craft</a>
          <a href="#gallery" className="footer-nav-link">Gallery</a>
          <a href="#gatherings" className="footer-nav-link">Group tables</a>
          <a href="#faq" className="footer-nav-link">Good to know</a>
          {hasReviews && <a href="#reviews" className="footer-nav-link">Guest notes</a>}
          <a href="#book" className="footer-nav-link">Book a table</a>
        </nav>

        <div className="footer-bottom">
          <span>
            {cafe.name} · {cafe.city}
          </span>
          <span>
            {cafe.isSampleData
              ? 'Sample preview data — customize in src/data/cafe.js'
              : `${cafe.name}`}
          </span>
        </div>
      </div>
    </footer>
  );
}
