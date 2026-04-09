import React from 'react';
import DestinationPage from '@/components/shared/DestinationPage';

export default function Cruises() {
  return (
    <DestinationPage
      heroImage="/images/services/cruise-planning-hero.png"
      heroHeadline="Set Sail With Confidence"
      heroSubheadline="From the Caribbean to the Mediterranean — we find the perfect cruise for your style and budget."
      idealFor="Cruise Lovers & First-Timers Alike"
      idealDescription="Whether you are a seasoned cruiser or setting sail for the first time, we match you with the right ship, itinerary, and cabin. Ocean, river, expedition — we plan it all."
      tripExamples={[
        { title: '7-Night Eastern Caribbean', duration: '7 nights from Florida', description: 'Visit St. Thomas, St. Maarten, and Cozumel with balcony cabin and drink package included.' },
        { title: 'Mediterranean Highlights', duration: '10 nights from Rome', description: 'Explore Barcelona, Santorini, and Dubrovnik on a mid-size luxury vessel with curated shore excursions.' },
        { title: 'Alaska Glacier Explorer', duration: '7 nights from Seattle', description: 'Sail through the Inside Passage, visit Juneau and Ketchikan, and see glaciers up close.' },
      ]}
      benefits={[
        'Access to exclusive cruise line deals and onboard credits',
        'Cabin selection expertise — we know every ship layout',
        'Shore excursion planning and dining reservations',
        'Group cruise coordination for families and celebrations',
        'Travel protection and pre/post cruise hotel arrangements',
        'Price monitoring and rebooking support when available',
      ]}
      faqs={[
        { q: 'Do you charge a fee for cruise bookings?', a: 'No. Our services are complimentary for cruise bookings. We earn a commission from the cruise line — so our advice costs you nothing extra.' },
        { q: 'Can you help with group cruises?', a: 'Absolutely. We specialize in coordinating group cruises — family reunions, birthdays, and celebrations. We handle cabins, dining, and shared activities.' },
        { q: 'Which cruise lines do you work with?', a: 'We work with major cruise lines including Royal Caribbean, Norwegian, Celebrity, Carnival, Princess, Holland America, Viking, Oceania, and more.' },
      ]}
      testimonial={{
        name: 'The Johnson Family',
        location: 'Dallas, TX',
        quote: "We had 14 people across 3 generations going on a cruise. D&L coordinated everything and even got us adjoining cabins we couldn't find online.",
        tripType: 'Group Cruise',
      }}
    />
  );
}