import React from 'react';
import { Shield, Clock, Compass, HeartHandshake } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { motion } from 'framer-motion';
import { WHY_ADVISOR } from '@/lib/siteConfig';

// Icons mapped by index — swap icons here without touching config
const ICONS = [Clock, Shield, Compass, HeartHandshake];

export default function WhyAdvisor() {
  return (
    <section className="py-24 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={WHY_ADVISOR.eyebrow}
          title={WHY_ADVISOR.title}
          subtitle={WHY_ADVISOR.subtitle}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_ADVISOR.reasons.map((reason, i) => {
            const Icon = ICONS[i] || Compass;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}