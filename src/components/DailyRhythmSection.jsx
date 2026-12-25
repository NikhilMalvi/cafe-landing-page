import { ArrowRight } from 'lucide-react';

export default function DailyRhythmSection({ phases, onSelectMenuTab }) {
  const handleSelect = (tabId) => {
    onSelectMenuTab(tabId);
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="rhythm"
      className="surface-dark section"
      aria-labelledby="rhythm-heading"
    >
      <div className="container">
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
          {phases.map((phase) => (
            <li key={phase.id} className="rhythm-item">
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
