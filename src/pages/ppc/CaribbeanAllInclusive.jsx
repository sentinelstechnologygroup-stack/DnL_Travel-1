import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Umbrella, Star, Heart, Shield, Phone, MapPin, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CTABand from '@/components/shared/CTABand';
import SEOHead from '@/components/shared/SEOHead';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1920&q=80';

const benefits = [
  { icon: Award, title: 'We Know the Resorts Personally', text: 'Not from brochures — from experience. We know which resorts deliver and which ones disappoint, and we will steer you right.' },
  { icon: Umbrella, title: 'Best Room for Your Budget', text: 'We negotiate upgrades and resort credits you cannot get booking through a travel site. Your money goes further with us.' },
  { icon: Heart, title: 'Perfect for Couples & Families', text: 'Whether you want an adults-only escape or a family splash zone, we match you to a resort that fits your vacation vision.' },
  { icon: Shield, title: 'Protected Booking', text: 'We help you secure travel protection so your investment is covered if the unexpected happens before or during your trip.' },
  { icon: Phone, title: 'Someone to Call If Plans Change', text: 'Flight delayed? Resort issue? Call your advisor, not a call center. We are in your corner before, during, and after travel.' },
  { icon: MapPin, title: 'Flight Coordination Included', text: 'We can bundle flights with your resort stay and ensure transfers are arranged. One call, everything handled.' },
];

const resorts = [
  { name: 'Sandals & Beaches', location: 'Jamaica, Bahamas, St. Lucia', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80' },
  { name: 'Excellence & Secrets', location: 'Mexico, Dominican Republic', image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=600&q=80' },
  { name: 'Hyatt Ziva & Zilara', location: 'Cancun, Cabo, Jamaica', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80' },
];

const faqs = [
  { q: 'What does "all-inclusive" actually include?', a: 'Typically meals, drinks (including alcohol), entertainment, non-motorized water sports, and gratuities. Premium resorts may add spa credits, excursions, and room service. We explain every detail before you book.' },
  { q: 'Are all-inclusive resorts actually good value?', a: 'For most travelers — especially couples and families who enjoy dining and drinks — yes. We will run the numbers for your specific trip and show you the comparison.' },
  { q: 'How do I choose between Cancun, Jamaica, and the Dominican Republic?', a: 'Each destination has a distinct vibe. We ask about your travel style, budget, and what matters most to you, then give you an honest recommendation. No upselling.' },
  { q: 'Can you help with a destination wedding or anniversary trip?', a: 'Absolutely. We specialize in romantic travel and work with resort wedding coordinators directly. We handle group room blocks, amenities, and itineraries.' },
  { q: 'Is your service free?', a: 'Yes. Our planning is complimentary. We earn a commission from the resort, so you get expert advice without a markup.' },
];

export default function CaribbeanAllInclusive() {
  return (
    <div className="bg-background">
      <SEOHead
        title="Caribbean All-Inclusive Resort Planning | D&L Travel Adventures"
        description="Find the perfect Caribbean all-inclusive resort with a personal travel advisor. We match couples, families, and groups to the right property — with exclusive upgrades and credits. Free service."
        canonical="/caribbean-all-inclusive"
      />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Caribbean beach resort" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Caribbean & All-Inclusive Experts</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Caribbean All-Inclusive<br /><span className="text-secondary">Resorts, Expertly Matched.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-10 max-w-lg">
              The right resort changes everything. We match you to the perfect property — adults-only, family, or romantic escape — with exclusive upgrades you cannot get online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/plan-my-trip">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8 shadow-xl shadow-secondary/25 text-base h-12">
                  Plan My Resort Trip <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 text-base h-12">
                  Talk to an Advisor
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {['Free planning service', 'Exclusive resort credits', 'Honest, unbiased advice'].map((t) => (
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
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">The Problem</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Too many resorts. Too many reviews. Not enough time.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'Every resort looks perfect in photos. How do you know which ones actually deliver?',
                'You spend hours reading conflicting TripAdvisor reviews and still feel unsure.',
                'You book something, then discover the beach is far, the food is mediocre, or the room is noisy.',
                'You paid full price online and later found out advisors get better rates and upgrades.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</div>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Our Solution</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">We cut through the noise and get you the right resort.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'We know which resorts match your travel style — beach, party, family, romance, or pure relaxation.',
                'We have personal experience with hundreds of properties and give you honest, unbiased advice.',
                'We negotiate upgrades, room credits, and perks not available on booking sites.',
                'One conversation with us saves you hours of research and weeks of second-guessing.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <Link to="/plan-my-trip" className="inline-block mt-8">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                Find My Perfect Resort <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Why D&L</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Your vacation is too important to leave to chance.</h2>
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
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-16">Your resort trip, planned in 3 steps.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Share Your Vision', text: 'Tell us your destination ideas, travel dates, group size, and what matters most — beach, food, amenities, or romance.' },
              { n: '2', title: 'Get Curated Options', text: 'Your advisor sends 2–3 hand-picked resort options with honest pros and cons for each. No pressure, no gimmicks.' },
              { n: '3', title: 'We Handle the Rest', text: 'Book, confirm, and relax. We manage everything from flights to resort check-in and any surprises along the way.' },
            ].map((s) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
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
                Get My Resort Options <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* RESORT BRANDS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Resort Partners</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">We work with the best resorts in the Caribbean.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {resorts.map((r, i) => (
              <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl overflow-hidden aspect-video group">
                <img src={r.image} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-white font-semibold text-lg">{r.name}</h3>
                  <p className="text-white/70 text-sm mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" />{r.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">And many more — Excellence, Dreams, Iberostar, Riu, ClubMed, and more.</p>
            <Link to="/plan-my-trip">
              <Button variant="outline" className="rounded-full px-8">
                See What is Right for Me <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Happy Travelers</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Real results from real clients.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Maria T.', location: 'Chicago, IL', trip: 'Secrets Resort, Mexico', quote: 'One call with D&L and they had the perfect all-inclusive picked within days. No stress, no second-guessing. I will never plan a resort trip without them again.' },
              { name: 'James & Kelly R.', location: 'Nashville, TN', trip: 'Sandals Royal Barbados', quote: 'They got us an upgrade we never would have found online and organized a surprise anniversary dinner on the beach. Absolutely magical experience.' },
              { name: 'The Williams Family', location: 'Charlotte, NC', trip: 'Beaches Turks & Caicos', quote: 'Traveling with 3 kids felt daunting but D&L found the perfect family resort. The kids club was incredible and the parents finally got to relax.' },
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
        headline="Your perfect Caribbean getaway is one conversation away."
        subtext="Tell us what you are dreaming of and we will find the resort that delivers it."
        primaryCTA={{ label: 'Plan My Resort Trip', path: '/plan-my-trip' }}
        secondaryCTA={{ label: 'Talk to an Advisor', path: '/contact' }}
      />
    </div>
  );
}