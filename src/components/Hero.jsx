import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { formatClockNow, formatTime12h, getCafeNow } from '../utils/time.js';

export default function Hero({ city, timeZone, headline, description, status, hours, image }) {
  const [clock, setClock] = useState(() => formatClockNow(timeZone));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClockNow(timeZone));
    }, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  const { dayIndex } = getCafeNow(timeZone);
  const todayEntry = hours?.find((entry) => entry.dayIndex === dayIndex);
  const todayHoursLabel = todayEntry?.closed
    ? 'Closed today'
    : todayEntry?.open && todayEntry?.close
      ? `${formatTime12h(todayEntry.open)} – ${formatTime12h(todayEntry.close)}`
      : '[OPENING HOURS]';

  const dotClass =
    status.isOpen === true
      ? 'status-dot is-open'
      : status.isOpen === false
        ? 'status-dot is-closed'
        : 'status-dot';

  return (
    <section id="top" className="surface-dark hero-section" aria-labelledby="hero-heading">
      <div className="hero-split">
        <div className="hero-copy-col hero-animate">
          <div className="hero-copy">
            <p className="hero-status-line tabular" role="status" aria-live="polite">
              <span className={dotClass} aria-hidden="true" />
              <span>{status.label}</span>
            </p>

            <h1 id="hero-heading" className="heading-hero">
              {headline}
            </h1>

            <p className="hero-description">{description}</p>

            <div className="hero-actions">
              <a href="#book" className="btn btn-primary">
                Book a table
              </a>
              <a href="#menu" className="btn btn-secondary-dark">
                See menu
              </a>
            </div>
          </div>
        </div>

        <div className="hero-media-col hero-animate-delay">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            decoding="async"
            className="hero-media-img"
          />
          <div className="hero-photo-tag tabular">
            <span>{city}</span>
            <span aria-hidden="true">·</span>
            <span>{clock}</span>
          </div>
        </div>
      </div>

      <div className="hero-meta-bar">
        <div className="container hero-meta-inner">
          <div className="hero-meta-items tabular">
            <div className="hero-meta-cell">
              <span className="hero-meta-label">Today</span>
              <span className="hero-meta-value">{todayHoursLabel}</span>
            </div>
            <div className="hero-meta-cell">
              <span className="hero-meta-label">Service</span>
              <span className="hero-meta-value">Morning, afternoon, evening</span>
            </div>
          </div>

          <div className="hero-meta-links">
            <a href="#visit" className="hero-meta-link">
              <span>Find us</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a href="#menu" className="hero-meta-link">
              <span>See menu</span>
              <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
