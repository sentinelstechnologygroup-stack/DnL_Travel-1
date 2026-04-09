import React from 'react';
import CTABand from '@/components/shared/CTABand';

export default function Terms() {
  return (
    <div className="pt-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-serif font-bold mb-3">Terms of Service & Disclaimer</h1>
        <p className="text-muted-foreground mb-10">Last updated: March 2026</p>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-serif font-bold mb-3">About D&L Travel Adventures</h2>
            <p className="text-muted-foreground leading-relaxed">
              D&L Travel Adventures is an independent travel advisor affiliated with InteleTravel, a registered seller of travel. We provide personalized travel planning, consultation, and booking assistance for leisure travelers. We are not a travel agency, airline, hotel, cruise line, or tour operator — we are your dedicated travel advisor and advocate.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our services include travel consultation, itinerary planning, booking assistance, and ongoing trip support. We do not directly sell travel products — we facilitate bookings through licensed travel suppliers and our host agency, InteleTravel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Pricing & Payments</h2>
            <p className="text-muted-foreground leading-relaxed">
              All prices, availability, and travel conditions are subject to change without notice. Pricing displayed is for reference purposes and may vary based on availability at the time of booking. Payments for travel bookings are processed through the respective travel suppliers or InteleTravel.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Cancellation & Refunds</h2>
            <p className="text-muted-foreground leading-relaxed">
              Cancellation and refund policies are determined by the individual travel suppliers (hotels, cruise lines, airlines, tour operators). We will communicate applicable policies at the time of booking and assist with cancellation requests, but final decisions rest with the supplier.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Travel Protection</h2>
            <p className="text-muted-foreground leading-relaxed">
              We strongly recommend purchasing travel protection insurance for all bookings. Travel protection can cover trip cancellation, medical emergencies, lost luggage, and other unexpected events. We can provide recommendations but are not insurance agents.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              D&L Travel Adventures acts as an intermediary between travelers and travel suppliers. We are not responsible for acts, omissions, or defaults of any travel supplier, including changes to itineraries, delays, overbookings, or service quality issues. We will advocate on your behalf but cannot guarantee outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Website Content</h2>
            <p className="text-muted-foreground leading-relaxed">
              The content on this website is for informational purposes only. While we strive to keep information accurate and up-to-date, we make no warranties about the completeness or accuracy of any content. Images are for illustration purposes and may not represent exact accommodations or experiences.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions about these terms, please contact us at hello@dltraveladventures.com or (555) 123-4567.
            </p>
          </section>
        </div>
      </div>
      <CTABand headline="Ready to Start Planning?" />
    </div>
  );
}