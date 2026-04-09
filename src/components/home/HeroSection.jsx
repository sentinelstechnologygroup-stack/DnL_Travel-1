import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '@/lib/siteConfig';

export default function HeroSection() {
  return (
    <section className="page-offset hero-shell hero-shell--standard">
      <div className="hero-media" aria-hidden="true">
        <img
          src={BRAND.heroImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />
      </div>

      <div className="hero-content">
        <div className="hero-container">
          <div className="max-w-2xl py-14 sm:py-16 lg:py-20">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300 sm:text-sm">
              {BRAND.tagline}
            </p>

            <h1 className="font-serif font-bold leading-[0.95] text-white text-[clamp(2.75rem,6vw,5.75rem)]">
              Dream It.
              <br />
              <span className="text-cyan-400">We&apos;ll Plan It.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {BRAND.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/plan-my-trip"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-cyan-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-400"
              >
                Plan My Trip
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white/90 px-6 text-sm font-semibold text-foreground transition-colors hover:bg-white"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}