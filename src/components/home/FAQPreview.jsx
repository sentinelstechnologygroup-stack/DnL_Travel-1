import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import SectionHeading from '@/components/shared/SectionHeading';

const faqs = [
  {
    q: 'Is there a fee for your travel planning services?',
    a: 'In most cases, our planning services come at no additional cost to you. We earn a commission from the travel suppliers we book with — meaning you get expert guidance without the markup.',
  },
  {
    q: 'How is this different from booking online myself?',
    a: "When you book online, you're on your own if something goes wrong. With a travel advisor, you get personalized recommendations, exclusive deals, and someone in your corner before, during, and after your trip.",
  },
  {
    q: 'What types of trips do you plan?',
    a: 'We specialize in cruises, Caribbean and all-inclusive resorts, European vacations, group travel, honeymoons, and family getaways. If you can dream it, we can plan it.',
  },
  {
    q: 'How far in advance should I start planning?',
    a: 'We recommend reaching out 6–12 months before your travel date for the best availability and pricing, but we can work with shorter timelines too.',
  },
];

export default function FAQPreview() {
  return (
    <section className="py-24 px-4 bg-card">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about working with a travel advisor."
        />
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-background rounded-xl border border-border/50 px-6"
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
        <div className="text-center mt-10">
          <Link to="/faq">
            <Button variant="outline" className="rounded-full px-6">
              View All FAQs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}