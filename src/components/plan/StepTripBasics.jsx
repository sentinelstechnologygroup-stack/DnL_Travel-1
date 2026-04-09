import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import FormField from './FormField';

const tripTypes = [
  { value: 'cruise', label: 'Cruise' },
  { value: 'all_inclusive', label: 'All-Inclusive Resort' },
  { value: 'european_tour', label: 'European Tour / City Break' },
  { value: 'group_travel', label: 'Group Travel' },
  { value: 'honeymoon_romance', label: 'Honeymoon / Romance' },
  { value: 'family_vacation', label: 'Family Vacation' },
  { value: 'adventure', label: 'Adventure Travel' },
  { value: 'luxury', label: 'Luxury Getaway' },
  { value: 'other', label: 'Other / Not Sure Yet' },
];

export default function StepTripBasics({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Tell us about your trip</h2>
        <p className="text-muted-foreground text-sm">Do not worry about being too specific — we will help you figure out the details.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Trip Type" required>
          <Select value={form.trip_type} onValueChange={v => update('trip_type', v)}>
            <SelectTrigger><SelectValue placeholder="What kind of trip?" /></SelectTrigger>
            <SelectContent>
              {tripTypes.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </FormField>
        <FormField label="Destination Interest" required hint="Country, region, or type of place">
          <Input value={form.destination} onChange={e => update('destination', e.target.value)} placeholder="e.g. Caribbean, Italy, Not sure yet" />
        </FormField>
        <FormField label="Departure City">
          <Input value={form.departure_city} onChange={e => update('departure_city', e.target.value)} placeholder="e.g. Atlanta, GA" />
        </FormField>
        <FormField label="Preferred Travel Dates" hint="Month, season, or approximate timeframe">
          <Input value={form.travel_dates} onChange={e => update('travel_dates', e.target.value)} placeholder="e.g. July 2025, Summer 2025" />
        </FormField>
        <FormField label="Date Flexibility">
          <Select value={form.flexibility} onValueChange={v => update('flexibility', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="exact">Exact dates — no flexibility</SelectItem>
              <SelectItem value="flexible_1_week">Flexible ± 1 week</SelectItem>
              <SelectItem value="flexible_2_weeks">Flexible ± 2 weeks</SelectItem>
              <SelectItem value="completely_flexible">Completely flexible</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <FormField label="Trip Length" hint="Approximate number of nights">
          <Input value={form.trip_length} onChange={e => update('trip_length', e.target.value)} placeholder="e.g. 7 nights, 10–14 days" />
        </FormField>
      </div>
    </div>
  );
}