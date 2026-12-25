import { useEffect, useState } from 'react';

export default function PhoneActionBar() {
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById('book');
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setBookingVisible(Boolean(entry && entry.isIntersecting));
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`phone-action-bar surface-dark${bookingVisible ? ' is-hidden' : ''}`}
      aria-label="Quick actions"
      aria-hidden={bookingVisible}
    >
      <div className="phone-action-bar-inner">
        <a
          href="#menu"
          className="btn btn-secondary-dark"
          tabIndex={bookingVisible ? -1 : 0}
        >
          Menu
        </a>
        <a
          href="#book"
          className="btn btn-primary"
          tabIndex={bookingVisible ? -1 : 0}
        >
          Book a table
        </a>
      </div>
    </nav>
  );
}
