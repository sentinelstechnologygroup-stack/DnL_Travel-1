import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTABand({
  headline = "Ready to Start Planning?",
  subtext = "Let us handle the details while you focus on making memories.",
  primaryCTA = { label: "Plan My Trip", path: "/plan-my-trip" },
  secondaryCTA = { label: "Schedule a Consultation", path: "/contact" },
}) {
  return (
    <section className="relative py-20 px-4 bg-primary overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary/30" />
      <div className="relative max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
          {headline}
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to={primaryCTA.path}>
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8 shadow-xl shadow-secondary/20"
            >
              {primaryCTA.label}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to={secondaryCTA.path}>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-8"
            >
              {secondaryCTA.label}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}