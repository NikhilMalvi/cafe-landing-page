import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function CraftSection({ craft }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="craft"
      className={`surface-cocoa section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="craft-heading"
    >
      <div className="container">
        <div className="craft-top-split">
          <div className="photo-frame craft-feature-media anim-media-settle">
            <img
              src={craft.image.src}
              alt={craft.image.alt}
              width={craft.image.width}
              height={craft.image.height}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="craft-top-copy anim-rise" style={{ '--stagger': '90ms' }}>
            <h2 id="craft-heading" className="display-section">
              Sourcing <em>&amp; kitchen</em>
            </h2>
            <p className="craft-intro">{craft.intro}</p>
          </div>
        </div>

        <div className="craft-ledger">
          {craft.pillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="craft-pillar anim-rise"
              style={{ '--stagger': `${120 + idx * 70}ms` }}
            >
              <p className="craft-pillar-meta mono">{pillar.meta}</p>
              <h3 className="craft-pillar-title">{pillar.title}</h3>
              <p className="craft-pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
