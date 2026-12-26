import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { formatClockNow, formatTime12h, getCafeNow } from '../utils/time.js';

export default function Hero({ city, timeZone, description, status, hours, image }) {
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
      : 'Check hours';

  const dotClass =
    status.isOpen === true
      ? 'status-dot is-open'
      : status.isOpen === false
        ? 'status-dot is-closed'
        : 'status-dot';

  return (
    <section id="top" className="surface-dark hero-section" aria-labelledby="hero-heading">
      <div className="hero-canvas">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          decoding="async"
          className="hero-canvas-img hero-bg-settle"
        />
        <div className="hero-canvas-scrim" aria-hidden="true" />

        <div className="container hero-layout">
          <div className="hero-main-row">
            <div className="hero-title-group">
              <p className="hero-status-line mono anim-hero-1" role="status" aria-live="polite">
                <span className={dotClass} aria-hidden="true" />
                <span>{status.label}</span>
                <span className="hero-sep" aria-hidden="true">/</span>
                <span>{city} {clock}</span>
              </p>

              <h1 id="hero-heading" className="display-hero anim-hero-2">
                Linden <em>House</em>
              </h1>

              <p className="hero-description anim-hero-3">{description}</p>
            </div>

            <div className="hero-cta-group anim-hero-4">
              <a href="#book" className="btn btn-brass">
                Reserve a table
              </a>
              <a href="#menu" className="btn btn-hero-outline">
                <span>Explore menu</span>
                <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-bottom-rail mono anim-hero-4">
            <div className="hero-rail-item">
              <span className="hero-rail-label">Location</span>
              <span>12th Main, Indiranagar</span>
            </div>
            <div className="hero-rail-item">
              <span className="hero-rail-label">Hours today</span>
              <span>{todayHoursLabel}</span>
            </div>
            <a href="#visit" className="hero-rail-link">
              <span>Directions &amp; contact</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
