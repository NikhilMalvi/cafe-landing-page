/**
 * Central cafe configuration — populated with realistic SAMPLE data for preview.
 * Replace each field with your real cafe details, WhatsApp number, links, and
 * verified customer reviews before launching to production.
 */
export const cafe = {
  isSampleData: true,

  name: 'Linden House',
  city: 'Bengaluru',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST (Asia/Kolkata)',

  headline: 'Linden House in Bengaluru',
  oneLineDescription:
    'Small-batch filter coffee, warm laminated pastry, and calm tables from sunrise to dusk.',

  address: '18 12th Main Road, Indiranagar, Bengaluru 560038',
  googleMapsUrl: 'https://maps.google.com/?q=Indiranagar+Bengaluru',

  // Kept safe as non-dialing sample contact until you enter your real numbers.
  phoneDisplay: '+91 80 0000 0000 (sample)',
  phoneHref: null,
  whatsappNumber: null, // Enter real digits with country code, e.g. '919876543210'
  whatsappDisplay: '+91 00000 00000 (sample)',

  instagramHandle: '@lindenhouse.blr',
  instagramUrl: null, // Enter real URL, e.g. 'https://instagram.com/lindenhouse.blr'

  currency: 'INR (₹)',

  marqueeItems: [
    'Linden House',
    'Indiranagar, Bengaluru',
    'Single-origin filter',
    'Laminated daily pastry',
    'Morning · Afternoon · Evening',
    'Small-batch roast',
    'Walnut counter seating',
    'Quiet evening lamps',
  ],

  hours: [
    { day: 'Monday', shortDay: 'Mon', dayIndex: 1, open: '08:00', close: '21:30', closed: false },
    { day: 'Tuesday', shortDay: 'Tue', dayIndex: 2, open: '08:00', close: '21:30', closed: false },
    { day: 'Wednesday', shortDay: 'Wed', dayIndex: 3, open: '08:00', close: '21:30', closed: false },
    { day: 'Thursday', shortDay: 'Thu', dayIndex: 4, open: '08:00', close: '21:30', closed: false },
    { day: 'Friday', shortDay: 'Fri', dayIndex: 5, open: '08:00', close: '22:30', closed: false },
    { day: 'Saturday', shortDay: 'Sat', dayIndex: 6, open: '08:00', close: '22:30', closed: false },
    { day: 'Sunday', shortDay: 'Sun', dayIndex: 0, open: '09:00', close: '21:00', closed: false },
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
          name: 'Single-origin pour over',
          description: 'Chikmagalur washed lot with orange peel and dark cocoa notes',
          price: '₹240',
        },
        {
          id: 'm2',
          name: 'Flat white',
          description: 'Double ristretto poured with silky steamed jersey milk',
          price: '₹220',
        },
        {
          id: 'm3',
          name: 'Salted butter croissant',
          description: '27-layer laminated pastry baked fresh before opening',
          price: '₹180',
        },
        {
          id: 'm4',
          name: 'Cardamom morning bun',
          description: 'Brioche knot glazed with crushed green cardamom sugar',
          price: '₹195',
        },
        {
          id: 'm5',
          name: 'Soft eggs on sourdough',
          description: 'Chive butter, flaky sea salt, and toasted country loaf',
          price: '₹340',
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
          name: 'Layered iced latte',
          description: 'Chilled espresso over whole or oat milk, lightly sweetened',
          price: '₹250',
        },
        {
          id: 'a2',
          name: 'Heirloom tomato tartine',
          description: 'Whipped ricotta, roasted cherry tomatoes, and fresh basil oil',
          price: '₹390',
        },
        {
          id: 'a3',
          name: 'Cold brew tonic',
          description: '16-hour slow steep topped with rosemary citrus tonic over ice',
          price: '₹270',
        },
        {
          id: 'a4',
          name: 'Mushroom and thyme toast',
          description: 'Pan-roasted cremini, aged cheddar, and pickled shallot',
          price: '₹410',
        },
        {
          id: 'a5',
          name: 'Jasmine iced oolong',
          description: 'Whole-leaf brew served tall with a hint of wildflower honey',
          price: '₹210',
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
          name: 'Demitasse espresso',
          description: 'Short, syrupy evening pull of our dark-honey house roast',
          price: '₹160',
        },
        {
          id: 'e2',
          name: 'Salted caramel tart',
          description: 'Crisp shortcrust pastry filled with slow-cooked sea-salt caramel',
          price: '₹320',
        },
        {
          id: 'e3',
          name: 'Cascara fizz',
          description: 'Sun-dried coffee cherry infusion with sparkling mineral water',
          price: '₹260',
        },
        {
          id: 'e4',
          name: 'Spiced hot cacao',
          description: 'Single-estate dark chocolate whisked with warm cinnamon bark',
          price: '₹290',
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
      summary:
        'Early filter pours, flaky trays straight off the oven deck, and quiet sunlit window tables.',
      cta: 'See morning menu',
    },
    {
      id: 'afternoon',
      step: '02',
      title: 'Afternoon',
      window: '12 pm to 5 pm',
      summary:
        'Cold glasses on warm walnut, open sourdough tartines, and unhurried midday catch-ups.',
      cta: 'See afternoon menu',
    },
    {
      id: 'evening',
      step: '03',
      title: 'Evening',
      window: 'After 5 pm',
      summary:
        'Low brass lamps, short espresso pulls, warm caramel tart, and a slower corner to wind down.',
      cta: 'See evening menu',
    },
  ],

  story: {
    heading: 'Our story',
    text: 'Linden House opened on a quiet corner of Indiranagar with one simple idea: a room that feels right at eight in the morning and just as calm after dark. Every cup is dialed to order, every pastry is baked each dawn, and the wooden tables stay unhurried.',
    image: {
      src: '/images/our-story.jpg',
      alt: 'Barista hands pouring hot water from a matte black gooseneck kettle into a ceramic coffee dripper',
      width: 960,
      height: 1280,
    },
  },

  craft: {
    heading: 'What goes into the cup',
    intro:
      'Small decisions made quietly every morning — single-estate lots, overnight doughs, and warm materials meant to age well.',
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
        meta: 'Estate direct',
        description:
          'Seasonal lots from Chikmagalur and Coorg roasted weekly in small batches for espresso and hand pour.',
      },
      {
        id: 'bakery',
        title: 'Bakehouse and kitchen',
        meta: 'Baked at 6 am',
        description:
          'Naturally leavened country loaves, butter croissants, and cardamom knots shaped overnight.',
      },
      {
        id: 'milk-tea',
        title: 'Milk and tea',
        meta: 'Farm and leaf',
        description:
          'Local jersey milk alongside barista oat milk, plus whole-leaf oolong and botanical infusions.',
      },
      {
        id: 'room',
        title: 'The room',
        meta: 'Built to linger',
        description:
          'Lime-plaster walls, solid walnut counters, soft acoustics, and tall steel-framed windows.',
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
    description:
      'Set aside the long walnut table for morning team catch-ups, slow birthday brunches, private cuppings, or an intimate evening dessert table.',
    image: {
      src: '/images/gatherings-table.jpg',
      alt: 'Long walnut communal table set with six stoneware cups, linen napkins, and glowing brass lamps',
      width: 1280,
      height: 960,
    },
    details: [
      { label: 'Group size', value: '6 – 14 guests' },
      { label: 'Preferred windows', value: 'Tue – Sun, 10 am or 6 pm' },
      { label: 'Menu options', value: 'Sharing board or a la carte' },
      { label: 'Advance notice', value: '48 hours via WhatsApp' },
    ],
  },

  faqs: [
    {
      id: 'walk-ins',
      question: 'Do you accept walk-ins or only bookings?',
      answer:
        'Counter stools and window two-tops are always held for walk-ins. Bookings are recommended on Friday and Saturday evenings or for groups of four or more.',
    },
    {
      id: 'wifi',
      question: 'Is Wi-Fi available for working or reading?',
      answer:
        'Complimentary Wi-Fi and wall outlets are available on weekday mornings until 1 pm. Afternoons and evenings stay laptop-free at the main tables so the room stays unhurried.',
    },
    {
      id: 'dietary',
      question: 'Do you offer plant-based or allergen-friendly options?',
      answer:
        'Oat and almond milk are stocked all day, along with two daily vegan bakes. Please mention nut, dairy, or gluten sensitivities when you message or order at the counter.',
    },
    {
      id: 'parking',
      question: 'How about parking and public transit?',
      answer:
        'Indiranagar Metro station is a six-minute walk along 100 Feet Road. Limited street parking sits off 12th Main, and cycle racks are tucked right beside the front door.',
    },
    {
      id: 'pets',
      question: 'Are pets and outdoor seating available?',
      answer:
        'Well-behaved dogs are welcome along the shaded pavement benches beside the tall windows, with fresh water bowls brought out from the counter.',
    },
  ],

  // Sample guest quotes for preview — replace with real verified quotes before launch.
  reviews: [
    {
      quote:
        'Quiet morning light, the best cardamom bun in the neighbourhood, and zero rush to give up your table.',
      author: 'Meera Nair',
    },
    {
      quote:
        'Came in for a quick flat white at ten and stayed right through lunch. The tomato tartine is a staple now.',
      author: 'Rohan Kulkarni',
    },
    {
      quote:
        'Warm lamps, calm acoustics, and a salted caramel tart worth crossing town for after six.',
      author: 'Ananya Rao',
    },
  ],
};
