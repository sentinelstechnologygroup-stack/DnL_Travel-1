import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Heart, Star, Gift, Sparkles, Shield, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CTABand from '@/components/shared/CTABand';
import SEOHead from '@/components/shared/SEOHead';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80';

const benefits = [
  { icon: Heart, title: 'Honeymoon Specialists', text: 'We do not just book travel — we design romantic experiences. Every detail is curated to create the perfect beginning to your marriage.' },
  { icon: Gift, title: 'Complimentary Honeymoon Perks', text: 'Champagne, rose petals, private dinners, spa credits — we arrange romantic surprises that make your trip unforgettable.' },
  { icon: Sparkles, title: 'Room Upgrades & Views', text: 'We know which rooms have the best views, the most privacy, and the most romance. You will not end up next to the pool bar.' },
  { icon: Shield, title: 'Your Biggest Trip, Protected', text: 'Your honeymoon is a once-in-a-lifetime trip. We help you protect your investment with the right travel coverage.' },
  { icon: Phone, title: 'Available If Anything Goes Wrong', text: 'Flight cancelled? Resort issue? We are one call away to resolve it — so your honeymoon stays perfect even when plans change.' },
  { icon: MapPin, title: 'Multi-Destination Experts', text: 'Paris, then Amalfi, then Santorini — we design complex multi-destination honeymoons that flow perfectly.' },
];

const destinations = [
  { name: 'Maldives', detail: 'Overwater villas, glass-floor bungalows, private reef snorkeling', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80' },
  { name: 'Santorini, Greece', detail: 'Cliffside sunsets, white-washed suites, Aegean sea views', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80' },
  { name: 'Amalfi Coast, Italy', detail: 'Positano, Capri, coastal dining, and hillside romance', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80' },
  { name: 'Bora Bora', detail: 'Lagoon bungalows, coral gardens, Polynesian luxury', image: 'https://images.unsplash.com/photo-1589979481223-deb893e78572?auto=format&fit=crop&w=600&q=80' },
  { name: 'Caribbean All-Inclusive', detail: 'Couples-only resorts, beach, spa, and everything included', image: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=600&q=80' },
  { name: 'European City Break', detail: 'Paris, Prague, Vienna — history, food, wine, and culture', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
];

const faqs = [
  { q: 'When should we start planning our honeymoon?', a: 'Ideally 9–12 months before your wedding date. Popular destinations like the Maldives and Bora Bora book up quickly, especially in peak season. However, we can work with 3–4 months if needed.' },
  { q: 'We are not sure where to go. Can you help us choose?', a: 'That is exactly what we are here for. Tell us your vibe — beach relaxation, adventure, culture, luxury — and your budget. We will present 2–3 destination options with honest pros and cons.' },
  { q: 'Can we combine destinations for our honeymoon?', a: 'Absolutely. Multi-destination honeymoons are one of our specialties — Paris + Amalfi Coast, or New York + Caribbean, for example. We design the flow and handle all transfers.' },
  { q: 'Do you offer honeymoon registries?', a: 'Yes. We can set up a honeymoon fund where wedding guests contribute to experiences — excursions, upgrades, or even the flights themselves. A meaningful alternative to traditional gifts.' },
  { q: 'What romantic touches can you arrange?', a: 'Champagne and flowers on arrival, private beach dinners, couples massages, sunrise boat tours, custom notes — we coordinate meaningful surprises so the magic is there from day one.' },
  { q: 'Is your honeymoon planning service free?', a: 'Yes. Our planning is complimentary. We earn a commission from the travel supplier — so expert guidance costs you nothing extra.' },
];

export default function HoneymoonTravel() {
  return (
    <div className="bg-background">
      <SEOHead
        title="Honeymoon Travel Planning | Personal Advisor | D&L Travel Adventures"
        description="Plan your perfect honeymoon with a dedicated travel advisor. Maldives, Santorini, Amalfi Coast, Bora Bora, Caribbean, and more. Romantic extras arranged. Free planning service."
        canonical="/honeymoon-travel"
      />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Romantic honeymoon destination" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Honeymoon Travel Specialists</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Honeymoon Planning<br /><span className="text-secondary">Done Right, For You.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-10 max-w-lg">
              You are already planning the wedding. Let us plan the honeymoon — every romantic detail, every surprise, every moment — so you can focus on each other.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/plan-my-trip">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8 shadow-xl shadow-secondary/25 text-base h-12">
                  Plan My Honeymoon <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 text-base h-12">
                  Talk to an Advisor
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {['Free honeymoon planning', 'Romantic extras arranged', 'Multi-destination specialists'].map((t) => (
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
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">We Understand</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Planning a honeymoon while planning a wedding is a lot.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'You are exhausted from wedding planning and the honeymoon keeps getting pushed back.',
                'There are too many options and you have no idea which destinations or resorts are worth it.',
                'You are terrified of spending thousands on a trip that does not live up to expectations.',
                'You want it to be magical — but figuring out how to make that happen is overwhelming.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</div>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Our Promise</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Hand it to us. We make it magical.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'One conversation is all it takes. We handle every decision and every detail from there.',
                'We have personal experience with the most romantic destinations in the world and tell you the truth about each one.',
                'We negotiate upgrades, romantic extras, and credits you cannot get on your own.',
                'You arrive and everything is exactly as dreamed — or better.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <Link to="/plan-my-trip" className="inline-block mt-8">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                Start Planning Together <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Every detail, taken care of.</h2>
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
          <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">How It Works</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-16">Your dream honeymoon in 3 steps.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Tell Us Your Vision', text: 'Beach paradise, European adventure, overwater bungalow — tell us the feeling you want and your budget. We do the rest.' },
              { n: '2', title: 'We Design Your Trip', text: 'Your advisor presents personalized options with all the details — hotels, experiences, romantic surprises, and pricing.' },
              { n: '3', title: 'Arrive and Enjoy', text: 'Everything is arranged before you land — transfers, check-in notes, welcome amenities, and an itinerary that flows.' },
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
                Start Planning Our Honeymoon <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Top Destinations</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">The world's most romantic places.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {destinations.map((d, i) => (
              <motion.div key={d.name} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold">{d.name}</h3>
                  <p className="text-white/65 text-xs mt-1 leading-snug">{d.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/plan-my-trip">
              <Button variant="outline" className="rounded-full px-8">
                Find Our Perfect Destination <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Real Couples</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Honeymoons that lived up to the dream.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah & Michael R.', location: 'Atlanta, GA', trip: 'Santorini Honeymoon', quote: 'D&L planned every detail of our Santorini honeymoon — flights, hotels, private boat tour, sunset dinner. It was absolutely flawless. We did not worry about a single thing.' },
              { name: 'Jessica & Brandon T.', location: 'Orlando, FL', trip: 'Maldives Honeymoon', quote: 'We never would have known which overwater villa to choose. They picked the perfect one — and arranged a welcome bottle of champagne and a private beach dinner we will never forget.' },
              { name: 'Olivia & Chris M.', location: 'Charlotte, NC', trip: 'Italy Multi-City', quote: 'Rome, Amalfi, Positano, Capri — a 12-day honeymoon itinerary that was perfectly paced. Every hotel was incredible. This was the best trip of our lives.' },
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
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Honeymoon planning questions.</h2>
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
        headline="Your honeymoon should be as perfect as your wedding day."
        subtext="Let us plan every detail — from the destination to the romantic surprises waiting when you arrive."
        primaryCTA={{ label: 'Plan My Honeymoon', path: '/plan-my-trip' }}
        secondaryCTA={{ label: 'Schedule a Consultation', path: '/contact' }}
      />
    </div>
  );
}