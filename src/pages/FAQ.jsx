import React from 'react';
import SEOHead from '@/components/shared/SEOHead';
import PageHero from '@/components/shared/PageHero';
import CTABand from '@/components/shared/CTABand';
import SectionHeading from '@/components/shared/SectionHeading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqCategories = [
  {
    title: 'Working With a Travel Advisor',
    items: [
      { q: 'Is there a fee for your services?', a: 'In most cases, our planning services come at no additional cost to you. We earn a commission from travel suppliers when we book — so you get expert guidance, insider knowledge, and dedicated support without paying extra.' },
      { q: 'How is using D&L different from booking online myself?', a: 'When you book online, you are on your own — doing hours of research, comparing options, and hoping for the best. With us, you get an expert who knows the resorts, cruise ships, and destinations personally. We also have access to perks, upgrades, and group rates that are simply not available to the public. And if anything goes wrong before or during your trip, you have someone in your corner.' },
      { q: 'Can I really get a better price through a travel advisor?', a: 'Yes — often. We have direct supplier relationships that allow us to offer rates, onboard credits, room upgrades, and resort credits that are not available online. Even when the base price is the same, we add value you cannot get by booking yourself.' },
      { q: 'What does a travel advisor actually do for me?', a: 'We handle everything — destination research, comparing options, booking flights, hotels, cruises, excursions, and transfers. We manage special requests, coordinate group logistics, and stay available before, during, and after your trip. You just show up and enjoy.' },
      { q: 'Am I obligated to book after a consultation?', a: 'Absolutely not. Our consultations are completely free and no-obligation. We love talking travel — even if you just need ideas or are in early planning stages.' },
      { q: 'Are you affiliated with a travel agency?', a: 'Yes, D&L Travel Adventures is proudly affiliated with InteleTravel, one of the largest and most trusted host travel agency networks in the world. This affiliation gives us access to exclusive rates, supplier relationships, and professional resources that benefit every client we serve.' },
    ],
  },
  {
    title: 'Booking & Planning',
    items: [
      { q: 'How far in advance should I start planning?', a: 'For most trips, 6–12 months ahead is ideal — especially for cruises, peak seasons, and popular destinations. That said, we can often find excellent options on shorter timelines too. When in doubt, reach out sooner rather than later.' },
      { q: 'What if I do not know exactly where I want to go?', a: 'That is totally fine — and actually one of our favorite conversations. Tell us your travel style, budget, and what kind of experience you want, and we will suggest destinations and options you may not have considered.' },
      { q: 'How flexible can my itinerary be?', a: 'Very. We build trips around your schedule, preferences, and pace. Whether you want every detail pre-planned or prefer a loose framework with free time, we tailor the level of structure to what works for you.' },
      { q: 'Can you plan trips for large groups?', a: 'Group travel is one of our specialties. We coordinate everything — cabin or room assignments, group rates, shared dining times, excursions, and celebrations. We handle the logistics so the organizer can actually enjoy the trip.' },
      { q: 'Do you only book cruises and resorts?', a: 'Not at all. We plan cruises, all-inclusive resorts, European tours, multi-city itineraries, honeymoons, adventure trips, family vacations, and more. If it involves travel, we can help.' },
      { q: 'Can you help with flights?', a: 'Yes. We can book flights as part of your package or help you find the best routing and connections for your trip.' },
    ],
  },
  {
    title: 'Payments & Protection',
    items: [
      { q: 'How do payments work?', a: 'Most trips require a deposit to lock in pricing and availability, with final payment typically due 60–90 days before departure. We will walk you through the exact timeline and payment schedule for your specific booking.' },
      { q: 'What if prices drop after I book?', a: 'We monitor pricing and will rebook you at a lower rate or secure an upgrade if one becomes available before your final payment is due — it is part of the service.' },
      { q: 'Do you recommend travel insurance?', a: 'Yes, we strongly recommend travel protection for every trip. It covers trip cancellations, medical emergencies, lost luggage, flight delays, and more. We will present you with options and help you choose the right level of coverage.' },
      { q: 'What happens if I need to cancel or change my trip?', a: 'Cancellation and change policies vary by supplier. We explain all terms clearly before you book, and if plans change, we advocate on your behalf to get the best possible outcome — whether that is a refund, credit, or rebooking.' },
      { q: 'Are there hidden fees I should know about?', a: 'No hidden fees on our end. We are transparent about what is and is not included in your trip, including resort fees, gratuities, and any supplier-specific charges, so there are no surprises when you arrive.' },
    ],
  },
];

export default function FAQ() {
  return (
    <div>
      <SEOHead
        title="Travel Planning FAQs | D&L Travel Adventures"
        description="Answers to common questions about working with a personal travel advisor — pricing, booking process, cruise planning, all-inclusive resorts, travel insurance, and more."
        canonical="/faq"
      />
      <PageHero
        image="/images/faq/faq-hero.jpg"
        headline="Frequently Asked Questions"
        subheadline="Everything you need to know about working with a travel advisor."
        compact
      />

      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto space-y-16">
          {faqCategories.map((cat) => (
            <div key={cat.title}>
              <h2 className="text-2xl font-serif font-bold mb-6">{cat.title}</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {cat.items.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`${cat.title}-${i}`}
                    className="bg-card rounded-xl border border-border/50 px-6"
                  >
                    <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <CTABand
        headline="Still Have Questions?"
        subtext="We're happy to chat. Reach out anytime — no commitment required."
        secondaryCTA={{ label: 'Contact Us', path: '/contact' }}
      />
    </div>
  );
}