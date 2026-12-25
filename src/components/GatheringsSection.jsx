import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';

export default function GatheringsSection({ gatherings }) {
  const [ref, visible] = useReveal(0.14);

  return (
    <section
      id="gatherings"
      className="surface-dark section grain-surface"
      aria-labelledby="gatherings-heading"
    >
      <div
        ref={ref}
        className={`container gatherings-grid reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="photo-frame gatherings-photo image-zoom-frame">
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
            <a href="#book" className="btn btn-primary btn-sheen">
              <span>Request a group table</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
