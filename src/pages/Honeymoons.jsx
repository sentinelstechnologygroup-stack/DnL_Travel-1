import React from 'react';
import DestinationPage from '@/components/shared/DestinationPage';

export default function Honeymoons() {
  return (
    <DestinationPage
      heroImage="/images/services/destination-weddings-hero.png"
      heroHeadline="Your Love Story Deserves an Epic Trip"
      heroSubheadline="Honeymoons, anniversaries, and romantic getaways — planned to perfection."
      idealFor="Couples Celebrating Love"
      idealDescription="Your honeymoon should be as unforgettable as your wedding day. From overwater bungalows to candlelit dinners and dream beaches, we plan romantic escapes that become lifelong memories."
      tripExamples={[
        { title: 'Maldives Overwater Villa', duration: '7 nights luxury', description: 'Private overwater bungalow with couples spa, sunset cruise, and candlelit beach dinner.' },
        { title: 'Amalfi Coast Romance', duration: '8 nights Italy', description: 'Positano, Ravello, and Capri with private boat tours, wine tastings, and clifftop dining.' },
        { title: 'Bora Bora Honeymoon', duration: '6 nights overwater', description: 'Crystal-clear lagoon, private plunge pool, Polynesian experiences, and unforgettable scenery.' },
      ]}
      benefits={[
        'Honeymoon and romance trip planning',
        'Special room upgrades and romantic amenities',
        'Surprise arrangements like champagne and flowers',
        'Multi-destination itinerary design',
        'Wedding and honeymoon support',
        'Expert guidance on top romantic destinations',
      ]}
      faqs={[
        { q: 'When should we start planning our honeymoon?', a: 'Ideally 6 to 12 months ahead for the best availability and pricing, especially for popular romantic destinations.' },
        { q: 'Can you help if we do not know where to go?', a: 'Absolutely. We help couples narrow down destinations based on vibe, season, budget, and priorities.' },
        { q: 'Do you offer honeymoon registries?', a: 'Yes. We can help structure honeymoon contribution options depending on the trip setup.' },
      ]}
      testimonial={{
        name: 'Sarah & Michael R.',
        location: 'Atlanta, GA',
        quote: "D&L planned our entire honeymoon in Santorini — flights, hotels, tours, everything. It was absolutely flawless. We didn't have to worry about a single detail.",
        tripType: 'Honeymoon',
      }}
    />
  );
}