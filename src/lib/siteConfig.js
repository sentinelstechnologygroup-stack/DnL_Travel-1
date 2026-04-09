/**
 * ============================================================
 * SITE CONFIG — Single source of truth for all brand content.
 * ============================================================
 *
 * To white-label this template for a new client:
 * 1. Update BRAND with the new client's details
 * 2. Swap COLORS in index.css (CSS variables)
 * 3. Replace SPECIALTIES, TESTIMONIALS, STATS, and NAV_LINKS
 * 4. Update SEO meta per page in each page's <SEOHead />
 *
 * No component code needs to change between clients.
 * ============================================================
 */

// ─── Brand Identity ─────────────────────────────────────────
export const BRAND = {
  name: 'D&L Travel Adventures',
  tagline: 'Your Travel, Personally Planned',
  shortTagline: 'We plan, you enjoy.',
  description:
    'Your personal travel advisor for cruises, Caribbean resorts, honeymoons, European tours, and group travel — at no extra cost to you.',
  email: 'hello@dltraveladventures.com',
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  emailHref: 'mailto:hello@dltraveladventures.com',
  affiliation: 'InteleTravel',
  affiliationDescription:
    "One of the world's largest independent travel agency networks",
  logoText: 'D&L Travel Adventures',
  heroImage: '/images/services/hero.png',
};

// ─── Business Stats ──────────────────────────────────────────
export const STATS = [
  { value: '500+', label: 'Happy Travelers' },
  { value: '40+', label: 'Destinations Served' },
  { value: '5★', label: 'Client Rating' },
  { value: '100%', label: 'Personalized Service' },
];

// ─── Navigation ──────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Plan My Trip', path: '/plan-my-trip' },
  {
    label: 'Destinations',
    children: [
      { label: 'Cruises', path: '/cruises' },
      { label: 'Caribbean & All-Inclusive', path: '/caribbean' },
      { label: 'Europe', path: '/europe' },
      { label: 'Group Travel', path: '/group-travel' },
      { label: 'Honeymoons & Romance', path: '/honeymoons' },
    ],
  },
  { label: 'Travel Styles', path: '/travel-styles' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
];

export const FOOTER_LINKS = {
  'Plan Your Trip': [
    { label: 'Plan My Trip', path: '/plan-my-trip' },
    { label: 'Travel Styles', path: '/travel-styles' },
    { label: 'Cruises', path: '/cruises' },
    { label: 'Caribbean & All-Inclusive', path: '/caribbean' },
    { label: 'Europe', path: '/europe' },
  ],
  'Travel Types': [
    { label: 'Group Travel', path: '/group-travel' },
    { label: 'Honeymoons & Romance', path: '/honeymoons' },
    { label: 'Family Vacations', path: '/travel-styles' },
    { label: 'Luxury Travel', path: '/travel-styles' },
    { label: 'Adventure Travel', path: '/travel-styles' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Blog & Travel Tips', path: '/blog' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Disclaimer', path: '/terms' },
  ],
};

// ─── Travel Specialties (Homepage grid + TravelStyles page) ──
export const SPECIALTIES = [
  {
    title: 'Cruises',
    description: 'Ocean and river cruises with top lines worldwide',
    image: '/images/services/cruise-planning-hero.png',
    path: '/cruises',
  },
  {
    title: 'Caribbean & All-Inclusive',
    description: 'Sun-soaked beaches and stress-free resort escapes',
    image: '/images/services/caribbean-beach-escape.png',
    path: '/caribbean',
  },
  {
    title: 'Europe',
    description: 'Curated European itineraries and cultural immersion',
    image: '/images/services/european-adventures-hero.png',
    path: '/europe',
  },
  {
    title: 'Group Travel',
    description: 'Family reunions, friend trips, and celebrations',
    image: '/images/services/group-travel-hero.png',
    path: '/group-travel',
  },
  {
    title: 'Honeymoons & Romance',
    description: 'Unforgettable romantic getaways and honeymoons',
    image: '/images/services/destination-weddings-hero.png',
    path: '/honeymoons',
  },
];

