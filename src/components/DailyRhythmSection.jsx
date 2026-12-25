import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';

export default function DailyRhythmSection({ phases, onSelectMenuTab }) {
  const [sectionRef, visible] = useReveal(0.14);

  const handleSelect = (tabId) => {
    onSelectMenuTab(tabId);
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--spot-x', `${x}px`);
    event.currentTarget.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <section
      id="rhythm"
      className="surface-dark section grain-surface"
      aria-labelledby="rhythm-heading"
    >
      <div
        ref={sectionRef}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="rhythm-header">
          <div>
            <p className="section-index-row tabular">
              <span>02</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>Through the day</span>
            </p>
            <h2 id="rhythm-heading" className="heading-section">
              One cafe, three shifts of light
            </h2>
          </div>
          <p className="rhythm-intro">
            From early counter pours to quiet tables under brass lamps, jump straight into any part of the day.
          </p>
        </div>

        <ol className="rhythm-grid">
          {phases.map((phase, idx) => (
            <li
              key={phase.id}
              className="rhythm-item spotlight-card"
              style={{ '--delay': `${idx * 70}ms` }}
              onPointerMove={handlePointerMove}
            >
              <div className="rhythm-item-top tabular">
                <span className="rhythm-step">{phase.step}</span>
                <span className="rhythm-window">{phase.window}</span>
              </div>

              <h3 className="rhythm-title">{phase.title}</h3>
              <p className="rhythm-summary">{phase.summary}</p>

              <button
                type="button"
                className="rhythm-jump-btn"
                onClick={() => handleSelect(phase.id)}
              >
                <span>{phase.cta}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
