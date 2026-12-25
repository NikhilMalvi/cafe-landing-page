import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function MenuSection({ tabs, activeId, onTabChange, onBookForTab, currency }) {
  const tabRefs = useRef([]);

  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeId)
  );
  const activeTab = tabs[activeIndex] || tabs[0];

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onTabChange(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="menu" className="surface-light section" aria-labelledby="menu-heading">
      <div className="container">
        <div className="menu-header">
          <h2 id="menu-heading" className="heading-section">
            Menu through the day
          </h2>

          <div className="menu-controls">
            <div className="tablist-shell">
              <div className="tablist" role="tablist" aria-label="Menu time of day">
                <span
                  className="tab-slider"
                  aria-hidden="true"
                  style={{ transform: `translateX(${activeIndex * 100}%)` }}
                />
                {tabs.map((tab, index) => {
                  const selected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      className="tab-btn"
                      onClick={() => onTabChange(tab.id)}
                      onKeyDown={(event) => handleKeyDown(event, index)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="menu-meta tabular">
              {activeTab.windowLabel} · Prices in {currency}
            </p>
          </div>
        </div>

        <div
          id={`panel-${activeTab.id}`}
          key={activeTab.id}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          tabIndex={0}
          className="menu-panel menu-panel-fade"
        >
          <div className="menu-sheet-container">
            <ul className="menu-list">
              {activeTab.items.map((item) => (
                <li key={item.id} className="menu-row">
                  <div className="menu-row-text">
                    <span className="menu-item-name">{item.name}</span>
                    <span className="menu-item-desc">{item.description}</span>
                  </div>
                  <span className="menu-item-price tabular">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="menu-photo-column menu-photo-container">
            <div className="menu-photo">
              <img
                src={activeTab.image.src}
                alt={activeTab.image.alt}
                width={activeTab.image.width}
                height={activeTab.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="menu-photo-footer">
              <div className="menu-photo-meta tabular">
                <span className="menu-photo-label">{activeTab.label} service</span>
                <span>{activeTab.windowLabel}</span>
              </div>
              <button
                type="button"
                className="menu-book-link"
                onClick={() => onBookForTab(activeTab)}
              >
                <span>Book for {activeTab.label.toLowerCase()}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
