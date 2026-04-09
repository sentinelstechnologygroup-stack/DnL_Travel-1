import React from 'react';
import SEOHead from '@/components/shared/SEOHead';
import PageHero from '@/components/shared/PageHero';
import CTABand from '@/components/shared/CTABand';
import SectionHeading from '@/components/shared/SectionHeading';
import { Award, Users, Globe, Heart, Shield, Phone, CheckCircle2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const values = [
  { icon: Heart, title: 'Passion for Travel', description: 'We don\'t just plan trips — we craft experiences rooted in our own love for exploring the world.' },
  { icon: Shield, title: 'Trust & Transparency', description: 'No hidden fees, no upselling. Just honest recommendations based on what\'s truly best for you.' },
  { icon: Phone, title: 'Always Available', description: 'From your first inquiry to your return flight, we\'re one message away — always.' },
  { icon: Users, title: 'Personal Touch', description: 'You\'re not a booking number. You\'re a person with unique dreams, and we treat you that way.' },
];

export default function About() {
  return (
    <div>
      <SEOHead
        title="About D&L Travel Adventures | Personal Travel Advisors"
        description="D&L Travel Adventures is your personal travel advisor — affiliated with InteleTravel. We plan cruises, honeymoons, resorts, and group trips with expert guidance and no extra fees."
        canonical="/about"
      />
      <PageHero
        image="/images/about/about-hero.png"
        headline="Meet Your Travel Partner"
        subheadline="We're D&L Travel Adventures — your personal advisors for unforgettable vacations."
        compact
        secondaryCTA={{ label: 'Get in Touch', path: '/contact' }}
      />

      {/* Our Story */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Our Story</p>
              <h2 className="text-3xl font-serif font-bold mb-6">Built on a Personal Love for Travel</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                D&L Travel Adventures started the way most great things do — personally. After years of planning trips for friends and family, watching their faces light up when everything came together perfectly, we realized this was more than a hobby. It was a calling.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We have sat in the same seat you are in right now — staring at dozens of browser tabs, comparing resorts, second-guessing every decision. We know how overwhelming travel planning can be. And we know exactly how to take that weight off your shoulders.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                As an affiliate of <span className="font-semibold text-foreground">InteleTravel</span> — one of the nation's largest and most respected host travel agencies — we have access to exclusive rates, supplier relationships, and perks that simply are not available to the public. That means better experiences at the same or lower cost.
              </p>
              <div className="space-y-2.5">
                {[
                  'Personalized service — we know your name, not just your booking number',
                  'Direct relationships with top cruise lines and resort brands',
                  'No service fees on most bookings — our compensation comes from suppliers',
                  'Available before, during, and after your trip',
                ].map(item => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, value: '500+', label: 'Happy Travelers' },
                  { icon: Globe, value: '40+', label: 'Destinations Served' },
                  { icon: Award, value: '5★', label: 'Client Rating' },
                  { icon: Heart, value: '100%', label: 'Dedication' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-xl p-5 border border-border/50 text-center"
                  >
                    <stat.icon className="w-6 h-6 text-secondary mx-auto mb-2" />
                    <p className="text-2xl font-serif font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
              {/* Advisor credibility card */}
              <div className="bg-primary rounded-2xl p-6 text-white">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}
                </div>
                <p className="text-sm text-white/80 italic leading-relaxed mb-4">
                  "What sets D&L apart is that they actually listen. They did not just send us a generic package — they asked questions, understood what we wanted, and delivered something beyond what we imagined."
                </p>
                <p className="text-sm font-semibold">— Kevin & Danielle W.</p>
                <p className="text-xs text-white/60">Charlotte, NC · Alaska Cruise</p>
              </div>
              {/* InteleTravel badge */}
              <div className="bg-card rounded-xl border border-border/50 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Affiliated with InteleTravel</p>
                  <p className="text-xs text-muted-foreground">One of the world's largest independent travel agency networks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Our Values" title="What We Stand For" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        headline="Ready to Start Your Adventure?"
        subtext="Let's chat about your next trip. No obligation, no pressure — just expert advice."
      />
    </div>
  );
}