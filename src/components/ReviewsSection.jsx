import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function ReviewsSection({ reviews, isSample }) {
  const [sectionRef, visible] = useSectionReveal();

  if (!reviews || reviews.length === 0) {
    return null;
  }

  const list = reviews.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className={`surface-light section section-divider-light motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        <div className="reviews-header anim-rise">
          <h2 id="reviews-heading" className="heading-section">
            Guest notes
          </h2>
          {isSample && (
            <p className="reviews-sample-note">
              Sample quotes — replace before launch
            </p>
          )}
        </div>

        <div className="reviews-grid">
          {list.map((item, idx) => (
            <blockquote
              key={`${item.author}-${idx}`}
              className="review-quote anim-rise"
              style={{ '--stagger': `${80 + idx * 80}ms` }}
            >
              <p className="review-text">“{item.quote}”</p>
              <footer className="review-author">{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
