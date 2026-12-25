import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GallerySection({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const triggerRefs = useRef([]);
  const closeBtnRef = useRef(null);

  const closeLightbox = () => {
    const prevIdx = selectedIndex;
    setSelectedIndex(null);
    if (prevIdx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[prevIdx]?.focus();
      });
    }
  };

  const showPrev = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  };

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="surface-light section section-divider-light"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery-header">
          <div>
            <p className="section-index-row tabular">
              <span>03</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>Atmosphere</span>
            </p>
            <h2 id="gallery-heading" className="heading-section">
              Inside the cafe
            </h2>
          </div>

          <p className="gallery-hint">Select any photo to view full size</p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              className={`gallery-item-btn${photo.featured ? ' gallery-item-large' : ''}`}
              aria-label={`View photo ${index + 1} of ${photos.length}: ${photo.alt}`}
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-item-badge tabular" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox-backdrop surface-dark"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div className="lightbox-topbar">
            <span className="lightbox-count tabular">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-icon-btn"
              onClick={closeLightbox}
              aria-label="Close photo preview"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className="lightbox-stage">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              className="lightbox-image"
            />
          </div>

          <div className="lightbox-footer">
            <p className="lightbox-caption">{activePhoto.alt}</p>
            <div className="lightbox-nav">
              <button
                type="button"
                className="lightbox-icon-btn"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lightbox-icon-btn"
                onClick={showNext}
                aria-label="Next photo"
              >
                <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
