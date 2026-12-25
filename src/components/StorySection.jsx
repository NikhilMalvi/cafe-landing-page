export default function StorySection({ story, city }) {
  return (
    <section
      id="story"
      className="surface-light story-band"
      aria-labelledby="story-heading"
    >
      <div className="story-full-grid">
        <div className="story-media-bleed">
          <img
            src={story.image.src}
            alt={story.image.alt}
            width={story.image.width}
            height={story.image.height}
            loading="lazy"
            decoding="async"
            className="story-bleed-img"
          />
        </div>

        <div className="story-content-col">
          <div className="story-copy">
            <h2 id="story-heading" className="heading-section">
              {story.heading}
            </h2>

            <p className="story-body">{story.text}</p>

            <dl className="story-facts">
              <div className="story-fact-row">
                <dt className="story-fact-label">Neighbourhood</dt>
                <dd className="story-fact-value">{city}</dd>
              </div>
              <div className="story-fact-row">
                <dt className="story-fact-label">Service</dt>
                <dd className="story-fact-value">Morning, afternoon, evening</dd>
              </div>
              <div className="story-fact-row">
                <dt className="story-fact-label">Bookings</dt>
                <dd className="story-fact-value">WhatsApp reply confirmation</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
