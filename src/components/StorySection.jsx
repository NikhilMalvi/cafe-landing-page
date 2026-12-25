import { useReveal } from '../hooks/useReveal.js';

export default function StorySection({ story, city }) {
  const [ref, visible] = useReveal(0.14);

  return (
    <section
      id="story"
      className="surface-light section section-divider-light"
      aria-labelledby="story-heading"
    >
      <div
        ref={ref}
        className={`container story-grid reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="story-photo-wrap">
          <div className="photo-frame story-photo image-zoom-frame">
            <img
              src={story.image.src}
              alt={story.image.alt}
              width={story.image.width}
              height={story.image.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="story-copy">
          <div>
            <p className="section-index-row tabular">
              <span>03</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>The cafe</span>
            </p>
            <h2 id="story-heading" className="heading-section">
              {story.heading}
            </h2>
          </div>

          <p className="story-body">{story.text}</p>

          <dl className="story-facts">
            <div className="story-fact-row">
              <dt className="story-fact-label">Location</dt>
              <dd className="story-fact-value">{city}</dd>
            </div>
            <div className="story-fact-row">
              <dt className="story-fact-label">Service</dt>
              <dd className="story-fact-value">Morning · Afternoon · Evening</dd>
            </div>
            <div className="story-fact-row">
              <dt className="story-fact-label">Table bookings</dt>
              <dd className="story-fact-value">Confirmed via WhatsApp reply</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
