import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export default function FaqSection({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="surface-light section"
      aria-labelledby="faq-heading"
    >
      <div className="container faq-layout">
        <div className="faq-header">
          <p className="section-index-row tabular">
            <span>07</span>
            <span className="section-index-rule" aria-hidden="true" />
            <span>Before you visit</span>
          </p>
          <h2 id="faq-heading" className="heading-section">
            Good to know
          </h2>
          <p className="faq-intro">
            Quick answers to common questions before you stop by or send a table request.
          </p>
        </div>

        <ul className="faq-list">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <li key={item.id} className="faq-item">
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
                    {isOpen ? (
                      <Minus size={18} strokeWidth={1.5} />
                    ) : (
                      <Plus size={18} strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="faq-answer-panel"
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
