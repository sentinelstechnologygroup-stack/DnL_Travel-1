import React from 'react';
import CTABand from '@/components/shared/CTABand';

export default function Privacy() {
  return (
    <div className="pt-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-serif font-bold mb-3">Privacy Policy</h1>
        <p className="text-muted-foreground mb-10">Last updated: March 2026</p>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed">
              When you use our website or submit a trip planning form, we may collect personal information including your name, email address, phone number, travel preferences, destination interests, and any other details you provide. We collect this information to deliver personalized travel planning services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use the information you provide to contact you about your travel inquiry, personalize trip recommendations, process bookings through our travel partners, send relevant travel updates and promotions (with your consent), and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Information Sharing</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not sell your personal information. We may share your details with travel suppliers (hotels, cruise lines, airlines, etc.) as necessary to process your bookings, and with InteleTravel as our host agency. We will never share your information with unrelated third parties for marketing purposes without your consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may use cookies and similar technologies to enhance your browsing experience and analyze site traffic. You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed">
              You have the right to access, correct, or delete your personal information at any time. To exercise these rights, please contact us at hello@dltraveladventures.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold mb-3">Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              For questions about this privacy policy, please contact us at hello@dltraveladventures.com or (555) 123-4567.
            </p>
          </section>
        </div>
      </div>
      <CTABand headline="Ready to Start Planning?" />
    </div>
  );
}