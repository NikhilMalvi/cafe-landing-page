import { useEffect, useState } from 'react';
import { cafe } from './data/cafe.js';
import { getDefaultMenuTab, getOpenStatus } from './utils/time.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MenuSection from './components/MenuSection.jsx';
import DailyRhythmSection from './components/DailyRhythmSection.jsx';
import StorySection from './components/StorySection.jsx';
import CraftSection from './components/CraftSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import GatheringsSection from './components/GatheringsSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';
import BookingSection from './components/BookingSection.jsx';
import VisitFooter from './components/VisitFooter.jsx';
import PhoneActionBar from './components/PhoneActionBar.jsx';

export default function App() {
  const [status, setStatus] = useState(() => getOpenStatus(cafe.hours, cafe.timeZone));
  const [activeMenuTab, setActiveMenuTab] = useState(() => getDefaultMenuTab(cafe.timeZone));
  const [bookingPreset, setBookingPreset] = useState(null);

  useEffect(() => {
    document.title = `${cafe.name} — ${cafe.city}`;
    const timer = window.setInterval(() => {
      setStatus(getOpenStatus(cafe.hours, cafe.timeZone));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const triggerBookingPreset = (preset) => {
    setBookingPreset({ ...preset, id: Date.now() });
    const bookEl = document.getElementById('book');
    bookEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header cafeName={cafe.name} />

      <main id="main">
        <Hero
          city={cafe.city}
          timeZone={cafe.timeZone}
          headline={cafe.headline}
          description={cafe.oneLineDescription}
          status={status}
          hours={cafe.hours}
          image={cafe.heroImage}
        />

        <MenuSection
          tabs={cafe.menuTabs}
          activeId={activeMenuTab}
          onTabChange={setActiveMenuTab}
          onBookForTab={(tab) => {
            const presetTime =
              tab.id === 'morning' ? '09:30' : tab.id === 'afternoon' ? '13:30' : '18:30';
            triggerBookingPreset({
              time: presetTime,
              note: `Pre-filled for ${tab.label.toLowerCase()} service — adjust anytime.`,
            });
          }}
          currency={cafe.currency}
        />

        <DailyRhythmSection
          phases={cafe.dailyRhythm}
          menuTabs={cafe.menuTabs}
          onSelectMenuTab={setActiveMenuTab}
        />

        <StorySection story={cafe.story} city={cafe.city} />

        <CraftSection craft={cafe.craft} />

        <GallerySection photos={cafe.gallery} />

        <GatheringsSection
          gatherings={cafe.gatherings}
          onRequestGroup={() =>
            triggerBookingPreset({
              guests: '6',
              time: '18:00',
              note: 'Pre-filled for a group table of 6 — adjust guests and time anytime.',
            })
          }
        />

        <FaqSection faqs={cafe.faqs} />

        <ReviewsSection reviews={cafe.reviews} isSample={cafe.isSampleData} />

        <BookingSection cafe={cafe} preset={bookingPreset} />
      </main>

      <VisitFooter cafe={cafe} hasReviews={cafe.reviews.length > 0} />

      <PhoneActionBar />
    </>
  );
}
