import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal.js';

export default function FaqSection({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);
  const [sectionRef, visible] = useSectionReveal();

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={`surface-light section motion-section${visible ? ' is-in' : ''}`}
      aria-labelledby="faq-heading"
    >
      <div className="container faq-layout">
        <div className="faq-header anim-rise">
          <h2 id="faq-heading" className="display-section">
            Good to <em>know</em>
          </h2>
          <p className="faq-intro">
            Answers to common questions before you stop by or send a table request
          </p>
        </div>

        <ul className="faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <li
                key={item.id}
                className="faq-item anim-rise"
                style={{ '--stagger': `${70 + idx * 50}ms` }}
              >
                <button
                  id={triggerId}
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus size={18} strokeWidth={1.5} className="faq-icon-svg" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`faq-answer-collapse${isOpen ? ' is-open' : ''}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen || undefined}
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
