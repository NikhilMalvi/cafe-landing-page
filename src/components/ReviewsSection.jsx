export default function ReviewsSection({ reviews, isSample }) {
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
      <div className="container">
        <div className="reviews-header">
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
