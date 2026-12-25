import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function MarqueeStrip({ items }) {
  const [paused, setPaused] = useState(false);
  const sequence = [...items, ...items];

  return (
    <div
      className={`marquee-strip surface-dark${paused ? ' is-paused' : ''}`}
      role="region"
      aria-label="Cafe highlights"
    >
      <div className="marquee-inner">
        <div className="marquee-viewport" aria-hidden="true">
          <div className="marquee-track">
            {sequence.map((label, idx) => (
              <span key={`${label}-${idx}`} className="marquee-item">
                <span>{label}</span>
                <span className="marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="marquee-pause-btn"
          aria-pressed={paused}
          aria-label={paused ? 'Resume highlights ticker' : 'Pause highlights ticker'}
          onClick={() => setPaused((prev) => !prev)}
        >
          {paused ? (
            <Play size={14} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause size={14} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
    </div>
  );
}
