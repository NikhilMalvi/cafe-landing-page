import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal.js';

export default function MenuSection({ tabs, activeId, onTabChange, currency }) {
  const tabRefs = useRef([]);
  const [headerRef, headerVisible] = useReveal(0.12);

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
        <div
          ref={headerRef}
          className={`menu-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <div className="menu-heading-wrap">
            <p className="section-index-row tabular">
              <span>01</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>All-day board</span>
            </p>
            <h2 id="menu-heading" className="heading-section">
              Menu through the day
            </h2>
          </div>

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
          <ul className="menu-list">
            {activeTab.items.map((item, idx) => (
              <li key={item.id} className="menu-row">
                <span className="menu-row-num tabular">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="menu-row-text">
                  <span className="menu-item-name">
                    <span>{item.name}</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.5}
                      className="menu-row-arrow"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="menu-item-desc">{item.description}</span>
                </div>
                <span className="menu-item-price tabular">{item.price}</span>
              </li>
            ))}
          </ul>

          <figure className="menu-photo-column">
            <div className="photo-frame menu-photo menu-photo-animated">
              <img
                src={activeTab.image.src}
                alt={activeTab.image.alt}
                width={activeTab.image.width}
                height={activeTab.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="menu-photo-caption tabular">
              <span>{activeTab.label} service</span>
              <span>{activeTab.windowLabel}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
