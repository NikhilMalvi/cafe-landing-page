export default function Hero({ headline, description, status, image }) {
  const dotClass =
    status.isOpen === true
      ? 'status-dot is-open'
      : status.isOpen === false
        ? 'status-dot is-closed'
        : 'status-dot';

  return (
    <section id="top" className="surface-dark hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy hero-animate">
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
          <p className="hero-status" role="status" aria-live="polite">
            <span className={dotClass} aria-hidden="true" />
            <span>{status.label}</span>
          </p>
        </div>

        <div className="photo-frame hero-media hero-animate-delay">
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
    </section>
  );
}
