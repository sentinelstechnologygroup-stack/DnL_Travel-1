import React from 'react';
import DestinationPage from '@/components/shared/DestinationPage';

export default function GroupTravel() {
  return (
    <DestinationPage
      heroImage="/images/services/group-travel-hero.png"
      heroHeadline="Travel Better, Together"
      heroSubheadline="Family reunions, friend getaways, and milestone celebrations — we coordinate it all."
      idealFor="Groups of 6+ Travelers"
      idealDescription="Coordinating group travel is one of the most stressful things you can do. Different schedules, budgets, and preferences — let us handle the logistics so you can enjoy the trip."
      tripExamples={[
        { title: 'Family Reunion Cruise', duration: '7 nights Caribbean cruise', description: '20+ guests across multiple cabins with group dining, shared excursions, and a private celebration dinner.' },
        { title: 'Birthday in Mexico', duration: '5 nights all-inclusive', description: 'Milestone birthday celebration at a beachfront resort with group rate, welcome drinks, and spa day.' },
        { title: 'Girls Trip to Cancun', duration: '4 nights all-inclusive', description: 'Curated friend getaway with pool parties, beach excursions, and nightlife recommendations.' },
      ]}
      benefits={[
        'One point of contact for the entire group',
        'Group rates and special amenities negotiated on your behalf',
        'Flexible payment options for travelers',
        'Room and cabin blocking coordination',
        'Balanced itinerary planning for group and free time',
        'We handle RSVPs, payments, and logistics',
      ]}
      faqs={[
        { q: 'How many people count as a group?', a: 'Many suppliers treat 6+ travelers as a group, but we can coordinate smaller and larger groups as well.' },
        { q: 'Can group members book separately?', a: 'Yes. We can structure bookings so individual travelers manage their own payments while staying connected to the same trip.' },
        { q: 'What if people want different room types?', a: 'That is no problem. We can customize room or cabin selections while keeping the group organized together.' },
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