import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ship, Sun, Globe, Users, Heart, Mountain, Gem } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import CTABand from '@/components/shared/CTABand';
import SectionHeading from '@/components/shared/SectionHeading';
import { motion } from 'framer-motion';

const services = [
  { icon: Ship, title: 'Cruises', description: 'Ocean and river cruises with top lines — from the Caribbean to Alaska, Mediterranean to Asia.', path: '/cruises' },
  { icon: Sun, title: 'Caribbean & All-Inclusive', description: 'Sun-soaked beach resorts where everything is included. Just show up and relax.', path: '/caribbean' },
  { icon: Globe, title: 'European Vacations', description: 'Curated itineraries through Italy, France, Greece, and beyond — designed for immersive experiences.', path: '/europe' },
  { icon: Users, title: 'Group Travel', description: 'Family reunions, friend getaways, and milestone celebrations — coordinated effortlessly.', path: '/group-travel' },
  { icon: Heart, title: 'Honeymoons & Romance', description: 'Overwater bungalows, sunset dinners, and unforgettable romantic escapes.', path: '/honeymoons' },
  { icon: Mountain, title: 'Adventure Travel', description: 'Safaris, hiking expeditions, and once-in-a-lifetime active experiences.', path: '/plan-my-trip' },
  { icon: Gem, title: 'Luxury Travel', description: 'Five-star hotels, private tours, and premium experiences for the discerning traveler.', path: '/plan-my-trip' },
];

export default function TravelStyles() {
  return (
    <div>
      <PageHero
        image="/images/services/travel-styles-hero.png"
        headline="Travel Your Way"
        subheadline="From relaxing beach resorts to thrilling adventures — we plan every type of trip."
        compact
        secondaryCTA={{
          label: 'Contact Us',
          path: '/contact',
        }}
      />

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Services"
            title="How Can We Help You Travel?"
            subtitle="Every trip is fully customized. Choose a travel style to learn more."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={s.path}
                  className="group block h-full rounded-2xl border border-border/50 bg-card p-7 transition-all hover:border-secondary/20 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 transition-colors group-hover:bg-secondary/20">
                    <s.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-all group-hover:gap-2.5">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        headline="Not Sure What You Need?"
        subtext="Tell us about your dream trip and we'll recommend the perfect travel style."
      />
    </div>
  );
}