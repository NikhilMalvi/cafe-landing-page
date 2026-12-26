import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function StorySection({ story, city }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="story"
      className={`surface-light story-band motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="story-heading"
    >
      <div className="story-bleed-grid">
        <div className="story-bleed-media anim-wipe-left">
          <img
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="story-bleed-copy">
          <div className="story-copy-inner">
            <h2 id="story-heading" className="display-section anim-rise" style={{ '--stagger': '60ms' }}>
              Our <em>story</em>
            </h2>

            <p className="story-lead anim-rise" style={{ '--stagger': '120ms' }}>
              {story.text}
            </p>

            <dl className="story-facts">
              <div className="story-fact-row anim-rise" style={{ '--stagger': '180ms' }}>
                <dt className="story-fact-label mono">Neighbourhood</dt>
                <dd className="story-fact-value">12th Main, {city}</dd>
              </div>
              <div className="story-fact-row anim-rise" style={{ '--stagger': '230ms' }}>
                <dt className="story-fact-label mono">Roasting</dt>
                <dd className="story-fact-value">Weekly small batches</dd>
              </div>
              <div className="story-fact-row anim-rise" style={{ '--stagger': '280ms' }}>
                <dt className="story-fact-label mono">Seating</dt>
                <dd className="story-fact-value">32 indoor seats and bench</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
