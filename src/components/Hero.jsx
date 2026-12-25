import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { formatClockNow } from '../utils/time.js';

export default function Hero({ city, timeZone, headline, description, status, image }) {
  const [clock, setClock] = useState(() => formatClockNow(timeZone));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClockNow(timeZone));
    }, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  const dotClass =
    status.isOpen === true
      ? 'status-dot is-open'
      : status.isOpen === false
        ? 'status-dot is-closed'
        : 'status-dot';

  return (
    <section id="top" className="surface-dark hero-section" aria-labelledby="hero-heading">
      <div className="hero-top-band">
        <div className="container hero-stage">
          <div className="hero-copy hero-animate">
            <p className="hero-eyebrow tabular">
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

        <div className="hero-bleed-wrap hero-animate-delay">
          <div className="photo-frame hero-visual">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>

      <div className="hero-meta-bar">
        <div className="container hero-meta-inner">
          <div className="hero-meta-group tabular">
            <span className="hero-status">
              <span className={dotClass} aria-hidden="true" />
              <span>{city}</span>
            </span>
            <span className="hero-meta-sep" aria-hidden="true">/</span>
            <span>Local time {clock}</span>
            <span className="hero-meta-sep" aria-hidden="true">/</span>
            <span>Morning · Afternoon · Evening</span>
          </div>

          <a href="#menu" className="hero-scroll-link">
            <span>Browse menu</span>
            <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
