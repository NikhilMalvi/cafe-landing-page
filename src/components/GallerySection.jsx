export default function GallerySection({ photos }) {
  return (
    <section
      id="gallery"
      className="surface-light section section-divider-light"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery-header">
          <h2 id="gallery-heading" className="heading-section">
            Inside the cafe
          </h2>
        </div>

        <div className="gallery-grid">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className={`photo-frame gallery-item${photo.featured ? ' gallery-item-large' : ''}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
