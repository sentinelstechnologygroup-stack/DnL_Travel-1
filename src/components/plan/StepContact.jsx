import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import FormField from './FormField';

export default function StepContact({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Let us get to know you</h2>
        <p className="text-muted-foreground text-sm">We will use this to reach out with personalized trip options.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="First Name" required>
          <Input value={form.first_name} onChange={e => update('first_name', e.target.value)} placeholder="First name" />
        </FormField>
        <FormField label="Last Name">
          <Input value={form.last_name} onChange={e => update('last_name', e.target.value)} placeholder="Last name" />
        </FormField>
        <FormField label="Email Address" required>
          <Input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="your@email.com" />
        </FormField>
        <FormField label="Phone Number" hint="Optional — for quicker follow-up">
          <Input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="(555) 123-4567" />
        </FormField>
        <FormField label="Preferred Contact Method">
          <Select value={form.preferred_contact} onValueChange={v => update('preferred_contact', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="phone">Phone Call</SelectItem>
              <SelectItem value="text">Text Message</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <FormField label="Best Time to Reach You" hint="e.g. Weekday mornings, evenings">
          <Input value={form.best_time_to_reach} onChange={e => update('best_time_to_reach', e.target.value)} placeholder="e.g. Evenings after 6pm" />
        </FormField>
      </div>
    </div>
  );
}