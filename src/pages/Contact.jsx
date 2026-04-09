// src/pages/Contact.jsx
import React, { useState } from 'react';
import SEOHead from '@/components/shared/SEOHead';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Clock, ArrowRight } from 'lucide-react';
import { enrichLead } from '@/lib/leadUtils';
import { saveLeadSubmission } from '@/lib/leadStorage';
import { motion } from 'framer-motion';

const contactInfo = [
  { icon: Mail, label: 'Email Us', value: 'hello@dltraveladventures.com', href: 'mailto:hello@dltraveladventures.com' },
  { icon: Phone, label: 'Call Us', value: '(555) 123-4567', href: 'tel:+15551234567' },
  { icon: Clock, label: 'Response Time', value: 'Within 24 hours', href: null },
];

const inputClassName =
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
const textareaClassName =
  'flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
const buttonClassName =
  'inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary hover:bg-secondary/90 text-secondary-foreground';

/**
 * @typedef {Object} ContactFormState
 * @property {string} full_name
 * @property {string} email
 * @property {string} phone
 * @property {string} notes
 * @property {string} consultation_preference
 * @property {string} source_page
 */

export default function Contact() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  /** @type {[ContactFormState, React.Dispatch<React.SetStateAction<ContactFormState>>]} */
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    notes: '',
    consultation_preference: 'phone_call',
    source_page: 'contact',
  });

  /**
   * @param {keyof ContactFormState} field
   * @param {string} value
   */
  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  /**
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      saveLeadSubmission(enrichLead(form));
      navigate('/thank-you');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <SEOHead
        title="Contact a Travel Advisor | D&L Travel Adventures"
        description="Schedule a free consultation with a personal travel advisor. We help plan cruises, all-inclusive resorts, honeymoons, and group trips. No pressure, no commitment."
        canonical="/contact"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-14">
          <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-3">Get in Touch</p>
          <h1 className="text-4xl font-serif font-bold mb-4">Let's Talk About Your Next Trip</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Whether you have a destination in mind or need inspiration, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-muted-foreground hover:text-foreground transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="bg-secondary/5 rounded-2xl p-6 border border-secondary/10">
              <h3 className="font-semibold mb-2">Prefer to plan right now?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Fill out our detailed trip planner and we'll get started on your dream vacation.
              </p>
              <a href="/plan-my-trip" className={`${buttonClassName} w-full h-10 px-4`}>
                Plan My Trip <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8 shadow-sm space-y-5">
              <h2 className="text-xl font-serif font-bold">Schedule a Consultation</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="full_name" className="text-sm font-medium">Full Name *</label>
                  <input
                    id="full_name"
                    className={inputClassName}
                    value={form.full_name}
                    onChange={(e) => update('full_name', e.target.value)}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email *</label>
                  <input
                    id="email"
                    type="email"
                    className={inputClassName}
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    className={inputClassName}
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="consultation_preference" className="text-sm font-medium">Preferred Consultation</label>
                  <select
                    id="consultation_preference"
                    className={inputClassName}
                    value={form.consultation_preference}
                    onChange={(e) => update('consultation_preference', e.target.value)}
                  >
                    <option value="phone_call">Phone Call</option>
                    <option value="video_call">Video Call</option>
                    <option value="email_only">Email Only</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="notes" className="text-sm font-medium">Tell us about your trip ideas</label>
                <textarea
                  id="notes"
                  className={textareaClassName}
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  placeholder="Where are you thinking? Any special occasions? We'd love to hear about it..."
                  rows={5}
                />
              </div>
              <button
                type="submit"
                disabled={submitting || !form.full_name || !form.email}
                className={`${buttonClassName} w-full h-12 px-4 text-base font-semibold`}
              >
                {submitting ? 'Sending...' : 'Request a Consultation'}
              </button>
              <p className="text-xs text-muted-foreground text-center">
                No commitment. No pressure. We just want to help you travel better.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
