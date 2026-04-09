import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import FormField from './FormField';

const occasions = [
  { value: '', label: 'No special occasion' },
  { value: 'honeymoon', label: 'Honeymoon' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'birthday', label: 'Birthday Celebration' },
  { value: 'graduation', label: 'Graduation' },
  { value: 'retirement', label: 'Retirement' },
  { value: 'family_reunion', label: 'Family Reunion' },
  { value: 'other', label: 'Other Celebration' },
];

export default function StepTravelers({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Who is traveling?</h2>
        <p className="text-muted-foreground text-sm">This helps us recommend the right destinations and accommodation types.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Number of Adults">
          <Input
            type="number" min={1} max={50}
            value={form.num_adults}
            onChange={e => update('num_adults', parseInt(e.target.value) || 1)}
          />
        </FormField>
        <FormField label="Number of Children" hint="Under 18">
          <Input
            type="number" min={0} max={20}
            value={form.num_children}
            onChange={e => update('num_children', parseInt(e.target.value) || 0)}
          />
        </FormField>
        {form.num_children > 0 && (
          <div className="sm:col-span-2">
            <FormField label="Ages of Children" hint="e.g. 4, 7, 12">
              <Input
                value={form.children_ages}
                onChange={e => update('children_ages', e.target.value)}
                placeholder="e.g. 3, 8, 14"
              />
            </FormField>
          </div>
        )}
        <div className="sm:col-span-2">
          <FormField label="Special Occasion" hint="We will arrange something memorable">
            <Select value={form.special_occasion} onValueChange={v => update('special_occasion', v)}>
              <SelectTrigger><SelectValue placeholder="Is this a special trip?" /></SelectTrigger>
              <SelectContent>
                {occasions.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </FormField>
        </div>
      </div>

      <div className="bg-secondary/5 rounded-xl p-4 border border-secondary/15 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Planning a group?</span> We specialize in group travel for 6+ people — family reunions, milestone birthdays, corporate retreats. Just let us know and we will assign a group coordinator.
      </div>
    </div>
  );
}