import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import FormField from './FormField';

const prompts = [
  'Any special requests or must-haves?',
  'Dietary restrictions or accessibility needs?',
  'Destinations you have already visited (or want to avoid)?',
  'Anything else that would help us plan the perfect trip?',
];

export default function StepNotes({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Anything else?</h2>
        <p className="text-muted-foreground text-sm">This is your space. Tell us anything that would help us plan the perfect trip for you.</p>
      </div>

      <div className="bg-muted/40 rounded-xl p-4 space-y-1.5">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">You might mention:</p>
        {prompts.map(p => (
          <div key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-1 h-1 rounded-full bg-secondary" />
            {p}
          </div>
        ))}
      </div>

      <FormField label="Additional Notes">
        <Textarea
          value={form.notes}
          onChange={e => update('notes', e.target.value)}
          placeholder="Tell us anything that matters to you about this trip..."
          rows={6}
          className="resize-none"
        />
      </FormField>
    </div>
  );
}