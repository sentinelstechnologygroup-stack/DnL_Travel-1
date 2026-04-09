import React from 'react';
import DestinationPage from '@/components/shared/DestinationPage';

export default function Caribbean() {
  return (
    <DestinationPage
      heroImage="/images/services/caribbean-beach-escape.png"
      heroHeadline="Caribbean & All-Inclusive Escapes"
      heroSubheadline="Sun, sand, and stress-free vacations — everything included, nothing to worry about."
      idealFor="Beach Lovers & Relaxation Seekers"
      idealDescription="All-inclusive resorts are the ultimate stress-free getaway. We match you with the perfect resort based on your vibe — whether it is adults-only luxury or family-friendly fun."
      tripExamples={[
        {
          title: 'Turks & Caicos Luxury',
          duration: '5 nights all-inclusive',
          description: 'Adults-only beachfront suite with gourmet dining, spa access, and crystal-clear waters.',
        },
        {
          title: 'Jamaica Family Fun',
          duration: '7 nights all-inclusive',
          description: 'Waterpark resort with kids club, water sports, and evening entertainment for the whole family.',
        },
        {
          title: 'Punta Cana Romance',
          duration: '4 nights all-inclusive',
          description: 'Couples retreat with private beach, couples spa, and candlelit oceanfront dinner.',
        },
      ]}
      benefits={[
        'We know the resorts inside and out — no guessing from photos',
        'Room category upgrades and resort credit support',
        'Wedding and anniversary trip coordination',
        'Direct supplier relationship guidance',
        'Honest comparisons between similar properties',
        'Travel protection and flight coordination',
      ]}
      faqs={[
        {
          q: 'What does all-inclusive actually include?',
          a: 'Typically it covers meals, drinks, entertainment, non-motorized water sports, and gratuities depending on the resort. Higher-end resorts may include even more.',
        },
        {
          q: 'Which resorts do you recommend?',
          a: 'It depends on your trip. We match you to the right property based on budget, vibe, and traveler type.',
        },
        {
          q: 'Is it cheaper to book all-inclusive or separately?',
          a: 'All-inclusive is often better overall value, especially for couples and families. We compare both approaches for you.',
        },
      ]}
      testimonial={{
        name: 'Maria T.',
        location: 'Chicago, IL',
        quote:
          'I was overwhelmed trying to plan our Caribbean getaway. One call with D&L and they had the perfect all-inclusive resort picked within days.',
        tripType: 'Caribbean All-Inclusive',
      }}
    />
  );
}