import { useEffect, useState } from 'react';
import { cafe } from './data/cafe.js';
import { getDefaultMenuTab, getOpenStatus } from './utils/time.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MarqueeStrip from './components/MarqueeStrip.jsx';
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
  const hasReviews = Boolean(cafe.reviews && cafe.reviews.length > 0);
  const bookingNumber = hasReviews ? '09' : '08';
  const visitNumber = hasReviews ? '10' : '09';

  useEffect(() => {
    document.title = `${cafe.name} — ${cafe.city}`;
    const timer = window.setInterval(() => {
      setStatus(getOpenStatus(cafe.hours, cafe.timeZone));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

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
          image={cafe.heroImage}
        />

        <MarqueeStrip items={cafe.marqueeItems} />

        <MenuSection
          tabs={cafe.menuTabs}
          activeId={activeMenuTab}
          onTabChange={setActiveMenuTab}
          currency={cafe.currency}
        />

        <DailyRhythmSection
          phases={cafe.dailyRhythm}
          onSelectMenuTab={setActiveMenuTab}
        />

        <StorySection story={cafe.story} city={cafe.city} />

        <CraftSection craft={cafe.craft} />

        <GallerySection photos={cafe.gallery} />

        <GatheringsSection gatherings={cafe.gatherings} />

        <FaqSection faqs={cafe.faqs} />

        <ReviewsSection
          reviews={cafe.reviews}
          isSample={cafe.isSampleData}
          sectionNumber="08"
        />

        <BookingSection cafe={cafe} sectionNumber={bookingNumber} />
      </main>

      <VisitFooter cafe={cafe} sectionNumber={visitNumber} hasReviews={hasReviews} />

      <PhoneActionBar />
    </>
  );
}
