import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import CTABand from '@/components/shared/CTABand';
import SectionHeading from '@/components/shared/SectionHeading';
import TestimonialCard from '@/components/shared/TestimonialCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

export default function DestinationPage({
  heroImage,
  heroHeadline,
  heroSubheadline,
  idealFor,
  idealDescription,
  tripExamples,
  benefits,
  faqs,
  testimonial,
}) {
  return (
    <div>
      <PageHero
        image={heroImage}
        headline={heroHeadline}
        subheadline={heroSubheadline}
        secondaryCTA={{ label: 'Talk to a Travel Advisor', path: '/contact' }}
        compact
      />

      {/* Ideal Traveler */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading eyebrow="Perfect For" title={idealFor} subtitle={idealDescription} />
          <Link to="/plan-my-trip">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
              Plan My Trip <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Trip Examples */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Trip Ideas" title="Popular Trip Examples" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tripExamples.map((ex, i) => (
              <motion.div
                key={ex.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-2xl border border-border/50 p-6"
              >
                <h3 className="text-lg font-semibold mb-2">{ex.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{ex.duration}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{ex.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <SectionHeading eyebrow="Why D&L" title="Benefits of Working With Us" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div key={b} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50">
                <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm">{b}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/plan-my-trip">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                Get Travel Help <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {testimonial && (
        <section className="py-20 px-4 bg-card">
          <div className="max-w-xl mx-auto">
            <TestimonialCard {...testimonial} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border/50 px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABand />
    </div>
  );
}