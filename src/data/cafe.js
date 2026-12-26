/**
 * Central cafe configuration — sample data for preview.
 * Replace each field with real cafe details, WhatsApp number, links, and
 * verified guest quotes before launch.
 */
export const cafe = {
  isSampleData: true,

  name: 'Linden House',
  city: 'Bengaluru',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST (Asia/Kolkata)',

  headline: 'Linden House in Bengaluru',
  oneLineDescription:
    'Filter coffee, laminated pastry, and hot plates from morning until night',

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
    src: '/images/gallery-large.jpg',
    alt: 'Linden House interior with walnut espresso counter, brass pendant lamps, dark green lower walls, and tall windows',
    width: 1280,
    height: 960,
  },

  menuTabs: [
    {
      id: 'morning',
      label: 'Morning',
      windowLabel: 'Before 12 pm',
      image: {
        src: '/images/menu-morning.jpg',
        alt: 'Glass pour-over coffee carafe, ceramic cup, and butter croissant in morning light',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'm1',
          name: 'Single-origin pour over',
          description: 'Chikmagalur washed lot, orange peel and dark cocoa',
          price: '₹240',
        },
        {
          id: 'm2',
          name: 'Flat white',
          description: 'Double ristretto with steamed jersey milk',
          price: '₹220',
        },
        {
          id: 'm3',
          name: 'Salted butter croissant',
          description: 'Laminated pastry baked before opening',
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
          description: 'Chive butter, flaky salt, toasted country loaf',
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
        alt: 'Iced latte in clear glass beside a sourdough tomato tartine on a walnut table',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'a1',
          name: 'Iced latte',
          description: 'Chilled espresso over whole or oat milk',
          price: '₹250',
        },
        {
          id: 'a2',
          name: 'Tomato tartine',
          description: 'Whipped ricotta, roasted cherry tomatoes, basil oil',
          price: '₹390',
        },
        {
          id: 'a3',
          name: 'Cold brew tonic',
          description: '16-hour steep with citrus tonic over ice',
          price: '₹270',
        },
        {
          id: 'a4',
          name: 'Mushroom toast',
          description: 'Pan-roasted cremini, aged cheddar, pickled shallot',
          price: '₹410',
        },
        {
          id: 'a5',
          name: 'Iced jasmine oolong',
          description: 'Whole-leaf tea with wildflower honey',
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
        alt: 'Espresso cup and caramel tart slice lit by a brass table lamp',
        width: 1280,
        height: 960,
      },
      items: [
        {
          id: 'e1',
          name: 'Double espresso',
          description: 'Short pull of our house roast',
          price: '₹160',
        },
        {
          id: 'e2',
          name: 'Salted caramel tart',
          description: 'Shortcrust pastry, slow-cooked caramel, sea salt',
          price: '₹320',
        },
        {
          id: 'e3',
          name: 'Cascara fizz',
          description: 'Coffee cherry infusion with sparkling water',
          price: '₹260',
        },
        {
          id: 'e4',
          name: 'Spiced hot cacao',
          description: 'Dark chocolate whisked with cinnamon bark',
          price: '₹290',
        },
      ],
    },
  ],

  dailyRhythm: [
    {
      id: 'morning',
      title: 'Morning',
      window: '08:00 — 12:00',
      summary: 'Pour-over coffee, croissants out of the oven, and eggs on sourdough',
      cta: 'View morning menu',
    },
    {
      id: 'afternoon',
      title: 'Afternoon',
      window: '12:00 — 17:00',
      summary: 'Iced latte, cold brew tonic, and open sourdough tartines',
      cta: 'View afternoon menu',
    },
    {
      id: 'evening',
      title: 'Evening',
      window: '17:00 — Close',
      summary: 'Short espresso, salted caramel tart, cascara fizz, and hot cacao',
      cta: 'View evening menu',
    },
  ],

  story: {
    heading: 'Our story',
    text: 'We opened Linden House on 12th Main to serve coffee and food through the whole day — espresso and pastry at opening, tartines in the afternoon, and dessert after five. Dough is proofed overnight, beans are roasted weekly, and tables stay unhurried.',
    image: {
      src: '/images/our-story.jpg',
      alt: 'Barista hands pouring hot water from a black gooseneck kettle into a ceramic coffee dripper',
      width: 960,
      height: 1280,
    },
  },

  craft: {
    heading: 'Sourcing and kitchen',
    intro: 'Roasted weekly, baked each morning, and bought directly from local producers',
    image: {
      src: '/images/craft-beans.jpg',
      alt: 'Roasted whole coffee beans in a stoneware bowl with a brass scoop on a walnut counter',
      width: 1280,
      height: 960,
    },
    pillars: [
      {
        id: 'beans',
        title: 'Coffee and beans',
        meta: 'Chikmagalur and Coorg',
        description: 'Estate lots roasted weekly in small batches for espresso and filter.',
      },
      {
        id: 'bakery',
        title: 'Bakehouse and kitchen',
        meta: 'Baked at 6 am',
        description: 'Sourdough loaves, butter croissants, and cardamom buns proofed overnight.',
      },
      {
        id: 'milk-tea',
        title: 'Milk and tea',
        meta: 'Dairy, oat, loose leaf',
        description: 'Local jersey milk, barista oat milk, whole-leaf oolong, and infusions.',
      },
      {
        id: 'room',
        title: 'The room',
        meta: '32 indoor seats',
        description: 'Dark lime-plaster walls, walnut counters, and street-facing windows.',
      },
    ],
  },

  gallery: [
    {
      id: 'g-large',
      src: '/images/hero.jpg',
      alt: 'Flat white coffee in a matte stoneware cup on the dark walnut espresso bar',
      caption: 'Flat white on walnut',
      width: 960,
      height: 1280,
      featured: true,
      objectPosition: 'center 74%',
    },
    {
      id: 'g-1',
      src: '/images/gallery-window.jpg',
      alt: 'Round walnut window table with two timber chairs beside tall dark-framed glass',
      caption: 'Window two-top',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-2',
      src: '/images/gallery-ceramics.jpg',
      alt: 'Stacked stoneware cups on walnut shelves against a dark green plaster wall',
      caption: 'Stoneware shelves',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-3',
      src: '/images/gallery-pastry.jpg',
      alt: 'Croissants and cardamom buns arranged on a stoneware platter',
      caption: 'Morning bakehouse',
      width: 1280,
      height: 960,
    },
    {
      id: 'g-4',
      src: '/images/gallery-booth.jpg',
      alt: 'Walnut booth table lit by a small brushed brass lamp',
      caption: 'Evening booth',
      width: 1280,
      height: 960,
    },
  ],

  gatherings: {
    heading: 'Group tables and small gatherings',
    description:
      'Book the long walnut table for team mornings, birthday lunches, coffee cuppings, or dessert tables',
    image: {
      src: '/images/gatherings-table.jpg',
      alt: 'Long walnut communal table set with six stoneware cups, linen napkins, and two brass lamps',
      width: 1280,
      height: 960,
    },
    details: [
      { label: 'Group size', value: '6 to 14 guests' },
      { label: 'Times', value: 'Tue – Sun, 10 am or 6 pm' },
      { label: 'Menu', value: 'Sharing board or a la carte' },
      { label: 'Notice', value: '48 hours via WhatsApp' },
    ],
  },

  faqs: [
    {
      id: 'walk-ins',
      question: 'Do you accept walk-ins or only bookings?',
      answer:
        'Counter stools and window two-tops are always kept for walk-ins. Bookings help on Friday and Saturday evenings or for groups of four or more.',
    },
    {
      id: 'wifi',
      question: 'Is Wi-Fi available for working or reading?',
      answer:
        'Wi-Fi and wall outlets are available on weekday mornings until 1 pm. Afternoons and evenings stay laptop-free at the main tables.',
    },
    {
      id: 'dietary',
      question: 'Do you offer plant-based or allergen-friendly options?',
      answer:
        'Oat and almond milk are stocked all day, along with two daily vegan bakes. Mention any allergies when you message or order at the counter.',
    },
    {
      id: 'parking',
      question: 'How about parking and public transit?',
      answer:
        'Indiranagar Metro station is a six-minute walk along 100 Feet Road. Street parking sits off 12th Main, and cycle racks are beside the front door.',
    },
    {
      id: 'pets',
      question: 'Are pets and outdoor seating available?',
      answer:
        'Dogs are welcome at the shaded pavement benches beside the front windows, with fresh water bowls available from the counter.',
    },
  ],

  // Sample guest quotes for preview — replace with verified customer quotes before launch.
  reviews: [
    {
      quote:
        'Stopped by for a pour-over before nine and took home two cardamom buns for the weekend.',
      author: 'Meera Nair',
    },
    {
      quote:
        'The tomato tartine and iced latte are our regular Friday lunch order now.',
      author: 'Rohan Kulkarni',
    },
    {
      quote:
        'Had the salted caramel tart and an espresso after work. Calm room and quick service.',
      author: 'Ananya Rao',
    },
  ],
};
