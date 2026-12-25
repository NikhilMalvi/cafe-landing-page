import { ArrowRight } from 'lucide-react';

export default function DailyRhythmSection({ phases, menuTabs, onSelectMenuTab }) {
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
          <h2 id="rhythm-heading" className="heading-section">
            Three parts of the day
          </h2>
          <p className="rhythm-intro">
            One room shifting from morning filter pours to midday lunches and warm dusk lamps.
          </p>
        </div>

        <ul className="rhythm-grid">
          {phases.map((phase) => {
            const matchedTab = menuTabs.find((tab) => tab.id === phase.id);
            return (
              <li key={phase.id} className="rhythm-item">
                {matchedTab?.image && (
                  <div className="photo-frame rhythm-photo">
                    <img
                      src={matchedTab.image.src}
                      alt={matchedTab.image.alt}
                      width={matchedTab.image.width}
                      height={matchedTab.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="rhythm-body">
                  <p className="rhythm-window tabular">{phase.window}</p>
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
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
