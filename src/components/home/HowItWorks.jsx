import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageSquare, Map, Palmtree, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { motion } from 'framer-motion';
import { HOW_IT_WORKS } from '@/lib/siteConfig';

const ICONS = [MessageSquare, Map, Palmtree];

export default function HowItWorks() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={HOW_IT_WORKS.eyebrow}
          title={HOW_IT_WORKS.title}
          subtitle={HOW_IT_WORKS.subtitle}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {HOW_IT_WORKS.steps.map((step, i) => {
            const Icon = ICONS[i] || MessageSquare;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative"
              >
                <span className="text-7xl font-serif font-bold text-secondary/10 absolute -top-6 -left-2">
                  {step.num}
                </span>
                <div className="relative pt-8">
                  <div className="w-12 h-12 mb-5 rounded-xl bg-primary/5 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="text-center mt-14">
          <Link to={HOW_IT_WORKS.cta.path}>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8">
              {HOW_IT_WORKS.cta.label}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}