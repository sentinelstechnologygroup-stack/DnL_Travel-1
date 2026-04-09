import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Globe, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRAND, STATS, ABOUT } from '@/lib/siteConfig';

const STAT_ICONS = [Users, Globe, Award, Award];

export default function AboutPreview() {
  // Show only first 3 stats in the preview
  const previewStats = STATS.slice(0, 3);

  return (
    <section className="py-24 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">
              {ABOUT.eyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground leading-tight mb-6">
              {ABOUT.headline}
            </h2>
            {ABOUT.body.map((para, i) => (
              <p key={i} className="text-primary-foreground/75 leading-relaxed mb-4">
                {para}
              </p>
            ))}
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link to="/about">
                <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-6">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/plan-my-trip">
                <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-6">
                  Get Travel Help
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-3 gap-6"
          >
            {previewStats.map((stat, i) => {
              const Icon = STAT_ICONS[i] || Award;
              return (
                <div key={stat.label} className="text-center">
                  <Icon className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <p className="text-3xl font-serif font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/60 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}