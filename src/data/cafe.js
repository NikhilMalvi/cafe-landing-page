/**
 * Central cafe configuration.
 * Replace each bracketed placeholder with real details before launch.
 * Opening hours use 24-hour "HH:MM" strings when filled in, e.g.:
 *   { day: 'Monday', open: '08:00', close: '22:00', closed: false }
 * Leave open/close as null while unconfigured so the site never invents hours.
 */
export const cafe = {
  name: '[CAFE NAME]',
  city: '[CITY]',
  // IANA time zone, e.g. 'Asia/Kolkata', 'Europe/London', 'America/New_York'.
  // Keep null until the real city/time zone is provided.
  timeZone: null,
  timeZoneLabel: '[TIME ZONE]',

  headline: '[CAFE NAME] in [CITY]',
  oneLineDescription: '[One line about what makes the cafe special]',

  address: '[ADDRESS]',
  googleMapsUrl: null, // e.g. 'https://maps.google.com/?q=...'

  phoneDisplay: '[PHONE NUMBER]',
  phoneHref: null, // e.g. '+919876543210'
  whatsappNumber: null, // digits with country code, e.g. '919876543210'
  whatsappDisplay: '[WHATSAPP NUMBER]',

  instagramHandle: '[INSTAGRAM HANDLE]',
  instagramUrl: null, // e.g. 'https://instagram.com/yourhandle'

  currency: '[CURRENCY]',

  // 7-day schedule ordered Monday -> Sunday.
  // Set open/close in 24-hour "HH:MM" format (or closed: true) to enable live open status
  // and strict booking-time validation against opening hours.
  hours: [
    { day: 'Monday', shortDay: 'Mon', dayIndex: 1, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Tuesday', shortDay: 'Tue', dayIndex: 2, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Wednesday', shortDay: 'Wed', dayIndex: 3, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Thursday', shortDay: 'Thu', dayIndex: 4, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Friday', shortDay: 'Fri', dayIndex: 5, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Saturday', shortDay: 'Sat', dayIndex: 6, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
    { day: 'Sunday', shortDay: 'Sun', dayIndex: 0, open: null, close: null, closed: false, display: '[OPEN] – [CLOSE]' },
  ],

  heroImage: {
    src: '/images/hero.jpg',
    alt: 'Flat white coffee in a matte off-white stoneware cup on a walnut bar against a deep night-green plaster wall',
    width: 960,
    height: 1280,
  },

  menuTabs: [
    {
      id: 'morning',
      label: 'Morning',
      windowLabel: 'Before 12 pm',
      image: {
        src: '/images/menu-morning.jpg',
        alt: 'Glass pour-over coffee carafe, ceramic cup, and golden butter croissant in morning sunlight',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'm1',
          name: '[Morning item 1]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'm2',
          name: '[Morning item 2]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'm3',
          name: '[Morning item 3]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'm4',
          name: '[Morning item 4]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'm5',
          name: '[Morning item 5]',
          description: '[Short description]',
          price: '[PRICE]',
        },
      ],
    },
    {
      id: 'afternoon',
      label: 'Afternoon',
      windowLabel: '12 pm to 5 pm',
      image: {
        src: '/images/menu-afternoon.jpg',
        alt: 'Layered iced latte in clear glass beside a seasonal sourdough tartine on a walnut cafe table',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'a1',
          name: '[Afternoon item 1]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'a2',
          name: '[Afternoon item 2]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'a3',
          name: '[Afternoon item 3]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'a4',
          name: '[Afternoon item 4]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'a5',
          name: '[Afternoon item 5]',
          description: '[Short description]',
          price: '[PRICE]',
        },
      ],
    },
    {
      id: 'evening',
      label: 'Evening',
      windowLabel: 'After 5 pm',
      image: {
        src: '/images/menu-evening.jpg',
        alt: 'Demitasse espresso and warm caramel-glazed tart lit softly by a brass lamp at dusk',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'e1',
          name: '[Evening item 1]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'e2',
          name: '[Evening item 2]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'e3',
          name: '[Evening item 3]',
          description: '[Short description]',
          price: '[PRICE]',
        },
        {
          id: 'e4',
          name: '[Evening item 4]',
          description: '[Short description]',
          price: '[PRICE]',
        },
      ],
    },
  ],

  dailyRhythm: [
    {
      id: 'morning',
      step: '01',
      title: 'Morning',
      window: 'Before 12 pm',
      summary: '[Describe your morning pace — first pours, warm bakes, and sunlit tables.]',
      cta: 'See morning menu',
    },
    {
      id: 'afternoon',
      step: '02',
      title: 'Afternoon',
      window: '12 pm to 5 pm',
      summary: '[Describe midday service — cold drinks, light plates, and unhurried lunches.]',
      cta: 'See afternoon menu',
    },
    {
      id: 'evening',
      step: '03',
      title: 'Evening',
      window: 'After 5 pm',
      summary: '[Describe dusk at the cafe — dimmed brass lamps, late pours, and sweets.]',
      cta: 'See evening menu',
    },
  ],

  story: {
    heading: 'Our story',
    // Keep up to 60 words.
    text: '[OUR STORY — add three to four calm sentences about how the cafe started, who runs the counter, and what guests come back for from morning through evening.]',
    image: {
      src: '/images/our-story.jpg',
      alt: 'Barista hands pouring hot water from a matte black gooseneck kettle into a ceramic coffee dripper',
      width: 960,
      height: 1280,
    },
  },

  craft: {
    heading: 'What goes into the cup',
    intro: '[Share one or two calm lines about how you source beans, bake daily, and shape the room.]',
    image: {
      src: '/images/craft-beans.jpg',
      alt: 'Freshly roasted whole coffee beans in a matte stoneware bowl with a brushed brass scoop on dark walnut',
      width: 1280,
      height: 960,
    },
    pillars: [
      {
        id: 'beans',
        title: 'Coffee and beans',
        meta: '[ROASTER OR ORIGIN]',
        description: '[Note your house espresso blend, filter origins, or brewing approach.]',
      },
      {
        id: 'bakery',
        title: 'Bakehouse and kitchen',
        meta: '[BAKERY OR PREP NOTE]',
        description: '[Mention fresh morning pastries, bread source, or small daily plates.]',
      },
      {
        id: 'milk-tea',
        title: 'Milk and tea',
        meta: '[DAIRY / PLANT / TEA]',
        description: '[List milk alternatives, loose-leaf teas, or seasonal non-coffee pours.]',
      },
      {
        id: 'room',
        title: 'The room',
        meta: '[SEATING AND AMBIENCE]',
        description: '[Note seating style, acoustic mood, natural daylight, or counter seats.]',
      },
    ],
  },

  gallery: [
    {
      id: 'g-large',
      src: '/images/gallery-large.jpg',
      alt: 'Quiet morning view across the walnut espresso counter, deep green lower walls, and sunlit window tables',
      width: 1280,
      height: 960,
      featured: true,
    },
    {
      id: 'g-1',
      src: '/images/gallery-window.jpg',
      alt: 'Sunlit round walnut window table with two timber chairs beside tall dark-framed glass',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-2',
      src: '/images/gallery-ceramics.jpg',
      alt: 'Stacked matte off-white stoneware cups on floating walnut shelves against a night-green plaster wall',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-3',
      src: '/images/gallery-pastry.jpg',
      alt: 'Freshly baked golden croissants and cardamom buns arranged on a matte stoneware platter',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-4',
      src: '/images/gallery-booth.jpg',
      alt: 'Late-afternoon walnut booth lit warmly by a small brushed brass table lamp',
      width: 1280,
      height: 960,
    },
  ],

  gatherings: {
    heading: 'Group tables and small gatherings',
    description: '[Describe whether you welcome larger tables, quiet team mornings, birthdays, tastings, or private evening bookings.]',
    image: {
      src: '/images/gatherings-table.jpg',
      alt: 'Long walnut communal table set with six stoneware cups, linen napkins, and glowing brass lamps',
      width: 1280,
      height: 960,
    },
    details: [
      { label: 'Group size', value: '[MIN – MAX GUESTS]' },
      { label: 'Preferred windows', value: '[DAYS OR TIME WINDOWS]' },
      { label: 'Menu options', value: '[SHARING MENU / A LA CARTE]' },
      { label: 'Advance notice', value: '[HOW FAR AHEAD TO MESSAGE]' },
    ],
  },

  faqs: [
    {
      id: 'walk-ins',
      question: 'Do you accept walk-ins or only bookings?',
      answer: '[Add your walk-in vs reservation policy — for example, whether counter seats stay open for walk-ins.]',
    },
    {
      id: 'wifi',
      question: 'Is Wi-Fi available for working or reading?',
      answer: '[Add your Wi-Fi, power outlet, and laptop seating policy across morning, afternoon, and evening.]',
    },
    {
      id: 'dietary',
      question: 'Do you offer plant-based or allergen-friendly options?',
      answer: '[List available plant milks, vegan or gluten-friendly dishes, and how guests should flag allergies.]',
    },
    {
      id: 'parking',
      question: 'How about parking and public transit?',
      answer: '[Add nearest station, bus stop, street parking, or cycle rack details for visitors.]',
    },
    {
      id: 'pets',
      question: 'Are pets and outdoor seating available?',
      answer: '[Specify whether pets are welcome indoors or on a terrace, and whether outdoor tables exist.]',
    },
  ],

  // Leave empty until real customer reviews are provided.
  // When populated (up to 3 items), the Reviews section renders automatically:
  //   { quote: 'Exact verified quote from customer.', author: 'Guest Name' }
  reviews: [],
};
