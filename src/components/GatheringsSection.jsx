import { ArrowUpRight } from 'lucide-react';

export default function GatheringsSection({ gatherings, onRequestGroup }) {
  return (
    <section
      id="gatherings"
      className="surface-dark section"
      aria-labelledby="gatherings-heading"
    >
      <div className="container">
        <div className="gatherings-frame">
          <div className="gatherings-media-col">
            <img
              src={gatherings.image.src}
              alt={gatherings.image.alt}
              width={gatherings.image.width}
              height={gatherings.image.height}
              loading="lazy"
              decoding="async"
              className="gatherings-frame-img"
            />
          </div>

          <div className="gatherings-copy-col">
            <h2 id="gatherings-heading" className="heading-section">
              {gatherings.heading}
            </h2>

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
              <button
                type="button"
                className="btn btn-primary"
                onClick={onRequestGroup}
              >
                <span>Request a group table</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
