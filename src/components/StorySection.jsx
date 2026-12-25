import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function StorySection({ story, city }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="story"
      className={`surface-light section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="story-heading"
    >
      <div className="container story-spread">
        <div className="photo-frame story-media anim-wipe-left">
          <img
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="story-copy">
          <h2 id="story-heading" className="heading-section anim-rise" style={{ '--stagger': '60ms' }}>
            {story.heading}
          </h2>

          <p className="story-body anim-rise" style={{ '--stagger': '120ms' }}>
            {story.text}
          </p>

          <dl className="story-facts">
            <div className="story-fact-row anim-rise" style={{ '--stagger': '180ms' }}>
              <dt className="story-fact-label">Neighbourhood</dt>
              <dd className="story-fact-value">{city}</dd>
            </div>
            <div className="story-fact-row anim-rise" style={{ '--stagger': '230ms' }}>
              <dt className="story-fact-label">Service</dt>
              <dd className="story-fact-value">Morning, afternoon, evening</dd>
            </div>
            <div className="story-fact-row anim-rise" style={{ '--stagger': '280ms' }}>
              <dt className="story-fact-label">Bookings</dt>
              <dd className="story-fact-value">WhatsApp reply confirmation</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
