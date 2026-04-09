import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Users, Star, Calendar, CreditCard, MessageCircle, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import CTABand from '@/components/shared/CTABand';
import SEOHead from '@/components/shared/SEOHead';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1920&q=80';

const benefits = [
  { icon: Users, title: 'One Contact for Everyone', text: 'You stop being the group coordinator. We become the single point of contact for all questions, payments, and logistics.' },
  { icon: Award, title: 'Group Rates & Exclusive Perks', text: 'Groups unlock pricing and amenities individuals cannot access — we negotiate on your behalf and pass the savings on.' },
  { icon: CreditCard, title: 'Flexible Individual Payments', text: 'Each traveler pays their own way on their own timeline. No more chasing people for money or managing Venmo requests.' },
  { icon: Calendar, title: 'Custom Itinerary for Your Group', text: 'We balance structured group activities with free time — so everyone has the trip they came for.' },
  { icon: Shield, title: 'Protected Group Booking', text: 'If plans change, we help protect the group investment. We also monitor for better pricing and rebook when rates improve.' },
  { icon: MessageCircle, title: 'Real Support During Travel', text: 'Any issue — missed connections, room problems, weather changes — we handle it so you can keep the good times going.' },
];

const groupTypes = [
  { title: 'Family Reunions', desc: '20+ relatives, multi-generational travel, cruise or resort', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191011?auto=format&fit=crop&w=600&q=80' },
  { title: 'Birthday Trips', desc: 'Milestone celebrations — 30th, 40th, 50th — anywhere in the world', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80' },
  { title: "Girls' & Friends' Trips", desc: 'Beach getaways, city breaks, spa retreats, or adventure travel', image: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=600&q=80' },
  { title: 'Corporate & Team Travel', desc: 'Incentive trips, team retreats, and company celebrations', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80' },
];

const faqs = [
  { q: 'How many people do I need to qualify as a group?', a: 'Most travel suppliers define groups as 6+ travelers, but we happily coordinate for any size — from 4 couples to 100+ guests. The more people, the better the rates we can negotiate.' },
  { q: 'Can group members book and pay separately?', a: 'Yes. We set up individual booking links so each person or couple manages their own payment. No one has to front money for the group.' },
  { q: 'What if people have different budgets or room preferences?', a: 'Not a problem at all. We customize cabin and room selections for each traveler while keeping the group connected for dining and group activities.' },
  { q: 'How far in advance should we start planning a group trip?', a: 'Ideally 9–12 months out for cruises, 6+ months for resorts. Group space fills fast, especially during peak travel seasons. The earlier you start, the more options we can offer.' },
  { q: 'Do you plan corporate or incentive group travel?', a: 'Yes. We work with businesses on incentive trips, team retreats, and company celebration travel. We handle all logistics so your team just shows up and enjoys.' },
  { q: 'What is your fee for group travel planning?', a: 'Our group travel planning is complimentary. We earn a commission from the travel supplier. You get expert coordination at no extra cost.' },
];

export default function GroupTravelPlanning() {
  return (
    <div className="bg-background">
      <SEOHead
        title="Group Travel Planning | Cruises, Resorts & Reunions | D&L Travel Adventures"
        description="Group travel coordination for family reunions, birthday trips, girls' trips, and corporate travel. Individual payments, group rates, and one advisor managing everything. Free service."
        canonical="/group-travel-planning"
      />

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Group of travelers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4">Group Travel Specialists</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Group Travel Planning<br /><span className="text-secondary">Without the Stress.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-10 max-w-lg">
              Stop being the unofficial group coordinator. We manage every detail — rooms, payments, itineraries, and surprises — so you can focus on celebrating with the people you love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/plan-my-trip">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-8 shadow-xl shadow-secondary/25 text-base h-12">
                  Plan Our Group Trip <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 text-base h-12">
                  Talk to a Group Advisor
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {['Free coordination service', 'Individual payments supported', 'Groups of any size'].map((t) => (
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
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">The Reality</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Group travel is stressful — until you have someone to handle it.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'Someone has to organize everything — and somehow that person is always you.',
                'Getting 10+ people to agree on dates, destinations, and budgets is exhausting.',
                'Chasing payments, managing room assignments, and answering questions for everyone.',
                'One bad experience at a resort or on a ship ruins it for the whole group.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✕</div>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">We become the coordinator so you can be the host.</h2>
            <div className="space-y-4 text-muted-foreground">
              {[
                'We handle all logistics — rooms, payments, transfers, excursions — for the entire group.',
                'Everyone books and pays individually through their own link. No group fund required.',
                'We negotiate group rates and perks that individuals cannot access on their own.',
                'We recommend trips and resorts that genuinely work well for groups, based on real experience.',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <Link to="/plan-my-trip" className="inline-block mt-8">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
                Get Started — Free <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">What You Get</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Group travel made simple.</h2>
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
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-16">Your group trip, handled in 3 steps.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Tell Us About Your Group', text: 'Share your dates, group size, destination ideas, and occasion. We ask the right questions to understand what everyone needs.' },
              { n: '2', title: 'We Build the Plan', text: 'Your advisor presents curated options — destinations, resorts or ships, group rates, room categories, and an itinerary that works for everyone.' },
              { n: '3', title: 'Everyone Books Their Way', text: 'Each traveler gets their own booking link. We manage all communication, payments, and logistics from there.' },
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
                Start Planning Our Group Trip <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* GROUP TYPES */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">We Plan It All</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Every kind of group trip.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {groupTypes.map((g, i) => (
              <motion.div key={g.title} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] group">
                <img src={g.image} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold">{g.title}</h3>
                  <p className="text-white/65 text-xs mt-1">{g.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/plan-my-trip">
              <Button variant="outline" className="rounded-full px-8">
                Plan Our Trip <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-secondary mb-3">Happy Groups</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Groups who traveled stress-free.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'The Johnson Family', location: 'Dallas, TX', trip: 'Caribbean Family Reunion Cruise', quote: 'We had 14 people across 3 generations on a cruise. D&L coordinated everything — adjoining cabins, group dining, excursions. We could not have done it without them.' },
              { name: 'Tanya M.', location: 'Memphis, TN', trip: "Girls' Trip to Cancun", quote: 'I organized our annual girls trip and for the first time I actually got to relax. D&L handled all the booking, room coordination, and even surprise birthday arrangements for our friend.' },
              { name: 'Robert S.', location: 'Phoenix, AZ', trip: '50th Birthday Trip to Mexico', quote: 'I wanted to celebrate my 50th somewhere special with 20 friends. D&L put together an incredible all-inclusive package with group rates and a private dinner. Unforgettable.' },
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
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Group travel questions answered.</h2>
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
        headline="Stop being the coordinator. Start being the guest of honor."
        subtext="Tell us about your group and we will handle every detail — rooms, payments, activities, and surprises."
        primaryCTA={{ label: 'Plan Our Group Trip', path: '/plan-my-trip' }}
        secondaryCTA={{ label: 'Talk to a Group Advisor', path: '/contact' }}
      />
    </div>
  );
}