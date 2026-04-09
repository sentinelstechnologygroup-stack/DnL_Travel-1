import React from 'react';
import { Star } from 'lucide-react';

export default function TestimonialCard({ name, location, quote, tripType }) {
  return (
    <div className="bg-card rounded-2xl p-8 shadow-sm border border-border/50 flex flex-col h-full">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
        ))}
      </div>
      <p className="text-foreground/80 leading-relaxed flex-1 italic">"{quote}"</p>
      <div className="mt-6 pt-4 border-t border-border/50">
        <p className="font-semibold text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{location} • {tripType}</p>
      </div>
    </div>
  );
}