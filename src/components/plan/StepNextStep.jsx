import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, Phone, Video, Mail } from 'lucide-react';
import FormField from './FormField';

const consultOptions = [
  { value: 'phone_call', label: 'Phone Call', icon: Phone, desc: 'A quick 15–30 min call to talk through your trip ideas.' },
  { value: 'video_call', label: 'Video Call', icon: Video, desc: 'A face-to-face Zoom or FaceTime consultation.' },
  { value: 'email_only', label: 'Email', icon: Mail, desc: 'We will send you curated options by email — no call needed.' },
];

export default function StepNextStep({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Almost there — how should we connect?</h2>
        <p className="text-muted-foreground text-sm">Choose how you would like your advisor to follow up with your trip options.</p>
      </div>

      <div className="space-y-3">
        {consultOptions.map(opt => {
          const Icon = opt.icon;
          const selected = form.consultation_preference === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => update('consultation_preference', opt.value)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                selected
                  ? 'border-secondary bg-secondary/5 shadow-sm'
                  : 'border-border bg-background hover:border-secondary/40'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${selected ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${selected ? 'text-foreground' : 'text-foreground/80'}`}>{opt.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
              </div>
              {selected && <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="bg-secondary/5 rounded-xl border border-secondary/15 p-5">
        <p className="text-sm font-semibold mb-2">What happens next?</p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> We review your request (usually within 24 hours)</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> Your personal travel advisor reaches out to discuss your trip</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> We send curated options tailored to your preferences and budget</li>
          <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> No commitment, no pressure — just great trip ideas</li>
        </ul>
      </div>
    </div>
  );
}