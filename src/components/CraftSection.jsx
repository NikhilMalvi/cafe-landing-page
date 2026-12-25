import { useReveal } from '../hooks/useReveal.js';

export default function CraftSection({ craft }) {
  const [ref, visible] = useReveal(0.14);

  return (
    <section
      id="craft"
      className="surface-light section section-divider-light"
      aria-labelledby="craft-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="craft-header">
          <div>
            <p className="section-index-row tabular">
              <span>04</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>Craft and sourcing</span>
            </p>
            <h2 id="craft-heading" className="heading-section">
              {craft.heading}
            </h2>
          </div>
          <p className="craft-intro">{craft.intro}</p>
        </div>

        <div className="craft-layout">
          <div className="craft-pillars">
            {craft.pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="craft-pillar"
                style={{ '--delay': `${idx * 60}ms` }}
              >
                <div className="craft-pillar-top tabular">
                  <span className="craft-pillar-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="craft-pillar-meta">{pillar.meta}</span>
                </div>
                <h3 className="craft-pillar-title">{pillar.title}</h3>
                <p className="craft-pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="photo-frame craft-photo image-zoom-frame">
            <img
              src={craft.image.src}
              alt={craft.image.alt}
              width={craft.image.width}
              height={craft.image.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
