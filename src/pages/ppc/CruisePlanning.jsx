import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Ship, MapPin, Shield, Star, Phone, Users, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CTABand from '@/components/shared/CTABand';
import SEOHead from '@/components/shared/SEOHead';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?auto=format&fit=crop&w=1920&q=80';

const benefits = [
  { icon: Ship, title: 'We Know Every Ship', text: 'Cabin categories, deck layouts, dining options — we match you to the right ship and itinerary, not just what is available.' },
  { icon: Award, title: 'Exclusive Onboard Credits', text: 'Our relationships with cruise lines unlock perks and credits you cannot get booking directly online.' },
  { icon: Shield, title: 'Protected If Plans Change', text: 'We help you choose the right travel protection and advocate for you if the unexpected happens.' },
  { icon: Users, title: 'Group Cruise Specialists', text: 'Planning for a family reunion, birthday, or celebration? We coordinate everything for groups of any size.' },
  { icon: Clock, title: 'We Handle Every Detail', text: 'Pre-cruise hotels, shore excursions, dining reservations, transfers — nothing falls through the cracks.' },
  { icon: Phone, title: 'A Real Person in Your Corner', text: 'You get a dedicated advisor, not a chatbot. Reach us by phone, email, or text — before, during, and after your trip.' },
];

const cruises = [
  { label: 'Caribbean', image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=600&q=80', desc: '7-night round trips from Florida to the islands' },
  { label: 'Mediterranean', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80', desc: 'Barcelona, Santorini, Dubrovnik & beyond' },
  { label: 'Alaska', image: 'https://images.unsplash.com/photo-1531176175280-541fd3df7e3c?auto=format&fit=crop&w=600&q=80', desc: 'Glaciers, wildlife, and the Inside Passage' },
  { label: 'River Cruises', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80', desc: 'European rivers — Rhine, Danube, Seine' },
];

const faqs = [
  { q: 'Do you charge a fee for cruise planning?', a: 'No. Our cruise planning services are complimentary. We earn a commission from the cruise line, so you get expert guidance at no extra cost to you.' },
  { q: 'Can you match prices I find online?', a: 'Yes — and we can often do better. We have access to group rates and promotions not available to the public. If a price drops after you book, we will rebook at the lower rate.' },
  { q: 'Which cruise lines do you work with?', a: 'All of them — Royal Caribbean, Norwegian, Celebrity, Carnival, Princess, Holland America, MSC, Viking, Oceania, Regent, and more. We recommend based on your style and budget, not commission.' },
  { q: 'We have never cruised before. Can you help?', a: 'First-time cruisers are our specialty. We walk you through everything — ship selection, packing, embarkation day, and what to expect — so you can relax and enjoy every moment.' },
  { q: 'What about travel insurance?', a: 'We strongly recommend travel protection for all cruise bookings, and we will walk you through the best options for your itinerary and budget.' },
];

export default function CruisePlanning() {
  return (
    <div className="bg-background">
      <SEOHead
        title="Cruise Planning with a Personal Travel Advisor | D&L Travel Adventures"
        description="Expert cruise planning — Caribbean, Mediterranean, Alaska, and more. We match you to the right ship and cabin, unlock exclusive onboard credits, and handle every detail. Free service."
        canonical="/cruise-planning"
      />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Cruise ship at sea" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Cruise Planning Experts</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Cruise Planning Made<br /><span className="text-secondary">Simple & Personal.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-10 max-w-lg">
              Your personal cruise advisor matches you to the right ship, itinerary, and cabin — and handles every detail so you show up and enjoy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/plan-my-trip">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8 shadow-xl shadow-secondary/25 text-base h-12">
                  Plan My Cruise <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 text-base h-12">
                  Talk to an Advisor
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {['Free service — no markups', 'Exclusive onboard credits', 'All major cruise lines'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-white/80 text-sm">
                  <Check className="w-4 h-4 text-secondary shrink-0" /> {t}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PAIN → SOLUTION */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Sound Familiar?</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Cruise planning is overwhelming — it does not have to be.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'Hundreds of ships, thousands of itineraries — where do you even start?',
                'Cabin categories are confusing. Balcony? Suite? Inside? What is actually worth it?',
                'You book online, then wonder if you got the best deal — or the best cabin.',
                'Something goes wrong, and customer service has you on hold for hours.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</div>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Here is What We Do</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">We make it simple, personal, and stress-free.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'We listen to what you actually want and recommend the right cruise — not the one that pays us more.',
                'We know every ship layout and cabin category. You get the best value for your budget.',
                'We track prices and rebook automatically if the rate drops.',
                'If anything goes wrong before or during your trip, you call us — and we fix it.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <Link to="/plan-my-trip" className="inline-block mt-8">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                Start Planning — It is Free <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Why Work With Us</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Everything you need. Nothing you do not.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl border border-border/50 p-6">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 bg-primary">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-16">Your cruise in 3 steps.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Tell Us What You Want', text: 'Fill out our quick trip planner form — destination, dates, budget, travel style. Takes 3 minutes.' },
              { n: '2', title: 'We Build Your Options', text: 'Your advisor handpicks cruise options tailored to you — ships, itineraries, cabins, and pricing.' },
              { n: '3', title: 'We Handle Everything', text: 'Confirm your booking and relax. We manage payments, documents, shore excursions, and surprises.' },
            ].map((s) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-center">
                <div className="w-14 h-14 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl font-serif font-bold text-secondary">{s.n}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-14">
            <Link to="/plan-my-trip">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-10">
                Start My Trip Plan <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Popular Routes</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Where do you want to sail?</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {cruises.map((c, i) => (
              <motion.div key={c.label} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer">
                <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-lg">{c.label}</h3>
                  <p className="text-white/70 text-xs mt-1">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/plan-my-trip">
              <Button variant="outline" className="rounded-full px-8">
                See All Cruise Options <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Real Travelers</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">What our clients say.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'The Johnson Family', location: 'Dallas, TX', trip: 'Caribbean Group Cruise', quote: 'We had 14 people across 3 generations on a cruise. D&L coordinated everything — adjoining cabins, group dining, excursions. We could not have done it without them.' },
              { name: 'Marcus W.', location: 'Atlanta, GA', trip: 'Alaska Cruise', quote: 'I was skeptical about using a travel advisor, but they found me a balcony cabin with onboard credit I never would have found online. Will never book a cruise any other way.' },
              { name: 'Patricia & David L.', location: 'Houston, TX', trip: 'Mediterranean Cruise', quote: 'Our Mediterranean cruise was flawless. Every shore excursion, every dinner reservation — perfect. They thought of details we never would have.' },
            ].map((t) => (
              <div key={t.name} className="bg-background rounded-2xl p-6 border border-border/50">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}</div>
                <p className="text-sm text-foreground/80 leading-relaxed italic mb-6">"{t.quote}"</p>
                <div className="border-t border-border/50 pt-4">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location} · {t.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Questions</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Frequently asked questions.</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="bg-card rounded-xl border border-border/50 px-6">
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABand
        headline="Ready to set sail? Let us plan every detail."
        subtext="Tell us your dream cruise and we will handle the rest — at no extra cost to you."
        primaryCTA={{ label: 'Plan My Cruise', path: '/plan-my-trip' }}
        secondaryCTA={{ label: 'Schedule a Consultation', path: '/contact' }}
      />
    </div>
  );
}