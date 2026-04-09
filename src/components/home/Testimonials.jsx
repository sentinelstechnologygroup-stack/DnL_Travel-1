import React from 'react';
import SectionHeading from '@/components/shared/SectionHeading';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/siteConfig';

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Traveler Stories"
          title="Trusted by Travelers Like You"
          subtitle="Real experiences from people who trusted us with their most important trips."
        />

        {/* Rating bar */}
        <div className="flex items-center justify-center gap-3 mb-12 -mt-4">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}
          </div>
          <span className="text-sm font-semibold">5.0 average</span>
          <span className="text-sm text-muted-foreground">· 500+ happy travelers</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-background rounded-2xl border border-border/50 p-6 flex flex-col"
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />)}
              </div>
              <Quote className="w-6 h-6 text-secondary/30 mb-3" />
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 italic">{t.quote}</p>
              <div className="mt-5 pt-4 border-t border-border/40">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
                <span className="inline-block mt-2 px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
                  {t.tripType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}