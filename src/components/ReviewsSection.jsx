export default function ReviewsSection({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return null;
  }

  const visible = reviews.slice(0, 3);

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
        </div>

        <div className="reviews-grid">
          {visible.map((item, idx) => (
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
