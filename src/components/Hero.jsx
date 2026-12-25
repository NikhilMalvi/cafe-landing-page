import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { formatClockNow } from '../utils/time.js';

export default function Hero({ city, timeZone, headline, description, status, image }) {
  const [clock, setClock] = useState(() => formatClockNow(timeZone));
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClockNow(timeZone));
    }, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let rafId = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const y = Math.min(48, Math.max(0, window.scrollY * 0.08));
        setParallaxY(y);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const liveDotClass =
    status.isOpen === true
      ? 'status-dot is-open is-live'
      : status.isOpen === false
        ? 'status-dot is-closed'
        : 'status-dot';

  return (
    <section id="top" className="surface-dark hero-section grain-surface" aria-labelledby="hero-heading">
      <div className="hero-top-band">
        <div className="container hero-stage">
          <div className="hero-copy hero-animate">
            <p className="hero-eyebrow tabular" role="status" aria-live="polite">
              <span className={liveDotClass} aria-hidden="true" />
              <span>{status.label}</span>
            </p>

            <h1 id="hero-heading" className="heading-hero">
              {headline}
            </h1>

            <p className="hero-description">{description}</p>

            <div className="hero-actions">
              <a href="#book" className="btn btn-primary btn-sheen">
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
              className="hero-parallax-img"
              style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
            />
          </div>
        </div>
      </div>

      <div className="hero-meta-bar">
        <div className="container hero-meta-inner">
          <div className="hero-meta-group tabular">
            <span className="hero-status">
              <span className="status-dot is-open" aria-hidden="true" />
              <span>{city}</span>
            </span>
            <span className="hero-meta-sep" aria-hidden="true">/</span>
            <span>Cafe time {clock}</span>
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
