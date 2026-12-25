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
      <div className="container">
        <div className="hero-canvas">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            decoding="async"
            className="hero-canvas-img"
          />
          <div className="hero-canvas-scrim" aria-hidden="true" />

          <div className="hero-canvas-top hero-animate">
            <p className="hero-status-pill tabular" role="status" aria-live="polite">
              <span className={dotClass} aria-hidden="true" />
              <span>{status.label}</span>
            </p>
            <p className="hero-clock-label tabular">
              {city} · {clock}
            </p>
          </div>

          <div className="hero-canvas-bottom hero-animate-delay">
            <div className="hero-headline-block">
              <h1 id="hero-heading" className="heading-hero">
                {headline}
              </h1>
              <p className="hero-description">{description}</p>
            </div>

            <div className="hero-action-cluster">
              <div className="hero-actions">
                <a href="#book" className="btn btn-primary">
                  Book a table
                </a>
                <a href="#menu" className="btn btn-hero-ghost">
                  <span>See menu</span>
                  <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
              <a href="#visit" className="hero-inline-meta tabular">
                <span>Today {todayHoursLabel}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
