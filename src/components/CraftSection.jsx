export default function CraftSection({ craft }) {
  return (
    <section
      id="craft"
      className="surface-light section section-divider-light"
      aria-labelledby="craft-heading"
    >
      <div className="container">
        <div className="craft-header">
          <h2 id="craft-heading" className="heading-section">
            {craft.heading}
          </h2>
          <p className="craft-intro">{craft.intro}</p>
        </div>

        <div className="craft-layout">
          <div className="craft-pillars">
            {craft.pillars.map((pillar) => (
              <div key={pillar.id} className="craft-pillar">
                <p className="craft-pillar-meta">{pillar.meta}</p>
                <h3 className="craft-pillar-title">{pillar.title}</h3>
                <p className="craft-pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="photo-frame craft-photo">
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
