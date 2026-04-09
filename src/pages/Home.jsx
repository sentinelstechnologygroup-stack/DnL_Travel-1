import React from 'react';
import SEOHead from '@/components/shared/SEOHead';
import HeroSection from '@/components/home/HeroSection';
import WhyAdvisor from '@/components/home/WhyAdvisor';
import HowItWorks from '@/components/home/HowItWorks';
import TravelSpecialties from '@/components/home/TravelSpecialties';
import Testimonials from '@/components/home/Testimonials';
import AboutPreview from '@/components/home/AboutPreview';
import FAQPreview from '@/components/home/FAQPreview';
import CTABand from '@/components/shared/CTABand';

export default function Home() {
  return (
    <div>
      <SEOHead
        title="D&L Travel Adventures | Personal Travel Advisor for Cruises, Resorts & More"
        description="D&L Travel Adventures is your personal travel advisor. We plan cruises, Caribbean all-inclusives, honeymoons, European tours, and group trips — with expert guidance and no extra cost to you."
        canonical="/"
      />
      <HeroSection />
      <WhyAdvisor />
      <HowItWorks />
      <TravelSpecialties />
      <AboutPreview />
      <Testimonials />
      <FAQPreview />
      <CTABand />
    </div>
  );
}