// ─── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: 'Sarah & Michael R.',
    location: 'Atlanta, GA',
    quote:
      "D&L planned our entire honeymoon in Santorini — flights, boutique hotels, a private sunset sailing tour, everything. It was absolutely flawless. We did not worry about a single detail the entire trip.",
    tripType: 'Honeymoon — Santorini, Greece',
  },
  {
    name: 'The Johnson Family',
    location: 'Dallas, TX',
    quote:
      'We had 14 people across 3 generations going on a Caribbean cruise. D&L coordinated cabins, dining times, shore excursions — and even got us adjoining rooms we could not find on the cruise line website ourselves.',
    tripType: 'Group Cruise — Eastern Caribbean',
  },
  {
    name: 'Maria T.',
    location: 'Chicago, IL',
    quote:
      'I had been going back and forth on resorts for weeks. One call with D&L and they had the perfect all-inclusive in Punta Cana picked within 48 hours. They even got us a room upgrade. I will never book a trip myself again.',
    tripType: 'All-Inclusive — Punta Cana',
  },
  {
    name: 'Kevin & Danielle W.',
    location: 'Charlotte, NC',
    quote:
      'We were skeptical about using a travel advisor — we thought it would cost more. It did not. D&L found us a better deal than anything we saw online, plus onboard credits. Absolute game-changer.',
    tripType: 'Anniversary Cruise — Alaska',
  },
  {
    name: 'The Patel Family',
    location: 'Houston, TX',
    quote:
      "Planning a family vacation with kids is stressful. D&L asked all the right questions, picked a resort the whole family loved, and even arranged a birthday surprise for our daughter. Truly personal service.",
    tripType: 'Family Vacation — Cancun',
  },
  {
    name: 'Lisa M.',
    location: 'Nashville, TN',
    quote:
      "I reached out not even sure where I wanted to go. Within a week, I had three curated itinerary options. D&L turned my vague idea of 'somewhere tropical' into the best vacation of my life.",
    tripType: 'Solo Trip — Jamaica',
  },
];

// ─── About section copy ───────────────────────────────────────
export const ABOUT = {
  eyebrow: 'About D&L Travel Adventures',
  headline: 'Your Dedicated Travel Partner',
  body: [
    'At D&L Travel Adventures, we believe travel should be exciting from the very first moment — not stressful. As your personal travel advisor, we take the time to understand your dreams and deliver experiences that exceed expectations.',
    "Affiliated with InteleTravel, we have access to exclusive rates, perks, and partnerships with the world's top travel brands — all at no extra cost to you.",
  ],
  credentialPoints: [
    'Personalized service — we know your name, not just your booking number',
    'Direct relationships with top cruise lines and resort brands',
    'No service fees on most bookings — our compensation comes from suppliers',
    'Available before, during, and after your trip',
  ],
};

// ─── Homepage "Why Advisor" section ───────────────────────────
export const WHY_ADVISOR = {
  eyebrow: 'Why a Travel Advisor',
  title: 'Better Trips Start With Better Planning',
  subtitle: 'Booking online is easy. Planning an unforgettable trip takes expertise.',
  reasons: [
    {
      title: 'Save Countless Hours',
      description:
        'Stop spending weeks researching. We know the best resorts, routes, and hidden gems — and match them to your preferences.',
    },
    {
      title: 'Travel With Confidence',
      description:
        "From travel protection to 24/7 support, you're covered before, during, and after your trip.",
    },
    {
      title: 'Expert Recommendations',
      description:
        'Get personalized suggestions based on real experience — not algorithms or paid ads.',
    },
    {
      title: 'Concierge-Level Service',
      description:
        'One dedicated advisor from start to finish. Your trip, your way, with white-glove attention to detail.',
    },
  ],
};

// ─── How It Works steps ───────────────────────────────────────
export const HOW_IT_WORKS = {
  eyebrow: 'How It Works',
  title: 'Three Simple Steps to Your Dream Trip',
  subtitle: 'No stress, no endless browser tabs, no second-guessing.',
  steps: [
    {
      num: '01',
      title: 'Tell Us Your Dream',
      description:
        'Fill out our quick trip planner or schedule a free consultation. Share your destination dreams, travel style, and budget.',
    },
    {
      num: '02',
      title: 'We Design Your Trip',
      description:
        "Your dedicated advisor researches, compares, and crafts a personalized itinerary — including exclusive perks you won't find online.",
    },
    {
      num: '03',
      title: 'You Enjoy Every Moment',
      description:
        'We handle the bookings, logistics, and surprises. You just pack your bags and make memories.',
    },
  ],
  cta: { label: 'Start Planning Now', path: '/plan-my-trip' },
};

// ─── Footer disclaimer ────────────────────────────────────────
export const FOOTER_DISCLAIMER = `D&L Travel Adventures is an independent travel advisor affiliated with InteleTravel, one of the world's largest host travel agency networks and a registered seller of travel. Our affiliation provides clients with access to exclusive rates, industry partnerships, and professional-grade booking tools. We serve as your personal advocate — not a supplier — and our goal is always to find the best possible experience for your budget and preferences. Prices, availability, and travel conditions are subject to change by suppliers. Travel protection insurance is strongly recommended for all bookings.`;