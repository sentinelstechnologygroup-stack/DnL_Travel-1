// src/pages/PlanMyTrip.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { enrichLead } from '@/lib/leadUtils';
import { saveLeadSubmission } from '@/lib/leadStorage';
import TrustSidebar from '@/components/plan/TrustSidebar.jsx';
import StepContact from '@/components/plan/StepContact.jsx';
import StepTripBasics from '@/components/plan/StepTripBasics.jsx';
import StepTravelers from '@/components/plan/StepTravelers.jsx';
import StepBudget from '@/components/plan/StepBudget.jsx';
import StepLogistics from '@/components/plan/StepLogistics.jsx';
import StepNotes from '@/components/plan/StepNotes.jsx';
import StepNextStep from '@/components/plan/StepNextStep.jsx';

const STEPS = [
  { label: 'Contact', short: '1' },
  { label: 'Trip', short: '2' },
  { label: 'Travelers', short: '3' },
  { label: 'Budget', short: '4' },
  { label: 'Logistics', short: '5' },
  { label: 'Notes', short: '6' },
  { label: 'Finish', short: '7' },
];

/**
 * @typedef {Object} PlanMyTripFormState
 * @property {string} first_name
 * @property {string} last_name
 * @property {string} email
 * @property {string} phone
 * @property {string} preferred_contact
 * @property {string} best_time_to_reach
 * @property {string} trip_type
 * @property {string} destination
 * @property {string} departure_city
 * @property {string} travel_dates
 * @property {string} flexibility
 * @property {string} trip_length
 * @property {number} num_adults
 * @property {number} num_children
 * @property {string} children_ages
 * @property {string} special_occasion
 * @property {string} budget
 * @property {string} travel_style
 * @property {string} resort_cruise_preferences
 * @property {string} activities
 * @property {string} passport_status
 * @property {boolean} flights_needed
 * @property {boolean} travel_protection
 * @property {string} notes
 * @property {string} consultation_preference
 * @property {string} source_page
 */

/** @type {PlanMyTripFormState} */
const defaultForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  preferred_contact: 'email',
  best_time_to_reach: '',
  trip_type: '',
  destination: '',
  departure_city: '',
  travel_dates: '',
  flexibility: 'flexible_1_week',
  trip_length: '',
  num_adults: 2,
  num_children: 0,
  children_ages: '',
  special_occasion: '',
  budget: '',
  travel_style: 'mix',
  resort_cruise_preferences: '',
  activities: '',
  passport_status: 'valid',
  flights_needed: true,
  travel_protection: true,
  notes: '',
  consultation_preference: 'phone_call',
  source_page: 'plan-my-trip',
};

const buttonClassName =
  'inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

export default function PlanMyTrip() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  /** @type {[PlanMyTripFormState, React.Dispatch<React.SetStateAction<PlanMyTripFormState>>]} */
  const [form, setForm] = useState(defaultForm);

  /**
   * @param {keyof PlanMyTripFormState} field
   * @param {PlanMyTripFormState[keyof PlanMyTripFormState]} value
   */
  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canNext = () => {
    if (step === 0) return Boolean(form.first_name && form.email);
    if (step === 1) return Boolean(form.trip_type && form.destination);
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      const full_name = `${form.first_name} ${form.last_name}`.trim();
      saveLeadSubmission(enrichLead({ ...form, full_name }));
      navigate('/thank-you');
    } finally {
      setSubmitting(false);
    }
  };

  const stepProps = { form, update };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="bg-primary py-14 px-4 text-center">
        <p className="text-secondary font-semibold tracking-widest uppercase text-sm mb-3">Free Travel Planning</p>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">Plan My Trip</h1>
        <p className="text-white/75 text-lg max-w-xl mx-auto">
          Tell us about your dream vacation. We will handle every detail — at no extra cost to you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {STEPS.map((s, i) => (
                  <React.Fragment key={s.label}>
                    <button
                      type="button"
                      onClick={() => i < step && setStep(i)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                        i === step
                          ? 'bg-secondary text-secondary-foreground shadow-sm'
                          : i < step
                            ? 'bg-secondary/15 text-secondary cursor-pointer hover:bg-secondary/25'
                            : 'bg-muted text-muted-foreground cursor-default'
                      }`}
                    >
                      {i < step ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${i === step ? 'bg-white/20' : 'bg-border/50'}`}>
                          {i + 1}
                        </span>
                      )}
                      <span className="hidden sm:inline">{s.label}</span>
                    </button>
                    {i < STEPS.length - 1 && (
                      <div className={`flex-1 min-w-[8px] h-px transition-colors ${i < step ? 'bg-secondary/40' : 'bg-border'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                Step {step + 1} of {STEPS.length} — <span className="font-medium text-foreground">{STEPS[step].label}</span>
              </div>
            </div>

            <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                  className="p-6 sm:p-8"
                >
                  {step === 0 && <StepContact {...stepProps} />}
                  {step === 1 && <StepTripBasics {...stepProps} />}
                  {step === 2 && <StepTravelers {...stepProps} />}
                  {step === 3 && <StepBudget {...stepProps} />}
                  {step === 4 && <StepLogistics {...stepProps} />}
                  {step === 5 && <StepNotes {...stepProps} />}
                  {step === 6 && <StepNextStep {...stepProps} />}
                </motion.div>
              </AnimatePresence>

              <div className="px-6 sm:px-8 py-5 border-t border-border/50 bg-muted/30 flex justify-between items-center">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className={`${buttonClassName} border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-full px-5 h-10`}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </button>
                ) : (
                  <div />
                )}

                {step < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    disabled={!canNext()}
                    className={`${buttonClassName} bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-6 h-10`}
                  >
                    Continue <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className={`${buttonClassName} bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8 h-10 font-semibold`}
                  >
                    {submitting ? 'Submitting...' : 'Send My Trip Request'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <TrustSidebar step={step} />
          </div>
        </div>
      </div>
    </div>
  );
}