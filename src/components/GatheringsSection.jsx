import { ArrowUpRight } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function GatheringsSection({ gatherings, onRequestGroup }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="gatherings"
      className={`surface-light section section-divider-light motion-section motion-clip-x${visible ? ' is-in' : ''}`}
      aria-labelledby="gatherings-heading"
    >
      <div className="container gatherings-spread">
        <div className="photo-frame gatherings-media anim-slide-left">
          <img
            src={gatherings.image.src}
            alt={gatherings.image.alt}
            width={gatherings.image.width}
            height={gatherings.image.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="gatherings-copy anim-slide-right" style={{ '--stagger': '80ms' }}>
          <h2 id="gatherings-heading" className="display-section">
            The long <em>table</em>
          </h2>

          <p className="gatherings-desc">{gatherings.description}</p>

          <dl className="gatherings-specs">
            {gatherings.details.map((row, idx) => (
              <div
                key={row.label}
                className="gatherings-spec-row anim-rise"
                style={{ '--stagger': `${140 + idx * 50}ms` }}
              >
                <dt className="gatherings-spec-label mono">{row.label}</dt>
                <dd className="gatherings-spec-value">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="gatherings-actions anim-rise" style={{ '--stagger': '340ms' }}>
            <button
              type="button"
              className="btn btn-espresso"
              onClick={onRequestGroup}
            >
              <span>Request the long table</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
