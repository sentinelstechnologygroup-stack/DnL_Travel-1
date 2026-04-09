import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, MessageSquare, Sparkles, ArrowRight, Mail, Shield, HeartHandshake, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const nextSteps = [
  {
    icon: Clock,
    step: '01',
    title: 'We review your request',
    desc: 'Your personal travel advisor reviews every detail you shared — usually within a few hours, always within 24.',
  },
  {
    icon: MessageSquare,
    step: '02',
    title: 'Your advisor reaches out',
    desc: 'We contact you via your preferred method — phone, email, or text — to discuss your trip and ask any clarifying questions.',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'You receive curated options',
    desc: 'We send handpicked itineraries, pricing breakdowns, and recommendations built specifically around your request — no generic packages.',
  },
];

const trustPoints = [
  { icon: HeartHandshake, text: 'A dedicated advisor handles your trip personally — not a call center.' },
  { icon: Shield, text: 'No obligation to book after receiving your options. Zero pressure.' },
  { icon: Calendar, text: 'We respond within 24 hours — usually much sooner.' },
];

export default function ThankYou() {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">

        {/* Confirmation Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/10 flex items-center justify-center"
          >
            <CheckCircle2 className="w-10 h-10 text-secondary" />
          </motion.div>
          <p className="text-secondary font-semibold tracking-widest uppercase text-xs mb-3">Request Confirmed</p>
          <h1 className="text-4xl font-serif font-bold mb-4">We have received your request.</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Thank you for trusting D&L Travel Adventures to plan your trip. A personal travel advisor will review your details and reach out shortly.
          </p>
        </motion.div>

        {/* Reassurance Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-secondary/5 border border-secondary/20 rounded-2xl p-5 mb-8 flex items-start gap-4"
        >
          <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Watch for our follow-up.</span> We noted your preferred contact method and will reach out personally — no bots, no automated templates. Just a real conversation about your trip.
          </p>
        </motion.div>

        {/* What Happens Next */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-card rounded-2xl border border-border/50 shadow-sm p-6 sm:p-8 mb-8"
        >
          <h2 className="text-xl font-serif font-bold mb-7">What happens next</h2>
          <div className="space-y-0">
            {nextSteps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-secondary" />
                    </div>
                    {i < nextSteps.length - 1 && (
                      <div className="w-px flex-1 min-h-[2rem] bg-border/50 my-1" />
                    )}
                  </div>
                  <div className={`${i < nextSteps.length - 1 ? 'pb-7' : ''} pt-1.5`}>
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Step {s.step}</p>
                    <p className="font-semibold text-sm mb-1">{s.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Trust Points */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="bg-card rounded-2xl border border-border/50 shadow-sm p-6 mb-8"
        >
          <h3 className="text-sm font-semibold mb-4">Our promise to you</h3>
          <div className="space-y-3">
            {trustPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-secondary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA: Schedule Consultation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-primary rounded-2xl p-8 text-center mb-8"
        >
          <p className="text-secondary font-semibold text-xs tracking-widest uppercase mb-3">Optional</p>
          <h3 className="text-xl font-serif font-bold text-white mb-2">Want to talk sooner?</h3>
          <p className="text-white/70 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
            Skip the wait and schedule a free consultation call. We can start planning your trip in real time.
          </p>
          <Link to="/contact">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8 font-semibold">
              Schedule a Consultation <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>

        {/* Secondary nav */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/">
            <Button variant="outline" className="rounded-full px-6 w-full sm:w-auto">Back to Home</Button>
          </Link>
          <Link to="/travel-styles">
            <Button variant="outline" className="rounded-full px-6 w-full sm:w-auto">Explore Destinations</Button>
          </Link>
          <Link to="/blog">
            <Button variant="outline" className="rounded-full px-6 w-full sm:w-auto">Travel Tips</Button>
          </Link>
        </div>

      </div>
    </div>
  );
}