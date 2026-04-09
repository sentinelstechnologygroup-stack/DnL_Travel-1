import React from 'react';
import DestinationPage from '@/components/shared/DestinationPage';

export default function Europe() {
  return (
    <DestinationPage
      heroImage="/images/services/european-adventures-hero.png"
      heroHeadline="Discover Europe, Your Way"
      heroSubheadline="Curated European itineraries — from the Amalfi Coast to the streets of Paris."
      idealFor="Culture Lovers & Adventurous Explorers"
      idealDescription="Europe offers endless possibilities. Whether you want a wine tour through Tuscany, a Greek island hop, or a Christmas market river cruise — we design itineraries that go beyond the tourist trail."
      tripExamples={[
        { title: "Italy's Greatest Hits", duration: '10 nights multi-city', description: 'Rome, Florence, Amalfi Coast, and Venice — with private guides, cooking classes, and boutique hotels.' },
        { title: 'Greek Island Escape', duration: '8 nights island hopping', description: 'Athens, Mykonos, and Santorini with ferry transfers, sunset sailing, and beachfront stays.' },
        { title: 'Christmas Markets & River Cruise', duration: '7 nights river cruise', description: 'Sail the Rhine or Danube visiting magical Christmas markets in Germany, Austria, and Switzerland.' },
      ]}
      benefits={[
        'Custom itinerary design — not a generic tour package',
        'Hotel selection based on location, value, and character',
        'Private guides and skip-the-line access at top attractions',
        'Train and ferry booking between destinations',
        'Restaurant and local experience recommendations',
        'Travel protection for complex multi-country trips',
      ]}
      faqs={[
        { q: 'Do I need a visa to visit Europe?', a: 'US citizens can usually visit most European countries short-term without a visa, but entry requirements can change. We help you verify what applies to your trip.' },
        { q: 'Is it better to do a guided tour or independent travel?', a: 'It depends on your style. We can build fully guided trips, self-guided itineraries, or a hybrid of both.' },
        { q: 'How much should I budget for Europe?', a: 'Budget depends on season, route, and travel style. We build around your comfort level and priorities.' },
      ]}
      testimonial={{
        name: 'Sarah & Michael R.',
        location: 'Atlanta, GA',
        quote: 'D&L planned our entire honeymoon in Santorini — flights, hotels, tours, everything. It was absolutely flawless.',
        tripType: 'European Honeymoon',
      }}
    />
  );
}