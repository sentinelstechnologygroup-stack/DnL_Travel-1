import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HeartHandshake, Shield, Clock, Star, Award, Users, Check } from 'lucide-react';

const benefits = [
  { icon: HeartHandshake, title: 'Personalized Service', text: 'Every trip is built around you — not a template. Your advisor listens first.' },
  { icon: Shield, title: 'Expert Guidance', text: 'Exclusive deals, insider knowledge, and options you cannot find online.' },
  { icon: Clock, title: 'We Save You Time', text: 'Hours of research, comparison, and booking — handled for you.' },
  { icon: Award, title: 'Affiliated with InteleTravel', text: "One of the world's largest independent travel agency networks." },
];

const reassurances = [
  'Free service — no markups or hidden fees',
  'No obligation to book after your consultation',
  'We work with all major travel suppliers',
  'Hundreds of satisfied clients',
  'Available before, during, and after travel',
];

const stepMessages = [
  "You are in good hands. This takes about 3 minutes.",
  "The more we know about your trip, the better the options we can offer.",
  "Family trips? Group travel? We specialize in coordinating for everyone.",
  "Budgets are private. We use this only to find the best match for you.",
  "We will walk you through anything you are unsure about on the call.",
  "The best trips come from the details. Share whatever feels relevant.",
  "Almost done! Your advisor will review this personally.",
];

export default function TrustSidebar({ step = 0 }) {
  return (
    <div className="space-y-5">
      {/* Step-specific message */}
      <div className="bg-primary rounded-2xl p-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">Your Advisor Says</p>
        <p className="text-sm leading-relaxed text-white/85">{stepMessages[step] || stepMessages[0]}</p>
      </div>

      {/* Why D&L */}
      <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
        <h3 className="font-serif font-bold text-base mb-4">Why Work With D&L?</h3>
        <div className="space-y-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reassurances */}
      <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
        <h3 className="font-semibold text-sm mb-3">What to Expect</h3>
        <ul className="space-y-2">
          {reassurances.map(r => (
            <li key={r} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Check className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
              {r}
            </li>
          ))}
        </ul>
      </div>

      {/* Social proof */}
      <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />)}</div>
          <span className="text-xs font-semibold">5.0 Rating</span>
        </div>
        <p className="text-xs text-muted-foreground italic leading-relaxed">
          "D&L planned our honeymoon in Santorini — flights, hotels, private boat tour, everything. Absolutely flawless from start to finish."
        </p>
        <p className="text-xs font-medium mt-2">— Sarah & Michael R., Atlanta GA</p>
      </div>

      {/* Consultation shortcut */}
      <div className="bg-secondary/5 rounded-2xl p-5 border border-secondary/15 text-center">
        <p className="text-sm font-semibold mb-1">Prefer to talk first?</p>
        <p className="text-xs text-muted-foreground mb-3">No forms needed — just a quick conversation about your trip ideas.</p>
        <Link to="/contact">
          <Button variant="outline" size="sm" className="w-full rounded-full text-xs">
            Schedule a Consultation
          </Button>
        </Link>
      </div>
    </div>
  );
}