import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import FormField from './FormField';

const budgets = [
  { value: 'under_2000', label: 'Under $2,000 per person' },
  { value: '2000_5000', label: '$2,000 – $5,000 per person' },
  { value: '5000_10000', label: '$5,000 – $10,000 per person' },
  { value: '10000_20000', label: '$10,000 – $20,000 per person' },
  { value: 'over_20000', label: '$20,000+ per person' },
  { value: 'not_sure', label: "Not sure yet — let's discuss" },
];

const travelStyles = [
  { value: 'budget_friendly', label: 'Budget-Conscious — Great value, smart choices' },
  { value: 'mix', label: 'Mid-Range — Comfortable with the occasional splurge' },
  { value: 'luxury', label: 'Premium — Quality over cost, upgraded experiences' },
  { value: 'relaxation', label: 'Pure Relaxation — Beach, spa, slow travel' },
  { value: 'adventure', label: 'Adventure & Active — Hiking, excursions, experiences' },
  { value: 'cultural', label: 'Cultural Immersion — History, food, local life' },
];

const activityOptions = [
  'Beach & Swimming', 'Snorkeling / Scuba', 'Spa & Wellness',
  'Fine Dining', 'Wine & Food Tours', 'Hiking & Nature',
  'History & Culture', 'Nightlife & Entertainment', 'Shopping',
  'Water Sports', 'Private Excursions', 'Family Activities',
];

export default function StepBudget({ form, update }) {
  const toggleActivity = (a) => {
    const current = form.activities ? form.activities.split(', ').filter(Boolean) : [];
    const updated = current.includes(a) ? current.filter(x => x !== a) : [...current, a];
    update('activities', updated.join(', '));
  };

  const selectedActivities = form.activities ? form.activities.split(', ').filter(Boolean) : [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Budget & preferences</h2>
        <p className="text-muted-foreground text-sm">This helps us match you to the right destinations and accommodations.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Budget Range" hint="Per person, not including flights">
          <Select value={form.budget} onValueChange={v => update('budget', v)}>
            <SelectTrigger><SelectValue placeholder="Select a budget range" /></SelectTrigger>
            <SelectContent>
              {budgets.map(b => <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </FormField>
        <FormField label="Travel Style">
          <Select value={form.travel_style} onValueChange={v => update('travel_style', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {travelStyles.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </FormField>
      </div>

      <FormField label="Activity Interests" hint="Select all that apply">
        <div className="flex flex-wrap gap-2 mt-1">
          {activityOptions.map(a => (
            <button
              key={a}
              type="button"
              onClick={() => toggleActivity(a)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                selectedActivities.includes(a)
                  ? 'bg-secondary text-secondary-foreground border-secondary'
                  : 'bg-background text-muted-foreground border-border hover:border-secondary/50 hover:text-foreground'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </FormField>

      <FormField label="Resort or Cruise Preferences" hint="Specific brands, features, or must-haves">
        <Textarea
          value={form.resort_cruise_preferences}
          onChange={e => update('resort_cruise_preferences', e.target.value)}
          placeholder="e.g. Adults-only, specific cruise line, beachfront, swim-up room, balcony cabin..."
          rows={3}
        />
      </FormField>
    </div>
  );
}