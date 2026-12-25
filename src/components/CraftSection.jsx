import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function CraftSection({ craft }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="craft"
      className={`surface-light section section-divider-light motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="craft-heading"
    >
      <div className="container">
        <div className="craft-header anim-rise">
          <h2 id="craft-heading" className="heading-section">
            {craft.heading}
          </h2>
          <p className="craft-intro">{craft.intro}</p>
        </div>

        <div className="photo-frame craft-showcase anim-media-settle" style={{ '--stagger': '80ms' }}>
          <img
            src={craft.image.src}
            alt={craft.image.alt}
            width={craft.image.width}
            height={craft.image.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="craft-ledger">
          {craft.pillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="craft-pillar anim-rise"
              style={{ '--stagger': `${120 + idx * 70}ms` }}
            >
              <p className="craft-pillar-meta">{pillar.meta}</p>
              <h3 className="craft-pillar-title">{pillar.title}</h3>
              <p className="craft-pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
