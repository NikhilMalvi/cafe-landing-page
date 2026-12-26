import { ArrowRight } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

const STORY_STATS = [
  { value: '32', label: 'Indoor seats' },
  { value: '6 am', label: 'Daily bakehouse' },
  { value: 'Weekly', label: 'Small-batch roasts' },
];

const HOUSE_NOTES = [
  {
    step: 'Opening',
    detail: 'Overnight-proofed sourdough, laminated croissants, and single-origin filter coffee poured to order.',
  },
  {
    step: 'Afternoon',
    detail: 'Cold brew tonic, iced espresso, and warm open tartines built for unhurried lunch tables.',
  },
  {
    step: 'After five',
    detail: 'Short espresso pulls, salted caramel tart, cascara fizz, and spiced hot cacao under low lamps.',
  },
];

export default function StorySection({ story, city }) {
  const [sectionRef, visible] = useSectionReveal();

  return (
    <section
      ref={sectionRef}
      id="story"
      className={`surface-sage story-band section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div className="story-top-row anim-rise">
          <div className="story-heading-col">
            <h2 id="story-heading" className="display-section">
              Our story
            </h2>
            <p className="story-location mono">12th Main, Indiranagar · {city}</p>
          </div>

          <p className="story-lead">{story.text}</p>
        </div>

        <div className="story-grid">
          <figure className="story-media-col anim-rise" style={{ '--stagger': '80ms' }}>
            <div className="photo-frame story-photo">
              <img
                src={story.image.src}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="story-caption mono">
              Hand-poured filter bar · Morning service
            </figcaption>
          </figure>

          <div className="story-details-col">
            <dl className="story-stats-grid anim-rise" style={{ '--stagger': '120ms' }}>
              {STORY_STATS.map((item) => (
                <div key={item.label} className="story-stat">
                  <dd className="story-stat-value tabular">{item.value}</dd>
                  <dt className="story-stat-label mono">{item.label}</dt>
                </div>
              ))}
            </dl>

            <ol className="story-chapters">
              {HOUSE_NOTES.map((note, idx) => (
                <li
                  key={note.step}
                  className="story-chapter anim-rise"
                  style={{ '--stagger': `${160 + idx * 50}ms` }}
                >
                  <h3 className="story-chapter-title">{note.step}</h3>
                  <p className="story-chapter-text">{note.detail}</p>
                </li>
              ))}
            </ol>

            <a
              href="#craft"
              className="editorial-link story-link anim-rise"
              style={{ '--stagger': '320ms' }}
            >
              <span>Coffee and kitchen</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
