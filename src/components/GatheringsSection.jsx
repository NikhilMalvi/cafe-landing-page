import { ArrowUpRight } from 'lucide-react';

export default function GatheringsSection({ gatherings }) {
  return (
    <section
      id="gatherings"
      className="surface-dark section"
      aria-labelledby="gatherings-heading"
    >
      <div className="container gatherings-grid">
        <div className="photo-frame gatherings-photo">
          <img
            src={gatherings.image.src}
            alt={gatherings.image.alt}
            width={gatherings.image.width}
            height={gatherings.image.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="gatherings-copy">
          <div>
            <p className="section-index-row tabular">
              <span>06</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>Private and group seating</span>
            </p>
            <h2 id="gatherings-heading" className="heading-section">
              {gatherings.heading}
            </h2>
          </div>

          <p className="gatherings-desc">{gatherings.description}</p>

          <dl className="gatherings-specs">
            {gatherings.details.map((row) => (
              <div key={row.label} className="gatherings-spec-row">
                <dt className="gatherings-spec-label">{row.label}</dt>
                <dd className="gatherings-spec-value tabular">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="gatherings-actions">
            <a href="#book" className="btn btn-primary">
              <span>Request a group table</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
