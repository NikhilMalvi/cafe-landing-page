import { ArrowRight } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function DailyRhythmSection({ phases, menuTabs, onSelectMenuTab }) {
  const [sectionRef, visible] = useSectionReveal();

  const handleSelect = (tabId) => {
    onSelectMenuTab(tabId);
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="rhythm"
      className={`surface-dark section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="rhythm-heading"
    >
      <div className="container">
        <div className="rhythm-header anim-rise">
          <h2 id="rhythm-heading" className="display-section">
            Three shifts of <em>light</em>
          </h2>
          <p className="rhythm-intro">
            One room from first pour at eight until late dessert under brass lamps
          </p>
        </div>

        <ul className="rhythm-grid">
          {phases.map((phase, idx) => {
            const matchedTab = menuTabs.find((tab) => tab.id === phase.id);
            return (
              <li
                key={phase.id}
                data-phase={phase.id}
                className="rhythm-item anim-rise"
                style={{ '--stagger': `${80 + idx * 80}ms` }}
              >
                {matchedTab?.image && (
                  <div className="photo-frame rhythm-photo anim-media-settle">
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
                  <p className="rhythm-window mono">{phase.window}</p>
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
