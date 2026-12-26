import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function ReviewsSection({ reviews, isSample }) {
  const [sectionRef, visible] = useSectionReveal();

  if (!reviews || reviews.length === 0) {
    return null;
  }

  const [featured, ...others] = reviews.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className={`surface-petrol section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header anim-rise">
          <h2 id="reviews-heading" className="display-section">
            Guest <em>notes</em>
          </h2>
          {isSample && (
            <p className="reviews-sample-note mono">
              Sample quotes — replace before launch
            </p>
          )}
        </div>

        <div className="reviews-asymmetric">
          <figure
            className="review-featured anim-rise"
            style={{ '--stagger': '70ms' }}
          >
            <blockquote>
              <p className="review-featured-text">“{featured.quote}”</p>
            </blockquote>
            <figcaption className="review-author review-author-featured mono">
              {featured.author}
            </figcaption>
          </figure>

          <div className="reviews-stack">
            {others.map((item, idx) => (
              <figure
                key={`${item.author}-${idx}`}
                className="review-secondary anim-rise"
                style={{ '--stagger': `${140 + idx * 80}ms` }}
              >
                <blockquote>
                  <p className="review-secondary-text">“{item.quote}”</p>
                </blockquote>
                <figcaption className="review-author mono">{item.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
