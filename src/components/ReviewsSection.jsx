import { useReveal } from '../hooks/useReveal.js';

export default function ReviewsSection({ reviews, isSample, sectionNumber = '08' }) {
  const [ref, visible] = useReveal(0.08);

  if (!reviews || reviews.length === 0) {
    return null;
  }

  const list = reviews.slice(0, 3);

  return (
    <section
      id="reviews"
      className="surface-light section section-divider-light"
      aria-labelledby="reviews-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="reviews-header">
          <div>
            <p className="section-index-row tabular">
              <span>{sectionNumber}</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>From the tables</span>
            </p>
            <h2 id="reviews-heading" className="heading-section">
              Guest notes
            </h2>
          </div>
          {isSample && (
            <p className="reviews-sample-note">
              Sample preview quotes — replace in src/data/cafe.js
            </p>
          )}
        </div>

        <div className="reviews-grid">
          {list.map((item, idx) => (
            <blockquote key={`${item.author}-${idx}`} className="review-quote">
              <p className="review-text">“{item.quote}”</p>
              <footer className="review-author">{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
