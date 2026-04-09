import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Info } from 'lucide-react';
import FormField from './FormField';

export default function StepLogistics({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">A few more details</h2>
        <p className="text-muted-foreground text-sm">These help us make sure your trip is planned properly from start to finish.</p>
      </div>

      <FormField label="Passport Status" hint="Required for most international travel">
        <Select value={form.passport_status} onValueChange={v => update('passport_status', v)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="valid">Valid passport</SelectItem>
            <SelectItem value="expired">Expired — need to renew</SelectItem>
            <SelectItem value="applying">Currently applying / renewing</SelectItem>
            <SelectItem value="no_passport">No passport yet</SelectItem>
          </SelectContent>
        </Select>
      </FormField>

      <div className="space-y-4">
        <p className="text-sm font-medium">Additional services</p>
        <div className="space-y-3">
          <label className="flex items-start gap-3 p-4 rounded-xl border border-border/60 bg-background cursor-pointer hover:border-secondary/40 transition-colors">
            <Checkbox
              checked={form.flights_needed}
              onCheckedChange={v => update('flights_needed', v)}
              className="mt-0.5"
            />
            <div>
              <p className="text-sm font-medium">Help booking flights</p>
              <p className="text-xs text-muted-foreground mt-0.5">We will search and compare flight options that work with your trip.</p>
            </div>
          </label>
          <label className="flex items-start gap-3 p-4 rounded-xl border border-border/60 bg-background cursor-pointer hover:border-secondary/40 transition-colors">
            <Checkbox
              checked={form.travel_protection}
              onCheckedChange={v => update('travel_protection', v)}
              className="mt-0.5"
            />
            <div>
              <p className="text-sm font-medium">Interested in travel protection</p>
              <p className="text-xs text-muted-foreground mt-0.5">We recommend protection for all trips. We will walk you through the best options.</p>
            </div>
          </label>
        </div>
      </div>

      <div className="bg-muted/50 rounded-xl p-4 flex gap-3 text-sm">
        <Info className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
        <p className="text-muted-foreground">Not sure about passport requirements or insurance? Do not worry — we will cover everything during your consultation.</p>
      </div>
    </div>
  );
}